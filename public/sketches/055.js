// Scene 055: Cendol & ABC Under the Rain Tree (Cendol Bawah Pokok Hujan)
// Style: Courtly Courtyard-Shade Miniature (ref 044)
(function () {
  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);
  }

  function drawClosed(pts, curv = 0) {
    brush.beginShape(curv);
    for (const p of pts) brush.vertex(p[0], p[1]);
    brush.endShape(true);
  }

  function rosette(x, y, s, cPetal, cHeart) {
    brush.noStroke();
    brush.wash(cPetal, 255);
    for (let i = 0; i < 6; i++) {
      const a = i * 60;
      brush.circle(x + cos(a) * s * 0.44, y + sin(a) * s * 0.44, s * 0.3, 0.04);
    }
    brush.wash(cHeart, 255);
    brush.circle(x, y, s * 0.25, 0.03);
    brush.noWash();
    brush.set("rotring", "#2A1610", 0.28);
    brush.circle(x, y, s * 0.25, 0.03);
  }

  function rainTreeLeafSpray(cx, cy, sc, ang, col) {
    push();
    translate(cx, cy);
    rotate(ang);
    brush.set("rotring", "#163822", 0.28);
    brush.wash(col, 255);
    const pairs = [-0.55, -0.22, 0.12, 0.46];
    for (const py of pairs) {
      brush.beginShape(0.35);
      brush.vertex(0, py * sc);
      brush.vertex(-0.34 * sc, (py - 0.14) * sc);
      brush.vertex(-0.48 * sc, (py - 0.04) * sc);
      brush.vertex(-0.28 * sc, (py + 0.12) * sc);
      brush.endShape(true);

      brush.beginShape(0.35);
      brush.vertex(0, py * sc);
      brush.vertex(0.34 * sc, (py - 0.14) * sc);
      brush.vertex(0.48 * sc, (py - 0.04) * sc);
      brush.vertex(0.28 * sc, (py + 0.12) * sc);
      brush.endShape(true);
    }
    brush.beginShape(0.35);
    brush.vertex(0, -0.75 * sc);
    brush.vertex(-0.18 * sc, -0.96 * sc);
    brush.vertex(0, -1.16 * sc);
    brush.vertex(0.18 * sc, -0.96 * sc);
    brush.endShape(true);

    brush.noWash();
    brush.set("pen", "#163822", 0.22);
    brush.line(0, 0.72 * sc, 0, -0.92 * sc);
    pop();
  }

  function miniatureCloud(cx, cy, sc) {
    brush.set("rotring", "#8C6226", 0.35);
    brush.wash("#FAF2D8", 248);
    brush.beginShape(0.42);
    brush.vertex(cx - 58 * sc, cy + 8 * sc);
    brush.vertex(cx - 38 * sc, cy - 12 * sc);
    brush.vertex(cx - 12 * sc, cy - 22 * sc);
    brush.vertex(cx + 16 * sc, cy - 14 * sc);
    brush.vertex(cx + 42 * sc, cy - 20 * sc);
    brush.vertex(cx + 62 * sc, cy - 2 * sc);
    brush.vertex(cx + 44 * sc, cy + 12 * sc);
    brush.vertex(cx - 36 * sc, cy + 14 * sc);
    brush.endShape(true);
    brush.noWash();
  }

  function drawMiniaturePatron(cx, seatY, shirtCol, facingDir, hasTudung) {
    // Charming Persian-miniature Malaysian diner enjoying cendol under the rain tree!
    brush.set("rotring", "#2A1610", 0.38);
    // Legs tucked neatly on stool
    brush.wash("#243248", 255);
    drawClosed([[cx - 10, seatY], [cx + 10, seatY], [cx + 14 * facingDir, seatY + 34], [cx - 4 * facingDir, seatY + 34]], 0.05);
    // Torso
    brush.wash(shirtCol, 255);
    drawClosed([[cx - 14, seatY - 38], [cx + 14, seatY - 38], [cx + 16, seatY], [cx - 16, seatY]], 0.1);
    // Extended arm holding tiny spoon
    brush.wash(shirtCol, 255);
    drawClosed([[cx, seatY - 30], [cx + 26 * facingDir, seatY - 18], [cx + 24 * facingDir, seatY - 10], [cx, seatY - 20]], 0.06);
    // Head & hair/tudung
    brush.wash("#D9A679", 255);
    brush.circle(cx, seatY - 52, 11.5, 0.06);
    if (hasTudung) {
      brush.wash("#F2C438", 255);
      drawClosed([[cx - 13, seatY - 58], [cx + 13, seatY - 58], [cx + 16, seatY - 34], [cx - 16, seatY - 34]], 0.2);
      brush.wash("#D9A679", 255);
      brush.circle(cx + 3 * facingDir, seatY - 52, 7.5, 0.06);
    } else {
      brush.wash("#1E1816", 255);
      drawClosed([[cx - 12, seatY - 54], [cx, seatY - 65], [cx + 12, seatY - 54]], 0.25);
    }
    brush.noWash();
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(55440);
    noiseSeed(55440);

    const INK = "#2A1610";
    const PARCHMENT = "#E8D4A4";
    const MARGIN = "#C89838";
    const GOLD = "#D4A441";
    const SKY = "#F0CE68";
    const EMERALD = "#388E4A";
    const DEEP_GRN = "#1C6A48";
    const LIME = "#8CC462";
    const GULA = "#6E351A";
    const GULA_LT = "#A65A28";
    const CREAM = "#F5F2EB";
    const RED_BEAN = "#A82E3A";
    const VAN_BLUE = "#2C6BA8";
    const VAN_BLUE_DK = "#1D4678";
    const TRUNK = "#5E361E";

    const IX = 136;
    const IY = 136;
    const IW = 928;
    const IH = 928;
    const I2 = IX + IW;
    const I3 = IY + IH;

    background(PARCHMENT);

    // 1. ILLUMINATED MANUSCRIPT MARGIN WITH MALAYSIAN ROSETTES
    brush.noStroke();
    brush.wash(MARGIN, 255);
    brush.rect(34, 34, 1132, 1132);
    brush.wash("#AE7C26", 255);
    brush.rect(42, 42, 1116, 1116);
    brush.wash(PARCHMENT, 255);
    brush.rect(50, 50, 1100, 1100);

    const rosCols = [DEEP_GRN, RED_BEAN, VAN_BLUE, EMERALD, GULA, GOLD];
    for (let i = 0; i < 13; i++) {
      const t = 116 + i * 80;
      rosette(t, 88, 19, rosCols[i % 6], CREAM);
      rosette(t, 1112, 19, rosCols[(i + 2) % 6], CREAM);
      rosette(88, t, 19, rosCols[(i + 1) % 6], CREAM);
      rosette(1112, t, 19, rosCols[(i + 3) % 6], CREAM);
    }
    rosette(88, 88, 30, RED_BEAN, GOLD);
    rosette(1112, 88, 30, DEEP_GRN, GOLD);
    rosette(88, 1112, 30, VAN_BLUE, GOLD);
    rosette(1112, 1112, 30, RED_BEAN, GOLD);

    // Inner miniature field
    brush.noStroke();
    brush.wash(CREAM, 255);
    brush.rect(IX, IY, IW, IH);

    // 2. RADIANT GOLDEN AFTERNOON SKY & MINIATURE SUN (strictly within [IX..I2, IY..I3]!)
    brush.wash(SKY, 255);
    brush.rect(IX, IY, IW, 232);
    brush.wash("#F7DF8A", 255);
    brush.circle(942, 212, 42, 0);
    brush.wash("#E6A824", 220);
    brush.circle(942, 212, 26, 0);
    miniatureCloud(810, 212, 0.8);

    // 3. ELEVATED ROADSIDE GRASS VERGE & BOUNDED GEOMETRIC DIAMOND COURT APRON
    brush.noStroke();
    brush.wash("#4B964A", 255);
    brush.rect(IX, 360, IW, 165);
    brush.wash("#D9BE8C", 255);
    brush.rect(IX, 520, IW, I3 - 520);

    // Strictly bounded diamond tiles inside [IX+18 .. I2-18, 678 .. I3-18] — ZERO border spillover!
    const tileCols = ["#E2C894", "#D0B078", "#C8A468", "#DFC28C", "#BFA06C"];
    brush.set("rotring", "#8A6D44", 0.25);
    const ts = 34;
    for (let j = 0; j < 20; j++) {
      for (let i = 0; i < 28; i++) {
        const cx = IX + 22 + i * ts + (j % 2) * (ts * 0.5);
        const cy = 682 + j * (ts * 0.55);
        if (cx - ts * 0.46 < IX + 4 || cx + ts * 0.46 > I2 - 4 || cy + ts * 0.46 > I3 - 4) continue;
        brush.wash(tileCols[(i + j) % tileCols.length], 255);
        drawClosed([
          [cx, cy - ts * 0.44], [cx + ts * 0.44, cy],
          [cx, cy + ts * 0.44], [cx - ts * 0.44, cy]
        ], 0);
      }
    }

    // Dappled golden afternoon sunlight circles filtering through the rain tree
    brush.noStroke();
    for (let i = 0; i < 18; i++) {
      brush.wash("#F5E2A6", 120);
      brush.circle(random(IX + 65, I2 - 65), random(540, 725), random(14, 30), 0.16);
    }
    brush.noWash();

    // Wildflower tufts along the emerald grass verge
    for (let i = 0; i < 34; i++) {
      const tx = random(IX + 32, I2 - 32);
      const ty = random(382, 508);
      brush.wash(random([LIME, "#F0C432", "#E66778", CREAM]), 255);
      brush.set("pen", INK, 0.22);
      brush.circle(tx, ty, random(3.5, 5.8), 0.1);
      brush.noWash();
      brush.set("pen", DEEP_GRN, 0.28);
      brush.line(tx, ty + 3, tx, ty + 11);
    }

    // 4. CHARMING ROADSIDE CENDOL VAN WITH FRIENDLY UNCLE SHAVING ICE!
    const vx = 312;
    const vy = 428;
    brush.set("rotring", INK, 0.55);
    brush.wash(CREAM, 255);
    brush.rect(vx, vy, 318, 175);
    brush.wash(VAN_BLUE, 255);
    brush.rect(vx, vy + 96, 318, 79);
    brush.wash(RED_BEAN, 255);
    brush.rect(vx, vy + 84, 318, 12);
    brush.wash(EMERALD, 255);
    brush.rect(vx, vy + 96, 318, 8);
    // Cab front
    brush.wash(CREAM, 255);
    drawClosed([[vx + 318, vy + 10], [vx + 382, vy + 24], [vx + 394, vy + 96], [vx + 318, vy + 96]], 0);
    brush.wash(VAN_BLUE, 255);
    drawClosed([[vx + 318, vy + 96], [vx + 394, vy + 96], [vx + 394, vy + 175], [vx + 318, vy + 175]], 0);
    brush.wash("#8AB8D4", 255);
    drawClosed([[vx + 328, vy + 22], [vx + 374, vy + 32], [vx + 382, vy + 82], [vx + 328, vy + 82]], 0);

    // Open side awning hatch & dark counter interior
    brush.wash(VAN_BLUE_DK, 255);
    drawClosed([[vx + 34, vy + 8], [vx + 286, vy + 8], [vx + 306, vy - 26], [vx + 18, vy - 26]], 0);
    brush.wash("#22362F", 255);
    brush.rect(vx + 34, vy + 12, 250, 72);

    // Friendly Cendol Uncle in a crisp white singlet & songkok/cap behind the counter!
    brush.wash(CREAM, 255);
    drawClosed([[vx + 178, vy + 46], [vx + 216, vy + 46], [vx + 220, vy + 84], [vx + 174, vy + 84]], 0.1);
    brush.wash("#C88E62", 255);
    brush.circle(vx + 197, vy + 34, 11, 0.06);
    brush.wash("#1A1614", 255);
    brush.rect(vx + 186, vy + 18, 22, 10);

    // Glass condiment jars + hand-crank iron ice shaver
    for (const [jx, jc] of [[vx + 48, EMERALD], [vx + 84, RED_BEAN], [vx + 120, "#F0C432"], [vx + 156, GULA]]) {
      brush.wash(jc, 255); brush.rect(jx, vy + 48, 24, 34);
      brush.wash(RED_BEAN, 255); brush.rect(jx - 2, vy + 40, 28, 8);
    }
    brush.wash("#2B4866", 255);
    brush.rect(vx + 228, vy + 32, 32, 52);
    brush.noWash();
    brush.set("rotring", GOLD, 0.72);
    brush.circle(vx + 266, vy + 46, 14, 0.04);
    brush.line(vx + 252, vy + 46, vx + 280, vy + 46);
    brush.line(vx + 266, vy + 32, vx + 266, vy + 60);

    brush.set("rotring", INK, 0.55);
    for (const wx of [vx + 78, vx + 338]) {
      brush.wash("#241E1C", 255); brush.circle(wx, vy + 178, 30, 0.04);
      brush.wash("#D8D4C8", 255); brush.circle(wx, vy + 178, 13, 0.04);
    }

    // 5. PATRONS SHARING CENDOL AT BLUE PLASTIC TABLE UNDER THE COOL SHADE!
    drawMiniaturePatron(784, 594, "#E6687A", 1, true);
    drawMiniaturePatron(988, 594, "#4C9C54", -1, false);
    brush.set("rotring", INK, 0.45);
    brush.wash(VAN_BLUE, 255);
    brush.rect(814, 560, 144, 16);
    brush.wash(VAN_BLUE_DK, 255);
    brush.rect(826, 576, 10, 62);
    brush.rect(938, 576, 10, 62);
    brush.wash(RED_BEAN, 255);
    brush.rect(766, 594, 36, 12); brush.rect(772, 606, 7, 32); brush.rect(790, 606, 7, 32);
    brush.rect(970, 594, 36, 12); brush.rect(976, 606, 7, 32); brush.rect(994, 606, 7, 32);
    // Two little cendol bowls on the table
    for (const bx2 of [858, 916]) {
      brush.wash(CREAM, 255); brush.circle(bx2, 552, 11, 0.08);
      brush.wash(EMERALD, 255); brush.circle(bx2, 546, 5.5, 0.1);
    }

    // 6. MAJESTIC ANGSANA RAIN TREE — SCULPTED TRUNK, BRANCHES & 190+ LAYERED JEWEL LEAF SPRAYS!
    brush.set("rotring", INK, 0.6);
    brush.wash(TRUNK, 255);
    drawClosed([
      [158, 650], [262, 654], [244, 438], [282, 318], [418, 240], [442, 258],
      [304, 344], [234, 448], [202, 336], [164, 276], [188, 260], [230, 316], [208, 468]
    ], 0.14);
    drawClosed([
      [256, 332], [492, 242], [778, 248], [932, 294], [924, 310],
      [768, 268], [496, 266], [268, 364]
    ], 0.14);
    brush.noWash();
    brush.set("pen", "#3A1E10", 0.38);
    for (let i = 0; i < 6; i++) brush.line(180 + i * 11, 642, 202 + i * 8, 368);

    // Organic irregular scalloped canopy under-wash (NO bubble circles!)
    brush.noStroke();
    brush.wash(DEEP_GRN, 240);
    const canopyPoly = [
      [152, 298], [168, 212], [254, 158], [398, 146], [568, 144],
      [742, 152], [898, 184], [1002, 248], [1018, 312], [932, 348],
      [796, 342], [652, 354], [486, 346], [332, 356], [212, 342]
    ];
    drawClosed(canopyPoly, 0.45);
    brush.wash(EMERALD, 195);
    drawClosed(canopyPoly.map(([x, y]) => [lerp(580, x, 0.86), lerp(240, y, 0.82) - 8]), 0.45);
    brush.noWash();

    // Dense tapestry of 165 jewel-like feathery angsana leaves filling the crown!
    const leafCols = [DEEP_GRN, EMERALD, LIME, "#267A42", "#52AC4E", "#A8D264"];
    for (let i = 0; i < 165; i++) {
      const u = random(0, 1);
      const lx = lerp(172, 995, u);
      const env = sin(u * 180);
      const ly = 248 + random(-98, 92) * (0.55 + 0.45 * env);
      rainTreeLeafSpray(lx, ly, random(19, 36), random(-75, 75), random(leafCols));
    }
    // Dappled golden angsana blossoms shimmering across the green canopy
    brush.noStroke();
    for (let i = 0; i < 42; i++) {
      brush.wash("#F5CC38", 255);
      brush.circle(random(185, 985), random(162, 336), random(3.8, 6.8), 0.12);
    }
    brush.noWash();

    // 7. HERO FOREGROUND ENAMEL BOWL OF CENDOL & ABC ON BLUE FOLDING STOOL!
    const BX = 600;
    const BY = 878;

    // Blue plastic folding stool
    brush.set("rotring", INK, 0.6);
    brush.wash(VAN_BLUE_DK, 255);
    brush.rect(BX - 152, BY + 74, 26, 128);
    brush.rect(BX + 126, BY + 74, 26, 128);
    brush.wash(VAN_BLUE, 255);
    drawClosed([[BX - 206, BY + 36], [BX + 206, BY + 36], [BX + 186, BY + 84], [BX - 186, BY + 84]], 0.06);
    brush.wash("#4688C4", 255);
    drawClosed([[BX - 194, BY + 42], [BX + 194, BY + 42], [BX + 182, BY + 64], [BX - 182, BY + 64]], 0.04);

    // FLUFFY SCALLOPED SNOWY SHAVED-ICE MOUNTAIN!
    const domePts = [
      [BX - 174, BY - 38], [BX - 158, BY - 118], [BX - 108, BY - 188],
      [BX - 48, BY - 228], [BX, BY - 246], [BX + 48, BY - 228],
      [BX + 108, BY - 188], [BX + 158, BY - 118], [BX + 174, BY - 38]
    ];
    brush.set("rotring", INK, 0.55);
    brush.wash("#FCFBF7", 255);
    drawClosed(domePts, 0.32);

    // Subtle cool translucent ice shadow crescent on right slope
    brush.noStroke();
    brush.wash("#E0EEF0", 210);
    drawClosed([[BX + 18, BY - 238], [BX + 104, BY - 184], [BX + 154, BY - 116], [BX + 166, BY - 42], [BX + 46, BY - 44]], 0.25);

    // ORGANIC CASCADING SMOKY GULA MELAKA DRIP STREAMS (authentic melted palm sugar!)
    const syrupDrops = [
      [[BX - 36, BY - 236], [BX + 36, BY - 236], [BX + 48, BY - 182], [BX + 22, BY - 156], [BX - 20, BY - 160], [BX - 46, BY - 184]],
      [[BX - 46, BY - 190], [BX - 20, BY - 178], [BX - 36, BY - 96], [BX - 62, BY - 40], [BX - 92, BY - 40], [BX - 74, BY - 122]],
      [[BX - 10, BY - 182], [BX + 16, BY - 180], [BX + 24, BY - 92], [BX + 12, BY - 40], [BX - 22, BY - 40], [BX - 16, BY - 114]],
      [[BX + 24, BY - 196], [BX + 48, BY - 184], [BX + 96, BY - 104], [BX + 114, BY - 40], [BX + 78, BY - 40], [BX + 52, BY - 118]],
      [[BX - 126, BY - 134], [BX - 102, BY - 148], [BX - 108, BY - 78], [BX - 136, BY - 40], [BX - 152, BY - 40]]
    ];
    brush.set("rotring", "#3E1B0C", 0.35);
    for (const sd of syrupDrops) {
      brush.wash(GULA, 250);
      drawClosed(sd, 0.32);
    }
    // Warm amber gula melaka gloss streaks + creamy snowy santan coconut milk drips!
    brush.noStroke();
    brush.wash(GULA_LT, 220);
    drawClosed([[BX - 20, BY - 228], [BX + 16, BY - 228], [BX + 22, BY - 186], [BX - 22, BY - 186]], 0.3);
    brush.wash("#FFFFFF", 240);
    drawClosed([[BX - 18, BY - 196], [BX + 6, BY - 194], [BX + 14, BY - 126], [BX - 10, BY - 132]], 0.35);
    drawClosed([[BX + 52, BY - 162], [BX + 74, BY - 150], [BX + 92, BY - 82], [BX + 68, BY - 92]], 0.35);

    // ABUNDANT VIVID EMERALD PANDAN CENDOL STRANDS, RED BEANS & GOLDEN SWEETCORN!
    brush.set("rotring", "#164422", 0.32);
    const cendols = [
      [-142, -58, -22], [-116, -74, 18], [-86, -54, -38], [-58, -82, 24], [-28, -54, -14],
      [6, -76, 30], [36, -54, -26], [66, -80, 14], [98, -56, -34], [128, -64, 22],
      [-124, -104, 42], [-66, -124, -18], [-12, -138, 12], [44, -122, 28], [108, -98, -20],
      [-94, -84, -10], [22, -106, -38], [82, -106, 20], [-42, -96, 15], [136, -84, -26]
    ];
    for (const [dx, dy, ang] of cendols) {
      push();
      translate(BX + dx, BY + dy);
      rotate(ang);
      brush.wash(random([EMERALD, "#46A856", "#2E7D3E", "#5EC464"]), 255);
      drawClosed([[-17, 1], [-6, -6], [14, -4], [21, 1], [12, 6], [-8, 7]], 0.38);
      pop();
    }

    // Plump ruby-maroon red beans & golden sweetcorn kernels
    brush.set("rotring", INK, 0.32);
    for (const [dx, dy] of [[-144, -48], [-98, -90], [-68, -46], [28, -92], [86, -48], [138, -52], [-24, -110], [60, -64], [-104, -48], [14, -48], [-44, -64], [110, -76]]) {
      brush.wash(RED_BEAN, 255); brush.circle(BX + dx, BY + dy, 9.5, 0.14);
      brush.noStroke(); brush.wash("#DF626E", 215); brush.circle(BX + dx - 2.5, BY + dy - 2.5, 3.2, 0.08);
      brush.set("rotring", INK, 0.32);
    }
    for (const [dx, dy] of [[-118, -66], [-76, -106], [-38, -68], [4, -120], [48, -86], [116, -70], [76, -110], [-10, -64], [144, -74]]) {
      brush.wash("#F2C430", 255); brush.circle(BX + dx, BY + dy, 8, 0.12);
    }

    // Sleek silver spoon tucked cleanly into right slope of the shaved-ice mountain
    brush.set("rotring", INK, 0.55);
    brush.wash("#D4DCE2", 255);
    drawClosed([[BX + 48, BY - 160], [BX + 146, BY - 294], [BX + 164, BY - 280], [BX + 66, BY - 148]], 0.05);
    brush.wash("#FFFFFF", 255);
    brush.circle(BX + 153, BY - 286, 11, 0.05);

    // Classic vintage white-and-jade ENAMEL BOWL with Malaysian kopitiam floral motif!
    brush.set("rotring", INK, 0.65);
    brush.wash(CREAM, 255);
    drawClosed([
      [BX - 188, BY - 42], [BX + 188, BY - 42],
      [BX + 164, BY + 12], [BX + 114, BY + 52],
      [BX - 114, BY + 52], [BX - 164, BY + 12]
    ], 0.18);
    brush.wash("#E0DCD0", 255);
    brush.rect(BX - 92, BY + 48, 184, 16);
    brush.wash(DEEP_GRN, 255);
    brush.rect(BX - 188, BY - 46, 376, 14);
    rosette(BX, BY + 6, 26, RED_BEAN, GOLD);
    rosette(BX - 84, BY + 4, 18, EMERALD, GOLD);
    rosette(BX + 84, BY + 4, 18, EMERALD, GOLD);

    // 8. CRISP RULED MANUSCRIPT BORDER LINES
    brush.noWash();
    brush.noFill();
    brush.set("rotring", "#1D3E72", 1.15); brush.rect(120, 120, 960, 960);
    brush.set("rotring", GOLD, 0.72); brush.rect(128, 128, 944, 944);
    brush.set("rotring", INK, 0.55); brush.rect(136, 136, 928, 928);
    brush.set("rotring", RED_BEAN, 0.45); brush.rect(42, 42, 1116, 1116);
    brush.set("rotring", "#1D3E72", 0.55); brush.rect(34, 34, 1132, 1132);

    // 9. PLAYFUL RAIN-TREE LEAF SPRAYS BREAKING OUT ACROSS THE TOP & SIDE BORDERS!
    const overflow = [
      [255, 116, 44, -22, EMERALD], [415, 102, 48, 16, LIME], [605, 112, 46, -12, DEEP_GRN],
      [785, 106, 42, 24, EMERALD], [948, 126, 38, 45, LIME],
      [118, 248, 46, -55, DEEP_GRN], [1082, 265, 42, 62, EMERALD]
    ];
    for (const [ox, oy, sc, ang, col] of overflow) rainTreeLeafSpray(ox, oy, sc, ang, col);
    brush.noStroke();
    for (const [bx, by] of [[335, 96], [510, 92], [695, 104], [860, 98]]) {
      brush.wash("#F5CC38", 255);
      brush.circle(bx, by, 6.5, 0.1);
    }
    brush.noWash();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
