#include <stddef.h>
#include <stdint.h>
#include <string.h>

#if defined(__ARM_NEON) || defined(__aarch64__)
#include <arm_neon.h>
#elif defined(__SSE2__)
#include <emmintrin.h>
#endif

#if defined(_WIN32)
#define FL_EXPORT __declspec(dllexport)
#else
#define FL_EXPORT __attribute__((visibility("default")))
#endif

#if defined(__aarch64__) && (defined(__ARM_FEATURE_CRC32) || defined(__ANDROID__))
#include <arm_acle.h>
#endif
#if defined(__aarch64__) && defined(__ANDROID__) && !defined(__ARM_FEATURE_CRC32)
#include <asm/hwcap.h>
#include <sys/auxv.h>
#define FL_RUNTIME_ARM_CRC32 1
#endif

#if (defined(__aarch64__) && defined(__ARM_FEATURE_CRC32)) || defined(FL_RUNTIME_ARM_CRC32)
#if defined(FL_RUNTIME_ARM_CRC32)
// Android's default arm64 target does not guarantee CRC instructions. Keep
// them in a separate function and check the kernel's CPU capability first.
__attribute__((target("crc")))
#endif
static uint32_t crc31_arm(const uint8_t *src, size_t count) {
    uint32_t crc = UINT32_MAX;
    while (count >= 8) {
        uint64_t value;
        memcpy(&value, src, sizeof value);
        crc = __crc32d(crc, value);
        src += 8;
        count -= 8;
    }
    while (count--) crc = __crc32b(crc, *src++);
    return (crc ^ UINT32_MAX) & 0x7fffffffu;
}
#endif

static uint32_t crc31(const uint8_t *src, size_t count,
                      const uint32_t *table) {
#if defined(__aarch64__) && defined(__ARM_FEATURE_CRC32)
    (void)table;
    return crc31_arm(src, count);
#else
#if defined(FL_RUNTIME_ARM_CRC32)
    if (count >= 8 && (getauxval(AT_HWCAP) & HWCAP_CRC32)) {
        return crc31_arm(src, count);
    }
#endif
    uint32_t crc = UINT32_MAX;
    while (count--) crc = table[(crc ^ *src++) & 255u] ^ (crc >> 8);
    return (crc ^ UINT32_MAX) & 0x7fffffffu;
#endif
}

static uint32_t read32le(const uint8_t *src) {
    return (uint32_t)src[0] | ((uint32_t)src[1] << 8) |
           ((uint32_t)src[2] << 16) | ((uint32_t)src[3] << 24);
}

static inline int lz4_hash_log(size_t length) {
    if (length <= 4096) return 10;
    if (length <= 65536) return 12;
    return 14;
}

static size_t hash4(uint32_t value, int shift) {
    return (size_t)((value * UINT32_C(2654435761)) >> shift);
}

static inline uint32_t rotl32(uint32_t x, int r) {
    return (x << r) | (x >> (32 - r));
}

static uint32_t secondary_hash32(const uint8_t *data, size_t length, int32_t is_raw) {
    uint32_t h = (UINT32_C(0x9E3779B1) ^ (uint32_t)length ^
                  (is_raw ? UINT32_C(0x517CC1B7) : 0u));
    size_t i = 0;
    while (i + 4 <= length) {
        uint32_t word = read32le(data + i);
        h = rotl32(h + word * UINT32_C(0xC2B2AE3D), 17) * UINT32_C(0x27D4EB2F);
        i += 4;
    }
    while (i < length) {
        h = rotl32(h + (uint32_t)data[i] * UINT32_C(0x165667B1), 11) * UINT32_C(0x9E3779B1);
        i++;
    }
    h ^= h >> 15;
    h *= UINT32_C(0x85EBCA77);
    h ^= h >> 13;
    h *= UINT32_C(0xC2B2AE3D);
    h ^= h >> 16;
    return h;
}

// Same match search, skip policy and raw cutoff as Lz4Codec.compressInto.
// Scratch has 16384 int32 slots. Every read/write stays inside its slice.
static size_t compress_frame(const uint8_t *src, size_t length,
                             uint8_t *dst, int32_t *hash) {
    size_t out = 0, anchor = 0;
    if (length >= 13) {
        const int hash_log = lz4_hash_log(length);
        const int hash_shift = 32 - hash_log;
        const size_t hash_entries = (size_t)1 << hash_log;
        for (size_t i = 0; i < hash_entries; ++i) hash[i] = -1;
        const size_t limit = length - 12, match_limit = length - 5;
        hash[hash4(read32le(src), hash_shift)] = 0;
        size_t ip = 1, forward_hash = hash4(read32le(src + ip), hash_shift);
        for (;;) {
            size_t step = 1, searches = 64, forward = ip, match;
            int32_t candidate;
            do {
                const size_t h = forward_hash;
                ip = forward;
                forward += step;
                step = searches++ >> 6;
                if (forward > limit) goto last_literals;
                forward_hash = hash4(read32le(src + forward), hash_shift);
                candidate = hash[h];
                hash[h] = (int32_t)ip;
            } while (candidate < 0 || ip - (size_t)candidate > 65535 ||
                     read32le(src + candidate) != read32le(src + ip));
            match = (size_t)candidate;
            while (ip > anchor && match > 0 && src[ip - 1] == src[match - 1]) {
                --ip;
                --match;
            }
            for (;;) {
                const size_t literals = ip - anchor, token_pos = out;
                if (out + 1 + literals / 255 + 1 + literals + 2 > length) return length;
                ++out;
                uint8_t token = (uint8_t)((literals >= 15 ? 15 : literals) << 4);
                if (literals >= 15) {
                    size_t extra = literals - 15;
                    while (extra >= 255) { dst[out++] = 255; extra -= 255; }
                    dst[out++] = (uint8_t)extra;
                }
                memcpy(dst + out, src + anchor, literals);
                out += literals;
                const size_t offset = ip - match;
                dst[out++] = (uint8_t)offset;
                dst[out++] = (uint8_t)(offset >> 8);
                size_t cursor = ip + 4, other = match + 4;
                // Compare words without unaligned loads or tail overreads.
                while (cursor + 8 <= match_limit) {
                    uint64_t a, b;
                    memcpy(&a, src + cursor, 8);
                    memcpy(&b, src + other, 8);
                    if (a != b) break;
                    cursor += 8;
                    other += 8;
                }
                while (cursor < match_limit && src[cursor] == src[other]) {
                    ++cursor;
                    ++other;
                }
                const size_t code = cursor - ip - 4;
                if (code >= 15) {
                    token |= 15;
                    size_t extra = code - 15;
                    if (out + extra / 255 + 1 >= length) return length;
                    while (extra >= 255) { dst[out++] = 255; extra -= 255; }
                    dst[out++] = (uint8_t)extra;
                } else {
                    token |= (uint8_t)code;
                }
                dst[token_pos] = token;
                ip = cursor;
                anchor = ip;
                if (ip > limit) goto last_literals;
                hash[hash4(read32le(src + ip - 2), hash_shift)] = (int32_t)(ip - 2);
                const size_t h = hash4(read32le(src + ip), hash_shift);
                candidate = hash[h];
                hash[h] = (int32_t)ip;
                if (candidate < 0 || ip - (size_t)candidate > 65535 ||
                    read32le(src + candidate) != read32le(src + ip)) {
                    ++ip;
                    forward_hash = hash4(read32le(src + ip), hash_shift);
                    break;
                }
                match = (size_t)candidate;
            }
        }
    }
last_literals:;
    const size_t literals = length - anchor;
    const size_t needed = 1 + (literals >= 15 ? (literals - 15) / 255 + 1 : 0) + literals;
    if (out + needed >= length) return length;
    if (literals >= 15) {
        dst[out++] = 0xf0;
        size_t extra = literals - 15;
        while (extra >= 255) { dst[out++] = 255; extra -= 255; }
        dst[out++] = (uint8_t)extra;
    } else {
        dst[out++] = (uint8_t)(literals << 4);
    }
    memcpy(dst + out, src + anchor, literals);
    return out + literals;
}

