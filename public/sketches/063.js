(function () {
  // Scene 063: Milo Dinosaur & Maggi Goreng Mamak
  // Style: Topographic Contour-Line Vessel Survey (BrushArena ref 020 "contour relief cup")
  // Every object is surveyed as terrain: the Milo powder heap is a summit, the glass a
  // terraced massif, the noodle mound a ridge, and the mamak table a contour field.

  const PAPER = "#f4e9cf";
  const PI2 = Math.PI * 2;
  const TABLE_Y = 500;

  // Milo glass geometry
  const GX = 790;
  const RIM_Y = 470;
  const GLASS_H = 520;
  const glassProfile = [
    [0.0, 150], [0.12, 146], [0.32, 138], [0.54, 128],
    [0.76, 118], [0.9, 111], [0.96, 115], [1.0, 112]
  ];

  // Maggi platter geometry
  const PX = 345;
  const PY = 905;

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);
  }

  // ---------------------------------------------------------------- helpers
  function sample(fn, a, b, n) {
    return Array.from({ length: n + 1 }, (_, i) => fn(a + ((b - a) * i) / n));
  }

  function shape(pts) {
    brush.beginShape(0);
    for (const [x, y] of pts) brush.vertex(x, y);
    brush.endShape(true);
  }

  function wash(pts, col, a = 255) {
    brush.noStroke();
    brush.noFill();
    brush.wash(col, a);
    shape(pts);
    brush.noWash();
  }

  function paintBand(pts, base, pigment, alpha, bleed = 0.04) {
    wash(pts, base, 255);
    if (!pigment) return;
    brush.noStroke();
    brush.fill(pigment, alpha);
    brush.fillBleed(bleed, "in");
    brush.fillTexture(0.42, 0.18);
    shape(pts);
    brush.noFill();
  }

  function ink(pts, name, col, w, closed = false) {
    if (pts.length < 2) return;
    brush.noFill();
    brush.noWash();
    brush.set(name, col, w);
    brush.beginShape(0);
    for (const [x, y] of pts) brush.vertex(x, y);
    brush.endShape(closed);
  }

  function ell(cx, cy, rx, ry, n = 48, rot = 0, wob = 0, seed = 0) {
    const c = Math.cos(rot);
    const s = Math.sin(rot);
    return sample(
      (a) => {
        const w = wob ? 1 + wob * (noise(Math.cos(a) * 1.6 + seed, Math.sin(a) * 1.6 + seed * 1.7) - 0.5) : 1;
        const lx = Math.cos(a) * rx * w;
        const ly = Math.sin(a) * ry * w;
        return [cx + lx * c - ly * s, cy + lx * s + ly * c];
      },
      0,
      PI2,
      n
    ).slice(0, n);
  }

  // ------------------------------------------------------- glass + mountain
  function widthAt(t) {
    let i = 0;
    while (i < glassProfile.length - 2 && t > glassProfile[i + 1][0]) i++;
    const a = glassProfile[i];
    const b = glassProfile[i + 1];
    const p = glassProfile[Math.max(0, i - 1)];
    const q = glassProfile[Math.min(glassProfile.length - 1, i + 2)];
    const d = b[0] - a[0];
    const u = (t - a[0]) / d;
    const v = u * u;
    const w = v * u;
    const m = (d * (b[1] - p[1])) / (b[0] - p[0]);
    const n = (d * (q[1] - a[1])) / (q[0] - a[0]);
    return (2 * w - 3 * v + 1) * a[1] + (w - 2 * v + u) * m + (3 * v - 2 * w) * b[1] + (w - v) * n;
  }

  function glassSection(t, a) {
    const flute = Math.cos(12 * a) * Math.max(0, t - 0.6) * 4.5;
    const x = GX - 5 * t + (widthAt(t) + flute) * Math.cos(a);
    const y = RIM_Y + GLASS_H * t + (40 - 14 * t) * Math.sin(a);
    return [x, y];
  }

  function frontGlass(t, n = 96) {
    return sample((a) => glassSection(t, a), Math.PI, 0, n);
  }

  // Spiky volcanic Milo powder heap: elevation e in 0..1
  function peakWidth(e) {
    return 158 * Math.pow(Math.max(0, 1 - e), 0.78) + Math.sin(e * Math.PI) * 10;
  }

  function peakSection(e, a) {
    const baseR = peakWidth(e);
    const crag =
      (Math.sin(5 * a + 0.6) * 9 + Math.cos(9 * a - 1.2) * 5 + Math.sin(14 * a + 2.1) * 2.5) *
      Math.sin(e * Math.PI) *
      (1 - e * 0.2);
    const r = Math.max(2, baseR + crag);
    const cx = GX - 4 + Math.sin(e * 3.2) * 12 * (1 - e) + e * 10;
    const cy = RIM_Y - 300 * Math.pow(e, 0.92);
    const ry = (40 - 28 * e) * Math.pow(1 - e, 0.35);
    const ridgeLift = -Math.sin(e * Math.PI) * Math.abs(Math.sin(2.5 * a + 0.7)) * 12;
    return [cx + r * Math.cos(a), cy + ry * Math.sin(a) + ridgeLift];
  }

  function frontPeak(e) {
    return sample((a) => peakSection(e, a), Math.PI, 0, 88);
  }

  // ------------------------------------------------------------- background
  function drawPaperAndGrid() {
    background(PAPER);
    // Night-mamak upper ground: deep warm survey wash above the table edge
    wash([[0, 0], [1200, 0], [1200, TABLE_Y + 8], [0, TABLE_Y + 8]], "#2c3a3c", 255);
    wash([[0, TABLE_Y - 140], [1200, TABLE_Y - 140], [1200, TABLE_Y + 8], [0, TABLE_Y + 8]], "#3b4a47", 150);

    // Night bokeh drawn as closed contour "hilltops" — teal & amber lights
    const bokeh = [
      [120, 120, 54, "#e8a64a"], [300, 70, 34, "#6fb7a8"], [470, 160, 44, "#e8a64a"],
      [640, 64, 30, "#f2d27a"], [1060, 90, 58, "#6fb7a8"], [1150, 300, 40, "#e8a64a"],
      [90, 360, 42, "#6fb7a8"], [420, 330, 30, "#f2d27a"], [980, 410, 34, "#e8a64a"],
      [560, 410, 26, "#6fb7a8"]
    ];
    for (const [bx, by, br, col] of bokeh) wash(ell(bx, by, br, br, 40), col, 46);
    for (const [bx, by, br, col] of bokeh) {
      for (let k = 0; k < 4; k++) {
        const rr = br * (1 - k * 0.22);
        ink(ell(bx + k * 2, by - k * 2, rr, rr * 0.96, 40, 0, 0.12, bx * 0.01 + k), "pen", col, k === 0 ? 0.55 : 0.35, true);
      }
    }

    // Ceiling fan silhouette contour (mamak icon) — ink only
    ink([[600, 0], [600, 92]], "rotring", "#141c1e", 1.2);
    ink(ell(600, 100, 26, 9, 28), "rotring", "#141c1e", 1.0, true);
    ink([[574, 100], [380, 122], [392, 136], [578, 108]], "rotring", "#141c1e", 0.9, true);
    ink([[626, 100], [820, 122], [808, 136], [622, 108]], "rotring", "#141c1e", 0.9, true);

    // Mamak table top: warm brushed tabletop wash below the table edge
    wash([[0, TABLE_Y], [1200, TABLE_Y], [1200, 1200], [0, 1200]], "#ead9b6", 255);
    wash([[0, TABLE_Y], [1200, TABLE_Y], [1200, TABLE_Y + 70], [0, TABLE_Y + 70]], "#d9c39a", 110);
    ink([[0, TABLE_Y], [1200, TABLE_Y]], "rotring", "#3a2a1c", 1.4);
    ink([[0, TABLE_Y + 9], [1200, TABLE_Y + 9]], "pen", "#8c7454", 0.5);

    // Survey grid across the table plane (perspective-free cartographic grid)
    brush.noFill();
    brush.set("HB", "#b49a70", 0.32);
    for (let x = 60; x < 1200; x += 90) brush.line(x, TABLE_Y + 12, x, 1200);
    for (let y = TABLE_Y + 60; y < 1200; y += 90) brush.line(0, y, 1200, y);
    brush.set("pen", "#7c6444", 0.45);
    for (let x = 60; x < 1200; x += 180) {
      for (let y = TABLE_Y + 150; y < 1180; y += 180) {
        brush.line(x - 7, y, x + 7, y);
        brush.line(x, y - 7, x, y + 7);
      }
    }
  }

  // Contour field on the table: union-of-ellipse isolines radiating from the plate & glass
  function drawTableContours() {
    const hills = [
      { cx: PX, cy: PY, rx: 300, ry: 162, sx: 1.0, sy: 0.52 },
      { cx: GX - 5, cy: RIM_Y + GLASS_H + 4, rx: 118, ry: 30, sx: 1.0, sy: 0.42 }
    ];
    const levels = 18;
    const step = 30;
    function inside(h, k, x, y) {
      const rx = h.rx + k * step * h.sx;
      const ry = h.ry + k * step * h.sy;
      const dx = (x - h.cx) / rx;
      const dy = (y - h.cy) / ry;
      return dx * dx + dy * dy < 1;
    }
    for (let k = 1; k <= levels; k++) {
      const idx = k % 5 === 0;
      for (let hi = 0; hi < hills.length; hi++) {
        const h = hills[hi];
        const other = hills[1 - hi];
        const rx = h.rx + k * step * h.sx;
        const ry = h.ry + k * step * h.sy;
        let run = [];
        const N = 200;
        for (let i = 0; i <= N; i++) {
          const a = (i / N) * PI2;
          const w = 1 + 0.07 * (noise(Math.cos(a) * 1.3 + k * 0.21, Math.sin(a) * 1.3 + hi * 5) - 0.5) * (1 + k * 0.15);
          const x = h.cx + Math.cos(a) * rx * w;
          const y = h.cy + Math.sin(a) * ry * w;
          const hidden = y < TABLE_Y + 14 || inside(other, k, x, y) || x < -40 || x > 1240 || y > 1240;
          if (hidden) {
            if (run.length > 2) ink(run, idx ? "rotring" : "pen", idx ? "#7a5634" : "#a88a62", idx ? 0.62 : 0.34);
            run = [];
          } else run.push([x, y]);
        }
        if (run.length > 2) ink(run, idx ? "rotring" : "pen", idx ? "#7a5634" : "#a88a62", idx ? 0.62 : 0.34);
      }
    }
  }

  function drawTissueBoxAndBottle() {
    // Green plastic mamak tissue dispenser (back-left)
    const bx = 70, by = 432, bw = 170, bh = 98, d = 26;
    wash([[bx, by], [bx + bw, by], [bx + bw + d, by - d * 0.6], [bx + d, by - d * 0.6]], "#8cc48a", 255);
    wash([[bx + bw, by], [bx + bw + d, by - d * 0.6], [bx + bw + d, by + bh - d * 0.6], [bx + bw, by + bh]], "#3e7a46", 255);
    wash([[bx, by], [bx + bw, by], [bx + bw, by + bh], [bx, by + bh]], "#5aa05c", 255);
    for (let k = 1; k < 7; k++) ink([[bx, by + k * 14], [bx + bw, by + k * 14]], "pen", "#2c5a32", 0.35);
    ink([[bx, by], [bx + bw, by], [bx + bw, by + bh], [bx, by + bh]], "rotring", "#1c2c1c", 0.9, true);
    ink([[bx, by], [bx + d, by - d * 0.6], [bx + bw + d, by - d * 0.6], [bx + bw + d, by + bh - d * 0.6], [bx + bw, by + bh]], "rotring", "#1c2c1c", 0.9);
    // White tissue tuft peak
    const tuft = [[bx + 70, by - 14], [bx + 88, by - 52], [bx + 104, by - 30], [bx + 122, by - 60], [bx + 132, by - 14]];
    wash(tuft, "#fbf7ee", 255);
    ink(tuft, "pen", "#6c6a60", 0.5, true);
    ink([[bx + 90, by - 22], [bx + 100, by - 38], [bx + 114, by - 26]], "pen", "#9c9a90", 0.35);

    // Tall red chili-sauce bottle
    const cx = 330;
    const bot = [[cx - 30, 540], [cx - 30, 360], [cx - 12, 318], [cx - 12, 278], [cx + 12, 278], [cx + 12, 318], [cx + 30, 360], [cx + 30, 540]];
    wash(bot, "#c8321e", 255);
    wash([[cx - 20, 370], [cx - 12, 370], [cx - 12, 528], [cx - 20, 528]], "#f08a6a", 170);
    wash([[cx - 14, 260], [cx + 14, 260], [cx + 14, 280], [cx - 14, 280]], "#f2c13a", 255);
    wash([[cx - 30, 420], [cx + 30, 420], [cx + 30, 480], [cx - 30, 480]], "#f4e3b8", 255);
    for (let k = 0; k < 4; k++) ink(ell(cx, 450, 18 - k * 4, 18 - k * 4, 24), "pen", "#c8321e", 0.4, true);
    ink(bot, "rotring", "#2a120c", 0.9, true);
    ink(ell(cx, 540, 30, 7, 30), "pen", "#2a120c", 0.5, true);
  }

  // ---------------------------------------------------------------- platter
  function plateLoop(s, wobble = 0, seed = 0) {
    return sample(
      (a) => {
        const w = wobble
          ? (Math.sin(7 * a + s * 10) * 0.4 + (noise(Math.cos(a) * 2.6 + s * 4 + seed, Math.sin(a) * 2.6 + 12) - 0.5) * 1.6) * wobble
          : 0;
        const rx = 290 * s + w;
        const ry = 152 * s + w * 0.58;
        const tilt = -0.08;
        const lx = rx * Math.cos(a);
        const ly = ry * Math.sin(a);
        return [PX + lx * Math.cos(tilt) - ly * Math.sin(tilt), PY + lx * Math.sin(tilt) + ly * Math.cos(tilt) - (1 - s) * 34];
      },
      0,
      PI2,
      120
    ).slice(0, 120);
  }

  function drawMaggiPlatter() {
    // Cast shadow
    wash(ell(PX + 18, PY + 22, 300, 150, 60, -0.08), "#b89c74", 150);

    // Stainless oval platter rim & well (cool steel survey bands)
    paintBand(plateLoop(1.0), "#dfe4e2", "#9aa8aa", 70, 0.03);
    paintBand(plateLoop(0.9), "#c9d1d1", "#7f8f94", 80, 0.03);
    paintBand(plateLoop(0.84), "#b5bfc0", "#6f8086", 70, 0.03);
    for (let i = 0; i < 5; i++) {
      ink(plateLoop(1.0 - i * 0.04), i === 0 ? "rotring" : "pen", i === 0 ? "#2e3a3e" : "#5f6e72", i === 0 ? 1.0 : 0.38, true);
    }
    // Steel specular arcs
    ink(sample((a) => [PX + 268 * Math.cos(a), PY - 4 + 140 * Math.sin(a)], 3.6, 4.6, 20), "rotring", "#ffffff", 1.1);
    ink(sample((a) => [PX + 268 * Math.cos(a), PY - 4 + 140 * Math.sin(a)], 0.25, 0.9, 14), "rotring", "#ffffff", 0.9);

    // Fiery Maggi goreng mound: hypsometric terraces of glossy red-orange
    const mound = [
      [0.78, 22, "#e9a062", "#d96c38", 110],
      [0.68, 26, "#e2804a", "#d94a28", 122],
      [0.57, 26, "#d4643a", "#b8361c", 128],
      [0.45, 22, "#c24e2c", "#9e2a18", 122],
      [0.33, 18, "#ab3c22", "#7e2012", 118]
    ];
    for (const [s, wob, base, pig, op] of mound) paintBand(plateLoop(s, wob, 3), base, pig, op, 0.05);

    // Nested contour lines over the noodle ridge
    for (let i = 0; i < 18; i++) {
      const s = 0.8 - i * 0.028;
      const idx = i % 4 === 0;
      ink(plateLoop(s, 20 + (i % 3) * 5, 3), idx ? "rotring" : "pen", idx ? "#4a140a" : "#7e2c16", idx ? 0.6 : 0.32, true);
    }

    // Tangled curly noodle strands (glossy squiggles)
    const cols = ["#f6b06a", "#ffd79a", "#8e2412", "#f08a3c"];
    for (let i = 0; i < 64; i++) {
      const a0 = random(PI2);
      const rr = Math.sqrt(random()) * 0.7;
      let x = PX + Math.cos(a0) * 230 * rr;
      let y = PY - 20 + Math.sin(a0) * 112 * rr;
      const pts = [];
      let dir = random(PI2);
      for (let k = 0; k < 7; k++) {
        pts.push([x, y]);
        dir += random(-1.9, 1.9);
        x += Math.cos(dir) * 16;
        y += Math.sin(dir) * 9;
      }
      brush.noFill();
      brush.set("pen", cols[i % cols.length], i % 4 === 1 ? 0.55 : 0.75);
      brush.spline(pts, 0.9);
    }

    // Green mustard leaves (sawi) as little contour plateaus with veins
    const leaves = [
      [PX - 150, PY - 40, 46, 22, -0.4], [PX + 128, PY + 6, 44, 20, 0.35],
      [PX - 70, PY + 56, 40, 18, -0.15], [PX + 70, PY - 76, 36, 17, 0.6], [PX + 180, PY + 62, 32, 15, -0.5]
    ];
    for (const [lx, ly, rx, ry, rot] of leaves) wash(ell(lx, ly, rx, ry, 30, rot, 0.25, lx), "#5aa04e", 255);
    for (const [lx, ly, rx, ry, rot] of leaves) {
      wash(ell(lx - 4, ly - 3, rx * 0.6, ry * 0.5, 24, rot, 0.2, ly), "#9ccc72", 210);
    }
    for (const [lx, ly, rx, ry, rot] of leaves) {
      ink(ell(lx, ly, rx, ry, 30, rot, 0.25, lx), "rotring", "#1e4a1e", 0.6, true);
      ink(ell(lx - 4, ly - 3, rx * 0.6, ry * 0.5, 24, rot, 0.2, ly), "pen", "#2e6a2a", 0.35, true);
      ink([[lx - Math.cos(rot) * rx * 0.9, ly - Math.sin(rot) * rx * 0.9], [lx + Math.cos(rot) * rx * 0.9, ly + Math.sin(rot) * rx * 0.9]], "pen", "#e2f2b8", 0.45);
    }

    // Golden fried tofu cubes
    const tofu = [[PX - 205, PY + 20], [PX + 30, PY + 70], [PX + 210, PY - 34], [PX - 110, PY - 92]];
    for (const [tx, ty] of tofu) {
      wash([[tx - 18, ty - 6], [tx + 2, ty - 16], [tx + 22, ty - 6], [tx + 2, ty + 4]], "#f6cc6a", 255);
    }
    for (const [tx, ty] of tofu) {
      wash([[tx - 18, ty - 6], [tx + 2, ty + 4], [tx + 2, ty + 24], [tx - 18, ty + 14]], "#d48a2c", 255);
    }
    for (const [tx, ty] of tofu) {
      wash([[tx + 2, ty + 4], [tx + 22, ty - 6], [tx + 22, ty + 14], [tx + 2, ty + 24]], "#b8681e", 255);
      ink([[tx - 18, ty - 6], [tx + 2, ty - 16], [tx + 22, ty - 6], [tx + 22, ty + 14], [tx + 2, ty + 24], [tx - 18, ty + 14]], "pen", "#4a2a0c", 0.55, true);
    }

    // Red chili slices & spring onion confetti
    brush.noStroke();
    for (let i = 0; i < 26; i++) {
      const a = random(PI2);
      const rr = Math.sqrt(random()) * 0.72;
      const x = PX + Math.cos(a) * 240 * rr;
      const y = PY - 22 + Math.sin(a) * 116 * rr;
      wash(ell(x, y, 5, 3.4, 10, a), i % 2 ? "#e8261a" : "#7cc04a", 255);
    }

    // Sunny-side-up mata kerbau egg: white plateau + domed yolk summit
    const ex = PX - 10;
    const ey = PY - 40;
    const white = sample((a) => {
      const rr = 76 + Math.sin(3 * a) * 11 + Math.cos(5 * a + 1) * 6;
      return [ex + rr * Math.cos(a), ey + rr * 0.6 * Math.sin(a)];
    }, 0, PI2, 60).slice(0, 60);
    wash(white, "#fffaf0", 255);
    ink(white, "rotring", "#6e583e", 0.7, true);
    for (let k = 1; k <= 3; k++) {
      const sc = 1 - k * 0.16;
      ink(white.map(([x, y]) => [ex + 4 + (x - ex) * sc, ey - 3 + (y - ey) * sc]), "pen", "#c9b48c", 0.35, true);
    }
    // Crispy lacy brown edge
    ink(white.slice(5, 28), "pen", "#b8762c", 0.7);
    const yolkRings = [[30, 21, "#f6b62a"], [23, 16, "#f9c845"], [15, 10, "#fbd96a"], [7, 4.5, "#fdeaa0"]];
    for (let i = 0; i < yolkRings.length; i++) {
      const [rx, ry, col] = yolkRings[i];
      wash(ell(ex + 8 + i * 1.5, ey - 6 - i * 2, rx, ry, 36), col, 255);
    }
    for (let i = 0; i < yolkRings.length; i++) {
      const [rx, ry] = yolkRings[i];
      ink(ell(ex + 8 + i * 1.5, ey - 6 - i * 2, rx, ry, 36), i === 0 ? "rotring" : "pen", "#8a4e0c", i === 0 ? 0.7 : 0.35, true);
    }
    ink(sample((a) => [ex + 4 + 18 * Math.cos(a), ey - 12 + 9 * Math.sin(a)], 3.4, 4.4, 8), "rotring", "#ffffff", 1.0);

    // Halved calamansi limes on the front-left rim
    const limes = [[150, 1000, 0.15], [232, 1028, -0.2]];
    for (const [cx, cy, rot] of limes) wash(ell(cx, cy, 44, 30, 40, rot), "#3f8a34", 255);
    for (const [cx, cy, rot] of limes) wash(ell(cx, cy - 2, 36, 24, 40, rot), "#d9ec8a", 255);
    for (const [cx, cy, rot] of limes) wash(ell(cx, cy - 2, 26, 17, 36, rot), "#b8d860", 255);
    for (const [cx, cy, rot] of limes) {
      ink(ell(cx, cy, 44, 30, 40, rot), "rotring", "#1c3c18", 0.8, true);
      ink(ell(cx, cy - 2, 36, 24, 40, rot), "pen", "#4a7a2a", 0.4, true);
      ink(ell(cx, cy - 2, 26, 17, 36, rot), "pen", "#6a9a3a", 0.32, true);
      for (let sg = 0; sg < 8; sg++) {
        const a = (sg / 8) * PI2;
        ink([[cx + 4 * Math.cos(a), cy - 2 + 3 * Math.sin(a)], [cx + 33 * Math.cos(a + rot), cy - 2 + 22 * Math.sin(a + rot)]], "pen", "#5c8a2a", 0.32);
      }
      wash(ell(cx, cy - 2, 4, 3, 10), "#f6f8d8", 255);
    }
  }

  // ------------------------------------------------------------------ spoon
  function spoonLoop(u) {
    // Long stainless handle rising from the powder toward upper right
    const x0 = 870, y0 = 300, x1 = 1040, y1 = 96;
    const dx = x1 - x0, dy = y1 - y0;
    const L = Math.hypot(dx, dy);
    const ux = dx / L, uy = dy / L;
    const nx = -uy, ny = ux;
    const shrink = 1 - u;
    return sample((t) => {
      // t: 0..2PI around the handle outline
      const along = (Math.cos(t) * 0.5 + 0.5) * L * (0.02 + 0.96 * (1 - u * 0.04));
      const tt = along / L;
      const half = (6 + 9 * Math.pow(tt, 1.6)) * shrink + 0.8;
      const side = Math.sin(t) * half;
      return [x0 + ux * along + nx * side, y0 + uy * along + ny * side];
    }, 0, PI2, 64).slice(0, 64);
  }

  function drawSpoon() {
    wash(spoonLoop(0), "#c3cdd2", 255);
    wash(spoonLoop(0.45), "#dfe6ea", 255);
    for (let i = 0; i < 4; i++) ink(spoonLoop(i * 0.22), i === 0 ? "rotring" : "pen", i === 0 ? "#2e3a40" : "#6c7c84", i === 0 ? 0.9 : 0.35, true);
    ink([[884, 286], [1032, 104]], "rotring", "#ffffff", 0.8);
  }

  // ------------------------------------------------------------ Milo glass
  function drawMiloGlass() {
    // Cast shadow on table
    wash(ell(GX + 40, RIM_Y + GLASS_H + 10, 170, 34, 50), "#b39670", 160);

    const leftEdge = sample((t) => glassSection(t, Math.PI), 0, 1, 64);
    const rightEdge = sample((t) => glassSection(t, 0), 0, 1, 64);

    // Iced chocolate Milo terraces: frothy caramel top → deep cocoa → frosted glass foot
    const terraces = [
      [0.0, 0.07, "#ead2a8", "#c4935a", 100],
      [0.07, 0.19, "#c8955f", "#8a5228", 130],
      [0.19, 0.33, "#a8703f", "#6e3d1e", 140],
      [0.33, 0.48, "#8f5631", "#5a2f16", 146],
      [0.48, 0.63, "#7b4627", "#4a2410", 146],
      [0.63, 0.78, "#6a3a1f", "#40200e", 146],
      [0.78, 0.91, "#5a3019", "#361a0a", 140],
      [0.91, 1.0, "#cdd8d4", "#8aa4a0", 96]
    ];
    for (const [a, b, base, pig, op] of terraces) {
      const rs = sample((t) => glassSection(t, 0), a, b, 10);
      const ls = sample((t) => glassSection(t, Math.PI), b, a, 10);
      const band = frontGlass(a).concat(rs.slice(1), frontGlass(b).slice(0, -1).reverse(), ls.slice(1, -1));
      paintBand(band, base, pig, op, 0.04);
    }

    // Floating ice cubes inside the upper liquid (pale contour islands)
    const ice = [[GX - 70, RIM_Y + 70, 34, 24, 0.3], [GX + 44, RIM_Y + 104, 30, 22, -0.4], [GX - 18, RIM_Y + 160, 28, 20, 0.1]];
    for (const [ix, iy, rx, ry, rot] of ice) wash(ell(ix, iy, rx, ry, 4, rot + 0.785), "#e6ddcc", 140);
    for (const [ix, iy, rx, ry, rot] of ice) {
      for (let k = 0; k < 3; k++) ink(ell(ix, iy, rx * (1 - k * 0.28), ry * (1 - k * 0.28), 4, rot + 0.785), "pen", k ? "#c2a888" : "#f8f2e6", k ? 0.32 : 0.6, true);
    }

    // Frosted left highlight stripe (cold glass sheen)
    const hl = sample((t) => {
      const p = glassSection(t, Math.PI * 0.86);
      return [p[0], p[1]];
    }, 0.05, 0.9, 20).concat(sample((t) => {
      const p = glassSection(t, Math.PI * 0.76);
      return [p[0], p[1]];
    }, 0.9, 0.05, 20));
    wash(hl, "#f4f1ea", 92);

    // Contour stack around the glass
    ink(leftEdge, "rotring", "#24140a", 1.0);
    ink(rightEdge, "rotring", "#24140a", 1.0);
    for (let i = 0; i <= 46; i++) {
      const t = i / 46;
      const idx = i % 5 === 0 || i === 46;
      const pts = frontGlass(t, 72).map(([x, y], j) => {
        const fade = Math.min(1, t * 28, (1 - t) * 38);
        const drift = noise(x * 0.014, y * 0.011 + i * 0.05) - 0.5;
        return [x, y + fade * drift * 4.0];
      });
      const col = t < 0.91 ? (idx ? "#1e0e04" : t < 0.2 ? "#8a5a32" : "#c99a6a") : idx ? "#3a5450" : "#6e8a86";
      ink(pts, idx ? "rotring" : "pen", col, idx ? 0.6 : 0.28);
    }
    ink(frontGlass(1, 72), "rotring", "#24140a", 1.0);

    // Sweating condensation beads: each bead a tiny hill with its own rings
    const beads = [];
    for (let i = 0; i < 26; i++) {
      const t = random(0.22, 0.95);
      const a = random(Math.PI * 0.12, Math.PI * 0.88);
      const p = glassSection(t, a);
      beads.push([p[0], p[1] + 4, random(3.5, 8.5)]);
    }
    for (const [x, y, r] of beads) wash(ell(x, y, r * 0.75, r, 14), "#e9efe8", 215);
    for (const [x, y, r] of beads) {
      ink(ell(x, y, r * 0.75, r, 14), "pen", "#24140a", 0.42, true);
      if (r > 5.5) ink(ell(x - 1, y - 1.5, r * 0.4, r * 0.55, 10), "pen", "#8aa4a0", 0.3, true);
    }
    for (const [x, y, r] of beads) wash(ell(x - r * 0.25, y - r * 0.4, r * 0.2, r * 0.26, 8), "#ffffff", 255);
  }

  function drawMiloMountain() {
    const peakLeft = sample((e) => peakSection(e, Math.PI), 0, 0.985, 48);
    const peakRight = sample((e) => peakSection(e, 0), 0, 0.985, 48);

    // Rim collar so the heap overflows the glass mouth
    wash(ell(GX - 2, RIM_Y, 160, 42, 60), "#b98a58", 255);

    const terraces = [
      [0.0, 0.12, "#d8b082", "#a8703c", 120],
      [0.12, 0.25, "#b98450", "#7e4a22", 134],
      [0.25, 0.39, "#9a6236", "#5e341a", 144],
      [0.39, 0.53, "#7e4826", "#4a2410", 150],
      [0.53, 0.67, "#6a3a1e", "#3a1a0a", 150],
      [0.67, 0.8, "#5a2e16", "#2e1406", 146],
      [0.8, 0.9, "#7a4624", "#4a2410", 136],
      [0.9, 0.985, "#a8703f", "#6e3d1e", 120]
    ];
    for (const [e1, e2, base, pig, op] of terraces) {
      const rs = sample((e) => peakSection(e, 0), e1, e2, 10);
      const ls = sample((e) => peakSection(e, Math.PI), e2, e1, 10);
      const band = frontPeak(e1).concat(rs.slice(1), frontPeak(e2).slice(0, -1).reverse(), ls.slice(1, -1));
      paintBand(band, base, pig, op, 0.04);
    }

    // Overhead-light flank: warm highlight sheet on the left slopes
    const lit = sample((e) => peakSection(e, Math.PI * 0.82), 0.04, 0.9, 18).concat(sample((e) => peakSection(e, Math.PI * 0.62), 0.9, 0.04, 18));
    wash(lit, "#e8c08a", 70);

    // Crisp ridge silhouette + 34 nested elevation contours
    ink(peakLeft, "rotring", "#1a0a02", 1.0);
    ink(peakRight, "rotring", "#1a0a02", 1.0);
    for (let i = 0; i <= 34; i++) {
      const e = (i / 34) * 0.97;
      const idx = i % 5 === 0;
      const col = idx ? "#140600" : e > 0.75 ? "#c08a58" : "#b07a4a";
      ink(frontPeak(e), idx ? "rotring" : "pen", col, idx ? 0.62 : 0.3);
    }
    // Back-side contour arcs peeking over each terrace (gives the heap volume)
    for (let i = 2; i <= 30; i += 4) {
      const e = (i / 34) * 0.97;
      ink(sample((a) => peakSection(e, a), Math.PI * 1.08, Math.PI * 1.92, 40), "pen", "#3a1a08", 0.28);
    }
    // Summit cap rings
    for (let k = 0; k < 3; k++) {
      const e = 0.9 + k * 0.03;
      ink(sample((a) => peakSection(e, a), 0, PI2, 32), "pen", "#1a0a02", 0.42, true);
    }

    // Downslope hachure ticks on index contours (classic survey symbol)
    for (let i = 5; i <= 30; i += 5) {
      const e = (i / 34) * 0.97;
      const e2 = Math.max(0, e - 0.035);
      brush.noFill();
      brush.set("pen", "#140600", 0.4);
      for (let j = 1; j < 12; j++) {
        const a = Math.PI - (j / 12) * Math.PI;
        const p = peakSection(e, a);
        const q = peakSection(e2, a);
        brush.line(p[0], p[1], p[0] + (q[0] - p[0]) * 0.6, p[1] + (q[1] - p[1]) * 0.6);
      }
    }

    // Powdery Milo granules spilling down the glass & onto the table
    const grains = [];
    for (let i = 0; i < 90; i++) {
      const side = random() < 0.5 ? -1 : 1;
      const t = Math.pow(random(), 1.8);
      const x = GX + side * (150 + random(-8, 18)) + random(-30, 30) * t;
      const y = RIM_Y - 10 + t * 120 + random(-6, 6);
      grains.push([x, y, random(1.6, 3.8)]);
    }
    for (let i = 0; i < 40; i++) {
      grains.push([GX + random(-230, 230), RIM_Y + GLASS_H + random(-4, 40), random(1.4, 3.2)]);
    }
    for (const [x, y, r] of grains) wash(ell(x, y, r, r * 0.8, 6, random(PI2)), "#4a2410", 255);
    for (let i = 0; i < 40; i++) {
      const e = random(0.05, 0.9);
      const p = peakSection(e, random(Math.PI * 0.1, Math.PI * 0.9));
      wash(ell(p[0], p[1], 2.2, 1.8, 6), "#f0d4a4", 255);
    }
  }

  // --------------------------------------------------------- survey margins
  function drawSurveyMargins() {
    const m = 40;
    const t = 30;
    brush.noFill();
    brush.set("rotring", "#d8c8a4", 0.7);
    for (const [x, y, sx, sy] of [[m, m, 1, 1], [1200 - m, m, -1, 1], [m, 1200 - m, 1, -1], [1200 - m, 1200 - m, -1, -1]]) {
      brush.line(x, y, x + sx * t, y);
      brush.line(x, y, x, y + sy * t);
    }
    // Scale bar (alternating survey blocks) bottom-right
    const sbx = 860, sby = 1150;
    for (let i = 0; i < 6; i++) {
      wash([[sbx + i * 46, sby], [sbx + i * 46 + 46, sby], [sbx + i * 46 + 46, sby + 10], [sbx + i * 46, sby + 10]], i % 2 ? "#f4e9cf" : "#3a2a1c", 255);
    }
    ink([[sbx, sby], [sbx + 276, sby], [sbx + 276, sby + 10], [sbx, sby + 10]], "pen", "#3a2a1c", 0.6, true);

    // Hypsometric legend swatches (cocoa elevation key) bottom-right
    const key = ["#d8b082", "#b98450", "#9a6236", "#7e4826", "#5a2e16"];
    for (let i = 0; i < key.length; i++) {
      const y = 1000 + i * 26;
      wash([[1110, y], [1150, y], [1150, y + 20], [1110, y + 20]], key[i], 255);
      ink([[1110, y], [1150, y], [1150, y + 20], [1110, y + 20]], "pen", "#3a2a1c", 0.45, true);
    }

    // North arrow (upper-right, over the night ground)
    const nx = 1130, ny = 200;
    wash([[nx, ny - 54], [nx + 16, ny + 14], [nx, ny]], "#f2d27a", 255);
    ink([[nx, ny - 54], [nx + 16, ny + 14], [nx, ny], [nx - 16, ny + 14]], "rotring", "#f2d27a", 0.8, true);
    ink(ell(nx, ny - 6, 30, 30, 36), "pen", "#f2d27a", 0.45, true);
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(6320);
    noiseSeed(6320);
    brush.noField();
    brush.noHatch();

    drawPaperAndGrid();
    drawTableContours();
    drawTissueBoxAndBottle();
    drawMaggiPlatter();
    drawSpoon();
    drawMiloGlass();
    drawMiloMountain();
    drawSurveyMargins();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
