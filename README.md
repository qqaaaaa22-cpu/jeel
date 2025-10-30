# Oudi Dozan --- Project 1404

## Overview

Oudi Dozan is a professional **Oud & Violin tuning app** built with
Flutter. It delivers precise tuning within ±10 cents accuracy,
supporting Arabic Maqam scales and real‑time pitch detection.

------------------------------------------------------------------------

## Requirements

-   Flutter SDK: 3.24+\
-   Dart: 3.4+\
-   Android Studio / Xcode (latest)
-   Native audio FFI bindings: **TarsosDSP** (Android) / **AudioKit**
    (iOS)

------------------------------------------------------------------------

## Project Structure

    lib/
     ├── main.dart
     ├── app_theme.dart
     ├── router.dart
     ├── features/
     │   ├── splash/
     │   │   └── splash_screen.dart
     │   └── tuning/
     │       ├── presentation/
     │       │   ├── tuning_screen.dart
     │       │   └── widgets/dual_indicator.dart
     │       ├── application/tuning_controller.dart
     │       ├── domain/
     │       │   ├── maqam.dart
     │       │   ├── tuning_profile.dart
     │       │   └── pitch_reading.dart
     │       └── infrastructure/
     │           ├── pitch_analyzer.dart
     │           ├── pitch_analyzer_ffi.dart
     │           └── audio_permission.dart
     └── shared/utils/cents.dart
    assets/
     ├── branding/
     └── audio/tones/

------------------------------------------------------------------------

## Core Components

  Component            Description
  -------------------- ------------------------------------------------
  `PitchAnalyzer`      Generic interface for real‑time pitch analysis
  `FfiPitchAnalyzer`   FFI‑based implementation bridging native code
  `TuningController`   Business logic controlling tuning state
  `DualIndicator`      Dual‑visual tuning indicator (dial + bar)
  `MaqamProfile`       Data map for Arabic maqam frequency profiles

------------------------------------------------------------------------

## Libraries

-   Riverpod + Flutter Hooks\
-   FFI\
-   Flutter SVG\
-   Permission Handler\
-   Native DSP libraries (TarsosDSP / AudioKit)

------------------------------------------------------------------------

## Running Locally

``` bash
flutter pub get
flutter run
```

> Ensure microphone permissions are granted.

------------------------------------------------------------------------

## Internal Release

-   Android → Play Console (Internal Testing)\
-   iOS → TestFlight\
-   CI/CD → GitHub Actions

------------------------------------------------------------------------

## Developer & License

**JeelMusic --- Saudi Arabia**\
Directed by: **Jeel --- Licensed Audio Practitioner**\
Music Commission License No: 10200100033\
© 2025 JeelMusic. All rights reserved.
