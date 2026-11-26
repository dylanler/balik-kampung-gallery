(function () {
  // Scene 090: The Malaysian Open House (Kemeriahan Rumah Terbuka Muhibbah)
  // Style: Super-8 Stacked Home-Movie Film Strip (ref 090.js)

  const C = {
    stock: "#1A171A",
    sprocketLit: "#EFE3C6",
    sprocketEdge: "#9E8466",
    rose: "#BF677F",
    roseLight: "#D9929D",
    skinWarm: "#C27968",
    skinLight: "#DB9B88",
    skinDeep: "#8E5247",
    skinShadow: "#733D39",
    teal: "#416D68",
    deepTeal: "#2A464B",
    twilight: "#2B324C",
    gold: "#D5BD78",
    fairyGlow: "#F4C24C",
    fairyCore: "#FFF4CC",
    emerald: "#2A8562",
    crimson: "#C93B4E",
    cobalt: "#3B5EA8",
    bandung: "#E07D9A",
    cream: "#ECD8AD"
  };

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

  function flat(col, a = 255) {
    brush.noFill();
    brush.noHatch();
    brush.noStroke();
    brush.wash(col, a);
  }

  function mark(col, weight = 1, name = "marker") {
    brush.noFill();
    brush.noWash();
    brush.noHatch();
    brush.set(name, col, weight);
  }

  function shape(pts, curve = 0) {
    brush.beginShape(curve);
    for (const p of pts) brush.vertex(p[0], p[1]);
    brush.endShape(true);
  }

  function oval(x, y, rx, ry) {
    const pts = [];
    for (let i = 0; i < 30; i++) {
      const t = (i * Math.PI * 2) / 30;
      pts.push([x + Math.cos(t) * rx, y + Math.sin(t) * ry]);
    }
    shape(pts, 0);
  }

  function rounded(x, y, w, h, r) {
    const pts = [];
    const corners = [
      [x + w - r, y + r, -90],
      [x + w - r, y + h - r, 0],
      [x + r, y + h - r, 90],
      [x + r, y + r, 180]
    ];
    for (const [cx, cy, a] of corners) {
      for (let j = 0; j <= 6; j++) {
        const t = ((a + (j * 90) / 6) * Math.PI) / 180;
        pts.push([cx + r * Math.cos(t), cy + r * Math.sin(t)]);
      }
    }
    shape(pts, 0);
  }

  // Expressive natural curved-shoulder Super-8 figure (directly honoring ref 090.js's tender warmth!)
  function drawKodachromePerson(x, y, s, tilt, garmentCol, skinCol, hairCol, opts = {}) {
    // Neck
    flat(C.skinShadow);
    rounded(x - 13 * s, y + 24 * s, 26 * s, 36 * s, 7 * s);

    // Natural rounded shoulders & draped festive tunic / baju kurung / cheongsam / kurta
    flat(garmentCol);
    shape([
      [x - 16 * s, y + 46 * s],
      [x - 52 * s, y + 58 * s],
      [x - 74 * s, y + 98 * s],
      [x - 68 * s, y + 188 * s],
      [x + 68 * s, y + 188 * s],
      [x + 74 * s, y + 98 * s],
      [x + 52 * s, y + 58 * s],
      [x + 16 * s, y + 46 * s]
    ], 0.25);

    // Soft Kodachrome teal shadow on right sleeve fold
    flat(C.deepTeal, 72);
    shape([
      [x + 36 * s, y + 66 * s],
      [x + 66 * s, y + 96 * s],
      [x + 68 * s, y + 188 * s],
      [x + 32 * s, y + 188 * s]
    ], 0.2);

    // Traditional garment collar & cultural accents!
    if (opts.kind === "cheongsam") {
      mark(C.gold, 0.42, "marker");
      brush.spline([[x - 14 * s, y + 50 * s], [x + 14 * s, y + 54 * s], [x + 32 * s, y + 76 * s]], 0.4);
      flat(C.gold, 210);
      oval(x + 22 * s, y + 64 * s, 3.5 * s, 2.5 * s);
    } else if (opts.kind === "kurta") {
      mark(C.cream, 0.46, "marker");
      brush.line(x, y + 50 * s, x, y + 114 * s);
      brush.line(x - 14 * s, y + 50 * s, x + 14 * s, y + 50 * s);
    } else if (opts.kind === "kurung") {
      mark(C.gold, 0.34, "marker");
      brush.line(x - 10 * s, y + 52 * s, x, y + 74 * s);
      brush.line(x + 10 * s, y + 52 * s, x, y + 74 * s);
    }

    // Tender laughing head with ears, hairline, curved smiling eyes & warm laugh
    push();
    translate(x, y);
    rotate(tilt);

    if (opts.tudungCol) {
      flat(opts.tudungCol);
      oval(0, 6 * s, 38 * s, 46 * s);
      shape([
        [-37 * s, 8 * s], [37 * s, 8 * s],
        [49 * s, 72 * s], [8 * s, 84 * s], [-48 * s, 72 * s]
      ], 0.35);
    } else {
      flat(hairCol);
      oval(0, -10 * s, 35 * s, 39 * s);
    }

    // Face + subtle ears
    flat(skinCol);
    oval(0, 2 * s, 27 * s, 34 * s);
    if (!opts.tudungCol) {
      oval(-27 * s, 5 * s, 5.5 * s, 9 * s);
      oval(27 * s, 5 * s, 5.5 * s, 9 * s);
    }
    // Warm sunlit cheek highlight
    flat(C.skinLight, 118);
    oval(-8 * s, -2 * s, 14 * s, 20 * s);

    if (!opts.tudungCol) {
      flat(hairCol);
      shape([
        [-29 * s, -4 * s], [-31 * s, -26 * s], [-16 * s, -39 * s],
        [4 * s, -42 * s], [24 * s, -34 * s], [31 * s, -18 * s],
        [28 * s, -4 * s], [16 * s, -18 * s], [-4 * s, -20 * s], [-21 * s, -12 * s]
      ], 0.3);
      if (opts.elder) {
        mark("#D4CBB0", 0.34, "marker");
        brush.spline([[-24 * s, -26 * s], [-6 * s, -34 * s], [14 * s, -30 * s]], 0.5);
        brush.spline([[-21 * s, -20 * s], [-4 * s, -27 * s], [12 * s, -24 * s]], 0.5);
      }
    }

    // Curved joyful smiling eyes & warm open laugh
    mark(C.deepTeal, 0.32, "pen");
    brush.spline([[-17 * s, -4 * s], [-11 * s, -8.5 * s], [-5 * s, -4 * s]], 0.65);
    brush.spline([[5 * s, -4 * s], [11 * s, -8.5 * s], [17 * s, -4 * s]], 0.65);

    flat("#6E3645");
    oval(0, 17 * s, 13 * s, 10 * s);
    flat("#EBD5B8");
    shape([[-10 * s, 12 * s], [10 * s, 12 * s], [8 * s, 17 * s], [-8 * s, 17 * s]]);
    pop();
  }

  // Expressive raised waving hand with 5 articulated fingers (homage to ref 090.js!)
  function drawWavingHand(x, y, s, rotDeg, skinCol) {
    push();
    translate(x, y);
    rotate(rotDeg);
    flat(skinCol);
    shape([
      [-10 * s, 38 * s], [-14 * s, 12 * s], [-24 * s, -4 * s], [-18 * s, -8 * s], [-11 * s, 3 * s],
      [-12 * s, -22 * s], [-6 * s, -23 * s], [-4 * s, -2 * s],
      [-1 * s, -26 * s], [5 * s, -25 * s], [4 * s, -2 * s],
      [9 * s, -22 * s], [15 * s, -19 * s], [11 * s, 2 * s],
      [18 * s, -11 * s], [23 * s, -6 * s], [14 * s, 14 * s], [12 * s, 38 * s]
    ], 0.25);
    pop();
  }

  function drawFairyLightGarland(w, yLeft, yMid, yRight, count = 11) {
    mark("#4F453E", 0.25, "pen");
    brush.spline([[6, yLeft], [w * 0.5, yMid], [w - 6, yRight]], 0.55);
    for (let i = 1; i < count; i++) {
      const t = i / count;
      const gx = lerp(18, w - 18, t);
      const gy = lerp(yLeft, yRight, t) + sin(t * 180) * (yMid - (yLeft + yRight) * 0.5);
      flat(C.fairyGlow, 118); oval(gx, gy + 5, 16, 16);
      flat(C.fairyCore, 240); oval(gx, gy + 5, 5.5, 6.5);
    }
  }

  function finishSuper8Emulsion(W, H) {
    for (let i = 0; i < 155; i++) {
      const x = random(8, W - 8);
      const y = random(8, H - 8);
      const ink = i % 3 === 0 ? "#E9CE9A" : i % 3 === 1 ? "#8A5B6B" : "#567A72";
      mark(ink, random(0.14, 0.34), "spray");
      brush.line(x, y, x + random(1.5, 5.5), y + random(-1, 1));
    }
    for (let j = 0; j < 3; j++) {
      mark("#9E7A5D", 0.5 + j * 0.12, "spray");
      brush.line(8, 8 + j * 3, W - 8, 8 + j * 3);
      brush.line(9 + j * 3, 12, 9 + j * 3, H - 12);
      brush.line(W - 9 - j * 3, 12, W - 9 - j * 3, H - 12);
      brush.line(12, H - 9 - j * 2, W - 12, H - 9 - j * 2);
    }
    brush.noWash();
  }

  // FRAME 1 (Top): Multicultural neighbors greeting joyfully at the wide-open suburban gate!
  function drawFrame1Greeting(X, Y, W, H) {
    push();
    translate(X, Y);
    brush.clip([4, 4, W - 4, H - 4]);

    flat("#C8B488"); rounded(0, 0, W, H, 18);
    flat("#9DB09D", 168); brush.rect(0, 0, W, 118, "corner");
    flat(C.teal, 165);
    for (let i = 0; i < 12; i++) oval(28 + i * 74, 72 + random(-18, 22), random(36, 62), random(26, 44));

    // Sunlit suburban porch facade & terracotta pitched roof
    flat("#D4BC88"); brush.rect(128, 62, 596, 148, "corner");
    flat("#7A4942", 220); shape([[84, 68], [156, 20], [696, 20], [768, 68]]);

    // Wide-open Malaysian wrought-iron front gates swung open left & right
    mark("#3B3234", 0.62, "marker");
    brush.rect(20, 96, 134, 168, "corner");
    for (let gx = 42; gx < 150; gx += 22) brush.line(gx, 96, gx, 264);
    brush.rect(W - 154, 96, 134, 168, "corner");
    for (let gx = W - 132; gx < W - 24; gx += 22) brush.line(gx, 96, gx, 264);

    // Porch concrete apron
    flat("#B99F6E"); brush.rect(0, 212, W, 120, "corner");
    drawFairyLightGarland(W, 36, 66, 36, 11);

    // Expressive multicultural Malaysian neighbors greeting warmly!
    drawKodachromePerson(214, 136, 0.96, 8, C.emerald, C.skinWarm, "#362C2C", { tudungCol: "#226E51", kind: "kurung" });
    drawWavingHand(304, 186, 0.85, 22, C.skinWarm);

    drawKodachromePerson(426, 132, 1.0, -7, C.crimson, C.skinLight, "#3A2C2E", { kind: "cheongsam" });
    // Festive woven hamper of mandarin oranges & kuih carried warmly in front
    flat("#C88E42"); rounded(376, 250, 102, 58, 12);
    flat("#E89232", 240); oval(404, 246, 16, 15); oval(432, 244, 16, 15); oval(454, 248, 14, 14);
    flat(C.crimson, 220); shape([[420, 250], [434, 250], [434, 308], [420, 308]]);

    drawKodachromePerson(638, 128, 1.02, -9, C.cobalt, C.skinDeep, "#2C2428", { kind: "kurta" });
    drawWavingHand(542, 174, 0.88, -24, C.skinDeep);

    finishSuper8Emulsion(W, H);
    brush.noClip();
    pop();
  }

  // FRAME 2 (Middle): Laughing multi-generational family & hands serving lemang, rendang, satay & sirap bandung!
  function drawFrame2Feast(X, Y, W, H) {
    push();
    translate(X, Y);
    brush.clip([4, 4, W - 4, H - 4]);

    flat("#8A5B63"); rounded(0, 0, W, H, 18);
    flat(C.teal, 145); brush.rect(0, 0, W, 168, "corner");
    drawFairyLightGarland(W, 24, 52, 26, 10);

    // Three joyful multi-generational relatives behind the buffet (including smiling silver-haired elder!)
    drawKodachromePerson(155, 86, 0.86, 11, C.emerald, C.skinWarm, "#362C2C", { tudungCol: "#247254", kind: "kurung" });
    drawKodachromePerson(420, 80, 0.84, 5, C.gold, C.skinDeep, "#2E2528", { kind: "kurta" });
    drawKodachromePerson(682, 86, 0.88, -12, C.rose, C.skinLight, "#6B6862", { elder: true });

    // Festive cloth-draped Open House buffet table
    flat("#DECBA2"); shape([[10, 188], [W - 10, 188], [W + 10, H + 4], [-10, H + 4]]);
    flat(C.crimson, 148); shape([[10, 188], [W - 10, 188], [W - 8, 208], [8, 208]]);

    // DISH 1 (Left): Banana leaf platter of Lemang discs & rich caramelized Beef Rendang!
    flat("#3A7848"); oval(186, 260, 102, 37);
    for (let i = 0; i < 5; i++) {
      const lx = 118 + i * 24;
      const ly = 250 + (i % 2) * 14;
      flat("#2A5E36"); oval(lx, ly, 16, 12);
      flat("#F2E6C8"); oval(lx, ly, 12.5, 9);
    }
    flat("#5E2A16"); oval(232, 256, 44, 22);
    flat("#8A3E1C", 215); oval(228, 252, 28, 14);

    // DISH 2 (Center): Silver chafing tray of Malaysian Satay skewers, ketupat cubes & peanut kuah!
    flat("#C8C2B4"); rounded(326, 224, 186, 70, 12);
    flat("#EFE4CA"); rounded(336, 232, 166, 54, 8);
    for (let s = 0; s < 6; s++) {
      const sx1 = 348 + s * 22, sy1 = 278;
      const sx2 = sx1 + 26, sy2 = 236;
      mark("#B89458", 0.35, "pen"); brush.line(sx1 - 8, sy1 + 10, sx2 + 4, sy2 - 4);
      mark("#A64C1E", 1.18, "marker"); brush.line(sx1, sy1, sx2, sy2);
    }
    flat("#B85822"); oval(472, 258, 21, 14);

    // DISH 3 (Right): Gleaming tall glass dispenser & cups of icy pink Sirap Bandung & Teh Tarik!
    flat("#DFD8CA", 225); rounded(596, 152, 78, 120, 14);
    flat(C.bandung, 235); rounded(602, 174, 66, 92, 10);
    flat("#F7DCE4", 195); brush.rect(612, 182, 14, 12, "corner"); brush.rect(636, 188, 14, 12, "corner");
    flat(C.bandung, 240); rounded(702, 218, 32, 54, 5);
    flat("#C98242", 240); rounded(746, 222, 32, 50, 5);
    flat("#F7EFE0", 230); oval(762, 224, 15, 5);

    // Warm organic reaching hands passing plates & pouring drinks from both sides (ref 090.js curved forearms!)
    flat(C.skinWarm);
    shape([[8, 224], [64, 226], [104, 238], [116, 248], [102, 256], [56, 250], [8, 246]], 0.35);
    oval(106, 247, 16, 9);
    flat(C.skinLight);
    shape([[844, 226], [776, 230], [728, 242], [716, 252], [734, 260], [788, 254], [844, 250]], 0.35);
    oval(726, 251, 16, 9);
    flat(C.skinDeep);
    shape([[292, 194], [344, 228], [332, 242], [278, 210]], 0.35);
    oval(338, 235, 13, 8);

    finishSuper8Emulsion(W, H);
    brush.noClip();
    pop();
  }

  // FRAME 3 (Bottom): Wide twilight open-house porch & glowing fairy-light canopy!
  function drawFrame3TwilightCanopy(X, Y, W, H) {
    push();
    translate(X, Y);
    brush.clip([4, 4, W - 4, H - 4]);

    // Soft coral-violet & deep Malaysian twilight dusk sky
    flat(C.twilight); rounded(0, 0, W, H, 18);
    flat("#5A4A62", 185); brush.rect(0, 74, W, 118, "corner");
    flat("#B06D78", 135); brush.rect(0, 132, W, 74, "corner");

    // Natural silhouetted Malaysian coconut palm fronds framing left & right twilight sky!
    mark("#1B2832", 0.9, "marker");
    brush.spline([[24, 255], [38, 172], [52, 108]], 0.45);
    brush.spline([[W - 26, 255], [W - 42, 170], [W - 56, 108]], 0.45);
    for (const [px, py, dir] of [[52, 108, 1], [W - 56, 108, -1]]) {
      for (const a of [-145, -110, -55, -18, 22]) {
        const aa = dir === 1 ? a : 180 - a;
        brush.spline([
          [px, py],
          [px + cos(aa) * 44, py + sin(aa) * 44],
          [px + cos(aa) * 82, py + sin(aa) * 82 + 22]
        ], 0.5);
      }
    }

    // Illuminated rented white Open House canopy (khemah) glowing warmly against dusk sky!
    flat("#E5D5B2", 240);
    shape([[102, 118], [426, 48], [750, 118], [734, 134], [118, 134]], 0.05);
    // Warm golden ambient glow pooling underneath the canopy
    flat("#DFAD4E", 118); brush.rect(118, 132, 616, 134, "corner");
    mark("#8C7A64", 0.55, "pen");
    brush.line(124, 126, 124, 288);
    brush.line(426, 128, 426, 268);
    brush.line(728, 126, 728, 288);

    // Evening porch lawn in faded teal-olive Kodachrome shadow
    flat("#3A524C"); brush.rect(0, 234, W, 98, "corner");

    // Glowing golden fairy-light garlands crisscrossing the twilight canopy
    drawFairyLightGarland(W, 56, 124, 58, 13);
    drawFairyLightGarland(W, 118, 152, 118, 12);

    // Round open-house tables & iconic red plastic chairs
    for (const tx of [258, 594]) {
      flat("#EADCB8", 240); oval(tx, 250, 78, 18);
      flat("#C9B38A", 225); brush.rect(tx - 64, 250, 128, 56, "corner");
      flat(C.crimson, 238);
      rounded(tx - 104, 236, 32, 64, 7);
      rounded(tx + 72, 236, 32, 64, 7);
    }

    // Joyful multicultural Malaysian silhouettes gathered around the twilight feast with curved natural forms!
    const guests = [
      [168, 198, C.emerald, true],
      [232, 192, C.cobalt, false],
      [310, 196, C.crimson, false],
      [376, 204, C.gold, false],
      [500, 196, C.crimson, true],
      [570, 190, C.emerald, false],
      [646, 196, C.cobalt, false],
      [708, 202, "#D47A3A", false]
    ];
    for (const [gx, gy, shirtCol, tudung] of guests) {
      flat(shirtCol, 248);
      shape([
        [gx - 18, gy + 16], [gx + 18, gy + 16],
        [gx + 29, gy + 36], [gx + 26, gy + 78],
        [gx - 26, gy + 78], [gx - 29, gy + 36]
      ], 0.3);
      if (tudung) {
        flat(shirtCol, 255); oval(gx, gy + 3, 17, 20);
      } else {
        flat("#32282B", 245); oval(gx, gy - 3, 14, 15);
      }
      flat(C.skinWarm, 245); oval(gx, gy + 1, 12, 14);
    }

    finishSuper8Emulsion(W, H);
    brush.noClip();
    pop();
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(9010);
    noiseSeed(9010);

    // 1. Dark archival film-stock full border (#1A171A)
    background(C.stock);
    flat(C.stock); brush.rect(0, 0, 1200, 1200, "corner");

    flat("#252025"); rounded(66, 18, 1068, 1164, 18);
    flat("#1D191E"); rounded(80, 26, 1040, 1148, 14);
    flat("#2D2528", 165); rounded(94, 34, 96, 1132, 10);

    // 2. Vertical column of rounded cream-lit sprocket holes down the left edge!
    for (let i = 0; i < 21; i++) {
      const sy = 52 + i * 53;
      flat(C.sprocketEdge); rounded(114, sy, 52, 35, 8);
      flat(C.sprocketLit); rounded(116, sy + 2, 48, 31, 7);
      mark("#B89C7A", 0.24, "marker");
      brush.line(120, sy + 35, 160, sy + 35);
    }

    // 3. THREE stacked rounded-corner Super-8 frames!
    const FX = 228, FW = 852, FH = 332;
    drawFrame1Greeting(FX, 56, FW, FH);
    drawFrame2Feast(FX, 434, FW, FH);
    drawFrame3TwilightCanopy(FX, 812, FW, FH);

    // Emulsion registration notches between frames
    for (const ry of [404, 782, 1154]) {
      flat("#C49860", 165);
      brush.rect(252, ry, 22, 4, "corner");
      brush.rect(284, ry, 6, 4, "corner");
      brush.rect(300, ry, 10, 4, "corner");
      brush.rect(1038, ry, 18, 4, "corner");
    }

    // 4. Warm nostalgic glowing amber-orange Kodachrome light leak blooming organically across lower-right corner!
    flat("#C84E1A", 42); oval(1062, 1085, 225, 275);
    flat("#E87628", 55); oval(1078, 1098, 165, 215);
    flat("#F7A642", 68); oval(1092, 1112, 112, 152);
    flat("#FFD87A", 75); oval(1105, 1124, 64, 92);
    brush.noWash();

    // Soft grainy orange emulsion light-leak dust scattering along right edge of Frame 3
    for (let i = 0; i < 95; i++) {
      const lx = random(915, 1118);
      const ly = random(822, 1168);
      const d = dist(lx, ly, 1112, 1135);
      if (d > 295) continue;
      mark(d < 140 ? "#FFD274" : "#E87A30", random(0.25, 0.72), "spray");
      brush.line(lx, ly, lx + random(-8, 8), ly + random(-8, 8));
    }

    // Subtle archival projector vertical handling scratches
    mark("#8C735B", 0.16, "pen");
    brush.line(212, 95, 213, 560);
    brush.line(1062, 410, 1063, 745);
    brush.line(216, 865, 217, 1130);

    resetBrush();
    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
