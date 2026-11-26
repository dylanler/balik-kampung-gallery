(function () {
  // Scene 069: Rojak Mamak & Pasembur Corner Cart (Rojak Mamak & Pasembur Jalanan)
  // Style: Folk-Lacquer Coral & Jade Enamel Tray (inspired by BrushArena 054)

  const BLACK = "#050505";
  const GLASS_DARK = "#102a33";
  const GLASS_DEEP = "#08171e";
  const DARK_RED = "#4a1512";
  const VERMILION = "#e0675c";
  const CORAL = "#f89b83";
  const PEANUT = "#b85d28";
  const PEANUT_DK = "#682c12";
  const GOLD = "#ecc878";
  const AMBER = "#e6a634";
  const CREAM = "#fff6e0";
  const DARK_GREEN = "#1c4a26";
  const MID_GREEN = "#4e9448";
  const BRIGHT_GREEN = "#8bc34a";

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);
  }

  // Crisp glossy teardrop / comma petal shape (ZERO blurry marker blowups!)
  function enamelPetal(x, y, ang, len, wid, col, alpha = 252) {
    push();
    translate(x, y);
    rotate(ang);
    brush.noStroke();
    brush.noFill();
    brush.wash(col, alpha);
    brush.beginShape(0.45);
    brush.vertex(0, 0);
    brush.vertex(len * 0.28, -wid * 0.55);
    brush.vertex(len * 0.72, -wid * 0.45);
    brush.vertex(len, 0);
    brush.vertex(len * 0.72, wid * 0.45);
    brush.vertex(len * 0.28, wid * 0.55);
    brush.endShape(true);
    brush.noWash();
    pop();
  }

  // Sleek hand-painted tapered enamel comma flick (controlled crisp width!)
  function comma(x, y, dir, len, thick, col) {
    brush.noFill();
    brush.noWash();
    brush.set("pen", col, 0.85 * thick);
    brush.beginStroke("curve", x, y);
    brush.move(dir, len * 0.42, 1.45 * thick);
    brush.move(dir + 28, len * 0.34, 0.85 * thick);
    brush.move(dir + 54, len * 0.24, 0.12);
    brush.endStroke(dir + 62, 0);
  }

  function drawOvalShape(cx, cy, rx, ry, col, alpha = 252) {
    brush.noStroke();
    brush.noFill();
    brush.wash(col, alpha);
    brush.beginShape(0.2);
    for (let a = 0; a < 360; a += 12) brush.vertex(cx + rx * cos(a), cy + ry * sin(a));
    brush.endShape(true);
    brush.noWash();
  }

  function drawGoldBorder() {
    const cx = 600;
    const cy = 600;
    const rx = 544;
    const ry = 558;

    // Subtle gleaming gold oval hairline rim uniting the Zhostovo filigree scrolls!
    brush.noFill();
    brush.noWash();
    brush.set("pen", AMBER, 0.72);
    brush.beginShape(0.2);
    for (let t = 0; t <= 360; t += 6) brush.vertex(cx + (rx - 14) * cos(t), cy + (ry - 14) * sin(t));
    brush.endShape(true);
    brush.set("rotring", GOLD, 0.55);
    brush.beginShape(0.2);
    for (let t = 0; t <= 360; t += 6) brush.vertex(cx + (rx - 44) * cos(t), cy + (ry - 44) * sin(t));
    brush.endShape(true);

    for (let t = 0; t < 360; t += 6) {
      const x = cx + rx * cos(t);
      const y = cy + ry * sin(t);
      const dx = -rx * sin(t);
      const dy = ry * cos(t);
      const tang = atan2(dy, dx);

      // Luminous crisp outer & inner gold lacquer scrolls!
      comma(x, y, tang, 44, 1.15, GOLD);
      const ix = cx + (rx - 28) * cos(t);
      const iy = cy + (ry - 28) * sin(t);
      comma(ix, iy, tang + 24, 28, 0.88, AMBER);

      // Sparkling gold bead pearl
      brush.noStroke();
      brush.wash(CREAM, 255);
      brush.circle(cx + (rx - 54) * cos(t), cy + (ry - 54) * sin(t), 3.2, 0);
      brush.noWash();
    }
  }

  function drawJadeLeaf(cx, cy, ang, len) {
    // Crisp Zhostovo double-loaded botanical enamel leaf (sharp dark jade base, vivid lime edge, cream vein!)
    enamelPetal(cx, cy, ang, len, len * 0.42, DARK_GREEN, 250);
    enamelPetal(cx + cos(ang) * len * 0.08, cy + sin(ang) * len * 0.08, ang - 4, len * 0.84, len * 0.28, MID_GREEN, 245);
    enamelPetal(cx + cos(ang) * len * 0.14, cy + sin(ang) * len * 0.14, ang - 7, len * 0.66, len * 0.16, BRIGHT_GREEN, 240);
    // Crisp cream enamel center midrib & specular flick!
    brush.noFill();
    brush.set("pen", CREAM, 0.72);
    brush.spline(
      [
        [cx + cos(ang) * len * 0.08, cy + sin(ang) * len * 0.08],
        [cx + cos(ang - 3) * len * 0.48, cy + sin(ang - 3) * len * 0.48],
        [cx + cos(ang) * len * 0.86, cy + sin(ang) * len * 0.86]
      ],
      0.4
    );
  }

  function drawFritterCluster(cx, cy, radius) {
    // Crisp mouthwatering Penang cucur udang prawn fritter in glossy folk-lacquer brushwork!
    drawOvalShape(cx, cy + 4, radius * 0.92, radius * 0.76, DARK_RED, 252);
    // Golden-vermilion scalloped crispy batter petals
    for (let i = 0; i < 8; i++) {
      const a = i * 45 + 12;
      const col = i % 2 === 0 ? VERMILION : AMBER;
      enamelPetal(cx + cos(a) * radius * 0.1, cy + sin(a) * radius * 0.1, a, radius * 0.95, radius * 0.48, col, 248);
    }
    for (let i = 0; i < 6; i++) {
      const a = i * 60 + 28;
      enamelPetal(cx, cy, a, radius * 0.68, radius * 0.34, CORAL, 245);
    }
    // Unmistakable curled coral prawn nestled atop the crispy fritter with bright cream gloss!
    comma(cx - radius * 0.25, cy - radius * 0.15, 10, radius * 0.82, 1.8, VERMILION);
    comma(cx - radius * 0.22, cy - radius * 0.18, 14, radius * 0.72, 1.25, CORAL);
    comma(cx - radius * 0.16, cy - radius * 0.22, 18, radius * 0.48, 0.7, CREAM);
    // Crisp golden batter highlight flicks
    comma(cx + radius * 0.12, cy + radius * 0.18, -145, radius * 0.42, 0.75, GOLD);
  }

  function drawLacquerBlossom(bx, by, br) {
    // Sumptuous Zhostovo coral-and-cream lacquer peony framing the tray corners!
    drawOvalShape(bx, by, br * 0.6, br * 0.56, DARK_RED, 250);
    for (let i = 0; i < 7; i++) {
      const a = i * (360 / 7);
      enamelPetal(bx, by, a, br * 1.05, br * 0.52, VERMILION, 248);
    }
    for (let i = 0; i < 6; i++) {
      const a = i * 60 + 25;
      enamelPetal(bx, by, a, br * 0.76, br * 0.38, CORAL, 248);
    }
    for (let i = 0; i < 5; i++) {
      const a = i * 72 + 10;
      enamelPetal(bx, by, a, br * 0.42, br * 0.22, CREAM, 245);
    }
    drawOvalShape(bx, by, br * 0.18, br * 0.16, GOLD, 255);
  }

  function drawRojakGlassCart() {
    // Upper medallion: Glowing Penang Malaysian wooden-and-glass Pasembur pushcart showcase!
    const bx = 600;
    const by = 335;

    // Pitched striped wooden stall awning edge crowning the cart
    brush.noStroke();
    brush.wash(DARK_RED, 252);
    brush.polygon([[bx - 252, by - 115], [bx + 252, by - 115], [bx + 225, by - 152], [bx - 225, by - 152]]);
    for (let k = -4; k <= 4; k += 2) {
      brush.wash(VERMILION, 238);
      brush.rect(bx + k * 46 - 20, by - 148, 38, 32);
    }
    brush.noWash();

    // Midnight-teal glass showcase interior
    brush.noStroke();
    brush.wash(GLASS_DARK, 248);
    brush.rect(bx - 214, by - 114, 428, 214);
    brush.wash(GLASS_DEEP, 242);
    brush.rect(bx - 200, by - 102, 400, 188);
    brush.noWash();

    // Glowing golden tungsten bare bulb illuminating the crispy fritter pyramids!
    drawOvalShape(bx, by - 64, 152, 66, "#3a1b0c", 165);
    drawOvalShape(bx, by - 66, 86, 40, PEANUT, 188);
    drawOvalShape(bx, by - 70, 24, 26, GOLD, 252);
    drawOvalShape(bx, by - 72, 13, 15, CREAM, 255);
    brush.set("pen", GOLD, 0.95);
    brush.line(bx, by - 114, bx, by - 90);
    for (let a = 15; a <= 165; a += 30) {
      comma(bx + cos(a) * 30, by - 68 + sin(a) * 24, a - 12, 34, 0.65, GOLD);
    }

    // Crisp stacked glowing mounds of cucur udang, red squid & fried tofu inside showcase
    drawFritterCluster(bx - 122, by + 34, 52);
    drawFritterCluster(bx - 40, by + 24, 58);
    drawFritterCluster(bx + 44, by + 32, 54);
    drawFritterCluster(bx + 124, by + 38, 46);

    // Ornate gilded showcase frame & crisp diagonal glass shine streaks!
    brush.noFill();
    brush.set("pen", GOLD, 1.45);
    brush.rect(bx - 214, by - 114, 428, 214);
    brush.line(bx - 214, by + 84, bx + 214, by + 84);
    brush.set("pen", CREAM, 0.72);
    brush.line(bx - 190, by - 88, bx - 148, by - 36);
    brush.line(bx - 178, by - 92, bx - 150, by - 58);
    brush.line(bx + 188, by - 84, bx + 150, by - 36);

    // Gleaming heavy stainless ROJAK SNIPPING SCISSORS hanging cleanly on right side!
    const sx = bx + 242;
    const sy = by + 16;
    brush.noFill();
    brush.set("pen", CREAM, 1.6);
    brush.circle(sx - 13, sy - 58, 16, 0.05);
    brush.circle(sx + 19, sy - 54, 16, 0.05);
    brush.line(sx - 6, sy - 42, sx + 16, sy + 56);
    brush.line(sx + 13, sy - 39, sx - 12, sy + 56);
    brush.set("pen", GOLD, 1.1);
    brush.circle(sx + 2, sy - 6, 4.5, 0.08);

    // Steaming round dark pot of thick peanut kuah rojak beside left side of cart!
    const px = bx - 248;
    const py = by + 46;
    drawOvalShape(px, py + 12, 48, 36, DARK_RED, 252);
    drawOvalShape(px, py - 10, 44, 16, PEANUT, 255);
    comma(px - 22, py - 12, -10, 38, 0.9, GOLD);
    comma(px - 10, py - 32, -88, 38, 0.65, CREAM);
    comma(px + 12, py - 38, -76, 42, 0.65, GOLD);
  }

  function drawHeroRojakPlate() {
    const cx = 600;
    const cy = 720;

    // 1. Glossy midnight-teal metal oval plate rim with crisp shimmering cream/gold highlights
    drawOvalShape(cx, cy + 16, 344, 214, GLASS_DARK, 250);
    drawOvalShape(cx, cy, 332, 202, GLASS_DEEP, 255);
    brush.noFill();
    brush.set("pen", GOLD, 1.05);
    brush.beginShape(0.2);
    for (let a = 0; a <= 360; a += 10) brush.vertex(cx + 324 * cos(a), cy + 196 * sin(a));
    brush.endShape(true);
    for (let a = 0; a < 360; a += 20) {
      const tang = atan2(196 * cos(a), -324 * sin(a));
      comma(cx + 314 * cos(a), cy + 190 * sin(a), tang, 28, 0.85, a % 40 === 0 ? CREAM : GOLD);
    }

    // 2. Rich glossy pool of deep-amber sweet-spicy peanut KUAH ROJAK!
    drawOvalShape(cx, cy + 6, 282, 164, PEANUT_DK, 255);
    drawOvalShape(cx - 6, cy + 2, 254, 144, PEANUT, 252);
    for (let a = 0; a < 360; a += 36) {
      comma(cx + cos(a) * 172, cy + sin(a) * 98, a + 62, 68, 1.35, AMBER);
    }
    comma(cx - 122, cy + 72, -12, 112, 1.15, GOLD);
    comma(cx + 82, cy + 82, 175, 108, 1.05, CREAM);

    // 3. Crisp emerald CUCUMBER SHREDS (timun) & leafy jade fan sprays around the plate rim!
    const cucAngles = [-158, -134, -30, -10, 20, 150, 172, 198];
    for (const a of cucAngles) {
      drawJadeLeaf(cx + cos(a) * 185, cy + sin(a) * 108, a + 10, 96);
    }
    // Crisp julienned bright-green cucumber ribbons tossed across the peanut sauce!
    for (let i = 0; i < 20; i++) {
      const x = cx + random(-175, 175);
      const y = cy + random(-90, 95);
      const dir = random(360);
      enamelPetal(x, y, dir, random(48, 76), random(7, 11), i % 2 === 0 ? BRIGHT_GREEN : MID_GREEN, 248);
      brush.set("rotring", CREAM, 0.45);
      brush.line(x + cos(dir) * 8, y + sin(dir) * 8, x + cos(dir) * 44, y + sin(dir) * 44);
    }

    // 4. Crispy golden-coral CUCUR UDANG PRAWN FRITTERS piled heroically at center!
    drawFritterCluster(cx - 90, cy - 38, 76);
    drawFritterCluster(cx + 28, cy - 52, 82);
    drawFritterCluster(cx - 10, cy + 24, 86);
    drawFritterCluster(cx + 124, cy - 10, 72);

    // 5. Crisp pale-ivory JICAMA (sengkuang) cubes & golden fried tofu bites!
    const bites = [
      { x: cx - 158, y: cy + 32, ang: -24, col: CREAM, under: GOLD },
      { x: cx - 126, y: cy + 68, ang: 18, col: GOLD, under: PEANUT },
      { x: cx + 78, y: cy + 66, ang: -35, col: CREAM, under: GOLD },
      { x: cx - 44, y: cy - 88, ang: 12, col: CREAM, under: AMBER },
      { x: cx + 158, y: cy + 40, ang: 28, col: GOLD, under: PEANUT }
    ];
    for (const b of bites) {
      enamelPetal(b.x, b.y, b.ang, 54, 26, b.under, 250);
      enamelPetal(b.x + 3, b.y - 3, b.ang + 4, 44, 18, b.col, 252);
    }

    // 6. Crisp yellow HARD-BOILED EGG QUARTERS (telur rebus) nestled cleanly in foreground!
    for (const eg of [{ x: cx + 144, y: cy + 66, rot: -22 }, { x: cx - 158, y: cy - 42, rot: 26 }]) {
      push();
      translate(eg.x, eg.y);
      rotate(eg.rot);
      drawOvalShape(0, 0, 54, 35, DARK_RED, 235);
      drawOvalShape(-2, -2, 48, 30, CREAM, 255);
      drawOvalShape(4, 0, 27, 19, AMBER, 255);
      drawOvalShape(2, -3, 18, 12, "#f7dc48", 255);
      comma(-18, -14, 15, 34, 0.85, CREAM);
      pop();
    }

    // 7. Glossy peanut-sauce ribbons & sparkling sesame seeds + crushed peanuts!
    comma(cx - 56, cy - 12, 24, 96, 1.35, PEANUT);
    comma(cx + 38, cy - 28, 138, 92, 1.3, PEANUT);
    comma(cx - 48, cy - 16, 24, 72, 0.65, CREAM);

    brush.noStroke();
    for (let i = 0; i < 68; i++) {
      const a = random(360);
      const r = Math.pow(random(), 0.58) * 215;
      brush.wash(i % 3 === 0 ? CREAM : GOLD, 252);
      brush.circle(cx + cos(a) * r, cy + sin(a) * (r * 0.58), random(2.0, 4.2), 0.2);
    }
    brush.noWash();
  }

  function drawSurroundingFolkBotanicals() {
    // Crisp, sculpted Zhostovo emerald leaves & coral blossoms framing the oval lacquer tray!
    const leaves = [
      [188, 535, 165, 138], [1012, 535, 15, 138],
      [212, 868, 210, 132], [988, 868, -30, 132],
      [345, 985, 245, 122], [855, 985, -65, 122],
      [268, 278, 135, 118], [932, 278, 45, 118],
      [230, 452, 148, 108], [970, 452, 32, 108]
    ];
    for (const [lx, ly, ang, len] of leaves) drawJadeLeaf(lx, ly, ang, len);

    const blossoms = [
      [176, 655, 62], [1024, 655, 62],
      [274, 956, 54], [926, 956, 54]
    ];
    for (const [bx, by, br] of blossoms) drawLacquerBlossom(bx, by, br);
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(6954);
    noiseSeed(6954);

    // Glossy obsidian-black Zhostovo lacquer enamel ground
    brush.noStroke();
    brush.wash(BLACK, 255);
    brush.rect(0, 0, width, height);
    brush.noWash();

    drawGoldBorder();
    drawSurroundingFolkBotanicals();
    drawRojakGlassCart();
    drawHeroRojakPlate();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
