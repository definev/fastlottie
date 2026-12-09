// Standardized cross-framework memory benchmark harness for ThorVG 1.2 (1T CPU + NEON).
#include <thorvg.h>

#include <cmath>
#include <memory>

#include "mem_probe.h"

namespace {

static void fitPictureCentered(tvg::Picture* pic, float canvasSize) {
    float pw = 0.0f, ph = 0.0f;
    pic->size(&pw, &ph);
    if (pw <= 0.0f || ph <= 0.0f) return;
    const float scale = std::min(canvasSize / pw, canvasSize / ph);
    pic->size(pw * scale, ph * scale);
    pic->translate((canvasSize - pw * scale) * 0.5f, (canvasSize - ph * scale) * 0.5f);
}

} // namespace

int main(int argc, char** argv) {
    std::string manifestPath;
    int size = 256;
    int rounds = 3;
    int copies = 1;
    bool smartRender = false;
    bool baselineOnly = false;
    std::set<std::string> filter;

    for (int i = 1; i < argc; ++i) {
        std::string arg = argv[i];
        if (arg.rfind("--manifest=", 0) == 0) manifestPath = arg.substr(11);
        else if (arg.rfind("--size=", 0) == 0) size = std::stoi(arg.substr(7));
        else if (arg.rfind("--rounds=", 0) == 0) rounds = std::stoi(arg.substr(9));
        else if (arg.rfind("--copies=", 0) == 0) copies = std::stoi(arg.substr(9));
        else if (arg.rfind("--smart-render=", 0) == 0) smartRender = (std::stoi(arg.substr(15)) != 0);
        else if (arg.rfind("--baseline-only=", 0) == 0) baselineOnly = (std::stoi(arg.substr(16)) != 0);
        else if (arg.rfind("--fixtures=", 0) == 0) filter = flmem::parseCsvSet(arg.substr(11));
    }

    if (manifestPath.empty()) return 2;
    const auto fixtures = flmem::parseManifest(manifestPath, filter);
    if (fixtures.empty()) return 3;

    // Preload JSON payloads into RAM before T0 so file I/O is excluded from engine delta.
    std::vector<std::string> jsonPayloads;
    jsonPayloads.reserve(fixtures.size());
    for (const auto& fx : fixtures) {
        jsonPayloads.push_back(flmem::readFileToString(fx.jsonPath));
    }

    const auto t0 = flmem::sampleMemory();
    if (baselineOnly) {
        flmem::printJsonResult(
            smartRender ? "thorvg_smart" : "thorvg_1t",
            size, rounds, static_cast<int>(fixtures.size()), copies, true,
            t0, t0, t0, t0, flmem::maxRssBytes(), 0, 0);
        return 0;
    }

    if (tvg::Initializer::init(0) != tvg::Result::Success) return 4;

    // Phase 1 (T1): Load all (fixtures * copies) scenes into RAM simultaneously.
    struct LoadedAnim {
        std::unique_ptr<tvg::Animation> anim;
        float maxFrame;
        size_t fxIndex;
    };
    std::vector<LoadedAnim> loaded;
    loaded.reserve(fixtures.size() * static_cast<size_t>(copies));
    for (size_t fi = 0; fi < fixtures.size(); ++fi) {
        for (int c = 0; c < copies; ++c) {
            auto anim = std::unique_ptr<tvg::Animation>(tvg::Animation::gen());
            auto* pic = anim->picture();
            const auto res = pic->load(
                jsonPayloads[fi].data(),
                static_cast<uint32_t>(jsonPayloads[fi].size()),
                "lottie+json", nullptr, true);
            if (res != tvg::Result::Success) {
                tvg::Initializer::term();
                return 5;
            }
            fitPictureCentered(pic, static_cast<float>(size));
            const float tf = anim->totalFrame();
            const float mf = tf > 1.0f ? (tf - 1.0f) : 0.0f;
            loaded.push_back({std::move(anim), mf, fi});
        }
    }
    const auto t1 = flmem::sampleMemory();

    // Phase 2 (T2): Render consecutive frames with 1 shared SwCanvas & output buffer.
    const size_t pixelCount = static_cast<size_t>(size) * static_cast<size_t>(size);
    std::vector<uint32_t> pixels(pixelCount, 0);
    const tvg::EngineOption engineOp =
        smartRender ? tvg::EngineOption::SmartRender : tvg::EngineOption::None;
    auto canvas = std::unique_ptr<tvg::SwCanvas>(tvg::SwCanvas::gen(engineOp));
    canvas->target(pixels.data(), size, size, size, tvg::ColorSpace::ARGB8888);

    uint32_t checksum = 0x811c9dc5u;
    size_t totalNonZero = 0;
    for (auto& item : loaded) {
        auto* pic = item.anim->picture();
        canvas->add(pic);
        const auto& frames = fixtures[item.fxIndex].frames;
        for (int r = 0; r < rounds; ++r) {
            for (int f : frames) {
                item.anim->frame(std::min(static_cast<float>(f), item.maxFrame));
                canvas->update();
                canvas->draw(!smartRender);
                canvas->sync();
            }
        }
        checksum ^= flmem::fnv1a32(pixels.data(), pixelCount);
        totalNonZero += flmem::countNonZero(pixels.data(), pixelCount);
        canvas->remove(pic);
    }
    const auto t2 = flmem::sampleMemory();

    // Phase 3 (T3): Dispose everything and measure reclaim / leak.
    canvas.reset();
    loaded.clear();
    loaded.shrink_to_fit();
    pixels.clear();
    pixels.shrink_to_fit();
    tvg::Initializer::term();
    const auto t3 = flmem::sampleMemory();

    flmem::printJsonResult(
        smartRender ? "thorvg_smart" : "thorvg_1t",
        size, rounds, static_cast<int>(fixtures.size()), copies, false,
        t0, t1, t2, t3, flmem::maxRssBytes(), checksum, totalNonZero);
    return 0;
}
