<div align="center">

# Drone Show Portrait

**Turn any portrait into a 60 fps interactive night-sky drone light show — running 100% locally in a single `<canvas>` with zero dependencies, zero uploads, and live synthesized firecracker audio.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://deb-paul-drone-show.vercel.app)
[![Stack](https://img.shields.io/badge/Stack-HTML_%7C_CSS_%7C_Vanilla_JS-1f6feb?style=for-the-badge)](drone-show.js)
[![Dependencies](https://img.shields.io/badge/Dependencies-Zero-2ea44f?style=for-the-badge)](index.html)
[![Privacy](https://img.shields.io/badge/Processing-100%25_Client--Side-8957e5?style=for-the-badge)](#overview)
[![License](https://img.shields.io/github/license/debp2664-ship-it/Dron-shot-with-your-photo?style=for-the-badge)](LICENSE)

[Launch Live Show](https://deb-paul-drone-show.vercel.app) · [Controls & Shortcuts](#controls--keyboard-shortcuts) · [How It Works](#computer-vision--drone-pipeline) · [27s Show Timeline](#27-second-show-timeline)

</div>

---

## Overview

**Drone Show Portrait** transforms a local or dropped photo into thousands of crisp, glowing aerial drones rising from behind a procedural city skyline, forming a rotating 3D Fibonacci globe, and morphing into an animated portrait with your name written underneath in single-stroke drone typography — framed by additive fireworks and synthesized Web Audio API firecracker acoustics.

### Key Highlights

- **Zero-Dependency Local Engine:** Pure HTML5, CSS3, and ES6 JavaScript rendered on one `<canvas>` at up to `2×` `devicePixelRatio` (`60 fps` target) with automatic rebuild on window resize.
- **Privacy First:** Your photo never leaves your computer. The default photo is embedded locally in `photo.js` as a base64 data URL so `index.html` works by simply double-clicking it offline (`file://`), and custom photos are read in-memory via `FileReader`.
- **Real Drone-Footage Look:** Uses solid two-layer vector circles (`ctx.arc` outer hue + `70%`-white core) with normal blending — no artificial CSS blur or glow filters.
- **Adaptive Portrait Vision:** Works across light/dark skin tones, indoor/outdoor bokeh backgrounds, dark exposures, and black-and-white photos.
- **Living Portrait Motion:** While holding the portrait (`8.3 s – 19.3 s`), the face breathes subtly, hair strands sway smoothly, and eyes blink naturally at realistic intervals (including double-blinks).
- **Live Web Audio Fireworks:** Synthesizes rocket whistles, launch hisses, distance-delayed bass thumps, low-pass rumbles, high-pass cracks, and multi-pop willow crackles in real time with stereo panning.

---

## Computer Vision & Drone Pipeline

Every photo is analyzed on a `360 px`-wide offscreen buffer before generating the drone swarm:

```mermaid
flowchart TD
    A["Input Photo (photo.js / Drop / ?photo=)"] --> B["Downscale to 360px Wide (Keep Aspect)"]
    B --> C["K-Means Background Model (k=4, 10 iters on top & side edges)"]
    C --> D["Flood-Fill from Borders (Protected Center Oval)"]
    D --> E["YCbCr Skin & Monochrome Face Blob Detection"]
    E --> F{"Small Person? (h < 24% & w < 26%)"}
    F -- Yes --> G["Re-crop Original 3.6w x 3.3h & Re-run"]
    F -- No --> H["Final Pass Flood-Fill (1.2x Face Oval Protected)"]
    G --> H
    H --> I{"Clean Separation?"}
    I -- Yes --> J["Subject Silhouette + Bust Curve"]
    I -- "No (Cluttered BG)" --> K["Soft Head-and-Shoulders Oval + Mild Border Clear"]
    J --> L["Exposure Stretch (2nd-98.5th pct) & Gamma (Face p60 -> 0.66)"]
    K --> L
    L --> M["Drone Placement via Spatial Hash"]
    M --> M1["1. Silhouette Edge (0.92 sp)"]
    M --> M2["2. Hex-Grid Skin Fill (0.62 sp) + 17x17 Gap Clarity"]
    M --> M3["3. 3x3 Blurred Gradient Lines for Hair & Clothes (0.98 sp)"]
    M --> M4["4. Single-Stroke 4x6 Polyline Name Drones"]
```

### How Facial Features Stay Sharp

| Layer | Placement Rule | Visual Purpose |
| --- | --- | --- |
| **Silhouette** | Traced along subject-to-background contours (`min 0.92 × sp`), sampling `2.2 × rad` inward | Crisp outer outline without bright background halos |
| **Skin & Face Fill** | Even hex grid (`row step 0.866 × sp`, odd rows shifted `0.5 × sp`) | Dense, uniform LED-drone matrix across face and skin |
| **Face Clarity Gaps** | Drops spots where `>30%` of patch `< 0.38 × FACE_L` or brightness `< 80%` of `17×17` integral-image average (preserving lips) | Carves eyes, eyebrows, nostrils, glasses, and smile cleanly |
| **Hidden Eyelids** | Dark spots in upper `12%–50%` of the face box store hidden eyelid drones | Light up in skin colour (`sin(πu)^0.7`) during blinks |
| **Hair & Clothes** | Top `38%` strongest brightness-gradient pixels from a `3×3` blurred copy (`min 0.98 × sp`) | Draws hair strands and clothing folds as clean line-art |
| **Bottom Dissolve** | Curved bust cutoff `AH×0.985 - AH×0.06×dx²` + smoothstep alpha fade over bottom `20%` | Eliminates any hard rectangular photo border |

---

## 27-Second Show Timeline

All drone positions, globe perspective, and brightness values interpolate via `smootherstep(x) = x³(x(6x - 15) + 10)` with per-drone stagger `d ∈ [0, 0.22]` so every transition is completely continuous:

```mermaid
flowchart LR
    P1["0.0s - 1.2s\nLights On Behind Skyline\n(10 Launch Rows)"] --> P2["1.2s - 4.0s\nLiftoff & Swirl\nInto 3D Globe"]
    P2 --> P3["4.0s - 4.8s\nFibonacci Globe\nSmooth Rotation"]
    P3 --> P4["4.8s - 8.3s\nGlobe Morphs\nInto Portrait"]
    P4 --> P5["8.3s - 19.3s\nHold Portrait\n(Breathing, Sway & Blinks)"]
    P5 --> P6["19.3s - 22.8s\nPortrait Morphs\nBack to Globe"]
    P6 --> P7["22.8s - 27.0s\nReturn Behind Skyline\n& Fade Out"]
```

### Phase Breakdown

| Time Window | Phase | Key Mechanics |
| --- | --- | --- |
| `0.0 – 1.2 s` | **Launch Warm-Up** | Drones sorted left-to-right into 10 rows at `y = 97.5% H + row × 0.16% H` behind the skyline; alpha ramps to `0.5`. |
| `1.2 – 4.0 s` | **Liftoff** | Drones rise from behind buildings into `N` band-paired Fibonacci sphere coordinates. |
| `4.0 – 4.8 s` | **Turning Globe** | Perspective `1 / (1.6 - 0.5z)` with depth shading `0.35 + 0.65 × (z + 1) / 2` and smooth Y-axis rotation. |
| `4.8 – 8.3 s` | **Portrait Reveal** | Clicking anywhere in the sky jumps directly to `4.8 s`; portrait is fully formed by `8.3 s`. |
| `8.3 – 19.3 s` | **Alive Hold** | Breathing (`±0.7%` scale about face base), multi-frequency hair sway, and eye blinks every `15.5 s` cycle (`1.2, 5.1, 5.45, 9.6, 13.4 s`). |
| `19.3 – 22.8 s` | **Re-form Globe** | Portrait drones smoothly disperse back onto the rotating sphere. |
| `22.8 – 27.0 s` | **Landing & Reset** | Drones return to launch spots behind the skyline and fade to `0` over `26.0 – 27.0 s`. |

---

## Fireworks & Web Audio Engine

Fireworks launch continuously from the skyline (`horizon = 96.5% H`), accelerating to `0.3 – 0.8 s` intervals (with occasional double launches) during the `6 – 20 s` reveal window. Target burst coordinates are re-sampled up to `30` times to avoid a padded bounding box around the portrait.

### Synthesized Audio Signal Chain

```mermaid
flowchart LR
    subgraph Launch ["Launch Synthesis"]
        W["Sine Whistle\n(700-1000 Hz -> 1800-2700 Hz, 55% shells)"]
        H["2s White Noise -> Bandpass\n(2500 Hz -> 5000 Hz)"]
    end
    subgraph Burst ["Burst Synthesis (Distance-Delayed 0.04s - 0.22s)"]
        T["Sine Thump\n(95 Hz -> 38 Hz, 0.45s)"]
        R["White Noise -> Lowpass Rumble\n(1200 Hz -> 160 Hz, 1.2s - 2.0s)"]
        C["White Noise -> Highpass Crack\n(1800 Hz, 0.12s)"]
        K["26 - 56 Micro Pops\n(Willows & 35% Shells)"]
    end
    Launch --> P["StereoPannerNode\n(Panned by X Position)"]
    Burst --> P
    P --> G["Master Gain (0.7)"]
    G --> Comp["DynamicsCompressor\n(-16 dB Threshold, 6:1 Ratio)"]
    Comp --> Out["AudioContext Destination"]
```

---

## Controls & Keyboard Shortcuts

Move your mouse or tap anywhere to reveal the bottom-centre glass pill bar (automatically fades out after `2.8 s` of inactivity):

| Control | Action | Shortcut | Persistence |
| --- | --- | --- | --- |
| **Photo** | Open file picker or **drag & drop** any image onto the page | `U` | In-memory (`FileReader`) |
| **Name** | Edit or clear the single-stroke drone text under the portrait | `N` | `localStorage` (`droneShowName`) |
| **Replay** | Restart the 27-second show from `0.0 s` | `R` | — |
| **Save PNG** | Render a `t = 14 s` held portrait with 6 open bursts + skyline & download `<name>-drone-show.png` | `S` | Downloads PNG |
| **Sound** | Toggle synthesized Web Audio firecracker sound (starts muted per browser policy) | `M` | `localStorage` (`droneShowSound`) |
| **Sky Click** | Jump directly to the portrait reveal (`t = 4.8 s`) | Click / Tap | — |

---

## URL Parameters

Customize the experience directly through query parameters:

```text
# Change the name displayed under the portrait (max 24 chars)
https://deb-paul-drone-show.vercel.app/?name=ALEX

# Hide the name completely
https://deb-paul-drone-show.vercel.app/?name=

# Open the welcome screen with no default photo
https://deb-paul-drone-show.vercel.app/?photo=

# Load a custom CORS-enabled image URL and name
https://deb-paul-drone-show.vercel.app/?photo=https://example.com/portrait.jpg&name=ALEX
```

---

## Quick Start & Customization

### 1. Run Locally (Zero Server Required)
Clone or download the repository and open `index.html` directly in Chrome, Edge, Firefox, or Safari:

```bash
git clone https://github.com/debp2664-ship-it/Dron-shot-with-your-photo.git
cd Dron-shot-with-your-photo
```

Double-click `index.html`, or start any static server if you prefer `http://localhost`:

```bash
npx serve .
```

### 2. Replace the Default Embedded Photo
To bake a different default photo into `photo.js` for offline `file://` usage, regenerate `photo.js` with Node:

```bash
node -e "const fs=require('fs');const b64=fs.readFileSync('your-photo.jpg').toString('base64');fs.writeFileSync('photo.js','window.PHOTO_SRC=\"data:image/jpeg;base64,'+b64+'\";\n');"
```

*(If `window.PHOTO_SRC` is empty or `photo.js` is omitted, the app automatically displays the interactive **Drone Show Portrait** welcome screen with sky, skyline, and fireworks running behind it.)*

---

## Project Structure

```text
Dron-shot-with-your-photo/
├── index.html       # Single-canvas shell, welcome screen overlay, and 5-button glass pill bar
├── style.css        # Full-screen dark layout, responsive controls, and auto-fade transitions
├── drone-show.js    # Skyline, photo vision pipeline, drone swarm, 27s loop, fireworks & Web Audio
├── photo.js         # Base64-embedded default portrait (window.PHOTO_SRC) for offline double-click use
├── README.md        # Project documentation
└── LICENSE          # Repository license
```

---

## Tips for Best Portraits

- **Head-and-shoulders framing** with even lighting on the face produces the cleanest dot grid and facial gap definition.
- **Full-body or distant subjects** are automatically detected (`face height < 24%` and `width < 26%`) and re-cropped around the face.
- **Supported typography characters:** `A–Z`, `0–9`, `-`, `!`, `.`, spaces, and `♥` (automatically uppercased, up to `24` characters).
