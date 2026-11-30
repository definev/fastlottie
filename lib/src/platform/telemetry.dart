/// Compile-time toggle for diagnostic and benchmark instrumentation (`Stopwatch`
/// timings, upload latency tracking, FFI/kernel counters, and draw-path
/// statistics).
///
/// Disabled in Release builds (`dart.vm.product == true`) unless explicitly
/// enabled via `--dart-define=FASTLOTTIE_TELEMETRY=true`, so production apps
/// compile out measurement clocks, maps, and hot-loop counters.
const bool fastlottieTelemetryEnabled =
    !bool.fromEnvironment('dart.vm.product') ||
    bool.fromEnvironment('FASTLOTTIE_TELEMETRY');
