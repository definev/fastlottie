// Pure software renderer benchmark harness for upstream ThorVG (v1.x).
// Supports --threads=0|4 and --smart-render=0|1.
// Outputs unified JSON metrics to stdout.

#include <thorvg.h>

#include <algorithm>
#include <chrono>
#include <cmath>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <fstream>
#include <iomanip>
#include <iostream>
#include <memory>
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

static void fitPictureCentered(tvg::Picture* pic, float canvasSize) {
    float origW = 0.0f;
    float origH = 0.0f;
    pic->size(&origW, &origH);
    if (origW <= 0.0f || origH <= 0.0f) {
        pic->size(canvasSize, canvasSize);
        pic->translate(0.0f, 0.0f);
        return;
    }
    const float scale = std::min(canvasSize / origW, canvasSize / origH);
    const float scaledW = origW * scale;
    const float scaledH = origH * scale;
    pic->size(scaledW, scaledH);
    pic->translate((canvasSize - scaledW) * 0.5f, (canvasSize - scaledH) * 0.5f);
}

}  // namespace

int main(int argc, char** argv) {
    std::string manifestPath;
    std::vector<int> sizes = {128, 256, 512};
    int warmup = 3;
    int rounds = 15;
    int loadRounds = 15;
    int verifySize = 256;
    uint32_t threads = 0;
    bool smartRender = false;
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
        } else if (arg.rfind("--threads=", 0) == 0) {
            threads = static_cast<uint32_t>(std::stoul(arg.substr(10)));
        } else if (arg.rfind("--smart-render=", 0) == 0) {
            smartRender = (std::stoi(arg.substr(15)) != 0);
        } else if (arg.rfind("--dump-dir=", 0) == 0) {
            dumpDir = arg.substr(11);
        }
    }

    if (manifestPath.empty()) {
        std::cerr << "Missing --manifest=<path>\n";
        return 2;
    }

    if (tvg::Initializer::init(threads) != tvg::Result::Success) {
        std::cerr << "ThorVG Initializer::init failed\n";
        return 3;
    }

    uint32_t maj = 0, min = 0, mic = 0;
    const char* verStr = tvg::Initializer::version(&maj, &min, &mic);

    const auto fixtures = parseManifest(manifestPath);
    if (fixtures.empty()) {
        std::cerr << "Empty manifest: " << manifestPath << "\n";
        tvg::Initializer::term();
        return 4;
    }

    const tvg::EngineOption engineOp =
        smartRender ? tvg::EngineOption::SmartRender : tvg::EngineOption::None;

    using Clock = std::chrono::steady_clock;

    std::ostringstream out;
    out << std::fixed << std::setprecision(3);
    out << "{\n";
    out << "  \"engine\": \"thorvg\",\n";
    out << "  \"version\": \"" << (verStr ? verStr : "unknown") << "\",\n";
    out << "  \"config\": {\n";
    out << "    \"threads\": " << threads << ",\n";
    out << "    \"smart_render\": " << (smartRender ? "true" : "false") << ",\n";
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
            tvg::Initializer::term();
            return 5;
        }

        // Phase A: Load / Parse time (copy=true so ThorVG does not cache by pointer address)
        std::vector<double> loadUs;
        loadUs.reserve(loadRounds);
        float totalFramesF = 0.0f;
        for (int r = 0; r < loadRounds; ++r) {
            const auto t0 = Clock::now();
            auto anim = std::unique_ptr<tvg::Animation>(tvg::Animation::gen());
            auto* pic = anim->picture();
            const auto res = pic->load(
                jsonData.data(),
                static_cast<uint32_t>(jsonData.size()),
                "lottie+json",
                nullptr,
                true);
            const auto t1 = Clock::now();
            if (res != tvg::Result::Success) {
                std::cerr << "ThorVG failed to load: " << fx.name
                          << " (code=" << static_cast<int>(res) << ")\n";
                tvg::Initializer::term();
                return 6;
            }
            if (r == 0) totalFramesF = anim->totalFrame();
            loadUs.push_back(
                std::chrono::duration<double, std::micro>(t1 - t0).count());
        }
        std::sort(loadUs.begin(), loadUs.end());
        const double loadMedian = loadUs[loadUs.size() / 2];
        const double loadMean =
            std::accumulate(loadUs.begin(), loadUs.end(), 0.0) / loadUs.size();

        const float maxFrame = totalFramesF > 1.0f ? (totalFramesF - 1.0f) : 0.0f;

        // Optional verification dump (outside timed loop)
        if (!dumpDir.empty()) {
            auto canvas = std::unique_ptr<tvg::SwCanvas>(tvg::SwCanvas::gen(tvg::EngineOption::None));
            std::vector<uint32_t> vpix(static_cast<size_t>(verifySize) * verifySize, 0);
            canvas->target(vpix.data(), verifySize, verifySize, verifySize, tvg::ColorSpace::ARGB8888);
            auto anim = std::unique_ptr<tvg::Animation>(tvg::Animation::gen());
            auto* pic = anim->picture();
            pic->load(jsonData.data(), static_cast<uint32_t>(jsonData.size()), "lottie+json", nullptr, true);
            fitPictureCentered(pic, static_cast<float>(verifySize));
            canvas->add(pic);
            const float vf = std::min(static_cast<float>(fx.verifyFrame), maxFrame);
            anim->frame(vf);
            canvas->update();
            canvas->draw(true);
            canvas->sync();
            std::ofstream dumpOut(dumpDir + "/" + fx.name + ".argb", std::ios::binary);
            dumpOut.write(reinterpret_cast<const char*>(vpix.data()),
                          static_cast<std::streamsize>(vpix.size() * sizeof(uint32_t)));
        }

        out << "    \"" << jsonEscape(fx.name) << "\": {\n";
        out << "      \"category\": \"" << jsonEscape(fx.category) << "\",\n";
        out << "      \"total_frames_reported\": " << static_cast<int>(std::lround(totalFramesF)) << ",\n";
        out << "      \"sample_frames\": " << fx.frames.size() << ",\n";
        out << "      \"load_median_us\": " << loadMedian << ",\n";
        out << "      \"load_mean_us\": " << loadMean << ",\n";
        out << "      \"sizes\": {\n";

        for (size_t si = 0; si < sizes.size(); ++si) {
            const int size = sizes[si];
            const size_t pixelCount = static_cast<size_t>(size) * size;
            std::vector<uint32_t> pixels(pixelCount, 0);

            auto canvas = std::unique_ptr<tvg::SwCanvas>(tvg::SwCanvas::gen(engineOp));
            canvas->target(pixels.data(), size, size, size, tvg::ColorSpace::ARGB8888);

            auto anim = std::unique_ptr<tvg::Animation>(tvg::Animation::gen());
            auto* pic = anim->picture();
            pic->load(jsonData.data(), static_cast<uint32_t>(jsonData.size()), "lottie+json", nullptr, true);
            fitPictureCentered(pic, static_cast<float>(size));
            canvas->add(pic);

            auto renderOne = [&](int frameIdx) {
                const float fn = std::min(static_cast<float>(frameIdx), maxFrame);
                anim->frame(fn);
                canvas->update();
                canvas->draw(!smartRender);
                canvas->sync();
            };

            // Warmup
            for (int w = 0; w < warmup; ++w) {
                for (int f : fx.frames) renderOne(f);
            }

            // Verification pass (outside timed loop)
            uint32_t checksum = 0x811c9dc5u;
            size_t totalNonZero = 0;
            for (int f : fx.frames) {
                renderOne(f);
                checksum ^= fnv1a32(pixels.data(), pixelCount);
                totalNonZero += countNonZero(pixels.data(), pixelCount);
            }

            // Timed rounds
            std::vector<double> perRoundUs;
            perRoundUs.reserve(rounds);
            for (int r = 0; r < rounds; ++r) {
                const auto t0 = Clock::now();
                for (int f : fx.frames) {
                    renderOne(f);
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
    }

    out << "  },\n";
    out << "  \"peak_rss_bytes\": " << getPeakRssBytes() << "\n";
    out << "}\n";

    tvg::Initializer::term();
    std::cout << out.str();
    return 0;
}
