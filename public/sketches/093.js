(function () {
  // Scene 093: Grandma's Wooden Kampung House on Stilts
  // Style: Warm-Ochre Timber Carpentry Gongbi Scroll (ref 031.js)
  const SILK = "#dac197";
  const INK = "#3c3025";
  const LIGHT_INK = "#765c41";
  const WOOD_DARK = "#593620";
  const WOOD_MID = "#7d4e30";
  const WOOD_WARM = "#a46a42";
  const WOOD_LIGHT = "#c6905a";
  const ROOF_DARK = "#663c28";
  const ROOF_MID = "#8b5336";
  const ROOF_HIGH = "#bc7d4e";
  const JADE = "#387750";
  const MALACHITE = "#55975d";
  const PALE_JADE = "#8ead72";
  const BOUGAIN = "#d9447a";
  const BOUGAIN_D = "#a32854";
  const AMBER = "#e8a646";
  const GOLD_GLOW = "#f9da84";
  const CREAM = "#f5e2b8";

  const L = 42, R = 1158, T = 56, B = 1144;

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);
  }

  function lw(c = INK, w = 0.24) {
    brush.noFill();
    brush.noWash();
    brush.noHatch();
    brush.set("rotring", c, w);
  }

  function path(pts, c = INK, w = 0.24, round = 0) {
    if (pts.length < 2) return;
    lw(c, w);
    if (round > 0 && pts.length > 2) {
      brush.spline(pts, round);
    } else {
      for (let i = 1; i < pts.length; i++) brush.line(pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1]);
    }
  }

  function shape(pts, col, edge = INK, w = 0.24, a = 255, round = 0) {
    brush.noFill();
    brush.noStroke();
    brush.noHatch();
    brush.wash(col, a);
    brush.beginShape(round);
    for (let i = 0; i < pts.length; i++) brush.vertex(pts[i][0], pts[i][1]);
    brush.endShape(CLOSE);
    brush.noWash();
    if (edge) {
      if (round > 0) {
        lw(edge, w);
        brush.beginShape(round);
        for (let i = 0; i < pts.length; i++) brush.vertex(pts[i][0], pts[i][1]);
        brush.endShape(CLOSE);
      } else {
        path([...pts, pts[0]], edge, w);
      }
    }
  }

  function box(x, y, w, h, col, edge = null, a = 255) {
    shape([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], col, edge, 0.22, a);
  }

  function dot(x, y, r, col, edge = null) {
    brush.noStroke();
    brush.noFill();
    brush.wash(col, 255);
    brush.circle(x, y, r, 0);
    brush.noWash();
    if (edge) {
      lw(edge, 0.19);
      brush.circle(x, y, r, 0);
    }
  }

  function mix(c, d, k) {
    return lerpColor(color(c), color(d), constrain(k, 0, 1));
  }

  // Graceful botanical Gongbi coconut palm with arching feathered leaflets (no stiff paddles!)
  function drawCoconutPalm(bx, by, tx, ty, sc = 1) {
    const mx = lerp(bx, tx, 0.5) + (tx > bx ? -34 : 34) * sc;
    const my = lerp(by, ty, 0.48);
    const Lpts = [], Rpts = [];
    for (let i = 0; i <= 16; i++) {
      const t = i / 16, s = 1 - t;
      const cx = s * s * bx + 2 * s * t * mx + t * t * tx;
      const cy = s * s * by + 2 * s * t * my + t * t * ty;
      const hw = lerp(11.5, 4.5, t) * sc;
      Lpts.push([cx - hw, cy]);
      Rpts.push([cx + hw, cy]);
    }
    shape(Lpts.concat(Rpts.slice().reverse()), "#9a7652", INK, 0.22);
    for (let i = 1; i < 16; i++) path([Lpts[i], Rpts[i]], LIGHT_INK, 0.15);

    // Coconut cluster under crown
    for (const [dx, dy] of [[-7, 9], [4, 11], [10, 5], [-2, 16]]) dot(tx + dx * sc, ty + dy * sc, 5.5 * sc, "#6a7c3d", INK);

    // Graceful arching feathered fronds (curving spines + delicate drooping botanical leaflets!)
    const fronds = [
      [-172, 132, 42], [-146, 148, 34], [-115, 134, 18], [-76, 126, 12],
      [-34, 145, 30], [4, 140, 44], [34, 116, 48], [156, 114, 46]
    ];
    for (let f = 0; f < fronds.length; f++) {
      const [a, baseLen, droop] = fronds[f];
      const len = baseLen * sc;
      const ex = tx + cos(a) * len, ey = ty + sin(a) * len + droop * sc;
      const qx = lerp(tx, ex, 0.48), qy = lerp(ty, ey, 0.36) - 24 * sc;

      // Delicate individual hanging feathered leaflets
      for (let i = 1; i <= 13; i++) {
        const t = i / 14, s = 1 - t;
        const px = s * s * tx + 2 * s * t * qx + t * t * ex;
        const py = s * s * ty + 2 * s * t * qy + t * t * ey;
        const lf = (12 + 28 * sin(t * 175)) * sc;
        const swayX = cos(a) * lf * 0.28 + (a > -90 && a < 90 ? 6 : -6) * sc;
        const leafCol = i % 2 === 0 ? JADE : MALACHITE;
        shape([
          [px, py],
          [px + swayX * 0.5 - 2.2 * sc, py + lf * 0.45],
          [px + swayX, py + lf],
          [px + swayX * 0.5 + 2.4 * sc, py + lf * 0.45]
        ], leafCol, INK, 0.14, 232);
      }
      // Graceful curved frond spine rib
      path([[tx, ty], [qx, qy], [ex, ey]], "#294f35", 0.26, 0.5);
    }
  }

  // Classic tropical Malaysian banana plant clump (pokok pisang) beside Nenek's house!
  function drawBananaPlant(x, y, sc = 1) {
    push();
    translate(x, y);
    scale(sc);
    shape([[-12, 0], [-10, -76], [10, -76], [12, 0]], "#6f8c4e", INK, 0.2);
    const leaves = [[-145, 96], [-115, 108], [-65, 104], [-32, 92], [18, 86]];
    for (const [a, len] of leaves) {
      const ex = cos(a) * len, ey = -72 + sin(a) * len + 18;
      const mx = ex * 0.5, my = -72 + (ey + 72) * 0.42 - 14;
      const nx = -sin(a) * 16, ny = cos(a) * 16;
      shape([
        [0, -72], [mx + nx, my + ny], [ex, ey], [mx - nx, my - ny]
      ], a < -90 ? MALACHITE : JADE, INK, 0.2, 238, 0.35);
      path([[0, -72], [mx, my], [ex, ey]], PALE_JADE, 0.22, 0.45);
    }
    pop();
  }

  // Lush fruiting rambutan tree in Gongbi lobed foliage style
  function drawRambutanTree(x, y, sc = 1) {
    push();
    translate(x, y);
    scale(sc);
    shape([
      [-14, 0], [-10, -68], [-38, -118], [-24, -124], [0, -82],
      [26, -128], [38, -120], [12, -66], [16, 0]
    ], "#7a583b", INK, 0.24);

    const lobes = [
      [-64, -138, 46, JADE], [62, -132, 44, JADE],
      [-32, -182, 52, MALACHITE], [34, -176, 48, MALACHITE],
      [0, -142, 58, JADE], [-78, -104, 34, PALE_JADE], [74, -102, 34, PALE_JADE]
    ];
    for (const [lx, ly, r, col] of lobes) {
      const pts = [];
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * 360, d = r * random(0.86, 1.12);
        pts.push([lx + cos(a) * d, ly + sin(a) * d * 0.72]);
      }
      shape(pts, col, INK, 0.2, 245, 0.38);
      for (let j = 0; j < 7; j++) {
        const rx = lx + random(-r * 0.65, r * 0.65), ry = ly + random(-r * 0.42, r * 0.42);
        path([[rx - 4, ry + 2], [rx, ry - 2], [rx + 5, ry + 1]], "#2a563a", 0.15, 0.3);
      }
    }
    const fruits = [
      [-55, -124], [-46, -118], [-12, -158], [4, -162], [38, -142],
      [48, -135], [-26, -116], [18, -118], [62, -116], [-68, -102]
    ];
    for (const [fx, fy] of fruits) {
      dot(fx, fy, 4.8, "#c8322a", INK);
      dot(fx - 1, fy - 1, 1.6, "#f4b952");
    }
    pop();
  }

  // Organic cascading bougainvillea terracotta pot (delicate clusters, never mechanical balls!)
  function drawBougainvilleaPot(x, y, sc = 1) {
    push();
    translate(x, y);
    scale(sc);
    shape([[-16, -22], [16, -22], [12, 0], [-12, 0]], "#b85c3c", INK, 0.22);
    shape([[-19, -27], [19, -27], [18, -21], [-18, -21]], "#cf724e", INK, 0.22);
    // Arching woody stems & lush foliage sprays
    for (const [lx, ly, r] of [[-20, -38, 13], [18, -36, 12], [-4, -52, 16], [12, -48, 13]]) {
      dot(lx, ly, r, JADE, INK);
    }
    // Delicate irregular papery magenta bract clusters cascading gracefully!
    for (let i = 0; i < 16; i++) {
      const a = random(-195, 15);
      const distR = random(10, 34);
      const bx = cos(a) * distR, by = -32 + sin(a) * distR * 0.85;
      const br = random(4.2, 7.6);
      shape([
        [bx - br, by], [bx, by - br * 0.8], [bx + br, by + 1], [bx - 1, by + br * 0.85]
      ], random() < 0.38 ? BOUGAIN_D : BOUGAIN, INK, 0.14, 242, 0.3);
      if (i % 3 === 0) dot(bx, by, 1.8, CREAM);
    }
    pop();
  }

  // Retro parked kampung bicycle
  function drawBicycle(x, y, sc = 1) {
    push();
    translate(x, y);
    scale(sc);
    const wr = 20;
    for (const wx of [-26, 26]) {
      lw(INK, 0.32);
      brush.circle(wx, -wr, wr);
      lw(LIGHT_INK, 0.14);
      for (let a = 0; a < 180; a += 30) brush.line(wx - cos(a) * wr, -wr - sin(a) * wr, wx + cos(a) * wr, -wr + sin(a) * wr);
      dot(wx, -wr, 3, INK);
    }
    path([[-26, -20], [-2, -22], [16, -44], [-14, -46], [-26, -20]], "#2b3036", 0.34);
    path([[-2, -22], [-14, -54]], "#2b3036", 0.32);
    path([[26, -20], [16, -54], [24, -58]], "#2b3036", 0.32);
    shape([[-22, -55], [-6, -55], [-10, -50], [-20, -50]], WOOD_DARK, INK, 0.2);
    shape([[19, -52], [35, -52], [32, -37], [21, -37]], WOOD_LIGHT, INK, 0.2);
    pop();
  }

  // Pecking kampung hens out in the sunlit yard
  function drawHen(x, y, dir = 1, col = "#c98548") {
    push();
    translate(x, y);
    scale(dir * 1.15, 1.15);
    path([[-3, -1], [-5, -9]], INK, 0.22);
    path([[4, -1], [2, -9]], INK, 0.22);
    shape([[-14, -15], [-6, -22], [8, -21], [15, -14], [11, -8], [-8, -8]], col, INK, 0.22, 255, 0.4);
    shape([[10, -21], [18, -24], [20, -18], [13, -15]], col, INK, 0.2);
    dot(15, -24, 2.8, "#c8322a");
    path([[20, -20], [26, -17]], AMBER, 0.24);
    shape([[-14, -15], [-23, -24], [-19, -12]], mix(col, INK, 0.4), INK, 0.18);
    pop();
  }

  // Heartwarming miniature Gongbi silhouette of Nenek welcoming you at the top of the front doorway!
  function drawNenekAtDoor(x, y) {
    push();
    translate(x, y);
    // Traditional kebaya/baju kurung & batik sarong
    shape([[-13, -44], [13, -44], [15, 0], [-15, 0]], "#315f8a", INK, 0.2); // indigo batik kain
    path([[-12, -26], [12, -26]], GOLD_GLOW, 0.16);
    path([[-13, -12], [13, -12]], GOLD_GLOW, 0.16);
    shape([[-14, -84], [14, -84], [17, -42], [-17, -42]], "#d96a6a", INK, 0.22); // rose baju kurung!
    // Gentle welcoming waving arm
    shape([[12, -78], [28, -88], [32, -82], [14, -68]], "#d96a6a", INK, 0.2);
    dot(30, -86, 3.8, "#d9a273", INK);
    // Head & soft silver-white bun/selendang scarf
    dot(0, -96, 10, "#d9a273", INK);
    shape([[-11, -98], [-8, -108], [6, -109], [11, -100], [9, -91], [-10, -91]], "#efe6d4", INK, 0.2, 240, 0.35);
    pop();
  }

  function drawPapanCantik(x1, y1, x2, y2, count = 24) {
    for (let i = 0; i < count; i++) {
      const t0 = i / count, t1 = (i + 1) / count, tm = (t0 + t1) * 0.5;
      const ax = lerp(x1, x2, t0), ay = lerp(y1, y2, t0);
      const bx = lerp(x1, x2, t1), by = lerp(y1, y2, t1);
      const mx = lerp(x1, x2, tm), my = lerp(y1, y2, tm) + 12;
      shape([[ax, ay], [bx, by], [mx, my]], CREAM, INK, 0.18);
      dot(mx, my - 5, 1.8, WOOD_DARK);
    }
  }

  function drawKampungWindow(x, y, w, h, skewY = 0) {
    const pt = (u, v) => [x + u * w, y + u * skewY + v * h];
    shape([pt(0, 0), pt(1, 0), pt(1, 1), pt(0, 1)], AMBER, INK, 0.26);
    shape([pt(0.08, 0.08), pt(0.92, 0.08), pt(0.92, 0.85), pt(0.08, 0.85)], GOLD_GLOW, null, 0, 220);
    dot(lerp(pt(0, 0)[0], pt(1, 0)[0], 0.5), y + skewY * 0.5 + h * 0.24, 8, "#fff5cc");

    // Breezy cream lace curtain
    shape([pt(0.02, 0.02), pt(0.54, 0.02), pt(0.42, 0.36), pt(0.28, 0.62), pt(0.38, 0.92), pt(0.02, 0.94)], "#faf2dc", "#b59b74", 0.16, 228, 0.35);

    // Lower wooden railing balustrade (kekisi)
    shape([pt(0, 0.72), pt(1, 0.72), pt(1, 0.78), pt(0, 0.78)], WOOD_DARK, INK, 0.2);
    for (let k = 1; k < 5; k++) path([pt(k / 5, 0.78), pt(k / 5, 1)], WOOD_DARK, 0.26);

    const sw = w * 0.44;
    const drawShutter = (sx, sy, dir) => {
      shape([[sx, sy], [sx + dir * sw, sy - dir * 5], [sx + dir * sw, sy + h - dir * 5], [sx, sy + h]], "#4a6f52", INK, 0.22);
      for (let l = 1; l < 11; l++) {
        const f = l / 11;
        path([[sx + dir * 3, sy + h * f], [sx + dir * (sw - 3), sy - dir * 5 + h * f]], "#2b4530", 0.16);
      }
    };
    drawShutter(pt(0, 0)[0], pt(0, 0)[1], -1);
    drawShutter(pt(1, 0)[0], pt(1, 0)[1], 1);
  }

  function seal(x, y, w, h) {
    box(x, y, w, h, "#a74533", null, 228);
    const p = (a, b) => [x + a * w, y + b * h];
    const marks = [
      [[0.12, 0.87], [0.12, 0.12], [0.86, 0.12], [0.86, 0.88], [0.12, 0.88]],
      [[0.27, 0.26], [0.46, 0.26], [0.46, 0.50], [0.26, 0.50], [0.26, 0.74], [0.46, 0.74]],
      [[0.72, 0.24], [0.56, 0.24], [0.56, 0.46], [0.72, 0.46], [0.72, 0.74], [0.56, 0.74]]
    ];
    for (const m of marks) path(m.map(([a, b]) => p(a, b)), SILK, 0.28);
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(9309);
    noiseSeed(9309);
    background(SILK);

    // Aged golden-silk scroll ground & weave fibers
    box(0, 0, 1200, 1200, SILK);
    for (let y = 0; y < 1200; y += 8) {
      box(0, y, 1200, 8, mix("#c2a273", "#eedcb7", noise(y * 0.006)), null, 75);
    }
    for (let i = 0; i < 650; i++) {
      const x = random(12, 1180), y = random(10, 1190);
      path([[x, y], [x + random(4, 22), y + random(-0.4, 0.4)]], i % 3 === 0 ? "#c5a97d" : "#e6cfa4", 0.13);
    }

    brush.clip([L, T, R, B]);

    // Radiant golden-apricot late-afternoon sky gradient
    for (let y = T; y < 560; y += 8) {
      const t = (y - T) / (560 - T);
      const c = t < 0.5 ? mix("#e6c486", "#f6e4bc", t * 2) : mix("#f6e4bc", "#efb864", (t - 0.5) * 2);
      box(L, y, R - L, 9, c, null, 225);
    }

    // Soft silk-scroll golden clouds & radiant low sun behind palms
    brush.noStroke();
    brush.wash("#fae7ac", 140);
    brush.circle(256, 294, 128);
    brush.wash("#fff4d2", 195);
    brush.circle(256, 294, 58);
    brush.noWash();
    // Delicate Song-dynasty trailing cloud ribbons
    for (const [cx, cy, cw] of [[540, 178, 175], [820, 224, 145], [220, 152, 130]]) {
      shape([
        [cx - cw, cy], [cx - cw * 0.4, cy - 16], [cx + cw * 0.3, cy - 12],
        [cx + cw, cy + 4], [cx + cw * 0.4, cy + 14], [cx - cw * 0.5, cy + 12]
      ], "#faf0d4", "#d6be92", 0.15, 165, 0.5);
    }

    // Distant hazy blue-green kampung hills
    shape([
      [L, 480], [210, 415], [410, 448], [640, 398], [890, 435], [1080, 392], [R, 428], [R, 620], [L, 620]
    ], "#8ca382", "#687c64", 0.2, 200, 0.35);
    shape([
      [L, 535], [275, 488], [520, 520], [785, 476], [1010, 502], [R, 485], [R, 650], [L, 650]
    ], "#6b8f68", "#4d6d4d", 0.2, 225, 0.3);

    // Sunlit grassy village compound + sandy red-ochre kampung yard
    shape([[L, 565], [R, 565], [R, B], [L, B]], "#94a86e", null, 0, 235);
    shape([
      [L, 710], [260, 728], [560, 725], [880, 745], [R, 720], [R, B], [L, B]
    ], "#d6b884", null, 0, 235, 0.25);

    // Curving sandy red-earth lane leading from bottom-left directly to Nenek's welcoming steps
    shape([
      [L, 1085], [180, 1015], [375, 972], [545, 922], [670, 916],
      [795, 960], [645, 1030], [420, 1075], [210, 1144], [L, 1144]
    ], "#c99662", "#966d46", 0.22, 238, 0.35);
    for (let i = 0; i < 210; i++) {
      const gx = random(L + 10, R - 20), gy = random(750, B - 12);
      path([[gx, gy], [gx + random(5, 18), gy + random(-1.5, 1.5)]], random(["#b28554", "#dfc28e", "#879a61"]), 0.16);
    }

    // Swaying feathered coconut palms, banana plants & fruiting rambutan trees!
    drawCoconutPalm(238, 760, 146, 272, 1.06);
    drawCoconutPalm(312, 742, 368, 242, 0.92);
    drawCoconutPalm(965, 745, 1034, 274, 1.06);
    drawRambutanTree(998, 818, 1.08);
    drawRambutanTree(178, 832, 0.88);
    drawBananaPlant(274, 868, 0.96);
    drawBananaPlant(896, 865, 0.86);

    // ---- GRANDMA'S WOODEN KAMPUNG HOUSE ON STILTS ----
    shape([[285, 845], [848, 818], [928, 868], [338, 904]], "#856e4d", null, 0, 175);

    // Back stilts
    for (const sx of [342, 462, 582, 702, 822]) {
      box(sx, 675, 14, 176, WOOD_DARK, INK);
      shape([[sx - 4, 845], [sx + 18, 845], [sx + 21, 858], [sx - 7, 858]], "#948d7e", INK, 0.2);
    }
    shape([[292, 682], [872, 668], [872, 704], [292, 718]], WOOD_DARK, INK, 0.25);

    // Stacked firewood logs & retro bicycle under the stilts
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 5 - (row % 2); col++) {
        const lx = 368 + col * 17 + (row % 2) * 8, ly = 846 - row * 12;
        dot(lx, ly, 7.5, WOOD_LIGHT, INK);
        dot(lx, ly, 3.2, WOOD_MID);
      }
    }
    drawBicycle(765, 854, 1.08);

    // Front row of sturdy timber stilts
    for (const sx of [308, 428, 548, 668, 788, 868]) {
      const syBot = sx > 820 ? 856 : 876;
      box(sx, 692, 16, syBot - 692, WOOD_MID, INK);
      path([[sx + 4, 696], [sx + 4, syBot - 8]], WOOD_LIGHT, 0.18);
      shape([[sx - 5, syBot - 6], [sx + 21, syBot - 6], [sx + 24, syBot + 9], [sx - 8, syBot + 9]], "#a69e8c", INK, 0.22);
    }

    // Elevated timber house body
    shape([[295, 512], [398, 492], [398, 694], [295, 704]], WOOD_MID, INK, 0.26);
    for (let py = 516; py < 698; py += 14) path([[296, py], [398, py - 14]], WOOD_DARK, 0.17);
    drawKampungWindow(324, 558, 44, 96, -8);

    shape([[398, 492], [866, 486], [866, 688], [398, 696]], WOOD_WARM, INK, 0.28);
    for (let py = 504; py < 690; py += 13) {
      path([[400, py], [864, py - 5]], WOOD_DARK, 0.17);
      if (py % 26 === 0) path([[402, py + 3], [862, py - 2]], WOOD_LIGHT, 0.14);
    }

    // Carved wooden ventilation lattice frieze (kerawang)
    box(398, 492, 468, 28, WOOD_DARK, INK);
    for (let vx = 410; vx < 856; vx += 24) {
      shape([[vx, 506], [vx + 10, 496], [vx + 20, 506], [vx + 10, 516]], AMBER, INK, 0.16, 200);
    }

    drawKampungWindow(436, 538, 76, 128, -1);
    drawKampungWindow(736, 534, 78, 128, -1);

    // Welcoming open amber-lit doorway WITH NENEK WAVING WARMLY AT THE THRESHOLD!!
    shape([[582, 534], [670, 532], [670, 688], [582, 690]], AMBER, INK, 0.26);
    shape([[592, 544], [660, 542], [660, 686], [592, 688]], GOLD_GLOW, null, 0, 220);
    drawNenekAtDoor(622, 688);
    shape([[552, 536], [582, 534], [582, 690], [552, 696]], "#4e7054", INK, 0.22);
    shape([[670, 532], [700, 536], [700, 696], [670, 688]], "#4e7054", INK, 0.22);

    // Steep pitched roof & scalloped eaves (papan cantik)
    shape([[352, 498], [462, 304], [830, 298], [912, 490]], ROOF_MID, INK, 0.3);
    shape([[462, 304], [830, 298], [860, 382], [412, 388]], ROOF_HIGH, null, 0, 130);
    for (let i = 1; i < 28; i++) {
      const t = i / 28;
      path([[lerp(462, 830, t), lerp(304, 298, t)], [lerp(352, 912, t), lerp(498, 490, t)]], i % 2 === 0 ? ROOF_DARK : "#a96c45", 0.19);
    }
    for (let r = 1; r < 8; r++) {
      const f = r / 8;
      path([[lerp(462, 352, f), lerp(304, 498, f)], [lerp(830, 912, f), lerp(298, 490, f)]], ROOF_DARK, 0.16);
    }

    // Gable sunburst slats & carved ridge finials
    shape([[268, 514], [462, 304], [386, 502]], WOOD_DARK, INK, 0.28);
    shape([[292, 502], [446, 332], [382, 494]], WOOD_WARM, INK, 0.2);
    for (let k = 1; k < 9; k++) path([[446, 332], [lerp(292, 382, k / 9), lerp(502, 494, k / 9)]], WOOD_LIGHT, 0.17);
    shape([[456, 295], [836, 289], [836, 305], [456, 311]], CREAM, INK, 0.26);
    shape([[456, 295], [460, 260], [468, 295]], CREAM, INK, 0.24);
    shape([[826, 290], [832, 256], [839, 290]], CREAM, INK, 0.24);
    drawPapanCantik(354, 498, 910, 490, 24);

    // Front covered porch & welcoming Peranakan-tiled staircase
    shape([[545, 566], [626, 514], [708, 564]], ROOF_DARK, INK, 0.26);
    shape([[562, 564], [626, 524], [690, 562]], WOOD_WARM, INK, 0.2);
    drawPapanCantik(548, 566, 706, 564, 9);
    box(556, 566, 12, 148, WOOD_LIGHT, INK);
    box(686, 564, 12, 148, WOOD_LIGHT, INK);

    for (let s = 0; s < 7; s++) {
      const f = s / 7;
      const sx1 = lerp(572, 548, f), sx2 = lerp(682, 708, f), sy = lerp(696, 896, f);
      shape([[sx1, sy], [sx2, sy], [sx2 + 4, sy + 13], [sx1 - 4, sy + 13]], s % 2 === 0 ? "#e8d8b5" : "#8fb3a2", INK, 0.21);
      shape([[sx1 - 4, sy + 13], [sx2 + 4, sy + 13], [sx2 + 4, sy + 28], [sx1 - 4, sy + 28]], "#c6a477", INK, 0.21);
    }
    shape([[558, 690], [574, 690], [546, 902], [526, 902]], "#e7d8b8", INK, 0.26);
    shape([[680, 688], [696, 688], [726, 902], [704, 902]], "#e7d8b8", INK, 0.26);
    shape([[574, 696], [680, 696], [694, 795], [562, 795]], GOLD_GLOW, null, 0, 72);

    // Organic terracotta bougainvillea pots flanking the stairs
    drawBougainvilleaPot(512, 916, 1.22);
    drawBougainvilleaPot(744, 916, 1.22);
    drawBougainvilleaPot(462, 932, 0.92);
    drawBougainvilleaPot(796, 934, 0.96);

    // Two clearly visible pecking kampung hens out in the warm sunlit village yard!
    drawHen(362, 944, 1, "#c87b3e");
    drawHen(416, 962, -1, "#eee0c2");

    // Wooden pangkin yard bench under the rambutan tree
    shape([[848, 934], [998, 922], [1024, 954], [872, 968]], WOOD_LIGHT, INK, 0.24);
    shape([[872, 968], [1024, 954], [1024, 972], [872, 986]], WOOD_MID, INK, 0.22);
    for (const [bx, by] of [[884, 984], [1006, 970], [860, 966], [984, 952]]) box(bx, by, 10, 44, WOOD_DARK, INK);

    // Lush foreground kampung fern sprays framing lower corners
    for (const [fx, fy] of [[96, 1095], [164, 1118], [945, 1112], [1048, 1096], [1115, 1068], [308, 920]]) {
      for (let i = 0; i < 8; i++) {
        const a = -155 + i * 22 + random(-6, 6), l = random(42, 86);
        const mx = fx + cos(a) * l * 0.55, my = fy + sin(a) * l * 0.65;
        const ex = fx + cos(a) * l, ey = fy + sin(a) * l * 0.55 + 14;
        path([[fx, fy], [mx, my], [ex, ey]], i % 2 === 0 ? JADE : MALACHITE, 0.34, 0.5);
        path([[fx, fy], [mx, my], [ex, ey]], INK, 0.14, 0.5);
      }
    }

    brush.noClip();

    // Double Gongbi scroll border & vermilion hanko seals
    path([[L, T], [R, T], [R, B], [L, B], [L, T]], "#6e5134", 0.34);
    path([[L - 6, T - 6], [R + 6, T - 6], [R + 6, B + 6], [L - 6, B + 6], [L - 6, T - 6]], "#9c7b52", 0.22);
    seal(1058, 1044, 34, 38);
    seal(1100, 1052, 24, 28);

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
