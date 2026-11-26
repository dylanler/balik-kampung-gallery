// Scene 059: The Kacang Putih Pushcart (Kereta Tolak Kacang Putih)
// Style: Mehndi Henna Filigree & Brass Tracery (ref 068)
(function () {
  const COL_INK_DARK = "#36100A";
  const COL_MAHOGANY = "#4E180F";
  const COL_HENNA = "#752614";
  const COL_RUST = "#9C3B1A";
  const COL_ORANGE = "#BC5324";
  const COL_SANDAL = "#ECD7BA";
  const COL_GOLD = "#F2B844";
  const CX = 600;

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);

    brush.add("hennaHair", {
      type: "default", weight: 1.35, scatter: 0.12, sharpness: 0.9,
      grain: 3, opacity: 215, spacing: 0.25, pressure: [0.85, 1.0, 0.85], rotate: "none", noise: 0.2
    });
    brush.add("hennaFine", {
      type: "default", weight: 2.35, scatter: 0.14, sharpness: 0.9,
      grain: 3, opacity: 230, spacing: 0.24, pressure: [0.82, 1.12, 0.8], rotate: "none", noise: 0.18
    });
    brush.add("hennaMed", {
      type: "default", weight: 3.5, scatter: 0.16, sharpness: 0.9,
      grain: 3, opacity: 238, spacing: 0.22, pressure: [0.85, 1.15, 0.8], rotate: "none", noise: 0.16
    });
    brush.add("hennaSwell", {
      type: "default", weight: 4.8, scatter: 0.14, sharpness: 0.92,
      grain: 3, opacity: 240, spacing: 0.2, pressure: (t) => 0.22 + 1.55 * Math.pow(t, 2.2), rotate: "none", noise: 0.14
    });
    brush.add("hennaLeaf", {
      type: "default", weight: 5.8, scatter: 0.15, sharpness: 0.92,
      grain: 3, opacity: 240, spacing: 0.2, pressure: (t) => 0.22 + 1.35 * Math.sin(t * Math.PI), rotate: "none", noise: 0.14
    });
    brush.add("hennaBold", {
      type: "default", weight: 6.2, scatter: 0.18, sharpness: 0.92,
      grain: 3, opacity: 245, spacing: 0.22, pressure: [0.9, 1.05, 0.9], rotate: "none", noise: 0.15
    });
  }

  function safeSpline(pts, curvature = 0.3) {
    if (!pts || pts.length < 2) return;
    const clean = [pts[0]];
    for (let i = 1; i < pts.length; i++) {
      const prev = clean[clean.length - 1];
      if (dist(prev[0], prev[1], pts[i][0], pts[i][1]) > 0.8) clean.push(pts[i]);
    }
    if (clean.length < 2) return;
    if (clean.length === 2) brush.line(clean[0][0], clean[0][1], clean[1][0], clean[1][1]);
    else brush.spline(clean, curvature);
  }

  function washPoly(pts, col, opacity = 240) {
    if (!pts || pts.length < 3) return;
    brush.noStroke();
    brush.noFill();
    brush.noHatch();
    brush.wash(col, opacity);
    brush.beginShape(0);
    let prev = null;
    for (const p of pts) {
      if (!prev || dist(prev[0], prev[1], p[0], p[1]) > 0.6) {
        brush.vertex(p[0], p[1]);
        prev = p;
      }
    }
    brush.endShape(CLOSE);
    brush.noWash();
  }

  function hennaDot(x, y, r, col, opacity = 242) {
    brush.noStroke();
    brush.noFill();
    brush.wash(col, opacity);
    brush.circle(x, y, r, 0.12);
    brush.noWash();
  }

  function dropStroke(x1, y1, x2, y2, col, weight = 1.0) {
    brush.noFill();
    brush.noWash();
    brush.set("hennaSwell", col, weight);
    safeSpline([[x1, y1], [lerp(x1, x2, 0.5), lerp(y1, y2, 0.5)], [x2, y2]], 0.35);
    hennaDot(x2, y2, 2.0 * weight + 1.0, col, 240);
  }

  function hennaLeafStroke(x, y, ang, len, col) {
    const tipX = x + cos(ang) * len;
    const tipY = y + sin(ang) * len;
    const px = -sin(ang) * len * 0.14;
    const py = cos(ang) * len * 0.14;
    brush.noFill();
    brush.noWash();
    brush.set("hennaLeaf", col, constrain(len / 28, 0.65, 1.3));
    safeSpline([[x, y], [lerp(x, tipX, 0.38) + px, lerp(y, tipY, 0.38) + py], [tipX, tipY]], 0.45);
    hennaDot(tipX + cos(ang) * 5, tipY + sin(ang) * 5, 2.2, COL_RUST, 235);
  }

  function hennaSpiral(cx, cy, startR, endR, turns, startAng, dir, col, weight = 0.88) {
    const steps = Math.max(18, Math.floor(turns * 22));
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const a = startAng + dir * t * turns * 360;
      const r = lerp(startR, endR, t);
      pts.push([cx + cos(a) * r, cy + sin(a) * r, lerp(0.55, 1.25, t)]);
    }
    brush.noFill();
    brush.noWash();
    brush.set("hennaFine", col, weight);
    safeSpline(pts, 0.45);
  }

  function drawPaisley(cx, cy, sc, angDeg, dir) {
    // Celebratory Indian-heritage Mehndi Paisley motif for arch spandrels!
    push();
    translate(cx, cy);
    rotate(angDeg);
    scale(dir, 1);
    const pts = [
      [0, -48 * sc], [32 * sc, -26 * sc], [38 * sc, 12 * sc],
      [18 * sc, 44 * sc], [-18 * sc, 44 * sc], [-38 * sc, 14 * sc],
      [-28 * sc, -18 * sc], [-4 * sc, -34 * sc], [10 * sc, -52 * sc]
    ];
    washPoly(pts, COL_SANDAL, 175);
    brush.set("hennaMed", COL_INK_DARK, 0.88);
    safeSpline([...pts, pts[0]], 0.45);
    hennaSpiral(0, 12 * sc, 4, 24 * sc, 2.2, 0, 1, COL_HENNA, 0.85);
    for (let a = 0; a < 360; a += 45) {
      hennaDot(cos(a) * 32 * sc, 10 * sc + sin(a) * 28 * sc, 2.4, COL_ORANGE, 235);
    }
    pop();
  }

  function drawScallopStrip(pts, radius, sideSign, col, dotCol = null) {
    brush.noFill();
    brush.noWash();
    const resampled = [pts[0]];
    let accum = 0;
    const stepDist = radius * 1.95;
    for (let i = 1; i < pts.length; i++) {
      const prev = resampled[resampled.length - 1];
      accum += dist(prev[0], prev[1], pts[i][0], pts[i][1]);
      if (accum >= stepDist) {
        resampled.push(pts[i]);
        accum = 0;
      }
    }
    brush.set("hennaHair", col, 0.95);
    for (let i = 0; i < resampled.length - 1; i++) {
      const p1 = resampled[i], p2 = resampled[i + 1];
      const mx = (p1[0] + p2[0]) * 0.5, my = (p1[1] + p2[1]) * 0.5;
      const dx = p2[0] - p1[0], dy = p2[1] - p1[1], d = Math.hypot(dx, dy) || 1;
      const nx = (-dy / d) * sideSign, ny = (dx / d) * sideSign;
      const h = Math.min(radius, d * 0.58);
      safeSpline([
        p1,
        [lerp(p1[0], mx, 0.55) + nx * h * 0.82, lerp(p1[1], my, 0.55) + ny * h * 0.82],
        [mx + nx * h, my + ny * h],
        [lerp(mx, p2[0], 0.45) + nx * h * 0.82, lerp(my, p2[1], 0.45) + ny * h * 0.82],
        p2
      ], 0.4);
      if (dotCol) hennaDot(mx + nx * (h + 4.5), my + ny * (h + 4.5), 1.9, dotCol, 232);
    }
  }

  function evalArchHalf(t, cx, springY, halfW, apexY) {
    const h = springY - apexY, u = 1 - t;
    return [
      u * u * u * (cx - halfW) + 3 * u * u * t * (cx - halfW) + 3 * u * t * t * (cx - halfW * 0.28) + t * t * t * cx,
      u * u * u * springY + 3 * u * u * t * (springY - h * 0.62) + 3 * u * t * t * (apexY + h * 0.11) + t * t * t * apexY
    ];
  }

  function buildCuspedArch(cx, springY, halfW, apexY, cuspsPerSide = 5, cuspDepth = 20, samplesPerCusp = 8) {
    const leftPts = [], leftCusps = [], leftLobes = [];
    const total = cuspsPerSide * samplesPerCusp;
    for (let i = 0; i <= total; i++) {
      const t = i / total;
      const base = evalArchHalf(t, cx, springY, halfW, apexY);
      const b1 = evalArchHalf(Math.max(0, t - 0.005), cx, springY, halfW, apexY);
      const b2 = evalArchHalf(Math.min(1, t + 0.005), cx, springY, halfW, apexY);
      const tlen = Math.hypot(b2[0] - b1[0], b2[1] - b1[1]) || 1;
      const nx = (b2[1] - b1[1]) / tlen, ny = -(b2[0] - b1[0]) / tlen;
      const u = (i % samplesPerCusp) / samplesPerCusp;
      const isCusp = i % samplesPerCusp === 0;
      const taper = t > 0.9 ? lerp(1, 0.35, (t - 0.9) / 0.1) : 1;
      const lobe = isCusp ? 0 : Math.pow(Math.sin(u * Math.PI), 0.72) * cuspDepth * taper;
      const pt = [base[0] + nx * lobe, base[1] + ny * lobe];
      leftPts.push(pt);
      if (isCusp && i > 0 && i < total) leftCusps.push({ x: pt[0], y: pt[1] });
      if (i % samplesPerCusp === Math.floor(samplesPerCusp / 2)) leftLobes.push({ x: pt[0], y: pt[1], nx, ny });
    }
    const pts = leftPts.slice();
    for (let i = leftPts.length - 2; i >= 0; i--) pts.push([2 * cx - leftPts[i][0], leftPts[i][1]]);
    const cusps = leftCusps.slice();
    cusps.push({ x: cx, y: apexY });
    for (let i = leftCusps.length - 1; i >= 0; i--) cusps.push({ x: 2 * cx - leftCusps[i].x, y: leftCusps[i].y });
    const lobes = leftLobes.slice();
    for (let i = leftLobes.length - 1; i >= 0; i--) lobes.push({ x: 2 * cx - leftLobes[i].x, y: leftLobes[i].y, nx: -leftLobes[i].nx, ny: leftLobes[i].ny });
    return { pts, cusps, lobes };
  }

  function drawMandalaWheel(cx, cy, R) {
    brush.noStroke();
    brush.wash(COL_MAHOGANY, 248); brush.circle(cx, cy, R, 0.03);
    brush.wash(COL_SANDAL, 248); brush.circle(cx, cy, R * 0.84, 0.03);
    brush.noWash();

    for (let a = 0; a < 360; a += 12) {
      hennaDot(cx + cos(a) * (R * 0.92), cy + sin(a) * (R * 0.92), a % 24 === 0 ? 3.2 : 1.8, COL_SANDAL, 238);
    }
    brush.set("hennaMed", COL_INK_DARK, 0.9); brush.circle(cx, cy, R, 0.03);
    brush.set("hennaFine", COL_HENNA, 0.85); brush.circle(cx, cy, R * 0.83, 0.03); brush.circle(cx, cy, R * 0.56, 0.03);
    // Scalloped inner ring petals!
    for (let i = 0; i < 16; i++) {
      const a = i * 22.5;
      brush.set("hennaHair", i % 2 === 0 ? COL_INK_DARK : COL_RUST, 0.85);
      brush.line(cx + cos(a) * (R * 0.2), cy + sin(a) * (R * 0.2), cx + cos(a) * (R * 0.82), cy + sin(a) * (R * 0.82));
      if (i % 2 === 0) {
        dropStroke(cx + cos(a) * (R * 0.26), cy + sin(a) * (R * 0.26), cx + cos(a) * (R * 0.52), cy + sin(a) * (R * 0.52), COL_HENNA, 0.68);
        hennaDot(cx + cos(a) * (R * 0.72), cy + sin(a) * (R * 0.72), 2.8, COL_RUST, 235);
      } else {
        hennaDot(cx + cos(a) * (R * 0.68), cy + sin(a) * (R * 0.68), 3.6, COL_ORANGE, 235);
      }
    }
    brush.noStroke();
    brush.wash(COL_MAHOGANY, 248); brush.circle(cx, cy, R * 0.2, 0.05);
    brush.wash(COL_GOLD, 235); brush.circle(cx, cy, R * 0.1, 0.04);
    brush.noWash();
  }

  function drawNewspaperCone(bx, by, tipX, tipY, spreadW) {
    const dx = tipX - bx, dy = tipY - by, len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len, ny = dx / len;
    const L = [bx + nx * spreadW, by + ny * spreadW];
    const R = [bx - nx * spreadW, by - ny * spreadW];
    for (let i = -2; i <= 2; i++) {
      const px = bx + nx * (i * spreadW * 0.34) - (dx / len) * (9 + (2 - abs(i)) * 4.5);
      const py = by + ny * (i * spreadW * 0.34) - (dy / len) * (9 + (2 - abs(i)) * 4.5);
      hennaDot(px, py, 6.5, i % 2 === 0 ? COL_ORANGE : COL_HENNA, 238);
    }
    washPoly([L, R, [tipX, tipY]], "#F6E8CC", 250);
    brush.set("hennaHair", COL_RUST, 0.65);
    for (let t = 0.18; t <= 0.78; t += 0.15) {
      const p1 = [lerp(L[0], tipX, t), lerp(L[1], tipY, t)];
      const p2 = [lerp(R[0], tipX, t), lerp(R[1], tipY, t)];
      brush.line(lerp(p1[0], p2[0], 0.12), lerp(p1[1], p2[1], 0.12), lerp(p1[0], p2[0], 0.88), lerp(p1[1], p2[1], 0.88));
    }
    brush.set("hennaFine", COL_INK_DARK, 0.95);
    brush.line(L[0], L[1], tipX, tipY);
    brush.line(R[0], R[1], tipX, tipY);
    brush.line(L[0], L[1], R[0], R[1]);
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(59680);
    noiseSeed(59680);
    background(COL_SANDAL);
    brush.noField();

    // 1. RICH SANDALWOOD & DUSKY TWILIGHT VIOLET WASH GROUND (REF 068!)
    brush.noStroke();
    brush.fillBleed(0.46, "out");
    brush.fillTexture(0.55, 0.24);
    brush.fill("#E6C494", 86);
    brush.circle(600, 620, 560, 0.22);
    brush.fill("#D8A672", 62);
    brush.circle(250, 880, 380, 0.26);
    brush.circle(950, 860, 380, 0.26);

    // Rich dusky twilight plum-violet corner veils + dusk sky inside arch!
    brush.fill("#5B3F56", 78);
    brush.circle(135, 130, 330, 0.28);
    brush.circle(1065, 130, 330, 0.28);
    brush.fill("#694D61", 56);
    brush.circle(110, 1080, 260, 0.28);
    brush.circle(1090, 1080, 260, 0.28);

    // Deeper dusk twilight sky glowing inside the Jharokha arch opening!
    brush.fill("#453552", 125);
    brush.fillBleed(0.32, "in");
    brush.circle(600, 325, 345, 0.2);
    brush.fill("#8E5766", 92);
    brush.fillBleed(0.4, "out");
    brush.rect(600, 445, 650, 210, "center");
    // Radiant golden incandescent bulb halo pouring out from the snack box!
    brush.fill("#F2B844", 125);
    brush.circle(600, 575, 290, 0.2);
    brush.fill("#FCE4A8", 135);
    brush.circle(600, 575, 200, 0.18);
    brush.noFill();

    // 2. TWILIGHT CRESCENT MOON & CELEBRATORY STARBURSTS IN UPPER DUSK SKY
    const mx = 420, my = 264, mr = 27;
    const mOut = [], mIn = [];
    for (let a = -68; a <= 152; a += 14) mOut.push([mx + cos(a) * mr, my + sin(a) * mr]);
    for (let a = 148; a >= -64; a -= 14) mIn.push([mx + 11 + cos(a) * mr * 0.84, my - 7 + sin(a) * mr * 0.84]);
    washPoly(mOut.concat(mIn), "#FAF0D8", 232);
    brush.set("hennaFine", COL_RUST, 0.85);
    safeSpline(mOut, 0.3);
    for (let a = -80; a <= 170; a += 24) hennaDot(mx + cos(a) * (mr + 10), my + sin(a) * (mr + 10), 2.0, COL_ORANGE, 230);

    for (const [sx, sy, sr] of [[600, 214, 17], [776, 262, 14], [696, 306, 10], [502, 308, 10], [335, 345, 11], [865, 345, 11]]) {
      hennaDot(sx, sy, 3.0, "#FAF0D8", 235);
      for (let i = 0; i < 8; i++) {
        const a = i * 45;
        dropStroke(sx + cos(a) * 3, sy + sin(a) * 3, sx + cos(a) * (i % 2 ? sr * 0.6 : sr), sy + sin(a) * (i % 2 ? sr * 0.6 : sr), COL_ORANGE, 0.48);
      }
    }

    // 3. EXQUISITE MEHNDI SPANDREL PAISLEYS & TRAILING VINES IN UPPER CORNERS!
    drawPaisley(194, 174, 1.08, -28, 1);
    drawPaisley(1006, 174, 1.08, 28, -1);
    drawPaisley(172, 310, 0.72, -52, 1);
    drawPaisley(1028, 310, 0.72, 52, -1);
    // Spiraling filigree vine tendrils filling upper spandrel space
    for (const side of [-1, 1]) {
      const vx = CX + side * 315;
      hennaSpiral(vx, 128, 3, 24, 2.0, 0, side, COL_HENNA, 0.85);
      hennaLeafStroke(CX + side * 365, 112, side === 1 ? 155 : 25, 34, COL_HENNA);
      hennaLeafStroke(CX + side * 448, 242, side === 1 ? 125 : 55, 36, COL_RUST);
      hennaSpiral(CX + side * 468, 378, 3, 22, 1.8, 0, -side, COL_RUST, 0.82);
    }

    // 4. LAYERED SCALLOPED ARCHITECTURAL JHAROKHA ARCH FRAME!
    const springY = 475;
    const archIn = buildCuspedArch(CX, springY, 415, 148, 5, 20, 8);
    const archMid = buildCuspedArch(CX, springY, 448, 114, 5, 20, 8);
    const archOut = buildCuspedArch(CX, springY, 474, 90, 5, 19, 8);

    // Solid mahogany cusped band + reserved sandalwood beads
    washPoly(archMid.pts.concat(archOut.pts.slice().reverse()), COL_MAHOGANY, 246);
    for (let i = 3; i < archMid.pts.length - 3; i += 4) {
      const p1 = archMid.pts[i], p2 = archOut.pts[i];
      hennaDot((p1[0] + p2[0]) * 0.5, (p1[1] + p2[1]) * 0.5, i % 8 === 3 ? 3.2 : 1.9, COL_SANDAL, 235);
    }

    // Miniature lotus-triad lace filigree inside EVERY scalloped arch lobe!
    for (let i = 0; i < archIn.lobes.length; i++) {
      const lb1 = archIn.lobes[i], lb2 = archMid.lobes[i];
      const mx2 = (lb1.x + lb2.x) * 0.5, my2 = (lb1.y + lb2.y) * 0.5;
      const ang = atan2(lb2.ny, lb2.nx);
      dropStroke(lb1.x + lb1.nx * 3, lb1.y + lb1.ny * 3, mx2 + lb1.nx * 10, my2 + lb1.ny * 10, COL_HENNA, 0.65);
      dropStroke(lb1.x + lb1.nx * 3, lb1.y + lb1.ny * 3, mx2 + cos(ang - 34) * 12, my2 + sin(ang - 34) * 12, COL_RUST, 0.45);
      dropStroke(lb1.x + lb1.nx * 3, lb1.y + lb1.ny * 3, mx2 + cos(ang + 34) * 12, my2 + sin(ang + 34) * 12, COL_RUST, 0.45);
    }

    brush.noFill(); brush.noWash();
    brush.set("hennaBold", COL_INK_DARK, 0.88); safeSpline(archIn.pts, 0.14);
    brush.set("hennaMed", COL_INK_DARK, 0.9); safeSpline(archMid.pts, 0.14); safeSpline(archOut.pts, 0.14);
    drawScallopStrip(archOut.pts, 11, -1, COL_HENNA, COL_RUST);

    for (let i = 0; i < archIn.cusps.length; i++) {
      const c = archIn.cusps[i];
      const isApex = i === Math.floor(archIn.cusps.length / 2);
      const len = isApex ? 40 : 24;
      brush.set("hennaHair", COL_HENNA, 0.85);
      brush.line(c.x, c.y + 2, c.x, c.y + len * 0.65);
      dropStroke(c.x, c.y + len * 0.55, c.x, c.y + len, isApex ? COL_MAHOGANY : COL_RUST, 0.72);
    }

    // Ornate Jharokha side pilasters with trailing henna leaves & spirals
    for (const [x1, x2] of [[104, 152], [1048, 1096]]) {
      washPoly([[x1, springY], [x2, springY], [x2, 1052], [x1, 1052]], COL_SANDAL, 190);
      washPoly([[x1 + 10, springY], [x2 - 10, springY], [x2 - 10, 1052], [x1 + 10, 1052]], COL_MAHOGANY, 238);
      for (let y = springY + 18; y < 1040; y += 26) hennaDot((x1 + x2) * 0.5, y, 3.0, COL_SANDAL, 235);
      brush.set("hennaMed", COL_INK_DARK, 0.88);
      brush.line(x1, springY, x1, 1052); brush.line(x2, springY, x2, 1052);
      const dir = x1 < 600 ? 1 : -1;
      for (let y = 520; y < 1000; y += 64) {
        hennaLeafStroke(x1 < 600 ? x2 : x1, y, dir === 1 ? -28 : 208, 32, COL_HENNA);
        hennaSpiral((x1 < 600 ? x2 : x1) + dir * 22, y + 22, 12, 2, 1.3, 0, dir, COL_RUST, 0.75);
      }
    }

    // Top cornice bar & scalloped cresting + lower lace ground apron
    washPoly([[88, 66], [1112, 66], [1112, 82], [88, 82]], COL_MAHOGANY, 242);
    for (let x = 104; x <= 1096; x += 24) hennaDot(x, 74, 2.5, COL_SANDAL, 232);
    const topCrest = [];
    for (let x = 104; x <= 1096; x += 26) topCrest.push([x, 65]);
    drawScallopStrip(topCrest, 10, 1, COL_HENNA, COL_RUST);

    washPoly([[88, 1052], [1112, 1052], [1112, 1072], [88, 1072]], COL_MAHOGANY, 244);
    for (let x = 104; x <= 1096; x += 24) hennaDot(x, 1062, 2.6, COL_SANDAL, 232);
    const apronPts = [];
    for (let x = 108; x <= 1092; x += 26) apronPts.push([x, 1074]);
    drawScallopStrip(apronPts, 14, 1, COL_HENNA, COL_ORANGE);

    // 5. HERO KACANG PUTIH BICYCLE PUSHCART IN CELEBRATORY HENNA FILIGREE!
    const cartL = 292, cartR = 908, boxTop = 418, counterY = 742, chassisBot = 824;

    // Gentle heartwarming silhouette of the friendly Kacang Putih Uncle standing warmly beside the showcase bulb!
    const ux = 528, uy = 548;
    washPoly([[ux - 64, uy + 46], [ux - 54, uy - 10], [ux + 54, uy - 10], [ux + 64, uy + 46]], "#F5E4C8", 215);
    brush.set("hennaMed", COL_HENNA, 0.82);
    safeSpline([[ux - 62, uy + 44], [ux - 52, uy - 10], [ux - 22, uy - 24], [ux + 22, uy - 24], [ux + 52, uy - 10], [ux + 62, uy + 44]], 0.35);
    // Collar placket detail
    brush.set("hennaHair", COL_RUST, 0.8);
    brush.line(ux, uy - 22, ux, uy + 36);
    // Uncle's warm smiling head, white hair & mustache drawn clearly in henna filigree
    brush.noStroke(); brush.wash("#DFAF7E", 205); brush.circle(ux, uy - 54, 28, 0.08); brush.noWash();
    brush.set("hennaMed", COL_MAHOGANY, 0.85); brush.circle(ux, uy - 54, 28, 0.08);
    // White hair crown & kind curved mustache
    washPoly([[ux - 27, uy - 62], [ux - 16, uy - 82], [ux + 16, uy - 82], [ux + 27, uy - 62], [ux + 12, uy - 68], [ux - 12, uy - 68]], "#FAF2E2", 240);
    brush.set("hennaFine", COL_MAHOGANY, 0.88);
    safeSpline([[ux - 26, uy - 62], [ux - 14, uy - 82], [ux + 14, uy - 82], [ux + 26, uy - 62]], 0.45);
    safeSpline([[ux - 14, uy - 44], [ux, uy - 48], [ux + 14, uy - 44]], 0.45);
    safeSpline([[ux - 8, uy - 37], [ux, uy - 34], [ux + 8, uy - 37]], 0.45); // warm gentle smile!
    hennaDot(ux - 9, uy - 57, 2.6, COL_INK_DARK, 240);
    hennaDot(ux + 9, uy - 57, 2.6, COL_INK_DARK, 240);

    // Push-handles + kickstand
    brush.set("hennaBold", COL_INK_DARK, 1.05);
    safeSpline([[cartR, 748], [978, 742], [1018, 692], [1042, 668]], 0.4);
    brush.set("hennaMed", COL_HENNA, 0.9);
    safeSpline([[cartR, 766], [968, 760], [1004, 725]], 0.4);
    brush.set("hennaBold", COL_INK_DARK, 1.05);
    brush.line(350, chassisBot, 322, 1046);
    brush.line(322, 1046, 364, 1046);

    // Twin Spoked Bicycle Mandala Wheels!
    drawMandalaWheel(456, 932, 118);
    drawMandalaWheel(772, 932, 118);

    // Wooden pushcart chassis with mahogany diamond filigree + hanging brass bells!
    washPoly([[cartL - 12, counterY], [cartR + 12, counterY], [cartR + 12, chassisBot], [cartL - 12, chassisBot]], COL_MAHOGANY, 248);
    for (let x = cartL + 24; x <= cartR - 24; x += 48) {
      washPoly([[x, counterY + 18], [x + 16, counterY + 41], [x, counterY + 64], [x - 16, counterY + 41]], COL_SANDAL, 235);
      hennaDot(x, counterY + 41, 4.6, COL_ORANGE, 242);
    }
    brush.set("hennaBold", COL_INK_DARK, 1.0);
    brush.rect(cartL - 12, counterY, cartR - cartL + 24, chassisBot - counterY);

    // Illuminated Glass Showcase glowing warm amber-gold (transparent enough so Uncle shines softly behind glass!)
    washPoly([[cartL, boxTop], [cartR, boxTop], [cartR, counterY], [cartL, counterY]], "#F9E9C4", 125);

    // Glowing hanging incandescent showcase bulb offset cleanly to right of Uncle's smiling face!
    const bulbX = 672;
    brush.set("hennaMed", COL_INK_DARK, 0.9);
    brush.line(bulbX, boxTop, bulbX, boxTop + 34);
    brush.noStroke(); brush.wash("#FFF8DC", 252); brush.circle(bulbX, boxTop + 50, 18, 0.08); brush.noWash();
    brush.set("hennaFine", COL_ORANGE, 0.92); brush.circle(bulbX, boxTop + 50, 18, 0.08);
    for (let a = -15; a <= 195; a += 22) {
      dropStroke(bulbX + cos(a) * 24, boxTop + 50 + sin(a) * 24, bulbX + cos(a) * 56, boxTop + 50 + sin(a) * 56, COL_ORANGE, 0.54);
    }

    // 4 Compartmentalized Glass Snack Pyramids!
    const colXs = [cartL, cartL + 154, cartL + 308, cartL + 462, cartR];
    const shelfY = 594;

    // 1. Twisted Spiral Murukku Coils stacked high!
    for (const [mx2, my2, r] of [[340, 704, 29], [402, 706, 29], [372, 654, 29], [334, 636, 22], [416, 646, 24], [374, 616, 20]]) {
      washPoly(Array.from({ length: 12 }, (_, k) => [mx2 + cos(k * 30) * r, my2 + sin(k * 30) * r]), "#E4AA5A", 225);
      hennaSpiral(mx2, my2, 2, r * 0.92, 2.8, random(360), 1, COL_HENNA, 0.95);
    }
    // 2. Steamed Chickpeas (Kacang Putih) mound
    washPoly([[colXs[1] + 8, counterY - 4], [colXs[1] + 22, 634], [colXs[1] + 77, 610], [colXs[2] - 20, 636], [colXs[2] - 8, counterY - 4]], "#EBD09B", 235);
    for (let i = 0; i < 54; i++) {
      const px = random(colXs[1] + 18, colXs[2] - 18), py = random(626, counterY - 12);
      if (py < 612 + abs(px - (colXs[1] + 77)) * 0.42) continue;
      hennaDot(px, py, random(4.8, 7.2), i % 3 === 0 ? "#FAF0D6" : COL_RUST, 235);
      brush.set("hennaHair", COL_HENNA, 0.55); brush.circle(px, py, 5.5, 0.14);
    }
    // 3. Chili-Dusted Spicy Peas & Groundnuts
    washPoly([[colXs[2] + 8, counterY - 4], [colXs[2] + 22, 628], [colXs[2] + 77, 608], [colXs[3] - 20, 634], [colXs[3] - 8, counterY - 4]], "#D87436", 235);
    for (let i = 0; i < 56; i++) {
      const px = random(colXs[2] + 18, colXs[3] - 18), py = random(624, counterY - 12);
      if (py < 610 + abs(px - (colXs[2] + 77)) * 0.42) continue;
      hennaDot(px, py, random(4.6, 7.0), i % 2 === 0 ? COL_ORANGE : COL_MAHOGANY, 238);
    }
    // 4. Crispy Tapioca Chips & Pakoda!
    washPoly([[colXs[3] + 8, counterY - 4], [colXs[3] + 22, 636], [colXs[3] + 77, 614], [colXs[4] - 20, 638], [colXs[4] - 8, counterY - 4]], "#E6B666", 235);
    for (let i = 0; i < 28; i++) {
      const px = random(colXs[3] + 22, colXs[4] - 22), py = random(634, counterY - 16);
      brush.set("hennaFine", COL_HENNA, 0.8); brush.circle(px, py, random(9, 14), 0.25);
      hennaDot(px, py, 2.3, COL_RUST, 225);
    }

    // Upper Glass Shelf: Stacked Murukku Spirals & Gleaming Tin Scoop!
    for (const [mx2, my2, r] of [[342, 558, 25], [396, 560, 24], [452, 558, 22], [750, 558, 24], [804, 560, 24], [858, 558, 24]]) {
      washPoly(Array.from({ length: 10 }, (_, k) => [mx2 + cos(k * 36) * r, my2 + sin(k * 36) * r]), "#E6B466", 180);
      hennaSpiral(mx2, my2, 2, r, 2.5, random(360), -1, COL_RUST, 0.9);
    }
    washPoly([[614, 568], [680, 552], [688, 586], [620, 588]], "#D6BC9A", 242);
    brush.set("hennaMed", COL_INK_DARK, 0.88);
    safeSpline([[614, 568], [680, 552], [688, 586], [620, 588], [614, 568]], 0.1);
    brush.line(684, 570, 720, 562);

    // Showcase brass mullions + scalloped upper filigree trim
    brush.set("hennaBold", COL_INK_DARK, 0.98); brush.rect(cartL, boxTop, cartR - cartL, counterY - boxTop);
    brush.set("hennaMed", COL_MAHOGANY, 0.88); brush.line(cartL, shelfY, cartR, shelfY);
    for (let i = 1; i < 4; i++) brush.line(colXs[i], shelfY, colXs[i], counterY);

    // Scalloped filigree brass awning crest atop the glass showcase
    washPoly([[cartL - 18, boxTop - 22], [cartR + 18, boxTop - 22], [cartR + 18, boxTop], [cartL - 18, boxTop]], COL_MAHOGANY, 248);
    for (let x = cartL; x <= cartR; x += 26) hennaDot(x, boxTop - 11, 2.6, COL_SANDAL, 235);
    const roofPts = [];
    for (let x = cartL - 14; x <= cartR + 14; x += 24) roofPts.push([x, boxTop - 22]);
    drawScallopStrip(roofPts, 10, -1, COL_HENNA, COL_ORANGE);

    // Iconic Rolled Newspaper Cones standing proudly atop the pushcart roof!
    drawNewspaperCone(362, 314, 390, 398, 30);
    drawNewspaperCone(436, 300, 432, 398, 32);
    drawNewspaperCone(764, 300, 768, 398, 32);
    drawNewspaperCone(838, 314, 810, 398, 30);

    // Celebratory lotus finial crest at center roof
    dropStroke(CX, boxTop - 26, CX, boxTop - 80, COL_MAHOGANY, 1.08);
    dropStroke(CX - 14, boxTop - 26, CX - 44, boxTop - 64, COL_HENNA, 0.8);
    dropStroke(CX + 14, boxTop - 26, CX + 44, boxTop - 64, COL_HENNA, 0.8);

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