// Encodes only if smaller than raw. A raw result leaves dst unspecified and
// hashes src. Result packs CRC31 in the high word, stored length in the low
// word; stored length == input length identifies raw, as in the Dart store.
FL_EXPORT int64_t fastlottie_encode_cache_frame(
    const uint8_t *src, size_t length, uint8_t *dst, size_t capacity,
    int32_t *hash, const uint32_t *table
) {
    if (!length || length > 1024 * 1024 || capacity < length) return -1;
    const size_t stored = compress_frame(src, length, dst, hash);
    const uint32_t crc = crc31(stored == length ? src : dst, stored, table);
    return (int64_t)(((uint64_t)crc << 32) | stored);
}

FL_EXPORT int32_t fastlottie_encode_cache_frame_v2(
    const uint8_t *src, size_t length, uint8_t *dst, size_t capacity,
    int32_t *hash, const uint32_t *table, uint32_t *out_meta4
) {
    if (!length || length > 1024 * 1024 || capacity < length || !out_meta4) return -1;
    const size_t stored = compress_frame(src, length, dst, hash);
    const int32_t is_raw = stored == length;
    const uint8_t *payload = is_raw ? src : dst;
    const uint32_t crc = crc31(payload, stored, table);
    const uint32_t fp_hi = (crc & UINT32_C(0x7FFFFFFF)) | (is_raw ? UINT32_C(0x80000000) : 0u);
    uint32_t fp_lo = secondary_hash32(payload, stored, is_raw);
    if (fp_hi == 0u && fp_lo == 0u) fp_lo = 1u;
    out_meta4[0] = (uint32_t)stored;
    out_meta4[1] = crc;
    out_meta4[2] = fp_hi;
    out_meta4[3] = fp_lo;
    return 0;
}

// Expand an LZ4 extension length, rejecting truncation and output overflow.
static int extended_length(const uint8_t **src, const uint8_t *end,
                           size_t *length, size_t limit) {
    uint8_t extra;
    do {
        if (*src == end) return 0;
        extra = *(*src)++;
        if (extra > limit - *length) return 0;
        *length += extra;
    } while (extra == 255);
    return 1;
}

// Exact-size FLC1 payload decoder. Input and output must not alias. No
// overreads or overwrites beyond these slices, including on malformed blocks.
// 0x80000000 skips the checksum for payloads owned by the in-memory cache.
FL_EXPORT int32_t fastlottie_decode_cache_frame(
    const uint8_t *src, size_t src_offset, size_t src_len,
    uint8_t *dst, size_t dst_len, int32_t raw, uint32_t expected_crc,
    const uint32_t *table
) {
    // C is called only for positive lengths from validated Dart slices.
    if (!src_len || !dst_len) return 0;
    src += src_offset;
    if (expected_crc != 0x80000000u &&
        crc31(src, src_len, table) != expected_crc) return 0;
    if (raw) {
        if (src_len != dst_len) return 0;
        memcpy(dst, src, dst_len);
        return 1;
    }

    const uint8_t *end = src + src_len;
    size_t out = 0;
    while (src < end) {
        const uint8_t token = *src++;
        size_t lit = token >> 4;
        if (lit > dst_len - out) return 0;
        if (lit == 15 && !extended_length(&src, end, &lit, dst_len - out)) return 0;
        if (lit > (size_t)(end - src)) return 0;
        memcpy(dst + out, src, lit);
        src += lit;
        out += lit;
        if (src == end) break;

        if (end - src < 2) return 0;
        const size_t offset = (size_t)src[0] | ((size_t)src[1] << 8);
        src += 2;
        if (!offset || offset > out) return 0;

        size_t match = (token & 15u) + 4;
        if (match > dst_len - out) return 0;
        if (match == 19 && !extended_length(&src, end, &match, dst_len - out)) return 0;
        uint8_t *target = dst + out;
        if (offset == 1) {
            memset(target, target[-1], match);
        } else if (offset >= match) {
            memcpy(target, target - offset, match);
        } else {
            // Materialize one period, then double the available prefix. The
            // ranges in each memcpy are disjoint, even for tiny offsets.
            memcpy(target, target - offset, offset);
            for (size_t done = offset; done < match;) {
                const size_t count = done < match - done ? done : match - done;
                memcpy(target + done, target, count);
                done += count;
            }
        }
        out += match;
    }
    return out == dst_len;
}

static inline int row_has_nonzero_u32(const uint32_t *row, int32_t width) {
    int32_t x = 0;
#if defined(__ARM_NEON) || defined(__aarch64__)
    while (x + 16 <= width) {
        uint32x4_t v0 = vld1q_u32(row + x);
        uint32x4_t v1 = vld1q_u32(row + x + 4);
        uint32x4_t v2 = vld1q_u32(row + x + 8);
        uint32x4_t v3 = vld1q_u32(row + x + 12);
        uint32x4_t acc = vorrq_u32(vorrq_u32(v0, v1), vorrq_u32(v2, v3));
        uint64x2_t acc64 = vreinterpretq_u64_u32(acc);
        if ((vgetq_lane_u64(acc64, 0) | vgetq_lane_u64(acc64, 1)) != 0u) return 1;
        x += 16;
    }
    while (x + 4 <= width) {
        uint32x4_t v = vld1q_u32(row + x);
        uint64x2_t v64 = vreinterpretq_u64_u32(v);
        if ((vgetq_lane_u64(v64, 0) | vgetq_lane_u64(v64, 1)) != 0u) return 1;
        x += 4;
    }
#elif defined(__SSE2__)
    const __m128i zero = _mm_setzero_si128();
    while (x + 16 <= width) {
        __m128i v0 = _mm_loadu_si128((const __m128i *)(row + x));
        __m128i v1 = _mm_loadu_si128((const __m128i *)(row + x + 4));
        __m128i v2 = _mm_loadu_si128((const __m128i *)(row + x + 8));
        __m128i v3 = _mm_loadu_si128((const __m128i *)(row + x + 12));
        __m128i acc = _mm_or_si128(_mm_or_si128(v0, v1), _mm_or_si128(v2, v3));
        if (_mm_movemask_epi8(_mm_cmpeq_epi32(acc, zero)) != 0xFFFF) return 1;
        x += 16;
    }
    while (x + 4 <= width) {
        __m128i v = _mm_loadu_si128((const __m128i *)(row + x));
        if (_mm_movemask_epi8(_mm_cmpeq_epi32(v, zero)) != 0xFFFF) return 1;
        x += 4;
    }
#endif
    uint32_t acc = 0;
    while (x < width) acc |= row[x++];
    return acc != 0u;
}

