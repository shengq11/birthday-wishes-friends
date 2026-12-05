(() => {
  "use strict";

  /* =========================================================================
   * 1. ORIGINAL 19 PASTEL WISH CARDS (1:1 FROM DOUYIN @萧安 VIDEO)
   *    Positions (px/py) are normalized viewport coordinates [0..1] around perimeter
   * ========================================================================= */
  const DEFAULT_CARDS = [
    // Top-left & Left column (top -> bottom, cleanly spaced on outer perimeter)
    { text: "挚友：愿清风伴行，尘事轻浅，\n寻常朝暮，皆有温柔可栖。", color: "#f6b8c1", font: "font-kai", px: 0.175, py: 0.052, rot: -1.6 },
    { text: "老友：愿行至何处，都有清风相候，\n繁花相迎，不负奔赴。", color: "#b6ebd4", font: "font-round", px: 0.142, py: 0.195, rot: 3.0 },
    { text: "知己：愿良辰不迫，琐事不缠，\n日子清宁，久无烦忧。", color: "#a5cdf0", font: "font-round", px: 0.125, py: 0.325, rot: -3.5 },
    { text: "好友：愿不必强求圆满，\n自有细碎美好，岁岁相伴身旁。", color: "#cbbaf2", font: "font-song", px: 0.118, py: 0.422, rot: -1.1 },
    { text: "同路人：愿走遍江河万里，\n衣裁星辰，心中热爱永不褪色。", color: "#f4b9c8", font: "font-kai", px: 0.138, py: 0.525, rot: 1.1 },
    { text: "老朋友：愿相逢有幸，别离安然，\n往后岁月，多是顺意。", color: "#ebc2eb", font: "font-round", px: 0.118, py: 0.630, rot: 2.0 },
    { text: "小熊朋友：愿春风解意，消解万\n般愁绪，日日得见欢喜。", color: "#a8e1e4", font: "font-round", px: 0.128, py: 0.722, rot: 1.4 },
    { text: "同行者：愿眼底常存清光，\n前路少遇荆棘，归途总有暖意。", color: "#d4f09d", font: "font-kai", px: 0.215, py: 0.892, rot: -2.2 },

    // Top-center & Top-right
    { text: "远方的朋友：山途漫漫，祝君心有闲云，\n不困纷扰，自在从容。", color: "#f5c58e", font: "font-song", px: 0.395, py: 0.074, rot: -4.0 },
    { text: "好朋友：愿岁岁风禾尽起，\n所想有期，所遇皆为良善。", color: "#f7e08b", font: "font-round", px: 0.585, py: 0.042, rot: 0.8 },
    { text: "星辰信使：且借天边月色，遥祝君安，\n万事缓缓，无悔无憾。", color: "#f6e59c", font: "font-kai", px: 0.745, py: 0.048, rot: -2.9 },

    // Right column (top -> bottom, cleanly spaced on outer perimeter)
    { text: "故友：世事浮沉，盼君守住心\n中一方静土，喜乐自洽。", color: "#b6e6ea", font: "font-song", px: 0.858, py: 0.168, rot: -1.5 },
    { text: "旧友：长路浩浩，远寄安康；\n足音笃远，岁岁常安。", color: "#b8c7ef", font: "font-kai", px: 0.892, py: 0.285, rot: -2.5 },
    { text: "温暖的人：朝来观霞，暮来听风，\n愿你余生多得这般清闲。", color: "#dfb5ef", font: "font-round", px: 0.882, py: 0.395, rot: -4.1 },
    { text: "身边人：人间烟火错落，\n愿你拾取温暖，淡忘愁苦。", color: "#f4becb", font: "font-song", px: 0.882, py: 0.535, rot: 1.7 },
    { text: "损友：船到桥头有岸，\n梦似长风有归，愿你常有安途。", color: "#a9e8c8", font: "font-round", px: 0.888, py: 0.635, rot: -2.6 },
    { text: "惦记你的人：岁月漫行，愿你持一份澄澈，\n所行之处，尽是春光。", color: "#cde2f5", font: "font-song", px: 0.862, py: 0.735, rot: 2.2 },
    { text: "陪你庆生的人：浮生匆忙，惟愿你三餐温软，\n四时安宁，心事从容。", color: "#aae8b0", font: "font-round", px: 0.715, py: 0.878, rot: -3.1 }
  ];

  /* =========================================================================
   * 2. STATE & CONFIGURATION
   * ========================================================================= */
  const appEl = document.getElementById("app");
  const skyCanvas = document.getElementById("sky-canvas");
  const sceneCanvas = document.getElementById("scene-canvas");
  const skyCtx = skyCanvas.getContext("2d");
  const ctx = sceneCanvas.getContext("2d");

  const giftStage = document.getElementById("gift-stage");
  const giftPromptEl = document.getElementById("gift-prompt");
  const giftBoxBtn = document.getElementById("gift-box-btn");
  const cardsStage = document.getElementById("cards-stage");
  const finalFooter = document.getElementById("final-footer");
  const replayBtn = document.getElementById("replay-btn");
  const quoteTagline = document.getElementById("quote-tagline");

  const cardModal = document.getElementById("card-modal");
  const cardModalBackdrop = document.getElementById("card-modal-backdrop");
  const cardModalBox = document.getElementById("card-modal-box");
  const cardModalText = document.getElementById("card-modal-text");

  const musicBtn = document.getElementById("music-btn");
  const editBtn = document.getElementById("edit-btn");
  const customDrawer = document.getElementById("custom-drawer");
  const drawerClose = document.getElementById("drawer-close");
  const inpPrompt = document.getElementById("inp-prompt");
  const inpQuote = document.getElementById("inp-quote");
  const inpSenders = document.getElementById("inp-senders");
  const inpBgm = document.getElementById("inp-bgm");
  const inpWishes = document.getElementById("inp-wishes");
  const btnSaveReplay = document.getElementById("btn-save-replay");
  const btnCopyLink = document.getElementById("btn-copy-link");

  const config = {
    prompt: "祝今天的寿星 · 有一份生日礼包待签收",
    quote: "生日不该只有蛋糕，还有愿望与朋友",
    senders: [],
    wishes: DEFAULT_CARDS.map((c) => c.text)
  };

  let W = window.innerWidth;
  let H = window.innerHeight;
  let DPR = Math.min(window.devicePixelRatio || 1, 2);

  // Stages: "gift" | "swirl" | "stacking" | "scattering" | "gathering" | "celebrating"
  let stage = "gift";
  let stageTime = 0;
  let runToken = 0;
  const timers = new Set();

  function schedule(fn, ms) {
    const id = setTimeout(() => {
      timers.delete(id);
      fn();
    }, ms);
    timers.add(id);
    return id;
  }

  function clearAllTimers() {
    for (const id of timers) clearTimeout(id);
    timers.clear();
  }

  /* =========================================================================
   * 3. URL & LOCALCUSTOMIZATION LOADER
   * ========================================================================= */
  function loadFromUrl() {
    try {
      const sp = new URLSearchParams(window.location.search);
      if (sp.get("p")) config.prompt = sp.get("p");
      if (sp.get("q")) config.quote = sp.get("q");
      if (sp.get("s")) {
        config.senders = sp
          .get("s")
          .split(/[,，]/)
          .map((x) => x.trim())
          .filter(Boolean);
      }
      if (sp.get("w")) {
        const lines = sp
          .get("w")
          .split("|")
          .map((x) => x.trim())
          .filter(Boolean);
        if (lines.length) config.wishes = lines;
      }
    } catch (_) {}
    syncConfigToUI();
  }

  function syncConfigToUI() {
    giftPromptEl.textContent = config.prompt;
    quoteTagline.textContent = config.quote;
    inpPrompt.value = config.prompt;
    inpQuote.value = config.quote;
    inpSenders.value = config.senders.join(", ");
    inpWishes.value = config.wishes.map((w) => w.replace(/\n/g, "")).join("\n");
  }

  function getResolvedCards() {
    return DEFAULT_CARDS.map((base, idx) => {
      let raw = config.wishes[idx % config.wishes.length] || base.text;
      if (config.senders.length > 0) {
        const sender = config.senders[idx % config.senders.length];
        raw = raw.replace(/^[^：:\n]{1,10}[:：]/, `${sender}：`);
      }
      // Wrap nicely into 2 lines if user entered single long line
      if (!raw.includes("\n") && raw.length > 16) {
        const commaIdx = raw.indexOf("，", 7);
        const semiIdx = raw.indexOf("；", 7);
        const cut = commaIdx > 0 && commaIdx < 20 ? commaIdx + 1 : semiIdx > 0 && semiIdx < 20 ? semiIdx + 1 : Math.ceil(raw.length * 0.52);
        raw = raw.slice(0, cut) + "\n" + raw.slice(cut);
      }
      return {
        ...base,
        text: raw
      };
    });
  }

  /* =========================================================================
   * 4. GENTLE MUSIC-BOX WEB AUDIO SYNTHESIZER + SOUND FX
   * ========================================================================= */
  const sound = (() => {
    let actx = null;
    let enabled = true;
    let bgmTimer = null;
    let customAudio = null;
    let noteIdx = 0;

    // Warm music-box "Happy Birthday" in F major (frequencies in Hz, beats)
    const MELODY = [
      [261.63, 0.75], [261.63, 0.45], [293.66, 1.1], [261.63, 1.1], [349.23, 1.1], [329.63, 2.0],
      [261.63, 0.75], [261.63, 0.45], [293.66, 1.1], [261.63, 1.1], [392.00, 1.1], [349.23, 2.0],
      [261.63, 0.75], [261.63, 0.45], [523.25, 1.1], [440.00, 1.1], [349.23, 1.1], [329.63, 1.1], [293.66, 1.9],
      [466.16, 0.75], [466.16, 0.45], [440.00, 1.1], [349.23, 1.1], [392.00, 1.1], [349.23, 2.4]
    ];
    const CHORDS = [
      [174.61, 220.00], [174.61, 220.00], [196.00, 233.08], [130.81, 196.00],
      [174.61, 220.00], [196.00, 246.94], [146.83, 220.00], [174.61, 220.00]
    ];

    function ensure() {
      if (!actx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) actx = new AC();
      }
      if (actx && actx.state === "suspended") actx.resume();
      return actx;
    }

    function playBell(freq, duration = 1.4, vol = 0.085, delay = 0) {
      if (!enabled) return;
      const ac = ensure();
      if (!ac) return;
      const t0 = ac.currentTime + delay;

      const osc1 = ac.createOscillator();
      const osc2 = ac.createOscillator();
      const gain = ac.createGain();

      osc1.type = "sine";
      osc1.frequency.setValueAtTime(freq, t0);
      osc2.type = "triangle";
      osc2.frequency.setValueAtTime(freq * 2, t0);

      const g2 = ac.createGain();
      g2.gain.setValueAtTime(0.18, t0);

      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);

      osc1.connect(gain);
      osc2.connect(g2);
      g2.connect(gain);
      gain.connect(ac.destination);

      osc1.start(t0);
      osc2.start(t0);
      osc1.stop(t0 + duration + 0.04);
      osc2.stop(t0 + duration + 0.04);
    }

    function stepMelody() {
      if (!enabled || customAudio) return;
      const [freq, beats] = MELODY[noteIdx % MELODY.length];
      playBell(freq, 1.55, 0.075, 0);
      playBell(freq * 2, 0.85, 0.018, 0.01);
      if (noteIdx % 3 === 0) {
        const pair = CHORDS[Math.floor(noteIdx / 3) % CHORDS.length];
        playBell(pair[0], 2.1, 0.032, 0);
        playBell(pair[1], 2.1, 0.026, 0.06);
      }
      noteIdx++;
      bgmTimer = setTimeout(stepMelody, beats * 520);
    }

    function startBgm() {
      ensure();
      if (!enabled) return;
      if (customAudio) {
        customAudio.currentTime = 0;
        customAudio.play().catch(() => {});
        return;
      }
      if (!bgmTimer) {
        noteIdx = 0;
        stepMelody();
      }
    }

    function unboxSparkle() {
      if (!enabled) return;
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      notes.forEach((n, i) => playBell(n, 0.9, 0.055, i * 0.065));
    }

    function cardPop(idx) {
      if (!enabled) return;
      const pentatonic = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
      playBell(pentatonic[idx % pentatonic.length], 0.42, 0.025, 0);
    }

    function fireworkSoft() {
      if (!enabled) return;
      const ac = ensure();
      if (!ac) return;
      const len = Math.floor(ac.sampleRate * 0.28);
      const buf = ac.createBuffer(1, len, ac.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.4);
      }
      const src = ac.createBufferSource();
      src.buffer = buf;
      const filter = ac.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 900 + Math.random() * 500;
      filter.Q.value = 0.9;
      const gain = ac.createGain();
      gain.gain.value = 0.028;
      src.connect(filter);
      filter.connect(gain);
      gain.connect(ac.destination);
      src.start();
    }

    function toggle() {
      enabled = !enabled;
      musicBtn.classList.toggle("active", enabled);
      musicBtn.textContent = enabled ? "♪ 音乐" : "♪ 静音";
      if (!enabled) {
        if (bgmTimer) {
          clearTimeout(bgmTimer);
          bgmTimer = null;
        }
        if (customAudio) customAudio.pause();
      } else {
        if (stage !== "gift") startBgm();
      }
    }

    function setCustomFile(file) {
      if (!file) return;
      if (customAudio) {
        customAudio.pause();
        URL.revokeObjectURL(customAudio.src);
      }
      if (bgmTimer) {
        clearTimeout(bgmTimer);
        bgmTimer = null;
      }
      customAudio = new Audio(URL.createObjectURL(file));
      customAudio.loop = true;
      customAudio.volume = 0.68;
      if (enabled && stage !== "gift") customAudio.play().catch(() => {});
    }

    return { startBgm, unboxSparkle, cardPop, fireworkSoft, toggle, setCustomFile };
  })();

  /* =========================================================================
   * 5. STARRY MILKY WAY BACKGROUND (DIAGONAL BOTTOM-LEFT -> TOP-RIGHT)
   * ========================================================================= */
  let bgStars = [];
  let milkyDust = [];

  function initSky() {
    bgStars = [];
    milkyDust = [];

    // Ambient twinkling field stars
    const fieldCount = Math.min(520, Math.floor((W * H) / 2900));
    for (let i = 0; i < fieldCount; i++) {
      bgStars.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() < 0.86 ? 0.5 + Math.random() * 0.9 : 1.3 + Math.random() * 1.1,
        alpha: 0.25 + Math.random() * 0.72,
        twinkleSpd: 0.6 + Math.random() * 2.2,
        phase: Math.random() * Math.PI * 2,
        hue: Math.random() < 0.7 ? "214, 232, 255" : "255, 246, 232"
      });
    }

    // Diagonal Milky Way River: from (0.04*W, 0.96*H) -> (0.98*W, 0.08*H) with gentle S-curve
    const dustCount = Math.min(4200, Math.floor((W * H) / 340) + 2000);
    for (let i = 0; i < dustCount; i++) {
      const t = Math.random();
      // Concentrated slightly stronger in bottom-left like original Douyin video
      const u = Math.pow(t, 0.85);
      const spineX = W * (-0.04 + 1.08 * u);
      const spineY = H * (0.98 - 0.88 * u) + Math.sin(u * Math.PI * 2.1) * (H * 0.035);

      // Gaussian perpendicular spread (wider at bottom-left, narrower at top-right)
      const bandWidth = (1 - u * 0.42) * Math.min(W, H) * 0.15;
      const g = (Math.random() + Math.random() + Math.random() - 1.5) * 1.32;
      const perpAngle = Math.atan2(-0.88 * H, 1.08 * W) + Math.PI / 2;

      const x = spineX + Math.cos(perpAngle) * g * bandWidth;
      const y = spineY + Math.sin(perpAngle) * g * bandWidth;

      if (x < -20 || x > W + 20 || y < -20 || y > H + 20) continue;

      const coreFactor = Math.max(0, 1 - Math.abs(g) * 0.65);
      const colorRoll = Math.random();
      let rgb = "172, 206, 252";
      if (colorRoll < 0.28) rgb = "128, 174, 242";
      else if (colorRoll > 0.74) rgb = "238, 245, 255";
      else if (colorRoll > 0.64) rgb = "224, 212, 245";

      milkyDust.push({
        x,
        y,
        r: 0.6 + Math.random() * (coreFactor > 0.5 ? 1.55 : 1.05),
        a: (0.22 + Math.random() * 0.62) * (0.52 + coreFactor * 0.78) * (1 - u * 0.22),
        rgb,
        twinkle: Math.random() < 0.16,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  function renderSky(nowSec) {
    skyCtx.clearRect(0, 0, W, H);

    // Subtle diagonal nebula haze along Milky Way
    const grad = skyCtx.createLinearGradient(W * 0.08, H * 0.92, W * 0.92, H * 0.12);
    grad.addColorStop(0, "rgba(38, 72, 134, 0.20)");
    grad.addColorStop(0.45, "rgba(28, 52, 102, 0.11)");
    grad.addColorStop(1, "rgba(22, 40, 82, 0.06)");
    skyCtx.fillStyle = grad;
    skyCtx.fillRect(0, 0, W, H);

    // Milky Way star dust
    for (let i = 0; i < milkyDust.length; i++) {
      const d = milkyDust[i];
      let a = d.a;
      if (d.twinkle) a *= 0.65 + 0.35 * Math.sin(nowSec * 2.1 + d.phase);
      skyCtx.fillStyle = `rgba(${d.rgb}, ${a.toFixed(3)})`;
      skyCtx.fillRect(d.x, d.y, d.r, d.r);
    }

    // Field twinkling stars
    for (let i = 0; i < bgStars.length; i++) {
      const s = bgStars[i];
      const tw = 0.55 + 0.45 * Math.sin(nowSec * s.twinkleSpd + s.phase);
      skyCtx.beginPath();
      skyCtx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      skyCtx.fillStyle = `rgba(${s.hue}, ${(s.alpha * tw).toFixed(3)})`;
      skyCtx.fill();
    }
  }

  /* =========================================================================
   * 6. WEEPING-WILLOW & RING DOTTED FIREWORKS ENGINE (MATCHING VIDEO STYLE)
   * ========================================================================= */
  const fireworks = [];
  const swirlSparks = [];

  const FW_PALETTES = [
    ["255, 222, 130", "255, 186, 92"],   // Warm champagne gold
    ["255, 168, 206", "235, 198, 255"],  // Pastel rose & lilac
    ["132, 238, 224", "158, 206, 255"],  // Cyan & sky blue
    ["206, 158, 255", "255, 196, 142"],  // Violet & amber
    ["165, 242, 188", "255, 232, 156"]   // Mint & pale gold
  ];

  function spawnFirework(customX, customY) {
    const x = customX ?? W * (0.12 + Math.random() * 0.76);
    const y = customY ?? H * (0.14 + Math.random() * 0.34);
    const palette = FW_PALETTES[Math.floor(Math.random() * FW_PALETTES.length)];
    const styleRoll = Math.random();
    const rays = styleRoll < 0.45 ? 56 : 42;
    const speedBase = Math.min(W, H) * (0.09 + Math.random() * 0.065);
    const particles = [];

    for (let i = 0; i < rays; i++) {
      const angle = (i / rays) * Math.PI * 2 + (Math.random() - 0.5) * 0.06;
      const layers = styleRoll < 0.35 ? 1 : 2;
      for (let l = 0; l < layers; l++) {
        const spd = speedBase * (l === 0 ? 0.92 + Math.random() * 0.18 : 0.48 + Math.random() * 0.22);
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * spd,
          vy: Math.sin(angle) * spd * 0.88,
          rgb: palette[l % palette.length],
          age: 0,
          life: 2.1 + Math.random() * 0.9,
          history: []
        });
      }
    }

    // Optional bright ring core like 00:08 & 00:14 in original video
    const hasCoreRing = Math.random() < 0.45;
    fireworks.push({ x, y, age: 0, hasCoreRing, coreRgb: palette[0], particles });
    sound.fireworkSoft();
  }

  function spawnGiftSwirlBurst() {
    swirlSparks.length = 0;
    const cx = W * 0.5;
    const cy = H * 0.52;
    for (let i = 0; i < 950; i++) {
      const ang = Math.random() * Math.PI * 2;
      const rad = Math.pow(Math.random(), 0.6) * Math.min(W, H) * 0.16;
      const px = cx + Math.cos(ang) * rad * 1.25;
      const py = cy + Math.sin(ang) * rad * 0.85;
      const speed = 40 + Math.random() * 210;
      const outAng = ang + 0.65;
      swirlSparks.push({
        x: px,
        y: py,
        vx: Math.cos(outAng) * speed,
        vy: Math.sin(outAng) * speed - 25,
        r: 0.8 + Math.random() * 1.9,
        age: 0,
        life: 1.35 + Math.random() * 0.95,
        rgb: Math.random() < 0.6 ? "178, 216, 255" : "245, 250, 255"
      });
    }
  }

  function updateAndDrawFireworks(dt) {
    // Gift unbox stardust swirl
    for (let i = swirlSparks.length - 1; i >= 0; i--) {
      const s = swirlSparks[i];
      s.age += dt;
      if (s.age >= s.life) {
        swirlSparks.splice(i, 1);
        continue;
      }
      // Gentle S-swirl pull toward Milky Way axis
      const dx = W * 0.52 - s.x;
      const dy = H * 0.46 - s.y;
      s.vx += (-dy * 0.45 + dx * 0.12) * dt;
      s.vy += (dx * 0.45 + dy * 0.12) * dt;
      s.vx *= 0.985;
      s.vy *= 0.985;
      s.x += s.vx * dt;
      s.y += s.vy * dt;

      const alpha = (1 - s.age / s.life) * 0.9;
      ctx.fillStyle = `rgba(${s.rgb}, ${alpha.toFixed(3)})`;
      ctx.fillRect(s.x, s.y, s.r, s.r);
    }

    // Weeping-willow dotted trail fireworks
    for (let f = fireworks.length - 1; f >= 0; f--) {
      const fw = fireworks[f];
      fw.age += dt;
      let alive = 0;

      if (fw.hasCoreRing && fw.age < 1.1) {
        const prog = fw.age / 1.1;
        const r = 6 + prog * 22;
        ctx.save();
        ctx.strokeStyle = `rgba(${fw.coreRgb}, ${(1 - prog) * 0.72})`;
        ctx.lineWidth = 1.6;
        ctx.setLineDash([2, 3]);
        ctx.beginPath();
        ctx.arc(fw.x, fw.y, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      for (let i = 0; i < fw.particles.length; i++) {
        const p = fw.particles[i];
        p.age += dt;
        if (p.age >= p.life) continue;
        alive++;

        p.history.push({ x: p.x, y: p.y });
        if (p.history.length > 14) p.history.shift();

        // Air drag + willow gravity droop
        p.vx *= Math.pow(0.42, dt);
        p.vy *= Math.pow(0.48, dt);
        p.vy += 68 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        const lifeRatio = 1 - p.age / p.life;
        // Dotted bead trail along weeping trajectory (characteristic of the video)
        for (let h = 0; h < p.history.length; h += 2) {
          const pt = p.history[h];
          const trailAlpha = lifeRatio * ((h + 1) / p.history.length) * 0.55;
          ctx.fillStyle = `rgba(${p.rgb}, ${trailAlpha.toFixed(3)})`;
          ctx.fillRect(pt.x, pt.y, 1.4, 1.4);
        }

        ctx.fillStyle = `rgba(${p.rgb}, ${(lifeRatio * 0.95).toFixed(3)})`;
        ctx.fillRect(p.x - 0.9, p.y - 0.9, 2.1, 2.1);
      }

      if (alive === 0) fireworks.splice(f, 1);
    }
  }

  /* =========================================================================
   * 7. 3D POINT-CLOUD SCENE: 8 BEARS + CLOTHED ROUND TABLE + 2-TIER CAKE + CANDLE
   *    Includes floor mirror reflection & smooth orbit camera
   * ========================================================================= */
  let scenePoints = [];
  let candleSparks = [];
  let gatherProgress = 0; // 0 -> scattered nebula, 1 -> converged 3D sculpture
  let rotY = 0;
  let targetRotY = 0;
  let pitchX = 0.44; // ~25 deg top-down viewing angle matching video screenshot
  let targetPitchX = 0.44;
  let isDragging = false;
  let dragLastX = 0;
  let dragLastY = 0;

  function pushPoint(list, x, y, z, r, g, b, size = 1.4, kind = "solid") {
    // Random scatter origin in a wide galaxy ring around center
    const sAng = Math.random() * Math.PI * 2;
    const sRad = 1.4 + Math.random() * 2.8;
    list.push({
      tx: x,
      ty: y,
      tz: z,
      sx: Math.cos(sAng) * sRad,
      sy: (Math.random() - 0.5) * 1.9,
      sz: Math.sin(sAng) * sRad,
      r: Math.max(0, Math.min(255, Math.round(r))),
      g: Math.max(0, Math.min(255, Math.round(g))),
      b: Math.max(0, Math.min(255, Math.round(b))),
      size,
      kind,
      tw: Math.random() * Math.PI * 2,
      delay: Math.random() * 0.28
    });
  }

  function sampleEllipsoidShell(list, cx, cy, cz, rx, ry, rz, count, colorFn, size = 1.65) {
    for (let i = 0; i < count; i++) {
      // Concentrated near outer shell with bright silhouette rim for crisp 3D plush bear reading
      const u = Math.random() * 2 - 1;
      const theta = Math.random() * Math.PI * 2;
      const sq = Math.sqrt(1 - u * u);
      const isOutline = Math.random() < 0.68;
      const shell = isOutline ? 0.95 + Math.random() * 0.07 : 0.78 + Math.random() * 0.22;
      const nx = sq * Math.cos(theta);
      const ny = u;
      const nz = sq * Math.sin(theta);
      const px = cx + nx * rx * shell;
      const py = cy + ny * ry * shell;
      const pz = cz + nz * rz * shell;
      const [r, g, b] = colorFn(nx, ny, nz, isOutline);
      pushPoint(list, px, py, pz, r, g, b, isOutline ? size * 1.08 : size * 0.9);
    }
  }

  function buildBearFriendsAndCake() {
    const pts = [];

    // -------- A. Round Table with Draped Scalloped White Tablecloth --------
    const tableR = 0.84;
    const tableTopY = 0.02;
    const floorY = -0.68;

    // Crisp bright rim around tabletop so circular table reads unmistakably
    for (let i = 0; i < 950; i++) {
      const a = (i / 950) * Math.PI * 2 + (Math.random() - 0.5) * 0.01;
      const r = tableR * (0.97 + Math.random() * 0.04);
      pushPoint(pts, Math.cos(a) * r, tableTopY + (Math.random() - 0.5) * 0.015, Math.sin(a) * r, 232, 238, 248, 1.75);
    }

    // Flat tabletop surface
    for (let i = 0; i < 3200; i++) {
      const r = Math.sqrt(Math.random()) * tableR;
      const a = Math.random() * Math.PI * 2;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      const rim = Math.pow(r / tableR, 2.5) * 65;
      const centerGlow = Math.max(0, 1 - r / 0.45) * 95;
      const shade = 152 + rim + centerGlow + (Math.random() - 0.5) * 24;
      pushPoint(pts, x, tableTopY + (Math.random() - 0.5) * 0.012, z, shade, shade + 4, shade + 10, 1.55);
    }

    // Draped pleated tablecloth skirt with 8 soft folds & bright white scalloped hem
    for (let i = 0; i < 4800; i++) {
      const v = Math.random() < 0.25 ? 0.92 + Math.random() * 0.08 : Math.random(); // Extra density on scalloped hem
      const a = Math.random() * Math.PI * 2;
      const pleat = Math.sin(a * 8) * 0.072 * Math.pow(v, 1.1);
      const flare = v * 0.13 + pleat;
      const hemWave = Math.cos(a * 8) * 0.048;
      const y = tableTopY - v * (0.56 + hemWave);
      const rad = tableR + flare;
      const x = Math.cos(a) * rad;
      const z = Math.sin(a) * rad;

      const foldLight = (Math.sin(a * 8) * 0.5 + 0.5) * 62;
      const hemBright = v > 0.9 ? 78 : 0;
      const val = 156 + foldLight + hemBright + (Math.random() - 0.5) * 20;
      pushPoint(pts, x, y, z, val, val + 4, val + 10, v > 0.9 ? 1.85 : 1.5);
    }

    // Small cute red ribbon bow pinned to front-left tablecloth fold (visible in crop_center!)
    const bowAng = 2.08;
    const bowCx = Math.cos(bowAng) * (tableR + 0.09);
    const bowCz = Math.sin(bowAng) * (tableR + 0.09);
    const bowCy = -0.34;
    for (let i = 0; i < 150; i++) {
      const t = (Math.random() - 0.5) * 2;
      const wing = Math.abs(t) * 0.055;
      pushPoint(
        pts,
        bowCx + t * 0.065,
        bowCy + (Math.random() - 0.5) * (0.02 + wing),
        bowCz + 0.02,
        245,
        78 + Math.random() * 30,
        96 + Math.random() * 30,
        1.6
      );
    }

    // Subtle starry floor dust disk under bears & table
    for (let i = 0; i < 1600; i++) {
      const r = Math.sqrt(Math.random()) * 1.95;
      const a = Math.random() * Math.PI * 2;
      const val = 95 + Math.random() * 95;
      pushPoint(pts, Math.cos(a) * r, floorY, Math.sin(a) * r, val * 0.85, val * 0.95, val * 1.15, 1.1);
    }

    // -------- B. Central 2-Tier Cream Birthday Cake + Lit Red Candle --------
    // Cake plate
    for (let i = 0; i < 450; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 0.24 + Math.random() * 0.05;
      pushPoint(pts, Math.cos(a) * r, tableTopY + 0.012, Math.sin(a) * r, 236, 240, 248, 1.45);
    }

    // Tier 1 (Bottom cream cylinder + piped frosting scallops)
    const t1R = 0.235;
    const t1H = 0.165;
    for (let i = 0; i < 1550; i++) {
      const a = Math.random() * Math.PI * 2;
      const isTop = Math.random() < 0.34;
      const r = isTop ? Math.sqrt(Math.random()) * t1R : t1R * (0.96 + Math.random() * 0.05);
      const y = isTop ? tableTopY + t1H : tableTopY + 0.015 + Math.random() * t1H;
      const creamPiping = Math.abs(y - (tableTopY + t1H)) < 0.022 || Math.abs(y - (tableTopY + 0.025)) < 0.02;
      const shade = creamPiping ? 252 : 228 + Math.random() * 25;
      pushPoint(pts, Math.cos(a) * r, y, Math.sin(a) * r, shade, shade - 2, shade - 6, creamPiping ? 1.65 : 1.4);
    }

    // Tier 2 (Upper cream cylinder)
    const t2R = 0.162;
    const t2Base = tableTopY + t1H;
    const t2H = 0.145;
    for (let i = 0; i < 1200; i++) {
      const a = Math.random() * Math.PI * 2;
      const isTop = Math.random() < 0.42;
      const r = isTop ? Math.sqrt(Math.random()) * t2R : t2R * (0.95 + Math.random() * 0.06);
      const y = isTop ? t2Base + t2H : t2Base + Math.random() * t2H;
      const shade = 238 + Math.random() * 17;
      pushPoint(pts, Math.cos(a) * r, y, Math.sin(a) * r, shade, shade, shade - 4, 1.5);
    }

    // Red Birthday Candle in center
    const candleBase = t2Base + t2H;
    const candleH = 0.145;
    for (let i = 0; i < 260; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.random() * 0.022;
      const y = candleBase + Math.random() * candleH;
      pushPoint(pts, Math.cos(a) * r, y, Math.sin(a) * r, 252, 68 + Math.random() * 35, 82 + Math.random() * 30, 1.75);
    }

    // Golden-Orange Candle Flame (marked kind="flame" for live flicker)
    const flameBase = candleBase + candleH + 0.01;
    for (let i = 0; i < 160; i++) {
      const u = Math.random();
      const rad = (1 - u) * Math.sin(u * Math.PI) * 0.032;
      const a = Math.random() * Math.PI * 2;
      pushPoint(
        pts,
        Math.cos(a) * rad,
        flameBase + u * 0.075,
        Math.sin(a) * rad,
        255,
        185 + u * 65,
        70 + u * 110,
        1.9,
        "flame"
      );
    }

    // -------- C. 8 Personalized Cartoon Bears Sitting Around the Table --------
    const bearProfiles = [
      // 0: Back-left bear (pink ear bow, silver-lilac fur)
      { angle: -2.08, fur: [204, 186, 206], accessory: "earBowPink", drink: false },
      // 1: Back-center bear (mint bowtie, warm pearl-grey fur)
      { angle: -1.48, fur: [206, 200, 194], accessory: "bowtieMint", drink: false },
      // 2: Back-right bear (sky-blue bowtie, warm latte fur)
      { angle: -0.82, fur: [222, 198, 172], accessory: "bowtieBlue", drink: true },
      // 3: Right bear (pink heart sunglasses!)
      { angle: -0.22, fur: [214, 198, 212], accessory: "heartGlasses", drink: false },
      // 4: Front-right bear (rose party cone hat, rosy caramel)
      { angle: 0.56, fur: [238, 184, 172], accessory: "partyHat", drink: true },
      // 5: Front-center bear (cute mint hair clip & pink blush cheeks)
      { angle: 1.52, fur: [224, 188, 214], accessory: "topClipMint", drink: false },
      // 6: Front-left bear (golden honey fur + tiny gold crown)
      { angle: 2.42, fur: [242, 204, 148], accessory: "crownGold", drink: true },
      // 7: Left bear (soft lavender fur + gold bowtie)
      { angle: 2.94, fur: [216, 178, 210], accessory: "bowtieGold", drink: false }
    ];

    const ringRadius = 1.24;

    bearProfiles.forEach((bp) => {
      const bx = Math.cos(bp.angle) * ringRadius;
      const bz = Math.sin(bp.angle) * ringRadius;
      // Face inward toward the cake at (0, *, 0)
      const faceAng = Math.atan2(-bz, -bx);
      const fx = Math.cos(faceAng);
      const fz = Math.sin(faceAng);
      // Right-hand tangent vector for ears/arms/glasses
      const rx = -fz;
      const rz = fx;

      const [fr, fg, fb] = bp.fur;
      const furColor = (nx, ny, nz, isOutline) => {
        // Bright silver-white rim on outer edges + top highlight, matching original glowing bear silhouettes!
        const horizRim = Math.sqrt(nx * nx + nz * nz);
        const rimBoost = isOutline ? 0.92 + horizRim * 0.28 + Math.max(0, ny) * 0.18 : 0.72 + Math.max(0, ny) * 0.28;
        const sparkle = Math.random() < 0.12 ? 32 : 0;
        return [fr * rimBoost + sparkle, fg * rimBoost + sparkle, fb * rimBoost + sparkle];
      };

      // Stool / cushion base
      sampleEllipsoidShell(pts, bx, -0.51, bz, 0.20, 0.14, 0.20, 340, () => [146, 152, 168], 1.38);

      // Plump bear torso
      const bodyY = -0.22;
      sampleEllipsoidShell(pts, bx, bodyY, bz, 0.21, 0.24, 0.20, 1020, furColor, 1.62);

      // Soft cream belly patch facing table
      sampleEllipsoidShell(
        pts,
        bx + fx * 0.13,
        bodyY - 0.01,
        bz + fz * 0.13,
        0.11,
        0.14,
        0.09,
        210,
        () => [244, 238, 234],
        1.55
      );

      // Big round cute bear head
      const headY = 0.19;
      sampleEllipsoidShell(pts, bx, headY, bz, 0.24, 0.22, 0.23, 1380, furColor, 1.68);

      // Left & Right round ears
      const earSpread = 0.192;
      const earY = headY + 0.202;
      [-1, 1].forEach((side) => {
        const ex = bx + rx * earSpread * side;
        const ez = bz + rz * earSpread * side;
        sampleEllipsoidShell(pts, ex, earY, ez, 0.078, 0.078, 0.065, 250, furColor, 1.65);
        // Pinkish inner ear
        sampleEllipsoidShell(
          pts,
          ex + fx * 0.035,
          earY - 0.005,
          ez + fz * 0.035,
          0.042,
          0.042,
          0.03,
          85,
          () => [248, 192, 208],
          1.55
        );
      });

      // White snout muzzle facing inward (and visible from angled camera)
      const snoutX = bx + fx * 0.205;
      const snoutZ = bz + fz * 0.205;
      const snoutY = headY - 0.055;
      sampleEllipsoidShell(pts, snoutX, snoutY, snoutZ, 0.092, 0.072, 0.085, 290, () => [246, 245, 248], 1.5);

      // Tiny dark nose tip
      sampleEllipsoidShell(
        pts,
        bx + fx * 0.275,
        snoutY + 0.018,
        bz + fz * 0.275,
        0.025,
        0.018,
        0.025,
        35,
        () => [52, 45, 58],
        1.45
      );

      // Rosy cheeks
      [-1, 1].forEach((side) => {
        sampleEllipsoidShell(
          pts,
          bx + fx * 0.175 + rx * 0.135 * side,
          headY - 0.045,
          bz + fz * 0.175 + rz * 0.135 * side,
          0.042,
          0.032,
          0.042,
          58,
          () => [248, 152, 176],
          1.45
        );
      });

      // Raised paws / arms cheering toward the birthday cake
      [-1, 1].forEach((side) => {
        const armWave = side === 1 ? 0.06 : 0.01;
        const ax = bx + fx * 0.17 + rx * 0.20 * side;
        const az = bz + fz * 0.17 + rz * 0.20 * side;
        const ay = bodyY + 0.07 + armWave;
        sampleEllipsoidShell(pts, ax, ay, az, 0.068, 0.095, 0.068, 185, furColor, 1.32);
      });

      // Cute custom accessories matching the Douyin video bears!
      if (bp.accessory === "earBowPink") {
        const bx2 = bx + rx * 0.15;
        const bz2 = bz + rz * 0.15;
        sampleEllipsoidShell(pts, bx2, earY + 0.03, bz2, 0.065, 0.038, 0.04, 110, () => [248, 158, 214], 1.55);
      } else if (bp.accessory === "bowtieMint" || bp.accessory === "bowtieBlue" || bp.accessory === "bowtieGold") {
        const col =
          bp.accessory === "bowtieMint"
            ? [112, 224, 192]
            : bp.accessory === "bowtieBlue"
            ? [110, 178, 245]
            : [245, 202, 108];
        for (let i = 0; i < 130; i++) {
          const s = (Math.random() - 0.5) * 2;
          pushPoint(
            pts,
            bx + fx * 0.195 + rx * s * 0.085,
            0.005 + (Math.random() - 0.5) * (0.025 + Math.abs(s) * 0.035),
            bz + fz * 0.195 + rz * s * 0.085,
            col[0],
            col[1],
            col[2],
            1.55
          );
        }
      } else if (bp.accessory === "heartGlasses") {
        // Pink heart/butterfly sunglasses across eyes (just like right-side bear in screenshot!)
        [-1, 1].forEach((side) => {
          const gx = bx + fx * 0.215 + rx * 0.085 * side;
          const gz = bz + fz * 0.215 + rz * 0.085 * side;
          const gy = headY + 0.035;
          for (let i = 0; i < 95; i++) {
            const t = Math.random() * Math.PI * 2;
            const hr = 0.048;
            const hx = Math.sin(t) ** 3 * hr;
            const hy = (0.8 * Math.cos(t) - 0.3 * Math.cos(2 * t) - 0.12 * Math.cos(3 * t)) * hr;
            pushPoint(pts, gx + rx * hx, gy + hy, gz + rz * hx, 252, 122, 178, 1.65);
          }
        });
      } else if (bp.accessory === "partyHat") {
        // Tall festive cone party hat on head
        for (let i = 0; i < 240; i++) {
          const u = Math.random();
          const rad = (1 - u) * 0.095;
          const a = Math.random() * Math.PI * 2;
          pushPoint(
            pts,
            bx + Math.cos(a) * rad,
            headY + 0.20 + u * 0.21,
            bz + Math.sin(a) * rad,
            245,
            138 + u * 65,
            158 + u * 45,
            1.55
          );
        }
      } else if (bp.accessory === "topClipMint") {
        sampleEllipsoidShell(pts, bx, headY + 0.23, bz, 0.045, 0.055, 0.045, 95, () => [124, 236, 206], 1.6);
      } else if (bp.accessory === "crownGold") {
        for (let i = 0; i < 110; i++) {
          const a = Math.random() * Math.PI * 2;
          const spike = Math.abs(Math.sin(a * 2.5)) * 0.045;
          pushPoint(
            pts,
            bx + Math.cos(a) * 0.065,
            headY + 0.215 + Math.random() * (0.03 + spike),
            bz + Math.sin(a) * 0.065,
            255,
            216,
            122,
            1.6
          );
        }
      }

      // Little strawberry/berry cup on table edge in front of some bears
      if (bp.drink) {
        const cupX = Math.cos(bp.angle) * (tableR + 0.05);
        const cupZ = Math.sin(bp.angle) * (tableR + 0.05);
        sampleEllipsoidShell(pts, cupX, tableTopY + 0.02, cupZ, 0.038, 0.042, 0.038, 70, () => [242, 96, 118], 1.5);
      }
    });

    scenePoints = pts;
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  let gatherStartMs = 0;

  function render3DScene(nowSec, dt) {
    if (stage !== "gathering" && stage !== "celebrating") return;

    // Wall-clock convergence over 3.2s (immune to headless/tab throttling)
    if (stage === "gathering") {
      gatherProgress = Math.min(1, (performance.now() - gatherStartMs) / 3200);
      if (gatherProgress >= 1) {
        stage = "celebrating";
        appEl.dataset.stage = "celebrating";
        finalFooter.classList.add("is-visible");
        finalFooter.setAttribute("aria-hidden", "false");
      }
    } else {
      gatherProgress = 1;
    }

    // Gentle idle sway + drag damping
    if (!isDragging && stage === "celebrating") {
      targetRotY += dt * 0.055; // Subtle slow 3D turn so depth stays alive
    }
    rotY += (targetRotY - rotY) * Math.min(1, dt * 7);
    pitchX += (targetPitchX - pitchX) * Math.min(1, dt * 7);

    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const cosP = Math.cos(pitchX);
    const sinP = Math.sin(pitchX);

    const cx = W * 0.5;
    const cy = H * 0.495;
    const scale = Math.min(W * 0.225, H * 0.335);
    const camDist = 4.6;
    const floorY = -0.68;

    // 1. Render floor mirror reflection first (behind main points)
    if (gatherProgress > 0.3) {
      const reflAlphaBase = Math.min(1, (gatherProgress - 0.3) / 0.7) * 0.34;
      for (let i = 0; i < scenePoints.length; i += 2) {
        const p = scenePoints[i];
        const hAboveFloor = p.ty - floorY;
        if (hAboveFloor <= 0.02 || hAboveFloor > 1.05) continue;

        const ryWorld = floorY - hAboveFloor * 0.68;
        const x1 = p.tx * cosY - p.tz * sinY;
        const z1 = p.tx * sinY + p.tz * cosY;
        const y2 = ryWorld * cosP - z1 * sinP;
        const z2 = ryWorld * sinP + z1 * cosP;

        const persp = camDist / (camDist + z2);
        const sx = cx + x1 * scale * persp;
        const sy = cy - y2 * scale * persp;
        const fade = reflAlphaBase * (1 - hAboveFloor / 1.05);
        ctx.fillStyle = `rgba(${p.r}, ${p.g}, ${p.b}, ${fade.toFixed(3)})`;
        ctx.fillRect(sx, sy, 1.5, 1.5);
      }
    }

    // 2. Project & depth-bucket main 3D point cloud
    // Fast bucketed depth draw (back-to-front in 24 buckets avoids expensive 16k array sort per frame)
    const BUCKETS = 24;
    const bucketLists = Array.from({ length: BUCKETS }, () => []);

    for (let i = 0; i < scenePoints.length; i++) {
      const p = scenePoints[i];
      const localProg = Math.max(0, Math.min(1, (gatherProgress - p.delay) / (1 - p.delay)));
      const e = easeOutCubic(localProg);
      if (e <= 0.005) continue;

      // Spiral inward during convergence
      const swirlAngle = (1 - e) * 2.6;
      const sxRot = p.sx * Math.cos(swirlAngle) - p.sz * Math.sin(swirlAngle);
      const szRot = p.sx * Math.sin(swirlAngle) + p.sz * Math.cos(swirlAngle);

      let wx = sxRot + (p.tx - sxRot) * e;
      let wy = p.sy + (p.ty - p.sy) * e;
      let wz = szRot + (p.tz - szRot) * e;

      if (p.kind === "flame") {
        wx += Math.sin(nowSec * 13 + p.tw) * 0.008;
        wy += Math.cos(nowSec * 17 + p.tw) * 0.007;
      }

      const x1 = wx * cosY - wz * sinY;
      const z1 = wx * sinY + wz * cosY;
      const y2 = wy * cosP - z1 * sinP;
      const z2 = wy * sinP + z1 * cosP;

      const persp = camDist / (camDist + z2);
      const screenX = cx + x1 * scale * persp;
      const screenY = cy - y2 * scale * persp;

      const normZ = Math.max(0, Math.min(0.999, (z2 + 2.2) / 4.4));
      // Back has larger z2 -> bucket 0; Front has smaller z2 -> bucket BUCKETS-1
      const bIdx = BUCKETS - 1 - Math.floor(normZ * BUCKETS);
      bucketLists[bIdx].push(screenX, screenY, persp, i, e);
    }

    // Soft warm glow halo behind the birthday cake candle
    if (gatherProgress > 0.5) {
      const cGlowY = 0.48 * cosP;
      const cGlowZ = 0.48 * sinP;
      const cPersp = camDist / (camDist + cGlowZ);
      const gx = cx;
      const gy = cy - cGlowY * scale * cPersp;
      const glowR = scale * 0.34 * (0.94 + 0.06 * Math.sin(nowSec * 9));
      const g = ctx.createRadialGradient(gx, gy, 2, gx, gy, glowR);
      const ga = (gatherProgress - 0.5) * 0.52;
      g.addColorStop(0, `rgba(255, 220, 145, ${ga.toFixed(3)})`);
      g.addColorStop(0.35, `rgba(255, 140, 105, ${(ga * 0.35).toFixed(3)})`);
      g.addColorStop(1, "rgba(255, 120, 90, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(gx, gy, glowR, 0, Math.PI * 2);
      ctx.fill();
    }

    for (let b = 0; b < BUCKETS; b++) {
      const arr = bucketLists[b];
      for (let k = 0; k < arr.length; k += 5) {
        const sx = arr[k];
        const sy = arr[k + 1];
        const persp = arr[k + 2];
        const p = scenePoints[arr[k + 3]];
        const e = arr[k + 4];

        const twinkle = 0.84 + 0.16 * Math.sin(nowSec * 3.4 + p.tw);
        const alpha = Math.min(1, e * 1.25) * twinkle * (0.72 + 0.28 * (b / BUCKETS));
        const sz = p.size * persp;

        ctx.fillStyle = `rgba(${p.r}, ${p.g}, ${p.b}, ${alpha.toFixed(3)})`;
        ctx.fillRect(sx - sz * 0.5, sy - sz * 0.5, sz, sz);
      }
    }

    // Rising tiny candle sparks
    if (gatherProgress > 0.75 && Math.random() < 0.38) {
      candleSparks.push({
        x: (Math.random() - 0.5) * 0.03,
        y: 0.52,
        z: (Math.random() - 0.5) * 0.03,
        vy: 0.16 + Math.random() * 0.14,
        age: 0,
        life: 0.9 + Math.random() * 0.6
      });
    }
    for (let i = candleSparks.length - 1; i >= 0; i--) {
      const sp = candleSparks[i];
      sp.age += dt;
      if (sp.age >= sp.life) {
        candleSparks.splice(i, 1);
        continue;
      }
      sp.y += sp.vy * dt;
      const x1 = sp.x * cosY - sp.z * sinY;
      const z1 = sp.x * sinY + sp.z * cosY;
      const y2 = sp.y * cosP - z1 * sinP;
      const z2 = sp.y * sinP + z1 * cosP;
      const persp = camDist / (camDist + z2);
      const sx = cx + x1 * scale * persp;
      const sy = cy - y2 * scale * persp;
      ctx.fillStyle = `rgba(255, 226, 150, ${(1 - sp.age / sp.life).toFixed(3)})`;
      ctx.fillRect(sx, sy, 2, 2);
    }
  }

  /* =========================================================================
   * 8. WISH CARDS CHOREOGRAPHY (STACK IN CENTER -> SCATTER TO PERIMETER)
   * ========================================================================= */
  let cardEls = [];

  function clearCards() {
    cardsStage.innerHTML = "";
    cardEls = [];
  }

  function computeScatteredOffset(cardData) {
    const isMobile = W <= 768;
    let px = cardData.px;
    let py = cardData.py;
    if (isMobile) {
      // Pull perimeter slightly closer to screen edges on narrow screens so center bears remain clear
      if (px < 0.32) px = Math.max(0.19, px * 0.92);
      if (px > 0.68) px = Math.min(0.81, 1 - (1 - px) * 0.92);
    }
    return {
      tx: (px - 0.5) * W,
      ty: (py - 0.5) * H
    };
  }

  function updateScatteredPositionsOnResize() {
    if (stage !== "scattering" && stage !== "gathering" && stage !== "celebrating") return;
    cardEls.forEach(({ el, data }) => {
      const { tx, ty } = computeScatteredOffset(data);
      el.style.setProperty("--tx", `${tx.toFixed(1)}px`);
      el.style.setProperty("--ty", `${ty.toFixed(1)}px`);
    });
  }

  function startShowSequence() {
    const token = ++runToken;
    clearAllTimers();
    clearCards();

    stage = "swirl";
    stageTime = 0;
    gatherProgress = 0;
    rotY = 0;
    targetRotY = 0;
    pitchX = 0.44;
    targetPitchX = 0.44;
    appEl.dataset.stage = "stacking";

    finalFooter.classList.remove("is-visible");
    finalFooter.setAttribute("aria-hidden", "true");

    // 1. Gift box dissolves into Milky Way swirl
    giftStage.classList.add("is-opening");
    sound.unboxSparkle();
    sound.startBgm();
    spawnGiftSwirlBurst();

    schedule(() => {
      if (token !== runToken) return;
      giftStage.hidden = true;
    }, 700);

    // 2. Launch celebratory fireworks & stack 18 pastel wish cards one-by-one in center
    const cards = getResolvedCards();
    const firstCardDelay = 1250;
    const cardInterval = 680; // ~12.2s stacking sequence matching video pacing

    // Initial fireworks volley
    schedule(() => {
      if (token !== runToken) return;
      stage = "stacking";
      spawnFirework(W * 0.24, H * 0.28);
      spawnFirework(W * 0.72, H * 0.24);
    }, 950);

    cards.forEach((cData, idx) => {
      schedule(() => {
        if (token !== runToken) return;

        const el = document.createElement("div");
        el.className = `wish-card is-stacked ${cData.font}`;
        el.style.setProperty("--card-bg", cData.color);
        el.style.zIndex = String(10 + idx);

        // Organic slight offset in the central pile (matching 00:06 - 00:18 in video)
        const pileX = ((idx % 5) - 2) * 14 + (Math.sin(idx * 2.3) * 16);
        const pileY = ((idx % 4) - 1.5) * 9 + (Math.cos(idx * 1.9) * 10);
        const pileRot = ((idx % 2 === 0 ? 1 : -1) * (1.2 + (idx % 4) * 1.1));

        // Start slightly lower/smaller then settle onto top of stack
        el.style.setProperty("--tx", `${(pileX * 1.8).toFixed(1)}px`);
        el.style.setProperty("--ty", `${(pileY + 34).toFixed(1)}px`);
        el.style.setProperty("--rot", `${(pileRot * 1.6).toFixed(1)}deg`);
        el.style.setProperty("--sc", "0.86");

        const inner = document.createElement("div");
        inner.className = "wish-card-inner";
        inner.innerHTML = cData.text
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/\n/g, "<br>");
        el.appendChild(inner);

        el.addEventListener("click", () => {
          if (stage === "scattering" || stage === "gathering" || stage === "celebrating") {
            openCardLightbox(cData);
          }
        });

        cardsStage.appendChild(el);
        cardEls.push({ el, data: cData });

        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            el.classList.add("is-visible");
            el.style.setProperty("--tx", `${pileX.toFixed(1)}px`);
            el.style.setProperty("--ty", `${pileY.toFixed(1)}px`);
            el.style.setProperty("--rot", `${pileRot.toFixed(1)}deg`);
            el.style.setProperty("--sc", "1");
          });
        });

        sound.cardPop(idx);

        // Periodic fireworks bursting behind the stacking cards
        if (idx % 2 === 1) {
          spawnFirework();
          if (Math.random() < 0.55) {
            schedule(() => {
              if (token === runToken) spawnFirework();
            }, 260);
          }
        }
      }, firstCardDelay + idx * cardInterval);
    });

    // 3. Scatter all cards smoothly to the perimeter frame (matching 00:19 - 00:20)
    const scatterTime = firstCardDelay + cards.length * cardInterval + 650;
    schedule(() => {
      if (token !== runToken) return;
      stage = "scattering";
      appEl.dataset.stage = "scattering";

      spawnFirework(W * 0.36, H * 0.20);
      spawnFirework(W * 0.68, H * 0.22);

      cardEls.forEach(({ el, data }, i) => {
        const { tx, ty } = computeScatteredOffset(data);
        el.classList.remove("is-stacked");
        el.classList.add("is-scattered");
        el.style.transitionDelay = `${i * 18}ms`;
        el.style.setProperty("--tx", `${tx.toFixed(1)}px`);
        el.style.setProperty("--ty", `${ty.toFixed(1)}px`);
        el.style.setProperty("--rot", `${data.rot}deg`);
        el.style.setProperty("--sc", "1");

        schedule(() => {
          el.style.transitionDelay = "0ms";
        }, 1250);
      });
    }, scatterTime);

    // 4. Converge 3D stardust into 8 Bears + Clothed Table + 2-Tier Cake (matching 00:21 - 00:26)
    schedule(() => {
      if (token !== runToken) return;
      stage = "gathering";
      gatherProgress = 0;
      gatherStartMs = performance.now();
      appEl.dataset.stage = "gathering";
    }, scatterTime + 1150);
  }

  function resetToGiftBox() {
    runToken++;
    clearAllTimers();
    clearCards();
    fireworks.length = 0;
    swirlSparks.length = 0;
    candleSparks.length = 0;

    stage = "gift";
    gatherProgress = 0;
    appEl.dataset.stage = "gift";

    finalFooter.classList.remove("is-visible");
    finalFooter.setAttribute("aria-hidden", "true");

    giftStage.hidden = false;
    requestAnimationFrame(() => {
      giftStage.classList.remove("is-opening");
    });
  }

  /* =========================================================================
   * 9. LIGHTBOX, ORBIT DRAG, CUSTOMIZER & MAIN LOOP
   * ========================================================================= */
  function openCardLightbox(cData) {
    cardModalBox.style.setProperty("--modal-bg", cData.color);
    cardModalText.innerHTML = cData.text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/\n/g, "<br>");
    cardModal.hidden = false;
  }

  function closeCardLightbox() {
    cardModal.hidden = true;
  }

  cardModalBackdrop.addEventListener("click", closeCardLightbox);
  cardModalBox.addEventListener("click", closeCardLightbox);

  giftBoxBtn.addEventListener("click", () => {
    if (stage === "gift") startShowSequence();
  });

  replayBtn.addEventListener("click", () => {
    resetToGiftBox();
  });

  // 3D Orbit Drag on Scene Canvas
  sceneCanvas.addEventListener("pointerdown", (e) => {
    if (stage !== "gathering" && stage !== "celebrating") return;
    isDragging = true;
    dragLastX = e.clientX;
    dragLastY = e.clientY;
    sceneCanvas.setPointerCapture(e.pointerId);
  });

  sceneCanvas.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    const dx = e.clientX - dragLastX;
    const dy = e.clientY - dragLastY;
    dragLastX = e.clientX;
    dragLastY = e.clientY;
    targetRotY += dx * 0.0065;
    targetPitchX = Math.max(0.16, Math.min(0.85, targetPitchX + dy * 0.0045));
  });

  const endDrag = () => {
    isDragging = false;
  };
  sceneCanvas.addEventListener("pointerup", endDrag);
  sceneCanvas.addEventListener("pointercancel", endDrag);

  // Toolbar & Customizer Drawer
  musicBtn.addEventListener("click", () => sound.toggle());
  editBtn.addEventListener("click", () => {
    customDrawer.hidden = false;
  });
  drawerClose.addEventListener("click", () => {
    customDrawer.hidden = true;
  });

  inpBgm.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) sound.setCustomFile(file);
  });

  function applyDrawerInputs() {
    config.prompt = inpPrompt.value.trim() || "祝今天的寿星 · 有一份生日礼包待签收";
    config.quote = inpQuote.value.trim() || "生日不该只有蛋糕，还有愿望与朋友";
    config.senders = inpSenders.value
      .split(/[,，]/)
      .map((s) => s.trim())
      .filter(Boolean);
    const lines = inpWishes.value
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length > 0) config.wishes = lines;
    syncConfigToUI();
  }

  btnSaveReplay.addEventListener("click", () => {
    applyDrawerInputs();
    customDrawer.hidden = true;
    resetToGiftBox();
  });

  btnCopyLink.addEventListener("click", async () => {
    applyDrawerInputs();
    const url = new URL(window.location.href.split("?")[0]);
    if (config.prompt !== "祝今天的寿星 · 有一份生日礼包待签收") url.searchParams.set("p", config.prompt);
    if (config.quote !== "生日不该只有蛋糕，还有愿望与朋友") url.searchParams.set("q", config.quote);
    if (config.senders.length) url.searchParams.set("s", config.senders.join(","));
    try {
      await navigator.clipboard.writeText(url.toString());
      btnCopyLink.textContent = "已复制链接 ✓";
      setTimeout(() => {
        btnCopyLink.textContent = "复制分享链接";
      }, 1800);
    } catch (_) {
      btnCopyLink.textContent = "请复制地址栏";
    }
  });

  // Resize handling
  function handleResize() {
    W = window.innerWidth;
    H = window.innerHeight;
    DPR = Math.min(window.devicePixelRatio || 1, 2);

    [skyCanvas, sceneCanvas].forEach((c) => {
      c.width = Math.floor(W * DPR);
      c.height = Math.floor(H * DPR);
    });
    skyCtx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

    initSky();
    updateScatteredPositionsOnResize();
  }

  window.addEventListener("resize", handleResize);

  // Main 60fps animation loop
  let lastTs = performance.now();
  let ambientFwCooldown = 3.5;

  function tick(ts) {
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    const nowSec = ts / 1000;
    stageTime += dt;

    renderSky(nowSec);

    ctx.clearRect(0, 0, W, H);

    // Occasional distant firework on periphery during final celebration (like 00:34 in video)
    if (stage === "celebrating") {
      ambientFwCooldown -= dt;
      if (ambientFwCooldown <= 0) {
        ambientFwCooldown = 3.8 + Math.random() * 3.5;
        const leftSide = Math.random() < 0.5;
        const fx = leftSide ? W * (0.14 + Math.random() * 0.14) : W * (0.72 + Math.random() * 0.14);
        const fy = H * (0.26 + Math.random() * 0.28);
        spawnFirework(fx, fy);
      }
    }

    updateAndDrawFireworks(dt);
    render3DScene(nowSec, dt);

    requestAnimationFrame(tick);
  }

  // Boot
  loadFromUrl();
  handleResize();
  buildBearFriendsAndCake();
  requestAnimationFrame(tick);
})();
