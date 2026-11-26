(function () {
  // Scene 097: Swinging in a Sarong Buaiyan on the Porch
  // Style: Illuminated Batik Carpet-Page Manuscript (ref 085.js)
  const VELLUM_BG = "#f2e6c2";
  const VELLUM = "#fff6d6";
  const VELLUM_D = "#e9d9a8";
  const IRON = "#1c1410";
  const LAPIS = "#1e3aa0";
  const LAPIS_D = "#2b4675";
  const VERDI = "#2fa07e";
  const FOLIAGE = "#4a7d4a";
  const ORPI = "#e5a60a";
  const OCHRE = "#d98a36";
  const CRIMSON = "#c8424a";
  const RED_LEAD = "#c22a12";
  const TIMBER = "#6b4226";

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);
  }

  function rdot(x, y, s = 9) {
    brush.noStroke();
    brush.noFill();
    brush.noHatch();
    brush.wash(RED_LEAD, 236);
    brush.circle(x, y, s * 0.5, 0.12);
    brush.noWash();
  }

  function dottedRect(x, y, w, h, step = 24) {
    for (let xx = x; xx <= x + w; xx += step) {
      rdot(xx, y, 8.5);
      rdot(xx, y + h, 8.5);
    }
    for (let yy = y + step; yy < y + h; yy += step) {
      rdot(x, yy, 8.5);
      rdot(x + w, yy, 8.5);
    }
  }

  function outlineRect(x, y, w, h, wt = 1.3) {
    brush.noFill();
    brush.noWash();
    brush.noHatch();
    brush.set("rotring", IRON, wt);
    brush.rect(x, y, w, h, "corner");
  }

  // Jewel-rich illuminated wash + subtle interior watercolour texture (ZERO messy outside bleed!)
  function illumRect(x, y, w, h, col, op = 235, edgeWt = 1.15) {
    brush.noStroke();
    brush.noFill();
    brush.noHatch();
    brush.wash(col, op);
    brush.rect(x, y, w, h, "corner");
    brush.noWash();
    brush.fill(col, 85);
    brush.fillBleed(0.05, "in");
    brush.fillTexture(0.55, 0.35);
    brush.rect(x, y, w, h, "corner");
    brush.noFill();
    if (edgeWt > 0) outlineRect(x, y, w, h, edgeWt);
  }

  function illumPoly(pts, col, op = 240, curve = 0.15, edgeWt = 1.25) {
    brush.noStroke();
    brush.noFill();
    brush.noHatch();
    brush.wash(col, op);
    brush.beginShape(curve);
    for (let i = 0; i < pts.length; i++) brush.vertex(pts[i][0], pts[i][1]);
    brush.endShape(CLOSE);
    brush.noWash();
    brush.fill(col, 95);
    brush.fillBleed(0.05, "in");
    brush.fillTexture(0.5, 0.35);
    brush.beginShape(curve);
    for (let i = 0; i < pts.length; i++) brush.vertex(pts[i][0], pts[i][1]);
    brush.endShape(CLOSE);
    brush.noFill();
    if (edgeWt > 0) {
      brush.set("rotring", IRON, edgeWt);
      brush.beginShape(curve);
      for (let i = 0; i < pts.length; i++) brush.vertex(pts[i][0], pts[i][1]);
      brush.endShape(CLOSE);
    }
  }

  function washPoly(pts, col, op = 235, curve = 0.15, edgeWt = 1.0) {
    brush.noStroke();
    brush.noFill();
    brush.noHatch();
    brush.wash(col, op);
    brush.beginShape(curve);
    for (let i = 0; i < pts.length; i++) brush.vertex(pts[i][0], pts[i][1]);
    brush.endShape(CLOSE);
    brush.noWash();
    if (edgeWt > 0) {
      brush.set("rotring", IRON, edgeWt);
      brush.beginShape(curve);
      for (let i = 0; i < pts.length; i++) brush.vertex(pts[i][0], pts[i][1]);
      brush.endShape(CLOSE);
    }
  }

  function diamond(cx, cy, rw, rh, col) {
    washPoly([[cx, cy - rh], [cx + rw, cy], [cx, cy + rh], [cx - rw, cy]], col, 238, 0.04, 1.0);
  }

  function spiralAt(cx, cy, colLine, maxR) {
    const pts = [];
    for (let a = 0; a <= 640; a += 20) {
      const r = 4 + (maxR - 4) * (a / 640);
      pts.push([cx + r * cos(a), cy + r * sin(a)]);
    }
    brush.noFill();
    brush.noWash();
    brush.set("rotring", colLine, 1.0);
    brush.spline(pts, 0.55);
  }

  function batikFlower(cx, cy, r, petalCol, coreCol) {
    brush.noStroke();
    brush.noFill();
    for (let i = 0; i < 6; i++) {
      const a = i * 60 + 15;
      brush.wash(petalCol, 240);
      brush.circle(cx + cos(a) * r * 0.62, cy + sin(a) * r * 0.62, r * 0.42, 0.1);
    }
    brush.wash(coreCol, 250);
    brush.circle(cx, cy, r * 0.34, 0.1);
    brush.noWash();
    brush.set("rotring", IRON, 0.85);
    brush.circle(cx, cy, r * 0.34, 0.1);
    for (let i = 0; i < 6; i++) {
      const a = i * 60 + 15;
      brush.circle(cx + cos(a) * r * 0.62, cy + sin(a) * r * 0.62, r * 0.42, 0.1);
    }
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(9711);
    noiseSeed(9711);
    background(VELLUM_BG);

    // =========================================================================
    // LAYER 1: VELLUM GROUND & CLEAN ILLUMINATED BATIK CARPET-PAGE FRAME
    // =========================================================================
    brush.noStroke();
    brush.wash(VELLUM_D, 95);
    brush.rect(0, 0, 1200, 1200, "corner");
    brush.noWash();

    const OX = 64, OY = 64, OW = 1072, OH = 1072;
    const IX = 228, IY = 228, IW = 744, IH = 744;

    // Deep luminous lapis-indigo carpet border (strictly contained — zero outside bleed!)
    illumRect(OX, OY, OW, OH, "#284c8a", 232, 1.7);
    outlineRect(OX + 16, OY + 16, OW - 32, OH - 32, 1.15);
    outlineRect(IX - 16, IY - 16, IW + 32, IH + 32, 1.45);

    // Four illuminated golden-orpiment & verdigris corner spiral medallions
    const corners = [
      [OX + 16, OY + 16], [OX + OW - 156, OY + 16],
      [OX + 16, OY + OH - 156], [OX + OW - 156, OY + OH - 156]
    ];
    for (const [cx, cy] of corners) {
      illumRect(cx, cy, 140, 140, ORPI, 238, 1.2);
      outlineRect(cx + 10, cy + 10, 120, 120, 1.0);
      brush.noStroke(); brush.wash(VERDI, 240); brush.circle(cx + 70, cy + 70, 44, 0.1); brush.noWash();
      brush.set("rotring", IRON, 1.05); brush.circle(cx + 70, cy + 70, 44, 0.1);
      spiralAt(cx + 70, cy + 70, VELLUM, 38);
      spiralAt(cx + 70, cy + 70, IRON, 24);
      rdot(cx + 70, cy + 70, 12);
      dottedRect(cx, cy, 140, 140, 24);
    }

    // Interlocking Batik Parang & Pucuk Rebung (bamboo-shoot) border bands
    function interlaceH(y0, y1) {
      const cy = (y0 + y1) * 0.5;
      brush.noFill(); brush.noWash();
      for (let x = 224; x < 976; x += 62) {
        brush.set("rotring", VELLUM, 1.5);
        brush.line(x, y0 + 10, x + 62, y1 - 10); brush.line(x + 62, y0 + 10, x, y1 - 10);
        brush.set("rotring", IRON, 0.95);
        brush.line(x, y0 + 10, x + 62, y1 - 10); brush.line(x + 62, y0 + 10, x, y1 - 10);
      }
      let k = 0;
      for (let x = 224; x <= 930; x += 62) {
        diamond(x + 31, cy, 24, 30, k % 3 === 0 ? VERDI : (k % 3 === 1 ? ORPI : CRIMSON));
        rdot(x + 31, cy, 10);
        washPoly([[x + 6, y0 + 4], [x + 26, y0 + 4], [x + 16, y0 + 22]], VELLUM, 225, 0.02, 0.8);
        washPoly([[x + 36, y1 - 4], [x + 56, y1 - 4], [x + 46, y1 - 22]], VELLUM, 225, 0.02, 0.8);
        k++;
      }
      for (let x = 222; x <= 978; x += 22) { rdot(x, y0 + 2, 7.5); rdot(x, y1 - 2, 7.5); }
    }

    function interlaceV(x0, x1) {
      const cx = (x0 + x1) * 0.5;
      brush.noFill(); brush.noWash();
      for (let y = 224; y < 976; y += 62) {
        brush.set("rotring", VELLUM, 1.5);
        brush.line(x0 + 10, y, x1 - 10, y + 62); brush.line(x1 - 10, y, x0 + 10, y + 62);
        brush.set("rotring", IRON, 0.95);
        brush.line(x0 + 10, y, x1 - 10, y + 62); brush.line(x1 - 10, y, x0 + 10, y + 62);
      }
      let k = 0;
      for (let y = 224; y <= 930; y += 62) {
        diamond(cx, y + 31, 30, 24, k % 3 === 0 ? ORPI : (k % 3 === 1 ? CRIMSON : VERDI));
        rdot(cx, y + 31, 10);
        washPoly([[x0 + 4, y + 6], [x0 + 4, y + 26], [x0 + 22, y + 16]], VELLUM, 225, 0.02, 0.8);
        washPoly([[x1 - 4, y + 36], [x1 - 4, y + 56], [x1 - 22, y + 46]], VELLUM, 225, 0.02, 0.8);
        k++;
      }
      for (let y = 222; y <= 978; y += 22) { rdot(x0 + 2, y, 7.5); rdot(x1 - 2, y, 7.5); }
    }

    interlaceH(86, 212); interlaceH(988, 1114);
    interlaceV(86, 212); interlaceV(988, 1114);
    dottedRect(OX, OY, OW, OH, 26);
    dottedRect(IX - 16, IY - 16, IW + 32, IH + 32, 22);

    // =========================================================================
    // LAYER 2: LUMINOUS CENTRAL VELLUM SANCTUARY — SHADY KAMPUNG PORCH
    // =========================================================================
    illumRect(IX, IY, IW, IH, VELLUM, 250, 1.7);

    // Warm golden-vellum sunlit afternoon halo behind the hanging cradle
    brush.noStroke();
    brush.wash("#f7e8b8", 130); brush.circle(600, 520, 285, 0.3);
    brush.wash("#fff9e2", 120); brush.circle(600, 520, 195, 0.3);
    brush.noWash();

    // Lush symmetrical illuminated tropical garden vines arching INWARD from left & right edges!
    for (const dir of [-1, 1]) {
      const wallX = dir < 0 ? IX + 2 : IX + IW - 2;
      const inDir = -dir; // points STRICTLY INWARD into the panel!
      // Curving botanical vine stem hugging side edge
      brush.noFill(); brush.noWash();
      brush.set("pen", "#2c5434", 1.8);
      brush.spline([
        [wallX + inDir * 12, 672],
        [wallX + inDir * 24, 520],
        [wallX + inDir * 18, 370],
        [wallX + inDir * 58, 290]
      ], 0.55);

      const fronds = [
        [338, 128, -22], [412, 148, -6], [492, 142, 10], [574, 122, 22]
      ];
      for (const [ly, len, pitch] of fronds) {
        const bx = wallX + inDir * 16;
        const a = inDir > 0 ? pitch : 180 - pitch;
        const ex = bx + cos(a) * len, ey = ly + sin(a) * len;
        const nx = -sin(a) * 20, ny = cos(a) * 20;
        washPoly([
          [bx, ly],
          [lerp(bx, ex, 0.45) + nx, lerp(ly, ey, 0.45) + ny],
          [ex, ey],
          [lerp(bx, ex, 0.45) - nx, lerp(ly, ey, 0.45) - ny]
        ], FOLIAGE, 225, 0.35, 0.95);
        brush.set("rotring", VELLUM, 0.72);
        brush.line(bx, ly, ex, ey);
      }
      // Illuminated Malaysian hibiscus blooms strictly INSIDE the central porch panel!
      batikFlower(wallX + inDir * 68, 368, 24, CRIMSON, ORPI);
      batikFlower(wallX + inDir * 52, 476, 20, "#e36880", ORPI);
    }

    // Carved wooden kampung porch railing behind the cradle (exact IX..IX+IW bounds!)
    illumRect(IX, 672, IW, 20, TIMBER, 242, 1.15);
    illumRect(IX, 744, IW, 16, TIMBER, 242, 1.15);
    for (let rx = IX + 24; rx < IX + IW - 18; rx += 38) {
      washPoly([[rx, 692], [rx + 12, 692], [rx + 12, 744], [rx, 744]], "#9a643c", 238, 0.02, 0.9);
    }

    // Cool vintage Malaysian diamond porch floor tiles (EXACT 12 cols x 62px = 744px -> zero overflow!)
    illumRect(IX, 760, IW, 212, "#dcd2bc", 242, 1.1);
    const tileW = 62, tileH = 53;
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 12; col++) {
        const tx = IX + col * tileW, ty = 760 + row * tileH;
        if ((row + col) % 2 === 0) {
          washPoly([[tx, ty], [tx + tileW, ty], [tx + tileW, ty + tileH], [tx, ty + tileH]], "#c9dfd6", 215, 0, 0.75);
          diamond(tx + tileW * 0.5, ty + tileH * 0.5, 13, 11, VERDI);
        } else {
          outlineRect(tx, ty, tileW, tileH, 0.75);
        }
      }
    }

    // Classic woven rattan rocking chair tucked warmly on the left porch floor
    washPoly([[IX + 22, 608], [IX + 114, 608], [IX + 126, 756], [IX + 30, 756]], "#c69658", 242, 0.22, 1.15);
    brush.set("rotring", IRON, 0.7);
    for (let k = 0; k < 5; k++) brush.line(IX + 36 + k * 19, 616, IX + 40 + k * 19, 752);
    for (let y = 632; y < 752; y += 22) brush.line(IX + 30, y, IX + 120, y);
    // Rattan seat & curved armrest
    washPoly([[IX + 28, 754], [IX + 158, 754], [IX + 150, 774], [IX + 30, 774]], "#b07d42", 245, 0.1, 1.1);
    brush.set("pen", TIMBER, 2.2);
    brush.spline([[IX + 18, 876], [IX + 95, 902], [IX + 178, 876]], 0.55);
    brush.set("rotring", IRON, 1.25);
    brush.line(IX + 48, 774, IX + 44, 882);
    brush.line(IX + 132, 774, IX + 144, 884);
    brush.spline([[IX + 116, 686], [IX + 156, 694], [IX + 154, 754]], 0.45);

    // Fallen magenta bougainvillea petals scattered softly across the cool tiles
    for (const [px, py] of [[348, 868], [412, 916], [528, 932], [656, 914], [748, 884], [472, 858]]) {
      washPoly([[px - 9, py], [px, py - 6], [px + 10, py + 1], [px, py + 7]], "#d9447a", 238, 0.35, 0.7);
    }

    // =========================================================================
    // LAYER 3: OVERHEAD TIMBER BEAM, COILED BUAIYAN SPRING & TRIANGLE HANGER
    // =========================================================================
    illumRect(IX, IY, IW, 42, TIMBER, 248, 1.3);
    brush.set("rotring", VELLUM, 0.85);
    brush.line(IX + 12, IY + 14, IX + IW - 12, IY + 14);
    brush.line(IX + 12, IY + 30, IX + IW - 12, IY + 30);

    const HX = 600;
    brush.set("pen", IRON, 2.2);
    brush.line(HX, IY + 38, HX, 304);
    for (let i = 0; i < 10; i++) {
      const y1 = 306 + i * 11.5;
      brush.set("pen", "#5c6873", 2.2); brush.line(HX - 18, y1, HX + 18, y1 + 5.5);
      brush.set("rotring", IRON, 1.35); brush.line(HX - 18, y1, HX + 18, y1 + 5.5);
      brush.line(HX + 18, y1 + 5.5, HX - 18, y1 + 11.5);
    }
    for (let y = 304; y <= 426; y += 20) { rdot(HX - 32, y, 7.5); rdot(HX + 32, y, 7.5); }

    // Triangular steel buaiyan hanger
    brush.set("pen", "#4a5662", 2.6);
    brush.line(HX, 424, HX - 104, 492); brush.line(HX, 424, HX + 104, 492); brush.line(HX - 112, 492, HX + 112, 492);
    brush.set("rotring", IRON, 1.25);
    brush.line(HX, 424, HX - 104, 492); brush.line(HX, 424, HX + 104, 492); brush.line(HX - 112, 492, HX + 112, 492);
    brush.circle(HX, 424, 9); brush.circle(HX - 112, 492, 8); brush.circle(HX + 112, 492, 8);

    // =========================================================================
    // LAYER 4: HERO JEWEL-RICH BATIK SARONG BUAIYAN CRADLE (SOLID OPAQUE!)
    // =========================================================================
    // Gathered upper batik fabric slings descending from the triangular hanger
    illumPoly([[HX - 104, 492], [HX - 30, 492], [HX - 74, 598], [HX - 216, 616]], LAPIS_D, 248, 0.12, 1.35);
    illumPoly([[HX + 30, 492], [HX + 104, 492], [HX + 216, 616], [HX + 74, 598]], LAPIS_D, 248, 0.12, 1.35);

    // Deep lush crescent batik sarong cradle body (OPAQUE lapis base + illuminated glaze -> ZERO holes!)
    const cradlePts = [
      [382, 612], [452, 576], [534, 608], [600, 620], [666, 608], [748, 576], [818, 612],
      [814, 686], [768, 766], [692, 822], [600, 842], [508, 822], [432, 766], [386, 686]
    ];
    illumPoly(cradlePts, LAPIS_D, 255, 0.35, 1.65);

    // Cozy warm cream baby pillow & swaddle peeking inside the cradle opening
    washPoly([[464, 592], [535, 574], [600, 578], [665, 574], [736, 592], [698, 634], [600, 646], [502, 634]], "#fff4d2", 252, 0.35, 1.15);
    washPoly([[492, 598], [552, 586], [575, 622], [516, 628]], "#f0c994", 232, 0.35, 0.8);

    // Rich crimson central batik kepala kain panel + golden sawtooth pucuk rebung triangles
    illumPoly([[518, 640], [682, 640], [694, 822], [600, 840], [506, 822]], CRIMSON, 250, 0.12, 1.35);
    for (let i = 0; i < 4; i++) {
      const yy = 656 + i * 42;
      washPoly([[516, yy], [516, yy + 32], [554, yy + 16]], ORPI, 245, 0.02, 0.9);
      washPoly([[684, yy], [684, yy + 32], [646, yy + 16]], ORPI, 245, 0.02, 0.9);
    }

    // Jewel-like illuminated batik flowers across the cradle
    batikFlower(600, 728, 36, ORPI, VELLUM);
    batikFlower(600, 796, 22, VERDI, ORPI);
    batikFlower(456, 684, 28, OCHRE, VELLUM);
    batikFlower(744, 684, 28, OCHRE, VELLUM);
    batikFlower(468, 756, 22, VERDI, ORPI);
    batikFlower(732, 756, 22, VERDI, ORPI);

    // Crisp cream titik batik wax-resist dots
    brush.noStroke();
    for (const [dx, dy] of [[414, 648], [430, 720], [492, 654], [496, 790], [786, 648], [770, 720], [708, 654], [704, 790], [554, 672], [646, 672], [562, 774], [638, 774]]) {
      brush.wash(VELLUM, 238); brush.circle(dx, dy, 4.5);
    }
    brush.noWash();

    // Graceful cloth pleat folds
    brush.set("rotring", IRON, 1.0);
    brush.spline([[HX - 94, 496], [HX - 140, 565], [412, 622]], 0.45);
    brush.spline([[HX - 62, 496], [HX - 98, 562], [456, 608]], 0.45);
    brush.spline([[HX + 94, 496], [HX + 140, 565], [788, 622]], 0.45);
    brush.spline([[HX + 62, 496], [HX + 98, 562], [744, 608]], 0.45);

    // Loving Insular red-lead stipple dot halo curving under the sarong cradle!
    for (let i = 0; i <= 22; i++) {
      const a = 15 + (i / 22) * 150;
      rdot(600 + cos(a) * 234, 628 + sin(a) * 234, 8.5);
    }

    // =========================================================================
    // LAYER 5: GRANDMOTHER'S TENDER ROCKING HAND & BATIK SLEEVE
    // =========================================================================
    washPoly([[IX + IW - 2, 574], [872, 606], [886, 666], [IX + IW - 2, 658]], CRIMSON, 248, 0.2, 1.25);
    washPoly([[872, 606], [892, 600], [906, 664], [886, 666]], ORPI, 248, 0.05, 1.0);
    washPoly([[878, 614], [834, 610], [794, 624], [784, 642], [802, 656], [842, 656], [888, 654]], "#e0a978", 252, 0.35, 1.15);
    brush.set("rotring", IRON, 0.9);
    brush.line(826, 626, 796, 632);
    brush.line(828, 639, 800, 644);

    // Crisp inner & outer manuscript rulings locking everything cleanly
    outlineRect(IX, IY, IW, IH, 1.75);
    outlineRect(OX + 32, OY + 32, OW - 64, OH - 64, 0.85);

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