static inline int32_t find_first_nonzero_in_row(const uint32_t *row, int32_t limit) {
    int32_t x = 0;
#if defined(__ARM_NEON) || defined(__aarch64__)
    while (x + 4 <= limit) {
        uint32x4_t v = vld1q_u32(row + x);
        uint64x2_t v64 = vreinterpretq_u64_u32(v);
        if ((vgetq_lane_u64(v64, 0) | vgetq_lane_u64(v64, 1)) != 0u) break;
        x += 4;
    }
#elif defined(__SSE2__)
    const __m128i zero = _mm_setzero_si128();
    while (x + 4 <= limit) {
        __m128i v = _mm_loadu_si128((const __m128i *)(row + x));
        if (_mm_movemask_epi8(_mm_cmpeq_epi32(v, zero)) != 0xFFFF) break;
        x += 4;
    }
#endif
    while (x < limit) {
        if (row[x] != 0u) return x;
        ++x;
    }
    return limit;
}

static inline int32_t find_last_nonzero_in_row(const uint32_t *row,
                                               int32_t width,
                                               int32_t min_limit) {
    int32_t x = width;
#if defined(__ARM_NEON) || defined(__aarch64__)
    while (x - 4 > min_limit) {
        uint32x4_t v = vld1q_u32(row + x - 4);
        uint64x2_t v64 = vreinterpretq_u64_u32(v);
        if ((vgetq_lane_u64(v64, 0) | vgetq_lane_u64(v64, 1)) != 0u) break;
        x -= 4;
    }
#elif defined(__SSE2__)
    const __m128i zero = _mm_setzero_si128();
    while (x - 4 > min_limit) {
        __m128i v = _mm_loadu_si128((const __m128i *)(row + x - 4));
        if (_mm_movemask_epi8(_mm_cmpeq_epi32(v, zero)) != 0xFFFF) break;
        x -= 4;
    }
#endif
    while (x - 1 > min_limit) {
        --x;
        if (row[x] != 0u) return x;
    }
    return min_limit;
}

// Finds inclusive non-zero pixel bounds {minX, minY, maxX, maxY}.
// Returns 1 if any non-zero pixel exists, 0 if the entire frame is transparent.
FL_EXPORT int32_t fastlottie_find_nonzero_bbox(
    const uint32_t *pixels, int32_t pixel_offset, int32_t width, int32_t height,
    int32_t *out_bounds4
) {
    if (!pixels || !out_bounds4 || width <= 0 || height <= 0 || pixel_offset < 0) {
        return 0;
    }
    pixels += (size_t)pixel_offset;
    int32_t min_y = 0;
    while (min_y < height &&
           !row_has_nonzero_u32(pixels + (size_t)min_y * (size_t)width, width)) {
        ++min_y;
    }
    if (min_y == height) {
        out_bounds4[0] = 0;
        out_bounds4[1] = 0;
        out_bounds4[2] = 0;
        out_bounds4[3] = 0;
        return 0;
    }
    int32_t max_y = height - 1;
    while (max_y > min_y &&
           !row_has_nonzero_u32(pixels + (size_t)max_y * (size_t)width, width)) {
        --max_y;
    }
    int32_t min_x = width - 1;
    int32_t max_x = 0;
    for (int32_t y = min_y; y <= max_y; ++y) {
        const uint32_t *row = pixels + (size_t)y * (size_t)width;
        if (min_x > 0) {
            const int32_t left = find_first_nonzero_in_row(row, min_x);
            if (left < min_x) min_x = left;
        }
        if (max_x < width - 1) {
            const int32_t right = find_last_nonzero_in_row(row, width, max_x);
            if (right > max_x) max_x = right;
        }
        if (min_x == 0 && max_x == width - 1) break;
    }
    out_bounds4[0] = min_x;
    out_bounds4[1] = min_y;
    out_bounds4[2] = max_x;
    out_bounds4[3] = max_y;
    return 1;
}

FL_EXPORT void fastlottie_copy_cropped_u32(
    const uint32_t *src, int32_t src_base_offset, int32_t src_stride,
    uint32_t *dst, int32_t dst_base_offset, int32_t dst_stride,
    int32_t crop_x, int32_t crop_y, int32_t crop_w, int32_t crop_h
) {
    if (!src || !dst || crop_w <= 0 || crop_h <= 0 ||
        src_base_offset < 0 || dst_base_offset < 0 ||
        crop_x < 0 || crop_y < 0 ||
        src_stride < crop_x + crop_w || dst_stride < crop_w) {
        return;
    }
    const uint32_t *sp = src + (size_t)src_base_offset +
                         (size_t)crop_y * (size_t)src_stride + (size_t)crop_x;
    uint32_t *dp = dst + (size_t)dst_base_offset;
    const size_t row_bytes = (size_t)crop_w * sizeof(uint32_t);
    for (int32_t y = 0; y < crop_h; ++y) {
        memcpy(dp, sp, row_bytes);
        sp += (size_t)src_stride;
        dp += (size_t)dst_stride;
    }
}

FL_EXPORT int32_t fastlottie_pixels_equal_u32(
    const uint32_t *a, int32_t a_offset,
    const uint32_t *b, int32_t b_offset,
    int32_t count
) {
    if (count <= 0) return 1;
    if (!a || !b || a_offset < 0 || b_offset < 0) return 0;
    return memcmp(a + (size_t)a_offset, b + (size_t)b_offset,
                  (size_t)count * sizeof(uint32_t)) == 0 ? 1 : 0;
}

static inline void fl_fp_init(int32_t full_w, int32_t full_h,
                              int32_t crop_x, int32_t crop_y,
                              int32_t crop_w, int32_t crop_h,
                              uint32_t *out_h1, uint32_t *out_h2) {
    uint32_t h1 = UINT32_C(0x9E3779B1) ^
                  (((uint32_t)full_w & 0xFFFFu) | (((uint32_t)full_h & 0xFFFFu) << 16));
    uint32_t h2 = UINT32_C(0x85EBCA77) ^
                  (((uint32_t)crop_x & 0xFFFFu) | (((uint32_t)crop_y & 0xFFFFu) << 16));
    const uint32_t dims =
        ((uint32_t)crop_w & 0xFFFFu) | (((uint32_t)crop_h & 0xFFFFu) << 16);
    h1 = rotl32(h1 + dims * UINT32_C(0xC2B2AE3D), 13) * UINT32_C(0x27D4EB2F);
    h2 = rotl32(h2 + dims * UINT32_C(0x165667B1), 17) * UINT32_C(0x9E3779B1);
    *out_h1 = h1;
    *out_h2 = h2;
}

