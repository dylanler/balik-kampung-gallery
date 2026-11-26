(function () {
  // Scene 085: Tossing Yee Sang at Reunion Dinner (Lou Hei Yee Sang Makan Besar)
  // Style: Terracotta-Rim Polychrome Banquet Medallion (ref 098.js)

  const CX = 600;
  const CY = 600;
  const R_CHARGER = 548;
  const R_RIM_OUT = 526;
  const R_RIM_IN = 412;
  const R_MED = 374;

  const PAL = {
    terracottaBase: "#9B3D22",
    terracottaDark: "#6E2310",
    terracottaLight: "#C9262B",
    shadowClay: "#4B1609",

    tinWhite: "#FAF6EE",
    tinCream: "#F3ECE0",
    tinCool: "#DFE7EC",
    craquelure: "#D5CABC",

    cobaltDeep: "#0B369C",
    cobaltBright: "#1F5CD6",
    gold: "#F2A82E",
    goldBright: "#FFD426",
    crimson: "#C9262B",
    magenta: "#E6528C",
    magentaDeep: "#B82662",
    emerald: "#4CA65A",
    emeraldDeep: "#1D7538",
    carrot: "#EB6A1E",
    salmon: "#F57D62",
    radish: "#F7EFE0",
    plum: "#B56022",
    manganese: "#3F1239",
    woodDark: "#5A2814",
    woodWarm: "#B57136"
  };

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);

    brush.add("glazeBand", {
      type: "marker",
      weight: 3.0,
      scatter: 0.08,
      opacity: 96,
      spacing: 0.24,
      pressure: [0.85, 1.1, 0.85],
      rotate: "natural",
      markerTip: true,
      noise: 0.42
    });

    brush.add("quill", {
      type: "default",
      weight: 0.48,
      scatter: 0.04,
      sharpness: 0.78,
      grain: 6,
      opacity: 220,
      spacing: 0.14,
      pressure: [0.55, 1.25, 0.45],
      rotate: "natural",
      noise: 0.5
    });

    brush.scaleBrushes(6);
  }

  function resetBrush() {
    brush.noStroke();
    brush.noFill();
    brush.noWash();
    brush.noHatch();
    brush.noField();
    brush.noClip();
  }

  function circlePts(cx, cy, r, steps = 72, wobble = 1.1) {
    const pts = [];
    for (let i = 0; i < steps; i++) {
      const a = (i / steps) * 360;
      const nr = r + (noise(cos(a) * 1.5 + 10, sin(a) * 1.5 + 10) - 0.5) * wobble * 2;
      pts.push([cx + nr * cos(a), cy + nr * sin(a)]);
    }
    return pts;
  }

  function drawShapePts(pts, curve = 0.35) {
    if (!pts || pts.length < 3) return;
    brush.beginShape(curve);
    for (const p of pts) brush.vertex(p[0], p[1]);
    brush.endShape(true);
  }

  function setGlazeFill(col, alpha = 140, bleed = 0.18, border = 0.82) {
    resetBrush();
    brush.fill(col, alpha);
    brush.fillBleed(bleed, "out");
    brush.fillTexture(0.58, border);
  }

  function localToGlobal(ox, oy, ang, lx, ly) {
    const ca = cos(ang), sa = sin(ang);
    return [ox + lx * ca - ly * sa, oy + lx * sa + ly * ca];
  }

  function transformPts(pts, ox, oy, ang, sc = 1) {
    return pts.map((p) => localToGlobal(ox, oy, ang, p[0] * sc, p[1] * sc));
  }

  function drawTerracottaTableCorners() {
    background(PAL.terracottaBase);

    const corners = [
      [105, 105], [1095, 105], [105, 1095], [1095, 1095],
      [235, 65], [965, 65], [65, 235], [1135, 235],
      [235, 1135], [965, 1135], [65, 965], [1135, 965]
    ];
    setGlazeFill(PAL.terracottaDark, 125, 0.3, 0.55);
    for (const c of corners) brush.circle(c[0], c[1], random(105, 175), 0.35);

    setGlazeFill(PAL.terracottaLight, 105, 0.25, 0.5);
    for (const c of [[115, 115], [1085, 115], [115, 1085], [1085, 1085]]) {
      brush.circle(c[0], c[1], 140, 0.3);
    }

    resetBrush();
    brush.wiggle(2);
    brush.set("charcoal", PAL.terracottaDark, 0.85);
    for (let i = 0; i < 60; i++) {
      const k = i % 4;
      const bx = k % 2 === 0 ? random(16, 295) : random(905, 1184);
      const by = k < 2 ? random(16, 295) : random(905, 1184);
      if (dist(bx, by, CX, CY) > R_CHARGER - 8) {
        const ang = atan2(by - CY, bx - CX) + 90 + random(-10, 10);
        brush.line(bx, by, bx + 46 * cos(ang), by + 46 * sin(ang));
      }
    }
    brush.set("spray", "#591A0B", 1.05);
    for (let a = 25; a < 360; a += 90) {
      for (let k = 0; k < 5; k++) {
        const rr = random(580, 780);
        const aa = a + random(0, 40);
        brush.line(CX + rr * cos(aa), CY + rr * sin(aa), CX + (rr + 24) * cos(aa + 4), CY + (rr + 24) * sin(aa + 4));
      }
    }
    brush.noField();

    // Auspicious corner mandarin oranges (top-left & bottom-right)
    for (const [mx, my, ang] of [[105, 105, -35], [1095, 1095, 145]]) {
      resetBrush();
      brush.wash("#4B1609", 115); brush.circle(mx + 6, my + 8, 45);
      brush.wash("#EB7816", 255); brush.circle(mx, my, 43);
      brush.wash("#FFA82E", 195); brush.circle(mx - 8, my - 8, 22);
      brush.wash(PAL.emeraldDeep, 245);
      drawShapePts(transformPts([[0, 0], [18, -16], [42, -6], [20, 12]], mx + 6, my - 26, ang, 1), 0.4);
      brush.noWash();
      brush.set("quill", PAL.manganese, 0.9);
      brush.circle(mx, my, 43, 0.15);
    }

    // Crisp crimson & gold Ang Pow envelopes tucked in top-right & bottom-left corners
    for (const [ax, ay, rot] of [[1096, 106, 36], [104, 1096, -144]]) {
      const env = transformPts([[-42, -64], [42, -64], [42, 64], [-42, 64]], ax, ay, rot, 1);
      resetBrush();
      brush.wash("#4B1609", 120); drawShapePts(env.map((p) => [p[0] + 6, p[1] + 8]), 0.05);
      brush.wash(PAL.crimson, 255); drawShapePts(env, 0.05);
      brush.noWash();
      brush.set("glazeBand", PAL.goldBright, 0.65);
      const inner = transformPts([[-30, -50], [30, -50], [30, 50], [-30, 50]], ax, ay, rot, 1);
      brush.spline(inner.concat([inner[0]]), 0.05);
      brush.set("quill", PAL.goldBright, 1.0);
      brush.circle(ax, ay, 16, 0.15);
    }

    // Ceramic charger drop-shadow onto terracotta tablecloth
    resetBrush();
    brush.wash(PAL.shadowClay, 165);
    drawShapePts(circlePts(CX + 11, CY + 14, R_CHARGER + 4, 84, 1.4), 0.3);
    brush.noWash();
  }

  function drawTinWhitePlatterAndFiletti() {
    resetBrush();
    brush.wash(PAL.tinWhite, 255);
    drawShapePts(circlePts(CX, CY, R_CHARGER, 96, 1.0), 0.3);
    brush.wash(PAL.tinCool, 85);
    drawShapePts(circlePts(CX, CY, R_RIM_IN + 6, 80, 1.0), 0.3);
    brush.wash(PAL.tinWhite, 255);
    drawShapePts(circlePts(CX, CY, R_MED + 4, 80, 1.0), 0.3);
    brush.noWash();

    resetBrush();
    brush.wiggle(1.4);
    brush.set("2H", PAL.craquelure, 0.45);
    for (let i = 0; i < 24; i++) {
      const a = random(360);
      const r1 = random(180, 500);
      const r2 = min(535, r1 + random(35, 85));
      brush.line(CX + r1 * cos(a), CY + r1 * sin(a), CX + r2 * cos(a + random(-12, 12)), CY + r2 * sin(a + random(-12, 12)));
    }
    brush.noField();

    function drawAnnularBand(rIn, rOut, col, alpha) {
      resetBrush();
      brush.wash(col, alpha);
      const segs = 12;
      const span = 360 / segs;
      for (let s = 0; s < segs; s++) {
        const a0 = s * span - 1;
        const a1 = (s + 1) * span + 1;
        const pts = [];
        for (let a = a0; a <= a1; a += 6) pts.push([CX + rOut * cos(a), CY + rOut * sin(a)]);
        for (let a = a1; a >= a0; a -= 6) pts.push([CX + rIn * cos(a), CY + rIn * sin(a)]);
        drawShapePts(pts, 0.2);
      }
      brush.noWash();
    }

    drawAnnularBand(530, 544, PAL.goldBright, 225);
    drawAnnularBand(541, 548, PAL.crimson, 185);
    drawAnnularBand(396, 409, PAL.cobaltBright, 210);
    drawAnnularBand(378, 391, PAL.gold, 220);
  }

  function drawRimFestiveGarlands() {
    const R_MID = (R_RIM_IN + R_RIM_OUT) * 0.5;
    const N = 8;

    resetBrush();
    brush.set("glazeBand", PAL.emeraldDeep, 0.58);
    const vinePts = [];
    for (let a = 0; a <= 360; a += 4) {
      const rv = R_MID + 14 * cos(a * 4);
      vinePts.push([CX + rv * cos(a), CY + rv * sin(a)]);
    }
    brush.spline(vinePts, 0.45);

    for (let i = 0; i < N; i++) {
      const a = i * 45;
      const r = R_MID + (i % 2 === 0 ? 8 : -8);
      const x = CX + r * cos(a);
      const y = CY + r * sin(a);
      const isPeony = i % 2 === 0;

      const tang = a + 90;
      for (const off of [-24, 156]) {
        const lPts = transformPts([[16, 0], [32, -11], [54, 0], [32, 11]], x, y, tang + off, 1);
        resetBrush();
        brush.wash(PAL.emerald, 220); drawShapePts(lPts, 0.4); brush.noWash();
        brush.set("quill", PAL.manganese, 0.85);
        brush.spline(lPts.concat([lPts[0]]), 0.4);
      }

      if (isPeony) {
        for (let p = 0; p < 5; p++) {
          const pa = a + p * 72;
          resetBrush();
          brush.wash(PAL.crimson, 215); brush.circle(x + 15 * cos(pa), y + 15 * sin(pa), 16); brush.noWash();
        }
        resetBrush();
        brush.wash(PAL.magenta, 210); brush.circle(x, y, 17);
        brush.wash(PAL.goldBright, 240); brush.circle(x, y, 9);
        brush.noWash();
        brush.set("quill", PAL.manganese, 0.9);
        for (let p = 0; p < 5; p++) {
          const pa = a + p * 72;
          brush.arc(x + 14 * cos(pa), y + 14 * sin(pa), 16, pa - 70, pa + 70);
        }
        brush.circle(x, y, 9, 0.15);
      } else {
        resetBrush();
        brush.wash(PAL.carrot, 230); brush.circle(x, y, 22);
        brush.wash(PAL.goldBright, 200); brush.circle(x - 4, y - 4, 12);
        brush.noWash();
        brush.set("quill", PAL.manganese, 0.9);
        brush.circle(x, y, 22, 0.18);
        brush.circle(x, y - 3, 4, 0.2);
      }

      // Scrolling cobalt auspicious cloud motif between garlands
      const aMid = a + 22.5;
      const sx = CX + R_MID * cos(aMid);
      const sy = CY + R_MID * sin(aMid);
      const scrollPts = transformPts(
        [[-30, -4], [-18, -20], [4, -14], [18, -22], [32, -4], [16, 14], [-12, 10]],
        sx, sy, aMid + 90, 1.0
      );
      resetBrush();
      brush.wash(PAL.cobaltBright, 205); drawShapePts(scrollPts, 0.45); brush.noWash();
      brush.set("quill", PAL.cobaltDeep, 0.9);
      brush.spline(scrollPts.concat([scrollPts[0]]), 0.45);
    }
  }

  function drawYeeSangVortex() {
    // Exuberant overhead radial Malaysian Lou Hei Yee Sang explosion inside the platter!
    // 1. Lush bed of snowy shredded white radish & fresh pomelo greens
    setGlazeFill(PAL.radish, 190, 0.2, 0.72);
    brush.circle(CX, CY, 332, 0.25);
    setGlazeFill("#E2F2CE", 135, 0.22, 0.65);
    brush.circle(CX, CY, 290, 0.3);
    brush.noFill();

    // 2. Seven vibrant pie-sector mounds of Yee Sang ingredients radiating outward
    const sectors = [
      { col: PAL.magenta, a: 0 },      // pickled red ginger
      { col: PAL.carrot, a: 52 },      // shredded carrot
      { col: PAL.emerald, a: 104 },    // emerald cucumber & lime zest
      { col: PAL.gold, a: 156 },       // honey pomelo & sweet preserved melon
      { col: PAL.salmon, a: 208 },     // coral salmon sashimi
      { col: PAL.magenta, a: 260 },    // pink ginger ribbons
      { col: PAL.emerald, a: 312 }     // shredded green radish
    ];
    for (const sec of sectors) {
      const pts = [[CX + 52 * cos(sec.a), CY + 52 * sin(sec.a)]];
      for (let aa = sec.a - 21; aa <= sec.a + 21; aa += 6) {
        const rr = 305 + random(-22, 20);
        pts.push([CX + rr * cos(aa), CY + rr * sin(aa)]);
      }
      setGlazeFill(sec.col, 155, 0.2, 0.8);
      drawShapePts(pts, 0.45);
    }
    brush.noFill();

    // 3. Delicate honey-amber plum sauce drizzles UNDER the soaring tossed shreds (subtle, glossy!)
    resetBrush();
    brush.set("quill", PAL.plum, 1.15);
    for (let k = 0; k < 4; k++) {
      const sPts = [];
      for (let t = 0; t <= 16; t++) {
        const ang = k * 90 + t * 20;
        const rr = 28 + t * 14.5;
        sPts.push([CX + rr * cos(ang), CY + rr * sin(ang)]);
      }
      brush.spline(sPts, 0.55);
    }

    // 4. Hundreds of fine, lively, joyful rainbow Yee Sang shreds soaring mid-toss!
    const ribbonCols = [
      PAL.magenta, PAL.carrot, PAL.emerald, PAL.goldBright,
      "#F7EFE0", PAL.crimson, PAL.salmon, "#FF85B3", "#7AD17E"
    ];
    for (let i = 0; i < 165; i++) {
      const baseA = (i / 165) * 360 + random(-9, 9);
      const rStart = random(18, 225);
      const rEnd = min(354, rStart + random(68, 165));
      const swirl = random(18, 48) * (i % 5 === 0 ? -0.6 : 1);
      const pts = [];
      for (let s = 0; s <= 4; s++) {
        const t = s / 4;
        const rr = lerp(rStart, rEnd, t);
        const aa = baseA + swirl * t + sin(t * 180) * 16;
        pts.push([CX + rr * cos(aa), CY + rr * sin(aa)]);
      }
      const col = ribbonCols[i % ribbonCols.length];
      resetBrush();
      brush.set("glazeBand", col, random(0.32, 0.62));
      brush.spline(pts, 0.52);
      if (i % 4 === 0) {
        brush.set("quill", PAL.manganese, 0.38);
        brush.spline(pts, 0.52);
      }
    }

    // 5. Glistening marbled coral salmon sashimi petals arranged naturally in the lively toss
    for (let i = 0; i < 14; i++) {
      const a = i * 26 + random(-9, 9);
      const r = random(58, 215);
      const sx = CX + r * cos(a);
      const sy = CY + r * sin(a);
      const slice = transformPts(
        [[-27, -12], [6, -17], [31, -4], [19, 15], [-16, 14]],
        sx, sy, a + 32, random(0.85, 1.15)
      );
      resetBrush();
      brush.wash(PAL.salmon, 245); drawShapePts(slice, 0.45); brush.noWash();
      brush.set("quill", "#FFEFE5", 0.58);
      brush.line(sx - 12, sy - 6, sx + 8, sy + 6);
      brush.line(sx - 4, sy - 10, sx + 16, sy + 2);
      brush.set("quill", PAL.manganese, 0.72);
      brush.spline(slice.concat([slice[0]]), 0.42);
    }

    // 6. Golden crispy diamond Pok Chui crackers (pillow biscuits) showered generously across the toss!
    for (let i = 0; i < 32; i++) {
      const a = random(360);
      const r = random(15, 278);
      const px = CX + r * cos(a);
      const py = CY + r * sin(a);
      const cr = transformPts([[-17, 0], [0, -12], [17, 0], [0, 12]], px, py, random(360), random(0.82, 1.24));
      resetBrush();
      brush.wash(PAL.goldBright, 250); drawShapePts(cr, 0.25); brush.noWash();
      brush.set("quill", "#8C4214", 0.82);
      brush.spline(cr.concat([cr[0]]), 0.25);
    }

    // 7. Toasted white sesame seeds & crushed peanut sparkle flecks
    resetBrush();
    for (let i = 0; i < 85; i++) {
      const a = random(360);
      const r = random(8, 305);
      brush.wash(i % 2 === 0 ? "#FFF9E4" : "#E8C680", 240);
      brush.circle(CX + r * cos(a), CY + r * sin(a), random(1.8, 3.0));
    }
    brush.noWash();
  }

  function drawSevenPairsOfChopsticks() {
    // Seven pairs of reunion chopsticks reaching dynamically inward from every family seat!
    const angles = [14, 65, 118, 168, 218, 272, 322];
    const liftPalettes = [
      [PAL.magenta, PAL.carrot, PAL.goldBright],
      [PAL.emerald, PAL.magenta, "#F7EFE0"],
      [PAL.carrot, PAL.emerald, PAL.salmon],
      [PAL.magenta, PAL.goldBright, PAL.emerald],
      [PAL.salmon, PAL.carrot, PAL.magenta],
      [PAL.emerald, PAL.goldBright, PAL.carrot],
      [PAL.magenta, "#F7EFE0", PAL.emerald]
    ];

    for (let idx = 0; idx < angles.length; idx++) {
      const ang = angles[idx];
      const rOuter = 615;
      const rInner = 84 + (idx % 3) * 28;
      const spreadDeg = 3.4;

      for (const side of [-1, 1]) {
        const aBase = ang + side * (spreadDeg * 1.45);
        const aTip = ang + side * (spreadDeg * 0.42);
        const x1 = CX + rOuter * cos(aBase);
        const y1 = CY + rOuter * sin(aBase);
        const x2 = CX + rInner * cos(aTip);
        const y2 = CY + rInner * sin(aTip);

        const dx = x2 - x1, dy = y2 - y1;
        const len = Math.hypot(dx, dy);
        const nx = -dy / len, ny = dx / len;
        const wBase = 7.4, wTip = 2.5;

        const stickPoly = [
          [x1 + nx * wBase, y1 + ny * wBase],
          [x2 + nx * wTip, y2 + ny * wTip],
          [x2 - nx * wTip, y2 - ny * wTip],
          [x1 - nx * wBase, y1 - ny * wBase]
        ];

        resetBrush();
        brush.wash("#3A1A12", 68);
        drawShapePts(stickPoly.map((p) => [p[0] + 6, p[1] + 9]), 0.05);
        brush.wash(idx % 2 === 0 ? PAL.woodDark : "#7D3E1C", 255);
        drawShapePts(stickPoly, 0.05);
        brush.noWash();

        brush.set("quill", PAL.woodWarm, 0.85);
        brush.line(x1 + nx * 2, y1 + ny * 2, x2 + nx * 0.8, y2 + ny * 0.8);

        const bx = lerp(x1, x2, 0.22);
        const by = lerp(y1, y2, 0.22);
        brush.set("glazeBand", PAL.goldBright, 0.72);
        brush.line(bx - nx * 7, by - ny * 7, bx + nx * 7, by + ny * 7);

        brush.set("quill", PAL.manganese, 0.95);
        brush.spline(stickPoly.concat([stickPoly[0]]), 0.04);
      }

      // Organic varied delicate ribbons fluttering right off each pair of lifting chopsticks!
      const tx = CX + (rInner + 22) * cos(ang);
      const ty = CY + (rInner + 22) * sin(ang);
      const tang = ang + 90;
      const cols = liftPalettes[idx];
      for (let k = 0; k < 4; k++) {
        const off = (k - 1.5) * 11 + random(-5, 5);
        const span = random(24, 48);
        const p1 = [tx + cos(tang) * -span + cos(ang) * off, ty + sin(tang) * -span + sin(ang) * off];
        const p2 = [tx + cos(ang) * (off + random(-8, 12)), ty + sin(ang) * (off + random(-8, 12))];
        const p3 = [tx + cos(tang) * (span * 0.9) + cos(ang) * (off + random(-12, 10)), ty + sin(tang) * (span * 0.9) + sin(ang) * (off + random(-12, 10))];
        resetBrush();
        brush.set("glazeBand", cols[k % cols.length], random(0.36, 0.56));
        brush.spline([p1, p2, p3], 0.55);
      }
    }
  }

  function drawWheelRingContours() {
    const rings = [
      { r: R_CHARGER, w: 1.35 },
      { r: 544, w: 0.85 },
      { r: 530, w: 1.0 },
      { r: R_RIM_OUT, w: 0.85 },
      { r: R_RIM_IN, w: 0.95 },
      { r: 409, w: 0.85 },
      { r: 396, w: 0.85 },
      { r: 391, w: 0.85 },
      { r: 378, w: 1.0 },
      { r: R_MED, w: 1.2 }
    ];
    resetBrush();
    brush.wiggle(0.8);
    for (const rg of rings) {
      brush.set("quill", PAL.manganese, rg.w);
      brush.arc(CX, CY, rg.r, 0, 124);
      brush.arc(CX, CY, rg.r, 120, 244);
      brush.arc(CX, CY, rg.r, 240, 362);
    }
    brush.noField();
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(8505);
    noiseSeed(8505);

    drawTerracottaTableCorners();
    drawTinWhitePlatterAndFiletti();
    drawRimFestiveGarlands();
    drawWheelRingContours();
    drawYeeSangVortex();
    drawSevenPairsOfChopsticks();

    resetBrush();
    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
