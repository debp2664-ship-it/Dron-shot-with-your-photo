# Drone Show Portrait

A full-screen night-sky drone light show rendered on a single HTML5 `<canvas>` using **plain HTML, CSS, and JavaScript** — with no frameworks, no libraries, no build step, and no server uploads. Everything runs 100% locally in your browser; your photo never leaves your computer.

**Live Demo:** https://deb-paul-drone-show.vercel.app

## What It Does

- **27-second continuous drone show loop:** Thousands of glowing drones power on behind a procedurally drawn city skyline, rise into a rotating 3D Fibonacci globe, fly into your portrait with subtle breathing, hair sway, and blinking eyes, then swirl back into the globe and descend behind the skyline.
- **Automatic photo processing:** Separates the subject from the background (with a soft head-and-shoulders fallback for cluttered backgrounds), locates the face, normalizes exposure, maps skin and facial features (eyes, brows, nostrils, smile as crisp gaps), traces hair and clothing as drone line-art, and dissolves the bottom edge smoothly.
- **Single-stroke drone name:** Displays a customizable name underneath the portrait using single-stroke polyline drone letters.
- **Fireworks & live synthesized audio:** Additive firework bursts (rings, gold willows, and multi-hue shells) avoid covering the portrait and pair with stereo-panned Web Audio API launch whistles, hisses, thumps, rumbles, and crackles.

## How to Use

### Run Locally (Offline)
Double-click `index.html` directly in your file manager to open it in any modern browser. Because `photo.js` embeds the default photo as a base64 data URL, it works offline without needing a local web server.

### Controls & Shortcuts

Move your mouse or tap the screen to reveal the bottom-centre control bar (auto-hides after 2.8 seconds of inactivity):

| Action | Button / Gesture | Keyboard |
| --- | --- | --- |
| Choose a new photo | Photo button or **drag & drop** an image anywhere on the page | `U` |
| Edit or clear the name | Name button | `N` |
| Replay the show from `0 s` | Replay button | `R` |
| Download full portrait PNG | Save button | `S` |
| Toggle firecracker sound | Sound button | `M` |
| Jump straight to portrait reveal | Click/tap anywhere in the night sky | — |

- **Sound:** Starts off by default (browsers require a user click to unlock audio). Your preference is saved in `localStorage`.
- **Save PNG:** Always captures a complete held-portrait frame (`t = 14 s`, eyes open) surrounded by 6 open firework bursts and the city skyline, saved as `<name>-drone-show.png` (or `drone-show.png` when no name is set).

### URL Parameters

You can customize the show directly via the page address:

- `?name=YOURNAME` — set the name under the portrait (max 24 characters; use `?name=` to hide the name).
- `?photo=<url>` — load an image from a URL, or pass `?photo=` (empty) to view the welcome screen and pick/drop a photo interactively.

### Photo Tips

- A head-and-shoulders photo with even lighting on the face gives the sharpest result.
- Full-body or small-person photos are automatically re-cropped around the detected face.
- Supports color, dark, and black-and-white photos.

## Project Files

- `index.html` — Single-canvas page, welcome overlay, and control bar UI.
- `style.css` — Full-viewport dark layout, glass pill controls, and responsive styling.
- `drone-show.js` — Skyline renderer, photo segmentation/face detection, drone placement, 27 s animation loop, fireworks physics, and Web Audio synthesizer.
- `photo.js` — Base64-embedded local photo (`window.PHOTO_SRC`) for zero-server offline use.
