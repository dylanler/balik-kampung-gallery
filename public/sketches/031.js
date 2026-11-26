(function () {
  // Scene 031: Racing Tamiya Mini 4WD in Retro Shops (Lumba Kereta Tamiya di Kedai Mainan)
  // Style: Shonen G-Pen Action Speedline Spread (BA #070 inspired)

  let PANEL1, PANEL2;

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);

    brush.add("gpen", {
      type: "marker",
      weight: 3.2,
      scatter: 0,
      opacity: 255,
      spacing: 0.22,
      pressure: [1, 1, 1],
      markerTip: false,
      noise: 0
    });

    brush.add("gpenFlat", {
      type: "marker",
      weight: 4.0,
      scatter: 0,
      opacity: 255,
      spacing: 0.25,
      pressure: [1, 1, 1],
      markerTip: false,
      noise: 0
    });

    brush.add("speedPen", {
      type: "marker",
      weight: 2.6,
      scatter: 0,
      opacity: 255,
      spacing: 0.26,
      pressure: [1.0, 0.42, 0.04],
      markerTip: false,
      noise: 0
    });

    brush.add("finePen", {
      type: "marker",
      weight: 1.4,
      scatter: 0,
      opacity: 255,
      spacing: 0.25,
      pressure: [0.12, 1.0, 0.12],
      markerTip: false,
      noise: 0
    });
  }

  function panel1BottomY(x) {
    return 958 + (624 - 958) * ((x - 56) / (1144 - 56));
  }

  function polyWash(pts, col, alpha) {
    brush.noStroke();
    brush.noFill();
    brush.noHatch();
    brush.noMass();
    brush.wash(col, alpha !== undefined ? alpha : 255);
    brush.beginShape(0);
    for (let i = 0; i < pts.length; i++) brush.vertex(pts[i][0], pts[i][1]);
    brush.endShape(CLOSE);
    brush.noWash();
  }

  function inkLine(x1, y1, x2, y2, col, weight, tool) {
    brush.noWash();
    brush.noFill();
    brush.noHatch();
    brush.set(tool || "gpen", col || "#09090d", weight || 1.0);
    brush.line(x1, y1, x2, y2);
  }

  function inkPoly(pts, col, weight, tool) {
    brush.noWash();
    brush.noFill();
    brush.noHatch();
    brush.set(tool || "gpen", col || "#09090d", weight || 1.0);
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      brush.line(a[0], a[1], b[0], b[1]);
    }
  }

  function inkSpline(pts, col, weight, curve, tool) {
    if (pts.length < 2) return;
    brush.noWash();
    brush.noFill();
    brush.noHatch();
    brush.set(tool || "gpen", col || "#09090d", weight || 1.0);
    brush.spline(pts, curve !== undefined ? curve : 0.35);
  }

  function pointInPoly(px, py, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const xi = poly[i][0], yi = poly[i][1];
      const xj = poly[j][0], yj = poly[j][1];
      const hit = ((yi > py) !== (yj > py)) &&
        (px < (xj - xi) * (py - yi) / ((yj - yi) || 1e-9) + xi);
      if (hit) inside = !inside;
    }
    return inside;
  }

  function rayIntersectPoly(ox, oy, dx, dy, poly) {
    let minT = Infinity;
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i], b = poly[(i + 1) % poly.length];
      const ex = b[0] - a[0], ey = b[1] - a[1];
      const denom = dx * ey - dy * ex;
      if (Math.abs(denom) < 1e-8) continue;
      const t = ((a[0] - ox) * ey - (a[1] - oy) * ex) / denom;
      const u = ((a[0] - ox) * dy - (a[1] - oy) * dx) / denom;
      if (t > 0 && u >= -0.001 && u <= 1.001 && t < minT) minT = t;
    }
    return minT === Infinity ? null : minT;
  }

  function drawHalftoneDots(bounds, spacing, angleDeg, radiusFn, col) {
    const rad = angleDeg * Math.PI / 180;
    const ca = Math.cos(rad), sa = Math.sin(rad);
    const cx = (bounds.minX + bounds.maxX) * 0.5;
    const cy = (bounds.minY + bounds.maxY) * 0.5;
    const diag = Math.hypot(bounds.maxX - bounds.minX, bounds.maxY - bounds.minY) * 0.58;

    brush.noStroke();
    brush.noFill();
    brush.noHatch();
    brush.noMass();
    brush.wash(col || "#111116", 255);

    for (let u = -diag; u <= diag; u += spacing) {
      for (let v = -diag; v <= diag; v += spacing) {
        const x = cx + u * ca - v * sa;
        const y = cy + u * sa + v * ca;
        if (x < bounds.minX || x > bounds.maxX || y < bounds.minY || y > bounds.maxY) continue;
        const r = radiusFn(x, y);
        if (r >= 0.8) brush.circle(x, y, r, 0);
      }
    }
    brush.noWash();
  }

  function drawFiveStar(cx, cy, rOut, rIn, col, strokeCol) {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const a = (-90 + i * 36) * Math.PI / 180;
      const r = i % 2 === 0 ? rOut : rIn;
      pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
    }
    polyWash(pts, col, 255);
    if (strokeCol) inkPoly(pts, strokeCol, 0.55, "finePen");
  }

  // Track curve parameterized LEFT -> RIGHT sweeping UP over a soaring banked bend!
  // u=0 (foreground lower-left entry) -> u=0.5 (soaring high banked apex) -> u=1.0 (receding right)
  function trackPoint(u, laneOffset) {
    const p0 = [38, 868];
    const p1 = [280, 412];
    const p2 = [825, 295];
    const p3 = [1162, 435];

    const mt = 1 - u;
    const cx = mt * mt * mt * p0[0] + 3 * mt * mt * u * p1[0] + 3 * mt * u * u * p2[0] + u * u * u * p3[0];
    const cy = mt * mt * mt * p0[1] + 3 * mt * mt * u * p1[1] + 3 * mt * u * u * p2[1] + u * u * u * p3[1];

    // Forward tangent dx > 0 everywhere!
    const dx = 3 * mt * mt * (p1[0] - p0[0]) + 6 * mt * u * (p2[0] - p1[0]) + 3 * u * u * (p3[0] - p2[0]);
    const dy = 3 * mt * mt * (p1[1] - p0[1]) + 6 * mt * u * (p2[1] - p1[1]) + 3 * u * u * (p3[1] - p2[1]);
    const len = Math.hypot(dx, dy) || 1;
    // Outward downward normal (+ny points down-right toward outer foreground rim!)
    const nx = -dy / len;
    const ny = dx / len;

    // Perspective track width widens dramatically toward foreground-left (u -> 0)
    const halfW = lerp(242, 78, Math.pow(u, 0.85));
    return [cx + nx * laneOffset * halfW, cy + ny * laneOffset * halfW, dx / len, dy / len, nx, ny, halfW];
  }

  function buildRibbon(uMin, uMax, steps, offA, offB) {
    const top = [], bot = [];
    for (let i = 0; i <= steps; i++) {
      const u = lerp(uMin, uMax, i / steps);
      const a = trackPoint(u, offA);
      const b = trackPoint(u, offB);
      top.push([a[0], a[1]]);
      bot.push([b[0], b[1]]);
    }
    return top.concat(bot.reverse());
  }

  // Retro Malaysian hobby-shop wall shelves + hanging motor/roller blister packs
  function drawHobbyShopBackground() {
    // Overhead fluorescent light tubes casting manga shop glow
    const tubes = [
      [[145, 78], [448, 108], [442, 122], [140, 92]],
      [[680, 96], [1052, 72], [1056, 86], [684, 110]]
    ];
    for (const tb of tubes) {
      polyWash(tb, "#ffffff", 255);
      inkPoly(tb, "#111218", 0.75, "finePen");
    }

    // Left wall stacked Tamiya Mini 4WD model-box shelves
    const shelfRows = [
      { yL: 112, yR: 158, hL: 58, hR: 40 },
      { yL: 182, yR: 208, hL: 62, hR: 42 },
      { yL: 256, yR: 262, hL: 64, hR: 44 }
    ];
    for (let r = 0; r < shelfRows.length; r++) {
      const sr = shelfRows[r];
      inkLine(60, sr.yL + sr.hL, 455, sr.yR + sr.hR, "#0d0e13", 1.15, "gpen");
      inkLine(60, sr.yL + sr.hL + 5, 455, sr.yR + sr.hR + 4, "#0d0e13", 0.6, "finePen");
      const cols = 5;
      for (let c = 0; c < cols; c++) {
        const t0 = c / cols, t1 = (c + 0.92) / cols;
        const x0 = lerp(66, 442, t0), x1 = lerp(66, 442, t1);
        const y0 = lerp(sr.yL, sr.yR, t0), y1 = lerp(sr.yL, sr.yR, t1);
        const h0 = lerp(sr.hL, sr.hR, t0), h1 = lerp(sr.hL, sr.hR, t1);

        const boxPts = [[x0, y0], [x1, y1], [x1, y1 + h1], [x0, y0 + h0]];
        polyWash(boxPts, "#f6f7fa", 255);
        const stripeCol = (r + c) % 3 === 0 ? "#1E68C8" : ((r + c) % 3 === 1 ? "#E33238" : "#222530");
        polyWash([
          [x0 + 3, y0 + 3], [x1 - 3, y1 + 3],
          [x1 - 3, y1 + h1 * 0.30], [x0 + 3, y0 + h0 * 0.30]
        ], stripeCol, (r + c) % 3 === 2 ? 42 : 210);
        // Dynamic car box cover slash + miniature star motif
        inkLine(x0 + 8, y0 + h0 * 0.72, x1 - 10, y1 + h1 * 0.44, "#15161c", 0.72, "finePen");
        inkLine(x0 + 12, y0 + h0 * 0.80, x1 - 8, y1 + h1 * 0.56, "#15161c", 0.5, "finePen");
        inkPoly(boxPts, "#101116", 0.8, "finePen");
      }
    }

    // Right wall pegboard with hanging motor & brass-roller blister cards
    for (let gx = 790; gx <= 1126; gx += 32) {
      for (let gy = 112; gy <= 340; gy += 28) {
        brush.noStroke();
        brush.wash("#191b22", 145);
        brush.circle(gx, gy, 2.0, 0);
        brush.noWash();
      }
    }
    const blisters = [
      [800, 118, 60, 82, "#E33238"],
      [874, 112, 62, 86, "#1E68C8"],
      [950, 108, 64, 88, "#F4C430"],
      [1028, 102, 68, 92, "#1E68C8"],
      [822, 222, 60, 80, "#F4C430"],
      [896, 218, 62, 82, "#E33238"],
      [974, 214, 64, 84, "#1E68C8"],
      [1050, 208, 66, 86, "#E33238"]
    ];
    for (const [bx, by, bw, bh, acc] of blisters) {
      const card = [[bx, by], [bx + bw, by - 2], [bx + bw, by + bh - 2], [bx, by + bh]];
      polyWash(card, "#ffffff", 255);
      polyWash([[bx + 2, by + 2], [bx + bw - 2, by], [bx + bw - 2, by + 18], [bx + 2, by + 20]], acc, 225);
      inkPoly([[bx + 9, by + 28], [bx + bw - 9, by + 26], [bx + bw - 9, by + bh - 10], [bx + 9, by + bh - 8]], "#14161c", 0.62, "finePen");
      brush.noWash();
      brush.set("finePen", "#14161c", 0.68);
      brush.circle(bx + bw * 0.36, by + bh * 0.62, 8.5, 0);
      brush.circle(bx + bw * 0.66, by + bh * 0.60, 8.5, 0);
      inkPoly(card, "#0c0d12", 0.82, "finePen");
      inkLine(bx + bw * 0.5, by - 7, bx + bw * 0.5, by + 7, "#0c0d12", 0.85, "gpen");
    }
  }

  // Excited 90s Malaysian kids leaning eagerly over the upper hobby-shop track barrier!
  function drawExcitedKids() {
    const dy = -68;
    // Kid 1 (left-center, spiky hair, leaning forward gripping a screwdriver & shouting!)
    const k1Torso = [[438, 395 + dy], [462, 286 + dy], [545, 280 + dy], [588, 322 + dy], [582, 392 + dy]];
    polyWash(k1Torso, "#ffffff", 255);
    polyWash([[456, 316 + dy], [568, 310 + dy], [574, 336 + dy], [450, 342 + dy]], "#1E68C8", 220);
    inkPoly(k1Torso, "#09090d", 1.35, "gpen");
    const k1Face = [[478, 224 + dy], [544, 218 + dy], [556, 264 + dy], [534, 294 + dy], [492, 294 + dy], [472, 262 + dy]];
    polyWash(k1Face, "#ffffff", 255);
    const k1Hair = [
      [462, 248 + dy], [452, 214 + dy], [478, 208 + dy], [488, 178 + dy], [516, 194 + dy],
      [546, 178 + dy], [552, 206 + dy], [576, 214 + dy], [554, 246 + dy], [536, 224 + dy], [492, 226 + dy]
    ];
    polyWash(k1Hair, "#11131a", 255);
    inkPoly(k1Face, "#09090d", 1.25, "gpen");
    polyWash([[496, 250 + dy], [510, 248 + dy], [510, 260 + dy], [496, 260 + dy]], "#09090d", 255);
    polyWash([[526, 248 + dy], [540, 248 + dy], [540, 260 + dy], [526, 260 + dy]], "#09090d", 255);
    polyWash([[504, 268 + dy], [534, 268 + dy], [530, 285 + dy], [508, 285 + dy]], "#14161e", 255);
    // Raised fist gripping classic red-handled screwdriver!
    inkLine(578, 302 + dy, 616, 254 + dy, "#09090d", 1.5, "gpen");
    polyWash([[596, 232 + dy], [622, 220 + dy], [634, 242 + dy], [608, 256 + dy]], "#E33238", 255);
    inkPoly([[596, 232 + dy], [622, 220 + dy], [634, 242 + dy], [608, 256 + dy]], "#09090d", 1.0, "gpen");

    // Kid 2 (center-right, baseball cap backwards, gripping yellow Tamiya parts toolbox!)
    const k2Torso = [[612, 368 + dy], [626, 272 + dy], [716, 268 + dy], [752, 320 + dy], [748, 368 + dy]];
    polyWash(k2Torso, "#242834", 255);
    inkPoly(k2Torso, "#09090d", 1.35, "gpen");
    const k2Face = [[644, 212 + dy], [708, 210 + dy], [716, 254 + dy], [692, 280 + dy], [656, 280 + dy], [638, 252 + dy]];
    polyWash(k2Face, "#ffffff", 255);
    const k2Cap = [[634, 224 + dy], [648, 186 + dy], [706, 184 + dy], [724, 218 + dy], [758, 224 + dy], [752, 236 + dy], [636, 234 + dy]];
    polyWash(k2Cap, "#E33238", 255);
    inkPoly(k2Cap, "#09090d", 1.2, "gpen");
    inkPoly(k2Face, "#09090d", 1.2, "gpen");
    polyWash([[656, 238 + dy], [668, 238 + dy], [668, 248 + dy], [656, 248 + dy]], "#09090d", 255);
    polyWash([[684, 238 + dy], [696, 238 + dy], [696, 248 + dy], [684, 248 + dy]], "#09090d", 255);
    inkSpline([[664, 260 + dy], [678, 268 + dy], [692, 260 + dy]], "#09090d", 1.1, 0.4, "gpen");
    polyWash([[642, 314 + dy], [734, 306 + dy], [738, 350 + dy], [646, 356 + dy]], "#F4C430", 255);
    inkPoly([[642, 314 + dy], [734, 306 + dy], [738, 350 + dy], [646, 356 + dy]], "#09090d", 1.15, "gpen");
    inkLine(668, 309 + dy, 710, 305 + dy, "#09090d", 1.2, "gpen");
  }

  function drawPanel1DramaTone() {
    const bands = [
      { start: 0.50, col: "#14161e", alpha: 22 },
      { start: 0.65, col: "#101218", alpha: 40 },
      { start: 0.78, col: "#0c0e14", alpha: 64 },
      { start: 0.88, col: "#090a0f", alpha: 96 }
    ];
    for (const b of bands) {
      const yL = 56 + (958 - 56) * b.start;
      const yR = 56 + (624 - 56) * b.start;
      polyWash([[56, yL], [1144, yR], [1144, 624], [56, 958]], b.col, b.alpha);
    }

    drawHalftoneDots({ minX: 60, maxX: 1140, minY: 365, maxY: 954 }, 15.0, 45, (x, y) => {
      const yBot = panel1BottomY(x);
      if (y > yBot - 2) return 0;
      const t = (y - 365) / Math.max(1, yBot - 365);
      if (t < 0.08) return 0;
      const dCar = Math.hypot(x - 455, y - 555);
      const aura = dCar < 225 ? Math.max(0.15, (dCar - 140) / 85) : 1.0;
      return (0.9 + Math.pow(t, 1.22) * 5.6) * aura;
    }, "#111218");
  }

  function drawSpeedLines(fx, fy) {
    // 140 razor-crisp tapering black speedlines exploding around the banked curve!
    const total = 142;
    for (let i = 0; i < total; i++) {
      const base = (i / total) * Math.PI * 2;
      const ang = base + (noise(i * 0.37, 2.3) - 0.5) * 0.042;
      const dx = Math.cos(ang), dy = Math.sin(ang);
      const tExit = rayIntersectPoly(fx, fy, dx, dy, PANEL1);
      if (!tExit) continue;

      const nv = noise(Math.cos(ang) * 2.1 + 4, Math.sin(ang) * 2.1 + 4);
      let rIn = 225 + nv * 165 + random(-18, 36);
      // Keep the upper-center excited kids clean & readable!
      if (dy < -0.25 && Math.abs(dx) < 0.48) rIn = Math.max(rIn, 345);
      if (i % 6 === 0) rIn -= 42;
      if (rIn >= tExit - 20) continue;

      const w = i % 5 === 0 ? random(1.4, 2.35) : random(0.45, 1.2);
      brush.set("speedPen", "#09090d", w);
      brush.line(fx + dx * (tExit + 10), fy + dy * (tExit + 10), fx + dx * rIn, fy + dy * rIn);
    }

    // Slashing white kinetic highlights across the darkened lower screentone!
    for (let i = 0; i < 36; i++) {
      const ang = (0.12 + (i / 35) * 0.78) * Math.PI;
      const dx = Math.cos(ang), dy = Math.sin(ang);
      const tExit = rayIntersectPoly(fx, fy, dx, dy, PANEL1);
      if (!tExit) continue;
      const rIn = random(190, Math.min(310, tExit - 40));
      if (rIn >= tExit - 20) continue;
      brush.set("speedPen", "#ffffff", random(0.75, 1.65));
      brush.line(fx + dx * (tExit + 8), fy + dy * (tExit + 8), fx + dx * rIn, fy + dy * rIn);
    }
  }

  function drawTamiyaTrack() {
    const steps = 36;

    // 1. Track underside structural drop wall (dark outer bank skirt)
    const wallPts = [];
    for (let i = 0; i <= steps; i++) {
      const b = trackPoint(i / steps, 1.0);
      wallPts.push([b[0], b[1]]);
    }
    for (let i = steps; i >= 0; i--) {
      const u = i / steps;
      const b = trackPoint(u, 1.0);
      const wallH = lerp(128, 36, Math.pow(u, 0.85));
      wallPts.push([b[0], b[1] + wallH]);
    }
    polyWash(wallPts, "#232733", 255);
    inkPoly(wallPts, "#09090d", 1.35, "gpen");

    for (let i = 2; i <= steps - 1; i += 3) {
      const u = i / steps;
      const b = trackPoint(u, 1.0);
      const wallH = lerp(128, 36, Math.pow(u, 0.85));
      inkLine(b[0], b[1], b[0], b[1] + wallH, "#09090d", 1.0, "gpen");
      inkLine(b[0] + 4, b[1] + 5, b[0] + 4, b[1] + wallH - 5, "#545d72", 0.55, "finePen");
    }

    // 2. Main crisp grey plastic 3-lane track surface
    const surfacePoly = buildRibbon(0, 1, steps, -1.0, 1.0);
    polyWash(surfacePoly, "#e6eaf0", 255);

    // Classic fine manga halftone screen on the banked plastic surface
    drawHalftoneDots({ minX: 56, maxX: 1144, minY: 295, maxY: 945 }, 11.5, 45, (x, y) => {
      if (!pointInPoly(x, y, surfacePoly)) return 0;
      const n = noise(x * 0.008, y * 0.008);
      return y > 495 + (x - 420) * 0.12 ? 2.0 + n * 1.0 : 1.1;
    }, "#3b4252");

    // 3. Elevated back-outer plastic guard wall
    const backWall = [];
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const a = trackPoint(u, -1.0);
      const rh = lerp(52, 20, Math.pow(u, 0.85));
      backWall.push([a[0], a[1] - rh]);
    }
    for (let i = steps; i >= 0; i--) {
      const a = trackPoint(i / steps, -1.0);
      backWall.push([a[0], a[1]]);
    }
    polyWash(backWall, "#cfd6e0", 255);
    inkPoly(backWall, "#09090d", 1.35, "gpen");

    // Snap-together modular track cross-seams
    for (let j = 1; j <= 8; j++) {
      const u = j / 9;
      const a = trackPoint(u, -1.0), b = trackPoint(u, 1.0);
      inkLine(a[0], a[1], b[0], b[1], "#14161e", 0.85, "finePen");
    }

    // Raised 3-lane plastic divider fins (laneOffset -0.33 and +0.33)
    for (const laneOff of [-0.33, 0.33]) {
      const finTop = [], finBase = [];
      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const p = trackPoint(u, laneOff);
        const fh = lerp(34, 13, Math.pow(u, 0.85));
        finTop.push([p[0], p[1] - fh]);
        finBase.push([p[0], p[1]]);
      }
      polyWash(finTop.concat(finBase.slice().reverse()), "#f8f9fc", 255);
      inkSpline(finBase, "#09090d", 1.35, 0.25, "gpen");
      inkSpline(finTop, "#09090d", 1.05, 0.25, "gpen");
    }

    // Bold outer foreground track lip
    const outerLip = [];
    for (let i = 0; i <= steps; i++) {
      const p = trackPoint(i / steps, 1.0);
      outerLip.push([p[0], p[1]]);
    }
    inkSpline(outerLip, "#09090d", 2.0, 0.25, "gpen");

    // Kinetic lane streaks rushing along the grey track!
    for (const off of [-0.66, 0.0, 0.66]) {
      for (let s = 0; s < 4; s++) {
        const u0 = 0.05 + s * 0.23, u1 = Math.min(0.98, u0 + 0.16);
        const pts = [];
        for (let k = 0; k <= 8; k++) {
          const p = trackPoint(lerp(u0, u1, k / 8), off + random(-0.08, 0.08));
          pts.push([p[0], p[1]]);
        }
        inkSpline(pts, s % 2 === 0 ? "#ffffff" : "#101218", s % 2 === 0 ? 1.0 : 0.72, 0.3, "speedPen");
      }
    }
  }

  // RIGHT-SIDE-UP SLEEK 90s TAMIYA MINI 4WD RACER!
  // Local coordinates: +x = forward (nose), -x = rear (wing), -y = UP (canopy/wing), +y = DOWN (wheels/track)!
  function drawTamiyaCar(cx, cy, angleDeg, sc, style) {
    const rad = angleDeg * Math.PI / 180;
    const ca = Math.cos(rad), sa = Math.sin(rad);
    const W = (lx, ly) => [cx + (lx * ca - ly * sa) * sc, cy + (lx * sa + ly * ca) * sc];

    // 1. Blazing electric motion speed-trails streaming behind the rear wing & rollers!
    const trailCol = style === "magnum" ? "#1E68C8" : "#F4C430";
    for (let i = 0; i < 16; i++) {
      const ly = lerp(-56, 36, i / 15);
      const len = random(110, 250);
      const pA = W(-66, ly), pB = W(-66 - len, ly + random(-4, 4));
      brush.set("speedPen", i % 3 === 0 ? trailCol : (i % 3 === 1 ? "#09090d" : "#ffffff"), random(0.9, 2.0));
      brush.line(pA[0], pA[1], pB[0], pB[1]);
    }

    // 2. Dynamic cast shadow beneath chassis on track surface
    polyWash([W(-102, 26), W(112, 24), W(124, 48), W(-92, 54)], "#09090d", 220);

    // 3. Far-side top-edge wheels & far gold guide rollers (for crisp 3/4 depth!)
    const farWheels = [[52, -10, 20, 14], [-58, -12, 22, 15]];
    for (const [wx, wy, rx, ry] of farWheels) {
      const pts = [];
      for (let k = 0; k < 14; k++) {
        const a = (k / 14) * Math.PI * 2;
        pts.push(W(wx + Math.cos(a) * rx, wy + Math.sin(a) * ry));
      }
      polyWash(pts, "#15171e", 255);
      inkPoly(pts, "#09090d", 1.1, "gpen");
    }

    // Front & Rear Carbon FRP Roller Bumper Stays
    const frontStay = [W(58, -16), W(112, -12), W(118, 22), W(88, 42), W(54, 34)];
    polyWash(frontStay, "#222734", 255);
    inkPoly(frontStay, "#09090d", 1.15, "gpen");

    const rearStay = [W(-114, -14), W(-72, -16), W(-68, 32), W(-110, 36)];
    polyWash(rearStay, "#222734", 255);
    inkPoly(rearStay, "#09090d", 1.15, "gpen");

    // Far-side Gold Guide Rollers
    for (const [rx, ry, rr] of [[106, -12, 12], [-104, -12, 11]]) {
      const rc = W(rx, ry);
      brush.noStroke();
      brush.wash("#F4C430", 255);
      brush.circle(rc[0], rc[1], rr * sc, 0);
      brush.noWash();
      brush.set("gpen", "#09090d", 0.9);
      brush.circle(rc[0], rc[1], rr * sc, 0);
    }

    // 4. SCULPTED AERODYNAMIC MINI 4WD COWLING BODY (Sleek low nose + raised rear cowl!)
    const bodyBase = [
      W(-88, 18), W(-84, -18), W(-48, -46), W(14, -42),
      W(64, -20), W(114, 4), W(108, 24), W(46, 26), W(-46, 28)
    ];
    polyWash(bodyBase, style === "magnum" ? "#ffffff" : "#F4C430", 255);

    // Iconic 90s Tamiya Racing Livery!
    if (style === "magnum") {
      // MAGNUM SABER: Iconic Cobalt-Blue nose & side arrow + Crimson lightning slash!
      polyWash([W(12, -38), W(64, -20), W(112, 4), W(62, 12), W(4, -14)], "#1E68C8", 255);
      polyWash([W(-76, 14), W(-24, -14), W(48, 0), W(32, 18), W(-66, 24)], "#1E68C8", 255);
      polyWash([W(-66, -12), W(12, -32), W(76, -8), W(38, 0), W(-54, 4)], "#E33238", 255);
    } else {
      // DASH-1 EMPEROR: Bold jet-black racing chevron + crimson speed flame!
      polyWash([W(-82, 12), W(-28, -32), W(42, -24), W(16, 14), W(-68, 24)], "#191c24", 255);
      polyWash([W(24, -26), W(92, -6), W(110, 8), W(44, 16)], "#E33238", 255);
    }

    // Sleek dark windshield cockpit canopy + razor-white anime specular flash!
    const canopy = [W(-40, -42), W(12, -38), W(44, -18), W(-14, -14), W(-48, -22)];
    polyWash(canopy, "#141824", 255);
    polyWash([W(-28, -35), W(8, -32), W(20, -24), W(-16, -24)], "#ffffff", 240);
    inkPoly(canopy, "#09090d", 1.15, "gpen");

    // Sculpted wheel arches & bold G-Pen outer body contour!
    inkPoly(bodyBase, "#09090d", 1.7, "gpen");
    inkLine(...W(-14, -14), ...W(94, 4), "#09090d", 0.95, "finePen");
    inkLine(...W(-48, -22), ...W(-80, 10), "#09090d", 0.95, "finePen");

    // 5. TOWERING SWEPT-BACK REAR SPOILER WING (Right on TOP of the rear!)
    const wingStrut = [W(-80, -18), W(-98, -56), W(-82, -58), W(-62, -22)];
    polyWash(wingStrut, "#191c26", 255);
    inkPoly(wingStrut, "#09090d", 1.05, "gpen");

    const spoilerWing = [W(-118, -68), W(-66, -74), W(-52, -48), W(-104, -44)];
    polyWash(spoilerWing, style === "magnum" ? "#E33238" : "#1E68C8", 255);
    // Side wing endplate!
    const endPlate = [W(-114, -72), W(-94, -74), W(-86, -42), W(-108, -40)];
    polyWash(endPlate, style === "magnum" ? "#1E68C8" : "#F4C430", 255);
    inkPoly(spoilerWing, "#09090d", 1.45, "gpen");
    inkPoly(endPlate, "#09090d", 1.25, "gpen");
    inkLine(...W(-108, -64), ...W(-68, -69), "#ffffff", 0.95, "finePen");

    // 6. NEAR-SIDE CHUNKY SLICK MINI 4WD TIRES + BRIGHT RACING RIMS (Right at the BOTTOM!)
    const nearWheels = [[56, 26, 26, 20], [-56, 28, 28, 21]];
    for (const [wx, wy, rx, ry] of nearWheels) {
      const tirePts = [], rimPts = [], hubPts = [];
      for (let k = 0; k < 16; k++) {
        const a = (k / 16) * Math.PI * 2;
        tirePts.push(W(wx + Math.cos(a) * rx, wy + Math.sin(a) * ry));
        rimPts.push(W(wx + Math.cos(a) * rx * 0.58, wy + Math.sin(a) * ry * 0.58));
        hubPts.push(W(wx + Math.cos(a) * rx * 0.22, wy + Math.sin(a) * ry * 0.22));
      }
      polyWash(tirePts, "#14161e", 255);
      inkPoly(tirePts, "#09090d", 1.35, "gpen");
      polyWash(rimPts, style === "magnum" ? "#F4C430" : "#E33238", 255);
      inkPoly(rimPts, "#09090d", 0.95, "finePen");
      polyWash(hubPts, "#ffffff", 255);
    }

    // 7. NEAR-SIDE GLEAMING GOLD ALUMINUM GUIDE ROLLERS (Front & Rear Outriggers!)
    for (const [rx, ry, rr] of [[104, 36, 14], [-98, 36, 13]]) {
      const rc = W(rx, ry);
      brush.noStroke();
      brush.wash("#F4C430", 255);
      brush.circle(rc[0], rc[1], rr * sc, 0);
      brush.wash("#fff7c4", 255);
      brush.circle(rc[0] - 2.5 * sc, rc[1] - 2.5 * sc, rr * 0.45 * sc, 0);
      brush.noWash();
      brush.set("gpen", "#09090d", 0.95);
      brush.circle(rc[0], rc[1], rr * sc, 0);
      brush.circle(rc[0], rc[1], rr * 0.34 * sc, 0);
    }

    // 8. Blazing rail-friction spark burst flying off the front-outer gold guide roller!
    const sp = W(108, 38);
    for (let k = 0; k < 9; k++) {
      const a = (145 + k * 22 + random(-5, 5)) * Math.PI / 180;
      const sl = random(24, 58) * sc;
      inkLine(sp[0], sp[1], sp[0] + Math.cos(a) * sl, sp[1] + Math.sin(a) * sl,
        k % 2 === 0 ? "#F4C430" : (k % 3 === 0 ? "#E33238" : "#ffffff"), 1.35, "speedPen");
    }
  }

  function drawPanel1Masks() {
    const paper = "#fcfcfd";
    polyWash([[0, panel1BottomY(0)], [1200, panel1BottomY(1200)], [1200, 1200], [0, 1200]], paper, 255);
    polyWash([[0, 0], [1200, 0], [1200, 56], [0, 56]], paper, 255);
    polyWash([[0, 0], [56, 0], [56, 1200], [0, 1200]], paper, 255);
    polyWash([[1144, 0], [1200, 0], [1200, 1200], [1144, 1200]], paper, 255);
  }

  function drawPanelBorder(poly, thick) {
    brush.noWash();
    brush.noFill();
    brush.noHatch();
    brush.set("gpenFlat", "#09090d", thick / 4.0);
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i], b = poly[(i + 1) % poly.length];
      brush.line(a[0], a[1], b[0], b[1]);
    }
  }

  // PANEL 2 INSET: Expressive sculpted manga hand clicking ON the Hyper-Dash rear chassis switch!
  function drawPanel2Inset() {
    polyWash(PANEL2, "#ffffff", 255);

    drawHalftoneDots({ minX: 498, maxX: 1142, minY: 668, maxY: 1142 }, 13, 45, (x, y) => {
      if (!pointInPoly(x, y, PANEL2)) return 0;
      const d = Math.hypot(x - 815, y - 920);
      if (d < 130) return 0;
      return constrain((d - 130) / 72, 0.8, 3.6);
    }, "#14161e");

    // Concentration focus lines exploding out from the power switch click!
    const fx = 816, fy = 918;
    for (let i = 0; i < 64; i++) {
      const ang = (i / 64) * Math.PI * 2;
      const dx = Math.cos(ang), dy = Math.sin(ang);
      const tExit = rayIntersectPoly(fx, fy, dx, dy, PANEL2);
      if (!tExit) continue;
      const rIn = random(95, 165);
      if (rIn >= tExit - 12) continue;
      brush.set("speedPen", "#0a0a0f", random(0.55, 1.45));
      brush.line(fx + dx * (tExit - 2), fy + dy * (tExit - 2), fx + dx * rIn, fy + dy * rIn);
    }

    // Detailed Tamiya Super-1 / TZ Chassis underside with AA batteries & crimson Hyper-Dash motor!
    const chassis = [[508, 922], [755, 808], [906, 906], [866, 1106], [516, 1136]];
    polyWash(chassis, "#232836", 255);
    inkPoly(chassis, "#09090d", 1.5, "gpen");

    // Exposed twin AA batteries snug inside battery bay!
    polyWash([[544, 962], [692, 898], [722, 938], [574, 1004]], "#F4C430", 255);
    polyWash([[544, 962], [608, 934], [638, 974], [574, 1004]], "#161820", 255);
    inkPoly([[544, 962], [692, 898], [722, 938], [574, 1004]], "#09090d", 1.15, "gpen");

    polyWash([[582, 1016], [730, 952], [760, 992], [612, 1058]], "#F4C430", 255);
    polyWash([[582, 1016], [646, 988], [676, 1028], [612, 1058]], "#161820", 255);
    inkPoly([[582, 1016], [730, 952], [760, 992], [612, 1058]], "#09090d", 1.15, "gpen");

    // Exposed Silver & Crimson Hyper-Dash Motor Can!
    const motorCan = [[644, 868], [754, 818], [808, 866], [698, 918]];
    polyWash(motorCan, "#dbe0e8", 255);
    polyWash([[732, 828], [766, 814], [818, 862], [784, 878]], "#E33238", 255);
    inkPoly(motorCan, "#09090d", 1.25, "gpen");

    // Gold rear guide roller peeking on chassis stay!
    brush.noStroke();
    brush.wash("#F4C430", 255);
    brush.circle(555, 894, 24, 0);
    brush.noWash();
    brush.set("gpen", "#09090d", 1.15);
    brush.circle(555, 894, 24, 0);
    brush.circle(555, 894, 8, 0);

    // Cobalt switch housing & yellow toggle lever!
    polyWash([[766, 922], [856, 886], [876, 926], [786, 964]], "#1E68C8", 255);
    inkPoly([[766, 922], [856, 886], [876, 926], [786, 964]], "#09090d", 1.2, "gpen");
    polyWash([[802, 908], [836, 894], [848, 920], [812, 934]], "#F4C430", 255);
    inkPoly([[802, 908], [836, 894], [848, 920], [812, 934]], "#09090d", 1.3, "gpen");

    // EXPRESSIVE MANGA HAND (detailed thumb, curled index/middle/ring fingers, wrist & cuff!)
    // Wrist sleeve cuff entering from lower-right
    polyWash([[1065, 845], [1142, 835], [1142, 1082], [1052, 1090]], "#1E68C8", 255);
    inkPoly([[1065, 845], [1142, 835], [1142, 1082], [1052, 1090]], "#09090d", 1.4, "gpen");

    // Palm & sculpted thumb pressing right onto the yellow switch!
    const hand = [
      [1072, 855], [978, 862], [908, 878], [842, 894], [826, 914], [854, 936],
      [918, 940], [952, 956], [906, 976], [918, 1004], [964, 1000],
      [924, 1022], [940, 1048], [992, 1042], [1062, 1068]
    ];
    polyWash(hand, "#ffffff", 255);
    // Thumb nail, knuckle lines & finger separation creases!
    inkSpline([[834, 905], [849, 898], [860, 912], [846, 924]], "#09090d", 0.9, 0.3, "finePen");
    inkSpline([[908, 888], [916, 916]], "#09090d", 0.85, 0.3, "finePen");
    inkSpline([[954, 956], [1014, 944]], "#09090d", 1.0, 0.3, "gpen");
    inkSpline([[964, 1000], [1024, 988]], "#09090d", 1.0, 0.3, "gpen");
    // Fine manga ink shading strokes on palm underside
    for (let i = 0; i < 9; i++) {
      inkLine(945 + i * 14, 1006 + i * 4, 962 + i * 14, 1042 + i * 3, "#14161e", 0.62, "finePen");
    }
    inkPoly(hand, "#09090d", 1.55, "gpen");

    // Crisp Manga "CLICK!" impact starburst right at the switch tip!
    const sparkPts = [];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const r = i % 2 === 0 ? 50 : 19;
      sparkPts.push([824, 902].map((v, idx) => v + (idx === 0 ? Math.cos(a) : Math.sin(a)) * r));
    }
    polyWash(sparkPts, "#F4C430", 245);
    inkPoly(sparkPts, "#09090d", 1.15, "gpen");
    polyWash(sparkPts.map(([px, py]) => [824 + (px - 824) * 0.52, 902 + (py - 902) * 0.52]), "#ffffff", 255);

    polyWash([[0, 1144], [1200, 1144], [1200, 1200], [0, 1200]], "#fcfcfd", 255);
    polyWash([[1144, 0], [1200, 0], [1200, 1200], [1144, 1200]], "#fcfcfd", 255);
    drawPanelBorder(PANEL2, 5.6);
  }

  function drawLowerLeftEmblem() {
    const sq1 = [[92, 1004], [198, 1004], [198, 1110], [92, 1110]];
    const sq2 = [[214, 1004], [320, 1004], [320, 1110], [214, 1110]];
    polyWash(sq1, "#1E68C8", 255);
    polyWash(sq2, "#E33238", 255);
    inkPoly(sq1, "#09090d", 1.35, "gpen");
    inkPoly(sq2, "#09090d", 1.35, "gpen");
    drawFiveStar(145, 1058, 36, 15, "#ffffff", "#09090d");
    drawFiveStar(267, 1058, 36, 15, "#ffffff", "#09090d");

    // Dynamic vector speed stripes
    inkLine(342, 1018, 434, 998, "#09090d", 2.3, "gpen");
    inkLine(342, 1044, 420, 1026, "#1E68C8", 1.9, "gpen");
    inkLine(342, 1070, 434, 1052, "#E33238", 1.9, "gpen");
    inkLine(342, 1096, 408, 1082, "#F4C430", 2.1, "gpen");

    // Manga gutter sparkles
    const sparkles = [[466, 868, 20], [568, 822, 15], [1072, 658, 18], [96, 974, 16]];
    for (const [sx, sy, sr] of sparkles) {
      const sPts = [
        [sx, sy - sr], [sx + sr * 0.24, sy - sr * 0.24],
        [sx + sr, sy], [sx + sr * 0.24, sy + sr * 0.24],
        [sx, sy + sr], [sx - sr * 0.24, sy + sr * 0.24],
        [sx - sr, sy], [sx - sr * 0.24, sy - sr * 0.24]
      ];
      polyWash(sPts, "#ffffff", 255);
      inkPoly(sPts, "#09090d", 0.85, "finePen");
    }
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(3194);
    noiseSeed(3194);
    background("#fcfcfd");
    brush.noField();

    polyWash([[0, 0], [1200, 0], [1200, 1200], [0, 1200]], "#fcfcfd", 255);

    PANEL1 = [[56, 56], [1144, 56], [1144, 624], [56, 958]];
    PANEL2 = [[498, 872], [1144, 668], [1144, 1144], [498, 1144]];

    // 1. Retro hobby shop walls & model boxes
    drawHobbyShopBackground();

    // 2. Darkening manga screentone drama & exploding speedlines
    drawPanel1DramaTone();
    drawSpeedLines(535, 560);

    // 3. Excited 90s Malaysian kids leaning eagerly over the upper track!
    drawExcitedKids();

    // 4. Sweeping banked 3-lane plastic Tamiya Mini 4WD track
    drawTamiyaTrack();

    // 5. Two RIGHT-SIDE-UP Hero Mini 4WD Racers hurtling forward up & around the bank!
    // Dash-1 Emperor charging up the outer-right banked curve
    const pDash = trackPoint(0.73, -0.58);
    const angDash = Math.atan2(pDash[3], pDash[2]) * 180 / Math.PI;
    drawTamiyaCar(pDash[0] - 8, pDash[1] - 20, angDash - 2, 1.05, "dash");

    // Magnum Saber HERO close-up screaming through the center-foreground lane!
    const pMag = trackPoint(0.35, 0.04);
    const angMag = Math.atan2(pMag[3], pMag[2]) * 180 / Math.PI;
    drawTamiyaCar(pMag[0] + 6, pMag[1] - 26, angMag + 3, 1.54, "magnum");

    // 6. Clean diagonal gutter mask & bold Panel 1 ink frame
    drawPanel1Masks();
    drawPanelBorder(PANEL1, 5.8);

    // 7. Lower-right inset panel & lower-left twin-star emblem
    drawPanel2Inset();
    drawLowerLeftEmblem();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
