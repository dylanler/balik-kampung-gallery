(function () {
  // Scene 092: Spiraling Green Ubat Nyamuk Coil
  // Style: Recursive Vortex Flow-Field Hatching (ref 029.js)
  const BONE = "#f6f1e3";
  const COIL_VOID = "#0e2114";
  const COIL_DARK = "#1a3822";
  const COIL_MID = "#2d5938";
  const COIL_HIGH = "#54875d";
  const COIL_TEAL = "#175e5e";
  const EMBER_HOT = "#ff9628";
  const EMBER_RED = "#f25e24";
  const EMBER_GOLD = "#ffcf56";
  const SMOKE_PALE = "#a8c0cf";
  const SMOKE_MID = "#587d99";
  const DUSK_SLATE = "#2c3d54";
  const DUSK_DEEP = "#131f36";
  const TAU = Math.PI * 2;

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);
  }

  // Smooth Seahorse-Valley escape filament modulation (ref 029.js)
  function escapeFilament(re, im) {
    let x = 0, y = 0;
    for (let i = 0; i < 64; i++) {
      const xx = x * x, yy = y * y;
      if (xx + yy > 16) {
        const smooth = i + 1 - Math.log(Math.log(Math.sqrt(xx + yy))) / Math.LN2;
        return (Math.floor(smooth / 4.0) % 4) / 3;
      }
      y = 2 * x * y + im;
      x = xx - yy + re;
    }
    return -1;
  }

  // Foreshortened Archimedean spiral for the Ubat Nyamuk mosquito coil
  const CX = 594, CY = 784;
  const TILT_Y = 0.67;
  const T_MIN = 0.82;
  const T_MAX = 18.6;
  const A_START = -0.18;
  const K_STEP = 14.6;

  function coilPoint(t, dr = 0) {
    const r = 22 + K_STEP * t + dr;
    const a = A_START + t;
    return [CX + r * Math.cos(a), CY + r * Math.sin(a) * TILT_Y];
  }

  function coilTangent(t) {
    const p = coilPoint(t), q = coilPoint(t + 0.02);
    return Math.atan2(q[1] - p[1], q[0] - p[0]);
  }

  const tipPt = coilPoint(T_MAX);
  const EX = tipPt[0], EY = tipPt[1];

  // Graceful curling incense smoke spine ascending from the glowing ember into twilight sky
  function smokeSpine(s) {
    const y = EY - s * 710;
    const x = EX - 225 * Math.pow(s, 0.84) + 132 * Math.sin(s * Math.PI * 2.15 + 0.35);
    return [x, y];
  }

  function smokeTangent(s) {
    const p = smokeSpine(s), q = smokeSpine(Math.min(1, s + 0.01));
    return Math.atan2(q[1] - p[1], q[0] - p[0]);
  }

  // Recursive twin-scale vortex eddies spiraling off the dusk incense smoke (ref 029.js)
  function buildEddies() {
    const eddies = [];
    const anchors = [0.15, 0.33, 0.52, 0.70, 0.87];
    for (let i = 0; i < anchors.length; i++) {
      const s = anchors[i];
      const [sx, sy] = smokeSpine(s);
      const side = i % 2 === 0 ? -1 : 1;
      const r = 78 + i * 20;
      const ex = sx + side * (64 + i * 16);
      const ey = sy - 8;
      eddies.push({ x: ex, y: ey, r, hand: side, level: 0 });
      const a2 = side > 0 ? -0.55 : Math.PI + 0.55;
      eddies.push({
        x: ex + Math.cos(a2) * r * 0.78,
        y: ey + Math.sin(a2) * r * 0.78,
        r: r * 0.52,
        hand: -side,
        level: 1
      });
    }
    return eddies;
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(9217);
    noiseSeed(9217);
    background(BONE);

    brush.noStroke(); brush.noFill(); brush.noHatch();
    brush.wash(BONE, 255);
    brush.rect(0, 0, 1200, 1200);
    brush.noWash();

    const paperCol = color(BONE);
    const eddies = buildEddies();

    // =========================================================================
    // LAYER 1: PATTERNED VERANDAH MOSAIC TILES & DUSK THRESHOLD DEPTH
    // =========================================================================
    // Soft twilight dusk wash subtly toning the upper sky region so vortex hatching glows richly
    brush.noStroke();
    brush.wash("#e7e3d6", 130);
    brush.rect(24, 24, 1152, 540);
    brush.noWash();

    // Perspective verandah mosaic tiles in crisp 2H & cpencil
    brush.noFill(); brush.noWash();
    brush.set("2H", "#9f9885", 0.30);
    for (let i = -8; i <= 10; i++) brush.line(600 + i * 52, 535, 600 + i * 126, 1200);
    const tileYs = [558, 602, 658, 726, 808, 906, 1022, 1162];
    for (let j = 0; j < tileYs.length; j++) brush.line(24, tileYs[j], 1176, tileYs[j]);

    // Vintage Malaysian emerald-slate mosaic floor diamonds
    brush.set("cpencil", "#5a7682", 0.28);
    for (let j = 1; j < tileYs.length - 1; j++) {
      const yMid = (tileYs[j] + tileYs[j + 1]) * 0.5;
      const dh = (tileYs[j + 1] - tileYs[j]) * 0.26;
      for (let i = -4; i <= 4; i++) {
        const xMid = 600 + i * (70 + j * 15);
        if (Math.hypot(xMid - CX, (yMid - CY) / TILT_Y) < 358) continue;
        brush.spline([
          [xMid, yMid - dh], [xMid + dh * 1.45, yMid],
          [xMid, yMid + dh], [xMid - dh * 1.45, yMid], [xMid, yMid - dh]
        ], 0.05);
      }
    }

    // =========================================================================
    // LAYER 2: DEEP RECURSIVE VORTEX FLOW-FIELD HATCHING (TWILIGHT & SMOKE!)
    // =========================================================================
    const bands = [
      [color("#111c33"), color("#1d2f52")], // rich Malaysian twilight indigo
      [color("#253c59"), color("#416280")], // cool evening dusk slate
      [color("#145454"), color("#2b7872")], // aromatic incense pine-teal
      [color("#567a96"), color("#8eb0c7")], // curling silvery smoke
      [color("#f25e24"), color("#cf7b20")]  // glowing ember ochre-orange halo
    ];

    for (let gy = 26; gy < 1174; gy += 8.0) {
      for (let gx = 26; gx < 1174; gx += 8.0) {
        const x = gx + random(-3.6, 3.6);
        const y = gy + random(-3.6, 3.6);

        const dCoil = Math.hypot(x - CX, (y - CY) / TILT_Y);
        const dEmber = Math.hypot(x - EX, y - EY);

        if (dCoil < 336 && dEmber > 98) continue;

        // Distance to rising smoke spine
        let bestD = Infinity, bestS = 0;
        for (let k = 0; k <= 30; k++) {
          const s = k / 30;
          const [sx, sy] = smokeSpine(s);
          const d = Math.hypot(x - sx, y - sy);
          if (d < bestD) { bestD = d; bestS = s; }
        }

        const angCenter = Math.atan2((y - CY) / TILT_Y, x - CX);
        let vx = -Math.sin(angCenter) * 0.55 - 0.12;
        let vy = Math.cos(angCenter) * 0.55 * TILT_Y - 0.24;

        if (bestD < 305) {
          const wS = Math.exp(-(bestD * bestD) / (162 * 162));
          const st = smokeTangent(bestS);
          vx = lerp(vx, Math.cos(st), wS * 0.88);
          vy = lerp(vy, Math.sin(st), wS * 0.88);
        }

        let eddyW = 0;
        for (let i = 0; i < eddies.length; i++) {
          const e = eddies[i];
          const dx = x - e.x, dy = y - e.y;
          const rr = Math.hypot(dx, dy);
          if (rr > 3 && rr < e.r * 1.52) {
            const w = 1.08 * Math.sin(Math.PI * Math.min(1, rr / (e.r * 1.52)));
            vx -= w * e.hand * (dy / rr);
            vy += w * e.hand * (dx / rr);
            eddyW = Math.max(eddyW, w);
          }
        }

        const grain = noise(x * 0.015, y * 0.015);
        const fil = escapeFilament(
          -0.7441 + 0.0029 * ((x - 600) / 480),
          0.1310 + 0.0029 * ((y - 440) / 480)
        );

        const topDusk = constrain((680 - y) / 560, 0, 1);
        const cornerDusk = constrain((Math.hypot(x - 600, y - 720) - 365) / 380, 0, 1);
        const smokeWidth = 58 + bestS * 116;
        const inSmoke = bestD < smokeWidth;
        const inEmber = dEmber < 126;

        // Crisp bare-bone spiral channels carving luminous contrast through dark twilight!
        if (!inSmoke && !inEmber) {
          const density = topDusk * 0.98 + cornerDusk * 0.58 + eddyW * 0.5;
          if (density < 0.22) continue;
          if (fil < 0 && grain < 0.45 && density < 0.72) continue;
          if (random() > density * 0.96) continue;
        } else if (inSmoke) {
          const bandNorm = bestD / smokeWidth;
          if (bandNorm < 0.24 && random() < 0.82) continue; // luminous bare bone smoke core!
          if (random() > 0.96 - bandNorm * 0.24) continue;
        }

        let bIdx = 0, fade = 0.08;
        if (inEmber && dEmber < 104 && random() < 1 - dEmber / 118) {
          bIdx = 4;
          fade = constrain(dEmber / 138, 0.02, 0.42);
        } else if (inSmoke) {
          bIdx = bestD < smokeWidth * 0.52 ? 3 : (bestD < smokeWidth * 0.78 ? 1 : 2);
          fade = constrain(0.04 + (bestD / (smokeWidth * 1.45)) * 0.24, 0.04, 0.36);
        } else {
          bIdx = y < 305 ? 0 : (eddyW > 0.36 ? 2 : (grain > 0.52 ? 1 : 0));
          fade = constrain(0.05 + (1 - topDusk) * 0.28, 0.04, 0.44);
        }

        const theta = Math.atan2(vy, vx) + (grain - 0.5) * 0.34 + random(-0.12, 0.12);
        const len = random(15, 32) * (inEmber ? 0.76 : 1.08);
        const ink = lerpColor(bands[bIdx][random() < 0.52 ? 0 : 1], paperCol, fade);
        const wt = random(0.28, 0.48) * (bIdx === 0 || bIdx === 4 ? 1.18 : 1.0);
        brush.set(bIdx === 0 ? "HB" : "cpencil", ink, wt);
        brush.line(x, y, x + len * Math.cos(theta), y + len * Math.sin(theta));
      }
    }

    // Crisp recursive logarithmic spiral filaments wrapping each dusk smoke eddy!
    for (let i = 0; i < eddies.length; i++) {
      const e = eddies[i];
      for (let ring = 0; ring < 5; ring++) {
        const pts = [];
        const startA = random(TAU), span = random(2.8, 5.4);
        for (let k = 0; k <= 16; k++) {
          const f = k / 16;
          const a = startA + e.hand * f * span;
          const rr = e.r * (0.25 + ring * 0.22) * Math.exp(-0.24 * f);
          pts.push([e.x + rr * Math.cos(a), e.y + rr * Math.sin(a), 0.28 + 0.65 * Math.sin(f * Math.PI)]);
        }
        const col = ring % 3 === 0 ? DUSK_DEEP : (ring % 3 === 1 ? COIL_TEAL : SMOKE_MID);
        brush.set("cpencil", col, random(0.24, 0.42));
        brush.spline(pts, 0.62);
      }
    }

    // Dramatic curling bone-white & silver-blue incense ribbons rising from the ember
    for (const r of [
      { off: -18, col: DUSK_DEEP, wt: 0.48 },
      { off: -8, col: SMOKE_MID, wt: 0.52 },
      { off: 1, col: BONE, wt: 0.72 },
      { off: 10, col: SMOKE_PALE, wt: 0.48 },
      { off: 20, col: COIL_TEAL, wt: 0.38 }
    ]) {
      const pts = [];
      for (let k = 0; k <= 30; k++) {
        const s = k / 30;
        const [sx, sy] = smokeSpine(s);
        const wob = r.off * (0.35 + s * 1.9) + 10 * Math.sin(s * 14 + r.off);
        pts.push([sx + wob, sy, 0.3 + 0.65 * Math.sin(s * Math.PI)]);
      }
      brush.set("cpencil", r.col, r.wt);
      brush.spline(pts, 0.65);
    }

    // Subtle shadowed twilight corner hatching along far-left margin (pure hand-drawn pencil, no flat bar!)
    brush.noFill(); brush.noWash();
    for (let y = 32; y < 560; y += 10) {
      brush.set("HB", DUSK_DEEP, random(0.22, 0.36));
      brush.line(26, y, 26 + random(24, 68), y + random(-6, 12));
    }

    // =========================================================================
    // LAYER 3: 3D GLAZED VINTAGE PORCELAIN SAUCER & STAMPED TIN STAND
    // =========================================================================
    // Deep cast verandah shadow underneath saucer (layered wash + directional pencil hatch!)
    brush.noStroke();
    brush.wash("#8f949a", 120);
    brush.beginShape(0.25);
    for (let i = 0; i < 40; i++) {
      const a = (i / 40) * TAU;
      brush.vertex(CX - 16 + 346 * Math.cos(a), CY + 28 + 346 * TILT_Y * Math.sin(a));
    }
    brush.endShape(CLOSE);
    brush.noWash();
    for (let i = 0; i < 84; i++) {
      const a = (i / 84) * TAU;
      const sx = CX - 14 + 344 * Math.cos(a), sy = CY + 24 + 344 * TILT_Y * Math.sin(a);
      brush.set("HB", DUSK_SLATE, 0.32);
      brush.line(sx, sy, sx + Math.cos(a + 1.45) * 32, sy + Math.sin(a + 1.45) * 20);
    }

    // Porcelain saucer outer rim & gently concave shaded interior well!
    brush.noStroke();
    brush.wash("#eee7d5", 255);
    brush.beginShape(0.2);
    for (let i = 0; i < 42; i++) {
      const a = (i / 42) * TAU;
      brush.vertex(CX + 342 * Math.cos(a), CY + 14 + 342 * TILT_Y * Math.sin(a));
    }
    brush.endShape(CLOSE);
    // Subtle recessed concave bowl shadow inside the saucer well
    brush.wash("#d6cebc", 155);
    brush.beginShape(0.2);
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * TAU;
      brush.vertex(CX - 6 + 266 * Math.cos(a), CY + 16 + 266 * TILT_Y * Math.sin(a));
    }
    brush.endShape(CLOSE);
    brush.wash("#ece5d2", 140);
    brush.beginShape(0.2);
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * TAU;
      brush.vertex(CX + 10 + 236 * Math.cos(a), CY + 14 + 236 * TILT_Y * Math.sin(a));
    }
    brush.endShape(CLOSE);
    // Soft feathered multi-ring warm orange ember light glow melting onto porcelain saucer!
    for (let k = 6; k >= 1; k--) {
      brush.wash(k > 3 ? "#f7b267" : EMBER_HOT, 18);
      brush.circle(EX + 2, EY + 10, 16 + k * 11);
    }
    brush.noWash();

    // Crisp heritage kopitiam porcelain saucer rim rings
    for (const [rad, col, wt] of [[342, "#2f5366", 0.52], [330, "#1d3d4f", 0.38], [312, "#6c8a99", 0.26], [262, "#a89d86", 0.25]]) {
      const pts = [];
      for (let i = 0; i <= 48; i++) {
        const a = (i / 48) * TAU;
        pts.push([CX + rad * Math.cos(a), CY + 14 + rad * TILT_Y * Math.sin(a)]);
      }
      brush.set("cpencil", col, wt);
      brush.spline(pts, 0.25);
    }

    // Stamped folded metal tin coil stand centered inside the saucer
    brush.noStroke();
    brush.wash("#7d878f", 248);
    brush.beginShape(0);
    brush.vertex(CX - 38, CY + 24); brush.vertex(CX + 42, CY + 20);
    brush.vertex(CX + 22, CY - 4); brush.vertex(CX - 20, CY - 2);
    brush.endShape(CLOSE);
    brush.wash("#b8c2c9", 215);
    brush.beginShape(0);
    brush.vertex(CX - 18, CY + 12); brush.vertex(CX + 28, CY + 10);
    brush.vertex(CX + 14, CY - 2); brush.vertex(CX - 12, CY);
    brush.endShape(CLOSE);
    brush.noWash();
    brush.set("HB", "#2b3238", 0.42);
    brush.line(CX - 38, CY + 24, CX + 42, CY + 20);
    brush.line(CX, CY + 12, CX, CY - 18);

    // =========================================================================
    // LAYER 4: SCULPTED 3D FOREST-GREEN SPIRALING UBAT NYAMUK COIL!
    // =========================================================================
    const HALF_W = 15.2;

    // 1. Deep grounded cast shadow directly below every spiral turn on the saucer!
    brush.noStroke();
    for (let t = T_MIN; t < T_MAX - 0.08; t += 0.16) {
      const t2 = Math.min(T_MAX, t + 0.20);
      const p1 = coilPoint(t, -HALF_W), p2 = coilPoint(t, HALF_W);
      const q1 = coilPoint(t2, -HALF_W), q2 = coilPoint(t2, HALF_W);
      // Soft wide penumbra shadow
      brush.wash("#8a8f88", 115);
      brush.beginShape(0);
      brush.vertex(p1[0] - 8, p1[1] + 22); brush.vertex(q1[0] - 8, q1[1] + 22);
      brush.vertex(q2[0] - 8, q2[1] + 22); brush.vertex(p2[0] - 8, p2[1] + 22);
      brush.endShape(CLOSE);
      // Tight dark ambient-occlusion shadow directly beneath the lifted coil
      brush.wash("#535954", 135);
      brush.beginShape(0);
      brush.vertex(p1[0] - 3, p1[1] + 15); brush.vertex(q1[0] - 3, q1[1] + 15);
      brush.vertex(q2[0] - 3, q2[1] + 15); brush.vertex(p2[0] - 3, p2[1] + 15);
      brush.endShape(CLOSE);
    }

    // 2. Deep 3D extruded vertical walls + beveled sunlit top face of the pressed incense coil!
    for (let t = T_MIN; t < T_MAX; t += 0.14) {
      const t2 = Math.min(T_MAX, t + 0.17);
      const burnt = constrain((t - (T_MAX - 1.15)) / 1.15, 0, 1);
      const in1 = coilPoint(t, -HALF_W), out1 = coilPoint(t, HALF_W);
      const in2 = coilPoint(t2, -HALF_W), out2 = coilPoint(t2, HALF_W);
      const mid1 = coilPoint(t, 0), mid2 = coilPoint(t2, 0);

      // Extruded deep dark vertical wall (gives unmistakable solid 3D thickness!)
      brush.wash(burnt > 0.65 ? "#4a3b34" : COIL_VOID, 255);
      brush.beginShape(0);
      brush.vertex(out1[0], out1[1]); brush.vertex(out2[0], out2[1]);
      brush.vertex(out2[0], out2[1] + 13); brush.vertex(out1[0], out1[1] + 13);
      brush.endShape(CLOSE);
      // Also extrude inner wall visible on the upper half of turns!
      brush.wash(burnt > 0.65 ? "#57473e" : "#152d1c", 252);
      brush.beginShape(0);
      brush.vertex(in1[0], in1[1]); brush.vertex(in2[0], in2[1]);
      brush.vertex(in2[0], in2[1] + 11); brush.vertex(in1[0], in1[1] + 11);
      brush.endShape(CLOSE);

      // Top pressed incense face split into lighter upper-inner bevel & richer lower-outer bevel
      let topA = COIL_MID, topB = COIL_DARK;
      if (burnt > 0.86) { topA = "#d4ccc0"; topB = "#a69f94"; }
      else if (burnt > 0.56) { topA = "#4f3a2e"; topB = "#2e2018"; }
      brush.wash(topA, 252);
      brush.beginShape(0);
      brush.vertex(in1[0], in1[1]); brush.vertex(in2[0], in2[1]);
      brush.vertex(mid2[0], mid2[1]); brush.vertex(mid1[0], mid1[1]);
      brush.endShape(CLOSE);
      brush.wash(topB, 252);
      brush.beginShape(0);
      brush.vertex(mid1[0], mid1[1]); brush.vertex(mid2[0], mid2[1]);
      brush.vertex(out2[0], out2[1]); brush.vertex(out1[0], out1[1]);
      brush.endShape(CLOSE);
    }
    brush.noWash();

    // 3. Rich directional colored-pencil & HB shading along the spiral's 3D form + warm ember bounce!
    for (let t = T_MIN; t < T_MAX - 0.12; t += 0.065) {
      const tang = coilTangent(t);
      const burnt = constrain((t - (T_MAX - 1.05)) / 1.05, 0, 1);
      for (let lane = -2; lane <= 2; lane++) {
        const p = coilPoint(t, lane * 5.2 + random(-1.2, 1.2));
        const hLen = random(10, 18);
        const ang = tang + (lane === 0 ? 0 : random(-0.18, 0.18));
        const dEm = Math.hypot(p[0] - EX, p[1] - EY);
        let col = lane <= -1 ? COIL_HIGH : (lane === 2 ? COIL_VOID : (random() < 0.42 ? COIL_TEAL : COIL_MID));
        if (burnt > 0.58) col = burnt > 0.84 ? "#b0a89b" : "#3a251b";
        else if (dEm < 88 && lane <= 0 && random() < 0.55) col = "#c96e2c"; // warm ember bounce onto adjacent coil turn!
        brush.set(lane === 2 ? "HB" : "cpencil", col, random(0.28, 0.48));
        brush.line(p[0], p[1], p[0] + hLen * Math.cos(ang), p[1] + hLen * Math.sin(ang));
      }
    }

    // Crisp beveled edge highlights & deep spiral groove contours
    for (const [dr, col, wt] of [
      [-HALF_W + 1.5, "#78ab7d", 0.36],
      [-HALF_W, COIL_VOID, 0.46],
      [0, "#3b6b46", 0.28],
      [HALF_W, COIL_VOID, 0.52]
    ]) {
      const pts = [];
      for (let t = T_MIN; t <= T_MAX - 0.2; t += 0.16) pts.push(coilPoint(t, dr));
      brush.set("cpencil", col, wt);
      brush.spline(pts, 0.35);
    }

    // Center rectangular prong slot & silver metal tip gripping the coil!
    brush.noStroke();
    brush.wash("#3e474d", 252); brush.rect(CX - 7, CY - 15, 14, 17);
    brush.wash("#c8d2d9", 245); brush.rect(CX - 3, CY - 18, 6, 12);
    brush.noWash();

    // =========================================================================
    // LAYER 5: GLOWING FIERY EMBER TIP & CURLING ASH
    // =========================================================================
    for (let i = 0; i < 125; i++) {
      const a = random(TAU), rad = random(4, 66);
      const px = EX + rad * Math.cos(a), py = EY + rad * Math.sin(a);
      const tang = a + Math.PI * 0.5 + random(-0.35, 0.35);
      const col = rad < 20 ? EMBER_GOLD : (rad < 40 ? EMBER_HOT : EMBER_RED);
      brush.set("cpencil", col, random(0.32, 0.54));
      brush.line(px, py, px + Math.cos(tang) * random(8, 19), py + Math.sin(tang) * random(8, 19));
    }

    brush.noStroke();
    brush.wash(EMBER_RED, 245); brush.circle(EX, EY, 18);
    brush.wash(EMBER_HOT, 250); brush.circle(EX + 2, EY - 1, 12);
    brush.wash("#fff6cc", 255); brush.circle(EX + 3, EY - 2, 6);
    brush.noWash();

    // Pale grey curling ash tip & fallen ash dust resting on saucer
    const ashTip = coilPoint(T_MAX + 0.16);
    brush.noStroke(); brush.wash("#d6d0c4", 240); brush.circle(ashTip[0], ashTip[1] + 2, 10.5); brush.noWash();
    for (let i = 0; i < 24; i++) {
      const ax = EX + random(-24, 40), ay = EY + random(24, 62);
      brush.set("2H", random(["#8d8a82", "#b8b3a6", "#5a5852"]), random(0.24, 0.42));
      brush.line(ax, ay, ax + random(3, 9), ay + random(-2, 2));
    }

    // Crisp outer plate margin border
    brush.noFill(); brush.noWash();
    brush.set("2H", "#9c937e", 0.3);
    brush.rect(24, 24, 1152, 1152);

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
