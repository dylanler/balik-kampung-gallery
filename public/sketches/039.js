(function () {
  // Scene 039: Browsing VCDs at Speedy Video (Cari VCD di Kedai Video)
  // Style: Woven Ikat Resist-Dyed Perspective Aisles (BA #030 inspired — ZERO outlines!)

  const CREAM = "#F3E4C3";
  const DYES = {
    saffron: ["#b87a1c", "#d49a2a", "#F0C424", "#e8be56"],
    crimson: ["#8d242a", "#AA4B4D", "#D42A30", "#c45850"],
    indigo:  ["#1d2648", "#252E51", "#2A5BA8", "#4e6a9c"],
    violet:  ["#4a3266", "#78718A", "#8A4EC2", "#9a7ec0"]
  };

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);
  }

  function wetPoly(verts) {
    brush.beginShape(0);
    for (const [x, y] of verts) brush.vertex(x, y);
    brush.endShape(CLOSE);
  }

  // Sideways-wicking feathered ikat dye wash!
  function ikatRect(x, y, w, h, col, alpha, bleed = 0.42, useWatercolor = true) {
    brush.noStroke();
    brush.noHatch();
    if (useWatercolor) {
      brush.noWash();
      brush.fill(col, alpha);
      brush.fillBleed(bleed, "out");
      brush.fillTexture(0.55, 0.35);
      brush.rect(x, y, w, h, "corner");
      brush.noFill();
    } else {
      brush.noFill();
      brush.wash(col, alpha * 0.36);
      brush.rect(x - w * 0.34, y + h * 0.12, w * 1.68, h * 0.76, "corner");
      brush.wash(col, alpha * 0.86);
      brush.rect(x, y, w, h, "corner");
      brush.noWash();
    }
  }

  function ikatPoly(verts, col, alpha, bleed = 0.38, useWatercolor = true) {
    brush.noStroke();
    brush.noHatch();
    if (useWatercolor) {
      brush.noWash();
      brush.fill(col, alpha);
      brush.fillBleed(bleed, "out");
      brush.fillTexture(0.55, 0.35);
      wetPoly(verts);
      brush.noFill();
    } else {
      brush.noFill();
      brush.wash(col, alpha);
      wetPoly(verts);
      brush.noWash();
    }
  }

  // Feathered horizontal ikat warp-striped polygon (true Malaysian ikat loom rhythm!)
  function ikatWeaveQuad(x0L, x0R, y0, x1L, x1R, y1, col, alpha) {
    const strips = Math.max(3, Math.floor((y1 - y0) / 11));
    brush.noStroke();
    brush.noFill();
    for (let s = 0; s < strips; s++) {
      const f = (s + 0.5) / strips;
      const sy = lerp(y0, y1, f);
      const sh = (y1 - y0) / strips * 0.82;
      const xl = lerp(x0L, x1L, f) + random(-7, 7);
      const xr = lerp(x0R, x1R, f) + random(-7, 7);
      brush.wash(col, alpha * 0.35);
      brush.rect(xl - 10, sy - sh * 0.4, (xr - xl) + 20, sh * 0.8, "corner");
      brush.wash(col, alpha * 0.82);
      brush.rect(xl, sy - sh * 0.5, xr - xl, sh, "corner");
    }
    brush.noWash();
  }

  function drawLoomCloth() {
    brush.noStroke();
    brush.noFill();
    brush.wash(CREAM, 255);
    brush.rect(-10, -10, 1220, 1220, "corner");
    brush.noWash();

    for (let i = 0; i < 18; i++) {
      const y = i * 68 + random(-14, 14);
      ikatRect(random(-120, 180), y, random(780, 1380), random(16, 48),
        i % 3 === 0 ? "#e2be84" : "#fff4dc", random(24, 48), 0.6, true);
    }

    brush.noFill();
    brush.set("2H", color(142, 96, 58, 34), 0.25);
    for (let i = 0; i < 180; i++) {
      const x = random(-100, 1140), y = random(0, 1200), len = random(45, 420);
      brush.line(x, y, x + len, y + random(-1.6, 1.6));
    }
    brush.noStroke();
  }

  function drawVcdCorridor() {
    const vx = 600, vy = 540;

    // Overhead recessed fluorescent mall ceiling & glowing Speedy Video category signs!
    const ceilDepths = [0.06, 0.16, 0.30, 0.48, 0.70, 0.94];
    for (let i = 0; i < ceilDepths.length - 1; i++) {
      const t0 = ceilDepths[i], t1 = ceilDepths[i + 1];
      const y0 = lerp(vy - 65, 22, t0), y1 = lerp(vy - 65, 22, t1);
      const hw0 = lerp(95, 580, t0), hw1 = lerp(95, 580, t1);
      ikatPoly([[vx - hw0, y0], [vx + hw0, y0], [vx + hw1, y1], [vx - hw1, y1]],
        i % 2 === 0 ? "#8da6c2" : "#b8cae0", 52, 0.45, true);

      if (i === 1 || i === 3 || i === 4) {
        const sy = (y0 + y1) * 0.52;
        const sw = lerp(165, 620, (t0 + t1) * 0.5);
        const sh = lerp(22, 68, (t0 + t1) * 0.5);
        const shift = (i % 2 === 0 ? 1 : -1) * 8;
        ikatRect(vx - sw * 0.5 + shift, sy - sh * 0.5, sw, sh, DYES.crimson[2], 195, 0.40, true);
        ikatRect(vx - sw * 0.44 - shift * 0.5, sy - sh * 0.28, sw * 0.88, sh * 0.52, DYES.saffron[2], 210, 0.36, true);
        const blocks = 6 + i * 2;
        for (let b = 0; b < blocks; b++) {
          const bx = lerp(vx - sw * 0.36, vx + sw * 0.34, b / blocks);
          ikatRect(bx, sy - sh * 0.14, sw * 0.045, sh * 0.28, CREAM, 220, 0.15, false);
        }
      }
    }

    // Unified Feathered Ikat Checkered Mall Shop Floor receding cleanly all the way forward!
    const floorRows = 12;
    for (let r = 0; r < floorRows; r++) {
      const t0 = Math.pow(r / floorRows, 1.52);
      const t1 = Math.pow((r + 1) / floorRows, 1.52);
      const y0 = lerp(vy + 82, 1200, t0);
      const y1 = lerp(vy + 82, 1200, t1);
      const hw0 = lerp(74, 485, t0);
      const hw1 = lerp(74, 485, t1);
      const cols = 6;
      for (let c = 0; c < cols; c++) {
        if ((r + c) % 2 === 1) continue;
        const x0L = lerp(vx - hw0, vx + hw0, c / cols);
        const x0R = lerp(vx - hw0, vx + hw0, (c + 1) / cols);
        const x1L = lerp(vx - hw1, vx + hw1, c / cols);
        const x1R = lerp(vx - hw1, vx + hw1, (c + 1) / cols);
        const tileCol = (r + c) % 4 === 0 ? DYES.indigo[1] : DYES.violet[1];
        const drift = Math.sin(r * 1.4) * 6;
        ikatWeaveQuad(x0L + drift, x0R + drift, y0, x1L + drift, x1R + drift, y1, tileCol, 120 + t0 * 50);
      }
    }

    // Soulful Malaysian teenager browsing thoughtfully down the center aisle (reaching hand to a VCD!)
    // Head
    brush.noStroke();
    brush.fill(DYES.indigo[0], 195);
    brush.fillBleed(0.32, "out");
    brush.circle(598, 474, 21, 0.2);
    brush.noFill();
    // Shoulders, tee & jeans silhouette + arm lifted holding a VCD case!
    ikatPoly([
      [564, 514], [598, 498], [634, 516], [656, 542], [666, 522], [674, 532],
      [646, 566], [630, 588], [626, 672], [606, 672], [598, 608], [590, 672],
      [570, 672], [566, 588], [556, 558]
    ], DYES.indigo[0], 185, 0.35, true);
    // Tiny bright yellow VCD case held in browsing hand!
    ikatRect(664, 502, 22, 26, DYES.saffron[2], 210, 0.32, false);

    // LEFT & RIGHT CONVERGING STEPPED SPEEDY VIDEO DISPLAY RACKS!
    const rackLevels = 6;
    const depthStops = [0.14, 0.24, 0.36, 0.50, 0.67, 0.85, 1.04];

    for (const side of [-1, 1]) {
      for (let d = 0; d < depthStops.length - 1; d++) {
        const t0 = depthStops[d], t1 = depthStops[d + 1];
        const x0 = vx + side * lerp(86, 595, t0);
        const x1 = vx + side * lerp(86, 595, t1);
        const yTop0 = lerp(vy - 82, 48, t0), yTop1 = lerp(vy - 82, 48, t1);
        const yBot0 = lerp(vy + 94, 1145, t0), yBot1 = lerp(vy + 94, 1145, t1);

        const hTop0 = (yBot0 - yTop0) * 0.11, hTop1 = (yBot1 - yTop1) * 0.11;
        const shift = side * Math.sin(d * 1.7) * 6;
        ikatPoly([
          [x0 + shift, yTop0], [x1 + shift, yTop1],
          [x1 + shift, yTop1 + hTop1], [x0 + shift, yTop0 + hTop0]
        ], d % 2 === 0 ? DYES.saffron[2] : DYES.crimson[2], 195, 0.38, true);

        const postW = lerp(5, 22, t1);
        ikatRect(x1 - postW * 0.5, yTop1, postW, yBot1 - yTop1, DYES.crimson[1], 165, 0.35, d >= 3);

        for (let lv = 0; lv < rackLevels; lv++) {
          const fShelf = 0.15 + (lv / rackLevels) * 0.82;
          const sy0 = lerp(yTop0, yBot0, fShelf);
          const sy1 = lerp(yTop1, yBot1, fShelf);
          const shelfH = lerp(yBot0 - yTop0, yBot1 - yTop1, 0.5) * 0.115;

          ikatPoly([
            [x0, sy0 + shelfH * 0.72], [x1, sy1 + shelfH * 0.72],
            [x1, sy1 + shelfH * 0.88], [x0, sy0 + shelfH * 0.88]
          ], lv % 2 === 0 ? DYES.saffron[1] : DYES.crimson[0], 170, 0.32, false);

          const spines = 5 + d * 2;
          for (let s = 0; s < spines; s++) {
            const u = (s + 0.15) / spines;
            const sx = lerp(x0, x1, u), sy = lerp(sy0, sy1, u);
            const sw = Math.max(3, Math.abs(x1 - x0) / spines * random(0.62, 0.88));
            const sh = shelfH * random(0.56, 0.74);

            const famKeys = ["indigo", "crimson", "saffron", "violet"];
            const fam = DYES[famKeys[(d * 3 + lv * 5 + s * 2) % famKeys.length]];
            const col = fam[Math.floor(random(fam.length))];
            const isHeroSpine = (d >= 4 && s % 3 === 0);
            ikatRect(sx - sw * 0.5 + random(-3.5, 3.5), sy - sh * 0.1 + random(-2, 2), sw, sh, col,
              isHeroSpine ? 185 : 195, 0.42, isHeroSpine);
          }
        }
      }
    }
  }

  // FOREGROUND HEROES: SLEEK IRIDESCENT CIRCULAR VCD DISC PEEKING FROM JEWEL CASE & SPEEDY BASKET!
  function drawForegroundDiscAndBasket() {
    // 1. Open Jewel Case with Stylized Retro Movie Cover on lower-left!
    ikatRect(98, 868, 186, 224, DYES.indigo[0], 215, 0.36, true);
    ikatRect(114, 886, 154, 188, DYES.saffron[2], 195, 0.38, true);
    // Bold crimson title band & HK/anime hero motif inside jewel cover!
    ikatRect(126, 902, 130, 44, DYES.crimson[2], 215, 0.30, false);
    ikatRect(138, 962, 106, 94, DYES.indigo[1], 195, 0.32, false);

    // 2. Gleaming Circular Iridescent VCD Disc peeking right out of the jewel case!
    const dx = 320, dy = 982, R = 104;
    // Soft feathered iridescent base silver-violet disc
    brush.noStroke();
    brush.fill("#8c7ab8", 185);
    brush.fillBleed(0.32, "out");
    brush.fillTexture(0.5, 0.3);
    brush.circle(dx, dy, R, 0.12);
    brush.noFill();

    // Iridescent prismatic optical rainbow wedges shimmering diagonally across the VCD surface!
    const prismSlices = [
      [-140, -102, "#74d4e8", 160], [-102, -64, "#8A4EC2", 175], [-64, -30, "#F0C424", 165],
      [40, 78, "#74d4e8", 160], [78, 116, "#D42A30", 155], [116, 150, "#F0C424", 165],
      [-30, 40, "#d8e0ee", 130], [150, 220, "#c8d0e4", 135]
    ];
    for (const [a0, a1, col, al] of prismSlices) {
      const pts = [[dx, dy]];
      for (let s = 0; s <= 6; s++) {
        const rad = lerp(a0, a1, s / 6) * Math.PI / 180;
        // Slight horizontal warp-shift for authentic ikat cloth feel!
        pts.push([dx + Math.cos(rad) * (R - 2) + random(-3, 3), dy + Math.sin(rad) * (R - 2)]);
      }
      ikatPoly(pts, col, al, 0.25, false);
    }
    // Clear inner acrylic clamping hub ring & clean undyed cream center spindle hole!
    brush.noStroke();
    brush.wash("#e6e2d8", 215);
    brush.circle(dx, dy, 34, 0.08);
    brush.wash(CREAM, 255);
    brush.circle(dx, dy, 18, 0.06);
    brush.noWash();

    // 3. Red Plastic Speedy Video Shopping Basket (lower-right foreground) packed with VCD picks!
    const bx = 815, by = 928, bw = 315, bh = 232;
    // Two colorful VCD jewel cases sticking up out of the basket
    ikatPoly([[bx + 46, by - 88], [bx + 152, by - 104], [bx + 168, by + 8], [bx + 62, by + 20]],
      DYES.indigo[2], 215, 0.36, true);
    ikatPoly([[bx + 148, by - 76], [bx + 258, by - 92], [bx + 268, by + 10], [bx + 158, by + 18]],
      DYES.violet[2], 215, 0.36, true);
    // Feathered crimson basket body
    ikatPoly([[bx, by], [bx + bw, by - 16], [bx + bw - 32, by + bh], [bx + 24, by + bh]],
      DYES.crimson[2], 225, 0.38, true);
    // Crisp woven basket mesh holes breathing cream cloth!
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 6; c++) {
        const hx = bx + 42 + c * 42 + (r % 2) * 14;
        const hy = by + 44 + r * 42;
        ikatRect(hx, hy, 18, 22, CREAM, 225, 0.15, false);
      }
    }
    // Bold Speedy-yellow carry handle bar!
    ikatRect(bx + 24, by - 22, bw - 48, 24, DYES.saffron[2], 235, 0.34, true);
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(3930);
    noiseSeed(3930);
    background(CREAM);
    brush.noField();

    drawLoomCloth();
    drawVcdCorridor();
    drawForegroundDiscAndBasket();

    // Final subtle woven cream warp threads tying the entire ikat textile together!
    brush.noFill();
    brush.set("2H", color(243, 228, 195, 45), 0.25);
    for (let i = 0; i < 120; i++) {
      const y = random(0, 1200);
      brush.line(random(0, 600), y, random(600, 1200), y + random(-1.5, 1.5));
    }
    brush.noStroke();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
