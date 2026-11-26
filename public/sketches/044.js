(function () {
  // 044 — Floating Paper Boats in the Longkang (Lumba Sampan Kertas di Longkang)
  // Style: Sosaku-Hanga Carved Woodgrain Block (Ref 004.js)

  const PAPER = "#F1E9D9";
  const COL = {
    water: "#7A6048", waterD: "#5C4532", waterL: "#B8935A",
    skyRef: "#8AB4CC", skyRefD: "#678FA8",
    moss: "#78846B", mossD: "#58634D", mossL: "#98A689",
    asphalt: "#6D7C8A", asphaltD: "#52606E",
    petal: "#D95F84", petalD: "#B54668",
    yellowBoat: "#ECD68A", yellowBoatD: "#C9B063",
    newsBoat: "#E5DFCF", newsBoatD: "#C4BCA8",
    slipBlue: "#2E6EA8", slipBlueD: "#1E4E7A",
    slipGreen: "#4D7A4E", slipGreenD: "#355936",
    seal: "#BF5346", sealD: "#983C32"
  };

  let wobSeed = 4.7;

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(RADIANS);
    brush.scaleBrushes(6);
  }

  function densify(pts, step) {
    const out = [];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
      const n = Math.max(1, Math.round(L / step));
      for (let k = 0; k < n; k++) out.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]);
    }
    return out;
  }

  function chaikin(pts, it) {
    let p = pts;
    for (let k = 0; k < it; k++) {
      const q = [];
      for (let i = 0; i < p.length; i++) {
        const a = p[i], b = p[(i + 1) % p.length];
        q.push([0.75 * a[0] + 0.25 * b[0], 0.75 * a[1] + 0.25 * b[1]]);
        q.push([0.25 * a[0] + 0.75 * b[0], 0.25 * a[1] + 0.75 * b[1]]);
      }
      p = q;
    }
    return p;
  }

  function wobble(pts, amt, f) {
    f = f || 0.018;
    wobSeed += 11.3;
    const s = wobSeed;
    return pts.map(p => [
      p[0] + amt * 2 * (noise(p[0] * f, p[1] * f, s) - 0.5) + random(-0.35, 0.35),
      p[1] + amt * 2 * (noise(p[0] * f + 37, p[1] * f + 37, s) - 0.5) + random(-0.35, 0.35)
    ]);
  }

  function carve(pts, amt, dens, ch) {
    return wobble(densify(chaikin(pts, ch === undefined ? 1 : ch), dens || 16), amt);
  }

  function offsetPoly(pts, d) {
    let A = 0;
    const n = pts.length;
    for (let i = 0; i < n; i++) {
      const a = pts[i], b = pts[(i + 1) % n];
      A += a[0] * b[1] - b[0] * a[1];
    }
    const sg = A >= 0 ? 1 : -1;
    const out = [];
    for (let i = 0; i < n; i++) {
      const a = pts[(i - 1 + n) % n], b = pts[(i + 1) % n];
      let tx = b[0] - a[0], ty = b[1] - a[1];
      const L = Math.hypot(tx, ty) || 1;
      tx /= L; ty /= L;
      out.push([pts[i][0] + sg * ty * d, pts[i][1] - sg * tx * d]);
    }
    return out;
  }

  function pip(x, y, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const xi = poly[i][0], yi = poly[i][1], xj = poly[j][0], yj = poly[j][1];
      if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
    }
    return inside;
  }

  function bbox(poly) {
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (const p of poly) {
      if (p[0] < x0) x0 = p[0]; if (p[0] > x1) x1 = p[0];
      if (p[1] < y0) y0 = p[1]; if (p[1] > y1) y1 = p[1];
    }
    return { x0, y0, x1, y1 };
  }

  function flat() {
    brush.noStroke();
    brush.noHatch();
    brush.noFill();
    brush.noWash();
    brush.noField();
  }

  function shape(poly) {
    brush.beginShape(0);
    for (const p of poly) brush.vertex(p[0], p[1]);
    brush.endShape(CLOSE);
  }

  function knock(poly, d) {
    flat();
    brush.wash(PAPER, 255);
    shape(wobble(offsetPoly(poly, d), 0.8));
    brush.noWash();
  }

  function grain(poly, col, o) {
    const bb = bbox(poly);
    const cx = (bb.x0 + bb.x1) / 2, cy = (bb.y0 + bb.y1) / 2;
    const R = Math.hypot(bb.x1 - bb.x0, bb.y1 - bb.y0) / 2 + 8;
    const ca = Math.cos(o.ang), sa = Math.sin(o.ang);
    flat();
    brush.set(o.brush, col, o.w);
    let v = -R;
    while (v < R) {
      let run = [];
      const flush = () => {
        if (run.length >= 3) brush.spline(run, 0.5);
        else if (run.length === 2) brush.line(run[0][0], run[0][1], run[1][0], run[1][1]);
        run = [];
      };
      for (let u = -R; u <= R; u += o.step) {
        const vv = v + o.amp * 2 * (noise(u * 0.004 + o.off, v * 0.012 + o.off) - 0.5);
        const x = cx + u * ca - vv * sa, y = cy + u * sa + vv * ca;
        let ok = pip(x, y, poly);
        if (ok && o.thr !== undefined) ok = noise(x * o.ps + o.moff, y * o.ps * 1.7 + o.moff, o.moff) > o.thr;
        if (ok && random() < o.skip) ok = false;
        if (ok) run.push([x, y]); else flush();
      }
      flush();
      v += o.gap * random(0.6, 1.45);
    }
    brush.noStroke();
  }

  function inkBlock(poly, col, dark, o) {
    o = o || {};
    flat();
    brush.wash(col, o.base === undefined ? 205 : o.base);
    shape(poly);
    brush.noWash();
    brush.fill(col, o.tex === undefined ? 65 : o.tex);
    brush.fillBleed(0.03);
    brush.fillTexture(0.65, 0.28);
    shape(poly);
    brush.noFill();
    const off = random(100);
    const gap = o.gap || 10, step = o.step || 14, amp = o.amp === undefined ? 10 : o.amp, ang = o.ang || 0;
    grain(poly, dark, { brush: "HB", w: o.gw || 0.95, gap, amp, ang, off, moff: off + 31, step, thr: 0.36, ps: 0.006, skip: 0.04 });
    grain(poly, PAPER, { brush: "cpencil", w: o.pw || 0.78, gap: gap * 0.72, amp, ang, off, moff: off + 77, step, thr: o.pthr === undefined ? 0.57 : o.pthr, ps: 0.005, skip: 0.08 });
    flat();
  }

  function gouge(x1, y1, x2, y2, w, bow) {
    bow = bow || 0;
    const n = 10, top = [], bot = [];
    const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1;
    const nx = -dy / L, ny = dx / L;
    const s0 = random(100);
    for (let i = 0; i <= n; i++) {
      const t = i / n, s = Math.sin(Math.PI * t);
      const cxp = x1 + dx * t + nx * bow * s + (noise(i * 0.5, s0) - 0.5) * 2.2;
      const cyp = y1 + dy * t + ny * bow * s + (noise(i * 0.5 + 9, s0) - 0.5) * 2.2;
      const h = (w / 2) * Math.pow(s, 0.6) * (0.75 + 0.45 * noise(i * 0.7, s0 + 5)) + 0.35;
      top.push([cxp + nx * h, cyp + ny * h]);
      bot.unshift([cxp - nx * h, cyp - ny * h]);
    }
    flat();
    brush.wash(PAPER, 255);
    shape(top.concat(bot));
    brush.noWash();
  }

  function xform(pts, cx, cy, sc, rot) {
    const ca = Math.cos(rot), sa = Math.sin(rot);
    return pts.map(([x, y]) => [cx + sc * (x * ca - y * sa), cy + sc * (x * sa + y * ca)]);
  }

  function drawOrigamiBoat(cx, cy, sc, rot, style) {
    const outerL = [[-125, 4], [-78, 52], [78, 52], [125, 4], [52, -4], [4, -92], [-46, -4]];
    const outer = carve(xform(outerL, cx, cy, sc, rot), 1.6, 12, 0);
    knock(outer, 7.5);

    const shPts = xform([[-118, 22], [-72, 72], [78, 72], [116, 22]], cx, cy, sc, rot);
    flat();
    brush.wash("#4F3B2A", 115);
    shape(wobble(densify(shPts, 14), 1.5));
    brush.noWash();

    const baseCol = style === "yellow" ? COL.yellowBoat : (style === "news" ? COL.newsBoat : "#FAF6EC");
    const shadeCol = style === "yellow" ? COL.yellowBoatD : (style === "news" ? COL.newsBoatD : "#DDD5C4");
    flat();
    brush.wash(baseCol, 255);
    shape(outer);
    brush.noWash();

    const sailSh = wobble(densify(xform([[-44, -4], [4, -88], [4, -4]], cx, cy, sc, rot), 10), 1.1);
    const hullFront = wobble(densify(xform([[-116, 8], [-74, 48], [74, 48], [116, 8], [4, 24]], cx, cy, sc, rot), 10), 1.1);
    const innerHollow = wobble(densify(xform([[-88, 6], [-45, -2], [48, -2], [88, 6], [4, 18]], cx, cy, sc, rot), 10), 0.9);
    brush.wash(shadeCol, 155); shape(sailSh);
    brush.wash(shadeCol, 115); shape(hullFront);
    brush.wash("#8C7D68", 95); shape(innerHollow);
    brush.noWash();

    flat();
    if (style === "notebook") {
      brush.set("HB", "#5E92C4", 0.72);
      for (let y = -58; y <= 38; y += 15) {
        const hw = y < 0 ? Math.max(10, 44 * (1 - (-y / 88))) : Math.max(25, 108 - y * 0.7);
        const p1 = xform([[-hw, y]], cx, cy, sc, rot)[0];
        const p2 = xform([[hw, y]], cx, cy, sc, rot)[0];
        brush.line(p1[0], p1[1], p2[0], p2[1]);
      }
      brush.set("HB", "#C94E5A", 0.85);
      const m1 = xform([[-24, -44]], cx, cy, sc, rot)[0];
      const m2 = xform([[-24, 46]], cx, cy, sc, rot)[0];
      brush.line(m1[0], m1[1], m2[0], m2[1]);
    } else if (style === "news") {
      brush.set("HB", "#6A655C", 0.65);
      for (let y = -48; y <= 36; y += 11) {
        const p1 = xform([[-36, y]], cx, cy, sc, rot)[0];
        const p2 = xform([[-4, y]], cx, cy, sc, rot)[0];
        const p3 = xform([[8, y]], cx, cy, sc, rot)[0];
        const p4 = xform([[44, y]], cx, cy, sc, rot)[0];
        if (y > -20) { brush.line(p1[0], p1[1], p2[0], p2[1]); brush.line(p3[0], p3[1], p4[0], p4[1]); }
        else brush.line((p1[0] + p3[0]) * 0.5, (p1[1] + p3[1]) * 0.5, p4[0], p4[1]);
      }
    } else {
      grain(outer, COL.yellowBoatD, { brush: "HB", w: 0.7, gap: 8, amp: 4, ang: rot, off: 22, moff: 55, step: 10, thr: 0.42, ps: 0.01, skip: 0.06 });
    }

    brush.set("HB", "#4B3F33", 1.15);
    const creases = [
      [[4, -90], [4, 18]], [[-122, 4], [4, 22]], [[122, 4], [4, 22]],
      [[-122, 4], [-76, 50]], [[-76, 50], [76, 50]], [[76, 50], [122, 4]],
      [[-45, -4], [4, -90]], [[4, -90], [50, -4]]
    ];
    for (const seg of creases) {
      const tp = xform(seg, cx, cy, sc, rot);
      brush.line(tp[0][0], tp[0][1], tp[1][0], tp[1][1]);
    }

    const w1a = xform([[-132, 10]], cx, cy, sc, rot)[0], w1b = xform([[-198, -28]], cx, cy, sc, rot)[0];
    const w2a = xform([[-128, 22]], cx, cy, sc, rot)[0], w2b = xform([[-192, 64]], cx, cy, sc, rot)[0];
    const bowA = xform([[132, -8]], cx, cy, sc, rot)[0], bowB = xform([[142, 24]], cx, cy, sc, rot)[0];
    gouge(w1a[0], w1a[1], w1b[0], w1b[1], 4.8 * sc, -7);
    gouge(w2a[0], w2a[1], w2b[0], w2b[1], 4.8 * sc, 7);
    gouge(bowA[0], bowA[1], bowB[0], bowB[1], 4.2 * sc, 6);
  }

  // Ergonomic left/right rubber Selipar Jepun with curved arch, rubber edge sole & shadow!
  function drawSlipper(cx, cy, sc, rot, mirrorY, strapCol, strapDark) {
    const m = mirrorY ? -1 : 1;
    // Asymmetric anatomical flip-flop footprint (wider rounded toe, gently pinched arch, narrower heel!)
    const soleL = [
      [-60, -14 * m], [-34, -18 * m], [-2, -16 * m], [30, -27 * m], [56, -24 * m],
      [68, -6 * m], [64, 15 * m], [40, 26 * m], [6, 23 * m], [-26, 20 * m],
      [-55, 16 * m], [-66, 2 * m]
    ];
    const sole = carve(xform(soleL, cx, cy, sc, rot), 1.1, 10, 1);
    const sh = xform(soleL, cx + 6, cy + 7, sc, rot);
    knock(sole, 5.5);

    // Subtle grounding contact shadow beside slipper
    flat();
    brush.wash("#3E4A52", 110);
    shape(wobble(densify(sh, 10), 0.9));
    brush.noWash();

    // Thick colored rubber outsole rim peeking underneath white top deck
    const rim = carve(xform(soleL, cx + 2, cy + 3, sc * 1.02, rot), 1.0, 10, 1);
    brush.wash(strapDark, 225);
    shape(rim);
    // Crisp iconic white Selipar Jepun foam deck
    brush.wash("#FAF6EE", 255);
    shape(sole);
    brush.noWash();

    // Subtle textured heel/toe footbed groove
    const inner = carve(xform(soleL.map(([x, y]) => [x * 0.85, y * 0.78]), cx, cy, sc, rot), 0.8, 10, 1);
    inkBlock(inner, "#E8E2CE", "#C8C0A8", { ang: rot, gap: 7, step: 9, amp: 2, base: 120, tex: 30 });

    // Curved rubber Y-strap with central toe-post plug!
    const strapA = wobble(densify(xform([[34, 4 * m], [12, -14 * m], [-12, -20 * m], [-16, -12 * m], [10, -4 * m], [28, 8 * m]], cx, cy, sc, rot), 7), 0.6);
    const strapB = wobble(densify(xform([[34, 4 * m], [12, 18 * m], [-14, 21 * m], [-18, 12 * m], [8, 10 * m], [28, 0]], cx, cy, sc, rot), 7), 0.6);
    inkBlock(strapA, strapCol, strapDark, { ang: rot + 0.3, gap: 5, step: 6, amp: 2, base: 235 });
    inkBlock(strapB, strapCol, strapDark, { ang: rot - 0.3, gap: 5, step: 6, amp: 2, base: 235 });
    // Little round toe-peg knot
    const peg = xform([[32, 4 * m]], cx, cy, sc, rot)[0];
    brush.wash(strapDark, 245);
    brush.circle(peg[0], peg[1], 5.2 * sc, 0.2);
    brush.noWash();
    brush.set("HB", "#3F3830", 0.95);
    shape(sole);
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(4408);
    noiseSeed(4408);
    background(PAPER);

    const blockOuter = wobble(densify([[64, 64], [1136, 62], [1138, 1068], [62, 1070]], 38), 4.0, 0.012);

    // 1. RUSHING LONGKANG WATER CHANNEL
    inkBlock(blockOuter, COL.water, COL.waterD, { ang: -0.58, gap: 11, step: 15, amp: 16, base: 215, tex: 75 });
    const ochreBand = carve([[68, 720], [835, 66], [1132, 66], [1132, 235], [220, 1064], [68, 1064]], 4.0, 26, 1);
    inkBlock(ochreBand, COL.waterL, COL.water, { ang: -0.62, gap: 11, step: 15, amp: 14, base: 145, tex: 55 });

    const skyPatch1 = carve([[245, 765], [765, 295], [965, 385], [445, 890]], 3.8, 22, 1);
    const skyPatch2 = carve([[740, 155], [1050, 88], [1095, 225], [820, 315]], 3.2, 20, 1);
    const skyPatch3 = carve([[95, 885], [295, 775], [385, 965], [140, 1045]], 3.2, 20, 1);
    inkBlock(skyPatch1, COL.skyRef, COL.skyRefD, { ang: -0.60, gap: 10, step: 14, amp: 15, base: 175, tex: 50 });
    inkBlock(skyPatch2, COL.skyRef, COL.skyRefD, { ang: -0.58, gap: 10, step: 14, amp: 12, base: 165, tex: 45 });
    inkBlock(skyPatch3, COL.skyRef, COL.skyRefD, { ang: -0.62, gap: 10, step: 14, amp: 12, base: 165, tex: 45 });

    // 2. MOSSY WET CONCRETE LONGKANG KERBS
    const kerbUL = carve([[64, 64], [790, 62], [68, 742]], 3.2, 24, 0);
    const tarmacUL = carve([[64, 64], [608, 62], [66, 575]], 2.8, 24, 0);
    knock(kerbUL, 6.5);
    inkBlock(kerbUL, COL.moss, COL.mossD, { ang: -0.64, gap: 10, step: 14, amp: 10, base: 215 });
    knock(tarmacUL, 5.5);
    inkBlock(tarmacUL, COL.asphalt, COL.asphaltD, { ang: -0.64, gap: 10, step: 14, amp: 9, base: 210 });

    const kerbLR = carve([[1136, 385], [1138, 1068], [418, 1070]], 3.2, 24, 0);
    const mossLR = carve([[1136, 565], [1138, 1068], [620, 1070]], 2.8, 24, 0);
    knock(kerbLR, 6.5);
    inkBlock(kerbLR, COL.moss, COL.mossD, { ang: -0.62, gap: 10, step: 14, amp: 10, base: 215 });
    knock(mossLR, 5.5);
    inkBlock(mossLR, COL.mossL, COL.mossD, { ang: -0.62, gap: 9, step: 13, amp: 9, base: 205 });

    gouge(205, 445, 290, 520, 5.0, 0);
    gouge(430, 232, 512, 308, 5.0, 0);
    gouge(715, 815, 800, 895, 5.0, 0);
    gouge(925, 610, 1015, 690, 5.0, 0);

    // 3. GOUGED WATER RIPPLES
    for (let i = 0; i < 34; i++) {
      const t = random(0.08, 0.94);
      const baseX = lerp(985, 165, t), baseY = lerp(165, 955, t);
      const off = random(-155, 155);
      const cx = baseX + off * 0.7, cy = baseY + off * 0.7;
      if (cx < 95 || cx > 1095 || cy < 95 || cy > 1035) continue;
      if (cx + cy < 785 || cx + cy > 1475) continue;
      const L = random(38, 105), ang = -0.76 + random(-0.14, 0.14);
      gouge(cx, cy, cx + Math.cos(ang) * L, cy + Math.sin(ang) * L, random(3.2, 6.2), random(-7, 7));
    }

    // 4. FALLEN BOUGAINVILLEA PETALS
    const petals = [
      [195, 540, 16, 0.4], [240, 495, 13, 1.2], [358, 372, 15, -0.5],
      [485, 260, 14, 0.8], [860, 745, 17, 0.3], [795, 815, 14, 1.4],
      [965, 645, 15, -0.6], [640, 945, 16, 0.9], [462, 682, 12, 0.2], [818, 340, 13, -0.4]
    ];
    for (const [px, py, r, rot] of petals) {
      const pPts = carve(xform([[-r, -r * 0.5], [0, -r * 0.95], [r, -r * 0.2], [r * 0.4, r * 0.85], [-r * 0.6, r * 0.6]], px, py, 1, rot), 0.8, 8, 1);
      knock(pPts, 3.0);
      inkBlock(pPts, COL.petal, COL.petalD, { ang: rot, gap: 5, step: 6, amp: 2, base: 225, tex: 40 });
    }

    // 5. THREE RACING ORIGAMI PAPER BOATS
    drawOrigamiBoat(815, 315, 0.88, -0.68, "news");
    drawOrigamiBoat(565, 555, 1.24, -0.76, "notebook");
    drawOrigamiBoat(338, 795, 1.02, -0.72, "yellow");

    // 6. TWO ANATOMICAL PAIRS OF MALAYSIAN SELIPAR JEPUN LEFT BY THE KERB!
    drawSlipper(182, 312, 1.12, 0.66, false, COL.slipBlue, COL.slipBlueD);
    drawSlipper(262, 232, 1.12, 0.84, true, COL.slipBlue, COL.slipBlueD);

    drawSlipper(392, 170, 0.98, 1.04, false, COL.slipGreen, COL.slipGreenD);
    drawSlipper(482, 148, 0.98, 1.20, true, COL.slipGreen, COL.slipGreenD);

    // Trim print margins cleanly
    flat();
    brush.wash(PAPER, 255);
    brush.rect(0, 0, 1200, 62, "corner");
    brush.rect(0, 1070, 1200, 130, "corner");
    brush.rect(0, 0, 62, 1200, "corner");
    brush.rect(1138, 0, 62, 1200, "corner");
    brush.noWash();

    // 7. RED WOODBLOCK SEAL & EDITION MARK
    const seal = wobble(densify([[1076, 1098], [1114, 1097], [1115, 1136], [1075, 1137]], 9), 1.3);
    inkBlock(seal, COL.seal, COL.sealD, { ang: 0.1, gap: 4.5, step: 5, amp: 2, base: 205 });
    gouge(1084, 1121, 1106, 1121, 3.2, 2);
    gouge(1095, 1106, 1095, 1121, 2.8, 0);
    gouge(1087, 1114, 1103, 1114, 2.6, -2);

    flat();
    brush.set("HB", "#7D766A", 1.05);
    brush.line(80, 1104, 72, 1120); brush.line(72, 1120, 88, 1120); brush.line(83, 1104, 83, 1129);
    brush.line(101, 1104, 93, 1120); brush.line(93, 1120, 109, 1120); brush.line(104, 1104, 104, 1129);
    brush.line(116, 1130, 128, 1104);
    brush.spline([[146, 1105], [136, 1105], [135, 1116], [145, 1116], [147, 1124], [137, 1129]], 0.45);
    brush.spline([[158, 1105], [166, 1110], [166, 1124], [158, 1129], [152, 1124], [152, 1110], [158, 1105]], 0.5);
    brush.spline([
      [920, 1124], [934, 1108], [944, 1126], [958, 1111], [972, 1124],
      [988, 1115], [1004, 1123], [1022, 1113], [1044, 1121], [1062, 1116]
    ], 0.6);

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
