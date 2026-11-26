(function () {
  // Scene 062: Big-Screen Football Night at the Mamak
  // Style: 1990s Xerox Halftone Crowd Zine (inspired by BrushArena 061)

  const PAPER = "#e8e3d6";
  const INK = "#11110f";
  const TONER_MID = "#2c2b26";
  const EMERALD = "#2ecc71";
  const EMERALD_DARK = "#1a8e4c";
  const ORANGE = "#ff5308";
  const CRIMSON = "#d93838";

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);
  }

  function thickSegment(x1, y1, x2, y2, w1, w2 = w1) {
    const a = Math.atan2(y2 - y1, x2 - x1) + Math.PI / 2;
    const nx1 = (Math.cos(a) * w1) / 2;
    const ny1 = (Math.sin(a) * w1) / 2;
    const nx2 = (Math.cos(a) * w2) / 2;
    const ny2 = (Math.sin(a) * w2) / 2;
    brush.polygon([
      [x1 + nx1, y1 + ny1],
      [x2 + nx2, y2 + ny2],
      [x2 - nx2, y2 - ny2],
      [x1 - nx1, y1 - ny1]
    ]);
  }

  function spotBar(x, y, w, h, skew, col, ghostAlpha = 52) {
    brush.noStroke();
    brush.noFill();
    brush.wash(col, ghostAlpha);
    brush.polygon([
      [x + 6, y + 5],
      [x + w + skew + 6, y + 1],
      [x + w + 6, y + h + 6],
      [x - skew + 6, y + h + 2]
    ]);
    brush.wash(col, 245);
    brush.polygon([
      [x, y],
      [x + w + skew, y - 2],
      [x + w, y + h],
      [x - skew, y + h + 2]
    ]);
    brush.noWash();
  }

  function drawPlasticChair(x, y, s, flip = 1) {
    push();
    translate(x, y);
    scale(s * flip, s);
    brush.noStroke();
    brush.wash(INK, 238);
    brush.polygon([[-36, -68], [34, -72], [30, -8], [-32, -6]]);
    brush.polygon([[-40, -10], [42, -8], [46, 8], [-44, 6]]);
    thickSegment(-34, 4, -44, 72, 11, 7);
    thickSegment(34, 4, 44, 72, 11, 7);
    thickSegment(-16, 6, -22, 64, 9, 6);
    thickSegment(18, 6, 24, 64, 9, 6);
    brush.wash(PAPER, 232);
    brush.rect(-19, -58, 9, 40);
    brush.rect(-4, -59, 9, 41);
    brush.rect(11, -58, 9, 40);
    brush.noWash();
    pop();
  }

  function drawMamakTable(x, y, s) {
    push();
    translate(x, y);
    scale(s, s);
    brush.noStroke();
    brush.wash(INK, 244);
    brush.polygon([[-110, 0], [110, -4], [120, 16], [-118, 18]]);
    thickSegment(-82, 16, -68, 128, 10, 8);
    thickSegment(82, 16, 68, 128, 10, 8);
    thickSegment(-76, 104, 76, 36, 7, 7);
    thickSegment(76, 104, -76, 36, 7, 7);

    // Tall frothy teh tarik mug with creamy foam crown & handle!
    brush.polygon([[-74, -48], [-42, -48], [-46, 0], [-70, 0]]);
    brush.polygon([[-44, -38], [-31, -35], [-33, -12], [-45, -12]]);
    brush.wash(PAPER, 220);
    brush.polygon([[-72, -48], [-44, -48], [-46, -37], [-70, -37]]);
    // Tall iced teh o ais glass + angled straw
    brush.wash(INK, 244);
    brush.polygon([[14, -58], [46, -58], [40, 0], [20, 0]]);
    thickSegment(34, -56, 50, -88, 4.5, 3);
    // Flat plate of roti canai + steel curry bowl
    brush.polygon([[-26, -7], [12, -7], [8, 2], [-22, 2]]);
    brush.polygon([[56, -18], [86, -18], [82, 0], [60, 0]]);
    brush.noWash();
    pop();
  }

  function drawCheeringFan(x, y, s, tilt, pose, hasStripe = false) {
    push();
    translate(x, y);
    rotate(tilt);
    scale(s * random(0.86, 1.12), s * random(0.95, 1.08));

    brush.noStroke();
    brush.wash(INK, 248);

    thickSegment(-22, 210, -46, 290, 34, 26);
    thickSegment(-46, 290, -64, 360, 26, 18);
    thickSegment(22, 210, 48, 288, 34, 26);
    thickSegment(48, 288, 72, 355, 26, 18);

    const poses = [
      [
        [[-38, 68], [-86, -8], [-74, -126]],
        [[38, 68], [88, -12], [116, -120]]
      ],
      [
        [[-38, 68], [-104, 10], [-128, -86]],
        [[38, 68], [64, -34], [52, -150]]
      ],
      [
        [[-38, 68], [-62, -26], [-36, -140]],
        [[38, 68], [108, 20], [134, -74]]
      ],
      [
        [[-38, 68], [-92, -18], [-110, -120]],
        [[38, 68], [80, -24], [104, -132]]
      ]
    ];

    for (const arm of poses[pose]) {
      thickSegment(arm[0][0], arm[0][1], arm[1][0], arm[1][1], 29, 24);
      thickSegment(arm[1][0], arm[1][1], arm[2][0], arm[2][1], 24, 17);
      brush.circle(arm[1][0], arm[1][1], 14, 0.25);
      brush.circle(arm[2][0], arm[2][1], 14, 0.3);
    }

    brush.polygon([
      [-34, 40], [-56, 78], [-52, 136], [-40, 205],
      [-28, 242], [30, 238], [46, 198], [56, 124],
      [50, 74], [32, 42], [10, 50], [-12, 46]
    ]);
    brush.polygon([[-15, 22], [16, 20], [21, 56], [-19, 58]]);
    brush.circle(random(-4, 4), -4, 29, 0.3);

    if (hasStripe) {
      brush.wash(PAPER, 215);
      brush.polygon([[-20, 76], [22, 74], [19, 92], [-22, 94]]);
      brush.polygon([[-14, 108], [16, 106], [13, 152], [-16, 154]]);
    }

    brush.noWash();
    pop();
  }

  function drawProjectorScreen() {
    // Diagonal misty projector light cone slicing from upper-left onto screen
    brush.noStroke();
    brush.wash(EMERALD, 30);
    brush.polygon([[42, 20], [290, 92], [975, 405], [225, 390]]);
    brush.wash(PAPER, 115);
    brush.polygon([[42, 20], [315, 105], [955, 365], [245, 358]]);
    brush.noWash();

    // Corner shophouse facade shadow & hanging awning pipes behind the screen
    brush.wash(INK, 232);
    brush.polygon([[0, 0], [1200, 0], [1200, 125], [970, 96], [220, 112], [0, 165]]);
    brush.rect(0, 110, 165, 340);
    brush.rect(1025, 85, 175, 360);
    thickSegment(228, 92, 978, 72, 10, 10);
    thickSegment(232, 92, 238, 412, 9, 9);
    thickSegment(972, 74, 968, 396, 9, 9);

    // Giant fluttering white outdoor projector screen frame
    brush.wash(PAPER, 255);
    brush.polygon([[238, 98], [966, 80], [976, 238], [964, 392], [244, 406], [230, 252]]);
    brush.noWash();

    // Electric stadium-pitch emerald spot-color screen projection!
    spotBar(256, 174, 692, 206, -8, EMERALD, 62);
    // Stadium grandstand dark upper tier
    brush.noStroke();
    brush.wash(INK, 235);
    brush.polygon([[256, 110], [952, 94], [950, 180], [256, 192]]);

    // Crisp stadium floodlight starbursts (no clunky green circles!)
    for (const [fx, fy] of [[342, 126], [858, 114]]) {
      brush.wash(PAPER, 255);
      brush.rect(fx - 26, fy - 10, 52, 18);
      brush.noWash();
      brush.set("HB", PAPER, 0.75);
      for (let a = 0; a < 360; a += 30) {
        const r2 = a % 60 === 0 ? 44 : 26;
        brush.line(fx + cos(a) * 14, fy + sin(a) * 8, fx + cos(a) * r2, fy + sin(a) * (r2 * 0.7));
      }
      brush.noStroke();
    }
    brush.noWash();

    // Crisp stadium pitch lines, penalty box & goalposts
    brush.set("HB", PAPER, 1.0);
    brush.noFill();
    brush.line(265, 224, 940, 208);
    brush.line(348, 224, 290, 370);
    brush.line(856, 210, 914, 360);
    brush.line(432, 222, 404, 308);
    brush.line(774, 212, 800, 298);
    brush.line(404, 308, 800, 298);

    // Goalposts & taut net mesh
    brush.set("2B", PAPER, 1.4);
    brush.line(492, 220, 492, 146);
    brush.line(492, 146, 722, 140);
    brush.line(722, 140, 722, 214);
    brush.set("2H", PAPER, 0.42);
    for (let x = 508; x < 716; x += 16) brush.line(x, 145, x + 5, 216);
    for (let y = 156; y < 212; y += 14) brush.line(494, y, 720, y - 4);

    // Dynamic leaping goalkeeper silhouette stretching in vain + celebrating striker!
    brush.noStroke();
    brush.wash(INK, 248);
    // Diving goalkeeper reaching toward top-right corner
    thickSegment(558, 216, 608, 198, 12, 10); // legs
    thickSegment(606, 198, 636, 184, 16, 14); // torso
    thickSegment(634, 182, 666, 168, 9, 7);   // outstretched diving arms
    brush.circle(642, 178, 8, 0.2);           // head
    // Striker following through after the volley (left of penalty box)
    thickSegment(456, 268, 444, 306, 10, 8);
    thickSegment(462, 266, 488, 292, 10, 8);
    brush.polygon([[448, 232], [472, 230], [470, 268], [450, 270]]);
    brush.circle(460, 220, 9, 0.2);

    // Match-winning ball slamming into top corner + comic starburst!
    brush.wash(PAPER, 255);
    brush.circle(696, 160, 12, 0.12);
    brush.wash(ORANGE, 245);
    brush.circle(696, 160, 6.5, 0.2);
    brush.noWash();
    brush.set("HB", PAPER, 0.85);
    for (let a = 0; a < 360; a += 45) {
      brush.line(696 + cos(a) * 15, 160 + sin(a) * 15, 696 + cos(a) * 32, 160 + sin(a) * 32);
    }
  }

  function drawQuietUncleCorner() {
    // Clean uncluttered lower margin where the chaotic Xerox roar stops dead!
    brush.noStroke();
    brush.wash(PAPER, 255);
    brush.rect(0, 976, width, 224);
    brush.noWash();

    // Subtle crisp zine cut line separating roar from quiet corner
    brush.set("2H", "#7c776b", 0.35);
    brush.line(22, 977, 1178, 977);

    // Calm mamak uncle standing peacefully in lower-left corner — CRISP legible graphite!
    const x = 188;
    const y = 1020;
    brush.noFill();
    brush.noWash();
    brush.set("HB", "#3a3a36", 0.85);

    // Head, ears & short hair crown
    brush.circle(x, y, 16, 0.04);
    brush.line(x - 6, y + 15, x - 7, y + 27);
    brush.line(x + 6, y + 15, x + 7, y + 27);
    brush.set("2B", "#343430", 0.72);
    brush.arc(x, y - 2, 14, 192, 348);

    // Pagoda cotton singlet + mamak cloth towel draped calmly over left shoulder
    brush.set("HB", "#3a3a36", 0.82);
    brush.spline([[x - 7, y + 26], [x - 27, y + 32], [x - 32, y + 56], [x - 29, y + 88]], 0.35);
    brush.spline([[x + 7, y + 26], [x + 27, y + 32], [x + 32, y + 56], [x + 29, y + 88]], 0.35);
    brush.line(x - 26, y + 33, x + 26, y + 33);
    brush.line(x - 29, y + 86, x + 29, y + 86);
    // Draped cotton towel across left shoulder
    brush.set("2B", "#42423d", 0.75);
    brush.spline([[x - 19, y + 31], [x - 13, y + 72], [x - 25, y + 74], [x - 28, y + 34]], 0.25);

    // Relaxed arms resting at sides
    brush.set("HB", "#3a3a36", 0.78);
    brush.line(x - 32, y + 48, x - 36, y + 96);
    brush.line(x + 32, y + 48, x + 36, y + 96);

    // Classic kain pelikat sarong wrap & rubber slippers
    brush.line(x - 28, y + 86, x - 31, y + 146);
    brush.line(x + 28, y + 86, x + 31, y + 146);
    brush.line(x - 31, y + 146, x + 31, y + 146);
    brush.line(x - 15, y + 146, x - 16, y + 158);
    brush.line(x + 15, y + 146, x + 16, y + 158);
    brush.line(x - 25, y + 159, x - 8, y + 159);
    brush.line(x + 8, y + 159, x + 25, y + 159);

    // Distinct plaid kain pelikat check pattern in clean 2H graphite
    brush.set("2H", "#5a5a54", 0.45);
    for (let i = 0; i < 4; i++) {
      const yy = y + 98 + i * 11;
      brush.line(x - 28, yy, x + 28, yy);
    }
    brush.line(x - 10, y + 87, x - 11, y + 145);
    brush.line(x + 10, y + 87, x + 11, y + 145);
    // Subtle shoulder shading ticks
    for (let i = 0; i < 5; i++) {
      const yy = y + 44 + i * 8;
      brush.line(x + 6, yy, x + 22, yy + 4);
    }

    // Lone unhurried frothy teh tarik glass on a tiny stool beside him!
    const gx = 278;
    const gy = 1138;
    brush.set("HB", "#3a3a36", 0.8);
    // Low stool
    brush.line(gx - 26, gy + 12, gx + 26, gy + 12);
    brush.line(gx - 20, gy + 12, gx - 24, gy + 43);
    brush.line(gx + 20, gy + 12, gx + 24, gy + 43);
    brush.line(gx - 21, gy + 28, gx + 21, gy + 28);
    // Tapered glass, liquid line, thick creamy foam crown & rising delicate steam!
    brush.line(gx - 13, gy - 26, gx - 9, gy + 11);
    brush.line(gx + 13, gy - 26, gx + 9, gy + 11);
    brush.line(gx - 9, gy + 11, gx + 9, gy + 11);
    brush.line(gx - 12, gy - 16, gx + 12, gy - 16);
    brush.spline([[gx - 14, gy - 26], [gx - 6, gy - 34], [gx + 5, gy - 35], [gx + 14, gy - 26]], 0.5);
    brush.set("2H", "#5e5e58", 0.45);
    brush.spline([[gx - 3, gy - 38], [gx + 4, gy - 54], [gx - 4, gy - 70]], 0.6);
    brush.spline([[gx + 7, gy - 40], [gx + 1, gy - 56], [gx + 8, gy - 72]], 0.6);
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(6294);
    noiseSeed(6294);
    background(PAPER);

    // 1. CHEAP NEWSPRINT FIBERS & PHOTOCOPIER PLATEN SHADOWS
    brush.set("2H", "#b8b1a3", 0.17);
    for (let i = 0; i < 240; i++) {
      const x = random(width);
      const y = random(height);
      brush.line(x, y, x + random(4, 30), y + random(-1.6, 1.6));
    }
    brush.noStroke();
    brush.wash("#777268", 16);
    brush.rect(0, 0, 18, height);
    brush.rect(0, 0, width, 12);
    brush.rect(width - 10, 0, 10, height);
    brush.noWash();

    // 2. OUTDOOR MAMAK BIG-SCREEN FOOTBALL PROJECTOR
    drawProjectorScreen();

    // 3. PACKED MAMAK PLASTIC CHAIRS, FOLDING TABLES & ERUPTING CROWD
    const backFans = [
      [55, 445, 0.72, -7, 0, false], [215, 425, 0.76, 6, 1, true],
      [375, 455, 0.71, -5, 2, false], [535, 420, 0.79, 5, 3, true],
      [695, 448, 0.74, -6, 1, false], [860, 425, 0.78, 4, 0, true],
      [1020, 448, 0.75, -8, 2, false], [1155, 430, 0.76, 7, 1, false]
    ];
    for (const f of backFans) drawCheeringFan(...f);

    drawMamakTable(215, 650, 0.92);
    drawMamakTable(605, 642, 0.95);
    drawMamakTable(990, 652, 0.92);

    const chairs = [
      [85, 680, 0.88, 1], [345, 678, 0.88, -1],
      [475, 672, 0.9, 1], [735, 674, 0.9, -1],
      [860, 680, 0.88, 1], [1120, 678, 0.88, -1]
    ];
    for (const c of chairs) drawPlasticChair(...c);

    const midFans = [
      [120, 565, 0.93, 7, 2, true], [310, 540, 0.98, -8, 0, false],
      [495, 570, 0.92, 6, 3, true], [685, 538, 1.0, -5, 1, false],
      [875, 565, 0.95, 8, 0, true], [1065, 545, 0.98, -6, 2, false]
    ];
    const frontFans = [
      [195, 685, 1.08, -6, 1, false], [445, 668, 1.12, 5, 2, true],
      [710, 690, 1.09, -4, 0, false], [965, 665, 1.13, 6, 3, true],
      [1160, 692, 1.06, -8, 1, false]
    ];
    for (const f of midFans) drawCheeringFan(...f);
    for (const f of frontFans) drawCheeringFan(...f);

    drawPlasticChair(92, 895, 1.18, 1);
    drawMamakTable(565, 882, 1.18);
    drawPlasticChair(858, 902, 1.16, -1);
    drawPlasticChair(1095, 892, 1.18, -1);

    // 4. XEROX TONER DROPOUTS, GREASY DRUM BANDING & HALFTONE GRIT
    brush.noStroke();
    for (let i = 0; i < 36; i++) {
      const y = random(115, 965);
      brush.wash(PAPER, random(95, 225));
      brush.rect(random(-60, 820), y, random(180, 740), random(1.2, 6.5));
    }
    for (let i = 0; i < 18; i++) {
      brush.wash(TONER_MID, random(16, 42));
      brush.rect(random(-40, 1060), random(95, 955), random(100, 440), random(3, 18));
    }
    brush.noWash();

    brush.set("spray", "#191915", 0.22);
    for (let i = 0; i < 66; i++) {
      const x = random(-20, 1160);
      const y = random(100, 960);
      brush.line(x, y, x + random(28, 240), y + random(-1.4, 1.4));
    }

    const gritClusters = [
      [140, 390], [360, 420], [580, 385], [820, 410],
      [1040, 390], [210, 620], [530, 720], [870, 650], [1110, 560]
    ];
    brush.noStroke();
    brush.wash(INK, 205);
    for (const c of gritClusters) {
      for (let i = 0; i < 42; i++) {
        const a = random(360);
        const r = Math.pow(random(), 0.65) * random(34, 118);
        brush.circle(c[0] + cos(a) * r * 1.45, c[1] + sin(a) * r, random(0.8, 3.2), 0.45);
      }
    }
    brush.noWash();

    // 5. ZINE SPOT-COLOR GRAPHIC BARS
    spotBar(-55, 438, 1020, 38, -12, ORANGE, 55);
    spotBar(155, 588, 1120, 72, 18, CRIMSON, 50);
    spotBar(-75, 760, 860, 34, 9, EMERALD, 55);
    spotBar(340, 845, 940, 86, -22, ORANGE, 52);
    spotBar(72, 48, 310, 22, -4, EMERALD_DARK, 48);

    const inkZones = [
      [-20, 438, 960, 38], [175, 588, 1010, 72],
      [-40, 760, 810, 34], [355, 845, 830, 86], [256, 174, 692, 206]
    ];
    brush.noStroke();
    brush.wash(PAPER, 235);
    for (const z of inkZones) {
      for (let i = 0; i < 44; i++) {
        brush.circle(random(z[0], z[0] + z[2]), random(z[1], z[1] + z[3]), random(0.5, 2.2), 0.35);
      }
    }
    brush.noWash();

    brush.set("spray", "#2a231c", 0.13);
    for (let i = 0; i < 26; i++) {
      const z = random(inkZones);
      const x = random(z[0], z[0] + z[2]);
      const y = random(z[1], z[1] + z[3]);
      brush.line(x, y, x + random(10, 70), y + random(-0.6, 0.6));
    }

    // 6. QUIET POETIC LOWER MARGIN (CRISP PENCIL UNCLE & TEH TARIK)
    drawQuietUncleCorner();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
