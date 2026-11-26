(function () {
  // Scene 068: Dim Sum Bamboo Steamers & Tea (Dim Sum Bakul Buluh & Teh Cina)
  // Style: Vienna Secession Gilt-Lattice Teahouse (inspired by BrushArena 083)

  const UMBER = "#3d3028";
  const GOLD_BASE = "#c79742";
  const GOLD = "#d4a44a";
  const GOLD_PALE = "#f0d99c";
  const GOLD_BRIGHT = "#f7ce80";
  const BAMBOO = "#d8ac6c";
  const BAMBOO_DK = "#82521e";
  const CRIMSON = "#d63b32";
  const CELADON = "#92c4b9";
  const CELADON_DK = "#488276";
  const YOLK = "#f5c838";
  const IVORY = "#faf6ee";
  const TEA = "#6e3d1a";

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);
  }

  function drawCheckerColumn(x, y, w, h, step) {
    const rows = Math.floor(h / step);
    const cols = Math.floor(w / step);
    const palette = ["#262220", IVORY, GOLD_PALE, CRIMSON, CELADON, GOLD_BRIGHT];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const col = palette[(r + c * 2) % palette.length];
        brush.noStroke();
        brush.wash(col, 240);
        brush.rect(x + c * step, y + r * step, step * 0.9, step * 0.9);
        brush.noWash();
        brush.set("HB", "#2b241e", 0.3);
        brush.rect(x + c * step, y + r * step, step * 0.9, step * 0.9);
      }
    }
  }

  function drawKlimtSpiral(x, y, maxR, col) {
    push();
    translate(x, y);
    brush.set("cpencil", col, 0.9);
    brush.noFill();
    const pts = [];
    const loops = 2.6;
    for (let a = 0; a < 360 * loops; a += 18) {
      const r = map(a, 0, 360 * loops, 3, maxR);
      pts.push([cos(a) * r, sin(a) * r]);
    }
    brush.spline(pts, 0.35);
    brush.noStroke();
    brush.wash(col, 245);
    brush.circle(0, 0, 5, 0.1);
    brush.noWash();
    pop();
  }

  function drawTeahouseMedallion(x, y, sz) {
    push();
    translate(x, y);
    brush.noStroke();
    brush.wash(IVORY, 248);
    brush.beginShape(0.4);
    brush.vertex(-sz / 2, 0);
    brush.vertex(0, -sz * 0.38);
    brush.vertex(sz / 2, 0);
    brush.vertex(0, sz * 0.38);
    brush.endShape(true);
    brush.noWash();

    brush.set("HB", "#2a221c", 0.78);
    brush.beginShape(0.4);
    brush.vertex(-sz / 2, 0);
    brush.vertex(0, -sz * 0.38);
    brush.vertex(sz / 2, 0);
    brush.vertex(0, sz * 0.38);
    brush.endShape(true);

    brush.noStroke();
    brush.wash(CRIMSON, 245);
    brush.circle(0, 0, sz * 0.25, 0.08);
    brush.wash(GOLD_BRIGHT, 255);
    brush.circle(0, 0, sz * 0.12, 0.08);
    brush.noWash();
    brush.set("2B", "#261a16", 0.55);
    brush.circle(0, 0, sz * 0.25, 0.08);
    pop();
  }

  function drawBambooSteamerRim(cx, cy, r) {
    brush.noStroke();
    brush.wash("#332318", 95);
    brush.circle(cx + 8, cy + 12, r + 6, 0.04);
    brush.wash(BAMBOO, 255);
    brush.circle(cx, cy, r, 0.025);
    brush.wash("#ebd098", 255);
    brush.circle(cx, cy, r * 0.87, 0.025);
    brush.wash("#f7eedb", 255);
    brush.circle(cx, cy, r * 0.79, 0.025);
    brush.noWash();

    // Subtle slatted woven bamboo base inside basket
    brush.set("2H", "#b08b52", 0.44);
    for (let dy = -r * 0.65; dy <= r * 0.65; dy += 16) {
      const span = Math.sqrt(Math.max(0, (r * 0.76) ** 2 - dy * dy));
      brush.line(cx - span, cy + dy, cx + span, cy + dy);
    }

    // Crisp woven rattan binding stitches spaced around bamboo rim!
    brush.set("HB", "#3a2414", 0.88);
    brush.circle(cx, cy, r, 0.02);
    brush.set("2B", BAMBOO_DK, 0.65);
    brush.circle(cx, cy, r * 0.87, 0.02);
    brush.set("HB", "#4e2e14", 0.75);
    for (let a = 0; a < 360; a += 18) {
      const r1 = r * 0.84;
      const r2 = r * 0.99;
      brush.line(cx + cos(a) * r1, cy + sin(a) * r1, cx + cos(a + 3) * r2, cy + sin(a + 3) * r2);
    }
    brush.set("cpencil", IVORY, 0.65);
    brush.arc(cx, cy, r * 0.93, 195, 325);
  }

  function drawHarGow(cx, cy, ang) {
    push();
    translate(cx, cy);
    rotate(ang);
    brush.noStroke();
    brush.wash(IVORY, 255);
    brush.beginShape(0.45);
    brush.vertex(-38, 12);
    brush.vertex(-26, -24);
    brush.vertex(0, -32);
    brush.vertex(26, -24);
    brush.vertex(38, 12);
    brush.vertex(16, 22);
    brush.vertex(-16, 22);
    brush.endShape(true);
    brush.noWash();

    // Rosy translucent prawn blush glowing inside the silky dumpling skin!
    brush.fill("#f09482", 145);
    brush.fillBleed(0.14, "in");
    brush.circle(0, 0, 19, 0.22);
    brush.noFill();

    brush.set("HB", "#4a3e34", 0.85);
    brush.spline([[-38, 12], [-26, -24], [0, -32], [26, -24], [38, 12]], 0.45);
    brush.spline([[-38, 12], [-14, 22], [14, 22], [38, 12]], 0.4);
    brush.set("2H", "#7a6858", 0.55);
    for (let p = -24; p <= 24; p += 8) {
      brush.spline([[p * 0.4, -29], [p * 0.85, -8], [p, 15]], 0.35);
    }
    pop();
  }

  function drawSiewMai(cx, cy) {
    brush.noStroke();
    brush.wash(YOLK, 255);
    brush.circle(cx, cy, 33, 0.16);
    brush.wash("#e39e1e", 220);
    brush.circle(cx, cy + 4, 25, 0.18);
    brush.wash("#f2c896", 245);
    brush.circle(cx, cy - 2, 16, 0.18);
    brush.wash(CRIMSON, 255);
    brush.circle(cx, cy - 2, 9, 0.15);
    brush.wash("#ff9b3d", 250);
    brush.circle(cx - 2, cy - 4, 4.8, 0.12);
    brush.noWash();

    brush.set("HB", "#543616", 0.82);
    brush.circle(cx, cy, 33, 0.16);
    brush.set("2H", "#7c4e18", 0.56);
    for (let a = 0; a < 360; a += 32) {
      brush.line(cx + cos(a) * 18, cy + sin(a) * 18, cx + cos(a + 8) * 32, cy + sin(a + 8) * 32);
    }
  }

  function drawCharSiewBao(cx, cy, r = 42) {
    brush.noStroke();
    brush.wash(IVORY, 255);
    brush.circle(cx, cy, r, 0.08);
    brush.noWash();
    brush.hatchStyle("2H", "#9e8e7c", 0.44);
    brush.hatch(5, 45, { rand: 0.1, gradient: 0.55 });
    brush.circle(cx + 6, cy + 8, r * 0.84, 0.1);
    brush.noHatch();

    // Blooming 3-cleft split smile revealing rich ruby BBQ roast pork!
    brush.noStroke();
    brush.wash("#8a1e18", 248);
    brush.circle(cx, cy - 4, r * 0.28, 0.22);
    brush.wash(CRIMSON, 240);
    brush.circle(cx - 2, cy - 5, r * 0.17, 0.2);
    brush.noWash();

    brush.set("HB", "#4e4034", 0.82);
    brush.circle(cx, cy, r, 0.08);
    brush.set("2B", "#3d2c20", 0.82);
    for (const a of [-90, 35, 148]) {
      brush.spline(
        [
          [cx + cos(a) * 4, cy - 4 + sin(a) * 4],
          [cx + cos(a + 14) * (r * 0.46), cy - 4 + sin(a + 14) * (r * 0.46)],
          [cx + cos(a + 4) * (r * 0.8), cy - 4 + sin(a + 4) * (r * 0.8)]
        ],
        0.45
      );
    }
  }

  function drawEggTart(cx, cy, r = 38) {
    brush.noStroke();
    brush.wash(BAMBOO, 255);
    brush.circle(cx, cy, r, 0.12);
    brush.wash(YOLK, 255);
    brush.circle(cx, cy, r * 0.72, 0.05);
    brush.wash(IVORY, 225);
    brush.circle(cx - r * 0.22, cy - r * 0.22, r * 0.2, 0.14);
    brush.noWash();

    brush.set("HB", BAMBOO_DK, 0.78);
    brush.circle(cx, cy, r, 0.1);
    brush.circle(cx, cy, r * 0.72, 0.04);
    for (let a = 0; a < 360; a += 24) {
      brush.line(cx + cos(a) * r * 0.74, cy + sin(a) * r * 0.74, cx + cos(a) * r, cy + sin(a) * r);
    }
  }

  function drawPorcelainTeapotAndCup() {
    const px = 928;
    const py = 548;

    // Graceful arching amber stream of fragrant Pu-erh tea pouring into teacup!
    brush.noFill();
    brush.set("cpencil", TEA, 1.55);
    brush.spline([[px - 86, py + 8], [832, 588], [820, 650]], 0.5);
    brush.set("cpencil", GOLD_BRIGHT, 0.65);
    brush.spline([[px - 84, py + 8], [830, 588], [818, 648]], 0.5);

    // Crisp celadon porcelain teapot shaded tenderly in graphite!
    brush.noStroke();
    brush.wash("#332318", 95);
    brush.circle(px + 6, py + 18, 70, 0.04);
    brush.wash(CELADON, 255);
    brush.circle(px, py + 12, 68, 0.04);
    brush.wash("#cdeae3", 230);
    brush.circle(px - 14, py - 2, 42, 0.06);
    brush.noWash();

    brush.set("HB", "#25403a", 0.95);
    brush.circle(px, py + 12, 68, 0.04);
    brush.set("2B", "#25403a", 1.25);
    brush.spline([[px - 62, py + 18], [px - 84, py + 14], [px - 92, py + 4]], 0.4);
    brush.spline([[px - 58, py + 32], [px - 78, py + 24], [px - 86, py + 12]], 0.4);
    brush.spline([[px + 54, py - 18], [px + 94, py - 8], [px + 96, py + 32], [px + 60, py + 42]], 0.5);

    brush.noStroke();
    brush.wash(GOLD_BRIGHT, 255);
    brush.circle(px, py - 4, 11, 0.08);
    brush.noWash();
    brush.set("HB", "#25403a", 0.85);
    brush.circle(px, py - 4, 28, 0.05);
    brush.circle(px, py - 4, 11, 0.08);

    // Handleless celadon teacup brimming with rich amber Pu-erh tea!
    const cx = 820;
    const cy = 668;
    brush.noStroke();
    brush.wash(CELADON, 255);
    brush.circle(cx, cy, 38, 0.04);
    brush.wash(TEA, 245);
    brush.circle(cx, cy, 30, 0.05);
    brush.wash(GOLD, 185);
    brush.circle(cx - 5, cy - 5, 14, 0.14);
    brush.noWash();
    brush.set("HB", "#25403a", 0.9);
    brush.circle(cx, cy, 38, 0.04);
    brush.circle(cx, cy, 30, 0.05);
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(6883);
    noiseSeed(6883);

    // 1. WARM LACQUERED-TEAK RAW UMBER GROUND
    background(UMBER);

    // 2. RADIANT BURNISHED VIENNA SECESSION GOLD-LEAF MANTLE!
    // Opaque burnished gold wash first so it GLOWS like beaten Klimt gold leaf (NOT muddy brown!)
    brush.noStroke();
    brush.wash(GOLD_BASE, 255);
    brush.rect(42, 42, 1116, 950);
    brush.noWash();

    brush.fillTexture(0.55, 0.58);
    brush.fillBleed(0.15, "in");
    brush.fill(GOLD_PALE, 145);
    brush.rect(68, 68, 1064, 900);
    brush.fill(GOLD_BRIGHT, 115);
    brush.rect(110, 96, 980, 840);
    brush.noFill();

    brush.hatchStyle("cpencil", "#9c6d24", 0.72);
    brush.hatch(10, 38, { rand: 0.18, gradient: 0.25 });
    brush.rect(65, 65, 1070, 905);
    brush.noHatch();

    // Secessionist checkerboard lattice columns flanking the Ipoh dim sum parlor!
    drawCheckerColumn(68, 76, 56, 875, 14);
    drawCheckerColumn(1074, 76, 56, 875, 14);
    drawCheckerColumn(228, 68, 42, 310, 13);
    drawCheckerColumn(930, 68, 42, 310, 13);

    // Opulent mosaic tesserae rectangles in gold, crimson-lacquer, celadon & ivory
    const tessColors = [GOLD_BRIGHT, GOLD_PALE, CELADON, "#c8ebe2", CRIMSON, "#f39e8e", "#2b241f", IVORY, GOLD];
    for (let col = 148; col < 1045; col += 48) {
      for (let row = 86; row < 945; row += 42) {
        if (dist(col, row, 595, 645) < 358) continue;
        if (random() > 0.34) {
          const tw = random(18, 38);
          const th = random(14, 30);
          const colr = tessColors[Math.floor(random(tessColors.length))];
          const jx = col + random(-8, 8);
          const jy = row + random(-7, 7);
          brush.noStroke();
          brush.wash(colr, 232);
          brush.rect(jx - tw / 2, jy - th / 2, tw, th);
          brush.noWash();
          brush.set("HB", "#2b231c", 0.38);
          brush.rect(jx - tw / 2, jy - th / 2, tw, th);
        }
      }
    }

    // Ornate teahouse medallions & golden Klimt spirals along upper frieze
    const medallions = [
      [352, 165], [488, 132], [600, 148], [712, 132], [848, 165],
      [186, 435], [1014, 435], [174, 825], [1026, 825]
    ];
    for (const [mx, my] of medallions) drawTeahouseMedallion(mx, my, random(44, 58));

    const spirals = [
      [295, 255], [418, 228], [782, 228], [905, 255],
      [182, 595], [1018, 595], [218, 910], [982, 910]
    ];
    for (const [sx, sy] of spirals) {
      drawKlimtSpiral(sx, sy, random(28, 44), random(["#8c5416", CELADON_DK, CRIMSON]));
    }

    // Towering bamboo steamer pushcart stack woven into upper-left gilded tapestry
    for (let st = 0; st < 4; st++) {
      const sy = 285 - st * 36;
      brush.noStroke();
      brush.wash(st % 2 === 0 ? BAMBOO : GOLD_PALE, 245);
      brush.rect(144, sy, 120, 32);
      brush.noWash();
      brush.set("HB", "#3a2414", 0.65);
      brush.rect(144, sy, 120, 32);
      brush.line(144, sy + 16, 264, sy + 16);
    }

    // 3. CENTER ROUND WHITE-CLOTHED DIM SUM TABLE
    brush.noStroke();
    brush.wash("#332318", 125);
    brush.circle(602, 656, 376, 0.02);
    brush.wash(IVORY, 255);
    brush.circle(595, 646, 368, 0.02);
    brush.noWash();
    brush.fillBleed(0.12, "in");
    brush.fill("#efe4cc", 92);
    brush.circle(595, 646, 362, 0.02);
    brush.noFill();
    brush.set("cpencil", GOLD, 1.0);
    brush.circle(595, 646, 368, 0.01);
    brush.set("2H", "#7c6c5a", 0.48);
    brush.circle(595, 646, 355, 0.01);

    // Propped woven bamboo steamer lid resting on left edge
    drawBambooSteamerRim(266, 695, 78);
    brush.set("HB", BAMBOO_DK, 0.65);
    for (let a = 0; a < 180; a += 22.5) {
      brush.line(266 + cos(a) * 62, 695 + sin(a) * 62, 266 - cos(a) * 62, 695 - sin(a) * 62);
    }
    brush.set("2B", "#4a2c14", 1.15);
    brush.spline([[244, 695], [254, 676], [266, 672], [278, 676], [288, 695]], 0.45);

    // 4. FOUR HERO OPEN BAMBOO STEAMERS & DELICATE DIM SUM DISHES!
    drawBambooSteamerRim(448, 520, 118);
    drawHarGow(426, 488, -22);
    drawHarGow(492, 512, 34);
    drawHarGow(436, 558, 12);

    drawBambooSteamerRim(728, 495, 118);
    drawSiewMai(694, 468);
    drawSiewMai(762, 468);
    drawSiewMai(696, 528);
    drawSiewMai(762, 528);

    drawBambooSteamerRim(486, 768, 126);
    drawCharSiewBao(448, 742, 41);
    drawCharSiewBao(534, 746, 41);
    drawCharSiewBao(488, 816, 42);

    // Celadon plate of flaky golden Egg Tarts
    brush.noStroke();
    brush.wash("#332318", 85);
    brush.circle(758, 782, 102, 0.03);
    brush.wash(CELADON, 255);
    brush.circle(752, 774, 98, 0.03);
    brush.wash("#e4f4f0", 240);
    brush.circle(752, 774, 78, 0.03);
    brush.noWash();
    brush.set("HB", CELADON_DK, 0.78);
    brush.circle(752, 774, 98, 0.02);
    drawEggTart(718, 766, 38);
    drawEggTart(786, 786, 38);

    // Crisp crimson-lacquer chopsticks resting neatly on a celadon rest
    brush.set("2B", CRIMSON, 1.45);
    brush.line(582, 622, 742, 654);
    brush.line(580, 634, 740, 668);
    brush.set("cpencil", GOLD_BRIGHT, 0.65);
    brush.line(582, 622, 616, 629);
    brush.line(580, 634, 614, 641);

    // Pouring celadon teapot & Pu-erh teacup
    drawPorcelainTeapotAndCup();

    // 5. LUMINOUS GOLDEN & IVORY STEAM RIBBONS CURLING UPWARD INTO THE GILDED LATTICE!
    // (Explicit graceful upward S-curves — guaranteed UPWARD rise!)
    const steamOrigins = [
      [448, 458], [728, 434], [486, 682], [820, 642]
    ];
    for (let oi = 0; oi < steamOrigins.length; oi++) {
      const [ox, oy] = steamOrigins[oi];
      for (let k = 0; k < 6; k++) {
        const sx = ox + (k - 2.5) * 26 + random(-8, 8);
        const sy = oy + random(-14, 14);
        const h = random(180, 310);
        const sway = (k % 2 === 0 ? 1 : -1) * random(24, 48);
        const pts = [
          [sx, sy],
          [sx + sway * 0.7, sy - h * 0.34],
          [sx - sway * 0.6, sy - h * 0.68],
          [sx + sway * 0.4, sy - h]
        ];
        brush.set(k % 2 === 0 ? "cpencil" : "2B", k % 3 === 0 ? IVORY : k % 3 === 1 ? GOLD_PALE : CELADON, k % 2 === 0 ? 0.9 : 0.72);
        brush.spline(pts, 0.65);
      }
    }

    // 6. SIGNATURE VIENNA SECESSION BARE RAW-UMBER WOODEN FOREGROUND SEAM!
    brush.noStroke();
    brush.wash("#34261d", 255);
    brush.rect(24, 992, 1152, 74);
    brush.noWash();

    brush.set("2B", "#1d1510", 1.4);
    brush.line(24, 992, 1176, 992);
    brush.line(24, 996, 1176, 996);
    brush.line(24, 1066, 1176, 1066);

    brush.hatchStyle("2B", "#221a14", 0.68);
    brush.hatch(7, 0, { rand: 0.04 });
    brush.rect(26, 998, 1148, 66);
    brush.noHatch();

    brush.noStroke();
    brush.wash(UMBER, 255);
    brush.rect(24, 1067, 1152, 109);
    brush.noWash();

    // Crisp gilded square outer frame line
    brush.noFill();
    brush.set("cpencil", GOLD_BRIGHT, 0.95);
    brush.rect(24, 24, 1152, 1152);
    brush.set("2H", "#7c6248", 0.55);
    brush.rect(36, 36, 1128, 1128);

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
