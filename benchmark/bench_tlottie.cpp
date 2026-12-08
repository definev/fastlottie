// Pure software renderer benchmark harness for dkaraush/tlottie (Rust, C-API, NEON SIMD).
// Outputs unified JSON metrics to stdout.

#include <tlottie.h>

#include <algorithm>
#include <chrono>
#include <cmath>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <fstream>
#include <iomanip>
#include <iostream>
#include <numeric>
#include <sstream>
#include <string>
#include <sys/resource.h>
#include <vector>

namespace {

struct FixtureEntry {
    std::string name;
    std::string category;
    std::string jsonPath;
    int totalFrames = 0;
    std::vector<int> frames;
    int verifyFrame = 0;
};

static uint32_t fnv1a32(const uint32_t* words, size_t count) {
    uint32_t h = 0x811c9dc5u;
    for (size_t i = 0; i < count; ++i) {
        const uint32_t w = words[i];
        h ^= (w & 0xffu);
        h *= 0x01000193u;
        h ^= ((w >> 8) & 0xffu);
        h *= 0x01000193u;
        h ^= ((w >> 16) & 0xffu);
        h *= 0x01000193u;
        h ^= ((w >> 24) & 0xffu);
        h *= 0x01000193u;
    }
    return h;
}

static size_t countNonZero(const uint32_t* words, size_t count) {
    size_t nz = 0;
    for (size_t i = 0; i < count; ++i) {
        if (words[i] != 0) ++nz;
    }
    return nz;
}

static std::string readFileToString(const std::string& path) {
    std::ifstream in(path, std::ios::binary);
    if (!in) return {};
    std::ostringstream ss;
    ss << in.rdbuf();
    return ss.str();
}

static std::vector<int> parseCsvInts(const std::string& s) {
    std::vector<int> out;
    std::stringstream ss(s);
    std::string tok;
    while (std::getline(ss, tok, ',')) {
        if (!tok.empty()) out.push_back(std::stoi(tok));
    }
    return out;
}

static std::vector<FixtureEntry> parseManifest(const std::string& path) {
    std::vector<FixtureEntry> entries;
    std::ifstream in(path);
    std::string line;
    while (std::getline(in, line)) {
        if (line.empty() || line[0] == '#') continue;
        std::stringstream ss(line);
        FixtureEntry e;
        std::string totalStr, framesStr, verifyStr;
        if (!std::getline(ss, e.name, '\t')) continue;
        if (!std::getline(ss, e.category, '\t')) continue;
        if (!std::getline(ss, e.jsonPath, '\t')) continue;
        if (!std::getline(ss, totalStr, '\t')) continue;
        if (!std::getline(ss, framesStr, '\t')) continue;
        if (!std::getline(ss, verifyStr, '\t')) continue;
        e.totalFrames = std::stoi(totalStr);
        e.frames = parseCsvInts(framesStr);
        e.verifyFrame = std::stoi(verifyStr);
        entries.push_back(std::move(e));
    }
    return entries;
}

static uint64_t getPeakRssBytes() {
    struct rusage ru {};
    if (getrusage(RUSAGE_SELF, &ru) != 0) return 0;
#ifdef __APPLE__
    return static_cast<uint64_t>(ru.ru_maxrss);
#else
    return static_cast<uint64_t>(ru.ru_maxrss) * 1024ULL;
#endif
}

static double percentileSorted(const std::vector<double>& v, double p) {
    if (v.empty()) return 0.0;
    const size_t idx = static_cast<size_t>(std::llround((v.size() - 1) * p));
    return v[std::min(idx, v.size() - 1)];
}

static std::string jsonEscape(const std::string& s) {
    std::string out;
    out.reserve(s.size() + 8);
    for (char c : s) {
        if (c == '\\') out += "\\\\";
        else if (c == '"') out += "\\\"";
        else out += c;
    }
    return out;
}

}  // namespace