static inline void fl_fp_row(const uint32_t *row, int32_t len,
                             uint32_t *io_h1, uint32_t *io_h2) {
    uint32_t h1 = *io_h1;
    uint32_t h2 = *io_h2;
    for (int32_t x = 0; x < len; ++x) {
        const uint32_t w = row[x];
        h1 = rotl32(h1 + w * UINT32_C(0xC2B2AE3D), 17) * UINT32_C(0x27D4EB2F);
        h2 = rotl32(h2 ^ (w * UINT32_C(0x165667B1)), 13) * UINT32_C(0x85EBCA6B);
    }
    *io_h1 = h1;
    *io_h2 = h2;
}

static inline void fl_fp_finish(uint32_t h1, uint32_t h2,
                                uint32_t *out_hi, uint32_t *out_lo) {
    h1 ^= h1 >> 15;
    h1 *= UINT32_C(0x85EBCA77);
    h1 ^= h1 >> 13;
    h1 *= UINT32_C(0xC2B2AE3D);
    h1 ^= h1 >> 16;

    h2 ^= h2 >> 16;
    h2 *= UINT32_C(0xC2B2AE3D);
    h2 ^= h2 >> 13;
    h2 *= UINT32_C(0x27D4EB2F);
    h2 ^= h2 >> 15;

    if (h1 == 0u && h2 == 0u) h2 = 1u;
    *out_hi = h1;
    *out_lo = h2;
}

FL_EXPORT void fastlottie_fingerprint_cropped_u32(
    const uint32_t *src, int32_t src_base_offset, int32_t src_stride,
    int32_t full_w, int32_t full_h,
    int32_t crop_x, int32_t crop_y, int32_t crop_w, int32_t crop_h,
    uint32_t *out_fp2
) {
    if (!out_fp2) return;
    uint32_t h1, h2;
    fl_fp_init(full_w, full_h, crop_x, crop_y, crop_w, crop_h, &h1, &h2);
    if (src && crop_w > 0 && crop_h > 0 && src_base_offset >= 0 &&
        crop_x >= 0 && crop_y >= 0 && src_stride >= crop_x + crop_w) {
        const uint32_t *sp = src + (size_t)src_base_offset +
                             (size_t)crop_y * (size_t)src_stride +
                             (size_t)crop_x;
        for (int32_t y = 0; y < crop_h; ++y) {
            fl_fp_row(sp, crop_w, &h1, &h2);
            sp += (size_t)src_stride;
        }
    }
    fl_fp_finish(h1, h2, &out_fp2[0], &out_fp2[1]);
}

static inline int32_t count_zero_run_u32(const uint32_t *row, int32_t x,
                                         int32_t limit) {
    int32_t p = x;
#if defined(__ARM_NEON) || defined(__aarch64__)
    while (p + 4 <= limit) {
        uint32x4_t v = vld1q_u32(row + p);
        uint64x2_t v64 = vreinterpretq_u64_u32(v);
        if ((vgetq_lane_u64(v64, 0) | vgetq_lane_u64(v64, 1)) != 0u) break;
        p += 4;
    }
#elif defined(__SSE2__)
    const __m128i zero = _mm_setzero_si128();
    while (p + 4 <= limit) {
        __m128i v = _mm_loadu_si128((const __m128i *)(row + p));
        if (_mm_movemask_epi8(_mm_cmpeq_epi32(v, zero)) != 0xFFFF) break;
        p += 4;
    }
#endif
    while (p < limit && row[p] == 0u) ++p;
    return p - x;
}

static inline int32_t count_repeat_run_u32(const uint32_t *row, int32_t x,
                                           int32_t limit, uint32_t val) {
    int32_t p = x;
#if defined(__ARM_NEON) || defined(__aarch64__)
    const uint32x4_t target = vdupq_n_u32(val);
    while (p + 4 <= limit) {
        uint32x4_t v = vld1q_u32(row + p);
        uint32x4_t diff = veorq_u32(v, target);
        uint64x2_t d64 = vreinterpretq_u64_u32(diff);
        if ((vgetq_lane_u64(d64, 0) | vgetq_lane_u64(d64, 1)) != 0u) break;
        p += 4;
    }
#elif defined(__SSE2__)
    const __m128i target = _mm_set1_epi32((int)val);
    while (p + 4 <= limit) {
        __m128i v = _mm_loadu_si128((const __m128i *)(row + p));
        if (_mm_movemask_epi8(_mm_cmpeq_epi32(v, target)) != 0xFFFF) break;
        p += 4;
    }
#endif
    while (p < limit && row[p] == val) ++p;
    return p - x;
}

static inline void fill_u32_simd(uint32_t *dst, int32_t count, uint32_t val) {
    int32_t i = 0;
#if defined(__ARM_NEON) || defined(__aarch64__)
    const uint32x4_t v = vdupq_n_u32(val);
    while (i + 16 <= count) {
        vst1q_u32(dst + i, v);
        vst1q_u32(dst + i + 4, v);
        vst1q_u32(dst + i + 8, v);
        vst1q_u32(dst + i + 12, v);
        i += 16;
    }
    while (i + 4 <= count) {
        vst1q_u32(dst + i, v);
        i += 4;
    }
#elif defined(__SSE2__)
    const __m128i v = _mm_set1_epi32((int)val);
    while (i + 16 <= count) {
        _mm_storeu_si128((__m128i *)(dst + i), v);
        _mm_storeu_si128((__m128i *)(dst + i + 4), v);
        _mm_storeu_si128((__m128i *)(dst + i + 8), v);
        _mm_storeu_si128((__m128i *)(dst + i + 12), v);
        i += 16;
    }
    while (i + 4 <= count) {
        _mm_storeu_si128((__m128i *)(dst + i), v);
        i += 4;
    }
#endif
    while (i < count) dst[i++] = val;
}

