(function () {
  // 046 — Swooping Swallows Before the Storm (Burung Layang-Layang Sebelum Ribut)
  // Style: Blueprint Mathematical Flight-Path Knot (Ref 072.js)

  const COL_INDIGO = "#1B2E5E";
  const COL_VERMILION = "#D6361C";
  const COL_GRAPHITE = "#788AA8";
  const COL_GRAPHITE_LIGHT = "#A6B6CC";
  const COL_TERRACOTTA = "#B55B3D";
  const COL_AMBER = "#E8C66B";

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);

    brush.add("tech_indigo", {
      type: "default", weight: 3.7, scatter: 0.05, sharpness: 0.97,
      grain: 12, opacity: 242, spacing: 0.34, pressure: [1, 1], noise: 0.08
    });
    brush.add("tech_vermilion", {
      type: "default", weight: 4.4, scatter: 0.05, sharpness: 0.97,
      grain: 12, opacity: 250, spacing: 0.34, pressure: [1, 1], noise: 0.08
    });
    brush.add("tech_wire", {
      type: "default", weight: 2.5, scatter: 0.04, sharpness: 0.97,
      grain: 10, opacity: 222, spacing: 0.34, pressure: [1, 1], noise: 0.05
    });
    brush.add("tech_letter", {
      type: "default", weight: 1.75, scatter: 0.04, sharpness: 0.96,
      grain: 10, opacity: 228, spacing: 0.34, pressure: [1, 1], noise: 0.05
    });
    brush.add("graphite_arc", {
      type: "default", weight: 1.45, scatter: 0.20, sharpness: 0.68,
      grain: 22, opacity: 96, spacing: 0.45, pressure: [0.85, 1.0, 0.85], noise: 0.18
    });
    brush.add("graphite_fine", {
      type: "default", weight: 1.05, scatter: 0.16, sharpness: 0.62,
      grain: 24, opacity: 64, spacing: 0.48, pressure: [1, 1], noise: 0.15
    });
  }

  function resetState() {
    brush.noStroke();
    brush.noFill();
    brush.noWash();
    brush.noHatch();
    brush.noMass();
    brush.noField();
    brush.noClip();
  }

  function evalCubic(p0, c1, c2, p3, t) {
    const u = 1 - t, tt = t * t, uu = u * u;
    return {
      x: uu * u * p0[0] + 3 * uu * t * c1[0] + 3 * u * tt * c2[0] + tt * t * p3[0],
      y: uu * u * p0[1] + 3 * uu * t * c1[1] + 3 * u * tt * c2[1] + tt * t * p3[1]
    };
  }

  function segIntersect(a, b, c, d) {
    const rX = b.x - a.x, rY = b.y - a.y;
    const sX = d.x - c.x, sY = d.y - c.y;
    const denom = rX * sY - rY * sX;
    if (Math.abs(denom) < 1e-7) return null;
    const qpX = c.x - a.x, qpY = c.y - a.y;
    const t = (qpX * sY - qpY * sX) / denom;
    const u = (qpX * rY - qpY * rX) / denom;
    if (t >= 0 && t <= 1 && u >= 0 && u <= 1) return { x: a.x + t * rX, y: a.y + t * rY, t, u };
    return null;
  }

  function unitVec(dx, dy) {
    const m = Math.hypot(dx, dy) || 1;
    return { x: dx / m, y: dy / m };
  }

  function circularArcDist(s1, s2, totalLength) {
    const d = Math.abs(s1 - s2);
    return Math.min(d, totalLength - d);
  }

  // ---- Iconic Single-Line Mathematical Flight-Path Knot (Ref 072.js grace!) ----
  // Hero soaring Malaysian swallow in upper center (sweeping scythe wings, clear arched head & pointed beak,
  // sleek belly, deeply forked V tail streamers) flowing directly into a bold VERMILION wind-shear dive loop
  // skimming across both telephone wires and curving gracefully back through an overhead thermal arch!
  function buildSwallowKnot() {
    return [
      // 0: Hero Swallow Right Wing Leading Edge (sweeping scythe arc to sharp right wingtip A)
      { p0: [518, 415], c1: [620, 320], c2: [810, 175], p3: [1042, 168], cuspEnd: true },
      // 1: Hero Swallow Right Wing Trailing Edge (concave graceful curve back to shoulder)
      { p0: [1042, 168], c1: [950, 305], c2: [812, 396], p3: [662, 428], cuspEnd: false },
      // 2: Across back/shoulder rising into Left Wing Root
      { p0: [662, 428], c1: [586, 444], c2: [524, 428], p3: [478, 355], cuspEnd: false },
      // 3: Hero Swallow Left Wing Leading Edge (sweeping convex scythe to sharp left wingtip)
      { p0: [478, 355], c1: [408, 270], c2: [298, 198], p3: [176, 194], cuspEnd: true },
      // 4: Hero Swallow Left Wing Trailing Edge (concave curve to crown/nape)
      { p0: [176, 194], c1: [256, 304], c2: [366, 368], p3: [498, 372], cuspEnd: false },
      // 5: Sleek Rounded Head Crown curving smoothly forward-down into Sharp Beak Tip!
      { p0: [498, 372], c1: [576, 374], c2: [638, 405], p3: [684, 466], cuspEnd: true },
      // 6: Lower Jaw & Streamlined Swallow Throat/Belly curving cleanly leftward into Rump!
      { p0: [684, 466], c1: [612, 494], c2: [492, 502], p3: [396, 488], cuspEnd: false },
      // 7: Upper Deeply-Forked Tail Streamer (razor cusp tip!)
      { p0: [396, 488], c1: [305, 472], c2: [222, 452], p3: [142, 428], cuspEnd: true },
      // 8: Inner Upper V-Fork returning cleanly to Deep Tail Fork Notch!
      { p0: [142, 428], c1: [222, 462], c2: [288, 490], p3: [348, 514], cuspEnd: true },
      // 9: Inner Lower V-Fork sweeping out to Lower Tail Streamer Tip B!
      { p0: [348, 514], c1: [272, 542], c2: [204, 568], p3: [138, 602], cuspEnd: true },

      // 10: VERMILION URGENT WIND-SHEAR DIVE ARC plunging steeply across both telephone wires!
      { p0: [138, 602], c1: [252, 598], c2: [388, 622], p3: [465, 712], cuspEnd: false, verm: true },
      // 11: VERMILION low swoop grazing right above the Malaysian terrace rooftops!
      { p0: [465, 712], c1: [540, 800], c2: [680, 845], p3: [802, 774], cuspEnd: false, verm: true },
      // 12: VERMILION tight banking thermal loop rising back across both wires through node C!
      { p0: [802, 774], c1: [892, 720], c2: [898, 605], p3: [818, 535], cuspEnd: false, verm: true },

      // 13: Graceful Ascending Storm-Gust Return Loop crossing Right Wing!
      { p0: [818, 535], c1: [765, 488], c2: [785, 345], p3: [748, 255], cuspEnd: false },
      // 14: High Overhead Figure-Eight Thermal Arch crowning the upper blueprint!
      { p0: [748, 255], c1: [692, 132], c2: [492, 118], p3: [382, 206], cuspEnd: false },
      // 15: Descending across Left Wing to close seamlessly into Hero Swallow Breast (seg 0)!
      { p0: [382, 206], c1: [298, 272], c2: [338, 442], p3: [518, 415], cuspEnd: false }
    ];
  }

  function sampleClosedKnot(segs) {
    const pts = [];
    let sAccum = 0;
    for (let si = 0; si < segs.length; si++) {
      const seg = segs[si];
      const chord =
        Math.hypot(seg.c1[0] - seg.p0[0], seg.c1[1] - seg.p0[1]) +
        Math.hypot(seg.c2[0] - seg.c1[0], seg.c2[1] - seg.c1[1]) +
        Math.hypot(seg.p3[0] - seg.c2[0], seg.p3[1] - seg.c2[1]);
      const steps = Math.max(14, Math.ceil(chord / 3.5));
      for (let k = 0; k < steps; k++) {
        const pt = evalCubic(seg.p0, seg.c1, seg.c2, seg.p3, k / steps);
        if (pts.length > 0) sAccum += Math.hypot(pt.x - pts[pts.length - 1].x, pt.y - pts[pts.length - 1].y);
        pts.push({
          x: pt.x, y: pt.y, s: sAccum, segIdx: si,
          verm: !!seg.verm,
          isCusp: k === 0 && si > 0 && segs[si - 1].cuspEnd
        });
      }
    }
    const last = pts[pts.length - 1], first = pts[0];
    return { pts, totalLength: sAccum + Math.hypot(first.x - last.x, first.y - last.y) };
  }

  function wirePoint(wireIdx, u) {
    const x = lerp(54, 1146, u);
    if (wireIdx === 0) return { x, y: lerp(732, 616, u) + sin(u * 180) * 56 };
    return { x, y: lerp(794, 678, u) + sin(u * 180) * 64 };
  }

  function sampleWire(wireIdx) {
    const out = [];
    let s = 0;
    for (let i = 0; i <= 160; i++) {
      const p = wirePoint(wireIdx, i / 160);
      if (out.length > 0) s += Math.hypot(p.x - out[out.length - 1].x, p.y - out[out.length - 1].y);
      out.push({ x: p.x, y: p.y, s });
    }
    return out;
  }

  function findCrossings(pts, totalLength, wires) {
    const n = pts.length, crossings = [], MIN_SEP = 38;
    for (let i = 0; i < n; i++) {
      const a = pts[i], b = pts[(i + 1) % n], lenA = Math.hypot(b.x - a.x, b.y - a.y);
      for (let j = i + 2; j < n; j++) {
        if (i === 0 && j === n - 1) continue;
        const c = pts[j], d = pts[(j + 1) % n];
        if (circularArcDist(a.s, c.s, totalLength) < MIN_SEP) continue;
        if (Math.max(a.x, b.x) < Math.min(c.x, d.x) - 0.5 || Math.min(a.x, b.x) > Math.max(c.x, d.x) + 0.5) continue;
        if (Math.max(a.y, b.y) < Math.min(c.y, d.y) - 0.5 || Math.min(a.y, b.y) > Math.max(c.y, d.y) + 0.5) continue;
        const hit = segIntersect(a, b, c, d);
        if (!hit) continue;
        const sA = (a.s + hit.t * lenA) % totalLength;
        const sB = (c.s + hit.u * Math.hypot(d.x - c.x, d.y - c.y)) % totalLength;
        if (circularArcDist(sA, sB, totalLength) < MIN_SEP) continue;
        if (crossings.some(k => Math.hypot(k.x - hit.x, k.y - hit.y) < 16)) continue;
        const tA = unitVec(b.x - a.x, b.y - a.y), tB = unitVec(d.x - c.x, d.y - c.y);
        crossings.push({ type: "knot", x: hit.x, y: hit.y, sA, sB, sinTheta: Math.abs(tA.x * tB.y - tA.y * tB.x), over: null, vermA: a.verm, vermB: c.verm });
      }
    }
    for (let wi = 0; wi < wires.length; wi++) {
      const wPts = wires[wi];
      for (let i = 0; i < n; i++) {
        const a = pts[i], b = pts[(i + 1) % n], lenA = Math.hypot(b.x - a.x, b.y - a.y);
        for (let j = 0; j < wPts.length - 1; j++) {
          const c = wPts[j], d = wPts[j + 1];
          if (Math.max(a.x, b.x) < Math.min(c.x, d.x) - 0.5 || Math.min(a.x, b.x) > Math.max(c.x, d.x) + 0.5) continue;
          if (Math.max(a.y, b.y) < Math.min(c.y, d.y) - 0.5 || Math.min(a.y, b.y) > Math.max(c.y, d.y) + 0.5) continue;
          const hit = segIntersect(a, b, c, d);
          if (!hit) continue;
          const sK = (a.s + hit.t * lenA) % totalLength;
          const sW = c.s + hit.u * Math.hypot(d.x - c.x, d.y - c.y);
          if (crossings.some(k => k.type === "wire" && k.wi === wi && Math.hypot(k.x - hit.x, k.y - hit.y) < 16)) continue;
          const tA = unitVec(b.x - a.x, b.y - a.y), tB = unitVec(d.x - c.x, d.y - c.y);
          crossings.push({ type: "wire", wi, x: hit.x, y: hit.y, sA: sK, sW, sinTheta: Math.abs(tA.x * tB.y - tA.y * tB.x), over: null, vermA: a.verm });
        }
      }
    }
    let flip = true;
    for (const c of crossings) {
      if (c.type === "knot") {
        if (c.vermA && !c.vermB) c.over = "A";
        else if (c.vermB && !c.vermA) c.over = "B";
        else { c.over = flip ? "A" : "B"; flip = !flip; }
      } else {
        c.over = c.vermA ? "knot" : (flip ? "wire" : "knot");
        flip = !flip;
      }
    }
    return crossings;
  }

  // Vector Architectural Lettering
  const GLYPHS = {
    A: [[[0.08, 1], [0.5, 0], [0.92, 1]], [[0.24, 0.66], [0.76, 0.66]]],
    B: [[[0.15, 0], [0.15, 1]], [[0.15, 0], [0.64, 0], [0.80, 0.14], [0.80, 0.36], [0.64, 0.48], [0.15, 0.48]], [[0.64, 0.48], [0.84, 0.62], [0.84, 0.86], [0.66, 1], [0.15, 1]]],
    C: [[[0.84, 0.22], [0.68, 0.04], [0.36, 0.04], [0.16, 0.24], [0.16, 0.76], [0.36, 0.98], [0.68, 0.98], [0.84, 0.80]]],
    F: [[[0.80, 0], [0.18, 0], [0.18, 1]], [[0.18, 0.48], [0.66, 0.48]]],
    G: [[[0.84, 0.22], [0.68, 0.04], [0.34, 0.04], [0.16, 0.24], [0.16, 0.76], [0.34, 0.98], [0.72, 0.98], [0.84, 0.82], [0.84, 0.56], [0.52, 0.56]]],
    I: [[[0.5, 0], [0.5, 1]], [[0.28, 0], [0.72, 0]], [[0.28, 1], [0.72, 1]]],
    K: [[[0.18, 0], [0.18, 1]], [[0.84, 0], [0.18, 0.56]], [[0.36, 0.42], [0.86, 1]]],
    L: [[[0.20, 0], [0.20, 1], [0.82, 1]]],
    N: [[[0.16, 1], [0.16, 0], [0.84, 1], [0.84, 0]]],
    Y: [[[0.14, 0], [0.50, 0.52], [0.86, 0]], [[0.50, 0.52], [0.50, 1]]],
    "0": [[[0.5, 0.02], [0.8, 0.2], [0.8, 0.8], [0.5, 0.98], [0.2, 0.8], [0.2, 0.2], [0.5, 0.02]]],
    "1": [[[0.26, 0.22], [0.52, 0], [0.52, 1]], [[0.24, 1], [0.80, 1]]],
    "2": [[[0.18, 0.22], [0.38, 0.02], [0.70, 0.02], [0.82, 0.22], [0.76, 0.44], [0.18, 1], [0.84, 1]]],
    "3": [[[0.20, 0.18], [0.46, 0.02], [0.78, 0.16], [0.74, 0.40], [0.44, 0.48], [0.78, 0.60], [0.80, 0.84], [0.48, 0.98], [0.18, 0.84]]],
    "4": [[[0.66, 0], [0.14, 0.68], [0.88, 0.68]], [[0.66, 0], [0.66, 1]]],
    "5": [[[0.78, 0], [0.22, 0], [0.20, 0.44], [0.62, 0.40], [0.82, 0.62], [0.72, 0.92], [0.42, 0.98], [0.18, 0.84]]],
    "6": [[[0.76, 0.14], [0.46, 0.02], [0.18, 0.28], [0.18, 0.78], [0.48, 0.98], [0.80, 0.78], [0.76, 0.52], [0.46, 0.44], [0.20, 0.58]]],
    "7": [[[0.16, 0], [0.84, 0], [0.38, 1]]],
    "8": [[[0.5, 0.48], [0.22, 0.34], [0.22, 0.14], [0.5, 0.02], [0.78, 0.14], [0.78, 0.34], [0.5, 0.48], [0.82, 0.64], [0.82, 0.84], [0.5, 0.98], [0.18, 0.84], [0.18, 0.64], [0.5, 0.48]]],
    "9": [[[0.24, 0.86], [0.54, 0.98], [0.82, 0.72], [0.82, 0.22], [0.52, 0.02], [0.20, 0.22], [0.24, 0.48], [0.54, 0.56], [0.80, 0.42]]],
    "-": [[[0.20, 0.52], [0.80, 0.52]]],
    ".": [[[0.46, 0.92], [0.54, 0.92], [0.54, 0.98], [0.46, 0.98]]],
    "=": [[[0.18, 0.38], [0.82, 0.38]], [[0.18, 0.66], [0.82, 0.66]]]
  };

  function drawVectorText(str, x, y, h, spacing) {
    const w = h * 0.64, adv = h * (spacing || 0.86);
    let cx = x;
    for (let i = 0; i < str.length; i++) {
      const ch = str[i].toUpperCase();
      if (ch === " ") { cx += adv * 0.65; continue; }
      const g = GLYPHS[ch];
      if (!g) { cx += adv * 0.5; continue; }
      for (const stroke of g) {
        const pts = stroke.map(p => [cx + p[0] * w, y + p[1] * h]);
        if (pts.length === 2) brush.line(pts[0][0], pts[0][1], pts[1][0], pts[1][1]);
        else brush.spline(pts, 0.18);
      }
      cx += adv;
    }
  }

  function drawDashed(x1, y1, x2, y2, dash, gap) {
    const L = Math.hypot(x2 - x1, y2 - y1);
    if (L < 1) return;
    const ux = (x2 - x1) / L, uy = (y2 - y1) / L;
    let d = 0;
    while (d < L) {
      const e = Math.min(d + dash, L);
      brush.line(x1 + ux * d, y1 + uy * d, x1 + ux * e, y1 + uy * e);
      d += dash + gap;
    }
  }

  function drawCrosshair(x, y, r) {
    brush.line(x - r, y, x + r, y);
    brush.line(x, y - r, x, y + r);
  }

  function drawStrokeChunk(chunk) {
    if (chunk.length < 2) return;
    if (chunk.length === 2) { brush.line(chunk[0][0], chunk[0][1], chunk[1][0], chunk[1][1]); return; }
    const slim = [chunk[0]];
    let acc = 0;
    for (let i = 1; i < chunk.length - 1; i++) {
      acc += Math.hypot(chunk[i][0] - chunk[i - 1][0], chunk[i][1] - chunk[i - 1][1]);
      if (acc >= 10) { slim.push(chunk[i]); acc = 0; }
    }
    slim.push(chunk[chunk.length - 1]);
    if (slim.length === 2) brush.line(slim[0][0], slim[0][1], slim[1][0], slim[1][1]);
    else brush.spline(slim, 0.14);
  }

  // Crisp flying background swallows banking in formation (clean minimalist indigo silhouettes!)
  function drawBankingSwallowMini(cx, cy, sc, angDeg) {
    resetState();
    const rot = (x, y) => [cx + sc * (x * cos(angDeg) - y * sin(angDeg)), cy + sc * (x * sin(angDeg) + y * cos(angDeg))];
    const pts = [
      rot(-52, -20), rot(-10, -8), rot(8, -14), rot(24, -4), rot(54, -22),
      rot(14, 4), rot(4, 16), rot(18, 36), rot(0, 18), rot(-18, 36), rot(-6, 14), rot(-18, 2)
    ];
    brush.wash(COL_INDIGO, 232);
    brush.beginShape(0.25);
    for (const p of pts) brush.vertex(p[0], p[1]);
    brush.endShape(CLOSE);
    brush.noWash();
  }

  function drawPerchedSwallow(x, y, facing, scale) {
    const s = scale || 1;
    resetState();
    brush.wash(COL_INDIGO, 245);
    brush.beginShape(0.35);
    brush.vertex(x - 10 * facing * s, y - 4 * s);
    brush.vertex(x - 5 * facing * s, y - 22 * s);
    brush.vertex(x + 6 * facing * s, y - 26 * s);
    brush.vertex(x + 14 * facing * s, y - 18 * s);
    brush.vertex(x + 10 * facing * s, y - 3 * s);
    brush.endShape(CLOSE);
    brush.noWash();
    brush.set("tech_wire", COL_INDIGO, 0.85);
    brush.line(x - 8 * facing * s, y - 4 * s, x - 24 * facing * s, y + 18 * s);
    brush.line(x - 5 * facing * s, y - 2 * s, x - 14 * facing * s, y + 19 * s);
    brush.line(x + 12 * facing * s, y - 20 * s, x + 21 * facing * s, y - 22 * s);
  }

  function drawBlueprintSheetAndRoofs(crossingCount) {
    resetState();
    // 1. Eerie pre-monsoon slate-blue storm cloud wash & pale lemon-gold sunlit horizon seam!
    brush.fill("#B4C6DC", 62);
    brush.fillBleed(0.45, "out");
    brush.fillTexture(0.32, 0.14);
    brush.circle(440, 245, 310, 0.6);
    brush.circle(810, 275, 290, 0.6);
    brush.fill("#8EA6C2", 42);
    brush.circle(620, 190, 260, 0.6);
    // Luminous pale lemon-amber pre-storm horizon band!
    brush.fill(COL_AMBER, 68);
    brush.fillBleed(0.42, "out");
    brush.rect(58, 760, 1084, 155, "corner");
    brush.noFill();

    // 2. Blueprint outer frame, axis ticks & registration marks
    brush.set("graphite_fine", COL_GRAPHITE_LIGHT, 1);
    const m = 54;
    brush.rect(m, m, width - 2 * m, height - 2 * m, "corner");
    for (const [cx, cy] of [[m, m], [width - m, m], [width - m, height - m], [m, height - m]]) drawCrosshair(cx, cy, 14);
    for (let x = 150; x <= 1050; x += 150) { brush.line(x, m - 5, x, m + 5); brush.line(x, height - m - 5, x, height - m + 5); }
    for (let y = 150; y <= 1050; y += 150) { brush.line(m - 5, y, m + 5, y); brush.line(width - m - 5, y, width - m + 5, y); }

    // 3. Billowing thunderhead compass construction arcs & analytical sightlines
    brush.set("graphite_arc", COL_GRAPHITE, 1);
    brush.arc(365, 365, 285, 185, 342);
    brush.arc(625, 330, 320, 195, 345);
    brush.arc(875, 385, 255, 198, 345);
    brush.arc(585, 575, 435, 205, 336);
    drawCrosshair(365, 365, 8);
    drawCrosshair(625, 330, 8);
    drawCrosshair(875, 385, 8);

    brush.set("graphite_fine", COL_GRAPHITE, 1);
    brush.circle(598, 445, 74, 0.02);
    brush.circle(635, 712, 82, 0.02);
    drawDashed(176, 194, 1042, 168, 12, 12);
    drawDashed(138, 602, 802, 774, 10, 10);
    drawDashed(600, 105, 600, 895, 10, 12);
    drawDashed(142, 428, 348, 514, 8, 8);
    drawDashed(138, 602, 348, 514, 8, 8);

    // 4. CRISP ARCHITECTURAL ELEVATION OF MALAYSIAN SCALLOPED TERRACOTTA TERRACE ROOFS!
    resetState();
    const roofs = [
      { x0: 66, x1: 358, ridgeY: 912, eaveY: 1028, gableX: 212 },
      { x0: 342, x1: 668, ridgeY: 888, eaveY: 1018, gableX: 505 },
      { x0: 650, x1: 958, ridgeY: 914, eaveY: 1034, gableX: 804 },
      { x0: 938, x1: 1134, ridgeY: 896, eaveY: 1022, gableX: 1045 }
    ];
    for (const r of roofs) {
      // Warm terracotta roof tint
      brush.fill(COL_TERRACOTTA, 78);
      brush.fillBleed(0.12, "out");
      brush.beginShape(0);
      brush.vertex(r.x0 + 28, r.ridgeY);
      brush.vertex(r.x1 - 26, r.ridgeY);
      brush.vertex(r.x1, r.eaveY);
      brush.vertex(r.x0, r.eaveY);
      brush.endShape(CLOSE);
      brush.noFill();

      // Crisp blueprint indigo-slate roof elevation outline + central triangular terrace porch gable!
      brush.set("graphite_arc", "#435675", 1.25);
      brush.line(r.x0 + 28, r.ridgeY, r.x1 - 26, r.ridgeY);
      brush.line(r.x0, r.eaveY, r.x1, r.eaveY);
      brush.line(r.x0 + 28, r.ridgeY, r.x0, r.eaveY);
      brush.line(r.x1 - 26, r.ridgeY, r.x1, r.eaveY);
      // Terrace porch gable triangle & chimney vent
      brush.line(r.gableX - 48, r.eaveY, r.gableX, r.ridgeY + 24);
      brush.line(r.gableX, r.ridgeY + 24, r.gableX + 48, r.eaveY);
      brush.rect(r.x0 + 52, r.ridgeY - 22, 16, 22, "corner");

      // Scalloped roof tile rows
      brush.set("graphite_fine", "#647896", 0.95);
      for (let row = 0; row < 3; row++) {
        const ty = lerp(r.ridgeY + 26, r.eaveY - 12, row / 2.2);
        const lx = lerp(r.x0 + 22, r.x0 + 4, row / 2.2);
        const rx = lerp(r.x1 - 22, r.x1 - 4, row / 2.2);
        for (let tx = lx; tx < rx - 22; tx += 24) {
          brush.spline([[tx, ty], [tx + 12, ty + 8], [tx + 24, ty]], 0.7);
        }
      }
      // Subtle lower terrace wall elevation & upstairs shutter outlines
      brush.line(r.x0 + 14, r.eaveY, r.x0 + 14, 1118);
      brush.line(r.x1 - 14, r.eaveY, r.x1 - 14, 1118);
      brush.rect(r.gableX - 28, r.eaveY + 18, 56, 48, "corner");
    }

    // Wind-bent coconut palm architectural elevation bending right-to-left into the storm gust!
    brush.set("graphite_arc", "#435A73", 1.25);
    brush.spline([[1072, 1110], [1052, 955], [1032, 835], [992, 742]], 0.5);
    const frondArcs = [
      [[992, 742], [920, 710], [870, 744]],
      [[992, 742], [932, 766], [882, 818]],
      [[992, 742], [982, 678], [928, 654]],
      [[992, 742], [1048, 694], [1092, 728]],
      [[992, 742], [1056, 752], [1106, 790]]
    ];
    for (const fa of frondArcs) brush.spline(fa, 0.65);

    // 5. Blueprint Plate Title & Crossing Counter
    brush.set("tech_letter", COL_GRAPHITE, 0.96);
    drawVectorText("LAYANG-LAYANG - FIG. 5", 80, 82, 14, 0.92);
    drawVectorText("K - C=" + crossingCount, 956, 1112, 14, 0.92);
  }

  function isSkipped(val, intervals) {
    for (const [a, b] of intervals) {
      if (a <= b) { if (val >= a && val <= b) return true; }
      else { if (val >= a || val <= b) return true; }
    }
    return false;
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(4618);
    noiseSeed(4618);
    background("#F5F8FC");

    const segs = buildSwallowKnot();
    const { pts, totalLength } = sampleClosedKnot(segs);
    const wires = [sampleWire(0), sampleWire(1)];
    const crossings = findCrossings(pts, totalLength, wires);

    // 1. Blueprint sheet, thunderhead construction arcs & terraced roofs
    drawBlueprintSheetAndRoofs(crossings.length);

    // 2. Small banking companion swallows darting in the storm gust around the main knot!
    drawBankingSwallowMini(258, 365, 0.68, -22);
    drawBankingSwallowMini(952, 412, 0.78, 18);
    drawBankingSwallowMini(618, 642, 0.85, -16);
    drawBankingSwallowMini(372, 668, 0.64, 14);

    // 3. Both sagging diagonal telephone wires with clean under-crossing gaps!
    resetState();
    brush.set("tech_wire", COL_INDIGO, 1);
    for (let wi = 0; wi < wires.length; wi++) {
      const wPts = wires[wi];
      const skipW = [];
      for (const c of crossings) {
        if (c.type === "wire" && c.wi === wi && c.over === "knot") {
          const gap = Math.min(22, Math.max(11, 12 / Math.max(c.sinTheta, 0.38)));
          skipW.push([c.sW - gap, c.sW + gap]);
        }
      }
      let cur = [];
      for (const wp of wPts) {
        if (isSkipped(wp.s, skipW)) { if (cur.length >= 2) drawStrokeChunk(cur); cur = []; }
        else cur.push([wp.x, wp.y]);
      }
      if (cur.length >= 2) drawStrokeChunk(cur);
      brush.noFill();
      brush.circle(wPts[0].x - 5, wPts[0].y, 4.5, 0.02);
      brush.circle(wPts[wPts.length - 1].x + 5, wPts[wPts.length - 1].y, 4.5, 0.02);
    }

    // Perched tiny silhouetted swallows huddled tightly along the telephone wires!
    const perchSpecs = [
      [0, 0.10, 1, 0.94], [0, 0.15, 1, 0.86], [0, 0.22, -1, 0.92],
      [0, 0.84, -1, 0.95], [0, 0.90, -1, 0.88],
      [1, 0.19, 1, 0.90], [1, 0.28, 1, 0.84], [1, 0.92, -1, 0.92]
    ];
    for (const [wi, u, face, sc] of perchSpecs) {
      const pt = wirePoint(wi, u);
      drawPerchedSwallow(pt.x, pt.y, face, sc);
    }

    // 4. Continuous Closed Cubic-Bezier Swallow Flight-Path Knot with Tidy Crossing Breaks!
    const skipKnot = [];
    for (const c of crossings) {
      const gap = Math.min(22, Math.max(12, 12.5 / Math.max(c.sinTheta, 0.38)));
      if (c.type === "knot") {
        const sU = c.over === "A" ? c.sB : c.sA;
        skipKnot.push([(sU - gap + totalLength) % totalLength, (sU + gap) % totalLength]);
      } else if (c.type === "wire" && c.over === "wire") {
        skipKnot.push([(c.sA - gap + totalLength) % totalLength, (c.sA + gap) % totalLength]);
      }
    }

    const chunks = [];
    let current = [], curVerm = null;
    for (let i = 0; i <= pts.length; i++) {
      const pt = pts[i % pts.length];
      if (isSkipped(pt.s, skipKnot)) {
        if (current.length >= 2) chunks.push({ pts: current, verm: curVerm });
        current = []; curVerm = null; continue;
      }
      if (current.length > 0 && pt.verm !== curVerm) {
        chunks.push({ pts: current, verm: curVerm }); current = [];
      }
      if (current.length > 0 && pt.isCusp) {
        current.push([pt.x, pt.y]);
        chunks.push({ pts: current, verm: curVerm });
        current = [[pt.x, pt.y]]; curVerm = pt.verm; continue;
      }
      current.push([pt.x, pt.y]); curVerm = pt.verm;
    }
    if (current.length >= 2) chunks.push({ pts: current, verm: curVerm });

    resetState();
    brush.set("tech_indigo", COL_INDIGO, 1);
    for (const ch of chunks) if (!ch.verm) drawStrokeChunk(ch.pts);
    brush.set("tech_vermilion", COL_VERMILION, 1);
    for (const ch of chunks) if (ch.verm) drawStrokeChunk(ch.pts);

    // 5. Crisp Directional Flight Chevrons & Node Labels A, B, C
    const drawChevron = (segIdx, frac, brushName, col) => {
      const sp = pts.filter(p => p.segIdx === segIdx);
      if (sp.length < 4) return;
      const idx = Math.floor(sp.length * frac);
      const p = sp[idx], pn = sp[Math.min(sp.length - 1, idx + 2)];
      const t = unitVec(pn.x - p.x, pn.y - p.y), n = { x: -t.y, y: t.x }, sz = 13;
      brush.set(brushName, col, 0.95);
      brush.line(p.x - t.x * sz + n.x * sz * 0.52, p.y - t.y * sz + n.y * sz * 0.52, p.x, p.y);
      brush.line(p.x - t.x * sz - n.x * sz * 0.52, p.y - t.y * sz - n.y * sz * 0.52, p.x, p.y);
    };
    drawChevron(0, 0.55, "tech_indigo", COL_INDIGO);
    drawChevron(14, 0.50, "tech_indigo", COL_INDIGO);
    drawChevron(10, 0.52, "tech_vermilion", COL_VERMILION);
    drawChevron(11, 0.56, "tech_vermilion", COL_VERMILION);

    for (const nd of [
      { ch: "A", x: 1042, y: 168, dx: 14, dy: -8, col: COL_INDIGO },
      { ch: "B", x: 138, y: 602, dx: -30, dy: -8, col: COL_VERMILION },
      { ch: "C", x: 802, y: 774, dx: 16, dy: 8, col: COL_VERMILION }
    ]) {
      brush.noFill();
      brush.set("tech_letter", nd.col, 1.0);
      brush.circle(nd.x, nd.y, 7.5, 0.02);
      drawVectorText(nd.ch, nd.x + nd.dx, nd.y + nd.dy, 16, 1.0);
    }

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
