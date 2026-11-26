(function () {
  // Scene 076 — Golden Paddy Fields of Kedah & Sekinchan
  // Style: Flooded-Terrace Banded Watercolour (horizontal golden-emerald bands & fine pencil berms)

  const PAPER = "#F7E5B8";

  const TIERS = [
    [-40, 1240, 442, 8, 6, 0.2],
    [-45, 1245, 476, 11, 9, 0.8],
    [-50, 1250, 518, 13, 12, 1.4],
    [-55, 1255, 568, 16, 15, 2.0],
    [-60, 1260, 626, 19, 18, 2.6],
    [-65, 1265, 692, 22, 20, 3.2],
    [-70, 1270, 766, 25, 22, 3.8],
    [-75, 1275, 848, 27, 25, 4.4],
    [-80, 1280, 938, 29, 27, 5.0],
    [-85, 1285, 1036, 30, 28, 5.6],
    [-90, 1290, 1142, 32, 30, 6.2],
    [-95, 1295, 1248, 34, 32, 6.8],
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

  function shape(points, curv = 0) {
    brush.beginShape(curv);
    for (const p of points) brush.vertex(p[0], p[1]);
    brush.endShape(CLOSE);
  }

  function glaze(points, col, opacity, bleed = 0.22, grain = 0.58, curv = 0) {
    resetBrush();
    brush.fill(col, opacity);
    brush.fillBleed(bleed, "out");
    brush.fillTexture(grain, 0.22);
    shape(points, curv);
    brush.noFill();
  }

  function flat(points, col, opacity = 255, curv = 0) {
    resetBrush();
    brush.wash(col, opacity);
    shape(points, curv);
    brush.noWash();
  }

  function seg(x1, y1, x2, y2, tip, col, weight) {
    brush.noFill();
    brush.noWash();
    brush.set(tip, col, weight);
    brush.line(x1, y1, x2, y2);
  }

  function contourPt(row, t) {
    const [left, right, y, liftL, liftR, ph] = row;
    const d = (t - 0.5) / 0.5;
    const lip = pow(abs(d), 2.4) * (d < 0 ? liftL : liftR);
    const folds =
      Math.sin(Math.PI * 2 * (1.45 * t + ph)) * 4.5 +
      Math.sin(Math.PI * 2 * (3.2 * t + y * 0.0012)) * 2.4;
    return [lerp(left, right, t), y - lip + folds];
  }

  function between(a, b, t, f) {
    const p = contourPt(a, t);
    const q = contourPt(b, t);
    return [lerp(p[0], q[0], f), lerp(p[1], q[1], f)];
  }

  function track(a, b, f, lo = 0, hi = 1, n = 26) {
    const pts = [];
    for (let j = 0; j <= n; j++) pts.push(between(a, b, lerp(lo, hi, j / n), f));
    return pts;
  }

  function belt(a, b, top, bottom, lo = 0, hi = 1) {
    return track(a, b, top, lo, hi).concat(track(a, b, bottom, lo, hi).reverse());
  }

  function traceLine(a, b, f, lo, hi, tip, col, weight) {
    brush.noFill();
    brush.noWash();
    brush.set(tip, col, weight);
    brush.spline(track(a, b, f, lo, hi, max(5, ceil((hi - lo) * 20))), 0.24);
  }

  function bundCenterX(y) {
    const t = constrain((y - 440) / 760, 0, 1);
    return lerp(608, 468, pow(t, 0.96));
  }

  function bundHalfW(y) {
    const t = constrain((y - 440) / 760, 0, 1);
    return lerp(6, 56, pow(t, 1.25));
  }

  function drawSunsetSkyAndGunungJerai() {
    flat([[-5, -5], [1205, -5], [1205, 1205], [-5, 1205]], PAPER);

    // Sweeping golden-hour watercolour sky bands
    glaze([[-30, -20], [1230, -20], [1230, 195], [-30, 215]], "#BDA3BC", 88, 0.65, 0.52);
    glaze([[-30, 95], [1230, 82], [1230, 290], [-30, 315]], "#E68D5E", 102, 0.68, 0.5);
    glaze([[-30, 205], [1230, 190], [1230, 410], [-30, 425]], "#F4B859", 118, 0.65, 0.45);
    glaze([[-30, 315], [1230, 305], [1230, 468], [-30, 468]], "#FCF0CA", 165, 0.55, 0.4);

    // Organic feathered rose-tangerine & cream sunset cloud banks
    const cloudRibbons = [
      { pts: [[110, 128], [460, 108], [890, 134], [1160, 118], [1120, 168], [760, 182], [380, 165], [140, 174]], col: "#E67238", op: 92 },
      { pts: [[45, 224], [385, 202], [755, 226], [1045, 212], [990, 262], [680, 274], [310, 255], [75, 266]], col: "#F7C572", op: 118 },
      { pts: [[340, 294], [690, 276], [1085, 296], [1165, 336], [820, 344], [460, 338], [290, 326]], col: "#FFF6DB", op: 145 },
    ];
    for (const cr of cloudRibbons) glaze(cr.pts, cr.col, cr.op, 0.55, 0.45, 0.4);

    // Radiant low sun halo melting over the Kedah plain
    resetBrush();
    brush.wash("#FCE8A8", 120);
    brush.circle(635, 384, 88, 0.08);
    brush.wash("#FFF4CE", 205);
    brush.circle(635, 384, 52, 0.08);
    brush.wash("#FFFDF4", 242);
    brush.circle(635, 384, 28, 0.08);
    brush.noWash();

    // Majestic domed violet silhouette of Gunung Jerai (Kedah)
    const jeraiBack = [
      [-10, 448], [85, 412], [186, 368], [278, 322], [362, 302],
      [442, 316], [516, 356], [592, 404], [678, 434], [785, 424],
      [910, 405], [1038, 418], [1210, 436], [1210, 465], [-10, 465],
    ];
    glaze(jeraiBack, "#5E4F7A", 148, 0.25, 0.55);
    glaze(
      [[345, 304], [442, 316], [516, 356], [592, 404], [520, 422], [412, 388], [322, 345]],
      "#A87D90",
      95,
      0.3,
      0.5
    );

    // Distant lush kampung treeline & tiny silhouetted palms along the horizon
    glaze(
      [[-10, 434], [240, 422], [510, 430], [820, 418], [1080, 426], [1210, 422], [1210, 456], [-10, 456]],
      "#47663E",
      158,
      0.18,
      0.6
    );
    brush.set("2H", "#465840", 0.34);
    for (let x = 28; x < 1180; x += random(22, 52)) {
      if (abs(x - 612) < 55) continue;
      const h = random(10, 26);
      brush.line(x, 438, x + random(-3, 3), 438 - h);
      if (random() < 0.45) {
        brush.line(x, 438 - h, x - 9, 438 - h + 4);
        brush.line(x, 438 - h, x + 9, 438 - h + 4);
      }
    }
    brush.noStroke();
  }

  function drawBandedPaddyOcean() {
    const plotConfigs = [
      { base: "#E8C362", glazeCol: "#D69C2E", op: 145, isFlooded: false },
      { base: "#D9E0C4", glazeCol: "#E68A45", op: 135, isFlooded: true },
      { base: "#93B858", glazeCol: "#6B9C3E", op: 155, isFlooded: false },
      { base: "#F0CC56", glazeCol: "#E8B634", op: 162, isFlooded: false },
      { base: "#E3C9A2", glazeCol: "#E67238", op: 138, isFlooded: true },
      { base: "#EFC648", glazeCol: "#D99C26", op: 165, isFlooded: false },
      { base: "#7FA849", glazeCol: "#568534", op: 158, isFlooded: false },
      { base: "#F5D058", glazeCol: "#E8AE28", op: 170, isFlooded: false },
      { base: "#E4C89E", glazeCol: "#E88446", op: 132, isFlooded: true },
      { base: "#F2C848", glazeCol: "#D4961E", op: 172, isFlooded: false },
      { base: "#8EB448", glazeCol: "#649134", op: 165, isFlooded: false },
    ];

    for (let i = 0; i < TIERS.length - 1; i++) {
      const a = TIERS[i];
      const b = TIERS[i + 1];
      const cfg = plotConfigs[i % plotConfigs.length];
      const edge = 0.80 + 0.03 * Math.sin(i * 1.5);
      const plot = belt(a, b, 0, edge, 0, 1);
      const berm = belt(a, b, edge, 1, 0, 1);

      flat(plot, cfg.base, 240);
      glaze(plot, cfg.glazeCol, cfg.op, 0.22, 0.7);

      if (cfg.isFlooded) {
        // Full-width seamless flooded mirror reflections (zero vertical hard box edges!)
        glaze(belt(a, b, 0.16, edge - 0.12, 0, 1), "#FBF0CF", 128, 0.32, 0.55);
        for (let j = 0; j < 22; j++) {
          const t0 = random(0.02, 0.86);
          const t1 = min(0.98, t0 + random(0.02, 0.15));
          traceLine(
            a, b, random(0.16, edge - 0.12), t0, t1,
            j % 3 === 0 ? "HB" : "2H",
            j % 2 === 0 ? "#FFF7DF" : "#C96B3A",
            random(0.18, 0.42)
          );
        }
      } else {
        // Full-width seamless sunlit wind-wave sheen across ripening grain (zero box ends!)
        glaze(belt(a, b, 0.22, edge - 0.16, 0, 1), "#FCE38A", 86, 0.28, 0.58);
        const stalkCount = 105 + i * 18;
        for (let j = 0; j < stalkCount; j++) {
          const t = (j + random(0.1, 0.9)) / stalkCount;
          if (noise(t * 11, i * 0.9) < 0.24 && j % 3 !== 0) continue;
          const f0 = random(0.08, edge - 0.04);
          const p = between(a, b, t, f0);
          const windBend = (0.006 + 0.008 * noise(t * 6, i)) * (i > 4 ? 1.25 : 0.85);
          const q = between(a, b, min(0.995, t + windBend), max(0.02, f0 - random(0.28, 0.55)));
          const col = j % 7 === 0 ? "#FFF2B5" : j % 3 === 0 ? "#7E6721" : "#4E702B";
          seg(p[0], p[1], q[0], q[1], j % 5 === 0 ? "HB" : "2H", col, random(0.16, 0.34));
        }
      }

      // Earthen terrace bund wall & delicate grassy vertical pencil edge
      flat(berm, i % 2 === 0 ? "#7F8A47" : "#9E8D5A", 230);
      glaze(berm, "#526332", 98, 0.18, 0.72);
      for (let j = 0; j < 78 + i * 8; j++) {
        const t = (j + random(0.05, 0.85)) / (78 + i * 8);
        const p = between(a, b, t, edge + random(0.02, 0.18));
        const q = between(a, b, max(0, t - random(0.002, 0.008)), random(0.88, 0.99));
        seg(p[0], p[1], q[0], q[1], j % 5 === 0 ? "HB" : "2H", j % 4 === 0 ? "#47522E" : "#B59C58", random(0.15, 0.32));
      }

      traceLine(a, b, edge - 0.04, 0.01, 0.99, "2H", "#FBF0C9", 0.42);
      traceLine(a, b, edge, 0.002, 0.998, "HB", "#4A4E32", 0.52);
      traceLine(a, b, 0.992, 0.005, 0.995, "2H", "#5E5A3E", 0.34);
    }
  }

  function drawBundPathAndIrrigationCanal() {
    const canalL = [], canalR = [];
    const steps = 28;
    for (let i = 0; i <= steps; i++) {
      const y = lerp(442, 1205, i / steps);
      const cx = bundCenterX(y), hw = bundHalfW(y);
      canalL.push([cx - hw * 2.35, y]);
      canalR.push([cx - hw * 1.05, y]);
    }
    const canalPoly = canalL.concat(canalR.reverse());
    flat(canalPoly, "#D9A978", 245);
    glaze(canalPoly, "#E67238", 135, 0.14, 0.48);

    const refL = [], refR = [];
    for (let i = 0; i <= steps; i++) {
      const y = lerp(448, 1205, i / steps);
      const cx = bundCenterX(y), hw = bundHalfW(y);
      refL.push([cx - hw * 1.98, y]);
      refR.push([cx - hw * 1.38, y]);
    }
    glaze(refL.concat(refR.reverse()), "#FCF1CF", 168, 0.16, 0.35);

    for (let y = 485; y < 1190; y += random(16, 28)) {
      const cx = bundCenterX(y), hw = bundHalfW(y);
      seg(cx - hw * 2.2, y, cx - hw * 1.15, y, "2H", y % 2 < 1 ? "#FFF7DC" : "#7D6256", 0.28);
    }

    const pathL = [], pathR = [];
    for (let i = 0; i <= steps; i++) {
      const y = lerp(442, 1205, i / steps);
      const cx = bundCenterX(y), hw = bundHalfW(y);
      pathL.push([cx - hw, y]);
      pathR.push([cx + hw, y]);
    }
    const pathPoly = pathL.concat(pathR.reverse());
    flat(pathPoly, "#D4BC8B", 248);
    glaze(pathPoly, "#B8935B", 125, 0.12, 0.65);

    const gL = [], gR = [];
    for (let i = 0; i <= 20; i++) {
      const y = lerp(520, 1205, i / 20);
      const cx = bundCenterX(y), hw = bundHalfW(y) * 0.24;
      gL.push([cx - hw, y]);
      gR.push([cx + hw, y]);
    }
    glaze(gL.concat(gR.reverse()), "#6D913B", 118, 0.2, 0.65);

    brush.set("HB", "#5C4D34", 0.52);
    brush.spline(pathL, 0.1);
    brush.spline(pathR, 0.1);
    brush.set("2H", "#5E5340", 0.42);
    brush.spline(canalL, 0.1);
    brush.noStroke();
  }

  function drawPondokSawahAndBicycle() {
    // === 1. Detailed Wooden Stilts Pondok Sawah (Paddy Shelter) with straw farmer's hat ===
    const px = 835, py = 742;
    glaze([[px - 62, py + 44], [px + 72, py + 44], [px + 142, py + 78], [px - 18, py + 80]], "#585028", 125, 0.28, 0.6);

    // Solid weathered timber stilts & knee braces (crisp rotring + wash so they don't speckle!)
    for (const dx of [-58, -24, 34, 62]) {
      flat([[px + dx - 3, py - 42], [px + dx + 3, py - 42], [px + dx + 3.5, py + 54], [px + dx - 3.5, py + 54]], "#4E3724", 252);
    }
    flat([[px - 68, py + 6], [px + 70, py + 6], [px + 70, py + 18], [px - 68, py + 18]], "#B38652", 255);
    flat([[px - 68, py + 16], [px + 70, py + 16], [px + 70, py + 23], [px - 68, py + 23]], "#66482A", 252);
    seg(px - 64, py - 18, px + 66, py - 18, "rotring", "#5A3E26", 0.85);
    // Tiny leaning bamboo ladder
    seg(px - 76, py + 52, px - 58, py + 10, "rotring", "#5C4128", 0.8);
    seg(px - 62, py + 52, px - 44, py + 10, "rotring", "#5C4128", 0.8);
    for (let s = 1; s <= 3; s++) {
      const f = s / 4;
      seg(lerp(px - 76, px - 58, f), lerp(py + 52, py + 10, f), lerp(px - 62, px - 44, f), lerp(py + 52, py + 10, f), "rotring", "#5C4128", 0.55);
    }

    // Little conical straw farmer's hat (terendak) resting peacefully on the pondok platform!
    flat([[px - 16, py + 6], [px + 4, py - 12], [px + 24, py + 6]], "#E6C77A", 255);
    seg(px - 16, py + 6, px + 4, py - 12, "rotring", "#7A5D2E", 0.5);
    seg(px + 4, py - 12, px + 24, py + 6, "rotring", "#7A5D2E", 0.5);

    // Pitched attap / weathered zinc roof catching golden evening rim light
    flat([[px - 90, py - 38], [px - 8, py - 95], [px + 88, py - 38], [px + 78, py - 28], [px - 82, py - 28]], "#8C583A", 252);
    glaze([[px - 88, py - 38], [px - 8, py - 95], [px + 86, py - 38]], "#D49048", 125, 0.14, 0.55);
    seg(px - 90, py - 38, px - 8, py - 95, "rotring", "#F7DA8C", 0.85); // golden sunset rim on left gable!
    seg(px - 8, py - 95, px + 88, py - 38, "rotring", "#452D1E", 0.9);
    seg(px - 86, py - 34, px + 84, py - 34, "rotring", "#452D1E", 0.78);
    for (let k = -3; k <= 3; k++) seg(px - 8 + k * 4, py - 92, px + k * 24, py - 36, "2H", "#633D26", 0.38);

    // === 2. CRISP Museum-Quality Retro Mint-Green Malaysian Bicycle Parked Along the Bund ===
    const bx = 568, by = 926;
    const wr = 37;
    const rearX = bx - 58, frontX = bx + 60, wheelY = by;

    glaze(
      [[rearX - 38, wheelY + 30], [frontX + 40, wheelY + 28], [frontX + 98, wheelY + 48], [rearX + 12, wheelY + 50]],
      "#615432",
      118,
      0.24,
      0.55
    );

    // Crisp solid rotring wheels, silver rims & delicate tension spokes (zero grainy scatter!)
    for (const wx of [rearX, frontX]) {
      resetBrush();
      brush.set("rotring", "#2E2B26", 1.7);
      brush.circle(wx, wheelY, wr, 0.05);
      brush.set("rotring", "#EAE6D8", 0.65);
      brush.circle(wx, wheelY, wr - 3.6, 0.05);
      brush.set("rotring", "#6E6A61", 0.25);
      for (let a = 0; a < 180; a += 20) {
        brush.line(wx - (wr - 4.5) * cos(a), wheelY - (wr - 4.5) * sin(a), wx + (wr - 4.5) * cos(a), wheelY + (wr - 4.5) * sin(a));
      }
      brush.wash("#3A3732", 255);
      brush.circle(wx, wheelY, 4.5, 0.08);
      brush.noWash();
      brush.noStroke();
    }

    // Vintage step-through mint-green steel frame + matching mudguards & chain guard
    const MINT = "#4DA68E";
    const MINT_DARK = "#265E4F";
    const crankX = bx - 6, crankY = by + 3;
    const seatX = bx - 24, seatY = by - 52;
    const headX = bx + 40, headY = by - 56;

    brush.set("rotring", MINT_DARK, 2.0);
    brush.arc(rearX, wheelY, wr + 5.5, 20, 165);
    brush.arc(frontX, wheelY, wr + 5.5, 25, 160);
    brush.set("rotring", MINT, 1.35);
    brush.arc(rearX, wheelY, wr + 5.5, 20, 165);
    brush.arc(frontX, wheelY, wr + 5.5, 25, 160);

    for (const [col, w] of [[MINT_DARK, 1.95], [MINT, 1.25]]) {
      seg(rearX, wheelY, crankX, crankY, "rotring", col, w);
      seg(rearX, wheelY, seatX, seatY, "rotring", col, w);
      seg(crankX, crankY, seatX - 4, seatY - 12, "rotring", col, w);
      brush.set("rotring", col, w);
      brush.spline([[crankX, crankY], [bx + 18, by - 12], [headX, headY + 12]], 0.45);
      brush.spline([[seatX + 2, seatY + 10], [bx + 14, by - 28], [headX, headY + 2]], 0.45);
      seg(frontX, wheelY, headX, headY - 20, "rotring", col, w);
      // Rear carrier rack
      seg(rearX - 26, wheelY - wr - 11, seatX, seatY + 4, "rotring", col, w * 0.72);
      seg(rearX, wheelY, rearX - 22, wheelY - wr - 11, "rotring", col, w * 0.65);
    }
    // Mint chain guard pill & crank hub
    flat([[rearX + 4, wheelY - 4], [crankX + 6, crankY - 7], [crankX + 6, crankY + 8], [rearX + 4, wheelY + 5]], MINT, 245);
    seg(rearX + 4, wheelY - 4, crankX + 6, crankY - 7, "rotring", MINT_DARK, 0.55);

    // Swept silver handlebars, stitched brown leather saddle & woven rattan front basket!
    brush.set("rotring", "#4D4A44", 1.2);
    brush.spline([[headX - 2, headY - 20], [headX - 18, headY - 28], [headX - 27, headY - 19]], 0.5);
    flat([[seatX - 20, seatY - 17], [seatX + 11, seatY - 15], [seatX + 7, seatY - 6], [seatX - 18, seatY - 8]], "#6B4022", 255);
    // Warm woven front basket holding golden paddy flowers!
    const bkX = headX + 11, bkY = headY - 16;
    flat([[bkX, bkY], [bkX + 28, bkY + 2], [bkX + 24, bkY + 26], [bkX + 2, bkY + 26]], "#D9B679", 240);
    seg(bkX, bkY, bkX + 28, bkY + 2, "rotring", "#5E4528", 0.75);
    seg(bkX + 28, bkY + 2, bkX + 24, bkY + 26, "rotring", "#5E4528", 0.7);
    seg(bkX + 24, bkY + 26, bkX + 2, bkY + 26, "rotring", "#5E4528", 0.7);
    seg(bkX + 2, bkY + 26, bkX, bkY, "rotring", "#5E4528", 0.7);
    seg(bkX + 1, bkY + 13, bkX + 26, bkY + 14, "rotring", "#7A5D38", 0.45);
    seg(bkX + 14, bkY + 1, bkX + 13, bkY + 26, "rotring", "#7A5D38", 0.45);
    // Tiny bright wildflowers poking out of the basket
    resetBrush();
    brush.wash("#E8635A", 245);
    brush.circle(bkX + 10, bkY - 3, 4.5, 0.2);
    brush.wash("#F7E48C", 245);
    brush.circle(bkX + 18, bkY - 4, 4.0, 0.2);
    brush.noWash();
    // Kickstand
    seg(rearX + 10, wheelY + 6, rearX + 2, wheelY + 41, "rotring", "#3C3934", 0.9);
  }

  function drawForegroundGoldenStalks() {
    // Intimate foreground nodding golden rice stalks & heavy grain heads framing bottom corners!
    resetBrush();
    const zones = [
      [15, 290, 56],
      [645, 1185, 84],
    ];
    for (const [x0, x1, count] of zones) {
      for (let i = 0; i < count; i++) {
        const bx = random(x0, x1);
        const by = random(1145, 1215);
        const h = random(72, 165);
        const lean = random(16, 48);
        const col = i % 3 === 0 ? "#D69E24" : i % 3 === 1 ? "#6B9C3E" : "#F0C848";
        brush.set("2H", col, random(0.42, 0.78));
        brush.spline([[bx, by], [bx + lean * 0.45, by - h * 0.62], [bx + lean, by - h]], 0.55);
        // Heavy nodding golden rice panicle tip catching sunset rim-light!
        brush.set("rotring", i % 2 === 0 ? "#FBE38A" : "#E5AE2B", random(0.55, 0.9));
        brush.spline([[bx + lean, by - h], [bx + lean + 14, by - h + 6], [bx + lean + 22, by - h + 20]], 0.6);
      }
    }
    brush.noStroke();
  }

  function drawWhiteEgrets() {
    // Crisp graceful V-flock of snowy white Malaysian paddy egrets soaring cleanly across apricot clouds
    const egrets = [
      [338, 242, 1.25], [408, 206, 1.38], [486, 226, 1.12],
      [554, 184, 1.24], [628, 212, 1.05], [696, 176, 0.95],
      [764, 202, 0.86], [274, 276, 1.0], [828, 232, 0.78],
    ];
    for (const [ex, ey, sc] of egrets) {
      resetBrush();
      // Solid opaque ivory bird wing silhouettes (zero speckled dots!)
      brush.wash("#FFFDF6", 255);
      brush.beginShape(0.25);
      brush.vertex(ex - 22 * sc, ey + 5 * sc);
      brush.vertex(ex - 10 * sc, ey - 10 * sc);
      brush.vertex(ex, ey - 1 * sc);
      brush.vertex(ex + 11 * sc, ey - 11 * sc);
      brush.vertex(ex + 24 * sc, ey + 4 * sc);
      brush.vertex(ex + 10 * sc, ey - 4 * sc);
      brush.vertex(ex, ey + 4 * sc);
      brush.vertex(ex - 9 * sc, ey - 3 * sc);
      brush.endShape(CLOSE);
      brush.noWash();

      // Delicate warm violet-slate lower wing edge so white birds pop cleanly against cream sky
      brush.set("rotring", "#685E74", 0.44 * sc);
      brush.spline([[ex - 21 * sc, ey + 5 * sc], [ex - 9 * sc, ey - 3 * sc], [ex, ey + 4 * sc]], 0.55);
      brush.spline([[ex, ey + 4 * sc], [ex + 10 * sc, ey - 4 * sc], [ex + 23 * sc, ey + 4 * sc]], 0.55);
    }
    brush.noStroke();
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(7626);
    noiseSeed(7626);
    background(PAPER);
    resetBrush();

    drawSunsetSkyAndGunungJerai();
    drawBandedPaddyOcean();
    drawBundPathAndIrrigationCanal();
    drawPondokSawahAndBicycle();
    drawForegroundGoldenStalks();
    drawWhiteEgrets();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
