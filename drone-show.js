(() => {
  'use strict';

  // =========================================================================
  // 1. CONFIGURATION & GLYPH FONT
  // =========================================================================
  const DEFAULT_NAME = 'DEB PAUL';
  const LOOP_DURATION = 27.0;
  const ANALYZE_WIDTH = 360;
  const BLINK_TIMES = [1.2, 5.1, 5.45, 9.6, 13.4];
  const BLINK_PERIOD = 15.5;
  const BLINK_DURATION = 0.26;
  const FIREWORK_PALETTE = [
    [0, 30],
    [45, 55],
    [120, 160],
    [190, 210],
    [280, 320],
    [330, 350]
  ];

  // Single-stroke drone font in a 4x6 unit box (y pointing down)
  const O_ = [[1, 0], [3, 0], [4, 1], [4, 5], [3, 6], [1, 6], [0, 5], [0, 1], [1, 0]];
  const P_ = [[0, 6], [0, 0], [3, 0], [4, 1], [4, 2], [3, 3], [0, 3]];
  const GLYPHS = {
    A: [[[0, 6], [2, 0], [4, 6]], [[0.7, 4], [3.3, 4]]],
    B: [[[0, 6], [0, 0], [3, 0], [4, 1], [4, 2], [3, 3], [0, 3]], [[3, 3], [4, 4], [4, 5], [3, 6], [0, 6]]],
    C: [[[4, 1], [3, 0], [1, 0], [0, 1], [0, 5], [1, 6], [3, 6], [4, 5]]],
    D: [[[0, 0], [0, 6], [2.5, 6], [4, 4.5], [4, 1.5], [2.5, 0], [0, 0]]],
    E: [[[4, 0], [0, 0], [0, 6], [4, 6]], [[0, 3], [3, 3]]],
    F: [[[4, 0], [0, 0], [0, 6]], [[0, 3], [3, 3]]],
    G: [[[4, 1], [3, 0], [1, 0], [0, 1], [0, 5], [1, 6], [3, 6], [4, 5], [4, 3.5], [2.5, 3.5]]],
    H: [[[0, 0], [0, 6]], [[4, 0], [4, 6]], [[0, 3], [4, 3]]],
    I: [[[1, 0], [3, 0]], [[2, 0], [2, 6]], [[1, 6], [3, 6]]],
    J: [[[4, 0], [4, 5], [3, 6], [1, 6], [0, 5]]],
    K: [[[0, 0], [0, 6]], [[4, 0], [0, 3.5]], [[1.3, 2.6], [4, 6]]],
    L: [[[0, 0], [0, 6], [4, 6]]],
    M: [[[0, 6], [0, 0], [2, 3], [4, 0], [4, 6]]],
    N: [[[0, 6], [0, 0], [4, 6], [4, 0]]],
    O: [O_],
    P: [P_],
    Q: [O_, [[2.5, 4.5], [4, 6]]],
    R: [P_, [[2, 3], [4, 6]]],
    S: [[[4, 1], [3, 0], [1, 0], [0, 1], [0, 2], [1, 3], [3, 3], [4, 4], [4, 5], [3, 6], [1, 6], [0, 5]]],
    T: [[[0, 0], [4, 0]], [[2, 0], [2, 6]]],
    U: [[[0, 0], [0, 5], [1, 6], [3, 6], [4, 5], [4, 0]]],
    V: [[[0, 0], [2, 6], [4, 0]]],
    W: [[[0, 0], [1, 6], [2, 3], [3, 6], [4, 0]]],
    X: [[[0, 0], [4, 6]], [[4, 0], [0, 6]]],
    Y: [[[0, 0], [2, 3], [4, 0]], [[2, 3], [2, 6]]],
    Z: [[[0, 0], [4, 0], [0, 6], [4, 6]]],
    '0': [O_],
    '1': [[[1, 1], [2, 0], [2, 6]], [[1, 6], [3, 6]]],
    '2': [[[0, 1], [1, 0], [3, 0], [4, 1], [4, 2], [0, 6], [4, 6]]],
    '3': [[[0, 1], [1, 0], [3, 0], [4, 1], [4, 2], [3, 3], [1.5, 3]], [[3, 3], [4, 4], [4, 5], [3, 6], [1, 6], [0, 5]]],
    '4': [[[3, 6], [3, 0], [0, 4], [4, 4]]],
    '5': [[[4, 0], [0, 0], [0, 3], [3, 3], [4, 4], [4, 5], [3, 6], [0, 6]]],
    '6': [[[4, 0.5], [3, 0], [1, 0], [0, 1], [0, 5], [1, 6], [3, 6], [4, 5], [4, 4], [3, 3], [0, 3]]],
    '7': [[[0, 0], [4, 0], [1.5, 6]]],
    '8': [[[1, 3], [0, 2], [0, 1], [1, 0], [3, 0], [4, 1], [4, 2], [3, 3], [1, 3], [0, 4], [0, 5], [1, 6], [3, 6], [4, 5], [4, 4], [3, 3]]],
    '9': [[[4, 3], [1, 3], [0, 2], [0, 1], [1, 0], [3, 0], [4, 1], [4, 5], [3, 6], [1, 6]]],
    '-': [[[1, 3], [3, 3]]],
    '!': [[[2, 0], [2, 4.2]], [[2, 6], [2, 6]]],
    '.': [[[2, 6], [2, 6]]],
    '♥': [[[2, 6], [0, 3], [0, 1], [1, 0], [2, 1], [3, 0], [4, 1], [4, 3], [2, 6]]]
  };

  // =========================================================================
  // 2. MATH & UTILITY HELPERS
  // =========================================================================
  function clamp(v, min, max) {
    return v < min ? min : v > max ? max : v;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function smootherstep(x) {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    return x * x * x * (x * (6 * x - 15) + 10);
  }

  // Deterministic pseudo-random generator so the skyline stays steady
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Computes a percentile (0..1) from an array of numbers
  function percentile(arr, p) {
    if (!arr.length) return 0;
    const sorted = Float64Array.from(arr).sort();
    const idx = clamp(p, 0, 1) * (sorted.length - 1);
    const lo = Math.floor(idx);
    const hi = Math.ceil(idx);
    if (lo === hi) return sorted[lo];
    return lerp(sorted[lo], sorted[hi], idx - lo);
  }

  // Converts RGB (0..255) to Hue (0..360) and Saturation (0..1)
  function rgbToHS(r, g, b) {
    const rn = r / 255;
    const gn = g / 255;
    const bn = b / 255;
    const max = Math.max(rn, gn, bn);
    const min = Math.min(rn, gn, bn);
    const d = max - min;
    const sat = max === 0 ? 0 : d / max;
    let hue = 0;
    if (d > 1e-6) {
      if (max === rn) {
        hue = ((gn - bn) / d) % 6;
      } else if (max === gn) {
        hue = (bn - rn) / d + 2;
      } else {
        hue = (rn - gn) / d + 4;
      }
      hue *= 60;
      if (hue < 0) hue += 360;
    }
    return { hue, sat };
  }

  // Spatial hash for fast minimum-distance checks between placed drones
  class SpatialHash {
    constructor(cellSize) {
      this.cellSize = Math.max(1, cellSize);
      this.cells = new Map();
    }

    _key(cx, cy) {
      return cx * 100003 + cy;
    }

    hasNear(x, y, minDist) {
      const cs = this.cellSize;
      const cx = Math.floor(x / cs);
      const cy = Math.floor(y / cs);
      const r = Math.ceil(minDist / cs);
      const minD2 = minDist * minDist;
      for (let dy = -r; dy <= r; dy++) {
        for (let dx = -r; dx <= r; dx++) {
          const list = this.cells.get(this._key(cx + dx, cy + dy));
          if (!list) continue;
          for (let i = 0; i < list.length; i += 2) {
            const ddx = list[i] - x;
            const ddy = list[i + 1] - y;
            if (ddx * ddx + ddy * ddy < minD2) {
              return true;
            }
          }
        }
      }
      return false;
    }

    insert(x, y) {
      const cs = this.cellSize;
      const cx = Math.floor(x / cs);
      const cy = Math.floor(y / cs);
      const key = this._key(cx, cy);
      let list = this.cells.get(key);
      if (!list) {
        list = [];
        this.cells.set(key, list);
      }
      list.push(x, y);
    }
  }

  // =========================================================================
  // 3. DOM REFERENCES & GLOBAL STATE
  // =========================================================================
  const canvas = document.getElementById('showCanvas');
  const ctx = canvas.getContext('2d', { alpha: false });
  const photoInput = document.getElementById('photoInput');
  const welcomeOverlay = document.getElementById('welcomeOverlay');
  const welcomeNameInput = document.getElementById('welcomeNameInput');
  const welcomeChooseBtn = document.getElementById('welcomeChooseBtn');
  const controlBar = document.getElementById('controlBar');
  const btnPhoto = document.getElementById('btnPhoto');
  const btnName = document.getElementById('btnName');
  const btnReplay = document.getElementById('btnReplay');
  const btnSave = document.getElementById('btnSave');
  const btnSound = document.getElementById('btnSound');
  const iconSoundOn = document.getElementById('iconSoundOn');
  const iconSoundOff = document.getElementById('iconSoundOff');
  const dropIndicator = document.getElementById('dropIndicator');

  let W = window.innerWidth;
  let H = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let horizon = H * 0.965;

  // Offscreen canvas for the pre-rendered skyline
  const skylineCanvas = document.createElement('canvas');
  const skylineCtx = skylineCanvas.getContext('2d');

  // Active photo and analyzed subject data
  let currentImage = null;
  let analyzedPhoto = null;

  // Active drone show data
  let showData = null; // { drones, hiddenEyelids, layout, skinColorRGB }
  let showTime = 0; // Current loop position in seconds [0, 27)
  let totalElapsed = 0; // Continuous clock for blinking mod 15.5 s
  let lastFrameMs = performance.now();

  // Fireworks state
  let rockets = [];
  let sparks = [];
  let flashes = [];
  let nextFireworkIn = 0.7;

  // Control bar auto-hide timer
  let hideBarTimer = null;

  // Name state
  const urlParams = new URLSearchParams(window.location.search);
  const urlName = urlParams.get('name');
  const urlPhoto = urlParams.get('photo');
  const storedName = localStorage.getItem('droneShowName');
  let currentName =
    urlName !== null ? urlName : storedName !== null ? storedName : DEFAULT_NAME;

  // =========================================================================
  // 4. WEB AUDIO FIRECRACKER SYNTHESIZER
  // =========================================================================
  let audioCtx = null;
  let masterGain = null;
  let compressor = null;
  let noiseBuffer = null;
  let soundWanted = localStorage.getItem('droneShowSound') === 'true';
  let soundActive = false; // True only after user click unlocks AudioContext

  function ensureAudio() {
    if (audioCtx) return true;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return false;

    audioCtx = new AudioContextClass();
    compressor = audioCtx.createDynamicsCompressor();
    compressor.threshold.value = -16;
    compressor.ratio.value = 6;
    compressor.attack.value = 0.003;
    compressor.release.value = 0.25;

    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.7;

    masterGain.connect(compressor);
    compressor.connect(audioCtx.destination);

    // Pre-generate a 2-second white-noise buffer for hiss, rumble, crack, and crackle
    const sampleRate = audioCtx.sampleRate;
    const length = Math.floor(sampleRate * 2);
    noiseBuffer = audioCtx.createBuffer(1, length, sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return true;
  }

  function updateSoundUI() {
    if (soundActive) {
      iconSoundOn.classList.remove('hidden');
      iconSoundOff.classList.add('hidden');
      btnSound.setAttribute('title', 'Mute sound (M)');
      btnSound.setAttribute('aria-label', 'Mute sound (M)');
    } else {
      iconSoundOn.classList.add('hidden');
      iconSoundOff.classList.remove('hidden');
      btnSound.setAttribute('title', 'Enable sound (M)');
      btnSound.setAttribute('aria-label', 'Enable sound (M)');
    }
  }

  function unlockAudioIfWanted() {
    if (!soundWanted || soundActive) return;
    if (!ensureAudio()) return;
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    soundActive = true;
    masterGain.gain.setTargetAtTime(0.7, audioCtx.currentTime, 0.02);
    updateSoundUI();
  }

  function toggleSound() {
    if (!soundActive) {
      soundWanted = true;
      localStorage.setItem('droneShowSound', 'true');
      if (ensureAudio()) {
        if (audioCtx.state === 'suspended') {
          audioCtx.resume().catch(() => {});
        }
        soundActive = true;
        masterGain.gain.setTargetAtTime(0.7, audioCtx.currentTime, 0.02);
      }
    } else {
      soundWanted = false;
      soundActive = false;
      localStorage.setItem('droneShowSound', 'false');
      if (audioCtx && masterGain) {
        masterGain.gain.setTargetAtTime(0.0, audioCtx.currentTime, 0.02);
      }
    }
    updateSoundUI();
  }

  function makePanner(x) {
    const panner = audioCtx.createStereoPanner();
    panner.pan.value = clamp((x / Math.max(1, W)) * 2 - 1, -0.92, 0.92);
    panner.connect(masterGain);
    return panner;
  }

  function playLaunchSound(x, duration) {
    if (!soundActive || !audioCtx || audioCtx.state !== 'running') return;
    const now = audioCtx.currentTime;
    const panner = makePanner(x);

    // 55% of rockets get an ascending sine whistle
    if (Math.random() < 0.55) {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const f0 = 700 + Math.random() * 300;
      const f1 = 1800 + Math.random() * 900;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f0, now);
      osc.frequency.exponentialRampToValueAtTime(f1, now + duration);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.035, now + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(panner);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    }

    // Band-pass noise hiss 2.5 -> 5 kHz
    const src = audioCtx.createBufferSource();
    src.buffer = noiseBuffer;
    src.loop = true;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 2.0;
    filter.frequency.setValueAtTime(2500, now);
    filter.frequency.exponentialRampToValueAtTime(5000, now + duration);

    const hissGain = audioCtx.createGain();
    hissGain.gain.setValueAtTime(0.0001, now);
    hissGain.gain.linearRampToValueAtTime(0.05, now + 0.06);
    hissGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    src.connect(filter);
    filter.connect(hissGain);
    hissGain.connect(panner);
    src.start(now);
    src.stop(now + duration + 0.02);
  }

  function playBurstSound(x, y, isWillow) {
    if (!soundActive || !audioCtx || audioCtx.state !== 'running') return;

    // Farther/higher bursts arrive slightly later and quieter
    const distFactor = clamp(
      Math.hypot(x / W - 0.5, 1 - y / Math.max(1, horizon)) / 1.1,
      0,
      1
    );
    const delay = 0.04 + distFactor * 0.18;
    const distAtten = 1 - distFactor * 0.45;
    const t0 = audioCtx.currentTime + delay;
    const panner = makePanner(x);

    // 1) Low sine thump 95 -> 38 Hz over 0.45 s
    const thumpOsc = audioCtx.createOscillator();
    const thumpGain = audioCtx.createGain();
    thumpOsc.type = 'sine';
    thumpOsc.frequency.setValueAtTime(95, t0);
    thumpOsc.frequency.exponentialRampToValueAtTime(38, t0 + 0.45);
    thumpGain.gain.setValueAtTime(0.42 * distAtten, t0);
    thumpGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.45);
    thumpOsc.connect(thumpGain);
    thumpGain.connect(panner);
    thumpOsc.start(t0);
    thumpOsc.stop(t0 + 0.47);

    // 2) Low-pass noise rumble 1200 -> 160 Hz over 1.2-2.0 s
    const rumbleDur = 1.2 + Math.random() * 0.8;
    const rumbleSrc = audioCtx.createBufferSource();
    rumbleSrc.buffer = noiseBuffer;
    const lp = audioCtx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(1200, t0);
    lp.frequency.exponentialRampToValueAtTime(160, t0 + rumbleDur);
    const rumbleGain = audioCtx.createGain();
    rumbleGain.gain.setValueAtTime(0.32 * distAtten, t0);
    rumbleGain.gain.exponentialRampToValueAtTime(0.0001, t0 + rumbleDur);
    rumbleSrc.connect(lp);
    lp.connect(rumbleGain);
    rumbleGain.connect(panner);
    rumbleSrc.start(t0);
    rumbleSrc.stop(t0 + rumbleDur + 0.02);

    // 3) 0.12 s high-pass noise crack
    const crackSrc = audioCtx.createBufferSource();
    crackSrc.buffer = noiseBuffer;
    const hp = audioCtx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 1800;
    const crackGain = audioCtx.createGain();
    crackGain.gain.setValueAtTime(0.38 * distAtten, t0);
    crackGain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.12);
    crackSrc.connect(hp);
    hp.connect(crackGain);
    crackGain.connect(panner);
    crackSrc.start(t0);
    crackSrc.stop(t0 + 0.14);

    // 4) Willows (and 35% of others) crackle: 26-56 tiny pops over 1.1 s
    if (isWillow || Math.random() < 0.35) {
      const count = 26 + Math.floor(Math.random() * 31);
      const startOffset = isWillow ? 1.4 : 0.8;
      for (let i = 0; i < count; i++) {
        const pt = t0 + startOffset + Math.random() * 1.1;
        const pDur = 0.012 + Math.random() * 0.02;
        const popSrc = audioCtx.createBufferSource();
        popSrc.buffer = noiseBuffer;
        const popHp = audioCtx.createBiquadFilter();
        popHp.type = 'highpass';
        popHp.frequency.value = 2600 + Math.random() * 2400;
        const popGain = audioCtx.createGain();
        popGain.gain.setValueAtTime((0.06 + Math.random() * 0.08) * distAtten, pt);
        popGain.gain.exponentialRampToValueAtTime(0.0001, pt + pDur);
        popSrc.connect(popHp);
        popHp.connect(popGain);
        popGain.connect(panner);
        popSrc.start(pt, Math.random() * 1.5, pDur + 0.01);
      }
    }
  }

  // =========================================================================
  // 5. SKYLINE PRE-RENDERING
  // =========================================================================
  function buildSkyline() {
    horizon = H * 0.965;
    skylineCanvas.width = Math.max(1, Math.round(W * dpr));
    skylineCanvas.height = Math.max(1, Math.round(H * dpr));
    skylineCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    skylineCtx.clearRect(0, 0, W, H);

    // Faint city glow behind the buildings from 80% H to horizon
    const glowGrad = skylineCtx.createLinearGradient(0, H * 0.8, 0, horizon);
    glowGrad.addColorStop(0, 'rgba(70, 35, 90, 0)');
    glowGrad.addColorStop(1, 'rgba(90, 45, 80, 0.45)');
    skylineCtx.fillStyle = glowGrad;
    skylineCtx.fillRect(0, H * 0.8, W, horizon - H * 0.8 + 1);

    // Buildings side by side using a deterministic seed per viewport size
    const rand = mulberry32((Math.round(W) * 73856093) ^ (Math.round(H) * 19349663));
    const widthScale = clamp(W / 1100, 0.45, 1);
    const heightScale = W > H ? 0.1 : 0.07;

    let x = 0;
    while (x < W) {
      const bw = (18 + rand() * 55) * widthScale;
      const r = rand();
      const bh = H * (0.03 + r * r * heightScale);
      const topY = horizon - bh;

      skylineCtx.fillStyle = '#030306';
      skylineCtx.fillRect(x, topY, bw + 0.6, bh + 1);

      // 12% get a 2px wide antenna of height 2.5% H
      if (rand() < 0.12) {
        const antH = H * 0.025;
        const antX = x + bw * 0.5 - 1;
        skylineCtx.fillRect(antX, topY - antH, 2, antH + 1);
      }

      // Windows on a 6x7 px grid, 6% lit as 2x2 px dots
      for (let wy = topY + 4; wy < horizon - 4; wy += 7) {
        for (let wx = x + 3; wx < x + bw - 4; wx += 6) {
          if (rand() < 0.06) {
            const gChan = Math.round(190 + rand() * 50);
            const alpha = (0.25 + rand() * 0.35).toFixed(2);
            skylineCtx.fillStyle = `rgba(255, ${gChan}, 120, ${alpha})`;
            skylineCtx.fillRect(wx, wy, 2, 2);
          }
        }
      }

      x += bw;
    }

    // Solid black below the horizon base
    skylineCtx.fillStyle = '#000000';
    skylineCtx.fillRect(0, horizon, W, H - horizon + 2);
  }

  // =========================================================================
  // 6. PHOTO PROCESSING (BACKGROUND, FACE, EXPOSURE, SKIN, BUST)
  // =========================================================================
  function runKMeans(samples, k, iterations) {
    if (!samples.length) return [];
    const centroids = [];
    // Initialize centroids deterministically evenly across sample list
    for (let c = 0; c < k; c++) {
      const idx = Math.min(samples.length - 1, Math.floor(((c + 0.5) / k) * samples.length));
      centroids.push([samples[idx][0], samples[idx][1], samples[idx][2]]);
    }

    const counts = new Int32Array(k);
    const sums = new Float64Array(k * 3);

    for (let it = 0; it < iterations; it++) {
      counts.fill(0);
      sums.fill(0);
      for (let i = 0; i < samples.length; i++) {
        const s = samples[i];
        let best = 0;
        let bestD = Infinity;
        for (let c = 0; c < k; c++) {
          const dr = s[0] - centroids[c][0];
          const dg = s[1] - centroids[c][1];
          const db = s[2] - centroids[c][2];
          const d = dr * dr + dg * dg + db * db;
          if (d < bestD) {
            bestD = d;
            best = c;
          }
        }
        counts[best]++;
        sums[best * 3] += s[0];
        sums[best * 3 + 1] += s[1];
        sums[best * 3 + 2] += s[2];
      }
      for (let c = 0; c < k; c++) {
        if (counts[c] > 0) {
          centroids[c][0] = sums[c * 3] / counts[c];
          centroids[c][1] = sums[c * 3 + 1] / counts[c];
          centroids[c][2] = sums[c * 3 + 2] / counts[c];
        }
      }
    }

    // Drop clusters with under 10% of the samples
    const minCount = samples.length * 0.1;
    const kept = [];
    let largestIdx = 0;
    for (let c = 0; c < k; c++) {
      if (counts[c] > counts[largestIdx]) largestIdx = c;
      if (counts[c] >= minCount) kept.push(centroids[c]);
    }
    if (!kept.length) kept.push(centroids[largestIdx]);
    return kept;
  }

  function floodFillSubject(AW, AH, data, bgDist, tol, oval, keepLargest = true) {
    const N = AW * AH;
    const bg = new Uint8Array(N); // 1 = background, 0 = candidate subject
    const queue = new Int32Array(N);
    let head = 0;
    let tail = 0;

    function inProtectedOval(x, y) {
      const dx = (x - oval.cx) / oval.rx;
      const dy = (y - oval.cy) / oval.ry;
      return dx * dx + dy * dy <= 1;
    }

    function tryPush(idx, x, y) {
      if (bg[idx]) return;
      if (inProtectedOval(x, y)) return;
      const a = data[idx * 4 + 3];
      if (a < 128 || bgDist[idx] < tol) {
        bg[idx] = 1;
        queue[tail++] = idx;
      }
    }

    // Seed flood-fill from all four borders
    for (let x = 0; x < AW; x++) {
      tryPush(x, x, 0);
      tryPush((AH - 1) * AW + x, x, AH - 1);
    }
    for (let y = 1; y < AH - 1; y++) {
      tryPush(y * AW, 0, y);
      tryPush(y * AW + (AW - 1), AW - 1, y);
    }

    while (head < tail) {
      const idx = queue[head++];
      const x = idx % AW;
      const y = (idx - x) / AW;
      if (x > 0) tryPush(idx - 1, x - 1, y);
      if (x < AW - 1) tryPush(idx + 1, x + 1, y);
      if (y > 0) tryPush(idx - AW, x, y - 1);
      if (y < AH - 1) tryPush(idx + AW, x, y + 1);
    }

    if (!keepLargest) {
      const subj = new Uint8Array(N);
      let count = 0;
      for (let i = 0; i < N; i++) {
        if (!bg[i]) {
          subj[i] = 1;
          count++;
        }
      }
      return { subj, count, ratio: count / N };
    }

    // Keep the largest connected piece (and always keep the piece at the oval centre if valid)
    const labels = new Int32Array(N);
    let labelId = 0;
    let bestLabel = 0;
    let bestSize = 0;
    let totalRemaining = 0;

    for (let i = 0; i < N; i++) {
      if (bg[i] || labels[i]) continue;
      labelId++;
      let qh = 0;
      let qt = 0;
      labels[i] = labelId;
      queue[qt++] = i;
      while (qh < qt) {
        const cur = queue[qh++];
        const cx = cur % AW;
        const cy = (cur - cx) / AW;
        if (cx > 0) {
          const n = cur - 1;
          if (!bg[n] && !labels[n]) { labels[n] = labelId; queue[qt++] = n; }
        }
        if (cx < AW - 1) {
          const n = cur + 1;
          if (!bg[n] && !labels[n]) { labels[n] = labelId; queue[qt++] = n; }
        }
        if (cy > 0) {
          const n = cur - AW;
          if (!bg[n] && !labels[n]) { labels[n] = labelId; queue[qt++] = n; }
        }
        if (cy < AH - 1) {
          const n = cur + AW;
          if (!bg[n] && !labels[n]) { labels[n] = labelId; queue[qt++] = n; }
        }
      }
      if (qt > bestSize) {
        bestSize = qt;
        bestLabel = labelId;
      }
    }

    const ovalIdx =
      clamp(Math.round(oval.cy), 0, AH - 1) * AW + clamp(Math.round(oval.cx), 0, AW - 1);
    const ovalLabel = labels[ovalIdx];
    const disconnectedFromLargest = ovalLabel > 0 && ovalLabel !== bestLabel;

    const subj = new Uint8Array(N);
    for (let i = 0; i < N; i++) {
      if (!bg[i] && (labels[i] === bestLabel || (ovalLabel > 0 && labels[i] === ovalLabel))) {
        subj[i] = 1;
        totalRemaining++;
      }
    }

    return { subj, count: totalRemaining, ratio: totalRemaining / N, disconnectedFromLargest };
  }

  function findFaceInSubject(AW, AH, data, subj) {
    const N = AW * AH;
    // Determine subject vertical range and mean colourfulness
    let subjMinY = AH;
    let subjMaxY = 0;
    let chromaSum = 0;
    let subjCount = 0;

    const Y = new Float32Array(N);
    const skin = new Uint8Array(N);
    const skinYList = [];

    for (let y = 0; y < AH; y++) {
      for (let x = 0; x < AW; x++) {
        const i = y * AW + x;
        const p = i * 4;
        const r = data[p];
        const g = data[p + 1];
        const b = data[p + 2];
        const luma = 0.299 * r + 0.587 * g + 0.114 * b;
        Y[i] = luma;
        if (!subj[i]) continue;

        if (y < subjMinY) subjMinY = y;
        if (y > subjMaxY) subjMaxY = y;
        subjCount++;
        chromaSum += Math.max(r, g, b) - Math.min(r, g, b);

        // YCbCr skin test
        const cb = 128 - 0.1687 * r - 0.3313 * g + 0.5 * b;
        const cr = 128 + 0.5 * r - 0.4187 * g - 0.0813 * b;
        if (luma > 30 && cr > 136 && cr < 178 && cb > 80 && cb < 132 && r > b) {
          skin[i] = 1;
          skinYList.push(luma);
        }
      }
    }

    if (subjCount === 0) {
      return null;
    }

    const meanChroma = chromaSum / subjCount;
    const cand = new Uint8Array(N);

    if (meanChroma < 16 || skinYList.length < 30) {
      // Black-and-white (or near-monochrome): brightest 38% in upper 70% of subject
      const upperCutoffY = subjMinY + 0.7 * (subjMaxY - subjMinY);
      const upperYs = [];
      for (let y = subjMinY; y <= upperCutoffY; y++) {
        for (let x = 0; x < AW; x++) {
          const i = y * AW + x;
          if (subj[i]) upperYs.push(Y[i]);
        }
      }
      const p62 = percentile(upperYs, 0.62);
      for (let y = subjMinY; y <= upperCutoffY; y++) {
        for (let x = 0; x < AW; x++) {
          const i = y * AW + x;
          if (subj[i] && Y[i] > p62) cand[i] = 1;
        }
      }
    } else {
      // Colour photo: keep skin pixels brighter than 0.44 x 90th-percentile skin brightness
      // (drops dark brown hair while keeping shaded face regions bridged across glasses frames)
      const p90 = percentile(skinYList, 0.9);
      const minSkinY = 0.44 * p90;
      for (let i = 0; i < N; i++) {
        if (skin[i] && Y[i] > minSkinY) cand[i] = 1;
      }
    }

    // Find connected blobs among candidate pixels
    const minBlobSize = Math.max(30, Math.round(0.0004 * N));
    const visited = new Uint8Array(N);
    const queue = new Int32Array(N);
    let bestScore = -1;
    let bestBlobPixels = null;
    let bestMinY = 0;
    let bestMaxY = 0;

    for (let i = 0; i < N; i++) {
      if (!cand[i] || visited[i]) continue;
      let qh = 0;
      let qt = 0;
      visited[i] = 1;
      queue[qt++] = i;

      let minX = AW, maxX = -1, minY = AH, maxY = -1;
      let sumX = 0, sumY = 0;
      let touchesEdge = false;

      while (qh < qt) {
        const cur = queue[qh++];
        const cx = cur % AW;
        const cy = (cur - cx) / AW;
        if (cx < minX) minX = cx;
        if (cx > maxX) maxX = cx;
        if (cy < minY) minY = cy;
        if (cy > maxY) maxY = cy;
        sumX += cx;
        sumY += cy;
        if (cx === 0 || cx === AW - 1 || cy === 0 || cy === AH - 1) {
          touchesEdge = true;
        }

        if (cx > 0 && cand[cur - 1] && !visited[cur - 1]) {
          visited[cur - 1] = 1;
          queue[qt++] = cur - 1;
        }
        if (cx < AW - 1 && cand[cur + 1] && !visited[cur + 1]) {
          visited[cur + 1] = 1;
          queue[qt++] = cur + 1;
        }
        if (cy > 0 && cand[cur - AW] && !visited[cur - AW]) {
          visited[cur - AW] = 1;
          queue[qt++] = cur - AW;
        }
        if (cy < AH - 1 && cand[cur + AW] && !visited[cur + AW]) {
          visited[cur + AW] = 1;
          queue[qt++] = cur + AW;
        }
      }

      if (qt < minBlobSize) continue;

      const bw = maxX - minX + 1;
      const bh = maxY - minY + 1;
      const aspect = bh / bw;
      const fillRatio = qt / (bw * bh);
      const shapeAspect = aspect >= 0.7 && aspect <= 3.0 ? 1 : 0.35;
      const shapeFill = fillRatio > 0.4 ? 1 : fillRatio > 0.25 ? 0.6 : 0.3;
      const shape = shapeAspect * shapeFill;

      const edgeMult = touchesEdge ? 0.12 : 1;
      const sizeMult = qt > 0.25 * N ? 0.1 : 1;
      const bx = sumX / qt;
      const by = sumY / qt;
      const centrality = Math.max(0.15, 1 - Math.abs(bx - AW * 0.5) / (AW * 0.65));
      const subjHeight = Math.max(1, subjMaxY - subjMinY);
      const closenessToTop = Math.max(0.15, 1 - (by - subjMinY) / subjHeight);

      const score =
        Math.sqrt(qt) * shape * edgeMult * sizeMult * centrality * closenessToTop;

      if (score > bestScore) {
        bestScore = score;
        bestBlobPixels = queue.slice(0, qt);
        bestMinY = minY;
        bestMaxY = maxY;
      }
    }

    if (!bestBlobPixels) {
      // Fallback centred box if no skin/bright blob found
      const fw = AW * 0.28;
      const fh = fw * 1.32;
      const fx = AW * 0.5 - fw * 0.5;
      const fy = AH * 0.25;
      return {
        box: { x: fx, y: fy, w: fw, h: fh },
        oval: { cx: fx + fw / 2, cy: fy + fh / 2, rx: (fw / 2) * 1.06, ry: (fh / 2) * 1.06 }
      };
    }

    // Size the face from the TOP 45% of rows in the winning blob
    const bh = bestMaxY - bestMinY + 1;
    const topEnd = bestMinY + Math.max(1, Math.floor(bh * 0.45));
    const rowMinX = new Int32Array(topEnd - bestMinY).fill(AW);
    const rowMaxX = new Int32Array(topEnd - bestMinY).fill(-1);

    for (let i = 0; i < bestBlobPixels.length; i++) {
      const idx = bestBlobPixels[i];
      const x = idx % AW;
      const y = (idx - x) / AW;
      if (y >= bestMinY && y < topEnd) {
        const r = y - bestMinY;
        if (x < rowMinX[r]) rowMinX[r] = x;
        if (x > rowMaxX[r]) rowMaxX[r] = x;
      }
    }

    const rowWidths = [];
    const rowMids = [];
    for (let r = 0; r < rowMinX.length; r++) {
      if (rowMaxX[r] >= rowMinX[r]) {
        rowWidths.push(rowMaxX[r] - rowMinX[r] + 1);
        rowMids.push((rowMinX[r] + rowMaxX[r]) * 0.5);
      }
    }

    const faceW = Math.max(16, percentile(rowWidths, 0.7));
    const faceH = 1.32 * faceW;
    const centerX = rowMids.reduce((a, b) => a + b, 0) / Math.max(1, rowMids.length);
    const faceX = centerX - faceW * 0.5;
    const faceY = bestMinY - 0.08 * faceW;

    return {
      box: { x: faceX, y: faceY, w: faceW, h: faceH },
      oval: {
        cx: faceX + faceW * 0.5,
        cy: faceY + faceH * 0.5,
        rx: faceW * 0.5 * 1.06,
        ry: faceH * 0.5 * 1.06
      }
    };
  }

  function analyzeSourceCanvas(srcCanvas) {
    const AW = ANALYZE_WIDTH;
    const AH = Math.max(1, Math.round((srcCanvas.height * AW) / srcCanvas.width));
    const off = document.createElement('canvas');
    off.width = AW;
    off.height = AH;
    const octx = off.getContext('2d');
    octx.drawImage(srcCanvas, 0, 0, AW, AH);
    const imgData = octx.getImageData(0, 0, AW, AH);
    const data = imgData.data;
    const N = AW * AH;

    // 2a) Learn background colours from TOP 3 rows and outer 3 columns of upper 62%
    const samples = [];
    const upperH = Math.floor(AH * 0.62);
    for (let y = 0; y < AH; y++) {
      for (let x = 0; x < AW; x++) {
        const isTop = y < 3;
        const isSide = y >= 3 && y < upperH && (x < 3 || x >= AW - 3);
        if (!isTop && !isSide) continue;
        const p = (y * AW + x) * 4;
        if (data[p + 3] >= 128) {
          samples.push([data[p], data[p + 1], data[p + 2]]);
        }
      }
    }

    const clusters = runKMeans(samples, 4, 10);
    const bgDist = new Float32Array(N);

    function nearestClusterDist(r, g, b) {
      if (!clusters.length) return 255;
      let best = Infinity;
      for (let c = 0; c < clusters.length; c++) {
        const dr = r - clusters[c][0];
        const dg = g - clusters[c][1];
        const db = b - clusters[c][2];
        const d = dr * dr + dg * dg + db * db;
        if (d < best) best = d;
      }
      return Math.sqrt(best);
    }

    for (let i = 0; i < N; i++) {
      const p = i * 4;
      bgDist[i] = nearestClusterDist(data[p], data[p + 1], data[p + 2]);
    }

    const sampleDists = samples.map((s) => nearestClusterDist(s[0], s[1], s[2]));
    const spread = percentile(sampleDists, 0.85);
    const tol = clamp(spread * 1.6 + 16, 24, 72);

    // First-pass background flood-fill with a mild tolerance so bright edges clear
    // without slicing off an off-centre cheek or dropping a disconnected head
    const firstOval = { cx: AW * 0.5, cy: AH * 0.42, rx: AW * 0.22, ry: AH * 0.24 };
    let seg = floodFillSubject(AW, AH, data, bgDist, Math.min(tol, 32), firstOval, false);

    // If < 5% remained, allow face finder to search the whole opaque image
    let faceInfo;
    if (seg.ratio < 0.05) {
      const allOpaque = new Uint8Array(N);
      for (let i = 0; i < N; i++) {
        if (data[i * 4 + 3] >= 128) allOpaque[i] = 1;
      }
      faceInfo = findFaceInSubject(AW, AH, data, allOpaque);
    } else {
      faceInfo = findFaceInSubject(AW, AH, data, seg.subj);
    }

    // Final-pass background flood-fill protecting 1.2x the found face oval
    const finalOval = {
      cx: faceInfo.oval.cx,
      cy: faceInfo.oval.cy,
      rx: faceInfo.oval.rx * 1.2,
      ry: faceInfo.oval.ry * 1.2
    };
    seg = floodFillSubject(AW, AH, data, bgDist, tol, finalOval, true);

    // If background couldn't be separated cleanly (or high tol flooded across the neck/subject),
    // fall back to a soft head-and-shoulders oval combined with a conservative border clear
    let cantSeparate =
      seg.ratio < 0.05 ||
      seg.ratio > 0.92 ||
      (tol > 48 && (seg.ratio < 0.18 || seg.disconnectedFromLargest));
    let mildSubj = seg.subj;
    if (cantSeparate) {
      const mild = floodFillSubject(AW, AH, data, bgDist, Math.min(tol, 34), finalOval, false);
      mildSubj = mild.ratio >= 0.12 ? mild.subj : null;
    } else {
      const refinedFace = findFaceInSubject(AW, AH, data, seg.subj);
      if (refinedFace) faceInfo = refinedFace;
    }

    return { AW, AH, data, subj: seg.subj, mildSubj, cantSeparate, faceInfo };
  }

  function processPhoto(img) {
    // Draw original image onto a full-resolution canvas first
    const origCanvas = document.createElement('canvas');
    origCanvas.width = img.naturalWidth || img.width;
    origCanvas.height = img.naturalHeight || img.height;
    const origCtx = origCanvas.getContext('2d');
    origCtx.drawImage(img, 0, 0);

    let pass = analyzeSourceCanvas(origCanvas);
    let sourceCanvas = origCanvas;

    // 2c) Small person: crop original photo and redo (a) and (b) once
    const fb = pass.faceInfo.box;
    if (fb.h < 0.24 * pass.AH && fb.w < 0.26 * pass.AW) {
      const toOrig = origCanvas.width / pass.AW;
      const origFaceW = fb.w * toOrig;
      const origFaceH = fb.h * toOrig;
      const origCx = (fb.x + fb.w * 0.5) * toOrig;
      const cropW = Math.min(origCanvas.width, Math.round(3.6 * origFaceW));
      const cropH = Math.min(origCanvas.height, Math.round(3.3 * origFaceH));
      let cropX = Math.round(origCx - cropW * 0.5);
      let cropY = Math.round(fb.y * toOrig - 0.75 * origFaceH);
      cropX = clamp(cropX, 0, Math.max(0, origCanvas.width - cropW));
      cropY = clamp(cropY, 0, Math.max(0, origCanvas.height - cropH));

      if (cropW >= 40 && cropH >= 40) {
        const cropped = document.createElement('canvas');
        cropped.width = cropW;
        cropped.height = cropH;
        cropped.getContext('2d').drawImage(origCanvas, cropX, cropY, cropW, cropH, 0, 0, cropW, cropH);
        sourceCanvas = cropped;
        pass = analyzeSourceCanvas(cropped);
      }
    }

    const { AW, AH, data, subj, mildSubj, cantSeparate, faceInfo } = pass;
    const N = AW * AH;
    const box = faceInfo.box;
    const oval = faceInfo.oval;

    // Head-and-shoulders oval parameters (used when background can't be separated cleanly)
    const hsOval = {
      cx: oval.cx - box.w * 0.14,
      cy: box.y + box.h * 1.15,
      rx: Math.max(box.w * 1.28, AW * 0.25),
      ry: Math.max(box.h * 1.55, AH * 0.44)
    };

    // If background couldn't be separated cleanly, use a soft head-and-shoulders oval
    const rawSubj = new Uint8Array(N);
    if (cantSeparate) {
      for (let y = 0; y < AH; y++) {
        for (let x = 0; x < AW; x++) {
          const dx = (x - hsOval.cx) / hsOval.rx;
          const dy = (y - hsOval.cy) / hsOval.ry;
          const idx = y * AW + x;
          if (
            dx * dx + dy * dy <= 1 &&
            data[idx * 4 + 3] >= 128 &&
            (!mildSubj || mildSubj[idx])
          ) {
            rawSubj[idx] = 1;
          }
        }
      }
    } else {
      rawSubj.set(subj);
    }

    // 2d) Exposure normalization inside the subject
    const oldL = new Float32Array(N);
    const subjLs = [];
    for (let i = 0; i < N; i++) {
      const p = i * 4;
      const l = (0.299 * data[p] + 0.587 * data[p + 1] + 0.114 * data[p + 2]) / 255;
      oldL[i] = l;
      if (rawSubj[i]) subjLs.push(l);
    }

    const p2 = percentile(subjLs, 0.02);
    const p985 = percentile(subjLs, 0.985);
    const lSpan = Math.max(1e-4, p985 - p2);

    const faceStretched = [];
    for (let y = 0; y < AH; y++) {
      for (let x = 0; x < AW; x++) {
        const i = y * AW + x;
        if (!rawSubj[i]) continue;
        const dx = (x - oval.cx) / oval.rx;
        const dy = (y - oval.cy) / oval.ry;
        if (dx * dx + dy * dy <= 1) {
          faceStretched.push(clamp((oldL[i] - p2) / lSpan, 0, 1));
        }
      }
    }

    const p60Face = clamp(percentile(faceStretched, 0.6), 0.05, 0.95);
    const gamma = clamp(Math.log(0.66) / Math.log(p60Face), 0.35, 2.8);

    const adjR = new Float32Array(N);
    const adjG = new Float32Array(N);
    const adjB = new Float32Array(N);
    const adjL = new Float32Array(N);

    for (let i = 0; i < N; i++) {
      const p = i * 4;
      const ol = oldL[i];
      const stretched = clamp((ol - p2) / lSpan, 0, 1);
      const nl = Math.pow(stretched, gamma);
      const scaleRGB = ol > 1e-4 ? nl / ol : 0;
      adjR[i] = clamp(data[p] * scaleRGB, 0, 255);
      adjG[i] = clamp(data[p + 1] * scaleRGB, 0, 255);
      adjB[i] = clamp(data[p + 2] * scaleRGB, 0, 255);
      adjL[i] = nl;
    }

    // 2e) Skin map from centre half of the face oval
    let sumFR = 0, sumFG = 0, sumFB = 0, sumFL = 0, countF = 0;
    for (let y = 0; y < AH; y++) {
      for (let x = 0; x < AW; x++) {
        const dx = (x - oval.cx) / (oval.rx * 0.5);
        const dy = (y - oval.cy) / (oval.ry * 0.5);
        const i = y * AW + x;
        if (dx * dx + dy * dy <= 1 && rawSubj[i]) {
          sumFR += adjR[i];
          sumFG += adjG[i];
          sumFB += adjB[i];
          sumFL += adjL[i];
          countF++;
        }
      }
    }
    const faceAvgR = countF ? sumFR / countF : 190;
    const faceAvgG = countF ? sumFG / countF : 150;
    const faceAvgB = countF ? sumFB / countF : 125;
    const faceAvgL = countF ? sumFL / countF : 0.6;
    const FACE_L = Math.max(0.3, faceAvgL);

    const rawSkinMask = new Uint8Array(N);
    for (let i = 0; i < N; i++) {
      if (!rawSubj[i]) continue;
      const dr = adjR[i] - faceAvgR;
      const dg = adjG[i] - faceAvgG;
      const db = adjB[i] - faceAvgB;
      const dist = Math.sqrt(dr * dr + dg * dg + db * db);
      if (dist < 62 && adjL[i] > 0.6 * faceAvgL) {
        if (cantSeparate) {
          const p = i * 4;
          const r = data[p];
          const g = data[p + 1];
          const b = data[p + 2];
          const cb = 128 - 0.1687 * r - 0.3313 * g + 0.5 * b;
          const cr = 128 + 0.5 * r - 0.4187 * g - 0.0813 * b;
          if (r > b + 6 && cr > 134 && cb < 134) {
            rawSkinMask[i] = 1;
          }
        } else {
          rawSkinMask[i] = 1;
        }
      }
    }

    // When using the head-and-shoulders fallback, keep only skin pixels connected to the face oval
    // so warm/neutral background patches never get filled with skin dots
    const skinMask = new Uint8Array(N);
    if (cantSeparate) {
      const sq = new Int32Array(N);
      let sqh = 0;
      let sqt = 0;
      for (let y = 0; y < AH; y++) {
        for (let x = 0; x < AW; x++) {
          const i = y * AW + x;
          if (!rawSkinMask[i]) continue;
          const dx = (x - oval.cx) / oval.rx;
          const dy = (y - oval.cy) / oval.ry;
          if (dx * dx + dy * dy <= 1) {
            skinMask[i] = 1;
            sq[sqt++] = i;
          }
        }
      }
      while (sqh < sqt) {
        const cur = sq[sqh++];
        const cx = cur % AW;
        const cy = (cur - cx) / AW;
        if (cx > 0 && rawSkinMask[cur - 1] && !skinMask[cur - 1]) { skinMask[cur - 1] = 1; sq[sqt++] = cur - 1; }
        if (cx < AW - 1 && rawSkinMask[cur + 1] && !skinMask[cur + 1]) { skinMask[cur + 1] = 1; sq[sqt++] = cur + 1; }
        if (cy > 0 && rawSkinMask[cur - AW] && !skinMask[cur - AW]) { skinMask[cur - AW] = 1; sq[sqt++] = cur - AW; }
        if (cy < AH - 1 && rawSkinMask[cur + AW] && !skinMask[cur + AW]) { skinMask[cur + AW] = 1; sq[sqt++] = cur + AW; }
      }
    } else {
      skinMask.set(rawSkinMask);
    }

    // 2f) Bust shape: gentle curve along bottom with rounded shoulders
    const bustMask = new Uint8Array(N);
    for (let y = 0; y < AH; y++) {
      for (let x = 0; x < AW; x++) {
        const i = y * AW + x;
        if (!rawSubj[i]) continue;
        const dx = (x - oval.cx) / (AW * 0.5);
        const cutoffY = AH * 0.985 - AH * 0.06 * dx * dx;
        if (y < cutoffY) {
          bustMask[i] = 1;
        }
      }
    }

    // Integral image of adjL for fast 17x17 local brightness average
    const integralW = AW + 1;
    const integralL = new Float64Array(integralW * (AH + 1));
    for (let y = 1; y <= AH; y++) {
      let rowSum = 0;
      const srcRow = (y - 1) * AW;
      const dstRow = y * integralW;
      const prevRow = (y - 1) * integralW;
      for (let x = 1; x <= AW; x++) {
        rowSum += adjL[srcRow + x - 1];
        integralL[dstRow + x] = integralL[prevRow + x] + rowSum;
      }
    }

    // 3x3 blurred brightness + gradient magnitude for hair/clothes line art
    const blurL = new Float32Array(N);
    for (let y = 0; y < AH; y++) {
      for (let x = 0; x < AW; x++) {
        let sum = 0;
        let cnt = 0;
        for (let dy = -1; dy <= 1; dy++) {
          const yy = y + dy;
          if (yy < 0 || yy >= AH) continue;
          for (let dx = -1; dx <= 1; dx++) {
            const xx = x + dx;
            if (xx < 0 || xx >= AW) continue;
            sum += adjL[yy * AW + xx];
            cnt++;
          }
        }
        blurL[y * AW + x] = sum / cnt;
      }
    }

    const gradMag = new Float32Array(N);
    for (let y = 1; y < AH - 1; y++) {
      for (let x = 1; x < AW - 1; x++) {
        const i = y * AW + x;
        if (!bustMask[i]) continue;
        const gx = blurL[i + 1] - blurL[i - 1];
        const gy = blurL[i + AW] - blurL[i - AW];
        gradMag[i] = Math.hypot(gx, gy);
      }
    }

    return {
      AW,
      AH,
      rawSubj,
      bustMask,
      skinMask,
      cantSeparate,
      hsOval,
      box,
      oval,
      adjR,
      adjG,
      adjB,
      adjL,
      FACE_L,
      faceAvgR,
      faceAvgG,
      faceAvgB,
      integralL,
      integralW,
      gradMag
    };
  }

  // =========================================================================
  // 7. DRONE GENERATION (PORTRAIT + NAME + GLOBE + LAUNCH SPOTS)
  // =========================================================================
  function isInFaceOval(photo, x, y) {
    const dx = (x - photo.oval.cx) / photo.oval.rx;
    const dy = (y - photo.oval.cy) / photo.oval.ry;
    return dx * dx + dy * dy <= 1;
  }

  // Average patch stats inside radius `rad` around (px, py)
  function samplePatch(photo, px, py, rad) {
    const { AW, AH, bustMask, skinMask, adjR, adjG, adjB, adjL, FACE_L } = photo;
    const x0 = Math.max(0, Math.round(px - rad));
    const x1 = Math.min(AW - 1, Math.round(px + rad));
    const y0 = Math.max(0, Math.round(py - rad));
    const y1 = Math.min(AH - 1, Math.round(py + rad));
    const r2 = rad * rad;

    let sr = 0, sg = 0, sb = 0, sl = 0;
    let cnt = 0, skinCnt = 0, darkCnt = 0, eyeDarkCnt = 0, eyeWhiteCnt = 0;

    for (let y = y0; y <= y1; y++) {
      const dy = y - py;
      for (let x = x0; x <= x1; x++) {
        const dx = x - px;
        if (dx * dx + dy * dy > r2) continue;
        const i = y * AW + x;
        if (!bustMask[i]) continue;
        const r = adjR[i];
        const g = adjG[i];
        const b = adjB[i];
        const l = adjL[i];
        sr += r;
        sg += g;
        sb += b;
        sl += l;
        cnt++;
        if (skinMask[i]) skinCnt++;
        if (l < FACE_L * 0.38) darkCnt++;
        if (l < FACE_L * 0.45) eyeDarkCnt++;
        const hs = rgbToHS(r, g, b);
        if (l > FACE_L * 0.72 && hs.sat < 0.28) eyeWhiteCnt++;
      }
    }

    if (!cnt) return null;
    return {
      r: sr / cnt,
      g: sg / cnt,
      b: sb / cnt,
      L: sl / cnt,
      cnt,
      skinFrac: skinCnt / cnt,
      darkFrac: darkCnt / cnt,
      hasEyeContrast: eyeDarkCnt > 0 && eyeWhiteCnt > 0
    };
  }

  function localAvg17(photo, px, py) {
    const { AW, AH, integralL, integralW } = photo;
    const x0 = Math.max(0, Math.round(px) - 8);
    const y0 = Math.max(0, Math.round(py) - 8);
    const x1 = Math.min(AW - 1, Math.round(px) + 8);
    const y1 = Math.min(AH - 1, Math.round(py) + 8);
    const area = (x1 - x0 + 1) * (y1 - y0 + 1);
    const sum =
      integralL[(y1 + 1) * integralW + (x1 + 1)] -
      integralL[y0 * integralW + (x1 + 1)] -
      integralL[(y1 + 1) * integralW + x0] +
      integralL[y0 * integralW + x0];
    return sum / Math.max(1, area);
  }

  // Vivid ASCII-art-like drone colour transformation
  function computeDroneColor(r, g, b, L, isLine) {
    let cr = r * 1.35 + 30;
    let cg = g * 1.35 + 20;
    let cb = b * 1.35 + 25;

    const mean = (cr + cg + cb) / 3;
    cr = Math.max(0, mean + (cr - mean) * 1.45);
    cg = Math.max(0, mean + (cg - mean) * 1.45);
    cb = Math.max(0, mean + (cb - mean) * 1.45);

    const mx = Math.max(1, cr, cg, cb);
    cr = (cr * 255) / mx;
    cg = (cg * 255) / mx;
    cb = (cb * 255) / mx;

    if (isLine) {
      cr = clamp(Math.round(cr * 0.62 + 255 * 0.3), 0, 255);
      cg = clamp(Math.round(cg * 0.62 + 255 * 0.3), 0, 255);
      cb = clamp(Math.round(cb * 0.62 + 255 * 0.3), 0, 255);
    } else {
      const v = Math.min(1, 0.5 + 0.7 * Math.pow(clamp(L, 0, 1), 0.9));
      cr = clamp(Math.round(cr * v), 0, 255);
      cg = clamp(Math.round(cg * v), 0, 255);
      cb = clamp(Math.round(cb * v), 0, 255);
    }

    return [cr, cg, cb];
  }

  function buildNameDrones(nameText, nameCenterX, nameTopY, textH) {
    const clean = (nameText || '').toUpperCase().slice(0, 24);
    if (!clean.trim()) return [];

    // Filter to supported characters (plus space)
    const chars = [];
    for (let i = 0; i < clean.length; i++) {
      const ch = clean[i];
      if (ch === ' ' || GLYPHS[ch]) chars.push(ch);
    }
    while (chars.length && chars[0] === ' ') chars.shift();
    while (chars.length && chars[chars.length - 1] === ' ') chars.pop();
    if (!chars.length) return [];

    const totalUnits = chars.length * 4 + (chars.length - 1) * 1.6;
    let unit = textH / 6;
    if (totalUnits * unit > W * 0.82) {
      unit = (W * 0.82) / totalUnits;
    }

    const startX = nameCenterX - (totalUnits * unit) * 0.5;
    const startY = nameTopY + (textH - 6 * unit) * 0.5;
    const stepUnits = 0.78;
    const stepPx = stepUnits * unit;
    const minDist = 0.7 * stepPx;
    const hash = new SpatialHash(Math.max(4, stepPx));
    const result = [];

    let cursorUnits = 0;
    for (let c = 0; c < chars.length; c++) {
      const ch = chars[c];
      const strokes = GLYPHS[ch];
      if (strokes) {
        for (let s = 0; s < strokes.length; s++) {
          const poly = strokes[s];
          if (poly.length === 2 && poly[0][0] === poly[1][0] && poly[0][1] === poly[1][1]) {
            const px = startX + (cursorUnits + poly[0][0]) * unit;
            const py = startY + poly[0][1] * unit;
            if (!hash.hasNear(px, py, minDist)) {
              hash.insert(px, py);
              result.push({ tx: px, ty: py });
            }
            continue;
          }

          for (let p = 0; p < poly.length - 1; p++) {
            const x0 = poly[p][0];
            const y0 = poly[p][1];
            const x1 = poly[p + 1][0];
            const y1 = poly[p + 1][1];
            const segLen = Math.hypot(x1 - x0, y1 - y0);
            const steps = Math.max(1, Math.round(segLen / stepUnits));
            for (let k = 0; k <= steps; k++) {
              const t = k / steps;
              const px = startX + (cursorUnits + lerp(x0, x1, t)) * unit;
              const py = startY + lerp(y0, y1, t) * unit;
              if (!hash.hasNear(px, py, minDist)) {
                hash.insert(px, py);
                result.push({ tx: px, ty: py });
              }
            }
          }
        }
      }
      cursorUnits += 5.6;
    }

    return result;
  }

  function buildShow(photo, nameText) {
    if (!photo) return null;
    const { AW, AH, rawSubj, bustMask, skinMask, cantSeparate, hsOval, box, oval, gradMag } = photo;
    const N = AW * AH;
    const cleanName = (nameText || '').trim();

    // 3. LAYOUT
    const textH = cleanName ? Math.min(H * 0.06, W * 0.1) : 0;
    const gap = cleanName ? H * 0.02 : 0;
    const room = horizon - H * (W > H ? 0.14 : 0.11);
    const scale = Math.min((W * 0.9) / AW, (room - textH - gap) / AH);
    const portraitW = AW * scale;
    const portraitH = AH * scale;
    const spare = room - portraitH - gap - textH;
    let top = W > H ? spare - H * 0.04 : spare * 0.45;
    top = Math.max(top, H * 0.025);
    const left = (W - portraitW) * 0.5;
    const nameTop = top + portraitH + gap;

    // 4. SPACING
    let skinArea = 0;
    for (let y = 0; y < AH; y++) {
      for (let x = 0; x < AW; x++) {
        const i = y * AW + x;
        if (!bustMask[i]) continue;
        if (skinMask[i] || isInFaceOval(photo, x, y)) {
          skinArea++;
        }
      }
    }
    const sp = Math.max(
      5,
      Math.sqrt(
        (Math.max(1, skinArea) * scale * scale) /
          (2400 * 0.62 * clamp(portraitW / 900, 0.6, 1))
      )
    );
    const rad = Math.max(1, Math.round((sp / scale) * 0.4));
    const dotRadius = Math.max(1.4, sp * 0.2);

    const hash = new SpatialHash(sp);
    const drones = [];
    const hiddenEyelids = [];

    // Helper to compute subtle bottom dissolve alpha for portrait coordinates
    function portraitFade(py) {
      return 0.12 + 0.88 * smootherstep((AH * 0.985 - py) / (AH * 0.2));
    }

    // Average skin colour (for blinking)
    const skinCol = computeDroneColor(
      photo.faceAvgR,
      photo.faceAvgG,
      photo.faceAvgB,
      photo.FACE_L,
      false
    );

    // -----------------------------------------------------------------------
    // 4.1) SILHOUETTE: real edge of subject against background (not bust bottom)
    // -----------------------------------------------------------------------
    if (!cantSeparate) {
      const edgeMask = new Uint8Array(N);
      const edgePoints = [];
      for (let y = 0; y < AH - 1; y++) {
        for (let x = 0; x < AW; x++) {
          const i = y * AW + x;
          if (!bustMask[i]) continue;
          const dx = (x - oval.cx) / (AW * 0.5);
          const cutoffY = AH * 0.985 - AH * 0.06 * dx * dx;
          // Skip pixels sitting on the artificial bust bottom curve
          if (y >= cutoffY - 1.5) continue;

          let touchesBg = false;
          if (
            (x > 0 && !rawSubj[i - 1]) ||
            (x < AW - 1 && !rawSubj[i + 1]) ||
            (y > 0 && !rawSubj[i - AW]) ||
            (y < AH - 1 && !rawSubj[i + AW])
          ) {
            touchesBg = true;
          }
          if (touchesBg) {
            edgeMask[i] = 1;
          }
        }
      }

      // Walk connected edge contours so silhouette drones are evenly spaced
      const edgeVisited = new Uint8Array(N);
      for (let i = 0; i < N; i++) {
        if (!edgeMask[i] || edgeVisited[i]) continue;
        const stack = [i];
        edgeVisited[i] = 1;
        while (stack.length) {
          const cur = stack.pop();
          const cx = cur % AW;
          const cy = (cur - cx) / AW;
          edgePoints.push([cx, cy]);
          for (let dy = -1; dy <= 1; dy++) {
            const ny = cy + dy;
            if (ny < 0 || ny >= AH) continue;
            for (let dx = -1; dx <= 1; dx++) {
              if (dx === 0 && dy === 0) continue;
              const nx = cx + dx;
              if (nx < 0 || nx >= AW) continue;
              const ni = ny * AW + nx;
              if (edgeMask[ni] && !edgeVisited[ni]) {
                edgeVisited[ni] = 1;
                stack.push(ni);
              }
            }
          }
        }
      }

      const silMinDist = 0.92 * sp;
      for (let k = 0; k < edgePoints.length; k++) {
        const px = edgePoints[k][0];
        const py = edgePoints[k][1];
        const sx = left + px * scale;
        const sy = top + py * scale;
        if (hash.hasNear(sx, sy, silMinDist)) continue;

        // Compute inward normal pointing into the subject (away from background)
        let nx = 0;
        let ny = 0;
        const checkR = 3;
        for (let dy = -checkR; dy <= checkR; dy++) {
          for (let dx = -checkR; dx <= checkR; dx++) {
            const xx = clamp(px + dx, 0, AW - 1);
            const yy = clamp(py + dy, 0, AH - 1);
            if (rawSubj[yy * AW + xx]) {
              nx += dx;
              ny += dy;
            } else {
              nx -= dx;
              ny -= dy;
            }
          }
        }
        const nLen = Math.hypot(nx, ny);
        const inDist = 2.2 * rad;
        const sampleX = nLen > 1e-3 ? clamp(px + (nx / nLen) * inDist, 0, AW - 1) : px;
        const sampleY = nLen > 1e-3 ? clamp(py + (ny / nLen) * inDist, 0, AH - 1) : py;

        const patch = samplePatch(photo, sampleX, sampleY, rad) || samplePatch(photo, px, py, rad);
        if (!patch) continue;

        const inFaceOrSkin = isInFaceOval(photo, px, py) || patch.skinFrac > 0.5;
        const col = computeDroneColor(patch.r, patch.g, patch.b, patch.L, !inFaceOrSkin);
        hash.insert(sx, sy);
        drones.push({
          tx: sx,
          ty: sy,
          px,
          py,
          color: col,
          fade: portraitFade(py),
          isHair: !inFaceOrSkin && patch.L < 0.55,
          isEye: false,
          isName: false,
          R: dotRadius
        });
      }
    }

    // -----------------------------------------------------------------------
    // 4.2) SKIN FILL: hex grid over face oval or skin patches
    // -----------------------------------------------------------------------
    const rowStep = sp * 0.866;
    const skinMinDist = 0.62 * sp;
    let rowIdx = 0;

    for (let sy = top; sy <= top + portraitH; sy += rowStep, rowIdx++) {
      const py = (sy - top) / scale;
      const xOffset = rowIdx % 2 === 1 ? sp * 0.5 : 0;
      for (let sx = left + xOffset; sx <= left + portraitW; sx += sp) {
        const px = (sx - left) / scale;
        const ix = clamp(Math.round(px), 0, AW - 1);
        const iy = clamp(Math.round(py), 0, AH - 1);
        if (!bustMask[iy * AW + ix]) continue;

        const patch = samplePatch(photo, px, py, rad);
        if (!patch) continue;

        const inFace = isInFaceOval(photo, px, py);
        if (!inFace && patch.skinFrac <= 0.5) continue;

        const inEyeBand =
          inFace &&
          py >= box.y + 0.12 * box.h &&
          py <= box.y + 0.5 * box.h &&
          Math.abs(px - oval.cx) <= box.w * 0.42;

        // Face clarity: turn eyes, brows, nostrils, and smile into sharp gaps
        if (inFace) {
          const hs = rgbToHS(patch.r, patch.g, patch.b);
          const isLips = (hs.hue < 15 || hs.hue > 335) && hs.sat > 0.3;
          const localAvg = localAvg17(photo, px, py);
          const isGap =
            patch.darkFrac > 0.3 ||
            (!isLips && patch.L < 0.8 * localAvg) ||
            patch.L < photo.FACE_L * 0.6;

          if (isGap) {
            // Dark eye spots get a hidden drone that lights up as an eyelid when blinking
            if (inEyeBand && (patch.darkFrac > 0.3 || patch.L < 0.8 * localAvg)) {
              hiddenEyelids.push({
                tx: sx,
                ty: sy,
                px,
                py,
                color: skinCol,
                fade: portraitFade(py),
                R: dotRadius
              });
            }
            continue;
          }
        }

        if (hash.hasNear(sx, sy, skinMinDist)) continue;
        const col = computeDroneColor(patch.r, patch.g, patch.b, patch.L, false);
        hash.insert(sx, sy);
        drones.push({
          tx: sx,
          ty: sy,
          px,
          py,
          color: col,
          fade: portraitFade(py),
          isHair: false,
          isEye: inEyeBand && patch.hasEyeContrast,
          isName: false,
          R: dotRadius
        });
      }
    }

    // -----------------------------------------------------------------------
    // 4.3) HAIR AND CLOTHES AS LINES (strongest 38% gradient, strongest first)
    // -----------------------------------------------------------------------
    const nonSkinGrads = [];
    const lineCandidates = [];
    for (let y = 1; y < AH - 1; y++) {
      for (let x = 1; x < AW - 1; x++) {
        const i = y * AW + x;
        if (!bustMask[i] || skinMask[i] || isInFaceOval(photo, x, y)) continue;
        let hsDist = 0;
        if (cantSeparate) {
          hsDist = Math.hypot((x - hsOval.cx) / hsOval.rx, (y - hsOval.cy) / hsOval.ry);
          if (hsDist > 0.94) continue;
        }
        const g = gradMag[i];
        nonSkinGrads.push(g);
        lineCandidates.push({ x, y, g, hsDist });
      }
    }

    if (nonSkinGrads.length) {
      const p62Grad = percentile(nonSkinGrads, 0.62);
      const strong = lineCandidates.filter((c) => c.g >= p62Grad && c.g > 0);
      strong.sort((a, b) => b.g - a.g);

      const lineMinDist = 0.98 * sp;
      for (let k = 0; k < strong.length; k++) {
        const { x: px, y: py, hsDist } = strong[k];
        const sx = left + px * scale;
        const sy = top + py * scale;
        if (hash.hasNear(sx, sy, lineMinDist)) continue;

        const patch = samplePatch(photo, px, py, rad);
        if (!patch) continue;
        const col = computeDroneColor(patch.r, patch.g, patch.b, patch.L, true);
        const edgeFade =
          cantSeparate && hsDist > 0.78 ? smootherstep((0.94 - hsDist) / 0.16) : 1;
        hash.insert(sx, sy);
        drones.push({
          tx: sx,
          ty: sy,
          px,
          py,
          color: col,
          fade: portraitFade(py) * edgeFade,
          isHair: patch.L < 0.55,
          isEye: false,
          isName: false,
          R: dotRadius
        });
      }
    }

    // -----------------------------------------------------------------------
    // 4.4) NAME IN SINGLE-STROKE DRONE LETTERS
    // -----------------------------------------------------------------------
    if (cleanName) {
      const namePts = buildNameDrones(cleanName, W * 0.5, nameTop, textH);
      const nameR = Math.max(1.4, Math.min(dotRadius, textH * 0.055));
      for (let k = 0; k < namePts.length; k++) {
        drones.push({
          tx: namePts[k].tx,
          ty: namePts[k].ty,
          px: 0,
          py: 0,
          color: [255, 196, 140],
          fade: 1,
          isHair: false,
          isEye: false,
          isName: true,
          R: nameR
        });
      }
    }

    // -----------------------------------------------------------------------
    // 5) LAUNCH SPOTS & FIBONACCI GLOBE PAIRING
    // -----------------------------------------------------------------------
    const ND = drones.length;
    if (!ND) return null;

    // Assign random stagger d in [0, 0.22]
    const rng = mulberry32(1337 + ND);
    for (let i = 0; i < ND; i++) {
      drones[i].d = rng() * 0.22;
    }

    // Launch spots sorted left to right by target x, in 10 rows behind skyline
    const byX = drones.map((dr, idx) => ({ idx, tx: dr.tx }));
    byX.sort((a, b) => a.tx - b.tx);
    const cols = Math.max(1, Math.ceil(ND / 10) - 1);
    for (let k = 0; k < ND; k++) {
      const row = k % 10;
      const col = Math.floor(k / 10);
      const dr = drones[byX[k].idx];
      dr.lx = 0.06 * W + (col / cols) * 0.88 * W;
      dr.ly = 0.975 * H + row * 0.0016 * H;
    }

    // Generate N Fibonacci sphere points ordered from top (gy = -1) to bottom (gy = +1)
    const sphere = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < ND; i++) {
      const gy = -1 + (2 * (i + 0.5)) / ND;
      const radXY = Math.sqrt(Math.max(0, 1 - gy * gy));
      const theta = i * goldenAngle;
      sphere.push({
        gx: Math.cos(theta) * radXY,
        gy,
        gz: Math.sin(theta) * radXY
      });
    }

    // Pair picture points and sphere points by splitting sorted-by-y into bands
    const byY = drones.map((dr, idx) => ({ idx, tx: dr.tx, ty: dr.ty }));
    byY.sort((a, b) => a.ty - b.ty);

    const bands = Math.max(1, Math.round(Math.sqrt(ND) / 1.4));
    for (let b = 0; b < bands; b++) {
      const i0 = Math.floor((b * ND) / bands);
      const i1 = Math.floor(((b + 1) * ND) / bands);
      const dSlice = byY.slice(i0, i1).sort((a, b2) => a.tx - b2.tx);
      const sSlice = sphere.slice(i0, i1).sort((a, b2) => a.gx - b2.gx);
      for (let k = 0; k < dSlice.length; k++) {
        const dr = drones[dSlice[k].idx];
        dr.gx = sSlice[k].gx;
        dr.gy = sSlice[k].gy;
        dr.gz = sSlice[k].gz;
      }
    }

    const blockBottom = cleanName ? nameTop + textH : top + portraitH;
    const globeCx = W * 0.5;
    const globeCy = top + 0.47 * (blockBottom - top);
    const globeR = 0.4 * Math.min(W, blockBottom - top);

    const headTopY = Math.max(0, box.y - 0.35 * box.h);
    const faceScreenCx = left + oval.cx * scale;
    const faceScreenBottomY = top + (box.y + box.h) * scale;

    return {
      drones,
      hiddenEyelids,
      skinColor: skinCol,
      layout: {
        left,
        top,
        portraitW,
        portraitH,
        scale,
        AW,
        AH,
        oval,
        headTopY,
        faceScreenCx,
        faceScreenBottomY,
        globeCx,
        globeCy,
        globeR
      }
    };
  }

  // =========================================================================
  // 8. FIREWORKS ENGINE
  // =========================================================================
  function getAvoidBox() {
    const pad = 0.1 * Math.min(W, H);
    if (showData) {
      const L = showData.layout;
      return {
        x0: L.left - pad,
        y0: L.top - pad,
        x1: L.left + L.portraitW + pad,
        y1: L.top + L.portraitH + pad
      };
    }
    // Welcome screen: avoid the central welcome card area
    const cw = Math.min(440, W * 0.85);
    const ch = 260;
    return {
      x0: W * 0.5 - cw * 0.5 - pad * 0.5,
      y0: H * 0.5 - ch * 0.5 - pad * 0.5,
      x1: W * 0.5 + cw * 0.5 + pad * 0.5,
      y1: H * 0.5 + ch * 0.5 + pad * 0.5
    };
  }

  function pickFireworkTarget() {
    const box = getAvoidBox();
    let tx = W * 0.5;
    let ty = horizon * 0.4;
    for (let attempt = 0; attempt < 30; attempt++) {
      tx = (0.04 + Math.random() * 0.92) * W;
      ty = (0.08 + Math.random() * 0.72) * horizon;
      if (tx < box.x0 || tx > box.x1 || ty < box.y0 || ty > box.y1) {
        return { tx, ty };
      }
    }
    return { tx, ty };
  }

  function spawnRocket() {
    const { tx, ty } = pickFireworkTarget();
    const sx = clamp(tx + (Math.random() - 0.5) * W * 0.08, W * 0.04, W * 0.96);
    const sy = horizon;
    const duration = 0.9 + Math.random() * 0.6;
    rockets.push({
      sx,
      sy,
      tx,
      ty,
      x: sx,
      y: sy,
      px: sx,
      py: sy,
      age: 0,
      duration
    });
    playLaunchSound(sx, duration);
  }

  function createBurst(x, y, silent) {
    const count = 110 + Math.floor(Math.random() * 81);
    const baseSpeed = Math.min(W, H) * (0.2 + Math.random() * 0.12);
    const isRing = Math.random() < 0.3;
    const isWillow = Math.random() < 0.18;
    const paletteRange = FIREWORK_PALETTE[Math.floor(Math.random() * FIREWORK_PALETTE.length)];
    const baseHue = paletteRange[0] + Math.random() * (paletteRange[1] - paletteRange[0]);

    // Ring tilt parameters for 3D-like ring bursts
    const ringTiltX = (Math.random() - 0.5) * 0.9;
    const ringTiltY = (Math.random() - 0.5) * 0.9;

    for (let i = 0; i < count; i++) {
      let vx, vy;
      if (isRing) {
        const ang = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.03;
        const rx = Math.cos(ang);
        const ry = Math.sin(ang);
        vx = baseSpeed * (rx + ringTiltX * ry * 0.35);
        vy = baseSpeed * (ry * (1 - Math.abs(ringTiltY) * 0.35));
      } else {
        const ang = Math.random() * Math.PI * 2;
        const spd = baseSpeed * (0.35 + Math.random() * 0.72);
        vx = Math.cos(ang) * spd;
        vy = Math.sin(ang) * spd;
      }

      const maxLife = isWillow
        ? 2.6 + Math.random() * 1.0
        : 1.3 + Math.random() * 0.9;
      const drag = isWillow ? 1.6 : 1.1;
      const hue = baseHue + (Math.random() - 0.5) * 14;
      const color = isWillow
        ? 'rgb(255, 200, 120)'
        : `hsl(${Math.round(hue)}, 100%, 64%)`;

      sparks.push({
        x,
        y,
        vx,
        vy,
        drag,
        life: 0,
        maxLife,
        color
      });
    }

    flashes.push({
      x,
      y,
      age: 0,
      maxAge: 0.6,
      radius: 0.32 * Math.min(W, H),
      color: isWillow ? '255, 200, 120' : `255, 225, 195`
    });

    if (!silent) {
      playBurstSound(x, y, isWillow);
    }
  }

  function stepFireworks(dt, t) {
    nextFireworkIn -= dt;
    if (nextFireworkIn <= 0) {
      spawnRocket();
      const inFinale = showData && t >= 6 && t <= 20;
      if (inFinale && Math.random() < 0.28) {
        spawnRocket();
      }
      nextFireworkIn = inFinale
        ? 0.3 + Math.random() * 0.5
        : 0.9 + Math.random() * 1.3;
    }

    // Update rockets
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.px = r.x;
      r.py = r.y;
      r.age += dt;
      const u = clamp(r.age / r.duration, 0, 1);
      const easeOut = 1 - (1 - u) * (1 - u);
      r.x = lerp(r.sx, r.tx, easeOut);
      r.y = lerp(r.sy, r.ty, easeOut);
      if (u >= 1) {
        createBurst(r.tx, r.ty, false);
        rockets.splice(i, 1);
      }
    }

    // Update sparks
    const gravity = H * 0.09;
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.life += dt;
      if (s.life >= s.maxLife) {
        sparks.splice(i, 1);
        continue;
      }
      const damp = Math.exp(-s.drag * dt);
      s.vx *= damp;
      s.vy = s.vy * damp + gravity * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
    }

    // Update radial burst flashes
    for (let i = flashes.length - 1; i >= 0; i--) {
      flashes[i].age += dt;
      if (flashes[i].age >= flashes[i].maxAge) {
        flashes.splice(i, 1);
      }
    }
  }

  function drawFireworks(targetCtx) {
    targetCtx.save();
    targetCtx.globalCompositeOperation = 'lighter';

    // Burst flashes
    for (let i = 0; i < flashes.length; i++) {
      const f = flashes[i];
      const alpha = 0.22 * (1 - f.age / f.maxAge);
      if (alpha <= 0.002) continue;
      const grad = targetCtx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius);
      grad.addColorStop(0, `rgba(${f.color}, ${alpha.toFixed(3)})`);
      grad.addColorStop(1, `rgba(${f.color}, 0)`);
      targetCtx.fillStyle = grad;
      targetCtx.beginPath();
      targetCtx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
      targetCtx.fill();
    }

    // Rising rocket streaks
    if (rockets.length) {
      targetCtx.strokeStyle = 'rgba(255, 220, 180, 0.8)';
      targetCtx.lineWidth = 2;
      targetCtx.lineCap = 'round';
      targetCtx.beginPath();
      for (let i = 0; i < rockets.length; i++) {
        const r = rockets[i];
        targetCtx.moveTo(r.px, r.py);
        targetCtx.lineTo(r.x, r.y);
      }
      targetCtx.stroke();
    }

    // Burst sparks
    targetCtx.lineWidth = 1.8;
    targetCtx.lineCap = 'round';
    for (let i = 0; i < sparks.length; i++) {
      const s = sparks[i];
      const frac = s.life / s.maxLife;
      let alpha = Math.pow(1 - frac, 1.5);
      if (frac > 0.6) {
        alpha *= 0.6 + 0.4 * Math.sin(40 * s.life);
      }
      if (alpha <= 0.01) continue;
      targetCtx.globalAlpha = alpha;
      targetCtx.strokeStyle = s.color;
      targetCtx.beginPath();
      targetCtx.moveTo(s.x - s.vx * 0.07, s.y - s.vy * 0.07);
      targetCtx.lineTo(s.x, s.y);
      targetCtx.stroke();
    }

    targetCtx.restore();
  }

  // =========================================================================
  // 9. DRONE SHOW RENDERING
  // =========================================================================
  function getBlinkAmount(clockSec) {
    const modT = clockSec % BLINK_PERIOD;
    for (let i = 0; i < BLINK_TIMES.length; i++) {
      const start = BLINK_TIMES[i];
      if (modT >= start && modT <= start + BLINK_DURATION) {
        const u = (modT - start) / BLINK_DURATION;
        return Math.pow(Math.sin(Math.PI * u), 0.7);
      }
    }
    return 0;
  }

  function drawDroneDot(targetCtx, x, y, R, r, g, b, alpha) {
    if (alpha <= 0.005) return;
    targetCtx.globalAlpha = alpha;

    // Outer solid drone circle
    targetCtx.fillStyle = `rgb(${r},${g},${b})`;
    targetCtx.beginPath();
    targetCtx.arc(x, y, R, 0, Math.PI * 2);
    targetCtx.fill();

    // Bright centre core (70% toward white)
    const cr = Math.round(r + (255 - r) * 0.7);
    const cg = Math.round(g + (255 - g) * 0.7);
    const cb = Math.round(b + (255 - b) * 0.7);
    targetCtx.fillStyle = `rgb(${cr},${cg},${cb})`;
    targetCtx.beginPath();
    targetCtx.arc(x, y, R * 0.58, 0, Math.PI * 2);
    targetCtx.fill();
  }

  function renderFrame(targetCtx, t, blinkClock, forceOpenEyes) {
    // 1) Sky gradient (no trails)
    const skyGrad = targetCtx.createLinearGradient(0, 0, 0, horizon);
    skyGrad.addColorStop(0, '#010207');
    skyGrad.addColorStop(1, '#0a0b1a');
    targetCtx.fillStyle = skyGrad;
    targetCtx.fillRect(0, 0, W, horizon + 2);

    // 2) Fireworks behind the drones
    drawFireworks(targetCtx);

    // 3) Drones
    if (showData) {
      targetCtx.save();
      targetCtx.globalCompositeOperation = 'source-over';

      const { drones, hiddenEyelids, skinColor, layout } = showData;
      const rot =
        2 * Math.PI * (smootherstep((t - 1.5) / 6.5) + smootherstep((t - 19.6) / 6.5));
      const cosR = Math.cos(rot);
      const sinR = Math.sin(rot);

      // Smooth alive ramp so breathing & hair sway never jump at 8.3 s or 19.3 s
      let aliveW = 0;
      if (t >= 8.3 && t <= 19.3) {
        const rampIn = smootherstep(clamp((t - 8.3) / 0.8, 0, 1));
        const rampOut = smootherstep(clamp((19.3 - t) / 0.8, 0, 1));
        aliveW = Math.min(rampIn, rampOut);
      }

      const breathSin = Math.sin((2 * Math.PI * t) / 4.8);
      const bScale = 1 + 0.007 * breathSin * aliveW;
      const bLift = -0.003 * layout.portraitH * breathSin * aliveW;
      const blink = forceOpenEyes ? 0 : getBlinkAmount(blinkClock) * aliveW;
      const fadeOut = t >= 26 ? 1 - smootherstep(clamp((t - 26) / 1.0, 0, 1)) : 1;

      function computePortraitPos(dr) {
        if (dr.isName) {
          return { x: dr.tx, y: dr.ty + bLift * 0.5 };
        }
        let x = dr.tx;
        let y = dr.ty;
        if (aliveW > 0) {
          // Breathing about bottom-centre of face
          x = layout.faceScreenCx + (x - layout.faceScreenCx) * bScale;
          y = layout.faceScreenBottomY + (y - layout.faceScreenBottomY) * bScale + bLift;

          // Gentle hair sway on dark non-face hair drones
          if (dr.isHair) {
            const downFrac = clamp(
              (dr.py - layout.headTopY) / Math.max(1, layout.AH - layout.headTopY),
              0,
              1
            );
            const ovalDist = Math.hypot(
              (dr.px - layout.oval.cx) / layout.oval.rx,
              (dr.py - layout.oval.cy) / layout.oval.ry
            );
            const w = downFrac * smootherstep(clamp((ovalDist - 1.0) / 0.45, 0, 1)) * aliveW;
            if (w > 0.001) {
              const side = (dr.px - layout.oval.cx) / (layout.AW * 0.5);
              x +=
                w * (3.4 * Math.sin(1.1 * t - y * 0.011) + Math.sin(2.3 * t + y * 0.03)) +
                w * side * 1.1 * Math.sin(0.55 * t - y * 0.0055);
              y += w * 0.6 * Math.sin(1.1 * t - y * 0.011 + 1.3);
            }
          }
        }
        return { x, y };
      }

      for (let i = 0; i < drones.length; i++) {
        const dr = drones[i];

        // Globe screen position and depth brightness
        const rx = dr.gx * cosR + dr.gz * sinR;
        const rz = -dr.gx * sinR + dr.gz * cosR;
        const persp = 1 / (1.6 - rz * 0.5);
        const gx = layout.globeCx + rx * layout.globeR * 1.25 * persp;
        const gy = layout.globeCy + dr.gy * layout.globeR * 1.25 * persp;
        const gb = 0.35 + 0.65 * ((rz + 1) * 0.5);

        let x, y, alpha;
        if (t < 1.2) {
          x = dr.lx;
          y = dr.ly;
          alpha = 0.5 * smootherstep(clamp((t - dr.d * 2.5) / 0.5, 0, 1));
        } else if (t < 4.0) {
          const q = smootherstep(clamp(((t - 1.2) / 2.8 - dr.d) / (1 - dr.d), 0, 1));
          x = lerp(dr.lx, gx, q);
          y = lerp(dr.ly, gy, q);
          alpha = lerp(0.5, gb, q);
        } else if (t < 4.8) {
          x = gx;
          y = gy;
          alpha = gb;
        } else if (t < 8.3) {
          const q = smootherstep(clamp(((t - 4.8) / 3.5 - dr.d) / (1 - dr.d), 0, 1));
          const pPos = computePortraitPos(dr);
          x = lerp(gx, pPos.x, q);
          y = lerp(gy, pPos.y, q);
          alpha = lerp(gb, dr.fade, q);
        } else if (t < 19.3) {
          const pPos = computePortraitPos(dr);
          x = pPos.x;
          y = pPos.y;
          alpha = dr.fade;
        } else if (t < 22.8) {
          const q = smootherstep(clamp(((t - 19.3) / 3.5 - dr.d) / (1 - dr.d), 0, 1));
          const pPos = computePortraitPos(dr);
          x = lerp(pPos.x, gx, q);
          y = lerp(pPos.y, gy, q);
          alpha = lerp(dr.fade, gb, q);
        } else {
          const q = smootherstep(clamp(((t - 22.8) / 3.4 - dr.d) / (1 - dr.d), 0, 1));
          x = lerp(gx, dr.lx, q);
          y = lerp(gy, dr.ly, q);
          alpha = lerp(gb, 0.5, q) * fadeOut;
        }

        let r = dr.color[0];
        let g = dr.color[1];
        let b = dr.color[2];
        if (dr.isEye && blink > 0) {
          r = Math.round(lerp(r, skinColor[0], blink));
          g = Math.round(lerp(g, skinColor[1], blink));
          b = Math.round(lerp(b, skinColor[2], blink));
        }

        drawDroneDot(targetCtx, x, y, dr.R, r, g, b, alpha);
      }

      // Hidden eyelid drones that only light up during blinks
      if (blink > 0.01) {
        for (let i = 0; i < hiddenEyelids.length; i++) {
          const el = hiddenEyelids[i];
          const px = layout.faceScreenCx + (el.tx - layout.faceScreenCx) * bScale;
          const py = layout.faceScreenBottomY + (el.ty - layout.faceScreenBottomY) * bScale + bLift;
          drawDroneDot(
            targetCtx,
            px,
            py,
            el.R,
            skinColor[0],
            skinColor[1],
            skinColor[2],
            el.fade * blink
          );
        }
      }

      targetCtx.restore();
    }

    // 4) Skyline drawn on top of everything each frame
    targetCtx.drawImage(skylineCanvas, 0, 0, W, H);
  }

  // =========================================================================
  // 10. PHOTO LOADING, RESIZE, SAVE, AND UI EVENTS
  // =========================================================================
  function resizeCanvas() {
    W = window.innerWidth;
    H = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(W * dpr));
    canvas.height = Math.max(1, Math.round(H * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildSkyline();
    if (analyzedPhoto) {
      showData = buildShow(analyzedPhoto, currentName);
    }
  }

  function showControlBar() {
    if (!showData) return;
    controlBar.classList.remove('faded');
    clearTimeout(hideBarTimer);
    hideBarTimer = setTimeout(() => {
      controlBar.classList.add('faded');
    }, 2800);
  }

  function loadImageFromSrc(src) {
    if (!src) {
      showWelcomeScreen();
      return;
    }
    const img = new Image();
    if (!src.startsWith('data:')) {
      img.crossOrigin = 'anonymous';
    }
    img.onload = () => {
      currentImage = img;
      analyzedPhoto = processPhoto(img);
      showData = buildShow(analyzedPhoto, currentName);
      welcomeOverlay.classList.add('hidden');
      controlBar.classList.remove('hidden');
      showTime = 0;
      totalElapsed = 0;
      rockets = [];
      sparks = [];
      flashes = [];
      nextFireworkIn = 0.5;
      showControlBar();
    };
    img.onerror = () => {
      showWelcomeScreen();
    };
    img.src = src;
  }

  function showWelcomeScreen() {
    currentImage = null;
    analyzedPhoto = null;
    showData = null;
    welcomeOverlay.classList.remove('hidden');
    controlBar.classList.add('hidden');
    if (!welcomeNameInput.value && currentName && urlName !== null) {
      welcomeNameInput.value = urlName;
    }
  }

  function readPhotoFile(file) {
    if (!file || !file.type.startsWith('image/')) return;
    // If picking from welcome screen, capture the optional name input
    if (!welcomeOverlay.classList.contains('hidden')) {
      currentName = welcomeNameInput.value.trim();
      localStorage.setItem('droneShowName', currentName);
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      loadImageFromSrc(ev.target.result);
    };
    reader.readAsDataURL(file);
  }

  function handleSavePNG() {
    if (!showData) return;
    // Snapshot live fireworks state
    const savedRockets = rockets;
    const savedSparks = sparks;
    const savedFlashes = flashes;

    rockets = [];
    sparks = [];
    flashes = [];

    // Spawn a ring of 6 silent bursts around the portrait and advance ~0.55 s
    const L = showData.layout;
    const cx = W * 0.5;
    const cy = L.top + L.portraitH * 0.5;
    const rx = Math.max(L.portraitW * 0.72, W * 0.25);
    const ry = Math.max(L.portraitH * 0.52, H * 0.25);

    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2 - Math.PI / 6;
      const bx = clamp(cx + Math.cos(ang) * rx, W * 0.08, W * 0.92);
      const by = clamp(cy + Math.sin(ang) * ry, H * 0.08, horizon * 0.82);
      createBurst(bx, by, true);
    }

    // Advance sparks and flashes ~0.55 s so bursts are open
    const stepDt = 1 / 60;
    const gravity = H * 0.09;
    for (let sStep = 0; sStep < 33; sStep++) {
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life += stepDt;
        const damp = Math.exp(-s.drag * stepDt);
        s.vx *= damp;
        s.vy = s.vy * damp + gravity * stepDt;
        s.x += s.vx * stepDt;
        s.y += s.vy * stepDt;
      }
      for (let i = flashes.length - 1; i >= 0; i--) {
        flashes[i].age += stepDt;
      }
    }

    // Render held portrait at t = 14 s with eyes open
    renderFrame(ctx, 14.0, 14.0, true);

    const slug = (currentName || '')
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    const fileName = slug ? `${slug}-drone-show.png` : 'drone-show.png';

    const link = document.createElement('a');
    link.download = fileName;
    link.href = canvas.toDataURL('image/png');
    link.click();

    // Restore live fireworks and immediately render the live frame
    rockets = savedRockets;
    sparks = savedSparks;
    flashes = savedFlashes;
    renderFrame(ctx, showTime, totalElapsed, false);
  }

  function editName() {
    const next = window.prompt('Name to write in drones (leave empty for none):', currentName);
    if (next === null) return;
    currentName = next.trim().slice(0, 24);
    localStorage.setItem('droneShowName', currentName);
    if (analyzedPhoto) {
      showData = buildShow(analyzedPhoto, currentName);
    }
  }

  function replayShow() {
    showTime = 0;
    totalElapsed = 0;
    rockets = [];
    sparks = [];
    flashes = [];
    nextFireworkIn = 0.6;
  }

  // Event listeners
  window.addEventListener('resize', resizeCanvas);

  window.addEventListener('pointermove', showControlBar);
  window.addEventListener('pointerdown', () => {
    unlockAudioIfWanted();
    showControlBar();
  });

  canvas.addEventListener('click', () => {
    if (!showData) return;
    // Clicking the sky jumps straight to the reveal (t = 4.8 s)
    showTime = 4.8;
  });

  btnPhoto.addEventListener('click', (e) => {
    e.stopPropagation();
    photoInput.click();
  });

  welcomeChooseBtn.addEventListener('click', () => {
    photoInput.click();
  });

  photoInput.addEventListener('change', (e) => {
    if (e.target.files && e.target.files[0]) {
      readPhotoFile(e.target.files[0]);
      photoInput.value = '';
    }
  });

  btnName.addEventListener('click', (e) => {
    e.stopPropagation();
    editName();
  });

  btnReplay.addEventListener('click', (e) => {
    e.stopPropagation();
    replayShow();
  });

  btnSave.addEventListener('click', (e) => {
    e.stopPropagation();
    handleSavePNG();
  });

  btnSound.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleSound();
  });

  // Keyboard shortcuts (ignored while typing inside an input)
  window.addEventListener('keydown', (e) => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) {
      return;
    }
    unlockAudioIfWanted();
    showControlBar();
    const key = e.key.toLowerCase();
    if (key === 'u') {
      photoInput.click();
    } else if (key === 'n') {
      editName();
    } else if (key === 'r') {
      replayShow();
    } else if (key === 's') {
      e.preventDefault();
      handleSavePNG();
    } else if (key === 'm') {
      toggleSound();
    }
  });

  // Drag-and-drop image loading anywhere on the page
  let dragCounter = 0;
  window.addEventListener('dragenter', (e) => {
    e.preventDefault();
    dragCounter++;
    dropIndicator.classList.remove('hidden');
  });
  window.addEventListener('dragover', (e) => {
    e.preventDefault();
  });
  window.addEventListener('dragleave', (e) => {
    e.preventDefault();
    dragCounter = Math.max(0, dragCounter - 1);
    if (dragCounter === 0) dropIndicator.classList.add('hidden');
  });
  window.addEventListener('drop', (e) => {
    e.preventDefault();
    dragCounter = 0;
    dropIndicator.classList.add('hidden');
    if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
      readPhotoFile(e.dataTransfer.files[0]);
    }
  });

  // =========================================================================
  // 11. MAIN ANIMATION LOOP
  // =========================================================================
  function tick(now) {
    const rawDt = (now - lastFrameMs) / 1000;
    lastFrameMs = now;
    const dt = clamp(rawDt, 0, 0.05);

    showTime = (showTime + dt) % LOOP_DURATION;
    totalElapsed += dt;

    stepFireworks(dt, showTime);
    renderFrame(ctx, showTime, totalElapsed, false);

    requestAnimationFrame(tick);
  }

  // Boot up
  updateSoundUI();
  resizeCanvas();

  const initialPhotoSrc =
    urlPhoto !== null ? urlPhoto : typeof window.PHOTO_SRC === 'string' ? window.PHOTO_SRC : '';
  if (initialPhotoSrc) {
    loadImageFromSrc(initialPhotoSrc);
  } else {
    showWelcomeScreen();
  }

  requestAnimationFrame(tick);
})();

