(function () {
  // Scene 016: Afternoon Congkak on the Wooden Porch
  // Style: Graph-Paper Sowing-Loop Knot Diagram (inspired by BrushArena ref 075.js)

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);

    // Whisper-translucent archival highlighter markers (exact spirit of ref 075.js!)
    brush.add("traceMarker", {
      type: "marker",
      weight: 9.5,
      scatter: 0.04,
      opacity: 10,
      spacing: 0.3,
      pressure: [1.0, 1.0],
      markerTip: false,
      noise: 0.03
    });

    brush.add("rustMarker", {
      type: "marker",
      weight: 10.5,
      scatter: 0.04,
      opacity: 15,
      spacing: 0.3,
      pressure: [1.0, 1.0],
      markerTip: false,
      noise: 0.03
    });
  }

  function evalCatmullRom(ctrl, samplesPerSeg = 22) {
    const n = ctrl.length;
    const ext = [];
    ext.push({ x: 2 * ctrl[0].x - ctrl[1].x, y: 2 * ctrl[0].y - ctrl[1].y });
    for (const p of ctrl) ext.push(p);
    ext.push({ x: 2 * ctrl[n - 1].x - ctrl[n - 2].x, y: 2 * ctrl[n - 1].y - ctrl[n - 2].y });

    const out = [];
    for (let i = 0; i < n - 1; i++) {
      const p0 = ext[i], p1 = ext[i + 1], p2 = ext[i + 2], p3 = ext[i + 3];
      const t0 = 0;
      const t1 = t0 + Math.pow(Math.hypot(p1.x - p0.x, p1.y - p0.y) + 1e-4, 0.5);
      const t2 = t1 + Math.pow(Math.hypot(p2.x - p1.x, p2.y - p1.y) + 1e-4, 0.5);
      const t3 = t2 + Math.pow(Math.hypot(p3.x - p2.x, p3.y - p2.y) + 1e-4, 0.5);
      const steps = i === n - 2 ? samplesPerSeg : samplesPerSeg - 1;
      for (let s = 0; s <= steps; s++) {
        const t = t1 + ((t2 - t1) * s) / samplesPerSeg;
        const A1x = ((t1 - t) / (t1 - t0)) * p0.x + ((t - t0) / (t1 - t0)) * p1.x;
        const A1y = ((t1 - t) / (t1 - t0)) * p0.y + ((t - t0) / (t1 - t0)) * p1.y;
        const A2x = ((t2 - t) / (t2 - t1)) * p1.x + ((t - t1) / (t2 - t1)) * p2.x;
        const A2y = ((t2 - t) / (t2 - t1)) * p1.y + ((t - t1) / (t2 - t1)) * p2.y;
        const A3x = ((t3 - t) / (t3 - t2)) * p2.x + ((t - t2) / (t3 - t2)) * p3.x;
        const A3y = ((t3 - t) / (t3 - t2)) * p2.y + ((t - t2) / (t3 - t2)) * p3.y;
        const B1x = ((t2 - t) / (t2 - t0)) * A1x + ((t - t0) / (t2 - t0)) * A2x;
        const B1y = ((t2 - t) / (t2 - t0)) * A1y + ((t - t0) / (t2 - t0)) * A2y;
        const B2x = ((t3 - t) / (t3 - t1)) * A2x + ((t - t1) / (t3 - t1)) * A3x;
        const B2y = ((t3 - t) / (t3 - t1)) * A2y + ((t - t1) / (t3 - t1)) * A3y;
        out.push({
          x: ((t2 - t) / (t2 - t1)) * B1x + ((t - t1) / (t2 - t1)) * B2x,
          y: ((t2 - t) / (t2 - t1)) * B1y + ((t - t1) / (t2 - t1)) * B2y
        });
      }
    }
    return out;
  }

  function resampleArc(pts, step = 5.0) {
    const cum = [0];
    for (let i = 1; i < pts.length; i++) {
      cum.push(cum[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
    }
    const total = cum[cum.length - 1];
    const res = [{ x: pts[0].x, y: pts[0].y, u: 0 }];
    let seg = 0;
    for (let u = step; u < total; u += step) {
      while (seg < cum.length - 2 && cum[seg + 1] < u) seg++;
      const segLen = cum[seg + 1] - cum[seg];
      const frac = segLen > 1e-6 ? (u - cum[seg]) / segLen : 0;
      res.push({
        x: pts[seg].x + frac * (pts[seg + 1].x - pts[seg].x),
        y: pts[seg].y + frac * (pts[seg + 1].y - pts[seg].y),
        u
      });
    }
    const last = pts[pts.length - 1];
    res.push({ x: last.x, y: last.y, u: total });
    return res;
  }

  function sampleAtU(poly, uTarget) {
    if (uTarget <= 0) return { x: poly[0].x, y: poly[0].y };
    const last = poly[poly.length - 1];
    if (uTarget >= last.u) return { x: last.x, y: last.y };
    let lo = 0, hi = poly.length - 1;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (poly[mid].u <= uTarget) lo = mid;
      else hi = mid;
    }
    const a = poly[lo], b = poly[hi];
    const frac = (uTarget - a.u) / Math.max(1e-6, b.u - a.u);
    return { x: a.x + frac * (b.x - a.x), y: a.y + frac * (b.y - a.y) };
  }

  function segIntersect(a, b, c, d) {
    const rx = b.x - a.x, ry = b.y - a.y;
    const sx = d.x - c.x, sy = d.y - c.y;
    const denom = rx * sy - ry * sx;
    if (Math.abs(denom) < 1e-6) return null;
    const qpx = c.x - a.x, qpy = c.y - a.y;
    const t = (qpx * sy - qpy * sx) / denom;
    const u = (qpx * ry - qpy * rx) / denom;
    if (t < 0 || t > 1 || u < 0 || u > 1) return null;
    const sinAngle = Math.abs(denom) / Math.max(1e-6, Math.hypot(rx, ry) * Math.hypot(sx, sy));
    return { x: a.x + t * rx, y: a.y + t * ry, t, u, sinAngle };
  }

  function findCrossings(strands) {
    const crossings = [];
    const addUnique = (s1, u1, s2, u2, x, y, sinAngle) => {
      for (const c of crossings) {
        if (c.s1 === s1 && c.s2 === s2 && Math.abs(c.u1 - u1) < 20 && Math.abs(c.u2 - u2) < 20) return;
        if (Math.hypot(c.x - x, c.y - y) < 10 && c.s1 === s1 && c.s2 === s2) return;
      }
      crossings.push({ s1, u1, s2, u2, x, y, sinAngle, over: 0 });
    };

    for (let a = 0; a < strands.length; a++) {
      const pA = strands[a].poly;
      for (let b = a + 1; b < strands.length; b++) {
        const pB = strands[b].poly;
        for (let i = 0; i < pA.length - 1; i++) {
          const a0 = pA[i], a1 = pA[i + 1];
          const minAx = Math.min(a0.x, a1.x), maxAx = Math.max(a0.x, a1.x);
          const minAy = Math.min(a0.y, a1.y), maxAy = Math.max(a0.y, a1.y);
          for (let j = 0; j < pB.length - 1; j++) {
            const b0 = pB[j], b1 = pB[j + 1];
            if (Math.max(b0.x, b1.x) < minAx || Math.min(b0.x, b1.x) > maxAx ||
                Math.max(b0.y, b1.y) < minAy || Math.min(b0.y, b1.y) > maxAy) continue;
            const hit = segIntersect(a0, a1, b0, b1);
            if (hit) addUnique(a, a0.u + hit.t * (a1.u - a0.u), b, b0.u + hit.u * (b1.u - b0.u), hit.x, hit.y, hit.sinAngle);
          }
        }
      }
      for (let i = 0; i < pA.length - 1; i++) {
        const a0 = pA[i], a1 = pA[i + 1];
        for (let j = i + 10; j < pA.length - 1; j++) {
          const b0 = pA[j], b1 = pA[j + 1];
          const hit = segIntersect(a0, a1, b0, b1);
          if (hit) addUnique(a, a0.u + hit.t * (a1.u - a0.u), a, b0.u + hit.u * (b1.u - b0.u), hit.x, hit.y, hit.sinAngle);
        }
      }
    }
    return crossings;
  }

  function assignAlternating(strands, crossings) {
    const visits = strands.map(() => []);
    for (let idx = 0; idx < crossings.length; idx++) {
      const c = crossings[idx];
      visits[c.s1].push({ cIdx: idx, which: 1, u: c.u1 });
      visits[c.s2].push({ cIdx: idx, which: 2, u: c.u2 });
    }
    const adj = crossings.map(() => ({ 1: [], 2: [] }));
    for (const v of visits) {
      v.sort((a, b) => a.u - b.u);
      for (let k = 0; k < v.length - 1; k++) {
        adj[v[k].cIdx][v[k].which].push(v[k + 1]);
        adj[v[k + 1].cIdx][v[k + 1].which].push(v[k]);
      }
    }
    for (let start = 0; start < crossings.length; start++) {
      if (crossings[start].over !== 0) continue;
      crossings[start].over = (start % 2) + 1;
      const q = [start];
      while (q.length > 0) {
        const curr = q.shift();
        const ow = crossings[curr].over;
        for (const w of [1, 2]) {
          const isOver = ow === w;
          for (const nb of adj[curr][w]) {
            if (crossings[nb.cIdx].over === 0) {
              crossings[nb.cIdx].over = !isOver ? nb.which : 3 - nb.which;
              q.push(nb.cIdx);
            }
          }
        }
      }
    }
  }

  function buildGapped(strand, allStrands, crossings) {
    const gaps = [];
    for (const c of crossings) {
      let uUnder = null, overId = null;
      if (c.s1 === strand.id && c.over === 2) { uUnder = c.u1; overId = c.s2; }
      else if (c.s2 === strand.id && c.over === 1) { uUnder = c.u2; overId = c.s1; }
      if (uUnder !== null) {
        const base = allStrands[overId].marker ? 14.0 : 11.5;
        const halfGap = base * Math.min(1.5, 1 / Math.max(0.55, c.sinAngle));
        gaps.push([Math.max(0, uUnder - halfGap), Math.min(strand.totalLen, uUnder + halfGap)]);
      }
    }
    gaps.sort((a, b) => a[0] - b[0]);
    const merged = [];
    for (const g of gaps) {
      if (!merged.length || g[0] > merged[merged.length - 1][1]) merged.push([...g]);
      else merged[merged.length - 1][1] = Math.max(merged[merged.length - 1][1], g[1]);
    }
    const vis = [];
    let cur = 0;
    for (const g of merged) {
      if (g[0] - cur >= 6) vis.push([cur, g[0]]);
      cur = Math.max(cur, g[1]);
    }
    if (strand.totalLen - cur >= 6) vis.push([cur, strand.totalLen]);

    return vis.map(([u0, u1]) => {
      const len = u1 - u0;
      const cnt = Math.max(2, Math.round(len / 16));
      const pts = [];
      for (let k = 0; k <= cnt; k++) {
        const p = sampleAtU(strand.poly, u0 + (len * k) / cnt);
        pts.push([p.x, p.y]);
      }
      return { u0, u1, len, pts };
    });
  }

  function drawCurve(pts) {
    if (pts.length < 2) return;
    if (pts.length === 2) brush.line(pts[0][0], pts[0][1], pts[1][0], pts[1][1]);
    else brush.spline(pts, 0.28);
  }

  function drawGraphAndMengkuangMat() {
    const M = 56;
    brush.noFill();
    brush.noWash();

    // Minor architectural graph paper gridlines
    brush.set("2H", "#d5dde3", 0.3);
    for (let x = M; x <= 1200 - M; x += 30) {
      if ((x - M) % 120 === 0) continue;
      brush.line(x, M, x, 1200 - M);
    }
    for (let y = M; y <= 1200 - M; y += 30) {
      if ((y - M) % 120 === 0) continue;
      brush.line(M, y, 1200 - M, y);
    }
    // Major graph gridlines
    brush.set("2H", "#b6c2cc", 0.5);
    for (let x = M; x <= 1200 - M; x += 120) brush.line(x, M, x, 1200 - M);
    for (let y = M; y <= 1200 - M; y += 120) brush.line(M, y, 1200 - M, y);

    // Subtle diamond-woven Mengkuang pandanus mat drafting footprint
    brush.set("2H", "#d4b47e", 0.42);
    const matX0 = 96, matX1 = 1104, matY0 = 290, matY1 = 885;
    brush.rect(matX0, matY0, matX1 - matX0, matY1 - matY0);
    for (let d = -620; d <= 1080; d += 44) {
      let xA = matX0 + d, yA = matY0, xB = matX0 + d - (matY1 - matY0), yB = matY1;
      if (xA > matX1) { yA += xA - matX1; xA = matX1; }
      if (xB < matX0) { yB -= matX0 - xB; xB = matX0; }
      if (xA >= matX0 && xB <= matX1 && yA < yB) brush.line(xA, yA, xB, yB);

      let uA = matX0 + d, vA = matY0, uB = matX0 + d + (matY1 - matY0), vB = matY1;
      if (uA < matX0) { vA += matX0 - uA; uA = matX0; }
      if (uB > matX1) { vB -= uB - matX1; uB = matX1; }
      if (uA <= matX1 && uB >= matX0 && vA < vB) brush.line(uA, vA, uB, vB);
    }

    // Corner drafting crosshairs, top dimension rail & left elevation scale ticks
    brush.set("2H", "#8a98a4", 0.58);
    for (const [cx, cy] of [[M, M], [1200 - M, M], [M, 1200 - M], [1200 - M, 1200 - M]]) {
      brush.line(cx - 14, cy, cx + 14, cy);
      brush.line(cx, cy - 14, cx, cy + 14);
    }
    for (let y = M; y <= 1200 - M; y += 60) {
      const len = (y - M) % 120 === 0 ? 12 : 6;
      brush.line(M - len - 5, y, M - 5, y);
    }
    // Architectural dimension measurement line across congkak board span (top)
    brush.line(82, 118, 1118, 118);
    brush.line(82, 108, 82, 128);
    brush.line(1118, 108, 1118, 128);
    brush.line(600, 112, 600, 124);
    brush.noStroke();
  }

  function drawCongkakBoard(pitCoords, rumahL, rumahR) {
    const boardOuter = [
      [80, 585], [134, 496], [228, 454], [420, 442], [600, 438],
      [780, 442], [972, 454], [1066, 496], [1120, 585],
      [1066, 674], [972, 716], [780, 728], [600, 732],
      [420, 728], [228, 716], [134, 674]
    ];
    const boardInner = [
      [108, 585], [156, 514], [242, 472], [424, 460], [600, 456],
      [776, 460], [958, 472], [1044, 514], [1092, 585],
      [1044, 656], [958, 698], [776, 710], [600, 714],
      [424, 710], [242, 698], [156, 656]
    ];

    // Warm carved mahogany watercolour wash
    brush.noStroke();
    brush.fillBleed(0.11);
    brush.fillTexture(0.45, 0.35);
    brush.fill("#8c5c3e", 132);
    brush.beginShape(0.35);
    for (const p of boardOuter) brush.vertex(p[0], p[1]);
    brush.endShape(true);
    brush.fill("#5e3622", 88);
    brush.beginShape(0.35);
    for (const p of boardInner) brush.vertex(p[0], p[1]);
    brush.endShape(true);
    brush.noFill();

    // Teak woodgrain drafting curves
    brush.set("2H", "#724932", 0.38);
    for (let dy = -96; dy <= 96; dy += 22) {
      const hw = dy === 0 ? 485 : 440 - Math.abs(dy) * 1.4;
      brush.spline([
        [600 - hw, 585 + dy],
        [600 - hw * 0.35, 585 + dy + (dy > 0 ? 5 : -5)],
        [600 + hw * 0.35, 585 + dy + (dy > 0 ? 5 : -5)],
        [600 + hw, 585 + dy]
      ], 0.45);
    }

    // Crisp technical-pen boat silhouette + ornate carved Malay Awan Larat prow scrolls!
    brush.set("rotring", "#241711", 1.25);
    brush.beginShape(0.35);
    for (const p of boardOuter) brush.vertex(p[0], p[1]);
    brush.endShape(true);
    brush.set("rotring", "#5e3622", 0.6);
    brush.beginShape(0.35);
    for (const p of boardInner) brush.vertex(p[0], p[1]);
    brush.endShape(true);

    // Traditional Malay carved floral boat-prow scrolls on left & right ends
    for (const s of [-1, 1]) {
      const tipX = 600 + s * 520;
      brush.set("rotring", "#241711", 0.78);
      brush.spline([[tipX, 585], [tipX + s * 28, 566], [tipX + s * 20, 544], [tipX + s * 2, 554], [tipX + s * 10, 566]], 0.55);
      brush.spline([[tipX, 585], [tipX + s * 28, 604], [tipX + s * 20, 626], [tipX + s * 2, 616], [tipX + s * 10, 604]], 0.55);
      brush.circle(tipX + s * 18, 585, 4.5, 0.08);
    }

    // Center symmetry axis dashed line
    brush.set("2H", "#8f9ca6", 0.42);
    for (let x = 265; x < 935; x += 22) brush.line(x, 585, x + 10, 585);
    brush.noStroke();

    const drawPit = (cx, cy, r, seedCount, isRumah) => {
      brush.noStroke();
      brush.wash("#4a2919", 82);
      brush.circle(cx, cy, r, 0.02);
      brush.wash("#f6f0e4", 155);
      brush.circle(cx + 2, cy + 2, r * 0.84, 0.02);
      brush.noWash();

      brush.set("rotring", "#241711", isRumah ? 1.0 : 0.82);
      brush.circle(cx, cy, r, 0.015);
      brush.set("2H", "#724932", 0.44);
      brush.circle(cx, cy, r * 0.86, 0.015);
      brush.noStroke();

      // Glossy crimson saga seeds (#c92e2e) & polished cream cowrie shells (#f2e9d5)
      for (let i = 0; i < seedCount; i++) {
        const ang = (i * 137.5) % 360;
        const rad = r * 0.56 * Math.sqrt((i + 0.5) / seedCount);
        const sx = cx + cos(ang) * rad, sy = cy + sin(ang) * rad;
        const isCowrie = i % 4 === 3;
        brush.wash(isCowrie ? "#f4ecdc" : "#c92e2e", 250);
        brush.circle(sx, sy, isCowrie ? 7.4 : 6.6, 0.12);
        brush.noWash();
        brush.set("rotring", isCowrie ? "#5e3622" : "#6b1515", 0.46);
        brush.circle(sx, sy, isCowrie ? 7.4 : 6.6, 0.12);
        if (isCowrie) brush.line(sx - 3.6, sy, sx + 3.6, sy);
        brush.noStroke();
        brush.wash("#ffffff", 225);
        brush.circle(sx - 2, sy - 2, 1.9, 0.1);
        brush.noWash();
      }
    };

    drawPit(rumahL.x, rumahL.y, 64, 15, true);
    drawPit(rumahR.x, rumahR.y, 64, 14, true);
    const seedCounts = [7, 6, 8, 5, 7, 9, 4, 6, 8, 5, 7, 6, 9, 7];
    for (let i = 0; i < pitCoords.length; i++) drawPit(pitCoords[i].x, pitCoords[i].y, 38, seedCounts[i], false);
  }

  function drawSideElevationDatum() {
    const gy = 1068;
    brush.noFill();
    brush.noWash();

    // Architectural section diagonal hatching below ground datum
    brush.set("2H", "#b2bec8", 0.38);
    for (let x = 96; x < 1104; x += 15) brush.line(x, gy + 5, x - 9, gy + 18);

    brush.set("rotring", "#191d22", 0.62);
    brush.line(86, gy, 1114, gy);

    // Side-elevation boat-profile of the Congkak board resting on porch floor
    brush.wash("#8c5c3e", 85);
    brush.beginShape(0.25);
    brush.vertex(280, gy - 48);
    brush.vertex(332, gy - 34);
    brush.vertex(868, gy - 34);
    brush.vertex(920, gy - 48);
    brush.vertex(876, gy - 4);
    brush.vertex(828, gy);
    brush.vertex(372, gy);
    brush.vertex(324, gy - 4);
    brush.endShape(true);
    brush.noWash();

    brush.set("rotring", "#191d22", 0.7);
    brush.spline([[280, gy - 48], [332, gy - 34], [868, gy - 34], [920, gy - 48]], 0.25);
    brush.spline([[280, gy - 48], [324, gy - 4], [372, gy], [828, gy], [876, gy - 4], [920, gy - 48]], 0.25);
    brush.set("2H", "#5e3622", 0.48);
    for (let i = 0; i < 7; i++) {
      const px = 408 + i * 64;
      brush.spline([[px - 16, gy - 34], [px, gy - 14], [px + 16, gy - 34]], 0.5);
    }
    brush.noStroke();
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(1604);
    noiseSeed(1604);

    background("#f3f5f7");
    drawGraphAndMengkuangMat();

    const rumahL = { x: 196, y: 585 };
    const rumahR = { x: 1004, y: 585 };
    const pitCoords = [];
    for (let i = 0; i < 7; i++) pitCoords.push({ x: 318 + i * 94, y: 516 });
    for (let i = 0; i < 7; i++) pitCoords.push({ x: 318 + i * 94, y: 654 });

    drawCongkakBoard(pitCoords, rumahL, rumahR);

    // Graceful, mathematically balanced figure-8 & counter-clockwise sowing-loop knot trajectories!
    const strandDefs = [
      // S0: HERO CRIMSON SAGA-SEED SOWING LOOP (whisper-translucent rustMarker!)
      {
        marker: { brush: "rustMarker", color: "#c93c36" },
        ctrl: [
          { x: 318, y: 654 }, { x: 375, y: 815 }, { x: 530, y: 865 }, { x: 655, y: 760 },
          { x: 785, y: 615 }, { x: 935, y: 540 }, { x: 1055, y: 458 }, { x: 1004, y: 585 },
          { x: 960, y: 775 }, { x: 815, y: 878 }, { x: 655, y: 790 }, { x: 535, y: 585 },
          { x: 445, y: 345 }, { x: 600, y: 235 }, { x: 775, y: 318 }, { x: 882, y: 516 }
        ]
      },
      // S1: WARM TIMBER OCHRE LOOP (translucent traceMarker)
      {
        marker: { brush: "traceMarker", color: "#b58238" },
        ctrl: [
          { x: 788, y: 516 }, { x: 695, y: 295 }, { x: 505, y: 192 }, { x: 315, y: 278 },
          { x: 175, y: 398 }, { x: 136, y: 585 }, { x: 205, y: 778 }, { x: 378, y: 892 },
          { x: 540, y: 815 }, { x: 506, y: 654 }
        ]
      },
      // S2: PANDANUS MOSS LOOP (translucent traceMarker)
      {
        marker: { brush: "traceMarker", color: "#4e8052" },
        ctrl: [
          { x: 412, y: 516 }, { x: 345, y: 325 }, { x: 222, y: 238 }, { x: 130, y: 362 },
          { x: 196, y: 585 }, { x: 332, y: 732 }, { x: 515, y: 922 }, { x: 735, y: 928 },
          { x: 905, y: 822 }, { x: 998, y: 672 }, { x: 882, y: 654 }
        ]
      },
      // S3: Fine black knot arc — upper harmonic sowing braid
      {
        marker: null,
        ctrl: [
          { x: 318, y: 516 }, { x: 276, y: 370 }, { x: 388, y: 256 }, { x: 558, y: 306 },
          { x: 648, y: 424 }, { x: 748, y: 226 }, { x: 916, y: 258 }, { x: 1044, y: 382 },
          { x: 1004, y: 585 }
        ]
      },
      // S4: Fine black knot arc — lower symmetrical counter-loop
      {
        marker: null,
        ctrl: [
          { x: 412, y: 654 }, { x: 348, y: 792 }, { x: 248, y: 904 }, { x: 422, y: 966 },
          { x: 608, y: 874 }, { x: 762, y: 718 }, { x: 788, y: 654 }
        ]
      },
      // S5: Fine black knot arc — inner lotus braid
      {
        marker: null,
        ctrl: [
          { x: 600, y: 516 }, { x: 525, y: 382 }, { x: 635, y: 318 }, { x: 742, y: 392 },
          { x: 694, y: 516 }, { x: 600, y: 654 }, { x: 692, y: 828 }, { x: 874, y: 920 },
          { x: 996, y: 822 }, { x: 1062, y: 654 }, { x: 1004, y: 585 }
        ]
      }
    ];

    const strands = strandDefs.map((def, idx) => {
      const dense = evalCatmullRom(def.ctrl, 24);
      const poly = resampleArc(dense, 5.0);
      return { id: idx, poly, totalLen: poly[poly.length - 1].u, marker: def.marker };
    });

    const crossings = findCrossings(strands);
    assignAlternating(strands, crossings);
    const segments = strands.map((s) => buildGapped(s, strands, crossings));

    // Delicate dashed pencil topological neighborhood rings around 3 prominent crossings
    brush.noFill();
    brush.noWash();
    brush.set("2H", "#8a98a4", 0.5);
    for (const tgt of [{ x: 560, y: 315, r: 38 }, { x: 390, y: 845, r: 36 }, { x: 840, y: 830, r: 38 }]) {
      let best = null, bestD = Infinity;
      for (const c of crossings) {
        const d = Math.hypot(c.x - tgt.x, c.y - tgt.y);
        if (d < bestD) { bestD = d; best = c; }
      }
      if (!best || bestD > 150) continue;
      for (let k = 0; k < 20; k++) {
        const a0 = k * 18, a1 = a0 + 9;
        brush.line(best.x + cos(a0) * tgt.r, best.y + sin(a0) * tgt.r, best.x + cos(a1) * tgt.r, best.y + sin(a1) * tgt.r);
      }
    }

    // Whisper-translucent marker-highlighted sowing loops (neutral timber & moss first, crimson last!)
    for (const idx of [1, 2, 0]) {
      const s = strands[idx];
      brush.set(s.marker.brush, s.marker.color, 1.0);
      for (const seg of segments[idx]) drawCurve(seg.pts);
    }

    // Crisp prominent black technical-pen knot curves with razor-tidy over/under gap breaks!
    brush.set("rotring", "#161a1f", 0.92);
    for (let i = 0; i < strands.length; i++) {
      for (const seg of segments[i]) drawCurve(seg.pts);
    }

    // Crisp knot orientation chevrons showing counter-clockwise seed-sowing flow!
    brush.set("rotring", "#161a1f", 0.68);
    for (let i = 0; i < strands.length; i++) {
      const longSegs = segments[i].filter((seg) => seg.len > 105);
      const numC = Math.min(3, longSegs.length);
      for (let k = 0; k < numC; k++) {
        const seg = longSegs[Math.floor((k + 0.5) * (longSegs.length / numC))];
        const midU = (seg.u0 + seg.u1) * 0.5;
        const p0 = sampleAtU(strands[i].poly, midU - 6);
        const p1 = sampleAtU(strands[i].poly, midU + 6);
        const dx = p1.x - p0.x, dy = p1.y - p0.y;
        const mag = Math.hypot(dx, dy) || 1;
        const ux = dx / mag, uy = dy / mag, nx = -uy, ny = ux;
        const tipX = p1.x + ux * 3, tipY = p1.y + uy * 3;
        brush.line(tipX - ux * 12 + nx * 6.5, tipY - uy * 12 + ny * 6.5, tipX, tipY);
        brush.line(tipX - ux * 12 - nx * 6.5, tipY - uy * 12 - ny * 6.5, tipX, tipY);
      }
    }

    drawSideElevationDatum();

    // Subtle schematic brass-tray & twin glasses of iced Sirap Rose top-right drafting plan symbol!
    brush.set("2H", "#8f9ba6", 0.52);
    brush.circle(1022, 192, 64, 0.015);
    brush.circle(1022, 192, 54, 0.015);
    brush.noStroke();
    brush.wash("#e05a74", 48);
    brush.circle(1000, 186, 20, 0.02);
    brush.circle(1044, 198, 20, 0.02);
    brush.noWash();
    brush.set("rotring", "#c92e2e", 0.58);
    brush.circle(1000, 186, 20, 0.02);
    brush.circle(1044, 198, 20, 0.02);
    brush.noStroke();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
