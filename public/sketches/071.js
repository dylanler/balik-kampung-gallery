(function () {
  // Scene 071 — Red Tail Lights on the Balik Kampung Highway
  // Style: Cinnabar-on-Black Lacquer Highway Ribbon (Han lacquer cloudscroll)

  const LACQUER = "#070404";
  const CINNABAR = "#E23A22";
  const CINNABAR_BRIGHT = "#FA5A38";
  const CINNABAR_DEEP = "#8F1A10";
  const OCHRE = "#C9983F";
  const GOLD = "#F4D68E";

  const CELL = 20;
  let occ = new Map();
  let vorts = [];
  let roadSamples = [];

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

  // Sweeping elevated S-curve of Malaysia's North-South Expressway (PLUS)
  // t = 0 disappears smoothly behind distant mountain pass at y=268, t = 1 sweeps wide to foreground
  function roadCenter(t) {
    const y = lerp(266, 1230, pow(t, 1.08));
    const sway =
      -215 * sin(t * 265 - 24) * pow(t, 0.72) +
      82 * sin(t * 475 + 42) * pow(t, 1.28);
    const x = 595 + sway - 60 * (1 - t);
    return [x, y];
  }

  function roadHalfWidth(t) {
    return lerp(14, 186, pow(t, 1.48));
  }

  function buildRoadGeometry() {
    roadSamples = [];
    const N = 115;
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      const [x, y] = roadCenter(t);
      const [x1, y1] = roadCenter(max(0, t - 0.006));
      const [x2, y2] = roadCenter(min(1, t + 0.006));
      const dx = x2 - x1;
      const dy = y2 - y1;
      const len = sqrt(dx * dx + dy * dy) || 1;
      const nx = dy / len;
      const ny = -dx / len;
      roadSamples.push({ t, x, y, nx, ny, hw: roadHalfWidth(t), ang: atan2(dy, dx) });
    }
  }

  function roadOffset(sample, frac) {
    return [sample.x + sample.nx * sample.hw * frac, sample.y + sample.ny * sample.hw * frac];
  }

  function minDistToRoad(x, y) {
    let bestNorm = 10;
    for (let i = 0; i < roadSamples.length; i += 2) {
      const s = roadSamples[i];
      const d = dist(x, y, s.x, s.y);
      const ratio = d / (s.hw + 36);
      if (ratio < bestNorm) bestNorm = ratio;
    }
    return bestNorm;
  }

  function reg(x, y, id) {
    const k = floor(x / CELL) + "," + floor(y / CELL);
    if (!occ.has(k)) occ.set(k, []);
    occ.get(k).push([x, y, id]);
  }

  function near(x, y, rad, id) {
    const n = ceil(rad / CELL);
    const gx = floor(x / CELL);
    const gy = floor(y / CELL);
    for (let i = -n; i <= n; i++) {
      for (let j = -n; j <= n; j++) {
        const arr = occ.get(gx + i + "," + (gy + j));
        if (!arr) continue;
        for (const q of arr) {
          if (q[2] === id) continue;
          const dx = q[0] - x;
          const dy = q[1] - y;
          if (dx * dx + dy * dy < rad * rad) return true;
        }
      }
    }
    return false;
  }

  function isAvoidZone(x, y) {
    if (y > 268 && minDistToRoad(x, y) < 1.05) return true;
    if (dist(x, y, 250, 162) < 84) return true;
    return false;
  }

  function flowAngle(x, y) {
    let vx = cos((noise(x * 0.0024, y * 0.0024) - 0.5) * 230) * 1.1;
    let vy = sin((noise(x * 0.0024, y * 0.0024) - 0.5) * 230) * 0.65;

    for (const c of vorts) {
      const dx = x - c.x;
      const dy = y - c.y;
      const d = sqrt(dx * dx + dy * dy) + 1e-5;
      const w = 1.9 * exp(-(d * d) / (c.r * c.r));
      vx += c.s * (-dy / d) * w;
      vy += c.s * (dx / d) * w;
    }

    if (y > 240) {
      let closest = roadSamples[0];
      let bestD = 1e9;
      for (let i = 0; i < roadSamples.length; i += 3) {
        const s = roadSamples[i];
        const d = dist(x, y, s.x, s.y);
        if (d < bestD) {
          bestD = d;
          closest = s;
        }
      }
      const pad = closest.hw + 78;
      if (bestD < pad * 1.95) {
        const ox = (x - closest.x) / (bestD + 1e-5);
        const oy = (y - closest.y) / (bestD + 1e-5);
        const rep = constrain((pad * 1.75 - bestD) / pad, 0, 1.3);
        vx += (cos(closest.ang) * 0.9 + ox * 1.2) * rep;
        vy += (sin(closest.ang) * 0.9 + oy * 1.2) * rep;
      }
    }
    return atan2(vy, vx);
  }

  function spiralPts(px, py, h, s, r0, turns, rEnd) {
    const cx = px + r0 * cos(h + 90 * s);
    const cy = py + r0 * sin(h + 90 * s);
    const pts = [];
    const total = turns * 360;
    for (let th = 22; th <= total; th += 22) {
      const t = th / total;
      const r = r0 * pow(rEnd / r0, t);
      const ang = h - 90 * s + s * th;
      pts.push([cx + r * cos(ang), cy + r * sin(ang)]);
    }
    return pts;
  }

  function drawSpline(pts, col, w) {
    if (!pts || pts.length < 3) return;
    resetBrush();
    brush.set("rotring", col, w);
    brush.spline(pts, 0.52);
    brush.noStroke();
  }

  function drawCurl(tail, h, s, r0, turns, col, w) {
    const last = tail[tail.length - 1];
    drawSpline(tail.concat(spiralPts(last[0], last[1], h, s, r0, turns, 3)), col, w);
  }

  function traceCloudScroll(sx, sy, id, col) {
    const STEP = 11;
    let x = sx;
    let y = sy;
    let h = flowAngle(x, y);
    const pts = [[x, y]];
    const heads = [h];
    const maxSteps = floor(random(54, 128));

    for (let i = 0; i < maxSteps; i++) {
      const a = flowAngle(x, y);
      const diff = ((a - h + 540) % 360) - 180;
      h += constrain(diff, -15, 15);
      const nx = x + STEP * cos(h);
      const ny = y + STEP * sin(h);
      if (nx < 44 || nx > 1156 || ny < 44 || ny > 1156) break;
      if (isAvoidZone(nx, ny)) break;
      if (near(nx, ny, 22, id)) break;
      let selfHit = false;
      for (let j = 0; j < pts.length - 12; j++) {
        const dx = pts[j][0] - nx;
        const dy = pts[j][1] - ny;
        if (dx * dx + dy * dy < 20 * 20) {
          selfHit = true;
          break;
        }
      }
      if (selfHit) break;
      x = nx;
      y = ny;
      pts.push([x, y]);
      heads.push(h);
    }
    if (pts.length < 7) return false;

    let r0 = random(15, 25);
    let s = random() < 0.5 ? 1 : -1;
    const c1 = [x + r0 * cos(h + 90 * s), y + r0 * sin(h + 90 * s)];
    const c2 = [x + r0 * cos(h - 90 * s), y + r0 * sin(h - 90 * s)];
    const b1 = near(c1[0], c1[1], r0 + 6, id) || isAvoidZone(c1[0], c1[1]);
    const b2 = near(c2[0], c2[1], r0 + 6, id) || isAvoidZone(c2[0], c2[1]);
    if (b1 && !b2) s = -s;
    else if (b1 && b2) r0 = 9;

    const endSp = spiralPts(x, y, h, s, r0, random(1.6, 2.2), 3);
    const hs = random() < 0.5 ? 1 : -1;
    const startHook = spiralPts(pts[0][0], pts[0][1], heads[0] + 180, hs, 14, 0.44, 20).reverse();
    const full = startHook.concat(pts, endSp);
    drawSpline(full, col, col === OCHRE ? 1.85 : 2.35);

    // Rich Han cloud-scroll side hooks
    const branches = [];
    let i = floor(random(7, 14));
    while (i < pts.length - 5) {
      const bs = random() < 0.5 ? 1 : -1;
      let bx = pts[i][0];
      let by = pts[i][1];
      const bh = heads[i];
      const bp = [[bx, by]];
      let hh = bh;
      for (let q = 0; q < 4; q++) {
        hh = bh + bs * (20 + q * 12);
        bx += 11 * cos(hh);
        by += 11 * sin(hh);
        bp.push([bx, by]);
      }
      const br = random(10, 15);
      const bc = [bx + br * cos(hh + 90 * bs), by + br * sin(hh + 90 * bs)];
      if (
        !near(bc[0], bc[1], br + 10, id) &&
        !isAvoidZone(bc[0], bc[1]) &&
        bc[0] > 44 && bc[0] < 1156 && bc[1] > 44 && bc[1] < 1156
      ) {
        const bfull = bp.concat(spiralPts(bx, by, hh, bs, br, 1.5, 3));
        const bCol = random() < 0.32 ? (col === CINNABAR ? OCHRE : CINNABAR) : col;
        drawSpline(bfull, bCol, 1.75);
        branches.push(bfull);
      }
      i += floor(random(11, 19));
    }

    for (const p of full) reg(p[0], p[1], id);
    for (const b of branches) for (const p of b) reg(p[0], p[1], id);
    return true;
  }

  function drawLacquerBaseAndRidges() {
    // Deep glossy Han black lacquer ground with warm dusk-vermilion inner sheen (zero stray strokes!)
    resetBrush();
    brush.wash("#120606", 170);
    brush.rect(34, 34, 1132, 1132);
    brush.noWash();

    // Soft twilight lacquer sheen across upper horizon
    resetBrush();
    brush.fill("#1E121A", 125);
    brush.fillBleed(0.35, "out");
    brush.fillTexture(0.25, 0.08);
    brush.beginShape(0);
    brush.vertex(34, 34);
    brush.vertex(1166, 34);
    brush.vertex(1166, 315);
    brush.vertex(34, 315);
    brush.endShape(CLOSE);
    brush.noFill();

    // Subtle warm sunset-lacquer band right along the distant mountain pass
    resetBrush();
    brush.fill("#4D1812", 110);
    brush.fillBleed(0.45, "out");
    brush.beginShape(0);
    brush.vertex(34, 210);
    brush.vertex(1166, 210);
    brush.vertex(1166, 310);
    brush.vertex(34, 310);
    brush.endShape(CLOSE);
    brush.noFill();

    // Flowing Han ornamental silhouette mountain ridges flanking the distant pass (clean wash + crisp ridge spline!)
    const ridge1 = [
      [34, 285], [148, 224], [278, 256], [405, 198], [508, 246],
      [548, 266], [625, 250], [748, 196], [898, 244], [1038, 198], [1166, 254],
    ];
    resetBrush();
    brush.wash("#0D090B", 230);
    brush.beginShape(0);
    for (const p of ridge1) brush.vertex(p[0], p[1]);
    brush.vertex(1166, 1166);
    brush.vertex(34, 1166);
    brush.endShape(CLOSE);
    brush.noWash();
    drawSpline(ridge1, OCHRE, 1.85);

    const ridge2 = [
      [34, 372], [178, 305], [328, 336], [468, 274], [545, 294],
      [632, 286], [762, 318], [918, 278], [1052, 326], [1166, 302],
    ];
    resetBrush();
    brush.wash("#0A0505", 220);
    brush.beginShape(0);
    for (const p of ridge2) brush.vertex(p[0], p[1]);
    brush.vertex(1166, 1166);
    brush.vertex(34, 1166);
    brush.endShape(CLOSE);
    brush.noWash();
    drawSpline(ridge2, CINNABAR_DEEP, 1.5);
  }

  function drawHighwayRibbon() {
    const leftEdge = roadSamples.map((s) => roadOffset(s, -1.06));
    const rightEdge = roadSamples.map((s) => roadOffset(s, 1.06)).reverse();
    const roadPoly = leftEdge.concat(rightEdge);

    // 1. Opaque obsidian lacquer roadbed
    resetBrush();
    brush.wash("#0A0404", 255);
    brush.beginShape(0);
    for (const p of roadPoly) brush.vertex(p[0], p[1]);
    brush.endShape(CLOSE);
    brush.noWash();

    // Radiant cinnabar glow pooled along northbound Balik Kampung jam lanes
    const nbOuter = roadSamples.map((s) => roadOffset(s, -1.02));
    const nbInner = roadSamples.map((s) => roadOffset(s, 0.10)).reverse();
    resetBrush();
    brush.fill("#A81E12", 140);
    brush.fillBleed(0.32, "out");
    brush.fillTexture(0.22, 0.12);
    brush.beginShape(0);
    for (const p of nbOuter.concat(nbInner)) brush.vertex(p[0], p[1]);
    brush.endShape(CLOSE);
    brush.noFill();

    // Warm antique-gold headlight reflection pooled along oncoming lanes
    const sbInner = roadSamples.map((s) => roadOffset(s, 0.22));
    const sbOuter = roadSamples.map((s) => roadOffset(s, 1.0)).reverse();
    resetBrush();
    brush.fill("#7A551B", 105);
    brush.fillBleed(0.28, "out");
    brush.fillTexture(0.2, 0.12);
    brush.beginShape(0);
    for (const p of sbInner.concat(sbOuter)) brush.vertex(p[0], p[1]);
    brush.endShape(CLOSE);
    brush.noFill();

    // 2. Expressway guardrails & central Armco median
    drawSpline(roadSamples.map((s) => roadOffset(s, -1.04)), CINNABAR_DEEP, 2.2);
    drawSpline(roadSamples.map((s) => roadOffset(s, 1.04)), OCHRE, 1.75);
    drawSpline(roadSamples.map((s) => roadOffset(s, 0.14)), "#3D1814", 3.6);
    drawSpline(roadSamples.map((s) => roadOffset(s, 0.14)), OCHRE, 1.3);

    // 3. NORTHBOUND BALIK KAMPUNG JAM: 6 blazing cinnabar taillight rivers!
    const nbFracs = [-0.90, -0.74, -0.58, -0.42, -0.25, -0.09];
    for (let k = 0; k < nbFracs.length; k++) {
      const pts = roadSamples.map((s) => roadOffset(s, nbFracs[k]));
      drawSpline(pts, k % 2 === 0 ? CINNABAR : CINNABAR_BRIGHT, k % 2 === 0 ? 3.1 : 2.35);
    }

    // Paired glowing crimson brake-light orbs & lacquer car rooflines along the jam
    for (let i = 6; i < roadSamples.length - 1; i += 2) {
      const s = roadSamples[i];
      const scale = lerp(0.18, 1.18, pow(s.t, 1.35));
      const laneCenters = [-0.78, -0.46, -0.14];
      for (let ln = 0; ln < laneCenters.length; ln++) {
        if ((i + ln * 3) % 4 === 0 && s.t > 0.28) continue;
        const jitter = ((i * 19 + ln * 7) % 5 - 2) * 0.014;
        const c = roadOffset(s, laneCenters[ln] + jitter);
        const span = s.hw * 0.115;

        if (s.t > 0.34) {
          const rx = c[0] - cos(s.ang) * (10 * scale);
          const ry = c[1] - sin(s.ang) * (10 * scale);
          resetBrush();
          brush.set("rotring", CINNABAR_DEEP, max(0.8, 1.45 * scale));
          brush.line(rx - s.nx * span * 0.85, ry - s.ny * span * 0.85, rx + s.nx * span * 0.85, ry + s.ny * span * 0.85);
          brush.noStroke();
        }

        const pL = [c[0] - s.nx * span, c[1] - s.ny * span];
        const pR = [c[0] + s.nx * span, c[1] + s.ny * span];
        const rOrb = max(1.4, 5.4 * scale);

        resetBrush();
        brush.wash(CINNABAR, 235);
        brush.circle(pL[0], pL[1], rOrb * 1.48, 0.1);
        brush.circle(pR[0], pR[1], rOrb * 1.48, 0.1);
        brush.wash("#FFA57D", 255);
        brush.circle(pL[0], pL[1], rOrb * 0.64, 0.1);
        brush.circle(pR[0], pR[1], rOrb * 0.64, 0.1);
        brush.noWash();

        if (s.t > 0.54) {
          brush.set("rotring", "#FF8157", 1.3 * scale);
          brush.line(pL[0] - 9 * scale, pL[1], pL[0] + 9 * scale, pL[1]);
          brush.line(pR[0] - 9 * scale, pR[1], pR[0] + 9 * scale, pR[1]);
          brush.noStroke();
        }
      }
    }

    // 4. SOUTHBOUND ONCOMING LANES: slender golden-ochre headlight ribbons
    const sbFracs = [0.34, 0.54, 0.74, 0.90];
    for (let k = 0; k < sbFracs.length; k++) {
      const pts = roadSamples.map((s) => roadOffset(s, sbFracs[k]));
      drawSpline(pts, k === 1 || k === 2 ? GOLD : OCHRE, k % 2 === 0 ? 2.15 : 1.7);
    }

    for (let i = 10; i < roadSamples.length - 2; i += 4) {
      const s = roadSamples[i];
      const scale = lerp(0.2, 1.08, pow(s.t, 1.32));
      const c = roadOffset(s, i % 2 === 0 ? 0.44 : 0.76);
      const span = s.hw * 0.095;
      const pL = [c[0] - s.nx * span, c[1] - s.ny * span];
      const pR = [c[0] + s.nx * span, c[1] + s.ny * span];
      const rOrb = max(1.4, 4.5 * scale);

      resetBrush();
      brush.wash(GOLD, 240);
      brush.circle(pL[0], pL[1], rOrb * 1.25, 0.1);
      brush.circle(pR[0], pR[1], rOrb * 1.25, 0.1);
      brush.wash("#FFFDF2", 255);
      brush.circle(pL[0], pL[1], rOrb * 0.55, 0.1);
      brush.circle(pR[0], pR[1], rOrb * 0.55, 0.1);
      brush.noWash();

      if (s.t > 0.45) {
        brush.set("rotring", GOLD, 0.95);
        for (const p of [pL, pR]) {
          brush.line(p[0] - 12 * scale, p[1], p[0] + 12 * scale, p[1]);
          brush.line(p[0], p[1] - 7.5 * scale, p[0], p[1] + 7.5 * scale);
        }
        brush.noStroke();
      }
    }

    // 5. Graceful Han mountain-pass mist veil draping seamlessly over the highway's northern vanishing point!
    const vp = roadSamples[0];
    resetBrush();
    brush.wash("#0B0606", 245);
    brush.beginShape(0.35);
    brush.vertex(vp.x - 125, vp.y + 18);
    brush.vertex(vp.x - 52, vp.y - 16);
    brush.vertex(vp.x + 12, vp.y - 4);
    brush.vertex(vp.x + 88, vp.y - 22);
    brush.vertex(vp.x + 145, vp.y + 16);
    brush.vertex(vp.x + 65, vp.y + 30);
    brush.vertex(vp.x - 65, vp.y + 28);
    brush.endShape(CLOSE);
    brush.noWash();

    // Ornamental Han mist scrolls curling right across the mountain pass where the highway vanishes!
    drawCurl([[vp.x - 108, vp.y + 12], [vp.x - 64, vp.y + 6], [vp.x - 22, vp.y + 10]], 190, 1, 14, 1.7, OCHRE, 2.0);
    drawCurl([[vp.x + 112, vp.y + 8], [vp.x + 68, vp.y + 2], [vp.x + 26, vp.y + 8]], -10, -1, 15, 1.7, CINNABAR, 2.1);
    drawCurl([[vp.x - 12, vp.y - 8], [vp.x + 28, vp.y - 14], [vp.x + 62, vp.y - 22]], -15, -1, 12, 1.5, GOLD, 1.6);
  }

  function drawHighwayGantry() {
    const s = roadSamples[70];
    const pL = roadOffset(s, -1.25);
    const pR = roadOffset(s, 1.25);
    const topY = min(pL[1], pR[1]) - 150;
    const lx = pL[0];
    const rx = pR[0];

    resetBrush();
    brush.set("rotring", OCHRE, 2.25);
    brush.line(lx, pL[1] + 22, lx, topY);
    brush.line(lx + 14, pL[1] + 22, lx + 14, topY);
    brush.line(rx, pR[1] + 22, rx, topY);
    brush.line(rx - 14, pR[1] + 22, rx - 14, topY);

    brush.set("rotring", CINNABAR_DEEP, 1.15);
    for (let y = topY + 12; y < pL[1] + 10; y += 22) {
      brush.line(lx, y, lx + 14, y + 14);
      brush.line(lx + 14, y, lx, y + 14);
    }
    for (let y = topY + 12; y < pR[1] + 10; y += 22) {
      brush.line(rx - 14, y, rx, y + 14);
      brush.line(rx, y, rx - 14, y + 14);
    }

    brush.set("rotring", OCHRE, 2.4);
    brush.line(lx - 6, topY, rx + 6, topY);
    brush.line(lx - 6, topY + 18, rx + 6, topY + 18);
    for (let x = lx + 14; x < rx - 14; x += 26) {
      brush.set("rotring", OCHRE, 1.0);
      brush.line(x, topY, x + 13, topY + 18);
      brush.line(x + 13, topY, x + 26, topY + 18);
    }

    // Iconic Malaysian green PLUS expressway overhead sign board
    const sx = lerp(lx, rx, 0.12);
    const sw = (rx - lx) * 0.56;
    const sy = topY - 48;
    const sh = 66;

    resetBrush();
    brush.wash("#0D2C20", 252);
    brush.rect(sx, sy, sw, sh);
    brush.noWash();

    brush.set("rotring", GOLD, 2.0);
    brush.rect(sx, sy, sw, sh);
    brush.set("rotring", OCHRE, 1.0);
    brush.rect(sx + 5, sy + 5, sw - 10, sh - 10);

    // Yellow E1 highway shield hexagon (pure vector geometry, zero text())
    const hx = sx + 28;
    const hy = sy + 28;
    resetBrush();
    brush.wash(OCHRE, 248);
    brush.beginShape(0);
    brush.vertex(hx - 14, hy - 12);
    brush.vertex(hx + 14, hy - 12);
    brush.vertex(hx + 17, hy + 2);
    brush.vertex(hx, hy + 16);
    brush.vertex(hx - 17, hy + 2);
    brush.endShape(CLOSE);
    brush.noWash();

    brush.set("rotring", LACQUER, 1.5);
    brush.line(hx - 8, hy - 5, hx - 2, hy - 5);
    brush.line(hx - 8, hy, hx - 3, hy);
    brush.line(hx - 8, hy + 5, hx - 2, hy + 5);
    brush.line(hx - 8, hy - 5, hx - 8, hy + 5);
    brush.line(hx + 5, hy - 5, hx + 5, hy + 5);
    brush.line(hx + 2, hy - 2, hx + 5, hy - 5);

    brush.set("rotring", GOLD, 1.85);
    const tx0 = sx + 58;
    const tx1 = sx + sw - 22;
    brush.line(tx0, sy + 20, lerp(tx0, tx1, 0.62), sy + 20);
    brush.line(tx0, sy + 34, lerp(tx0, tx1, 0.88), sy + 34);
    for (const ax of [sx + sw * 0.34, sx + sw * 0.64, sx + sw * 0.84]) {
      brush.line(ax, sy + 45, ax, sy + 57);
      brush.line(ax - 6, sy + 50, ax, sy + 57);
      brush.line(ax + 6, sy + 50, ax, sy + 57);
    }
    brush.noStroke();
  }

  function drawCelestialMoonAndBorder() {
    // Graceful slender golden crescent moon in upper-left sky (no dark overlapping circle ring!)
    const mx = 248;
    const my = 160;
    const mr = 42;
    resetBrush();

    brush.set("rotring", CINNABAR_DEEP, 1.15);
    brush.circle(mx, my, mr + 16, 0.08);
    brush.set("rotring", OCHRE, 0.85);
    brush.circle(mx, my, mr + 24, 0.08);
    brush.noStroke();

    // True clean crescent polygon (outer arc 45..315 deg, inner concave arc back)
    const moonPts = [];
    for (let a = 36; a <= 318; a += 9) {
      moonPts.push([mx + mr * cos(a), my + mr * sin(a)]);
    }
    for (let a = 294; a >= 60; a -= 9) {
      moonPts.push([mx + 19 + mr * 0.88 * cos(a), my - 4 + mr * 0.88 * sin(a)]);
    }
    brush.wash(GOLD, 255);
    brush.beginShape(0);
    for (const p of moonPts) brush.vertex(p[0], p[1]);
    brush.endShape(CLOSE);
    brush.noWash();

    drawCurl([[mx - 74, my + 24], [mx - 48, my + 34], [mx - 14, my + 34]], 10, 1, 13, 1.5, CINNABAR, 1.9);
    drawCurl([[mx + 78, my + 12], [mx + 50, my + 26], [mx + 18, my + 30]], 170, -1, 12, 1.5, OCHRE, 1.7);

    // Ornamental stars across twilight lacquer sky
    const stars = [
      [118, 96], [385, 88], [528, 120], [678, 86], [835, 110],
      [965, 86], [1072, 132], [358, 158], [755, 146], [1010, 174], [148, 198],
    ];
    for (let i = 0; i < stars.length; i++) {
      const [sx, sy] = stars[i];
      const r = i % 3 === 0 ? 7.5 : 4.8;
      brush.set("rotring", i % 2 === 0 ? GOLD : OCHRE, 1.25);
      brush.line(sx - r, sy, sx + r, sy);
      brush.line(sx, sy - r, sx, sy + r);
    }

    // Han lacquer double hairline border + corner cloud-frets
    resetBrush();
    brush.set("rotring", CINNABAR, 2.8);
    brush.rect(24, 24, 1152, 1152);
    brush.set("rotring", OCHRE, 1.45);
    brush.rect(34, 34, 1132, 1132);

    const corners = [
      [34, 34, 1, 1],
      [1166, 34, -1, 1],
      [34, 1166, 1, -1],
      [1166, 1166, -1, -1],
    ];
    brush.set("rotring", GOLD, 1.4);
    for (const [cx, cy, dx, dy] of corners) {
      brush.line(cx + dx * 12, cy + dy * 12, cx + dx * 44, cy + dy * 12);
      brush.line(cx + dx * 12, cy + dy * 12, cx + dx * 12, cy + dy * 44);
      brush.line(cx + dx * 22, cy + dy * 22, cx + dx * 36, cy + dy * 22);
      brush.line(cx + dx * 22, cy + dy * 22, cx + dx * 22, cy + dy * 36);
    }
    brush.noStroke();
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(7119);
    noiseSeed(7119);
    background(LACQUER);
    resetBrush();

    occ = new Map();
    vorts = [];
    buildRoadGeometry();

    drawLacquerBaseAndRidges();

    let tries = 0;
    while (vorts.length < 8 && tries < 600) {
      tries++;
      const vx = random(85, 1115);
      const vy = random(95, 1105);
      if (vy > 250 && minDistToRoad(vx, vy) < 1.5) continue;
      let ok = true;
      for (const c of vorts) {
        if (dist(vx, vy, c.x, c.y) < 235) ok = false;
      }
      if (ok) {
        vorts.push({ x: vx, y: vy, r: random(135, 205), s: vorts.length % 2 === 0 ? 1 : -1 });
      }
    }

    // Lush, dense flowing Han cloud-scroll hills flanking both sides of the highway
    let id = 1;
    let count = 0;
    for (let i = 6; i < roadSamples.length - 5; i += 5) {
      const s = roadSamples[i];
      for (const side of [-1, 1]) {
        const sx = s.x + s.nx * (s.hw + 68) * side;
        const sy = s.y + s.ny * (s.hw + 68) * side;
        if (sx < 50 || sx > 1150 || sy < 50 || sy > 1150) continue;
        if (isAvoidZone(sx, sy) || near(sx, sy, 24, id)) continue;
        if (traceCloudScroll(sx, sy, id, count % 5 < 3 ? CINNABAR : OCHRE)) {
          id++;
          count++;
        }
      }
    }
    for (let t = 0; t < 1500 && count < 96; t++) {
      const sx = random(50, 1150);
      const sy = random(50, 1150);
      if (isAvoidZone(sx, sy) || near(sx, sy, 24, id)) continue;
      const col = sy < 240 ? (count % 3 === 0 ? CINNABAR : OCHRE) : count % 5 < 3 ? CINNABAR : OCHRE;
      if (traceCloudScroll(sx, sy, id, col)) {
        id++;
        count++;
      }
    }

    drawHighwayRibbon();
    drawHighwayGantry();
    drawCelestialMoonAndBorder();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