// Encodes cropped BGRA8888 pixels [crop_y..crop_y+crop_h) x [crop_x..crop_x+crop_w)
// into FLR32 (32-bit aligned pixel RLE) with optional fused canonical 64-bit
// fingerprint. Aborts and signals raw (out_meta3[0] = 0xFFFFFFFF) if the
// encoded stream is not strictly smaller than crop_w * crop_h words.
FL_EXPORT int32_t fastlottie_rle32_encode_cropped(
    const uint32_t *src, int32_t src_base_offset, int32_t src_stride,
    int32_t full_w, int32_t full_h,
    int32_t crop_x, int32_t crop_y, int32_t crop_w, int32_t crop_h,
    uint32_t *dst, int32_t dst_cap_words, int32_t compute_fp,
    uint32_t *out_meta3
) {
    if (!src || !dst || !out_meta3 || src_base_offset < 0 ||
        crop_x < 0 || crop_y < 0 || crop_w <= 0 || crop_h <= 0 ||
        src_stride < crop_x + crop_w ||
        full_w <= 0 || full_h <= 0 ||
        (int64_t)full_w * (int64_t)full_h > 67108864) {
        return -1;
    }
    const int32_t crop_pixels = crop_w * crop_h;
    const int32_t limit = dst_cap_words < crop_pixels ? dst_cap_words : crop_pixels;
    uint32_t h1 = 0, h2 = 0;
    if (compute_fp) {
        fl_fp_init(full_w, full_h, crop_x, crop_y, crop_w, crop_h, &h1, &h2);
    }

    int32_t out = 0;
    int32_t last_op = -1;
    int32_t last_tag_pos = -1;
    uint32_t last_rep_pixel = 0;
    int aborted = 0;

    const uint32_t *sp = src + (size_t)src_base_offset +
                         (size_t)crop_y * (size_t)src_stride +
                         (size_t)crop_x;

    for (int32_t y = 0; y < crop_h; ++y) {
        if (compute_fp) fl_fp_row(sp, crop_w, &h1, &h2);
        if (!aborted) {
            int32_t x = 0;
            while (x < crop_w) {
                const uint32_t v = sp[x];
                if (v == 0u) {
                    const int32_t run = count_zero_run_u32(sp, x, crop_w);
                    if (run >= 2 || (last_op != 2 && run >= 1)) {
                        if (last_op == 0) {
                            dst[last_tag_pos] += (uint32_t)run;
                        } else {
                            if (out + 1 >= limit) { aborted = 1; break; }
                            last_tag_pos = out;
                            dst[out++] = (uint32_t)run; // op 0 (ZERO)
                            last_op = 0;
                        }
                        x += run;
                        continue;
                    }
                } else if (x + 2 < crop_w && sp[x + 1] == v && sp[x + 2] == v) {
                    const int32_t run = count_repeat_run_u32(sp, x, crop_w, v);
                    if (last_op == 1 && last_rep_pixel == v) {
                        dst[last_tag_pos] += (uint32_t)run;
                    } else {
                        if (out + 2 >= limit) { aborted = 1; break; }
                        last_tag_pos = out;
                        dst[out++] = UINT32_C(0x40000000) | (uint32_t)run; // op 1 (REPEAT)
                        dst[out++] = v;
                        last_op = 1;
                        last_rep_pixel = v;
                    }
                    x += run;
                    continue;
                }

                // Scan literal run until a >=2 zero run or >=3 repeat run.
                const int32_t lit_start = x;
                ++x;
                while (x < crop_w) {
                    const uint32_t cur = sp[x];
                    if (cur == 0u) {
                        if (x + 1 < crop_w && sp[x + 1] == 0u) break;
                    } else if (x + 2 < crop_w && sp[x + 1] == cur &&
                               sp[x + 2] == cur) {
                        break;
                    }
                    ++x;
                }
                const int32_t lit_len = x - lit_start;
                if (last_op == 2) {
                    if (out + lit_len >= limit) { aborted = 1; break; }
                    dst[last_tag_pos] += (uint32_t)lit_len;
                    memcpy(dst + out, sp + lit_start,
                           (size_t)lit_len * sizeof(uint32_t));
                    out += lit_len;
                } else {
                    if (out + 1 + lit_len >= limit) { aborted = 1; break; }
                    last_tag_pos = out;
                    dst[out++] = UINT32_C(0x80000000) | (uint32_t)lit_len; // op 2 (LITERAL)
                    memcpy(dst + out, sp + lit_start,
                           (size_t)lit_len * sizeof(uint32_t));
                    out += lit_len;
                    last_op = 2;
                }
            }
        }
        sp += (size_t)src_stride;
    }

    if (compute_fp) {
        fl_fp_finish(h1, h2, &out_meta3[1], &out_meta3[2]);
    } else {
        out_meta3[1] = 0u;
        out_meta3[2] = 0u;
    }
    out_meta3[0] = (aborted || out >= crop_pixels) ? UINT32_C(0xFFFFFFFF) : (uint32_t)out;
    return 0;
}

// Decodes an FLR32 stream directly into a destination sub-rectangle
// [dst_y..dst_y+crop_h) x [dst_x..dst_x+crop_w) inside `dst + dst_base_offset`
// with row stride `dst_stride`. Returns 1 on exact decode, 0 on malformed stream.
FL_EXPORT int32_t fastlottie_rle32_decode_strided(
    const uint32_t *src, int32_t src_words,
    uint32_t *dst, int32_t dst_base_offset, int32_t dst_stride,
    int32_t dst_x, int32_t dst_y, int32_t crop_w, int32_t crop_h
) {
    if (!src || !dst || src_words <= 0 || dst_base_offset < 0 ||
        dst_x < 0 || dst_y < 0 || crop_w <= 0 || crop_h <= 0 ||
        dst_stride < dst_x + crop_w) {
        return 0;
    }
    const int32_t total_pixels = crop_w * crop_h;
    uint32_t *dp = dst + (size_t)dst_base_offset +
                   (size_t)dst_y * (size_t)dst_stride + (size_t)dst_x;

    // Contiguous fast path: single flat output stream with zero row-splitting.
    if (dst_x == 0 && dst_stride == crop_w) {
        int32_t in = 0;
        int32_t out = 0;
        while (in < src_words) {
            const uint32_t tag = src[in++];
            const uint32_t op = tag >> 30;
            const int32_t count = (int32_t)(tag & UINT32_C(0x3FFFFFFF));
            if (count <= 0 || count > total_pixels - out) return 0;
            if (op == 0u) {
                memset(dp + out, 0, (size_t)count * sizeof(uint32_t));
            } else if (op == 1u) {
                if (in >= src_words) return 0;
                const uint32_t pixel = src[in++];
                fill_u32_simd(dp + out, count, pixel);
            } else if (op == 2u) {
                if (count > src_words - in) return 0;
                memcpy(dp + out, src + in, (size_t)count * sizeof(uint32_t));
                in += count;
            } else {
                return 0;
            }
            out += count;
        }
        return out == total_pixels ? 1 : 0;
    }

    // Strided path: decodes directly into sub-rect of larger union strip slot.
    const int32_t row_gap = dst_stride - crop_w;
    int32_t in = 0;
    int32_t produced = 0;
    int32_t col = 0;
    while (in < src_words) {
        const uint32_t tag = src[in++];
        const uint32_t op = tag >> 30;
        int32_t rem = (int32_t)(tag & UINT32_C(0x3FFFFFFF));
        if (rem <= 0 || rem > total_pixels - produced) return 0;
        if (op == 0u) {
            produced += rem;
            while (rem > 0) {
                const int32_t row_rem = crop_w - col;
                const int32_t n = rem < row_rem ? rem : row_rem;
                memset(dp, 0, (size_t)n * sizeof(uint32_t));
                dp += n;
                col += n;
                rem -= n;
                if (col == crop_w) {
                    col = 0;
                    dp += row_gap;
                }
            }
        } else if (op == 1u) {
            if (in >= src_words) return 0;
            const uint32_t pixel = src[in++];
            produced += rem;
            while (rem > 0) {
                const int32_t row_rem = crop_w - col;
                const int32_t n = rem < row_rem ? rem : row_rem;
                fill_u32_simd(dp, n, pixel);
                dp += n;
                col += n;
                rem -= n;
                if (col == crop_w) {
                    col = 0;
                    dp += row_gap;
                }
            }
        } else if (op == 2u) {
            if (rem > src_words - in) return 0;
            produced += rem;
            while (rem > 0) {
                const int32_t row_rem = crop_w - col;
                const int32_t n = rem < row_rem ? rem : row_rem;
                memcpy(dp, src + in, (size_t)n * sizeof(uint32_t));
                in += n;
                dp += n;
                col += n;
                rem -= n;
                if (col == crop_w) {
                    col = 0;
                    dp += row_gap;
                }
            }
        } else {
            return 0;
        }
    }
    return produced == total_pixels ? 1 : 0;
}