int main(int argc, char** argv) {
    std::string manifestPath;
    std::vector<int> sizes = {128, 256, 512};
    int warmup = 3;
    int rounds = 15;
    int loadRounds = 15;
    int verifySize = 256;
    std::string dumpDir;

    for (int i = 1; i < argc; ++i) {
        std::string arg = argv[i];
        if (arg.rfind("--manifest=", 0) == 0) {
            manifestPath = arg.substr(11);
        } else if (arg.rfind("--sizes=", 0) == 0) {
            sizes = parseCsvInts(arg.substr(8));
        } else if (arg.rfind("--warmup=", 0) == 0) {
            warmup = std::stoi(arg.substr(9));
        } else if (arg.rfind("--rounds=", 0) == 0) {
            rounds = std::stoi(arg.substr(9));
        } else if (arg.rfind("--load-rounds=", 0) == 0) {
            loadRounds = std::stoi(arg.substr(14));
        } else if (arg.rfind("--verify-size=", 0) == 0) {
            verifySize = std::stoi(arg.substr(14));
        } else if (arg.rfind("--dump-dir=", 0) == 0) {
            dumpDir = arg.substr(11);
        }
    }

    if (manifestPath.empty()) {
        std::cerr << "Missing --manifest=<path>\n";
        return 2;
    }

    const auto fixtures = parseManifest(manifestPath);
    if (fixtures.empty()) {
        std::cerr << "Empty manifest: " << manifestPath << "\n";
        return 3;
    }

    using Clock = std::chrono::steady_clock;

    std::ostringstream out;
    out << std::fixed << std::setprecision(3);
    out << "{\n";
    out << "  \"engine\": \"tlottie\",\n";
    out << "  \"config\": {\n";
    out << "    \"threads\": 1,\n";
    out << "    \"antialias\": true,\n";
    out << "    \"channel_order\": \"BGRA\",\n";
    out << "    \"warmup\": " << warmup << ",\n";
    out << "    \"rounds\": " << rounds << ",\n";
    out << "    \"load_rounds\": " << loadRounds << "\n";
    out << "  },\n";
    out << "  \"fixtures\": {\n";

    for (size_t fi = 0; fi < fixtures.size(); ++fi) {
        const auto& fx = fixtures[fi];
        const std::string jsonData = readFileToString(fx.jsonPath);
        if (jsonData.empty()) {
            std::cerr << "Failed to read: " << fx.jsonPath << "\n";
            return 4;
        }

        // Phase A: Load / Parse time (JSON already in RAM)
        std::vector<double> loadUs;
        loadUs.reserve(loadRounds);
        TLottieInstance* inst = nullptr;
        for (int r = 0; r < loadRounds; ++r) {
            const auto t0 = Clock::now();
            TLottieInstance* a = tlottie_new_with_options(
                reinterpret_cast<const uint8_t*>(jsonData.data()),
                jsonData.size(),
                TLOTTIE_FITZ_NONE,
                nullptr,
                0,
                nullptr,
                0,
                TLOTTIE_CHANNEL_BGRA);
            const auto t1 = Clock::now();
            if (!a) {
                std::cerr << "tlottie failed to load: " << fx.name << "\n";
                return 5;
            }
            loadUs.push_back(
                std::chrono::duration<double, std::micro>(t1 - t0).count());
            if (r + 1 == loadRounds) {
                inst = a;
            } else {
                tlottie_drop(a);
            }
        }
        std::sort(loadUs.begin(), loadUs.end());
        const double loadMedian = loadUs[loadUs.size() / 2];
        const double loadMean =
            std::accumulate(loadUs.begin(), loadUs.end(), 0.0) / loadUs.size();

        const uint32_t totalFrames = tlottie_frame_count(inst);
        const uint32_t maxFrame = totalFrames > 0 ? totalFrames - 1 : 0;

        // Optional verification dump (outside timed loop)
        if (!dumpDir.empty()) {
            const size_t vCount = static_cast<size_t>(verifySize) * verifySize;
            std::vector<uint32_t> vpix(vCount, 0);
            const uint32_t vf = std::min(static_cast<uint32_t>(fx.verifyFrame), maxFrame);
            tlottie_render(
                inst,
                static_cast<float>(vf),
                static_cast<uint32_t>(verifySize),
                static_cast<uint32_t>(verifySize),
                vpix.data(),
                vCount,
                1);
            std::ofstream dumpOut(dumpDir + "/" + fx.name + ".argb", std::ios::binary);
            dumpOut.write(reinterpret_cast<const char*>(vpix.data()),
                          static_cast<std::streamsize>(vpix.size() * sizeof(uint32_t)));
        }

        out << "    \"" << jsonEscape(fx.name) << "\": {\n";
        out << "      \"category\": \"" << jsonEscape(fx.category) << "\",\n";
        out << "      \"total_frames_reported\": " << totalFrames << ",\n";
        out << "      \"sample_frames\": " << fx.frames.size() << ",\n";
        out << "      \"load_median_us\": " << loadMedian << ",\n";
        out << "      \"load_mean_us\": " << loadMean << ",\n";
        out << "      \"sizes\": {\n";

        for (size_t si = 0; si < sizes.size(); ++si) {
            const int size = sizes[si];
            const size_t pixelCount = static_cast<size_t>(size) * size;
            std::vector<uint32_t> pixels(pixelCount, 0);

            // Warmup
            for (int w = 0; w < warmup; ++w) {
                for (int f : fx.frames) {
                    const uint32_t fn = std::min(static_cast<uint32_t>(f), maxFrame);
                    tlottie_render(inst, static_cast<float>(fn), size, size, pixels.data(), pixelCount, 1);
                }
            }

            // Verification pass (outside timed loop)
            uint32_t checksum = 0x811c9dc5u;
            size_t totalNonZero = 0;
            for (int f : fx.frames) {
                const uint32_t fn = std::min(static_cast<uint32_t>(f), maxFrame);
                tlottie_render(inst, static_cast<float>(fn), size, size, pixels.data(), pixelCount, 1);
                checksum ^= fnv1a32(pixels.data(), pixelCount);
                totalNonZero += countNonZero(pixels.data(), pixelCount);
            }

            // Timed rounds
            std::vector<double> perRoundUs;
            perRoundUs.reserve(rounds);
            for (int r = 0; r < rounds; ++r) {
                const auto t0 = Clock::now();
                for (int f : fx.frames) {
                    const uint32_t fn = std::min(static_cast<uint32_t>(f), maxFrame);
                    tlottie_render(inst, static_cast<float>(fn), size, size, pixels.data(), pixelCount, 1);
                }
                const auto t1 = Clock::now();
                const double elapsedUs =
                    std::chrono::duration<double, std::micro>(t1 - t0).count();
                perRoundUs.push_back(elapsedUs / static_cast<double>(fx.frames.size()));
            }

            std::sort(perRoundUs.begin(), perRoundUs.end());
            const double medianUs = perRoundUs[perRoundUs.size() / 2];
            const double meanUs =
                std::accumulate(perRoundUs.begin(), perRoundUs.end(), 0.0) /
                perRoundUs.size();
            const double p95Us = percentileSorted(perRoundUs, 0.95);
            const double minUs = perRoundUs.front();
            const double maxUs = perRoundUs.back();
            const double fpsMedian = medianUs > 0.0 ? 1e6 / medianUs : 0.0;

            char hexBuf[16];
            std::snprintf(hexBuf, sizeof(hexBuf), "%08x", checksum);

            out << "        \"" << size << "x" << size << "\": {\n";
            out << "          \"median_us\": " << medianUs << ",\n";
            out << "          \"mean_us\": " << meanUs << ",\n";
            out << "          \"p95_us\": " << p95Us << ",\n";
            out << "          \"min_us\": " << minUs << ",\n";
            out << "          \"max_us\": " << maxUs << ",\n";
            out << "          \"fps_median\": " << fpsMedian << ",\n";
            out << "          \"checksum\": \"" << hexBuf << "\",\n";
            out << "          \"avg_non_zero_pixels\": "
                << (static_cast<double>(totalNonZero) / fx.frames.size()) << "\n";
            out << "        }" << (si + 1 < sizes.size() ? "," : "") << "\n";
        }

        out << "      }\n";
        out << "    }" << (fi + 1 < fixtures.size() ? "," : "") << "\n";
        tlottie_drop(inst);
    }

    out << "  },\n";
    out << "  \"peak_rss_bytes\": " << getPeakRssBytes() << "\n";
    out << "}\n";

    std::cout << out.str();
    return 0;
}
