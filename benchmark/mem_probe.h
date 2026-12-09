#pragma once

#include <algorithm>
#include <cstdint>
#include <cstdio>
#include <cstdlib>
#include <fstream>
#include <iostream>
#include <set>
#include <sstream>
#include <string>
#include <sys/resource.h>
#include <vector>

#if defined(__APPLE__)
#include <mach/mach.h>
#include <mach/task_info.h>
#include <malloc/malloc.h>
#endif

namespace flmem {

struct MemSample {
    uint64_t phys_footprint = 0;
    uint64_t resident_size = 0;
    uint64_t c_in_use = 0;
    uint64_t c_allocated = 0;
};

static inline MemSample sampleMemory() {
    MemSample s;
#if defined(__APPLE__)
    task_vm_info_data_t vm;
    mach_msg_type_number_t count = TASK_VM_INFO_COUNT;
    if (task_info(mach_task_self(), TASK_VM_INFO, reinterpret_cast<task_info_t>(&vm), &count) == KERN_SUCCESS) {
        s.phys_footprint = static_cast<uint64_t>(vm.phys_footprint);
        s.resident_size = static_cast<uint64_t>(vm.resident_size);
    }
    malloc_statistics_t ms{};
    malloc_zone_statistics(nullptr, &ms);
    s.c_in_use = static_cast<uint64_t>(ms.size_in_use);
    s.c_allocated = static_cast<uint64_t>(ms.size_allocated);
#endif
    return s;
}

static inline uint64_t maxRssBytes() {
    struct rusage ru{};
    if (getrusage(RUSAGE_SELF, &ru) != 0) return 0;
#if defined(__APPLE__)
    return static_cast<uint64_t>(ru.ru_maxrss);
#else
    return static_cast<uint64_t>(ru.ru_maxrss) * 1024ULL;
#endif
}

struct FixtureEntry {
    std::string name;
    std::string category;
    std::string jsonPath;
    int totalFrames = 1;
    std::vector<int> frames;
};

static inline std::vector<FixtureEntry> parseManifest(const std::string& path,
                                                      const std::set<std::string>& filter) {
    std::vector<FixtureEntry> out;
    std::ifstream in(path);
    std::string line;
    while (std::getline(in, line)) {
        if (line.empty() || line[0] == '#') continue;
        std::vector<std::string> cols;
        std::stringstream ss(line);
        std::string item;
        while (std::getline(ss, item, '\t')) cols.push_back(item);
        if (cols.size() < 5) continue;
        if (!filter.empty() && filter.find(cols[0]) == filter.end()) continue;
        FixtureEntry fx;
        fx.name = cols[0];
        fx.category = cols[1];
        fx.jsonPath = cols[2];
        fx.totalFrames = std::max(1, std::stoi(cols[3]));
        const int maxOffset = std::max(0, fx.totalFrames - 1);
        const int consecCount = std::min(fx.totalFrames, 25);
        const int consecStart = fx.totalFrames > 25 ? (fx.totalFrames / 4) : 0;
        for (int i = 0; i < consecCount; ++i) {
            fx.frames.push_back(std::min(consecStart + i, maxOffset));
        }
        out.push_back(std::move(fx));
    }
    return out;
}

static inline std::set<std::string> parseCsvSet(const std::string& s) {
    std::set<std::string> out;
    std::stringstream ss(s);
    std::string tok;
    while (std::getline(ss, tok, ',')) {
        if (!tok.empty()) out.insert(tok);
    }
    return out;
}

static inline std::string readFileToString(const std::string& path) {
    std::ifstream in(path, std::ios::binary);
    if (!in) return {};
    std::ostringstream ss;
    ss << in.rdbuf();
    return ss.str();
}

static inline uint32_t fnv1a32(const uint32_t* words, size_t count) {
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

static inline size_t countNonZero(const uint32_t* words, size_t count) {
    size_t nz = 0;
    for (size_t i = 0; i < count; ++i) {
        if (words[i] != 0) ++nz;
    }
    return nz;
}

static inline void printJsonResult(
    const std::string& engine,
    int size,
    int rounds,
    int fixtureCount,
    int copies,
    bool baselineOnly,
    const MemSample& t0,
    const MemSample& t1,
    const MemSample& t2,
    const MemSample& t3,
    uint64_t maxRss,
    uint32_t checksum,
    size_t nonZero) {
    std::cout
        << "{"
        << "\"engine\":\"" << engine << "\","
        << "\"size\":" << size << ","
        << "\"rounds\":" << rounds << ","
        << "\"fixtures\":" << fixtureCount << ","
        << "\"copies\":" << copies << ","
        << "\"instances\":" << (fixtureCount * copies) << ","
        << "\"baseline_only\":" << (baselineOnly ? "true" : "false") << ","
        << "\"t0_phys\":" << t0.phys_footprint << ","
        << "\"t1_phys\":" << t1.phys_footprint << ","
        << "\"t2_phys\":" << t2.phys_footprint << ","
        << "\"t3_phys\":" << t3.phys_footprint << ","
        << "\"t0_rss\":" << t0.resident_size << ","
        << "\"t1_rss\":" << t1.resident_size << ","
        << "\"t2_rss\":" << t2.resident_size << ","
        << "\"t3_rss\":" << t3.resident_size << ","
        << "\"t0_c_in_use\":" << t0.c_in_use << ","
        << "\"t1_c_in_use\":" << t1.c_in_use << ","
        << "\"t2_c_in_use\":" << t2.c_in_use << ","
        << "\"t3_c_in_use\":" << t3.c_in_use << ","
        << "\"max_rss_bytes\":" << maxRss << ","
        << "\"checksum\":" << checksum << ","
        << "\"non_zero_pixels\":" << nonZero
        << "}\n";
}

} // namespace flmem
