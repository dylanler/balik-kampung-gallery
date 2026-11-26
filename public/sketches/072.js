(function () {
  // Scene 072 — Crossing the Sea on the Old Penang Ferry
  // Style: Rimpa Gold-Leaf Screen & Tarashikomi (byobu two-panel folding screen)

  const SUMAC = "#4F1F18";
  const SUMAC_SOFT = "#6B3022";
  const FERRY_YELLOW = "#F2B830";
  const FERRY_GREEN = "#256642";
  const ULTRAMARINE = "#1A4B84";
  const CORAL = "#E66335";
  const CREAM = "#F7E4BD";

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

  function closedShape(points, fillCol, opacity, strokeCol, weight = 1, bleed = 0.08, tex = 0.3, curv = 0.12) {
    resetBrush();
    if (fillCol) {
      brush.fill(fillCol, opacity);
      brush.fillBleed(bleed, "out");
      brush.fillTexture(tex, 0.35);
    }
    if (strokeCol) brush.set("rotring", strokeCol, weight);
    else brush.noStroke();
    brush.beginShape(curv);
    for (const p of points) brush.vertex(p[0], p[1]);
    brush.endShape(CLOSE);
    resetBrush();
  }

  function flatShape(points, col, alpha = 255, strokeCol = null, weight = 0.9, curv = 0) {
    resetBrush();
    brush.wash(col, alpha);
    brush.beginShape(curv);
    for (const p of points) brush.vertex(p[0], p[1]);
    brush.endShape(CLOSE);
    brush.noWash();
    if (strokeCol) {
      brush.set("rotring", strokeCol, weight);
      brush.beginShape(curv);
      for (const p of points) brush.vertex(p[0], p[1]);
      brush.endShape(CLOSE);
      brush.noStroke();
    }
  }

  function drawGoldLeafScreen() {
    resetBrush();
    brush.wash("#C28D22", 255);
    brush.rect(22, 22, 1156, 1156);
    brush.noWash();

    // Burnished vertical gold-leaf passes
    const leafColors = ["#D19C2E", "#C68E22", "#DDA93A", "#BA841E", "#D6A134"];
    for (let x = 44, i = 0; x < 1170; x += 44, i++) {
      brush.set("marker", leafColors[i % leafColors.length], 2.5);
      brush.line(x, 26, x, 1174);
    }

    // Subtle square gold-foil tonal shimmer across 144x144 grid
    for (let gy = 0; gy < 8; gy++) {
      for (let gx = 0; gx < 8; gx++) {
        if ((gx + gy * 3) % 3 === 0) {
          resetBrush();
          brush.wash((gx + gy) % 2 === 0 ? "#E6C162" : "#AA761A", 36);
          brush.rect(24 + gx * 144, 24 + gy * 144, 144, 144);
          brush.noWash();
        }
      }
    }

    // Luminous Rimpa golden-coral sunset cloud banks (suyari-gasumi mist bands)
    const clouds = [
      [[24, 112], [260, 108], [340, 134], [285, 162], [24, 166]],
      [[540, 152], [860, 148], [940, 174], [880, 198], [585, 200], [505, 178]],
      [[24, 345], [460, 326], [890, 355], [1174, 336], [1174, 520], [24, 520]],
    ];
    for (let i = 0; i < clouds.length; i++) {
      resetBrush();
      brush.fill(i < 2 ? "#F2CE68" : "#E87D38", i < 2 ? 120 : 84);
      brush.fillBleed(0.35, "out");
      brush.fillTexture(0.28, 0.14);
      brush.beginShape(0.35);
      for (const p of clouds[i]) brush.vertex(p[0], p[1]);
      brush.endShape(CLOSE);
      brush.noFill();
    }

    // Faint gold-foil leaf seam grid
    brush.set("rotring", "#9B6A1F", 0.28);
    for (let x = 24; x <= 1176; x += 144) brush.line(x, 24, x, 1176);
    for (let y = 24; y <= 1176; y += 144) brush.line(24, y, 1176, y);

    brush.set("rotring", "#ECD078", 0.2);
    for (let y = 96; y < 1170; y += 144) {
      for (let x = 24; x < 1170; x += 288) brush.line(x, y, x + 144, y);
    }

    // Glowing golden-hour sun sinking behind Penang Hill
    resetBrush();
    brush.wash("#F5D67B", 125);
    brush.circle(365, 292, 82, 0.08);
    brush.wash("#FAE6A2", 205);
    brush.circle(365, 292, 54, 0.08);
    brush.wash("#FFF7D6", 240);
    brush.circle(365, 292, 34, 0.08);
    brush.noWash();
  }

  function drawGeorgeTownAndPenangBridge() {
    // 1. Penang Hill (Bukit Bendera) in wet tarashikomi malachite
    const hillPts = [
      [24, 500], [88, 428], [176, 390], [262, 404],
      [348, 434], [438, 468], [516, 500],
    ];
    flatShape(hillPts, "#2F6644", 215);
    closedShape(hillPts, "#21593D", 160, SUMAC_SOFT, 0.85, 0.22, 0.65, 0.25);

    const blooms = [
      [142, 452, 32, "#19402E", 95],
      [228, 444, 28, "#4E7436", 92],
      [325, 470, 26, "#234C56", 88],
    ];
    resetBrush();
    for (const [bx, by, br, col, op] of blooms) {
      brush.fill(col, op);
      brush.fillBleed(0.5, "out");
      brush.fillTexture(0.75, 0.6);
      brush.circle(bx, by, br, 0.45);
    }
    brush.noFill();

    // 2. Heritage George Town shophouse waterfront + Queen Victoria Clocktower + iconic KOMTAR
    const waterfront = [
      [24, 504], [24, 474], [48, 466], [72, 474], [72, 462], [104, 462], [104, 476],
      [122, 476], [126, 448], [136, 430], [146, 448], [150, 476], // Clocktower dome!
      [182, 476], [182, 456], [218, 456], [218, 474],
      [294, 474], [294, 458], [320, 452], [346, 458], [346, 476],
      [388, 476], [388, 464], [418, 464], [418, 482], [472, 484], [496, 504],
    ];
    flatShape(waterfront, "#47221B", 248, SUMAC, 0.9);
    // Tiny warm golden heritage shophouse window glints
    resetBrush();
    brush.wash("#F2C45A", 220);
    for (const wx of [44, 84, 134, 198, 314, 332, 402]) {
      brush.rect(wx, 482, 5, 6);
    }
    brush.noWash();

    // KOMTAR iconic 65-story cylindrical tower
    flatShape(
      [
        [244, 500], [244, 326], [250, 322], [250, 310], [268, 310],
        [268, 322], [274, 326], [274, 500],
      ],
      "#3B1F19",
      252,
      SUMAC,
      1.05
    );
    brush.set("rotring", SUMAC, 1.0);
    brush.line(259, 310, 259, 280);
    brush.set("rotring", "#F0C55E", 0.72);
    brush.line(267, 328, 267, 494);
    for (let y = 345; y < 488; y += 22) {
      brush.set("rotring", "#C9963A", 0.45);
      brush.line(247, y, 271, y);
    }

    // 3. Graceful Penang Bridge stretching across the golden horizon
    const deckY = 498;
    brush.set("rotring", SUMAC, 1.4);
    brush.line(472, deckY, 935, deckY);
    brush.set("rotring", "#8E4B2B", 0.75);
    brush.line(472, deckY + 4, 935, deckY + 4);
    for (let px = 496; px <= 912; px += 34) {
      brush.set("rotring", SUMAC_SOFT, 0.75);
      brush.line(px, deckY, px, deckY + 14);
    }
    for (const tx of [635, 765]) {
      flatShape([[tx - 5, deckY + 12], [tx - 3, 412], [tx + 3, 412], [tx + 5, deckY + 12]], SUMAC, 250, SUMAC, 0.7);
      brush.set("rotring", SUMAC, 1.1);
      brush.line(tx, 412, tx, 398);
      brush.line(tx - 6, 444, tx + 6, 444);
      brush.set("rotring", SUMAC_SOFT, 0.42);
      for (let k = 1; k <= 6; k++) {
        const ty = lerp(420, 456, k / 6);
        const span = k * 14;
        brush.line(tx, ty, tx - span, deckY);
        brush.line(tx, ty, tx + span, deckY);
      }
    }

    // 4. Wheeling sea gulls in graceful ink + subtle white wing glints
    const gulls = [
      [182, 212, 1.15], [295, 178, 0.9], [462, 238, 1.25],
      [538, 194, 0.85], [702, 268, 1.05], [842, 218, 1.2], [978, 286, 0.95],
    ];
    for (const [gx, gy, sc] of gulls) {
      brush.set("rotring", CREAM, 1.6 * sc);
      brush.spline([[gx - 22 * sc, gy + 3 * sc], [gx - 10 * sc, gy - 9 * sc], [gx, gy + 1 * sc]], 0.65);
      brush.spline([[gx, gy + 1 * sc], [gx + 11 * sc, gy - 10 * sc], [gx + 24 * sc, gy + 2 * sc]], 0.65);
      brush.set("rotring", SUMAC, 0.95 * sc);
      brush.spline([[gx - 24 * sc, gy + 5 * sc], [gx - 11 * sc, gy - 8 * sc], [gx, gy + 2 * sc]], 0.65);
      brush.spline([[gx, gy + 2 * sc], [gx + 12 * sc, gy - 9 * sc], [gx + 26 * sc, gy + 4 * sc]], 0.65);
    }
    brush.noStroke();
  }

  function drawPenangStraitWaves() {
    // Rich Rimpa malachite & lapis-ultramarine sea with wet tarashikomi pooling
    const seaPoly = [
      [24, 512], [180, 506], [370, 516], [560, 507], [780, 515],
      [980, 508], [1176, 516], [1176, 1176], [24, 1176],
    ];
    flatShape(seaPoly, "#1E7260", 235);
    closedShape(seaPoly, "#146658", 170, SUMAC_SOFT, 0.85, 0.16, 0.55, 0.15);

    closedShape(
      [
        [24, 650], [260, 636], [520, 658], [790, 638], [1040, 654],
        [1176, 642], [1176, 1176], [24, 1176],
      ],
      ULTRAMARINE,
      165,
      null,
      0,
      0.32,
      0.65,
      0.2
    );

    // Wet tarashikomi pigment blooms
    const waterPools = [
      [140, 608, 66, "#144F82", 95],
      [340, 584, 60, "#1D8C6E", 92],
      [510, 642, 74, "#14437A", 98],
      [210, 795, 82, "#197B66", 92],
      [420, 885, 86, "#103970", 102],
      [155, 1020, 94, "#1C7264", 96],
      [360, 1085, 78, "#11376A", 98],
      [680, 592, 66, "#217E66", 88],
    ];
    resetBrush();
    for (const [wx, wy, wr, col, op] of waterPools) {
      brush.fill(col, op);
      brush.fillBleed(0.5, "out");
      brush.fillTexture(0.8, 0.65);
      brush.circle(wx, wy, wr, 0.45);
    }
    brush.noFill();

    // Warm golden sunset path shimmering across water below the sun
    for (let y = 528; y < 742; y += 20) {
      const span = lerp(42, 132, (y - 528) / 214);
      brush.set("marker", "#EBBF52", lerp(0.85, 1.5, (y - 528) / 214));
      brush.line(358 - span, y, 358 + span, y);
    }

    // Rhythmic decorative Rimpa wave currents (clipped cleanly left of the ferry deck!)
    const currents = [
      ["#124687", 558, 10],
      ["#1D9170", 602, -8],
      ["#0E3A78", 652, 14],
      ["#2FA17A", 706, -6],
      ["#12417E", 762, 12],
      ["#1D8A6D", 822, -10],
      ["#0D3872", 886, 15],
      ["#299472", 952, -8],
      ["#113C78", 1022, 12],
      ["#1C8569", 1094, -6],
      ["#13427C", 1146, 8],
    ];

    for (let i = 0; i < currents.length; i++) {
      const [col, y, d] = currents[i];
      const maxX = y > 720 ? lerp(790, 445, (y - 720) / 450) : 1165;
      const pts = [];
      const steps = max(5, floor((maxX - 28) / 85));
      for (let s = 0; s <= steps; s++) {
        const px = lerp(28, maxX, s / steps);
        const py = y + (s % 2 === 0 ? -1 : 1) * (12 + (i % 3) * 3) + (s % 3 === 1 ? d * 0.5 : 0);
        pts.push([px, py]);
      }
      brush.set(i % 2 ? "pen" : "marker", col, i % 2 ? 1.2 : 1.55);
      brush.spline(pts, 0.62);
    }

    // Rimpa gold & cream wave-scroll curls
    for (let y = 576; y < 1150; y += 58) {
      const maxX = y > 715 ? lerp(760, 430, (y - 715) / 445) : 1120;
      for (let x = 78; x < maxX; x += 118) {
        const ox = x + ((y / 58) % 2) * 48;
        if (ox > maxX) continue;
        brush.set("rotring", (x + y) % 3 === 0 ? CREAM : "#E8C35E", 0.68);
        brush.arc(ox, y, 30, 195, 345);
        brush.arc(ox + 34, y + 16, 25, 20, 165);
      }
    }

    // Foaming white-gold ferry wake streaming diagonally backward
    for (let k = 0; k < 5; k++) {
      const y0 = 835 + k * 52;
      brush.set("pen", k % 2 === 0 ? CREAM : "#F2D58C", 1.15 - k * 0.12);
      brush.spline(
        [[515 - k * 25, y0], [405 - k * 35, y0 + 22], [255 - k * 42, y0 + 54], [80 - k * 20, y0 + 98]],
        0.55
      );
    }

    // Distant twin yellow-and-green Penang ferry crossing on the left panel
    const fx = 215, fy = 556;
    flatShape([[fx - 46, fy + 8], [fx + 46, fy + 8], [fx + 38, fy + 22], [fx - 38, fy + 22]], "#3A1E18", 248, SUMAC, 0.7);
    flatShape([[fx - 42, fy - 4], [fx + 42, fy - 4], [fx + 44, fy + 8], [fx - 44, fy + 8]], FERRY_GREEN, 248, SUMAC, 0.65);
    flatShape([[fx - 36, fy - 18], [fx + 36, fy - 18], [fx + 38, fy - 4], [fx - 38, fy - 4]], FERRY_YELLOW, 250, SUMAC, 0.65);
    flatShape([[fx - 14, fy - 28], [fx + 14, fy - 28], [fx + 16, fy - 18], [fx - 16, fy - 18]], CREAM, 248, SUMAC, 0.6);
    brush.set("rotring", CREAM, 0.8);
    brush.line(fx - 76, fy + 24, fx + 82, fy + 24);
    brush.noStroke();
  }

  function drawPenangFerryDeckAndFamily() {
    // 1. Opaque green outer hull skirt under the upper deck
    flatShape([[422, 1176], [790, 724], [848, 734], [520, 1176]], "#1B4732", 255, SUMAC, 1.2);

    // 2. OPAQUE weathered warm teak timber planked upper deck floor (zero water bleed-through!)
    const deckPoly = [[495, 1176], [838, 728], [1176, 728], [1176, 1176]];
    flatShape(deckPoly, "#BA8848", 255);
    closedShape(deckPoly, "#A46F38", 125, SUMAC, 1.25, 0.04, 0.35, 0);

    // Warm golden sunset light glow falling across the timber deck planks
    resetBrush();
    brush.wash("#E8B95C", 65);
    brush.beginShape(0);
    brush.vertex(565, 1176);
    brush.vertex(855, 735);
    brush.vertex(1065, 735);
    brush.vertex(845, 1176);
    brush.endShape(CLOSE);
    brush.noWash();

    brush.set("rotring", "#6B4120", 0.58);
    for (let i = 1; i <= 11; i++) {
      const t = i / 12;
      brush.line(lerp(842, 1176, t), 730, lerp(505, 1176, t), 1175);
    }

    // 3. Solid grounded slatted wooden Penang ferry bench on lower-right deck (with full backrest brackets!)
    // Ground shadow under bench
    flatShape([[944, 1086], [1174, 1004], [1174, 1044], [978, 1138]], "#6B451D", 145);
    // Cast-iron forest-green bench legs & upright backrest supports
    const leg1X = 974, leg1Y = 1042;
    const leg2X = 1126, leg2Y = 984;
    brush.set("rotring", SUMAC, 2.8);
    brush.line(leg1X, leg1Y + 86, leg1X, leg1Y - 64);
    brush.line(leg2X, leg2Y + 86, leg2X, leg2Y - 64);
    brush.line(leg1X + 26, leg1Y + 72, leg1X + 26, leg1Y + 8);
    brush.line(leg2X + 24, leg2Y + 70, leg2X + 24, leg2Y + 8);
    brush.set("rotring", FERRY_GREEN, 1.8);
    brush.line(leg1X, leg1Y + 86, leg1X, leg1Y - 64);
    brush.line(leg2X, leg2Y + 86, leg2X, leg2Y - 64);

    // Seat plank + front edge
    flatShape([[936, 1018], [1152, 938], [1174, 964], [964, 1048]], "#C98E46", 255, SUMAC, 1.0);
    flatShape([[964, 1048], [1174, 964], [1174, 986], [964, 1070]], "#7D4D24", 255, SUMAC, 0.9);
    // Two solid teak backrest slats mounted squarely onto the upright brackets!
    flatShape([[946, 976], [1156, 898], [1160, 918], [950, 996]], "#B87C38", 255, SUMAC, 0.9);
    flatShape([[942, 944], [1152, 866], [1156, 886], [946, 964]], "#C88E46", 255, SUMAC, 0.9);

    // 4. Iconic bright SAFFRON-YELLOW & FOREST-GREEN iron Penang ferry railing!
    const railX0 = 492, railY0 = 1176;
    const railX1 = 838, railY1 = 728;
    const railTop0 = [492, 946];
    const railTop1 = [838, 578];

    flatShape(
      [[railX0, railY0], [railX1, railY1], [railX1, railY1 - 68], [railX0, railY0 - 102]],
      FERRY_GREEN,
      255,
      SUMAC,
      1.25
    );
    flatShape(
      [[railX0, railY0 - 102], [railX1, railY1 - 68], [railX1, railY1 - 92], [railX0, railY0 - 134]],
      FERRY_YELLOW,
      255,
      SUMAC,
      1.1
    );

    const numPosts = 8;
    for (let i = 0; i <= numPosts; i++) {
      const t = i / numPosts;
      const bx = lerp(railX0, railX1, t), by = lerp(railY0, railY1, t);
      const tx = lerp(railTop0[0], railTop1[0], t), ty = lerp(railTop0[1], railTop1[1], t);
      const w = lerp(2.2, 1.25, t);
      brush.set("rotring", SUMAC, w + 0.65);
      brush.line(bx, by, tx, ty);
      brush.set("rotring", i % 2 === 0 ? FERRY_YELLOW : FERRY_GREEN, w);
      brush.line(bx, by, tx, ty);
    }

    for (const frac of [0.68, 0.84, 1.0]) {
      const p0 = [lerp(railX0, railTop0[0], frac), lerp(railY0, railTop0[1], frac)];
      const p1 = [lerp(railX1, railTop1[0], frac), lerp(railY1, railTop1[1], frac)];
      brush.set("rotring", SUMAC, frac === 1.0 ? 3.2 : 2.2);
      brush.line(p0[0], p0[1], p1[0], p1[1]);
      brush.set("rotring", frac === 1.0 ? "#E4A02A" : FERRY_YELLOW, frac === 1.0 ? 2.2 : 1.5);
      brush.line(p0[0], p0[1], p1[0], p1[1]);
    }

    // Upper deck canopy overhang (green roof & yellow trim)
    flatShape([[836, 255], [1176, 172], [1176, 288], [836, 334]], FERRY_GREEN, 255, SUMAC, 1.3);
    flatShape([[836, 334], [1176, 288], [1176, 314], [836, 354]], FERRY_YELLOW, 255, SUMAC, 1.0);
    brush.set("rotring", SUMAC, 3.4);
    brush.line(838, 728, 838, 342);
    brush.set("rotring", FERRY_YELLOW, 2.2);
    brush.line(838, 728, 838, 342);
    brush.set("rotring", SUMAC, 3.0);
    brush.line(1032, 728, 1032, 310);
    brush.set("rotring", FERRY_GREEN, 2.0);
    brush.line(1032, 728, 1032, 310);

    // 5. Iconic Orange-and-White Life Buoy Ring lashed to the yellow railing!
    const bx = 668, by = 895;
    resetBrush();
    brush.wash(CORAL, 255);
    brush.circle(bx, by, 56, 0.08);
    brush.noWash();
    for (const ang of [25, 115, 205, 295]) {
      const a0 = ang - 16, a1 = ang + 16;
      flatShape(
        [
          [bx + 32 * cos(a0), by + 32 * sin(a0)],
          [bx + 56 * cos(a0), by + 56 * sin(a0)],
          [bx + 56 * cos(a1), by + 56 * sin(a1)],
          [bx + 32 * cos(a1), by + 32 * sin(a1)],
        ],
        CREAM,
        255,
        SUMAC,
        0.6
      );
    }
    brush.wash(FERRY_GREEN, 255);
    brush.circle(bx, by, 31, 0.08);
    brush.noWash();
    brush.set("rotring", SUMAC, 1.35);
    brush.circle(bx, by, 56, 0.08);
    brush.circle(bx, by, 31, 0.08);
    brush.set("rotring", CREAM, 1.0);
    brush.circle(bx, by, 61, 0.14);

    // 6. OPAQUE, richly stylized Rimpa Malaysian family leaning warmly along the yellow railing!
    drawFamilyMember(882, 818, 1.08, "#1A2E5C", "#253E78", false, false);
    drawFamilyMember(795, 886, 0.98, "#59223E", "#7B2E52", true, false);
    drawFamilyMember(738, 968, 0.68, "#1F574A", "#D98E2B", false, true);
  }

  function drawFamilyMember(x, yBase, sc, colMain, colAccent, hasTudung, isChild) {
    // Ground shadow anchoring figure onto deck planks
    flatShape(
      [[x - 28 * sc, yBase - 4 * sc], [x + 48 * sc, yBase - 8 * sc], [x + 68 * sc, yBase + 10 * sc], [x - 12 * sc, yBase + 12 * sc]],
      "#734A20",
      155
    );

    const hBody = (isChild ? 168 : 225) * sc;
    const yHead = yBase - hBody;

    // Opaque mineral pigment garment body (zero ghost transparency!)
    const bodyPoly = [
      [x - 24 * sc, yHead + 34 * sc],
      [x + 18 * sc, yHead + 28 * sc],
      [x + 34 * sc, yBase - 6 * sc],
      [x + 14 * sc, yBase],
      [x - 26 * sc, yBase],
      [x - 32 * sc, yBase - 58 * sc],
    ];
    flatShape(bodyPoly, colMain, 255, SUMAC, 1.2, 0.16);
    // Warm sunlit golden rim highlight on left front edge facing George Town sunset
    brush.set("rotring", "#F0C564", 0.72);
    brush.spline([[x - 24 * sc, yHead + 36 * sc], [x - 31 * sc, yBase - 58 * sc], [x - 26 * sc, yBase - 2 * sc]], 0.2);

    // Outstretched arm resting gently onto the yellow ferry railing (child pointing joyfully!)
    const armPoly = isChild
      ? [[x - 12 * sc, yHead + 42 * sc], [x - 62 * sc, yHead + 24 * sc], [x - 58 * sc, yHead + 38 * sc], [x - 8 * sc, yHead + 62 * sc]]
      : [[x - 16 * sc, yHead + 46 * sc], [x - 56 * sc, yHead + 76 * sc], [x - 50 * sc, yHead + 92 * sc], [x - 8 * sc, yHead + 68 * sc]];
    flatShape(armPoly, colAccent, 255, SUMAC, 0.95, 0.12);

    // Opaque profile head & neck
    flatShape([[x - 14 * sc, yHead + 18 * sc], [x + 4 * sc, yHead + 18 * sc], [x + 6 * sc, yHead + 36 * sc], [x - 14 * sc, yHead + 36 * sc]], "#D6A476", 255);
    resetBrush();
    brush.wash("#DCB085", 255);
    brush.circle(x - 8 * sc, yHead + 6 * sc, 21 * sc, 0.08);
    brush.noWash();
    brush.set("rotring", SUMAC, 0.9);
    brush.circle(x - 8 * sc, yHead + 6 * sc, 21 * sc, 0.08);
    brush.noStroke();

    if (hasTudung) {
      // Graceful flowing Malaysian tudung shawl catching the salty Penang breeze
      const shawl = [
        [x - 23 * sc, yHead - 10 * sc], [x - 2 * sc, yHead - 22 * sc],
        [x + 20 * sc, yHead - 6 * sc], [x + 34 * sc, yHead + 48 * sc],
        [x + 48 * sc, yHead + 74 * sc], [x + 14 * sc, yHead + 78 * sc],
        [x - 10 * sc, yHead + 44 * sc], [x + 2 * sc, yHead + 8 * sc], [x - 12 * sc, yHead - 2 * sc],
      ];
      flatShape(shawl, colAccent, 255, SUMAC, 1.0, 0.24);
      // Decorative Rimpa gold batik blossoms along hem
      for (let k = 0; k < 4; k++) {
        brush.set("rotring", "#E8BE52", 0.65);
        brush.circle(x - 16 * sc + k * 14 * sc, yBase - 22 * sc, 5.5 * sc, 0.14);
      }
      brush.set("rotring", "#E8BE52", 0.55);
      brush.spline([[x - 26 * sc, yBase - 42 * sc], [x, yBase - 50 * sc], [x + 28 * sc, yBase - 40 * sc]], 0.5);
    } else {
      // Dark hair silhouette + subtle shirt collar
      const hair = [
        [x - 26 * sc, yHead - 4 * sc], [x - 10 * sc, yHead - 20 * sc],
        [x + 14 * sc, yHead - 12 * sc], [x + 17 * sc, yHead + 12 * sc],
        [x + 4 * sc, yHead + 18 * sc], [x + 2 * sc, yHead - 2 * sc], [x - 14 * sc, yHead - 4 * sc],
      ];
      flatShape(hair, "#1C1822", 255, SUMAC, 0.85, 0.2);
      // Gold emblem motif on father's batik shirt
      if (!isChild) {
        brush.set("rotring", "#D4A43C", 0.52);
        for (const [mx, my] of [[-12, 85], [10, 108], [-10, 142], [12, 168]]) {
          brush.circle(x + mx * sc, yHead + my * sc, 6.5 * sc, 0.14);
        }
      }
    }
    brush.noStroke();
  }

  function drawByobuFrameAndFold() {
    resetBrush();
    brush.wash("#3A1A14", 255);
    brush.rect(0, 0, 1200, 22);
    brush.rect(0, 1178, 1200, 22);
    brush.rect(0, 0, 22, 1200);
    brush.rect(1178, 0, 22, 1200);
    brush.noWash();

    brush.set("rotring", "#C9963A", 1.2);
    brush.rect(19, 19, 1162, 1162);
    brush.set("rotring", SUMAC, 1.5);
    brush.rect(24, 24, 1152, 1152);

    // Central two-panel vertical hinge crease (x = 600)
    resetBrush();
    brush.wash("#2E140E", 92);
    brush.rect(596, 24, 8, 1152);
    brush.noWash();
    brush.set("rotring", "#54221B", 1.35);
    brush.line(600, 22, 600, 1178);
    brush.set("pen", "#ECD078", 0.55);
    brush.line(593, 24, 593, 1176);
    brush.line(607, 24, 607, 1176);
    brush.noStroke();
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(7287);
    noiseSeed(7287);
    background("#3A1A14");
    resetBrush();

    drawGoldLeafScreen();
    drawGeorgeTownAndPenangBridge();
    drawPenangStraitWaves();
    drawPenangFerryDeckAndFamily();
    drawByobuFrameAndFold();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
