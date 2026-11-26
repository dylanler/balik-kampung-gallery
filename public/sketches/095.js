(function () {
  // Scene 095: The Old Kedai Gunting Barber Chair
  // Style: Banknote Guilloche Bottle-Green Mirror (ref 069.js)
  const CX = 600, CY = 600;
  const RX_GLASS = 324, RY_GLASS = 394;
  const RX_CLIP = 310, RY_CLIP = 380;
  const RX_OUT = 474, RY_OUT = 544;

  const PAPER = "#f6f2e4";
  const INK = "#0b3626";
  const SALMON = "#df9a8a";

  let ovalArcLUT = [];

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);

    brush.add("burin", {
      type: "marker",
      weight: 1.55,
      scatter: 0,
      opacity: 238,
      spacing: 0.46,
      pressure: [1, 1],
      markerTip: false,
      noise: 0
    });

    brush.add("burinFine", {
      type: "marker",
      weight: 1.0,
      scatter: 0,
      opacity: 225,
      spacing: 0.48,
      pressure: [1, 1],
      markerTip: false,
      noise: 0
    });

    brush.add("salmonPen", {
      type: "marker",
      weight: 1.05,
      scatter: 0,
      opacity: 118,
      spacing: 0.5,
      pressure: [1, 1],
      markerTip: false,
      noise: 0
    });

    buildOvalArcLUT();
  }

  function ovalPt(thetaRad, u) {
    const rx = RX_GLASS + u * (RX_OUT - RX_GLASS);
    const ry = RY_GLASS + u * (RY_OUT - RY_GLASS);
    return [CX + rx * Math.cos(thetaRad), CY + ry * Math.sin(thetaRad)];
  }

  function buildOvalArcLUT() {
    const steps = 1080;
    const rxMid = (RX_GLASS + RX_OUT) * 0.5;
    const ryMid = (RY_GLASS + RY_OUT) * 0.5;
    ovalArcLUT = [{ t: 0, s: 0 }];
    let total = 0, px = rxMid, py = 0;
    for (let i = 1; i <= steps; i++) {
      const t = (i / steps) * Math.PI * 2;
      const x = rxMid * Math.cos(t), y = ryMid * Math.sin(t);
      total += Math.hypot(x - px, y - py);
      ovalArcLUT.push({ t, s: total });
      px = x; py = y;
    }
    for (let i = 0; i < ovalArcLUT.length; i++) ovalArcLUT[i].s /= total;
  }

  function thetaAtArcFrac(frac) {
    let f = ((frac % 1) + 1) % 1;
    let lo = 0, hi = ovalArcLUT.length - 1;
    while (lo < hi - 1) {
      const mid = (lo + hi) >> 1;
      if (ovalArcLUT[mid].s < f) lo = mid;
      else hi = mid;
    }
    const a = ovalArcLUT[lo], b = ovalArcLUT[hi];
    const k = b.s === a.s ? 0 : (f - a.s) / (b.s - a.s);
    return a.t + (b.t - a.t) * k;
  }

  function clipSegmentToOval(x1, y1, x2, y2, cx = CX, cy = CY, rx = RX_CLIP, ry = RY_CLIP) {
    const ox = (x1 - cx) / rx, oy = (y1 - cy) / ry;
    const dx = (x2 - x1) / rx, dy = (y2 - y1) / ry;
    const A = dx * dx + dy * dy;
    if (A < 1e-10) return ox * ox + oy * oy <= 1 ? [x1, y1, x2, y2] : null;
    const B = 2 * (ox * dx + oy * dy);
    const C = ox * ox + oy * oy - 1;
    const disc = B * B - 4 * A * C;
    if (disc < 0) return null;
    const sqrtD = Math.sqrt(disc);
    const s0 = Math.max(0, (-B - sqrtD) / (2 * A));
    const s1 = Math.min(1, (-B + sqrtD) / (2 * A));
    if (s1 <= s0) return null;
    return [x1 + (x2 - x1) * s0, y1 + (y2 - y1) * s0, x1 + (x2 - x1) * s1, y1 + (y2 - y1) * s1];
  }

  function emitSpline(pts, curve = 0) {
    if (pts.length < 2) return;
    if (pts.length === 2) {
      pts = [
        pts[0],
        [(pts[0][0] + pts[1][0]) * 0.5, (pts[0][1] + pts[1][1]) * 0.5, (pts[0][2] + pts[1][2]) * 0.5],
        pts[1]
      ];
    }
    brush.spline(pts, curve);
  }

  function drawSwellingLine(x1, y1, x2, y2, pressureFn, maxSteps = 32, rx = RX_CLIP, ry = RY_CLIP) {
    const clipped = clipSegmentToOval(x1, y1, x2, y2, CX, CY, rx, ry);
    if (!clipped) return;
    const [ax, ay, bx, by] = clipped;
    const dist = Math.hypot(bx - ax, by - ay);
    if (dist < 2.2) return;
    const n = Math.max(4, Math.min(maxSteps, Math.ceil(dist / 9)));
    let seg = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const x = ax + (bx - ax) * t, y = ay + (by - ay) * t;
      const p = pressureFn(x, y);
      if (p > 0.08) seg.push([x, y, Math.min(2.05, p)]);
      else {
        if (seg.length >= 2) emitSpline(seg, 0);
        seg = [];
      }
    }
    if (seg.length >= 2) emitSpline(seg, 0);
  }

  function drawClippedLine(x1, y1, x2, y2) {
    const clipped = clipSegmentToOval(x1, y1, x2, y2);
    if (clipped) brush.line(clipped[0], clipped[1], clipped[2], clipped[3]);
  }

  function drawOvalRing(u, steps = 160) {
    const pts = [];
    for (let i = 0; i <= steps + 1; i++) pts.push(ovalPt(((i % steps) / steps) * Math.PI * 2, u));
    brush.spline(pts, 0.25);
  }

  function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function smoothstep(e0, e1, x) {
    const t = clamp01((x - e0) / (e1 - e0));
    return t * t * (3 - 2 * t);
  }
  function cornerDark(x, y) {
    return smoothstep(0.60, 1.0, Math.hypot((x - CX) / RX_CLIP, (y - CY) / RY_CLIP));
  }

  function drawSpirographAt(cx, cy, radius, petals, loopDepth, phaseOffset, steps, curve = 0.2) {
    const pts = [];
    for (let i = 0; i <= steps + 1; i++) {
      const t = ((i % steps) / steps) * Math.PI * 2;
      const r = radius * (1 - loopDepth * 0.5 + loopDepth * 0.5 * Math.cos(petals * t + phaseOffset));
      const swirl = 0.075 * Math.sin(petals * t + phaseOffset);
      pts.push([cx + r * Math.cos(t + swirl), cy + r * Math.sin(t + swirl)]);
    }
    brush.spline(pts, curve);
  }

  function drawHypotrochoidRosette(cx, cy, R, r, d, loops, rotOffset, steps = 120) {
    const pts = [];
    const maxT = Math.PI * 2 * loops;
    const cr = Math.cos(rotOffset), sr = Math.sin(rotOffset);
    for (let i = 0; i <= steps + 1; i++) {
      const t = ((i % steps) / steps) * maxT;
      const x = (R - r) * Math.cos(t) + d * Math.cos(((R - r) / r) * t);
      const y = (R - r) * Math.sin(t) - d * Math.sin(((R - r) / r) * t);
      pts.push([cx + x * cr - y * sr, cy + x * sr + y * cr]);
    }
    brush.spline(pts, 0.2);
  }

  function drawSalmonUnderprint() {
    brush.noFill();
    brush.noWash();
    brush.set("salmonPen", SALMON, 0.92);
    const steps = 180;
    for (let k = 0; k < 8; k++) {
      const phase = (k / 8) * Math.PI * 2;
      const pts = [];
      for (let i = 0; i <= steps + 1; i++) {
        const th = ((i % steps) / steps) * Math.PI * 2;
        const u = 0.85 + 0.23 * Math.sin(24 * th + phase) + 0.05 * Math.cos(12 * th - phase * 0.5);
        pts.push(ovalPt(th, u));
      }
      brush.spline(pts, 0.25);
    }
    brush.set("salmonPen", SALMON, 0.78);
    for (let k = 0; k < 6; k++) {
      const phase = (k / 6) * Math.PI * 2;
      const pts = [];
      for (let i = 0; i <= steps + 1; i++) {
        const th = ((i % steps) / steps) * Math.PI * 2;
        const u = 0.34 + 0.25 * Math.sin(16 * th + phase) + 0.06 * Math.sin(32 * th - phase);
        pts.push(ovalPt(th, u));
      }
      brush.spline(pts, 0.25);
    }
    for (let c = 0; c < 4; c++) {
      const [mx, my] = ovalPt(c * (Math.PI / 2), 0.55);
      drawSpirographAt(mx, my, 82, 18, 0.56, 0, 110, 0.15);
    }
  }

  function inDoorway(x, y) {
    return x >= 340 && x <= 500 && y >= 272 && y <= 660;
  }

  function inChairMask(x, y) {
    // Tight clean silhouette mask around headrest, backrest, armrests, booster plank, cape & base
    if (x >= 554 && x <= 638 && y >= 412 && y <= 474) return true;
    if (x >= 518 && x <= 676 && y >= 474 && y <= 638) return true;
    if (x >= 464 && x <= 748 && y >= 606 && y <= 674) return true;
    if (x >= 472 && x <= 736 && y >= 672 && y <= 760) return true;
    if (x >= 584 && x <= 734 && y >= 672 && y <= 854) return true;
    if (x >= 578 && x <= 634 && y >= 756 && y <= 892) return true;
    if (Math.hypot((x - 606) / 108, (y - 900) / 38) <= 1) return true;
    if (x >= 486 && x <= 586 && y >= 778 && y <= 860) return true;
    return false;
  }

  function drawBarbershopRoom() {
    brush.noFill();
    brush.noWash();
    const FLOOR_Y = 672;

    // 1. Back wall engraving
    brush.set("burin", INK, 0.88);
    let row = 0;
    for (let y = CY - RY_CLIP; y <= FLOOR_Y; y += 5.8) {
      row++;
      drawSwellingLine(
        CX - RX_CLIP, y, CX + RX_CLIP, y,
        (x, yy) => {
          if (inDoorway(x, yy) || inChairMask(x, yy)) return 0;
          if (x > 712 && x < 824 && yy > 348 && yy < 484) return 0;
          if (x > 746 && x < 826 && yy > 504 && yy < 616) return 0;

          const sunNearDoor = smoothstep(615, 495, x) * smoothstep(260, 340, yy) * (1 - smoothstep(615, 675, yy));
          if (row % 2 === 0 && sunNearDoor > 0.55) return 0;

          const topDark = 1 - smoothstep(215, 315, yy);
          const rightDark = smoothstep(700, 885, x);
          const c = cornerDark(x, yy);
          const p = 0.42 + topDark * 0.58 + rightDark * 0.58 + c * 0.54 - sunNearDoor * 0.34;
          return clamp01(p) * 1.28;
        },
        34
      );
    }

    // Shadow corner cross-hatching
    brush.set("burinFine", INK, 0.8);
    for (let d = -260; d <= 520; d += 8.2) {
      drawSwellingLine(
        CX - RX_CLIP, 210 + d, CX + RX_CLIP, 210 + d + 280,
        (x, y) => {
          if (y > FLOOR_Y || inDoorway(x, y) || inChairMask(x, y)) return 0;
          if (x > 710 && x < 828 && y > 344 && y < 620) return 0;
          const dark = Math.max(cornerDark(x, y), (1 - smoothstep(220, 290, y)) * 0.78, smoothstep(795, 895, x) * 0.88);
          return dark > 0.44 ? (dark - 0.34) * 1.18 : 0;
        },
        28
      );
    }

    // 2. Checkered vintage barbershop floor tiles with sunlit doorway patch & deep corner shading
    const tileRows = [672, 704, 742, 788, 844, 912, 984];
    brush.set("burin", INK, 0.92);
    for (let j = 0; j < tileRows.length - 1; j++) {
      const y1 = tileRows[j], y2 = tileRows[j + 1];
      drawSwellingLine(CX - RX_CLIP, y1, CX + RX_CLIP, y1, (x, y) => inChairMask(x, y) ? 0 : 0.85, 28);

      const numCols = 9;
      for (let c = 0; c < numCols; c++) {
        const isDarkTile = (j + c) % 2 === 1;
        const u0 = (c - 4.5) / 4.5, u1 = (c - 3.5) / 4.5;
        const spread1 = 235 + (y1 - FLOOR_Y) * 0.95, spread2 = 235 + (y2 - FLOOR_Y) * 0.95;
        const x1L = 560 + u0 * spread1, x1R = 560 + u1 * spread1;
        const x2L = 560 + u0 * spread2, x2R = 560 + u1 * spread2;

        drawSwellingLine(x1L, y1, x2L, y2, (x, y) => inChairMask(x, y) ? 0 : 0.78, 12);

        if (isDarkTile) {
          brush.set("burinFine", INK, 0.88);
          for (let yy = y1 + 4; yy < y2 - 2; yy += 5.0) {
            const f = (yy - y1) / (y2 - y1);
            drawSwellingLine(lerp(x1L, x2L, f) + 2, yy, lerp(x1R, x2R, f) - 2, yy, (x, y) => {
              if (inChairMask(x, y)) return 0;
              const sunCenter = 430 + (y - FLOOR_Y) * 0.42;
              if (Math.abs(x - sunCenter) < 92 && y < 860) return 0.2;
              return 0.78 + cornerDark(x, y) * 0.55;
            }, 14);
          }
          brush.set("burin", INK, 0.92);
        }
      }
    }

    // 3. Sunny Open Glass-Door Shopfront & Iconic Spinning Striped Barber Pole Outside
    brush.set("burin", INK, 1.22);
    drawClippedLine(342, 274, 498, 274); drawClippedLine(342, 274, 342, 658); drawClippedLine(498, 274, 498, 658);
    drawClippedLine(352, 286, 488, 286); drawClippedLine(352, 286, 352, 658); drawClippedLine(488, 286, 488, 658);
    drawClippedLine(352, 342, 488, 342);
    brush.set("burinFine", INK, 0.7);
    for (let ly = 296; ly < 338; ly += 10) drawClippedLine(354, ly, 486, ly);

    brush.set("burinFine", INK, 0.42);
    for (const sy of [356, 372, 392]) drawClippedLine(358, sy, 482, sy);

    // Spinning striped barber pole
    const px = 420, pyTop = 376, pyBot = 582, pw = 24;
    brush.set("burin", INK, 1.15);
    drawClippedLine(px - pw, pyTop, px + pw, pyTop); drawClippedLine(px - pw, pyBot, px + pw, pyBot);
    drawClippedLine(px - pw, pyTop, px - pw, pyBot); drawClippedLine(px + pw, pyTop, px + pw, pyBot);
    const domeTop = []; for (let a = 180; a <= 360; a += 18) domeTop.push([px + cos(a) * pw, pyTop + sin(a) * 18]);
    brush.spline(domeTop, 0.4);
    const domeBot = []; for (let a = 0; a <= 180; a += 18) domeBot.push([px + cos(a) * pw, pyBot + sin(a) * 16]);
    brush.spline(domeBot, 0.4);

    for (let sy = pyTop; sy <= pyBot - 22; sy += 42) {
      brush.set("burin", INK, 1.05);
      for (let d = 0; d <= 12; d += 3.2) drawClippedLine(px - pw + 2, sy + d, px + pw - 2, sy + d + 20);
      brush.set("salmonPen", SALMON, 1.38);
      for (let d = 20; d <= 28; d += 3.2) drawClippedLine(px - pw + 2, sy + d, px + pw - 2, sy + d + 20);
    }
    brush.set("burinFine", INK, 0.65);
    drawClippedLine(px - pw + 6, pyTop + 4, px - pw + 6, pyBot - 4);

    // 4. Right Wall: Vintage Hairstyle Poster Chart (authentic silhouettes!) & Tear-Off Lunar Calendar
    brush.set("burin", INK, 1.05);
    const drawBox = (x1, y1, x2, y2) => {
      drawClippedLine(x1, y1, x2, y1); drawClippedLine(x2, y1, x2, y2);
      drawClippedLine(x2, y2, x1, y2); drawClippedLine(x1, y2, x1, y1);
    };
    drawBox(714, 350, 822, 482);
    drawBox(720, 356, 816, 476);
    brush.set("burinFine", INK, 0.78);
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 3; c++) {
        const hx = 736 + c * 32, hy = 386 + r * 54;
        drawBox(hx - 12, hy - 20, hx + 12, hy + 20);
        // Retro parted/pompadour silhouette head + collar shoulders
        brush.spline([[hx - 8, hy - 5], [hx - 7, hy - 14], [hx, hy - 16], [hx + 8, hy - 12], [hx + 7, hy - 4]], 0.45);
        for (let y = hy - 14; y <= hy - 7; y += 2.5) drawClippedLine(hx - 6, y, hx + 6, y);
        brush.spline([[hx - 6, hy - 4], [hx - 5, hy + 6], [hx, hy + 9], [hx + 5, hy + 6], [hx + 6, hy - 4]], 0.45);
        brush.spline([[hx - 10, hy + 18], [hx - 4, hy + 12], [hx + 4, hy + 12], [hx + 10, hy + 18]], 0.3);
      }
    }

    // Tear-off Chinese-Malay lunar wall calendar
    drawBox(748, 506, 824, 614);
    brush.set("salmonPen", SALMON, 1.32);
    for (let y = 510; y <= 534; y += 3.5) drawClippedLine(752, y, 820, y);
    brush.set("burin", INK, 1.15);
    drawClippedLine(768, 548, 768, 594); drawClippedLine(762, 554, 768, 548); drawClippedLine(762, 594, 774, 594);
    drawBox(784, 548, 808, 570); drawBox(784, 570, 808, 594);
    brush.set("burinFine", INK, 0.65);
    drawClippedLine(756, 604, 816, 604);

    // 5. Left Shelf Counter with Vintage Hair Tonic Bottles & Talcum Brush
    brush.set("burin", INK, 1.12);
    drawClippedLine(292, 620, 476, 620); drawClippedLine(292, 630, 476, 630);
    const drawBottle = (bx, bw, bh) => {
      brush.set("burin", INK, 1.0);
      drawBox(bx - bw * 0.5, 620 - bh, bx + bw * 0.5, 620);
      drawBox(bx - bw * 0.22, 620 - bh - 16, bx + bw * 0.22, 620 - bh);
      brush.set("burinFine", INK, 0.8);
      for (let y = 620 - bh + 16; y < 616; y += 4.5) drawClippedLine(bx - bw * 0.42, y, bx + bw * 0.15, y);
    };
    drawBottle(334, 24, 56); drawBottle(368, 20, 44); drawBottle(404, 26, 62);
    brush.set("burin", INK, 1.0); drawBox(434, 596, 456, 620);
    brush.set("burinFine", INK, 0.82);
    for (let x = 431; x <= 459; x += 4) drawClippedLine(x, 596, x + (x - 445) * 0.35, 572);

    // =========================================================================
    // 6. HERO VINTAGE EMERALD-VINYL & CHROME BARBER CHAIR WITH KID BOOSTER PLANK
    // =========================================================================
    // Pedestal base
    brush.set("burin", INK, 1.25);
    const basePts = [], baseTop = [];
    for (let i = 0; i <= 36; i++) {
      const a = (i / 36) * Math.PI * 2;
      basePts.push([606 + 104 * Math.cos(a), 900 + 34 * Math.sin(a)]);
      baseTop.push([606 + 88 * Math.cos(a), 890 + 26 * Math.sin(a)]);
    }
    brush.spline(basePts, 0.25);
    brush.spline(baseTop, 0.25);
    brush.set("burinFine", INK, 0.9);
    for (let a = -15; a <= 195; a += 7) {
      if (a > 105 && a < 145) continue;
      const r = radians(a);
      drawClippedLine(606 + 88 * Math.cos(r), 890 + 26 * Math.sin(r), 606 + 104 * Math.cos(r), 900 + 34 * Math.sin(r));
    }

    // Hydraulic pump column & pedal
    brush.set("burin", INK, 1.2);
    drawClippedLine(584, 756, 584, 888); drawClippedLine(628, 756, 628, 888);
    brush.set("burinFine", INK, 0.88);
    for (const cx of [589, 594, 616, 622]) drawClippedLine(cx, 758, cx, 886);
    brush.set("burin", INK, 1.2);
    drawClippedLine(628, 848, 696, 858); drawClippedLine(628, 856, 694, 866);

    // Ribbed footrest
    drawClippedLine(584, 774, 526, 826); drawClippedLine(584, 788, 536, 832);
    drawBox(490, 820, 578, 854);
    brush.set("burinFine", INK, 0.85);
    for (let rx = 498; rx <= 570; rx += 8) drawClippedLine(rx, 824, rx, 850);

    // Headrest
    brush.set("burin", INK, 1.15);
    drawClippedLine(582, 462, 582, 480); drawClippedLine(610, 462, 610, 480);
    brush.spline([[562, 422], [596, 414], [630, 422], [634, 444], [626, 462], [566, 462], [558, 444], [562, 422]], 0.4);
    brush.set("burinFine", INK, 0.85);
    for (let y = 422; y <= 456; y += 4.6) drawSwellingLine(562, y, 630, y, (x) => x < 584 ? 0.22 : 0.96, 12);

    // Tall tufted emerald-vinyl backrest with rich 3D tonal cross-engraving on shadow side!
    brush.set("burin", INK, 1.32);
    brush.spline([[536, 482], [596, 476], [658, 482], [672, 512], [670, 626], [524, 626], [522, 512], [536, 482]], 0.3);
    brush.set("burinFine", INK, 0.82);
    brush.spline([[544, 490], [596, 485], [650, 490], [662, 516], [660, 618], [534, 618], [532, 516], [544, 490]], 0.3);

    brush.set("burin", INK, 0.94);
    for (let y = 492; y <= 616; y += 4.4) {
      drawSwellingLine(534, y, 660, y, (x, yy) => {
        const hi = smoothstep(66, 12, Math.hypot(x - 562, yy - 530));
        if (hi > 0.62) return 0.14;
        return 0.62 + smoothstep(572, 658, x) * 0.8 + smoothstep(576, 616, yy) * 0.5 - hi * 0.42;
      }, 24);
    }
    // Deep emerald-vinyl cross-hatch on shadowed right backrest flank
    brush.set("burinFine", INK, 0.84);
    for (let x = 602; x <= 658; x += 5.5) drawClippedLine(x, 494, x, 616);

    brush.set("burin", INK, 1.08);
    for (const bx of [564, 598, 632]) {
      drawClippedLine(bx, 492, bx, 616);
      brush.circle(bx, 554, 4.5);
    }

    // Thick cushioned seat base
    brush.set("burin", INK, 1.28);
    drawBox(504, 678, 704, 756);
    brush.set("burinFine", INK, 0.94);
    for (let y = 684; y <= 752; y += 4.4) {
      drawSwellingLine(508, y, 700, y, (x) => (x > 588 && x < 722) ? 0 : 0.72 + smoothstep(525, 588, x) * 0.6, 22);
    }

    // Curved chrome armrests (open bright paper specular core!)
    const drawArmrest = (ax1, ax2) => {
      brush.set("burin", INK, 1.25);
      drawBox(ax1, 612, ax2, 636);
      drawClippedLine(ax1 + 6, 636, ax1 + 6, 738); drawClippedLine(ax2 - 6, 636, ax2 - 6, 738);
      brush.set("burinFine", INK, 0.75);
      drawClippedLine(ax1 + 4, 628, ax2 - 4, 628);
    };
    drawArmrest(474, 520); drawArmrest(686, 734);

    // Iconic Malaysian smoothed wooden kid booster plank laid cleanly across armrests!
    brush.set("burin", INK, 1.35);
    brush.spline([[468, 612], [744, 612], [730, 650], [482, 650], [468, 612]], 0.05);
    drawClippedLine(482, 650, 482, 668); drawClippedLine(730, 650, 730, 668); drawClippedLine(482, 668, 730, 668);
    brush.set("burinFine", INK, 0.72);
    for (let py = 618; py <= 644; py += 5.5) {
      drawSwellingLine(476, py, 736, py, (x) => (1 - smoothstep(10, 95, Math.abs(x - 606))) > 0.55 ? 0.16 : 0.65, 24);
    }
    brush.set("burin", INK, 0.98);
    for (let py = 653; py <= 665; py += 3.2) drawClippedLine(484, py, 728, py);

    // Draped checkered barber cloth cape cascading down right side
    brush.set("burin", INK, 1.18);
    brush.spline([[594, 668], [712, 668], [728, 745], [718, 838], [672, 852], [634, 834], [596, 844], [588, 756], [594, 668]], 0.35);
    brush.set("burinFine", INK, 0.76);
    for (const fx of [618, 646, 674, 700]) brush.spline([[fx, 672], [fx + 6, 748], [fx - 2, 836]], 0.45);
    for (let fy = 690; fy <= 825; fy += 24) brush.spline([[592, fy], [656, fy + 8], [720, fy - 2]], 0.4);
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 4; c++) {
        if ((r + c) % 2 === 1) continue;
        const cx0 = 598 + c * 28, cy0 = 694 + r * 24;
        for (let y = cy0 + 4; y < cy0 + 20; y += 4.5) drawClippedLine(cx0 + 3, y, cx0 + 23, y);
      }
    }

    // Subtle mirror glass sheen glints
    brush.set("burinFine", INK, 0.42);
    drawClippedLine(368, 430, 488, 295);
    drawClippedLine(390, 452, 515, 312);
  }

  function drawMirrorBevel() {
    brush.noFill();
    brush.set("burin", INK, 1.18); drawOvalRing(-0.092, 180);
    brush.set("burin", INK, 1.38); drawOvalRing(0.0, 200);
    for (let i = 0; i < 136; i++) {
      const th = thetaAtArcFrac(i / 136);
      const shade = 0.5 - 0.5 * Math.cos(th - Math.PI * 0.25);
      if ((shade < 0.22 && i % 2 === 0) || shade < 0.12) continue;
      const p1 = ovalPt(th, -0.09), p2 = ovalPt(th, -0.004);
      brush.set("burinFine", INK, 0.45 + shade * 0.65);
      brush.line(p1[0], p1[1], p2[0], p2[1]);
    }
  }

  function drawGuillocheFrame() {
    brush.noFill();
    brush.noWash();

    brush.set("burinFine", INK, 0.85);
    drawOvalRing(0.025, 180); drawOvalRing(0.115, 180);
    brush.set("burin", INK, 1.05); drawOvalRing(0.132, 180);

    brush.set("burinFine", INK, 0.9);
    for (let i = 0; i < 80; i++) {
      const th = thetaAtArcFrac(i / 80);
      const [bx, by] = ovalPt(th, 0.07);
      drawSpirographAt(bx, by, 5.2, 4, 0.18, th, 14, 0.35);
    }

    brush.set("burinFine", INK, 0.78);
    const drawCycloidChain = (uBase, ampU, ampTh, loops, steps) => {
      const pts = [];
      for (let i = 0; i <= steps + 1; i++) {
        const th = ((i % steps) / steps) * Math.PI * 2;
        pts.push(ovalPt(th + ampTh * Math.cos(loops * th), uBase + ampU * Math.sin(loops * th)));
      }
      brush.spline(pts, 0.2);
    };
    drawCycloidChain(0.175, 0.036, 0.018, 60, 420);
    drawCycloidChain(0.835, 0.036, 0.018, 72, 460);

    brush.set("burinFine", INK, 0.82);
    const rSteps = 210;
    for (let k = 0; k < 9; k++) {
      const phase = (k / 9) * Math.PI * 2, pts = [];
      for (let i = 0; i <= rSteps + 1; i++) {
        const th = ((i % rSteps) / rSteps) * Math.PI * 2;
        pts.push(ovalPt(th, 0.505 + 0.24 * Math.sin(16 * th + phase) + 0.045 * Math.cos(32 * th - phase * 2)));
      }
      brush.spline(pts, 0.2);
    }
    brush.set("burinFine", INK, 0.65);
    for (let k = 0; k < 5; k++) {
      const phase = (k / 5) * Math.PI * 2, pts = [];
      for (let i = 0; i <= rSteps + 1; i++) {
        const th = ((i % rSteps) / rSteps) * Math.PI * 2;
        pts.push(ovalPt(th, 0.505 + 0.155 * Math.cos(32 * th + phase) + 0.075 * Math.sin(16 * th - phase)));
      }
      brush.spline(pts, 0.2);
    }

    for (let i = 0; i < 16; i++) {
      const th = thetaAtArcFrac(i / 16);
      const [rx, ry] = ovalPt(th, 0.505);
      if (i % 4 === 0) {
        brush.set("burin", INK, 1.02);
        drawHypotrochoidRosette(rx, ry, 58, 14.5, 22, 1, th, 96);
        brush.set("burinFine", INK, 0.88);
        drawHypotrochoidRosette(rx, ry, 58, 14.5, 22, 1, th + Math.PI / 8, 96);
        drawSpirographAt(rx, ry, 60, 16, 0.42, th, 110, 0.2);
        drawSpirographAt(rx, ry, 34, 12, 0.5, th, 90, 0.2);
        brush.set("burin", INK, 1.15);
        drawSpirographAt(rx, ry, 13, 8, 0.24, th, 36, 0.25);
        for (let a = 0; a < 10; a++) {
          const ang = (a / 10) * Math.PI * 2;
          brush.line(rx + Math.cos(ang) * 6, ry + Math.sin(ang) * 6, rx + Math.cos(ang) * 19, ry + Math.sin(ang) * 19);
        }
      } else {
        brush.set("burinFine", INK, 0.9);
        drawSpirographAt(rx, ry, 45, 12, 0.48, th, 90, 0.2);
        drawHypotrochoidRosette(rx, ry, 42, 12, 17, 2, th, 100);
        brush.set("burin", INK, 1.0);
        drawSpirographAt(rx, ry, 10, 6, 0.2, th, 28, 0.25);
      }
    }

    brush.set("burin", INK, 1.05); drawOvalRing(0.885, 200);
    brush.set("burinFine", INK, 0.85); drawOvalRing(0.902, 200);
    brush.set("burinFine", INK, 0.78);
    for (let i = 0; i < 180; i++) {
      const th = thetaAtArcFrac(i / 180);
      const p1 = ovalPt(th, 0.904), p2 = ovalPt(th, 0.944);
      brush.line(p1[0], p1[1], p2[0], p2[1]);
    }
    brush.set("burin", INK, 1.42); drawOvalRing(0.948, 220);
    brush.set("burinFine", INK, 0.9); drawOvalRing(0.968, 220);

    const sc1 = [], sc2 = [];
    for (let i = 0; i <= 381; i++) {
      const th = ((i % 380) / 380) * Math.PI * 2;
      sc1.push(ovalPt(th, 0.968 + 0.056 * Math.pow(Math.abs(Math.sin(30 * th)), 0.75)));
      sc2.push(ovalPt(th, 0.968 + 0.044 * Math.pow(Math.abs(Math.cos(30 * th)), 0.75)));
    }
    brush.set("burin", INK, 0.95); brush.spline(sc1, 0.15);
    brush.set("burinFine", INK, 0.82); brush.spline(sc2, 0.15);

    for (let i = 0; i < 96; i++) {
      const frac = i / 96, th = -0.18 * Math.PI + frac * 0.9 * Math.PI, str = Math.sin(frac * Math.PI);
      const p1 = ovalPt(th, 1.042), p2 = ovalPt(th, 1.042 + 0.025 + str * 0.052);
      brush.set("burinFine", INK, 0.36 + str * 0.54);
      brush.line(p1[0], p1[1], p2[0], p2[1]);
    }
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(9505);
    noiseSeed(9505);
    background(PAPER);

    drawSalmonUnderprint();
    drawBarbershopRoom();
    drawMirrorBevel();
    drawGuillocheFrame();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
