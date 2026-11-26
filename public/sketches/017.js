(function () {
  // Scene 017: Wau Bulan Soaring Over Padi Fields
  // Style: Illuminated Folk-Art Fraktur Emblem (inspired by BrushArena ref 045.js)

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(1745);
    noiseSeed(1745);

    const SAP = "#4b8e44";
    const VERM = "#d93832";
    const PRUS = "#2e7cc2";
    const PRUS_D = "#1a4674";
    const OCHRE = "#f2be32";
    const INK = "#2a2018";

    // ---------- 1. AGED CERTIFICATE PARCHMENT + WARM FOXING STAINS ----------
    background("#f3e6c8");

    brush.noFill();
    brush.noWash();
    brush.set("spray", "#c9a05a", 2.8);
    for (let i = 0; i < 85; i++) {
      const edge = floor(random(4));
      let x, y;
      if (edge === 0) { x = random(85); y = random(height); }
      else if (edge === 1) { x = random(width - 85, width); y = random(height); }
      else if (edge === 2) { x = random(width); y = random(85); }
      else { x = random(width); y = random(height - 85, height); }
      brush.circle(x, y, random(10, 62), 0.9);
    }
    brush.set("spray", "#b8894a", 2.0);
    for (let i = 0; i < 48; i++) {
      const edge = floor(random(4));
      let x, y;
      if (edge === 0) { x = random(65); y = random(height); }
      else if (edge === 1) { x = random(width - 65, width); y = random(height); }
      else if (edge === 2) { x = random(width); y = random(65); }
      else { x = random(width); y = random(height - 65, height); }
      brush.circle(x, y, random(8, 42), 0.9);
    }
    brush.noStroke();

    brush.wiggle(1.05);

    // ---------- 2. ILLUMINATED CERTIFICATE RULED & DOTTED BORDERS ----------
    brush.set("rotring", PRUS_D, 1.15);
    brush.rect(58, 58, 1084, 1084);
    brush.set("rotring", VERM, 1.05);
    brush.rect(76, 76, 1048, 1048);

    brush.set("pen", SAP, 1.05);
    for (let x = 98; x <= 1102; x += 22) {
      brush.circle(x, 94, 2.5, 0.5);
      brush.circle(x, 1106, 2.5, 0.5);
    }
    for (let y = 98; y <= 1102; y += 22) {
      brush.circle(94, y, 2.5, 0.5);
      brush.circle(1106, y, 2.5, 0.5);
    }
    brush.noStroke();

    // ---------- 3. RADIANT OCHRE SUN DISC & SCALLOPED FOLK CLOUDS ----------
    brush.fill(OCHRE, 115);
    brush.fillBleed(0.2, "out");
    brush.fillTexture(0.35, 0.2);
    brush.noStroke();
    brush.circle(600, 224, 92, 0.35);
    brush.noFill();

    brush.set("pen", OCHRE, 1.1);
    for (let i = 0; i < 20; i++) {
      const a = i * 18;
      const r0 = 102, r1 = i % 2 === 0 ? 156 : 130;
      brush.line(600 + cos(a) * r0, 224 + sin(a) * r0, 600 + cos(a) * r1, 224 + sin(a) * r1);
    }

    const drawFolkCloud = (cx, cy, s) => {
      push();
      translate(cx, cy);
      scale(s, 1);
      brush.fill(PRUS, 95);
      brush.fillBleed(0.18, "out");
      brush.fillTexture(0.3, 0.2);
      brush.set("pen", PRUS_D, 1.0);
      brush.beginShape(0.6);
      brush.vertex(-98, 18); brush.vertex(-84, -18); brush.vertex(-48, -12);
      brush.vertex(-24, -42); brush.vertex(16, -36); brush.vertex(48, -10);
      brush.vertex(88, -14); brush.vertex(98, 18);
      brush.endShape(true);
      brush.noFill();
      brush.noStroke();
      pop();
    };
    drawFolkCloud(236, 206, 1);
    drawFolkCloud(964, 206, -1);

    // ---------- 4. MAJESTIC HERALDIC KELANTANESE WAU BULAN (EXQUISITE SOBEK FILIGREE!) ----------
    const drawWauBulan = (cx, cy) => {
      push();
      translate(cx, cy);

      // Draw full continuous symmetrical polygon (avoids ugly doubled seam line down center!)
      const buildFullSym = (halfPts) => {
        const right = halfPts.map(([x, y]) => [x, y]);
        const left = halfPts.slice(1, halfPts.length - 1).reverse().map(([x, y]) => [-x, y]);
        return right.concat(left);
      };

      const fillFull = (pts, col, alpha, bleed = 0.14, strokeW = 1.25) => {
        brush.fill(col, alpha);
        brush.fillBleed(bleed, "out");
        brush.fillTexture(0.35, 0.22);
        if (strokeW > 0) brush.set("pen", INK, strokeW);
        else brush.noStroke();
        brush.beginShape(0.45);
        for (const [x, y] of pts) brush.vertex(x, y);
        brush.endShape(true);
        brush.noFill();
        brush.noStroke();
      };

      const fillSymPair = (pts, col, alpha, bleed = 0.12, strokeW = 1.0) => {
        for (const s of [1, -1]) {
          brush.fill(col, alpha);
          brush.fillBleed(bleed, "out");
          brush.fillTexture(0.35, 0.22);
          if (strokeW > 0) brush.set("pen", INK, strokeW);
          else brush.noStroke();
          brush.beginShape(0.45);
          for (const [x, y] of pts) brush.vertex(x * s, y);
          brush.endShape(true);
          brush.noFill();
          brush.noStroke();
        }
      };

      // A. Grand Sweeping Upper Wings (Sayap) — graceful upturned tips in rich Vermilion!
      const wingsFull = buildFullSym([
        [0, -148], [52, -134], [150, -144], [258, -172], [344, -214], [372, -184],
        [330, -104], [252, -42], [148, -18], [52, -8], [0, -10]
      ]);
      fillFull(wingsFull, VERM, 185, 0.14, 1.35);

      // Prussian Cobalt Inner Wing Field
      fillSymPair([
        [22, -112], [124, -120], [234, -146], [308, -170], [276, -104],
        [202, -58], [112, -38], [26, -32]
      ], PRUS, 175, 0.12, 1.05);

      // Golden-Ochre Scalloped Sobek Paper-Cut Panel inside each wing!
      fillSymPair([
        [44, -96], [134, -102], [218, -122], [256, -130], [214, -84], [128, -60], [48, -52]
      ], OCHRE, 200, 0.1, 0.95);

      // Intricate Symmetrical Sobek Floral Rosettes & Scrolling Vines inside wings!
      for (const s of [1, -1]) {
        // Delicate white/cream floral cutout petals & emerald leaf buds
        for (let i = 0; i < 4; i++) {
          const fx = (80 + i * 48) * s, fy = -76 - i * 11;
          const r = 13 - i * 1.4;
          brush.fill(i % 2 === 0 ? SAP : VERM, 195);
          brush.set("pen", INK, 0.85);
          brush.circle(fx, fy, r, 0.45);
          brush.fill("#f7edd4", 220);
          brush.noStroke();
          brush.circle(fx, fy, r * 0.42, 0.35);
          brush.noFill();
        }
        // Flowing Sobek vine scroll line linking wing medallions
        brush.set("rotring", INK, 0.72);
        brush.spline([[48 * s, -72], [104 * s, -94], [160 * s, -78], [216 * s, -110], [278 * s, -144]], 0.55);
        brush.noStroke();
      }

      // B. Graceful Hourglass Waist (Pinggang) in Sap Emerald & Ochre Star Jewel
      fillFull([
        [-38, -22], [38, -22], [50, 56], [-50, 56]
      ], SAP, 185, 0.12, 1.3);
      fillFull([[0, -14], [28, 17], [0, 48], [-28, 17]], OCHRE, 215, 0.08, 1.0);
      fillFull([[0, 2], [12, 17], [0, 32], [-12, 17]], VERM, 215, 0.08, 0.85);

      // C. Iconic Grand Sweeping Crescent-Moon Tail (Ekor Bulan)!
      const crescentFull = buildFullSym([
        [0, 50], [52, 54], [130, 68], [208, 44], [262, 0], [282, -32],
        [278, 38], [234, 118], [158, 178], [68, 210], [0, 214]
      ]);
      fillFull(crescentFull, PRUS_D, 185, 0.14, 1.35);

      // Luminous Golden-Ochre Crescent Band
      const crescentGold = buildFullSym([
        [0, 72], [62, 76], [142, 82], [212, 50], [244, 16],
        [222, 88], [150, 148], [68, 178], [0, 182]
      ]);
      fillFull(crescentGold, OCHRE, 198, 0.12, 1.05);

      // Vermilion Sobek Scalloped Floral Belly inside Crescent
      const crescentVerm = buildFullSym([
        [0, 96], [62, 102], [126, 102], [174, 82], [138, 134], [66, 158], [0, 160]
      ]);
      fillFull(crescentVerm, VERM, 182, 0.1, 0.95);

      // Ornate Symmetrical Floral Medallions & Scalloped Petals along Crescent Moon!
      // Central 6-petal Bunga Raya rosette on crescent belly
      for (let k = 0; k < 6; k++) {
        const a = k * 60;
        brush.fill(OCHRE, 215);
        brush.set("pen", INK, 0.78);
        brush.circle(cos(a) * 16, 128 + sin(a) * 16, 10, 0.4);
      }
      brush.fill(SAP, 225);
      brush.circle(0, 128, 11, 0.4);
      brush.noFill();
      brush.noStroke();

      for (const s of [1, -1]) {
        brush.fill(SAP, 195);
        brush.set("pen", INK, 0.9);
        brush.circle(84 * s, 128, 16, 0.45);
        brush.circle(154 * s, 96, 12, 0.45);
        brush.circle(208 * s, 54, 9, 0.45);
        brush.fill("#f7edd4", 225);
        brush.noStroke();
        brush.circle(84 * s, 128, 7, 0.35);
        brush.circle(154 * s, 96, 5, 0.35);
        brush.noFill();
        // Delicate Sobek filigree curve along crescent horns
        brush.set("rotring", INK, 0.72);
        brush.spline([[24 * s, 130], [84 * s, 146], [154 * s, 114], [220 * s, 60], [254 * s, 4]], 0.55);
        brush.noStroke();
      }

      // D. Ornate Crown Head Finial (Kepala) & Humming Bamboo Bow (Busur)
      fillFull([[0, -226], [30, -176], [20, -142], [-20, -142], [-30, -176]], VERM, 190, 0.12, 1.25);
      fillFull([[0, -200], [12, -174], [0, -152], [-12, -174]], OCHRE, 220, 0.08, 0.85);

      // Fine central bamboo spine & twin curving humming Busur whiskers
      brush.set("pen", INK, 1.3);
      brush.line(0, -234, 0, 214);
      brush.set("rotring", INK, 0.9);
      brush.spline([[-126, -186], [-60, -214], [0, -198], [60, -214], [126, -186]], 0.55);

      // Fluttering Festive Tissue-Paper Tassels hanging gracefully from Wingtips & Crescent Horns!
      for (const s of [1, -1]) {
        for (const [tx, ty] of [[360 * s, -182], [272 * s, -4]]) {
          brush.set("pen", VERM, 1.25);
          brush.spline([[tx, ty], [tx + s * 14, ty + 34], [tx + s * 5, ty + 68]], 0.5);
          brush.set("pen", OCHRE, 1.15);
          brush.spline([[tx, ty], [tx - s * 4, ty + 38], [tx + s * 9, ty + 74]], 0.5);
          brush.set("pen", PRUS, 1.0);
          brush.spline([[tx, ty], [tx + s * 6, ty + 30], [tx - s * 5, ty + 62]], 0.5);
        }
      }

      // Taut fine kite string sweeping gracefully down to the paddy fields!
      brush.set("rotring", INK, 0.78);
      brush.spline([[0, 22], [44, 126], [126, 250], [238, 368]], 0.5);
      brush.noStroke();
      pop();
    };

    drawWauBulan(600, 422);

    // ---------- 5. FLANKING HIBISCUS VINES & KELANTAN COASTAL BIRDS ----------
    const drawSideFlora = (s) => {
      const cx = 600;
      brush.set("pen", INK, 1.2);
      brush.spline([
        [cx + s * 432, 760], [cx + s * 456, 635], [cx + s * 424, 518], [cx + s * 372, 438]
      ], 0.55);

      brush.fill(SAP, 175);
      brush.fillBleed(0.15, "out");
      brush.set("pen", INK, 0.95);
      for (let i = 0; i < 4; i++) {
        const lx = cx + s * (438 - i * 16), ly = 710 - i * 68;
        brush.beginShape(0.5);
        brush.vertex(lx, ly); brush.vertex(lx - s * 38, ly - 18);
        brush.vertex(lx - s * 58, ly + 4); brush.vertex(lx - s * 28, ly + 18);
        brush.endShape(true);
      }
      brush.noFill();
      brush.noStroke();

      // Bunga Raya (Malaysian Hibiscus) folk bloom
      push();
      translate(cx + s * 398, 650);
      for (let k = 0; k < 5; k++) {
        const a = k * 72 - 90;
        brush.fill(VERM, 185);
        brush.set("pen", INK, 0.95);
        brush.circle(cos(a) * 21, sin(a) * 21, 17.5, 0.52);
      }
      brush.fill(OCHRE, 225);
      brush.circle(0, 0, 10.5, 0.4);
      brush.noFill();
      brush.noStroke();
      pop();

      // Kelantan folk bird perched facing inward toward the soaring kite
      push();
      translate(cx + s * 374, 540);
      scale(-s, 1);
      brush.fill(OCHRE, 185);
      brush.fillBleed(0.15, "out");
      brush.set("pen", INK, 1.15);
      brush.beginShape(0.55);
      brush.vertex(-34, 12); brush.vertex(-10, -20); brush.vertex(18, -24);
      brush.vertex(38, -4); brush.vertex(28, 18); brush.vertex(-6, 26);
      brush.endShape(true);
      brush.fill(PRUS, 175);
      brush.beginShape(0.55);
      brush.vertex(-4, -14); brush.vertex(16, -42); brush.vertex(28, -16); brush.vertex(4, -6);
      brush.endShape(true);
      brush.noFill();
      brush.set("pen", SAP, 1.15);
      brush.line(-34, 12, -66, 4);
      brush.line(-34, 15, -64, 19);
      brush.set("pen", INK, 1.15);
      brush.line(38, -4, 52, -2);
      brush.noStroke();
      brush.fill(INK, 235);
      brush.circle(24, -10, 4.2, 0.35);
      brush.noFill();
      pop();
    };
    drawSideFlora(1);
    drawSideFlora(-1);

    // ---------- 6. SYMMETRICAL KELANTAN BENDANG PADI FIELDS, PONDOKS & TINY PALMS ----------
    brush.fill(SAP, 148);
    brush.fillBleed(0.18, "out");
    brush.set("pen", INK, 1.05);
    brush.beginShape(0.45);
    brush.vertex(118, 762); brush.vertex(280, 736); brush.vertex(470, 754);
    brush.vertex(600, 740); brush.vertex(730, 754); brush.vertex(920, 736);
    brush.vertex(1082, 762); brush.vertex(1082, 816); brush.vertex(118, 816);
    brush.endShape(true);
    brush.noFill();

    brush.fill(OCHRE, 158);
    brush.fillBleed(0.16, "out");
    brush.set("pen", INK, 0.95);
    brush.beginShape(0.35);
    brush.vertex(118, 790); brush.vertex(360, 772); brush.vertex(600, 786);
    brush.vertex(840, 772); brush.vertex(1082, 790); brush.vertex(1082, 822); brush.vertex(118, 822);
    brush.endShape(true);
    brush.noFill();

    // Twin wooden pondok huts + tiny graceful coconut palms along the bendang dike!
    for (const [hx, ps] of [[272, -1], [928, 1]]) {
      brush.fill(VERM, 178);
      brush.set("pen", INK, 1.05);
      brush.polygon([[hx - 34, 744], [hx, 716], [hx + 34, 744]]);
      brush.noFill();
      brush.set("pen", INK, 1.05);
      brush.line(hx - 20, 744, hx - 20, 774);
      brush.line(hx + 20, 744, hx + 20, 774);
      brush.line(hx - 24, 760, hx + 24, 760);
      // Tiny slender bendang palm beside pondok
      const px = hx + ps * 66;
      brush.set("pen", INK, 1.15);
      brush.spline([[px, 764], [px + ps * 6, 728], [px + ps * 14, 696]], 0.45);
      brush.set("pen", SAP, 1.15);
      for (const ang of [-155, -110, -65, -20, 20]) {
        brush.spline([
          [px + ps * 14, 696],
          [px + ps * 14 + cos(ang) * 18, 696 + sin(ang) * 14 - 4],
          [px + ps * 14 + cos(ang) * 32, 696 + sin(ang) * 18 + 10]
        ], 0.5);
      }
    }
    // Swaying golden rice ears across paddy ridge
    brush.set("pen", INK, 0.72);
    for (let x = 142; x <= 1058; x += 22) {
      brush.spline([[x, 816], [x + 4, 796], [x + 12, 785]], 0.5);
    }
    brush.noStroke();

    // ---------- 7. ILLUMINATED FRAKTUR / JAWI ORNAMENTAL CALLIGRAPHY CARTOUCHE! ----------
    // Rich varied gothic vertical nib strokes + graceful Jawi curves + crimson initials (ZERO text()!)
    push();
    translate(600, 956);
    brush.set("rotring", PRUS_D, 1.15);
    brush.rect(-364, -96, 728, 192);
    brush.set("rotring", VERM, 1.05);
    brush.rect(-350, -82, 700, 164);

    // Ornate Illuminated Initial Squares at Left & Right Ends
    for (const s of [-1, 1]) {
      const ix = s < 0 ? -328 : 280;
      brush.fill(VERM, 165);
      brush.fillBleed(0.14, "out");
      brush.set("pen", INK, 0.95);
      brush.rect(ix, -56, 48, 52);
      brush.fill(OCHRE, 195);
      brush.circle(ix + 24, -30, 15, 0.45);
      brush.fill(PRUS_D, 210);
      brush.noStroke();
      brush.circle(ix + 24, -30, 6, 0.35);
      brush.noFill();
    }

    // Authentic varied Fraktur/Jawi-inspired calligraphic manuscript script rows!
    const drawCalligWord = (x0, y0, len) => {
      let x = x0;
      brush.set("pen", INK, 1.18);
      // Flowing baseline ribbon connecting Jawi/Fraktur strokes
      const basePts = [[x, y0 + 8]];
      const strokes = floor(len / 15);
      for (let i = 0; i < strokes; i++) {
        const sx = x + i * 14 + random(-1.5, 1.5);
        const kind = (i + floor(x0)) % 5;
        if (kind === 0) {
          // Tall vertical Alif / gothic ascender with diamond foot
          brush.line(sx, y0 - 18, sx + 1, y0 + 10);
          brush.line(sx - 4, y0 - 15, sx + 4, y0 - 18);
        } else if (kind === 1) {
          // Sweeping Jawi Wau / curved descender loop
          brush.spline([[sx, y0 - 6], [sx + 7, y0 - 10], [sx + 8, y0 + 2], [sx - 2, y0 + 14], [sx - 9, y0 + 17]], 0.55);
        } else if (kind === 2) {
          // Double Fraktur minims with hairline serifs
          brush.line(sx, y0 - 9, sx, y0 + 9);
          brush.line(sx + 7, y0 - 9, sx + 7, y0 + 9);
          brush.line(sx - 2, y0 - 9, sx + 9, y0 - 10);
        } else if (kind === 3) {
          // Graceful sweeping Nun bowl curve
          brush.spline([[sx - 2, y0 - 4], [sx + 2, y0 + 11], [sx + 11, y0 + 9], [sx + 13, y0 - 3]], 0.55);
        } else {
          // Gothic arch letter
          brush.spline([[sx, y0 + 9], [sx, y0 - 10], [sx + 8, y0 - 10], [sx + 9, y0 + 9]], 0.35);
        }
        basePts.push([sx + 5, y0 + 8 + random(-2, 2)]);
        // Traditional crimson diacritic dot above or below!
        if (kind === 3 || (kind === 1 && random() > 0.45)) {
          brush.noStroke();
          brush.fill(VERM, 210);
          brush.circle(sx + 5, kind === 3 ? y0 - 11 : y0 + 16, 3.0, 0.35);
          brush.noFill();
          brush.set("pen", INK, 1.18);
        }
      }
      if (basePts.length >= 3) {
        brush.set("rotring", INK, 0.72);
        brush.spline(basePts, 0.45);
      }
    };

    // Row 1 (between illuminated initials)
    drawCalligWord(-260, -34, 95);
    drawCalligWord(-145, -34, 125);
    drawCalligWord(5, -34, 110);
    drawCalligWord(135, -34, 125);

    // Row 2 (full flowing manuscript line)
    drawCalligWord(-310, 12, 130);
    drawCalligWord(-158, 12, 145);
    drawCalligWord(12, 12, 135);
    drawCalligWord(170, 12, 135);

    // Row 3 (centered closing colophon with flanking floral flourishes!)
    drawCalligWord(-205, 52, 120);
    drawCalligWord(-58, 52, 118);
    drawCalligWord(85, 52, 120);
    for (const s of [-1, 1]) {
      brush.set("pen", SAP, 1.0);
      brush.spline([[s * 232, 52], [s * 266, 44], [s * 296, 54], [s * 274, 62]], 0.55);
      brush.noStroke();
    }
    pop();

    // ---------- 8. FOUR CORNER ILLUMINATED ROSETTES ----------
    for (const [rx, ry] of [[132, 132], [1068, 132], [132, 1068], [1068, 1068]]) {
      brush.fill(VERM, 165);
      brush.fillBleed(0.15, "out");
      brush.set("pen", INK, 0.9);
      brush.circle(rx, ry, 28, 0.52);
      brush.fill(OCHRE, 190);
      brush.circle(rx, ry, 14.5, 0.48);
      brush.fill(PRUS_D, 200);
      brush.noStroke();
      brush.circle(rx, ry, 5.8, 0.35);
      brush.noFill();
    }

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
