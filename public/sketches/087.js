(function () {
  // Scene 087: Drawing Morning Deepavali Kolam (Melukis Kolam Pagi Deepavali)
  // Style: Klimt Secession Gilded Tessera Mandala (ref 051.js)

  const INK = "#39251E";
  const SEPIA = "#60402B";
  const GOLD = "#F4B424";
  const PALE_GOLD = "#F0D99C";
  const MAGENTA = "#D92B7A";
  const ROSE = "#EC6C9A";
  const TURQUOISE = "#1C9E9A";
  const EMERALD = "#388E46";
  const RICE_WHITE = "#F5EFE0";
  const MARIGOLD = "#F27E1A";
  const TERRACOTTA = "#B54826";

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

  function solid(x, y, w, h, color, alpha = 255) {
    resetBrush();
    brush.wash(color, alpha);
    brush.rect(x, y, w, h, "corner");
    brush.noWash();
  }

  function ruledRect(x, y, w, h, color = INK, weight = 0.45) {
    resetBrush();
    brush.set("rotring", color, weight);
    brush.rect(x, y, w, h, "corner");
  }

  function polyTessera(pts, color, outlineCol = SEPIA, outlineWt = 0.34, useFill = false) {
    resetBrush();
    if (useFill) {
      brush.set("rotring", outlineCol, outlineWt);
      brush.fill(color, 238);
      brush.fillBleed(0.025);
      brush.fillTexture(0.24, 0.2);
      brush.beginShape(0.05);
      for (const v of pts) brush.vertex(v[0], v[1]);
      brush.endShape(true);
      brush.noFill();
    } else {
      brush.wash(color, 255);
      brush.beginShape(0.05);
      for (const v of pts) brush.vertex(v[0], v[1]);
      brush.endShape(true);
      brush.noWash();
      brush.set("rotring", outlineCol, outlineWt);
      brush.beginShape(0.05);
      for (const v of pts) brush.vertex(v[0], v[1]);
      brush.endShape(true);
    }
  }

  function ornament(x, y, r, kind, col = SEPIA) {
    resetBrush();
    brush.set("rotring", col, 0.3);

    if (kind === 0) {
      const pts = [];
      for (let i = 0; i <= 20; i++) {
        const t = i / 20;
        const a = t * 620;
        const rad = 1 + t * r;
        pts.push([x + cos(a) * rad, y + sin(a) * rad]);
      }
      brush.spline(pts, 0.55);
    } else if (kind === 1) {
      brush.beginShape();
      brush.vertex(x - r, y);
      brush.vertex(x, y - r * 0.58);
      brush.vertex(x + r, y);
      brush.vertex(x, y + r * 0.58);
      brush.endShape(true);
      brush.circle(x, y, r * 0.28);
    } else {
      const s = r * 0.65;
      for (let row = 0; row < 2; row++) {
        for (let c = 0; c < 2; c++) {
          if ((row + c) % 2 === 0) solid(x - s + c * s, y - s + row * s, s, s, col);
        }
      }
      ruledRect(x - s, y - s, 2 * s, 2 * s, col, 0.25);
    }
  }

  function localPt(cx, cy, ang, lx, ly) {
    const ca = cos(ang), sa = sin(ang);
    return [cx + lx * ca - ly * sa, cy + lx * sa + ly * ca];
  }

  function drawSecessionPorchGround() {
    background(INK);

    // 1. Ceremonial outer Secession gilded frame (52px inset)
    solid(0, 0, 1200, 1200, "#EBDAB4");
    solid(52, 52, 1096, 1096, "#C99F4C");
    solid(72, 72, 1056, 1056, "#B38038");
    solid(126, 126, 948, 948, INK);

    // 2. Deep ceremonial raw-umber porch tiles drawn FIRST inside frame (126..1074)
    const tile = 79;
    for (let r = 0; r < 12; r++) {
      for (let c = 0; c < 12; c++) {
        const tx = 126 + c * tile;
        const ty = 126 + r * tile;
        const shade = (r + c) % 2 === 0 ? "#432B22" : "#39241D";
        solid(tx, ty, tile, tile, shade);
        ruledRect(tx, ty, tile, tile, "#261712", 0.26);
        if ((r === 0 || r === 11 || c === 0 || c === 11) && (r + c) % 2 === 0) {
          solid(tx + 34, ty + 34, 10, 10, "#9E7334");
        }
      }
    }

    // 3. Crisp Secession double-ruled framing borders
    ruledRect(52, 52, 1096, 1096, INK, 0.52);
    ruledRect(62, 62, 1076, 1076, SEPIA, 0.34);
    ruledRect(114, 114, 972, 972, INK, 0.5);
    ruledRect(126, 126, 948, 948, PALE_GOLD, 0.35);

    // 4. Vertical Secession left & right stiles with gilded Klimt mosaic blocks
    for (let y = 132, n = 0; y < 1060; y += 44, n++) {
      for (const x of [76, 1084]) {
        const bg = n % 3 === 0 ? PALE_GOLD : n % 3 === 1 ? TURQUOISE : "#B87E34";
        solid(x, y, 36, 36, bg);
        ruledRect(x, y, 36, 36, INK, 0.28);
        ornament(x + 18, y + 18, 9.5, n % 3, n % 3 === 1 ? PALE_GOLD : INK);
      }
    }

    // 5. Top & bottom doorway toran borders: marigolds & LUSH EMERALD MANGO LEAVES hanging cleanly OVER porch lintel!
    for (let i = 0; i < 13; i++) {
      const x = 148 + i * 72;
      // Top marigold rosette medallion
      resetBrush();
      brush.wash(i % 2 === 0 ? MARIGOLD : GOLD, 255);
      brush.circle(x + 18, 92, 17);
      brush.noWash();
      brush.set("rotring", INK, 0.35);
      brush.circle(x + 18, 92, 17, 0.15);
      ornament(x + 18, 92, 8, 0, INK);

      // Fresh emerald mango-leaf toran pendant hanging gracefully down across top porch tiles!
      if (i < 12) {
        const mx = x + 54;
        polyTessera(
          [[mx, 116], [mx + 15, 148], [mx, 182], [mx - 15, 148]],
          i % 2 === 0 ? EMERALD : "#4CA858",
          INK,
          0.38,
          false
        );
        resetBrush();
        brush.set("rotring", PALE_GOLD, 0.32);
        brush.line(mx, 120, mx, 176);
      }

      // Bottom mirrored marigold & Klimt mosaic threshold tiles
      solid(x, 1088, 38, 34, i % 2 === 0 ? MARIGOLD : PALE_GOLD);
      ruledRect(x, 1088, 38, 34, INK, 0.3);
      ornament(x + 19, 1105, 9, (i + 1) % 3, INK);
    }
  }

  function drawDeepavaliKolamMandala() {
    const cx = 600, cy = 622;

    // 1. Outer ceremonial dyed-rice halo ring & checkerboard Klimt mosaic band
    resetBrush();
    brush.wash("#533628", 255); brush.circle(cx, cy, 412);
    brush.noWash();
    brush.set("rotring", PALE_GOLD, 0.45); brush.circle(cx, cy, 412, 0);
    brush.set("rotring", RICE_WHITE, 0.62); brush.circle(cx, cy, 396, 0);

    // 32 flat mosaic tessera blocks ringing the kolam rim
    const rimCols = [RICE_WHITE, GOLD, MAGENTA, TURQUOISE];
    for (let i = 0; i < 32; i++) {
      const a0 = i * 11.25;
      const a1 = a0 + 9.2;
      const rIn = 368, rOut = 392;
      const pts = [
        [cx + rIn * cos(a0), cy + rIn * sin(a0)],
        [cx + rOut * cos(a0), cy + rOut * sin(a0)],
        [cx + rOut * cos(a1), cy + rOut * sin(a1)],
        [cx + rIn * cos(a1), cy + rIn * sin(a1)]
      ];
      polyTessera(pts, rimCols[i % 4], INK, 0.34, false);
    }

    // Inner dark contrast well so bright peacock & lotus dyed-rice tesserae blaze like gilded mosaic
    resetBrush();
    brush.wash("#2C1B15", 255);
    brush.circle(cx, cy, 364);
    brush.noWash();

    // 2. EIGHT SYMMETRICAL FANNING PEACOCK FEATHER PLUMES (0, 45, 90 ... 315 deg)
    for (let k = 0; k < 8; k++) {
      const ang = k * 45;

      const barbAngles = [-14, -9, -4, 4, 9, 14];
      for (let b = 0; b < barbAngles.length; b++) {
        const ba = ang + barbAngles[b];
        const r1 = 150;
        const r2 = b === 0 || b === 5 ? 308 : b === 1 || b === 4 ? 334 : 352;
        const col = b % 2 === 0 ? EMERALD : GOLD;
        const w = 10.5;
        polyTessera(
          [
            localPt(cx, cy, ba, r1, -w * 0.4),
            localPt(cx, cy, ba, r2, -w * 0.6),
            localPt(cx, cy, ba, r2 + 12, 0),
            localPt(cx, cy, ba, r2, w * 0.6),
            localPt(cx, cy, ba, r1, w * 0.4)
          ],
          col,
          INK,
          0.32,
          false
        );
      }

      // Main gilded peacock plume blade
      polyTessera(
        [
          localPt(cx, cy, ang, 134, 0),
          localPt(cx, cy, ang, 224, -49),
          localPt(cx, cy, ang, 304, -45),
          localPt(cx, cy, ang, 354, 0),
          localPt(cx, cy, ang, 304, 45),
          localPt(cx, cy, ang, 224, 49)
        ],
        k % 2 === 0 ? PALE_GOLD : GOLD,
        INK,
        0.42,
        true
      );

      // Emerald inner plume collar
      polyTessera(
        [
          localPt(cx, cy, ang, 178, 0),
          localPt(cx, cy, ang, 245, -36),
          localPt(cx, cy, ang, 306, -30),
          localPt(cx, cy, ang, 338, 0),
          localPt(cx, cy, ang, 306, 30),
          localPt(cx, cy, ang, 245, 36)
        ],
        EMERALD,
        INK,
        0.35,
        false
      );

      // Vivid turquoise peacock eye medallion
      const eyeC = localPt(cx, cy, ang, 276, 0);
      polyTessera(
        [
          localPt(eyeC[0], eyeC[1], ang, -44, 0),
          localPt(eyeC[0], eyeC[1], ang, -10, -27),
          localPt(eyeC[0], eyeC[1], ang, 32, -21),
          localPt(eyeC[0], eyeC[1], ang, 46, 0),
          localPt(eyeC[0], eyeC[1], ang, 32, 21),
          localPt(eyeC[0], eyeC[1], ang, -10, 27)
        ],
        TURQUOISE,
        INK,
        0.38,
        true
      );

      // Deep magenta-indigo peacock pupil + Klimt gold spiral accent
      const pupilC = localPt(cx, cy, ang, 283, 0);
      resetBrush();
      brush.wash(MAGENTA, 255); brush.circle(pupilC[0], pupilC[1], 18);
      brush.wash("#1A2348", 255); brush.circle(pupilC[0], pupilC[1], 10.5);
      brush.wash(PALE_GOLD, 255); brush.circle(pupilC[0] + cos(ang) * 4, pupilC[1] + sin(ang) * 4, 4.5);
      brush.noWash();
      brush.set("rotring", INK, 0.35);
      brush.circle(pupilC[0], pupilC[1], 18, 0.12);
      const spPos = localPt(cx, cy, ang, 210, 0);
      ornament(spPos[0], spPos[1], 10.5, 0, INK);
    }

    // 3. EIGHT BLOOMING MAGENTA & SNOWY-RICE LOTUS PETALS (offset 22.5 deg)
    for (let k = 0; k < 8; k++) {
      const ang = k * 45 + 22.5;

      polyTessera(
        [
          localPt(cx, cy, ang, 102, 0),
          localPt(cx, cy, ang, 178, -48),
          localPt(cx, cy, ang, 268, -30),
          localPt(cx, cy, ang, 324, 0),
          localPt(cx, cy, ang, 268, 30),
          localPt(cx, cy, ang, 178, 48)
        ],
        RICE_WHITE,
        INK,
        0.42,
        false
      );

      polyTessera(
        [
          localPt(cx, cy, ang, 116, 0),
          localPt(cx, cy, ang, 184, -35),
          localPt(cx, cy, ang, 258, -21),
          localPt(cx, cy, ang, 300, 0),
          localPt(cx, cy, ang, 258, 21),
          localPt(cx, cy, ang, 184, 35)
        ],
        MAGENTA,
        INK,
        0.38,
        true
      );

      polyTessera(
        [
          localPt(cx, cy, ang, 138, 0),
          localPt(cx, cy, ang, 195, -20),
          localPt(cx, cy, ang, 256, 0),
          localPt(cx, cy, ang, 195, 20)
        ],
        k % 2 === 0 ? ROSE : GOLD,
        INK,
        0.32,
        false
      );

      const midP = localPt(cx, cy, ang, 196, 0);
      ornament(midP[0], midP[1], 10.5, k % 2 === 0 ? 0 : 1, INK);

      // Authentic dyed-rice Kolam pulli (dot) triad crowning every lotus tip!
      for (const off of [-15, 0, 15]) {
        const dp = localPt(cx, cy, ang, 342, off);
        resetBrush();
        brush.wash(off === 0 ? GOLD : RICE_WHITE, 255);
        brush.circle(dp[0], dp[1], off === 0 ? 6.5 : 4.5);
        brush.noWash();
        brush.set("rotring", INK, 0.28);
        brush.circle(dp[0], dp[1], off === 0 ? 6.5 : 4.5, 0.15);
      }
    }

    // 4. RADIANT GILDED CENTRAL LOTUS ROSETTE (r = 140)
    resetBrush();
    brush.wash(GOLD, 255); brush.circle(cx, cy, 140);
    brush.noWash();
    brush.set("rotring", INK, 0.45); brush.circle(cx, cy, 140, 0);

    for (let i = 0; i < 16; i++) {
      const a = i * 22.5;
      polyTessera(
        [
          localPt(cx, cy, a, 54, 0),
          localPt(cx, cy, a, 98, -15),
          localPt(cx, cy, a, 132, 0),
          localPt(cx, cy, a, 98, 15)
        ],
        i % 2 === 0 ? PALE_GOLD : TURQUOISE,
        INK,
        0.32,
        false
      );
    }

    resetBrush();
    brush.wash(RICE_WHITE, 255); brush.circle(cx, cy, 62);
    brush.wash(MAGENTA, 255); brush.circle(cx, cy, 45);
    brush.wash(GOLD, 255); brush.circle(cx, cy, 28);
    brush.wash(RICE_WHITE, 255); brush.circle(cx, cy, 12);
    brush.noWash();
    brush.set("rotring", INK, 0.4);
    brush.circle(cx, cy, 62, 0);
    brush.circle(cx, cy, 45, 0);
    brush.circle(cx, cy, 28, 0);
    for (let a = 0; a < 360; a += 30) brush.circle(cx + 53 * cos(a), cy + 53 * sin(a), 3.6);
  }

  function drawAgalVilakkuOilLampsAndBowls() {
    const cx = 600, cy = 622;

    // 1. FOUR TERRACOTTA CLAY OIL LAMPS (AGAL VILAKKU) positioned cleanly on inner diagonals (zero overlap!)
    for (const a of [45, 135, 225, 315]) {
      const lx = cx + 448 * cos(a);
      const ly = cy + 448 * sin(a);

      // Warm gilded Secession firelight halo
      resetBrush();
      brush.wash(GOLD, 68); brush.circle(lx, ly - 16, 46);
      brush.wash(PALE_GOLD, 105); brush.circle(lx, ly - 18, 25);
      brush.noWash();

      polyTessera(
        [[lx - 29, ly + 2], [lx + 29, ly + 2], [lx + 19, ly + 21], [lx - 19, ly + 21]],
        TERRACOTTA, INK, 0.42, false
      );
      polyTessera(
        [[lx - 25, ly - 2], [lx, ly - 9], [lx + 25, ly - 2], [lx, ly + 7]],
        "#D97638", INK, 0.35, false
      );
      polyTessera(
        [[lx, ly - 44], [lx + 11, ly - 18], [lx, ly - 5], [lx - 11, ly - 18]],
        GOLD, SEPIA, 0.32, false
      );
      resetBrush();
      brush.wash("#FFF9E0", 255); brush.circle(lx, ly - 16, 5.5);
      brush.noWash();
    }

    // 2. FOUR SMALL BRASS BOWLS OF COLORED KOLAM RICE tucked neatly into the extreme outer porch corners (clean separation!)
    const riceBowls = [
      [182, 232, MAGENTA],
      [1018, 232, TURQUOISE],
      [182, 1010, MARIGOLD],
      [1018, 1010, EMERALD]
    ];
    for (const [bx, by, rCol] of riceBowls) {
      resetBrush();
      brush.wash("#C9963A", 255); brush.circle(bx, by, 33);
      brush.wash(rCol, 255); brush.circle(bx, by, 23);
      brush.noWash();
      brush.set("rotring", INK, 0.42);
      brush.circle(bx, by, 33, 0.12);
      brush.circle(bx, by, 23, 0.12);
      for (let d = 0; d < 12; d++) {
        const da = d * 30;
        const dr = random(4, 17);
        brush.set("rotring", RICE_WHITE, 0.35);
        brush.circle(bx + dr * cos(da), by + dr * sin(da), 1.5);
      }
    }

    // 3. Delicate gilded Klimt mosaic rice-dot sparkles scattered around the outer porch border
    const cornerDots = [
      [340, 224], [860, 224], [340, 1022], [860, 1022],
      [182, 412], [1018, 412], [182, 832], [1018, 832]
    ];
    for (const [dx, dy] of cornerDots) {
      ornament(dx, dy, 10, 1, PALE_GOLD);
    }
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(8707);
    noiseSeed(8707);

    drawSecessionPorchGround();
    drawDeepavaliKolamMandala();
    drawAgalVilakkuOilLampsAndBowls();

    ruledRect(52, 52, 1096, 1096, INK, 0.56);
    ruledRect(114, 114, 972, 972, INK, 0.48);

    resetBrush();
    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
