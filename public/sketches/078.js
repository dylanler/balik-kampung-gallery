(function () {
  // Scene 078 — Misty Morning Tea Hills of Cameron Highlands
  // Style: Hypsometric Highland Relief Cartography (marching squares contour elevation map)

  const BG_COLOR = "#F6F1E2";
  const MARGIN = 62;

  const HYPSO_BANDS = [
    { level: 0.04, color: "#1E563A", washAlpha: 145, fillAlpha: 170, bleed: 0.16 },
    { level: 0.14, color: "#2E6E46", washAlpha: 140, fillAlpha: 168, bleed: 0.15 },
    { level: 0.25, color: "#45884A", washAlpha: 135, fillAlpha: 165, bleed: 0.15 },
    { level: 0.36, color: "#68A852", washAlpha: 135, fillAlpha: 162, bleed: 0.15 },
    { level: 0.47, color: "#8EC055", washAlpha: 135, fillAlpha: 160, bleed: 0.14 },
    { level: 0.58, color: "#B8C74A", washAlpha: 140, fillAlpha: 158, bleed: 0.14 },
    { level: 0.69, color: "#E2C96E", washAlpha: 150, fillAlpha: 155, bleed: 0.13 },
    { level: 0.79, color: "#F4DFB0", washAlpha: 175, fillAlpha: 150, bleed: 0.12 },
    { level: 0.87, color: "#DCE8ED", washAlpha: 215, fillAlpha: 145, bleed: 0.12 },
    { level: 0.93, color: "#FAF8F2", washAlpha: 235, fillAlpha: 140, bleed: 0.09 },
  ];

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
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

  function clampVal(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function smoothstep(e0, e1, x) {
    const t = clampVal((x - e0) / (e1 - e0), 0, 1);
    return t * t * (3 - 2 * t);
  }

  function evalTerrainHeight(x, y) {
    const pad = MARGIN + 10;
    const u = (x - pad) / (1200 - 2 * pad);
    const v = (y - pad) / (1200 - 2 * pad);
    if (u <= 0 || u >= 1 || v <= 0 || v >= 1) return 0;

    // Clean full-rectangle border taper (zero edge notch!)
    const borderMask =
      smoothstep(0.0, 0.048, u) *
      smoothstep(1.0, 0.952, u) *
      smoothstep(0.0, 0.048, v) *
      smoothstep(1.0, 0.952, v);

    // 7 sculptural overlapping Cameron Highlands tea hills & Boh-style rounded ridges
    const hills = [
      [0.24, 0.24, 0.30, 0.22, -22, 0.96],
      [0.78, 0.22, 0.32, 0.20, 18, 0.98],
      [0.52, 0.44, 0.27, 0.20, -12, 0.88], // Central hero Boh Tea-House ridge spur
      [0.18, 0.62, 0.28, 0.22, 24, 0.74],
      [0.84, 0.60, 0.28, 0.24, -28, 0.82],
      [0.36, 0.84, 0.32, 0.18, 12, 0.65],
      [0.72, 0.86, 0.30, 0.19, -16, 0.70],
    ];

    let h = 0.12;
    for (const [cx, cy, rx, ry, rot, amp] of hills) {
      const ca = Math.cos((rot * Math.PI) / 180);
      const sa = Math.sin((rot * Math.PI) / 180);
      const dx = u - cx;
      const dy = v - cy;
      const lx = (dx * ca - dy * sa) / rx;
      const ly = (dx * sa + dy * ca) / ry;
      const lobe = amp * Math.exp(-(lx * lx + ly * ly) * 1.42);
      const k = 0.14;
      const diff = Math.max(k - Math.abs(h - lobe), 0) / k;
      h = Math.max(h, lobe) + diff * diff * k * 0.25;
    }

    // Winding Cameron valley mist trough snaking across the interior (clamped above 0.09 so border stays pristine!)
    const valleyCenterY = 0.69 - 0.34 * u + 0.09 * Math.sin(u * Math.PI * 2.4 + 0.5);
    const dv = Math.abs(v - valleyCenterY);
    const interiorFade = smoothstep(0.05, 0.16, u) * smoothstep(0.95, 0.84, u);
    h -= 0.23 * interiorFade * Math.exp(-(dv * dv) / (0.072 * 0.072));

    const fold = (noise(u * 4.2 + 3.1, v * 4.2 + 7.4) - 0.5) * 0.15;
    const terraceRipple = 0.017 * Math.sin((u * 14 + v * 9 + noise(u * 3, v * 3) * 2.4) * Math.PI);
    h = clampVal(h + fold + terraceRipple, 0.09, 1.0);

    return clampVal(h * borderMask, 0, 1);
  }

  function buildHeightGrid(xMin, yMin, xMax, yMax, step) {
    const nx = Math.ceil((xMax - xMin) / step);
    const ny = Math.ceil((yMax - yMin) / step);
    const data = new Float32Array((nx + 1) * (ny + 1));

    for (let iy = 0; iy <= ny; iy++) {
      const y = yMin + iy * step;
      const isBorderY = iy === 0 || iy === ny;
      for (let ix = 0; ix <= nx; ix++) {
        const x = xMin + ix * step;
        const isBorder = isBorderY || ix === 0 || ix === nx;
        data[iy * (nx + 1) + ix] = isBorder ? 0 : evalTerrainHeight(x, y);
      }
    }
    return { xMin, yMin, step, nx, ny, data };
  }

  function extractContours(grid, level) {
    const { xMin, yMin, step, nx, ny, data } = grid;
    const stride = nx + 1;
    const outEdges = new Map();

    function edgeKey(ix, iy, edge) {
      if (edge === 0) return (iy * (stride + 1) + ix) * 2;
      if (edge === 2) return ((iy + 1) * (stride + 1) + ix) * 2;
      if (edge === 1) return (iy * (stride + 1) + (ix + 1)) * 2 + 1;
      return (iy * (stride + 1) + ix) * 2 + 1;
    }

    function interpEdge(ix, iy, edge, v0, v1, v2, v3) {
      const x0 = xMin + ix * step;
      const y0 = yMin + iy * step;
      if (edge === 0) return [x0 + clampVal((level - v0) / (v1 - v0 || 1e-9), 0, 1) * step, y0];
      if (edge === 1) return [x0 + step, y0 + clampVal((level - v1) / (v2 - v1 || 1e-9), 0, 1) * step];
      if (edge === 2) return [x0 + clampVal((level - v3) / (v2 - v3 || 1e-9), 0, 1) * step, y0 + step];
      return [x0, y0 + clampVal((level - v0) / (v3 - v0 || 1e-9), 0, 1) * step];
    }

    function addSeg(ix, iy, eA, eB, v0, v1, v2, v3) {
      const kA = edgeKey(ix, iy, eA);
      const kB = edgeKey(ix, iy, eB);
      const pA = interpEdge(ix, iy, eA, v0, v1, v2, v3);
      const pB = interpEdge(ix, iy, eB, v0, v1, v2, v3);
      if (!outEdges.has(kA)) outEdges.set(kA, []);
      outEdges.get(kA).push({ to: kB, pA, pB, used: false });
    }

    for (let iy = 0; iy < ny; iy++) {
      const r0 = iy * stride;
      const r1 = (iy + 1) * stride;
      for (let ix = 0; ix < nx; ix++) {
        const v0 = data[r0 + ix], v1 = data[r0 + ix + 1], v2 = data[r1 + ix + 1], v3 = data[r1 + ix];
        const idx = (v0 >= level ? 1 : 0) | (v1 >= level ? 2 : 0) | (v2 >= level ? 4 : 0) | (v3 >= level ? 8 : 0);
        if (idx === 0 || idx === 15) continue;

        switch (idx) {
          case 1: addSeg(ix, iy, 0, 3, v0, v1, v2, v3); break;
          case 2: addSeg(ix, iy, 1, 0, v0, v1, v2, v3); break;
          case 3: addSeg(ix, iy, 1, 3, v0, v1, v2, v3); break;
          case 4: addSeg(ix, iy, 2, 1, v0, v1, v2, v3); break;
          case 5: {
            const vc = 0.25 * (v0 + v1 + v2 + v3);
            if (vc >= level) { addSeg(ix, iy, 0, 1, v0, v1, v2, v3); addSeg(ix, iy, 2, 3, v0, v1, v2, v3); }
            else { addSeg(ix, iy, 0, 3, v0, v1, v2, v3); addSeg(ix, iy, 2, 1, v0, v1, v2, v3); }
            break;
          }
          case 6: addSeg(ix, iy, 2, 0, v0, v1, v2, v3); break;
          case 7: addSeg(ix, iy, 2, 3, v0, v1, v2, v3); break;
          case 8: addSeg(ix, iy, 3, 2, v0, v1, v2, v3); break;
          case 9: addSeg(ix, iy, 0, 2, v0, v1, v2, v3); break;
          case 10: {
            const vc = 0.25 * (v0 + v1 + v2 + v3);
            if (vc >= level) { addSeg(ix, iy, 1, 2, v0, v1, v2, v3); addSeg(ix, iy, 3, 0, v0, v1, v2, v3); }
            else { addSeg(ix, iy, 1, 0, v0, v1, v2, v3); addSeg(ix, iy, 3, 2, v0, v1, v2, v3); }
            break;
          }
          case 11: addSeg(ix, iy, 1, 2, v0, v1, v2, v3); break;
          case 12: addSeg(ix, iy, 3, 1, v0, v1, v2, v3); break;
          case 13: addSeg(ix, iy, 0, 1, v0, v1, v2, v3); break;
          case 14: addSeg(ix, iy, 3, 0, v0, v1, v2, v3); break;
        }
      }
    }

    const loops = [];
    for (const [startKey, segs] of outEdges.entries()) {
      for (const firstSeg of segs) {
        if (firstSeg.used) continue;
        const pts = [];
        let curr = firstSeg;
        let guard = 0;
        while (curr && !curr.used && guard < 15000) {
          curr.used = true;
          pts.push(curr.pA);
          const nextList = outEdges.get(curr.to);
          curr = nextList ? nextList.find((s) => !s.used) : null;
          guard++;
        }
        if (pts.length >= 4) {
          const sm = taubinSmooth(pts, 3);
          loops.push({ points: sm, area: signedArea(sm) });
        }
      }
    }
    return loops;
  }

  function taubinSmooth(pts, iters) {
    let curr = pts.map((p) => [p[0], p[1]]);
    const n = curr.length;
    for (let it = 0; it < iters; it++) {
      for (const w of [0.42, -0.44]) {
        const next = new Array(n);
        for (let i = 0; i < n; i++) {
          const prev = curr[(i - 1 + n) % n];
          const p = curr[i];
          const nxt = curr[(i + 1) % n];
          next[i] = [p[0] + w * (0.5 * (prev[0] + nxt[0]) - p[0]), p[1] + w * (0.5 * (prev[1] + nxt[1]) - p[1])];
        }
        curr = next;
      }
    }
    return curr;
  }

  function signedArea(pts) {
    let s = 0;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      s += a[0] * b[1] - b[0] * a[1];
    }
    return 0.5 * s;
  }

  function resample(pts, maxStep, minStep) {
    if (pts.length < 4) return pts;
    const out = [pts[0]];
    let last = pts[0];
    const n = pts.length;
    for (let i = 1; i < n; i++) {
      const p = pts[i], prev = pts[(i - 1 + n) % n], next = pts[(i + 1) % n];
      const d = Math.hypot(p[0] - last[0], p[1] - last[1]);
      const v1x = p[0] - prev[0], v1y = p[1] - prev[1];
      const v2x = next[0] - p[0], v2y = next[1] - p[1];
      const l1 = Math.hypot(v1x, v1y) || 1, l2 = Math.hypot(v2x, v2y) || 1;
      const turn = 1 - clampVal((v1x * v2x + v1y * v2y) / (l1 * l2), -1, 1);
      if (d >= (turn > 0.08 ? minStep : maxStep)) {
        out.push(p);
        last = p;
      }
    }
    if (out.length > 3 && Math.hypot(out[0][0] - out[out.length - 1][0], out[0][1] - out[out.length - 1][1]) < 3) out.pop();
    return out;
  }

  function traceClosed(pts, curv = 0) {
    brush.beginShape(curv);
    for (const p of pts) brush.vertex(p[0], p[1]);
    brush.endShape(CLOSE);
  }

  function paintHypsoBand(pts, band, isHole = false) {
    resetBrush();
    const washA = isHole ? min(245, band.washAlpha + 50) : band.washAlpha;
    brush.wash(band.color, washA);
    traceClosed(pts, 0);
    brush.noWash();

    brush.fill(band.color, band.fillAlpha);
    brush.fillBleed(band.bleed, "out");
    brush.fillTexture(0.36, 0.22);
    traceClosed(pts, 0);
    brush.noFill();
  }

  function drawContourHuggingRedEarthTrails() {
    // Graceful switchback red-earth tea-plucking paths winding organically around hills to the tea house!
    const trails = [
      // Southern switchback road climbing up to the Boh tea house spur
      [[192, 985], [275, 922], [385, 932], [462, 855], [428, 765], [512, 695], [615, 650], [654, 578], [608, 522]],
      // Eastern ridge plucking track winding around the NE peak
      [[608, 522], [684, 488], [768, 502], [848, 446], [912, 375], [968, 336]],
      // Western spur trail looping gracefully toward NW misty ridge
      [[582, 512], [504, 472], [442, 412], [362, 388], [308, 332]],
      // Lower eastern valley path
      [[615, 650], [728, 712], [818, 795], [932, 818], [1008, 886]],
    ];

    for (const path of trails) {
      // Soft ochre trail bed shadow + crisp cartographic terracotta dashed line!
      resetBrush();
      brush.set("2H", "#E8CFA4", 1.35);
      brush.spline(path, 0.52);
      brush.set("rotring", "#B84C38", 0.95);
      brush.spline(path, 0.52);
    }
    brush.noStroke();
  }

  function drawValleyMistVeil() {
    // Silky luminous pearlescent dawn cloud mist pooling gently along the diagonal Cameron Highlands valley!
    resetBrush();
    brush.fill("#E5EFF3", 118);
    brush.fillBleed(0.48, "out");
    brush.fillTexture(0.45, 0.08);
    traceClosed(
      [
        [92, 748], [285, 720], [505, 662], [748, 568], [978, 472], [1106, 434],
        [1106, 524], [945, 568], [712, 668], [488, 762], [265, 832], [92, 850],
      ],
      0.45
    );
    brush.fill("#FAF9F5", 104);
    brush.fillBleed(0.5, "out");
    brush.fillTexture(0.38, 0.06);
    traceClosed(
      [
        [175, 768], [465, 692], [765, 582], [1045, 468],
        [1025, 518], [740, 626], [445, 728], [160, 808],
      ],
      0.5
    );
    brush.noFill();
  }

  function drawHighlandTeaHouse() {
    // Charming white-and-terracotta Cameron Highlands timber tea house perched right atop the central ridge spur
    const tx = 608, ty = 502;
    resetBrush();

    brush.wash("#2A4234", 118);
    traceClosed([[tx - 46, ty + 24], [tx + 56, ty + 24], [tx + 68, ty + 38], [tx - 36, ty + 38]], 0);

    // Cantilevered wooden balcony overlooking the emerald contours
    brush.wash("#8C623E", 252);
    traceClosed([[tx - 46, ty + 14], [tx + 48, ty + 14], [tx + 48, ty + 24], [tx - 46, ty + 24]], 0);

    // Cream colonial half-timbered walls
    brush.wash("#FAF7EE", 255);
    traceClosed([[tx - 35, ty - 14], [tx + 35, ty - 14], [tx + 35, ty + 16], [tx - 35, ty + 16]], 0);
    brush.wash("#DDD5C2", 220);
    traceClosed([[tx + 12, ty - 14], [tx + 35, ty - 14], [tx + 35, ty + 16], [tx + 12, ty + 16]], 0);

    // Warm golden tea-room windows glowing softly in dawn mist
    brush.wash("#F4C452", 252);
    brush.rect(tx - 25, ty - 6, 12, 12);
    brush.rect(tx - 5, ty - 6, 12, 12);
    brush.rect(tx + 18, ty - 6, 10, 12);

    // Steep terracotta-red pitched highland roof & tiny brick chimney
    brush.wash("#943D2C", 252);
    brush.rect(tx + 16, ty - 38, 8, 16);
    brush.wash("#B84C38", 255);
    traceClosed([[tx - 48, ty - 12], [tx - 6, ty - 44], [tx + 48, ty - 12]], 0);
    brush.wash("#8F3526", 225);
    traceClosed([[tx + 4, ty - 35], [tx + 48, ty - 12], [tx + 16, ty - 12]], 0);
    brush.noWash();

    // Crisp drafting ink outlines + delicate curling morning tea-smoke wisp from chimney!
    brush.set("rotring", "#1F1D18", 0.72);
    traceClosed([[tx - 48, ty - 12], [tx - 6, ty - 44], [tx + 48, ty - 12]], 0);
    brush.line(tx - 35, ty - 12, tx - 35, ty + 16);
    brush.line(tx + 35, ty - 12, tx + 35, ty + 16);
    brush.line(tx - 46, ty + 14, tx + 48, ty + 14);
    brush.line(tx - 46, ty + 24, tx + 48, ty + 24);
    brush.set("2H", "#FAF8F2", 0.5);
    brush.spline([[tx + 20, ty - 40], [tx + 26, ty - 56], [tx + 18, ty - 72]], 0.6);

    // Survey triangulation peak markers atop the two highest misty peaks
    for (const [sx, sy] of [[tx - 66, ty + 12], [312, 326], [916, 304]]) {
      brush.set("rotring", "#B84C38", 0.65);
      traceClosed([[sx - 8, sy], [sx, sy - 13], [sx + 8, sy]], 0);
    }
    brush.noStroke();
  }

  function drawSurveyNeatlineAndCompass() {
    resetBrush();
    const x0 = MARGIN, y0 = MARGIN, x1 = 1200 - MARGIN, y1 = 1200 - MARGIN;

    brush.wash(BG_COLOR, 255);
    brush.rect(0, 0, 1200, y0);
    brush.rect(0, y1, 1200, MARGIN);
    brush.rect(0, y0, x0, y1 - y0);
    brush.rect(x1, y0, MARGIN, y1 - y0);
    brush.noWash();

    brush.set("2B", "#3B372E", 0.64);
    brush.rect(x0, y0, x1 - x0, y1 - y0);
    brush.set("2H", "#8D8676", 0.34);
    brush.rect(x0 - 8, y0 - 8, x1 - x0 + 16, y1 - y0 + 16);

    brush.set("HB", "#5C564A", 0.4);
    const divs = 8;
    for (let i = 1; i < divs; i++) {
      const tx = lerp(x0, x1, i / divs);
      const ty = lerp(y0, y1, i / divs);
      brush.line(tx, y0 - 8, tx, y0 + 9);
      brush.line(tx, y1 - 9, tx, y1 + 8);
      brush.line(x0 - 8, ty, x0 + 9, ty);
      brush.line(x1 - 9, ty, x1 + 8, ty);
    }

    const ext = 16;
    for (const [cx, cy, dx, dy] of [[x0, y0, -1, -1], [x1, y0, 1, -1], [x0, y1, -1, 1], [x1, y1, 1, 1]]) {
      brush.line(cx + dx * 10, cy, cx + dx * (10 + ext), cy);
      brush.line(cx, cy + dy * 10, cx, cy + dy * (10 + ext));
    }

    // Precision compass rose inset
    const rx = x0 + 76, ry = y0 + 78;
    brush.noStroke();
    brush.wash(BG_COLOR, 232);
    brush.circle(rx, ry, 38, 0.08);
    brush.noWash();
    brush.set("HB", "#3A362E", 0.48);
    brush.circle(rx, ry, 34, 0.08);
    brush.line(rx, ry - 32, rx, ry + 32);
    brush.line(rx - 28, ry, rx + 28, ry);
    brush.noStroke();
    brush.wash("#B84C38", 248);
    traceClosed([[rx, ry - 30], [rx + 7, ry], [rx, ry - 6]], 0);
    brush.wash("#2E342C", 238);
    traceClosed([[rx, ry - 30], [rx - 7, ry], [rx, ry - 6]], 0);
    brush.noWash();

    // Hypsometric elevation legend scale bar
    const kx = x0 + 34, ky = y1 - 44;
    brush.wash(BG_COLOR, 238);
    brush.rect(kx - 10, ky - 10, 212, 34);
    brush.noWash();
    for (let i = 0; i < HYPSO_BANDS.length; i++) {
      brush.wash(HYPSO_BANDS[i].color, 240);
      brush.rect(kx + i * 19, ky, 19, 14);
    }
    brush.noWash();
    brush.set("2B", "#3A362E", 0.44);
    brush.rect(kx, ky, 190, 14);
    brush.noStroke();
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(7871);
    noiseSeed(7871);
    background(BG_COLOR);
    resetBrush();

    const grid = buildHeightGrid(MARGIN, MARGIN, 1200 - MARGIN, 1200 - MARGIN, 8);
    const bandLoops = HYPSO_BANDS.map((b) => extractContours(grid, b.level));

    for (let i = 0; i < HYPSO_BANDS.length; i++) {
      const band = HYPSO_BANDS[i];
      for (const loop of bandLoops[i]) {
        if (loop.area > 95) {
          const pts = resample(loop.points, 12, 5);
          if (pts.length >= 4) paintHypsoBand(pts, band, false);
        }
      }
    }
    for (let i = HYPSO_BANDS.length - 1; i >= 0; i--) {
      for (const loop of bandLoops[i]) {
        if (loop.area < -85) {
          const pts = resample(loop.points, 12, 5);
          if (pts.length >= 4 && i > 0) paintHypsoBand(pts, HYPSO_BANDS[i - 1], true);
        }
      }
    }

    resetBrush();
    const totalLevels = 28;
    for (let k = 1; k <= totalLevels; k++) {
      const level = k * 0.033;
      const isIndex = k % 4 === 0;
      const loops = extractContours(grid, level);

      for (const loop of loops) {
        if (Math.abs(loop.area) < 42) continue;
        const pts = resample(loop.points, isIndex ? 8.5 : 9.5, 4.2);
        if (pts.length < 4) continue;

        if (isIndex) {
          brush.set("2B", "#1E241C", 0.72);
          traceClosed(pts, 0.22);
        } else {
          const tone = level > 0.84 ? "#59646A" : "#384235";
          brush.set(level > 0.75 ? "2H" : "HB", tone, 0.36);
          traceClosed(pts, 0.22);
        }
      }
    }
    brush.noStroke();

    drawContourHuggingRedEarthTrails();
    drawValleyMistVeil();
    drawHighlandTeaHouse();
    drawSurveyNeatlineAndCompass();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
