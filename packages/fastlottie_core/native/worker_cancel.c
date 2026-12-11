#include <stdint.h>

#if defined(_MSC_VER)
#include <intrin.h>
#endif

#if defined(_WIN32)
#define FL_EXPORT __declspec(dllexport)
#else
#define FL_EXPORT __attribute__((visibility("default")))
#endif

static int32_t fl_cancel_slots[256];

FL_EXPORT int32_t fastlottie_cancel_claim(int32_t slot) {
    int32_t idx = slot & 255;
#if defined(_MSC_VER)
    return _InterlockedCompareExchange((volatile long *)&fl_cancel_slots[idx], 1, 0) == 0;
#else
    int32_t available = 0;
    return __atomic_compare_exchange_n(&fl_cancel_slots[idx], &available, 1, 0,
                                       __ATOMIC_ACQ_REL, __ATOMIC_RELAXED);
#endif
}

FL_EXPORT void fastlottie_cancel_store(int32_t slot, int32_t token) {
    int32_t idx = slot & 255;
#if defined(_MSC_VER)
    _InterlockedExchange((volatile long *)&fl_cancel_slots[idx], (long)token);
#else
    __atomic_store_n(&fl_cancel_slots[idx], token, __ATOMIC_RELEASE);
#endif
}

FL_EXPORT int32_t fastlottie_cancel_load(int32_t slot) {
    int32_t idx = slot & 255;
#if defined(_MSC_VER)
    return (int32_t)_InterlockedOr((volatile long *)&fl_cancel_slots[idx], 0);
#else
    return __atomic_load_n(&fl_cancel_slots[idx], __ATOMIC_ACQUIRE);
#endif
}