static inline uint32_t flq_hash_u32(uint32_t px) {
    const uint32_t b = px & 0xFFu;
    const uint32_t g = (px >> 8) & 0xFFu;
    const uint32_t r = (px >> 16) & 0xFFu;
    const uint32_t a = px >> 24;
    return (b * 3u + g * 5u + r * 7u + a * 11u) & 63u;
}

static inline int32_t count_prev_row_match_u32(const uint32_t *row,
                                               const uint32_t *prev_row,
                                               int32_t x, int32_t limit) {
    int32_t p = x;
#if defined(__ARM_NEON) || defined(__aarch64__)
    while (p + 4 <= limit) {
        uint32x4_t a = vld1q_u32(row + p);
        uint32x4_t b = vld1q_u32(prev_row + p);
        uint32x4_t diff = veorq_u32(a, b);
        uint64x2_t d64 = vreinterpretq_u64_u32(diff);
        if ((vgetq_lane_u64(d64, 0) | vgetq_lane_u64(d64, 1)) != 0u) break;
        p += 4;
    }
#elif defined(__SSE2__)
    while (p + 4 <= limit) {
        __m128i a = _mm_loadu_si128((const __m128i *)(row + p));
        __m128i b = _mm_loadu_si128((const __m128i *)(prev_row + p));
        if (_mm_movemask_epi8(_mm_cmpeq_epi32(a, b)) != 0xFFFF) break;
        p += 4;
    }
#endif
    while (p < limit && row[p] == prev_row[p]) ++p;
    return p - x;
}

