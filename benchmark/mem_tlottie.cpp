// Standardized cross-framework memory benchmark harness for dkaraush/tlottie (Rust, NEON).
#include <tlottie.h>

#include "mem_probe.h"

int main(int argc, char** argv) {
    std::string manifestPath;
    int size = 256;
    int rounds = 3;
    int copies = 1;
    bool baselineOnly = false;
    std::set<std::string> filter;

    for (int i = 1; i < argc; ++i) {
        std::string arg = argv[i];
        if (arg.rfind("--manifest=", 0) == 0) manifestPath = arg.substr(11);
        else if (arg.rfind("--size=", 0) == 0) size = std::stoi(arg.substr(7));
        else if (arg.rfind("--rounds=", 0) == 0) rounds = std::stoi(arg.substr(9));
        else if (arg.rfind("--copies=", 0) == 0) copies = std::stoi(arg.substr(9));
        else if (arg.rfind("--baseline-only=", 0) == 0) baselineOnly = (std::stoi(arg.substr(16)) != 0);
        else if (arg.rfind("--fixtures=", 0) == 0) filter = flmem::parseCsvSet(arg.substr(11));
    }

    if (manifestPath.empty()) return 2;
    const auto fixtures = flmem::parseManifest(manifestPath, filter);
    if (fixtures.empty()) return 3;

    std::vector<std::string> jsonPayloads;
    jsonPayloads.reserve(fixtures.size());
    for (const auto& fx : fixtures) {
        jsonPayloads.push_back(flmem::readFileToString(fx.jsonPath));
    }

    const auto t0 = flmem::sampleMemory();
    if (baselineOnly) {
        flmem::printJsonResult(
            "tlottie_rust", size, rounds, static_cast<int>(fixtures.size()), copies, true,
            t0, t0, t0, t0, flmem::maxRssBytes(), 0, 0);
        return 0;
    }

    // Phase 1 (T1): Load all (fixtures * copies) scenes into RAM simultaneously.
    struct LoadedAnim {
        TLottieInstance* inst;
        uint32_t maxFrame;
        size_t fxIndex;
    };
    std::vector<LoadedAnim> loaded;
    loaded.reserve(fixtures.size() * static_cast<size_t>(copies));
    for (size_t fi = 0; fi < fixtures.size(); ++fi) {
        for (int c = 0; c < copies; ++c) {
            TLottieInstance* a = tlottie_new_with_options(
                reinterpret_cast<const uint8_t*>(jsonPayloads[fi].data()),
                jsonPayloads[fi].size(),
                TLOTTIE_FITZ_NONE,
                nullptr, 0, nullptr, 0,
                TLOTTIE_CHANNEL_BGRA);
            if (!a) return 4;
            const uint32_t tf = tlottie_frame_count(a);
            const uint32_t mf = tf > 0 ? tf - 1 : 0;
            loaded.push_back({a, mf, fi});
        }
    }
    const auto t1 = flmem::sampleMemory();

    // Phase 2 (T2): Render consecutive frames into 1 shared output pixel buffer.
    const size_t pixelCount = static_cast<size_t>(size) * static_cast<size_t>(size);
    std::vector<uint32_t> pixels(pixelCount, 0);

    uint32_t checksum = 0x811c9dc5u;
    size_t totalNonZero = 0;
    for (auto& item : loaded) {
        const auto& frames = fixtures[item.fxIndex].frames;
        for (int r = 0; r < rounds; ++r) {
            for (int f : frames) {
                const uint32_t fn = std::min(static_cast<uint32_t>(f), item.maxFrame);
                tlottie_render(
                    item.inst,
                    static_cast<float>(fn),
                    static_cast<uint32_t>(size),
                    static_cast<uint32_t>(size),
                    pixels.data(),
                    pixelCount,
                    1);
            }
        }
        checksum ^= flmem::fnv1a32(pixels.data(), pixelCount);
        totalNonZero += flmem::countNonZero(pixels.data(), pixelCount);
    }
    const auto t2 = flmem::sampleMemory();

    // Phase 3 (T3): Dispose everything and measure reclaim / leak.
    for (auto& item : loaded) {
        tlottie_drop(item.inst);
    }
    loaded.clear();
    loaded.shrink_to_fit();
    pixels.clear();
    pixels.shrink_to_fit();
    const auto t3 = flmem::sampleMemory();

    flmem::printJsonResult(
        "tlottie_rust", size, rounds, static_cast<int>(fixtures.size()), copies, false,
        t0, t1, t2, t3, flmem::maxRssBytes(), checksum, totalNonZero);
    return 0;
}
