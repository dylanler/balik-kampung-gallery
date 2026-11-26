(function () {
  // Scene 036: Trading Tazos & Digimon Virtual Pets (Koleksi Tazo & Digimon)
  // Style: Phosphor-Green CRT ASCII Matrix (BA #019 inspired)

  const W = 1200, H = 1200;
  const GX = 12.2, GY = 14.2;
  const INK = [
    "#0d2e1e", "#12472d", "#16683c", "#1d8f4c",
    "#25bc5d", "#34e66e", "#54ff84", "#a8ffbc"
  ];

  // Pure vector-drawn ASCII glyph paths (zero p5 text()!)
  const GLYPHS = {
    ".": [[[0, 0.78], [0.18, 0.78]]],
    ":": [[[0, -0.28], [0.18, -0.28]], [[0, 0.78], [0.18, 0.78]]],
    "'": [[[0.15, -0.84], [0.0, -0.44]]],
    "-": [[[-0.58, 0.08], [0.58, 0.08]]],
    "_": [[[-0.66, 0.84], [0.66, 0.84]]],
    "/": [[[-0.60, 0.84], [0.60, -0.84]]],
    "\\": [[[-0.60, -0.84], [0.60, 0.84]]],
    "|": [[[0, -0.86], [0, 0.86]]],
    "+": [[[-0.60, 0.0], [0.60, 0.0]], [[0, -0.60], [0, 0.62]]],
    "=": [[[-0.64, -0.28], [0.64, -0.28]], [[-0.64, 0.34], [0.64, 0.34]]],
    ">": [[[-0.48, -0.60], [0.54, 0.04], [-0.48, 0.68]]],
    "<": [[[0.48, -0.60], [-0.54, 0.04], [0.48, 0.68]]],
    "(": [[[0.38, -0.86], [-0.14, -0.56], [-0.38, 0], [-0.14, 0.56], [0.38, 0.86]]],
    ")": [[[-0.38, -0.86], [0.14, -0.56], [0.38, 0], [0.14, 0.56], [-0.38, 0.86]]],
    "0": [[[0, -0.82], [0.50, -0.58], [0.58, 0.14], [0.36, 0.74],
           [-0.12, 0.84], [-0.52, 0.52], [-0.55, -0.22], [-0.36, -0.72], [0, -0.82]]],
    "#": [[[-0.14, -0.86], [-0.44, 0.86]], [[0.48, -0.86], [0.18, 0.86]],
          [[-0.70, -0.28], [0.70, -0.28]], [[-0.70, 0.32], [0.70, 0.32]]],
    "@": [[[0.68, -0.58], [0.26, -0.84], [-0.35, -0.76], [-0.66, -0.25],
           [-0.66, 0.38], [-0.28, 0.80], [0.52, 0.80]],
          [[0.28, -0.24], [-0.12, -0.32], [-0.30, 0.03], [-0.18, 0.35],
           [0.22, 0.30], [0.34, -0.24], [0.28, 0.36], [0.62, 0.30], [0.68, -0.58]]]
  };

  // Chunky 8-bit Digimon sprites inside the two brick LCD screens!
  const SPRITE_LEFT = [
    "..1111.....",
    ".111111....",
    ".1101111...",
    ".1111111...",
    "..1111111..",
    ".111111....",
    "11.11111...",
    "1..11.11...",
    "...11..11.."
  ];

  const SPRITE_RIGHT = [
    "....1111...",
    "...111111..",
    "..1110111..",
    "..1111111..",
    ".1111111...",
    "...111111..",
    "..11111.11.",
    "..11.11..1.",
    ".11..11...."
  ];

  // Cleanly spaced fanned constellation of 5 bold holographic Tazo medallions!
  const TAZOS = [
    { cx: 215, cy: 790, r: 112, motif: "star", rot: -15 },
    { cx: 405, cy: 905, r: 115, motif: "bolt", rot: 14 },
    { cx: 645, cy: 908, r: 115, motif: "rings", rot: -10 },
    { cx: 818, cy: 785, r: 110, motif: "star", rot: 22 },
    // Hero centerpiece elevated Tazo medallion!
    { cx: 515, cy: 748, r: 138, motif: "crest", rot: 5 }
  ];

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);
    brush.add("terminalNib", {
      type: "marker",
      weight: 1.55,
      scatter: 0.05,
      opacity: 252,
      spacing: 0.28,
      pressure: [1, 1],
      markerTip: false,
      noise: 0.10
    });
  }

  function hash(x, y, s = 0) {
    let a = Math.imul(x + 491 + 17 * s, 374761393) ^
            Math.imul(y + 881 + 31 * s, 668265263);
    a = Math.imul(a ^ (a >>> 13), 1274126177);
    return ((a ^ (a >>> 16)) >>> 0) / 4294967296;
  }

  function pick(str, u) {
    return str[Math.floor(u * str.length) % str.length];
  }

  function solid(c, x, y, w, h) {
    brush.noStroke();
    brush.noFill();
    brush.wash(c, 255);
    brush.rect(x, y, w, h, "corner");
    brush.noWash();
  }

  function printGlyph(g, level, x, y, col, row) {
    const paths = GLYPHS[g];
    if (!paths) return;
    const pen = hash(col, row, 7);
    const sx = 4.35 + (pen - 0.5) * 0.40;
    const sy = 5.55 + (pen - 0.5) * 0.35;
    const slant = (hash(col, row, 8) - 0.5) * 0.40;
    const lv = Math.max(0, Math.min(7, level));
    brush.noWash();
    brush.noFill();
    brush.set("terminalNib", INK[lv], 0.92 + lv * 0.08 + pen * 0.10);
    for (const path of paths) {
      const p = path.map(([a, b]) => [x + sx * a + slant * b, y + sy * b]);
      if (p.length === 2) brush.line(p[0][0], p[0][1], p[1][0], p[1][1]);
      else brush.spline(p, 0.15);
    }
  }

  function evalDigimon(x, y, cx, cy, tiltDeg, sprite, isLeft, u, v) {
    const rad = tiltDeg * Math.PI / 180;
    const ca = Math.cos(rad), sa = Math.sin(rad);
    const dx = x - cx, dy = y - cy;
    const lx = dx * ca + dy * sa;
    const ly = -dx * sa + dy * ca;

    const hw = 172, hh = 124;

    // Metal battle prongs locked between the two devices!
    const prongSide = isLeft ? 1 : -1;
    if (lx * prongSide >= hw - 2 && lx * prongSide <= hw + 30 && Math.abs(ly) < 44) {
      if (Math.abs(ly + 18) < 12 || Math.abs(ly - 18) < 12) {
        return [pick("=+#", v), 6 + (u > 0.45 ? 1 : 0)];
      }
      return null;
    }

    // Chrome ball-chain keychain loop dangling off outer corner!
    const ringX = -prongSide * (hw + 52);
    const ringY = 48;
    const dChain = Math.hypot((lx - ringX) / 68, (ly - ringY) / 96);
    if (Math.abs(dChain - 1.0) < 0.14 && lx * prongSide < -hw + 22) {
      const bead = Math.sin(Math.atan2(ly - ringY, lx - ringX) * 14);
      return [bead > 0 ? "0" : ":", bead > 0 ? 6 : 4];
    }

    if (Math.abs(lx) > hw || Math.abs(ly) > hh) return undefined;

    // Outer translucent brick-case caged frame with bold molded Digimon brick notches!
    const onOuterX = Math.abs(lx) > hw - 20;
    const onOuterY = Math.abs(ly) > hh - 20;
    if (onOuterX || onOuterY) {
      if (onOuterX && onOuterY) return ["@", 7];
      const notch = (onOuterY && Math.abs(((lx + 200) % 38) - 19) < 8) ||
                    (onOuterX && Math.abs(((ly + 200) % 36) - 18) < 8);
      if (notch) return ["#", 7];
      return [onOuterY ? "=" : "|", 5 + (v > 0.5 ? 1 : 0)];
    }

    // Recessed square LCD screen window
    const sx0 = -128, sx1 = 58, sy0 = -86, sy1 = 86;
    if (lx >= sx0 && lx <= sx1 && ly >= sy0 && ly <= sy1) {
      if (lx < sx0 + 12 || lx > sx1 - 12 || ly < sy0 + 12 || ly > sy1 - 12) {
        return [ly < sy0 + 12 || ly > sy1 - 12 ? "=" : "|", 6];
      }
      // Top & bottom V-Pet status icons strip
      if (ly < sy0 + 28 || ly > sy1 - 28) {
        const slot = Math.floor((lx - sx0 - 14) / 38);
        if (Math.abs(((lx - sx0 - 14) % 38) - 16) < 9) {
          return [slot % 2 === 0 ? "+" : "0", 5];
        }
        return [".", 1];
      }
      // Blazing 8-bit Digimon monster sprite!
      const gx = Math.floor(((lx - (sx0 + 18)) / (sx1 - sx0 - 36)) * 11);
      const gy = Math.floor(((ly - (sy0 + 28)) / (sy1 - sy0 - 56)) * 9);
      if (gy >= 0 && gy < sprite.length && gx >= 0 && gx < sprite[0].length) {
        const ch = sprite[gy][gx];
        if (ch === "1") return [v < 0.6 ? "@" : "#", 7];
        if (ch === "0") return ["0", 2];
      }
      return u < 0.65 ? [".", 2] : null;
    }

    // 3 Iconic Vertical Circular Control Buttons (A, B, C)
    for (let b = 0; b < 3; b++) {
      const bx = 108, by = -54 + b * 54;
      const db = Math.hypot(lx - bx, ly - by);
      if (db < 19) return [db < 10 ? "@" : "0", db < 10 ? 7 : 6];
    }

    // Translucent plastic body texture
    const circuit = ((Math.floor(lx / 18) + Math.floor(ly / 18)) % 3 === 0);
    return [circuit ? pick(":+", v) : pick(".'-", v), circuit ? 3 : 2];
  }

  function evalTazo(x, y, tazo, u, v) {
    const dx = x - tazo.cx, dy = y - tazo.cy;
    const dist = Math.hypot(dx, dy);
    if (dist > tazo.r) return undefined;

    const ang = Math.atan2(dy, dx) * 180 / Math.PI + tazo.rot;
    const rn = dist / tazo.r;

    // Bright notched circular Tazo medallion border!
    const notchWave = Math.abs(((ang + 360) % 45) - 22.5);
    if (rn > 0.86) {
      if (notchWave < 4.5) return ["=", 2];
      const rimChar = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? ")" : "(") : "=";
      return [rimChar, 7];
    }
    if (rn > 0.74 && rn < 0.83) return [v < 0.55 ? "0" : "#", 6];

    // Clear graphic center emblems inside each Tazo!
    if (tazo.motif === "crest") {
      const star = Math.abs(Math.sin(ang * 4 * Math.PI / 180));
      if (rn < 0.25) return ["@", 7];
      if (rn < 0.56 && star > 0.42) return [v < 0.55 ? "@" : "#", 7];
    } else if (tazo.motif === "bolt") {
      const diag = Math.abs(dx * 0.7 + dy * 0.7 + Math.sin(dy * 0.08) * 18);
      if (diag < 20 && rn < 0.68) return [v < 0.5 ? "#" : "@", 7];
    } else if (tazo.motif === "star") {
      const petals = Math.cos(ang * 5 * Math.PI / 180);
      if (rn < 0.40 + 0.24 * petals) return [v < 0.6 ? "@" : "0", 7];
    } else {
      if (Math.abs(rn - 0.48) < 0.09 || rn < 0.22) return ["@", 7];
    }

    // Prismatic holographic radial gleam bands
    const sheen = Math.sin((dx * 0.045 - dy * 0.032) + tazo.rot * 0.1);
    if (sheen > 0.42) return [pick("/+:", v), 4 + (sheen > 0.76 ? 1 : 0)];
    return u < 0.72 ? [pick(".:'", v), 2 + (sheen > 0 ? 1 : 0)] : null;
  }

  function evalTazoTube(x, y, u, v) {
    const cx = 1022, cy = 895;
    const dx = x - cx, dy = y - cy;
    const hw = 66, hh = 156;
    if (Math.abs(dx) > hw || Math.abs(dy) > hh) return undefined;
    if (Math.abs(dx) > hw - 10) return ["|", 6];
    if (Math.abs(dy) > hh - 12) return ["=", 6];
    const discRow = Math.floor((dy + hh) / 17);
    if (discRow % 2 === 0) return [v < 0.5 ? "=" : "#", 5 + (Math.abs(dx) < 30 ? 2 : 0)];
    return [pick("-:", v), 3];
  }

  function evalChipFoil(x, y, u, v) {
    if (x > 265 || y > 265 || x + y > 350) return undefined;
    const fold = Math.sin(x * 0.09 - y * 0.07) + Math.cos(x * 0.04 + y * 0.11);
    if (Math.abs(x + y - 342) < 15) return ["/", 6];
    if (fold > 0.6) return [pick("/\\#", v), 4];
    if (fold > -0.2) return [pick(":+.", v), 3];
    return u < 0.45 ? [".", 1] : null;
  }

  function evalTerminalFrame(col, row, maxCol, maxRow) {
    const onL = col === 0, onR = col === maxCol;
    const onT = row === 0, onB = row === maxRow;
    if ((onL || onR) && (onT || onB)) return ["+", 6];
    if (onT || onB) return [col % 8 === 0 ? "+" : "-", 4];
    if (onL || onR) return [row % 8 === 0 ? "+" : "|", 4];
    if (row === 2 && col > 1 && col < maxCol) return ["=", 3];
    if (row === 1 && col >= 2 && col <= 24) {
      if (col === 2) return [">", 7];
      if (col >= 4 && col <= 22 && col % 2 === 0) return [col % 4 === 0 ? "#" : "0", 6];
    }
    return undefined;
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(3619);
    noiseSeed(3619);
    background("#030905");
    brush.noField();

    solid("#030905", 0, 0, W, H);
    // Seamless multi-step radial CRT phosphor vignette glow (zero hard-edged circle seams!)
    brush.noStroke();
    for (let r = 640; r >= 200; r -= 75) {
      brush.wash("#082414", 16);
      brush.circle(600, 585, r, 0);
    }
    brush.noWash();

    // Horizontal CRT phosphor scanlines
    brush.wash("#040c07", 255);
    for (let y = 3; y < H; y += 6) brush.rect(0, y, W, 1.5, "corner");
    brush.noWash();
    brush.wash("#0a1d12", 255);
    for (let y = 58; y < H; y += 116) brush.rect(0, y, W, 2.5, "corner");
    brush.noWash();

    const xStart = 36, yStart = 42;
    const maxCol = Math.floor((W - 72) / GX);
    const maxRow = Math.floor((H - 86) / GY);

    for (let row = 0; row <= maxRow; row++) {
      const y = yStart + row * GY;
      const scanDim = (row % 11 === 5 || row % 11 === 6);
      for (let col = 0; col <= maxCol; col++) {
        const x = xStart + col * GX;
        const u = hash(col, row, 1);
        const v = hash(col, row, 3);

        let m = evalTerminalFrame(col, row, maxCol, maxRow);

        // Electric duel-link spark right between the locked Digimon battle prongs!
        if (m === undefined) {
          const dSpark = Math.hypot((x - 600) / 42, (y - 348) / 62);
          if (dSpark < 1.0 && Math.abs(Math.sin(Math.atan2(y - 348, x - 600) * 6)) > 0.32) {
            m = [dSpark < 0.45 ? "@" : pick("+#/\\", v), 7];
          }
        }

        if (m === undefined) m = evalDigimon(x, y, 400, 362, -6, SPRITE_LEFT, true, u, v);
        if (m === undefined) m = evalDigimon(x, y, 800, 344, 6, SPRITE_RIGHT, false, u, v);

        if (m === undefined) {
          for (let t = TAZOS.length - 1; t >= 0; t--) {
            const hit = evalTazo(x, y, TAZOS[t], u, v);
            if (hit !== undefined) { m = hit; break; }
          }
        }
        if (m === undefined) m = evalTazoTube(x, y, u, v);
        if (m === undefined) m = evalChipFoil(x, y, u, v);

        // Ambient faint desk-mat phosphor grid dots so the whole terminal breathes!
        if (m === undefined) {
          if ((col % 6 === 0 && row % 5 === 0) || u < 0.055) m = [".", v < 0.72 ? 0 : 1];
        }

        if (m) {
          const lv = scanDim && m[1] < 6 ? Math.max(0, m[1] - 1) : m[1];
          printGlyph(m[0], lv, x, y, col, row);
        }
      }
    }

    // Bright blinking terminal block cursor glowing at lower-left!
    solid("#0e4425", 58, 1084, 24, 28);
    solid(INK[7], 62, 1088, 16, 20);
    solid(INK[5], 62, 1097, 16, 2);

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