// FLQ: Cropped QOI + PrevRow + LongRun byte-stream codec for L1 RAM cache.
// Opcodes (BGRA8888 uint32 pixels):
//   0x00..0x3F: INDEX[64]
//   0x40..0x7F: DIFF (dr, dg, db in -2..1, same alpha)
//   0x80..0xBF: LUMA (dg in -32..31, dr-dg/db-dg in -8..7, same alpha) + 1B
//   0xC0..0xDD: RUN of prevPx, len 1..30
//   0xDE + u8 : RUN of prevPx, len 31..286
//   0xDF + u16: RUN of prevPx, len 287..65822
//   0xE0..0xED: PREV_ROW copy (row y-1), len 2..15
//   0xEE + u8 : PREV_ROW copy (row y-1), len 16..271
//   0xEF + u16: PREV_ROW copy (row y-1), len 272..65807
//   0xF0..0xFB: ZERO_RUN (sets prevPx = 0), len 1..12
//   0xFC + u8 : ZERO_RUN (sets prevPx = 0), len 13..268
//   0xFD + u16: ZERO_RUN (sets prevPx = 0), len 269..65804
//   0xFE + 3B : RGB (B, G, R, same alpha as prevPx)
//   0xFF + 4B : RGBA (B, G, R, A)
// Computes the canonical 64-bit fingerprint in the same row pass.
FL_EXPORT int32_t fastlottie_flq_encode_cropped(
    const uint32_t *src, int32_t src_base_offset, int32_t src_stride,
    int32_t full_w, int32_t full_h,
    int32_t crop_x, int32_t crop_y, int32_t crop_w, int32_t crop_h,
    uint8_t *dst, int32_t dst_cap_bytes, int32_t compute_fp,
    uint32_t *out_meta3
) {
    if (!src || !dst || !out_meta3 || src_base_offset < 0 ||
        crop_x < 0 || crop_y < 0 || crop_w <= 0 || crop_h <= 0 ||
        src_stride < crop_x + crop_w ||
        full_w <= 0 || full_h <= 0 ||
        (int64_t)full_w * (int64_t)full_h > 67108864) {
        return -1;
    }

    const int64_t crop_bytes_64 = (int64_t)crop_w * (int64_t)crop_h * 4;
    if (crop_bytes_64 <= 0 || crop_bytes_64 > INT32_MAX) return -1;
    const int32_t crop_bytes = (int32_t)crop_bytes_64;
    const int32_t raw_limit = dst_cap_bytes < crop_bytes ? dst_cap_bytes : crop_bytes;
    const int32_t safe_limit = raw_limit - 6;

    uint32_t h1 = 0, h2 = 0;
    if (compute_fp) {
        fl_fp_init(full_w, full_h, crop_x, crop_y, crop_w, crop_h, &h1, &h2);
    }

    uint32_t index[64];
    memset(index, 0, sizeof(index));
    uint32_t prev = 0u;
    int32_t out = 0;
    int aborted = safe_limit <= 0;

    for (int32_t y = 0; y < crop_h; ++y) {
        const uint32_t *row = src + (size_t)src_base_offset +
                              (size_t)(crop_y + y) * (size_t)src_stride +
                              (size_t)crop_x;
        const uint32_t *prev_row = y > 0 ? (row - (size_t)src_stride) : NULL;
        if (compute_fp) {
            fl_fp_row(row, crop_w, &h1, &h2);
        }
        if (aborted) continue;

        int32_t x = 0;
        while (x < crop_w) {
            if (out >= safe_limit) {
                aborted = 1;
                break;
            }
            const uint32_t px = row[x];

            // 1. Run of prev pixel (covers transparent runs when prev == 0).
            if (px == prev) {
                int32_t run = px == 0u
                    ? count_zero_run_u32(row, x, crop_w)
                    : count_repeat_run_u32(row, x, crop_w, prev);
                x += run;
                while (run > 0) {
                    if (out >= safe_limit) {
                        aborted = 1;
                        break;
                    }
                    const int32_t chunk = run > 65822 ? 65822 : run;
                    if (chunk <= 30) {
                        dst[out++] = (uint8_t)(0xC0u + (uint32_t)(chunk - 1));
                    } else if (chunk <= 286) {
                        dst[out++] = 0xDEu;
                        dst[out++] = (uint8_t)(chunk - 31);
                    } else {
                        const uint32_t v = (uint32_t)(chunk - 287);
                        dst[out++] = 0xDFu;
                        dst[out++] = (uint8_t)(v & 0xFFu);
                        dst[out++] = (uint8_t)(v >> 8);
                    }
                    run -= chunk;
                }
                if (aborted) break;
                continue;
            }

            // 2. Transparent zero run when prev != 0.
            if (px == 0u) {
                int32_t run = count_zero_run_u32(row, x, crop_w);
                x += run;
                prev = 0u;
                while (run > 0) {
                    if (out >= safe_limit) {
                        aborted = 1;
                        break;
                    }
                    const int32_t chunk = run > 65804 ? 65804 : run;
                    if (chunk <= 12) {
                        dst[out++] = (uint8_t)(0xF0u + (uint32_t)(chunk - 1));
                    } else if (chunk <= 268) {
                        dst[out++] = 0xFCu;
                        dst[out++] = (uint8_t)(chunk - 13);
                    } else {
                        const uint32_t v = (uint32_t)(chunk - 269);
                        dst[out++] = 0xFDu;
                        dst[out++] = (uint8_t)(v & 0xFFu);
                        dst[out++] = (uint8_t)(v >> 8);
                    }
                    run -= chunk;
                }
                if (aborted) break;
                continue;
            }

            // 3. Previous-row vertical copy (len >= 2).
            if (prev_row != NULL && px == prev_row[x] && x + 1 < crop_w &&
                row[x + 1] == prev_row[x + 1]) {
                int32_t run = count_prev_row_match_u32(row, prev_row, x, crop_w);
                prev = row[x + run - 1];
                x += run;
                while (run >= 2) {
                    if (out >= safe_limit) {
                        aborted = 1;
                        break;
                    }
                    int32_t chunk = run > 65807 ? 65807 : run;
                    if (run - chunk == 1) chunk -= 1;
                    if (chunk <= 15) {
                        dst[out++] = (uint8_t)(0xE0u + (uint32_t)(chunk - 2));
                    } else if (chunk <= 271) {
                        dst[out++] = 0xEEu;
                        dst[out++] = (uint8_t)(chunk - 16);
                    } else {
                        const uint32_t v = (uint32_t)(chunk - 272);
                        dst[out++] = 0xEFu;
                        dst[out++] = (uint8_t)(v & 0xFFu);
                        dst[out++] = (uint8_t)(v >> 8);
                    }
                    run -= chunk;
                }
                if (aborted) break;
                continue;
            }

            // 4. 64-entry running pixel palette index.
            const uint32_t h = flq_hash_u32(px);
            if (index[h] == px) {
                dst[out++] = (uint8_t)h;
                prev = px;
                ++x;
                continue;
            }
            index[h] = px;

            // 5. Small channel diff, luma diff, RGB, or RGBA literal.
            if ((px >> 24) == (prev >> 24)) {
                const int32_t db = (int32_t)(px & 0xFFu) - (int32_t)(prev & 0xFFu);
                const int32_t dg =
                    (int32_t)((px >> 8) & 0xFFu) - (int32_t)((prev >> 8) & 0xFFu);
                const int32_t dr =
                    (int32_t)((px >> 16) & 0xFFu) - (int32_t)((prev >> 16) & 0xFFu);
                if (dr >= -2 && dr <= 1 && dg >= -2 && dg <= 1 &&
                    db >= -2 && db <= 1) {
                    dst[out++] = (uint8_t)(0x40u |
                                           ((uint32_t)(dr + 2) << 4) |
                                           ((uint32_t)(dg + 2) << 2) |
                                           (uint32_t)(db + 2));
                } else {
                    const int32_t dr_g = dr - dg;
                    const int32_t db_g = db - dg;
                    if (dg >= -32 && dg <= 31 && dr_g >= -8 && dr_g <= 7 &&
                        db_g >= -8 && db_g <= 7) {
                        dst[out++] = (uint8_t)(0x80u | (uint32_t)(dg + 32));
                        dst[out++] = (uint8_t)(((uint32_t)(dr_g + 8) << 4) |
                                               (uint32_t)(db_g + 8));
                    } else {
                        dst[out++] = 0xFEu;
                        dst[out++] = (uint8_t)(px & 0xFFu);
                        dst[out++] = (uint8_t)((px >> 8) & 0xFFu);
                        dst[out++] = (uint8_t)((px >> 16) & 0xFFu);
                    }
                }
            } else {
                dst[out++] = 0xFFu;
                dst[out++] = (uint8_t)(px & 0xFFu);
                dst[out++] = (uint8_t)((px >> 8) & 0xFFu);
                dst[out++] = (uint8_t)((px >> 16) & 0xFFu);
                dst[out++] = (uint8_t)(px >> 24);
            }
            prev = px;
            ++x;
        }
    }

    if (compute_fp) {
        fl_fp_finish(h1, h2, &out_meta3[1], &out_meta3[2]);
    } else {
        out_meta3[1] = 0u;
        out_meta3[2] = 0u;
    }

    if (aborted || out >= crop_bytes) {
        out_meta3[0] = UINT32_C(0xFFFFFFFF);
        return 0;
    }
    out_meta3[0] = (uint32_t)out;
    return out;
}

// Decodes an FLQ stream directly into strided destination sub-rect
// [dst_y..dst_y+crop_h) x [dst_x..dst_x+crop_w) inside dst + dst_base_offset.
// When skip_zero_runs != 0, caller guarantees target sub-rect is pre-zeroed.
// Returns 1 on success, 0 on malformed/out-of-bounds stream.
FL_EXPORT int32_t fastlottie_flq_decode_strided(
    const uint8_t *src, int32_t src_len,
    uint32_t *dst, int32_t dst_base_offset, int32_t dst_stride,
    int32_t dst_x, int32_t dst_y, int32_t crop_w, int32_t crop_h,
    int32_t skip_zero_runs
) {
    if (!src || !dst || src_len <= 0 || dst_base_offset < 0 ||
        dst_x < 0 || dst_y < 0 || crop_w <= 0 || crop_h <= 0 ||
        dst_stride < dst_x + crop_w) {
        return 0;
    }
    const int64_t total_64 = (int64_t)crop_w * (int64_t)crop_h;
    if (total_64 <= 0 || total_64 > INT32_MAX) return 0;
    const int32_t total = (int32_t)total_64;

    uint32_t index[64];
    memset(index, 0, sizeof(index));
    uint32_t prev = 0u;
    int32_t ip = 0;
    int32_t produced = 0;
    int32_t col = 0;
    uint32_t *dp = dst + (size_t)dst_base_offset +
                   (size_t)dst_y * (size_t)dst_stride + (size_t)dst_x;
    const int32_t row_gap = dst_stride - crop_w;

    while (ip < src_len) {
        const uint8_t tag = src[ip++];
        if (tag < 0x40u) {
            if (produced >= total) return 0;
            prev = index[tag];
            *dp++ = prev;
            ++produced;
            if (++col == crop_w) {
                col = 0;
                dp += row_gap;
            }
        } else if (tag < 0x80u) {
            if (produced >= total) return 0;
            const int32_t dr = (int32_t)((tag >> 4) & 3u) - 2;
            const int32_t dg = (int32_t)((tag >> 2) & 3u) - 2;
            const int32_t db = (int32_t)(tag & 3u) - 2;
            const uint32_t b = ((prev & 0xFFu) + (uint32_t)db) & 0xFFu;
            const uint32_t g = (((prev >> 8) & 0xFFu) + (uint32_t)dg) & 0xFFu;
            const uint32_t r = (((prev >> 16) & 0xFFu) + (uint32_t)dr) & 0xFFu;
            prev = (prev & 0xFF000000u) | (r << 16) | (g << 8) | b;
            index[flq_hash_u32(prev)] = prev;
            *dp++ = prev;
            ++produced;
            if (++col == crop_w) {
                col = 0;
                dp += row_gap;
            }
        } else if (tag < 0xC0u) {
            if (ip >= src_len || produced >= total) return 0;
            const uint8_t b2 = src[ip++];
            const int32_t dg = (int32_t)(tag & 0x3Fu) - 32;
            const int32_t dr = dg + (int32_t)(b2 >> 4) - 8;
            const int32_t db = dg + (int32_t)(b2 & 0x0Fu) - 8;
            const uint32_t b = ((prev & 0xFFu) + (uint32_t)db) & 0xFFu;
            const uint32_t g = (((prev >> 8) & 0xFFu) + (uint32_t)dg) & 0xFFu;
            const uint32_t r = (((prev >> 16) & 0xFFu) + (uint32_t)dr) & 0xFFu;
            prev = (prev & 0xFF000000u) | (r << 16) | (g << 8) | b;
            index[flq_hash_u32(prev)] = prev;
            *dp++ = prev;
            ++produced;
            if (++col == crop_w) {
                col = 0;
                dp += row_gap;
            }
        } else if (tag < 0xE0u) {
            int32_t run;
            if (tag < 0xDEu) {
                run = (int32_t)(tag - 0xC0u) + 1;
            } else if (tag == 0xDEu) {
                if (ip >= src_len) return 0;
                run = (int32_t)src[ip++] + 31;
            } else {
                if (ip + 2 > src_len) return 0;
                run = (int32_t)((uint32_t)src[ip] |
                                ((uint32_t)src[ip + 1] << 8)) + 287;
                ip += 2;
            }
            if (run <= 0 || run > total - produced) return 0;
            produced += run;
            if (prev == 0u && skip_zero_runs) {
                const int32_t next_col = col + run;
                if (next_col < crop_w) {
                    col = next_col;
                    dp += run;
                } else {
                    const int32_t rows = next_col / crop_w;
                    col = next_col - rows * crop_w;
                    dp += (size_t)run + (size_t)rows * (size_t)row_gap;
                }
            } else {
                while (run > 0) {
                    const int32_t row_rem = crop_w - col;
                    const int32_t n = run < row_rem ? run : row_rem;
                    if (prev == 0u) {
                        memset(dp, 0, (size_t)n * sizeof(uint32_t));
                    } else {
                        fill_u32_simd(dp, n, prev);
                    }
                    dp += n;
                    col += n;
                    run -= n;
                    if (col == crop_w) {
                        col = 0;
                        dp += row_gap;
                    }
                }
            }
        } else if (tag < 0xF0u) {
            int32_t run;
            if (tag < 0xEEu) {
                run = (int32_t)(tag - 0xE0u) + 2;
            } else if (tag == 0xEEu) {
                if (ip >= src_len) return 0;
                run = (int32_t)src[ip++] + 16;
            } else {
                if (ip + 2 > src_len) return 0;
                run = (int32_t)((uint32_t)src[ip] |
                                ((uint32_t)src[ip + 1] << 8)) + 272;
                ip += 2;
            }
            if (produced < crop_w || run <= 0 || run > total - produced) {
                return 0;
            }
            produced += run;
            while (run > 0) {
                const int32_t row_rem = crop_w - col;
                const int32_t n = run < row_rem ? run : row_rem;
                memcpy(dp, dp - (size_t)dst_stride, (size_t)n * sizeof(uint32_t));
                prev = dp[n - 1];
                dp += n;
                col += n;
                run -= n;
                if (col == crop_w) {
                    col = 0;
                    dp += row_gap;
                }
            }
        } else if (tag < 0xFEu) {
            int32_t run;
            if (tag < 0xFCu) {
                run = (int32_t)(tag - 0xF0u) + 1;
            } else if (tag == 0xFCu) {
                if (ip >= src_len) return 0;
                run = (int32_t)src[ip++] + 13;
            } else {
                if (ip + 2 > src_len) return 0;
                run = (int32_t)((uint32_t)src[ip] |
                                ((uint32_t)src[ip + 1] << 8)) + 269;
                ip += 2;
            }
            prev = 0u;
            if (run <= 0 || run > total - produced) return 0;
            produced += run;
            if (skip_zero_runs) {
                const int32_t next_col = col + run;
                if (next_col < crop_w) {
                    col = next_col;
                    dp += run;
                } else {
                    const int32_t rows = next_col / crop_w;
                    col = next_col - rows * crop_w;
                    dp += (size_t)run + (size_t)rows * (size_t)row_gap;
                }
            } else {
                while (run > 0) {
                    const int32_t row_rem = crop_w - col;
                    const int32_t n = run < row_rem ? run : row_rem;
                    memset(dp, 0, (size_t)n * sizeof(uint32_t));
                    dp += n;
                    col += n;
                    run -= n;
                    if (col == crop_w) {
                        col = 0;
                        dp += row_gap;
                    }
                }
            }
        } else if (tag == 0xFEu) {
            if (ip + 3 > src_len || produced >= total) return 0;
            prev = (prev & 0xFF000000u) |
                   (uint32_t)src[ip] |
                   ((uint32_t)src[ip + 1] << 8) |
                   ((uint32_t)src[ip + 2] << 16);
            ip += 3;
            index[flq_hash_u32(prev)] = prev;
            *dp++ = prev;
            ++produced;
            if (++col == crop_w) {
                col = 0;
                dp += row_gap;
            }
        } else {
            if (ip + 4 > src_len || produced >= total) return 0;
            prev = (uint32_t)src[ip] |
                   ((uint32_t)src[ip + 1] << 8) |
                   ((uint32_t)src[ip + 2] << 16) |
                   ((uint32_t)src[ip + 3] << 24);
            ip += 4;
            index[flq_hash_u32(prev)] = prev;
            *dp++ = prev;
            ++produced;
            if (++col == crop_w) {
                col = 0;
                dp += row_gap;
            }
        }
    }
    return produced == total ? 1 : 0;
}

FL_EXPORT int32_t fastlottie_bytes_equal(
    const uint8_t *a, const uint8_t *b, int32_t len
) {
    if (len <= 0) return 1;
    if (!a || !b) return 0;
    return memcmp(a, b, (size_t)len) == 0 ? 1 : 0;
}
