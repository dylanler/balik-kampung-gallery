(function () {
  // Scene 029: Passing Around the Year-End Biodata Book (Buku Biodata Akhir Tahun)
  // Style: Pierced Paper-Lace Keepsake Vignette (inspired by BrushArena ref 097.js)

  const LX = 935, LY = 925;
  let C = {};

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);
  }

  function initPalette() {
    C = {
      creamWarm: color("#FAF0E1"),
      creamMid: color("#E8DACB"),
      creamCool: color("#CEC3D0"),
      blushWarm: color("#E89BB2"),
      blushMid: color("#C87C95"),
      blushCool: color("#94607B"),
      tealWarm: color("#7AB8CC"),
      tealCool: color("#54829A"),
      holeWarm: color("#A8546C"),
      holeCool: color("#5C3A52"),
      inkWarm: color("#6E4354"),
      inkCool: color("#42314A"),
      hiWarm: color("#FFF9EE"),
      hiCool: color("#E2DAE6"),
      shWarm: color("#9E7A84"),
      shCool: color("#76667D"),
      goldBright: color("#F4CF58"),
      goldMid: color("#D2A445"),
      goldDeep: color("#8F6722")
    };
  }

  function resetBrush() {
    brush.noStroke();
    brush.noFill();
    brush.noWash();
    brush.noHatch();
    brush.noField();
    brush.noClip();
  }

  function lampU(x, y) {
    return constrain(dist(x, y, LX, LY) / 1020, 0, 1);
  }
  function getCream(x, y) {
    const u = lampU(x, y);
    return u < 0.45 ? lerpColor(C.creamWarm, C.creamMid, u / 0.45) : lerpColor(C.creamMid, C.creamCool, (u - 0.45) / 0.55);
  }
  function getBlush(x, y) {
    const u = lampU(x, y);
    return u < 0.45 ? lerpColor(C.blushWarm, C.blushMid, u / 0.45) : lerpColor(C.blushMid, C.blushCool, (u - 0.45) / 0.55);
  }
  function getHole(x, y) { return lerpColor(C.holeWarm, C.holeCool, lampU(x, y)); }
  function getInk(x, y) { return lerpColor(C.inkWarm, C.inkCool, lampU(x, y)); }

  function setWash(col, alpha = 255) {
    resetBrush();
    brush.wash(col, alpha);
  }
  function setStroke(name, col, wt = 1) {
    resetBrush();
    brush.set(name, col, wt);
  }
  function setWater(col, alpha, bleed = 0.36) {
    resetBrush();
    brush.fillBleed(bleed, "out");
    brush.fillTexture(0.65, 0.32);
    brush.fill(col, alpha);
  }

  function drawPoly(pts, curve = 0) {
    brush.beginShape(curve);
    for (const [x, y] of pts) brush.vertex(x, y);
    brush.endShape(CLOSE);
  }

  function makeScallopRing(cx, cy, rOut, rIn, lobes = 14) {
    const pts = [];
    const total = lobes * 4;
    for (let i = 0; i < total; i++) {
      const a = (i / total) * 360;
      const r = lerp(rIn, rOut, pow(abs(sin((i / 4) * 180)), 0.65));
      pts.push([cx + cos(a) * r, cy + sin(a) * r]);
    }
    return pts;
  }

  function makeHeart(cx, cy, s) {
    const pts = [];
    for (let t = 0; t < 360; t += 18) {
      const x = 16 * pow(sin(t), 3);
      const y = -(13 * cos(t) - 5 * cos(2 * t) - 2 * cos(3 * t) - cos(4 * t));
      pts.push([cx + (x * s) / 16, cy + (y * s) / 16]);
    }
    return pts;
  }

  function makeStar5(cx, cy, rOut, rIn, rot = -90) {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const a = rot + i * 36;
      const r = i % 2 === 0 ? rOut : rIn;
      pts.push([cx + cos(a) * r, cy + sin(a) * r]);
    }
    return pts;
  }

  function drawKeepsakeDrawerGround() {
    // Deep velvet-plum keepsake drawer with gilt-ochre heirloom frame
    setWater("#150F1E", 82, 0.42);
    brush.circle(90, 90, 360);
    brush.circle(1120, 90, 310);
    brush.circle(90, 1120, 310);
    resetBrush();

    // Subtle lined velvet-paper drawer crosshatch
    setStroke("2H", "#2F263D", 0.38);
    for (let i = 36; i <= 1164; i += 24) {
      brush.line(i, 32, i, 1168);
      brush.line(32, i, 1168, i);
    }

    // Tarnished gilt-ochre double hairline album border
    setStroke("cpencil", "#7D6548", 0.62);
    brush.rect(42, 42, 1116, 1116);
    setStroke("2H", "#59483E", 0.38);
    brush.rect(52, 52, 1096, 1096);
    for (const [cx, cy, sx, sy] of [[42, 42, 1, 1], [1158, 42, -1, 1], [42, 1158, 1, -1], [1158, 1158, -1, -1]]) {
      setStroke("cpencil", "#9A7D52", 0.55);
      brush.line(cx, cy + sy * 24, cx + sx * 24, cy);
      brush.circle(cx + sx * 13, cy + sy * 13, 2.8);
    }
    resetBrush();
  }

  function drawPiercedPaperLaceDoily() {
    // Intricate Victorian paper-lace doily mat framing the Biodata Book (m1..m2 = 104..1096)
    const m1 = 104, m2 = 1096, mw = m2 - m1;

    // Soft drawer shadow beneath lace mat
    setWash("#130E1B", 160);
    brush.rect(m1 - 6, m1 - 6, mw + 14, mw + 16);
    resetBrush();

    // Scalloped cream paper-lace teeth around entire perimeter
    const nScallops = 36;
    const step = mw / nScallops;
    for (let i = 0; i <= nScallops; i++) {
      const t = m1 + i * step;
      for (const [px, py] of [[t, m1], [t, m2], [m1, t], [m2, t]]) {
        setWash(getCream(px, py), 255);
        brush.circle(px, py, 16, 0.05);
      }
    }

    // Main cream doily body (tiled 6x6 for warm-to-twilight light gradient!)
    const sub = 6, cell = mw / sub;
    for (let r = 0; r < sub; r++) {
      for (let c = 0; c < sub; c++) {
        const x = m1 + c * cell, y = m1 + r * cell;
        setWash(getCream(x + cell * 0.5, y + cell * 0.5), 255);
        brush.rect(x - 0.6, y - 0.6, cell + 1.2, cell + 1.2);
      }
    }

    // Punched twilight eyelets & fine scalloped ink arcs along outer lace teeth
    for (let i = 0; i <= nScallops; i++) {
      const t = m1 + i * step;
      const edges = [
        [t, m1 - 3, 180, 360], [t, m2 + 3, 0, 180],
        [m1 - 3, t, 90, 270], [m2 + 3, t, -90, 90]
      ];
      for (const [px, py, a1, a2] of edges) {
        setWash("#221B2B", 255);
        brush.circle(px, py, 3.6);
        setStroke("rotring", getInk(px, py), 0.28);
        brush.arc(px, py, 11.5, a1, a2);
      }
    }

    // Pierced blush-pink & turquoise silk backing window band inside the lace doily!
    const b1 = 138, b2 = 1062, bw = b2 - b1;
    setWash(C.blushWarm, 235);
    brush.rect(b1, b1, bw, bw);
    // Alternating pierced cream-lace trellis border strips along all 4 sides
    setStroke("pen", "#FAF0E1", 0.72);
    for (let d = -bw; d <= bw * 2; d += 18) {
      // Top & bottom lace border trellis
      const xA = constrain(b1 + d, b1, b2);
      const xB = constrain(b1 + d + 64, b1, b2);
      if (xB - xA > 2) {
        brush.line(xA, b1, xB, b1 + 64);
        brush.line(xB, b1, xA, b1 + 64);
        brush.line(xA, b2 - 64, xB, b2);
        brush.line(xB, b2 - 64, xA, b2);
      }
    }
    // Pierced circular lace rosettes along the 4 doily borders!
    for (let pos = 216; pos <= 984; pos += 56) {
      for (const [cx, cy] of [[pos, 170], [pos, 1030], [170, pos], [1030, pos]]) {
        setWash(getCream(cx, cy), 255);
        drawPoly(makeScallopRing(cx, cy, 20, 15, 10), 0.2);
        setWash(pos % 112 === 0 ? C.tealWarm : getHole(cx, cy), 245);
        brush.circle(cx, cy, 6.5);
        setStroke("rotring", getInk(cx, cy), 0.28);
        drawPoly(makeScallopRing(cx, cy, 20, 15, 10), 0.2);
        brush.circle(cx, cy, 11.5);
      }
    }

    // Four ornate corner Valentine pierced-heart lace medallions!
    for (const [cx, cy] of [[168, 168], [1032, 168], [168, 1032], [1032, 1032]]) {
      setWash(getCream(cx, cy), 255);
      drawPoly(makeScallopRing(cx, cy, 42, 34, 14), 0.2);
      setWash(getBlush(cx, cy), 250);
      drawPoly(makeHeart(cx, cy + 2, 16), 0.25);
      setStroke("rotring", getInk(cx, cy), 0.34);
      drawPoly(makeScallopRing(cx, cy, 42, 34, 14), 0.2);
      setStroke("cpencil", C.goldMid, 0.55);
      brush.circle(cx, cy, 26);
    }

    // Inner solid embossed cream silk-mat backing behind the open biodata book
    const in1 = 204, in2 = 996;
    setWash("#F4E6D6", 255);
    brush.rect(in1, in1, in2 - in1, in2 - in1);
    // Embossed double inner molding lines
    setStroke("2H", "#8E7582", 0.52);
    brush.rect(in1, in1, in2 - in1, in2 - in1);
    setStroke("2H", "#FFF9F0", 0.65);
    brush.rect(in1 + 2, in1 + 2, in2 - in1 - 4, in2 - in1 - 4);
    setStroke("cpencil", "#C49A48", 0.5);
    brush.rect(in1 - 5, in1 - 5, in2 - in1 + 10, in2 - in1 + 10);
    resetBrush();
  }

  function drawOpenBiodataBook() {
    // HERO CENTERPIECE: Open Pastel-Pink & Cream Spiral-Bound Malaysian Year-End Biodata Book!
    const bx = 224, by = 248, bw = 752, bh = 620;
    const midX = bx + bw / 2; // 600

    // Soft keepsake shadow under book covers
    setWash("#4E3545", 135);
    brush.rect(bx - 12, by + 10, bw + 26, bh + 18);
    resetBrush();

    // Pastel-pink & soft-turquoise hardcover boards peeking out around the cream pages!
    setWash("#E89BB2", 255);
    brush.rect(bx - 14, by - 12, bw / 2 + 12, bh + 24);
    setWash("#7AB8CC", 255);
    brush.rect(midX + 2, by - 12, bw / 2 + 12, bh + 24);
    setStroke("rotring", "#7A4858", 0.65);
    brush.rect(bx - 14, by - 12, bw + 28, bh + 24);
    resetBrush();

    // Stacked page edges under left & right pages
    setWash("#DFD2C3", 255);
    brush.rect(bx - 4, by + 4, bw + 8, bh + 4);
    resetBrush();

    // Left & Right Open Cream Biodata Pages
    setWash("#FAF4E8", 255);
    brush.rect(bx, by, bw / 2 - 6, bh);
    setWash("#FBF6EC", 255);
    brush.rect(midX + 6, by, bw / 2 - 6, bh);
    // Gentle center gutter page-curve shadow
    setWash("#D6C7BE", 125);
    brush.rect(midX - 24, by, 18, bh);
    brush.rect(midX + 6, by, 18, bh);
    resetBrush();

    // === LEFT PAGE DECORATION (Biodata Profile Fields + Cameo Heart + Doodle Flowers!) ===
    // Decorative blush-pink scalloped top header ribbon (abstract cursive calligraphy — no text()!)
    setWash("#FCE4EC", 255);
    brush.rect(bx + 26, by + 26, 316, 60);
    setStroke("rotring", "#D47292", 0.55);
    brush.rect(bx + 26, by + 26, 316, 60);
    brush.rect(bx + 32, by + 32, 304, 48);
    // Ornamental cursive header flourish wave (represents "BIODATA" purely as calligraphy!)
    setStroke("pen", "#B84D70", 1.15);
    const wave = [];
    for (let i = 0; i <= 26; i++) {
      const t = i / 26;
      wave.push([bx + 68 + t * 232, by + 56 + sin(t * 720) * 9 - sin(t * 180) * 5]);
    }
    brush.spline(wave, 0.55);
    resetBrush();

    // Cut-paper cameo heart portrait frame on upper-left page!
    const hcx = bx + 112, hcy = by + 186;
    setWash("#E89BB2", 255);
    drawPoly(makeScallopRing(hcx, hcy, 62, 54, 16), 0.2);
    setWash("#FFF9F2", 255);
    brush.circle(hcx, hcy, 48);
    setWash("#DF839E", 240);
    drawPoly(makeHeart(hcx, hcy + 3, 28), 0.25);
    setStroke("cpencil", C.goldMid, 0.72);
    brush.circle(hcx, hcy, 51);
    resetBrush();

    // Pastel-pink ruled biodata prompt lines on left page with scented purple/turquoise gel-pen handwriting waves!
    const drawHandwritingRow = (x0, x1, y, col) => {
      const pts = [];
      for (let x = x0; x <= x1; x += 11) {
        pts.push([x, y - random(1, 7) - sin(x * 16) * 3]);
      }
      setStroke("pen", col, 0.65);
      brush.spline(pts, 0.65);
      resetBrush();
    };
    for (let r = 0; r < 11; r++) {
      const ry = by + 132 + r * 41;
      const sx = r < 4 ? bx + 190 : bx + 32;
      setStroke("2H", "#DFB3C4", 0.52);
      brush.line(sx, ry, bx + 344, ry);
      // Tiny bullet heart/star prefix
      setWash(r % 2 === 0 ? "#E89BB2" : "#7AB8CC", 255);
      brush.circle(sx + 6, ry - 8, 4.2);
      // Scented gel-pen neat cursive scribble!
      drawHandwritingRow(sx + 20, bx + 332 - (r % 3) * 28, ry - 4, r % 2 === 0 ? "#7E4C9E" : "#3E7FA0");
    }

    // === RIGHT PAGE DECORATION ("Ucapan" Parting Wishes, Foil Stars & Friendship Doodles!) ===
    // Turquoise ornamental header ribbon
    setWash("#E1F2F7", 255);
    brush.rect(midX + 34, by + 26, 316, 60);
    setStroke("rotring", "#5A9AB3", 0.55);
    brush.rect(midX + 34, by + 26, 316, 60);
    brush.rect(midX + 40, by + 32, 304, 48);
    setStroke("pen", "#3A7A94", 1.1);
    const waveR = [];
    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      waveR.push([midX + 76 + t * 228, by + 56 + sin(t * 680 + 40) * 8]);
    }
    brush.spline(waveR, 0.55);
    resetBrush();

    // Pastel-turquoise ruled parting-wish lines
    for (let r = 0; r < 11; r++) {
      const ry = by + 132 + r * 41;
      setStroke("2H", "#A9D0DE", 0.52);
      brush.line(midX + 34, ry, midX + 348, ry);
      if (r < 5) {
        drawHandwritingRow(midX + 44, midX + 334 - ((r * 19) % 55), ry - 4, r % 2 === 0 ? "#C94878" : "#6B4C9A");
      } else if (r < 9) {
        // Leave clean space on upper-right for a taped nostalgic Polaroid friendship doodle!
        drawHandwritingRow(midX + 44, midX + 205, ry - 4, r % 2 === 0 ? "#2D7A8A" : "#C94878");
      }
    }

    // Nostalgic Taped Mini Polaroid Friendship Sketch tucked onto right Biodata Page!
    push();
    translate(midX + 276, by + 382);
    rotate(7);
    setWash("#C2ABB5", 130); brush.rect(-56, -64, 118, 134);
    setWash("#FFFFFF", 255); brush.rect(-58, -66, 116, 132);
    setWash("#BBE3EE", 255); brush.rect(-48, -56, 96, 86);
    // Tiny sunlit schoolyard horizon + 2 happy friend silhouettes inside mini photo!
    setWash("#8CC286", 255); brush.rect(-48, 2, 96, 28);
    setWash("#F7D865", 255); brush.circle(26, -36, 11);
    setWash("#E89BB2", 255); brush.circle(-14, -4, 10); brush.rect(-24, 6, 20, 22);
    setWash("#7AB8CC", 255); brush.circle(14, -6, 10); brush.rect(4, 4, 20, 24);
    // Washi cellophane tape strip holding top of mini Polaroid
    setWash("#F7E29C", 185); brush.rect(-22, -74, 44, 16);
    setStroke("rotring", "#8C7882", 0.45);
    brush.rect(-58, -66, 116, 132);
    brush.rect(-48, -56, 96, 86);
    resetBrush();
    pop();

    // Cute hand-drawn doodle hearts & 5-petal flowers along page corners
    for (const [hx, hy, hs, hcol] of [
      [bx + 68, by + 558, 16, "#E89BB2"], [bx + 114, by + 566, 11, "#F4CF58"],
      [midX + 86, by + 548, 18, "#E89BB2"], [midX + 138, by + 558, 13, "#7AB8CC"]
    ]) {
      setWash(hcol, 240);
      drawPoly(makeHeart(hx, hy, hs), 0.25);
      setStroke("rotring", "#7A4858", 0.4);
      drawPoly(makeHeart(hx, hy, hs), 0.25);
    }

    // Gleaming metallic-gold foil star stickers edged in warm gilt-ochre 2H pencil!
    const stars = [
      [bx + 322, by + 112, 22], [bx + 298, by + 548, 26], [bx + 336, by + 518, 14],
      [midX + 318, by + 124, 24], [midX + 278, by + 162, 15], [midX + 312, by + 525, 28],
      [midX + 266, by + 556, 16], [bx + 54, by + 276, 15]
    ];
    for (const [sx, sy, sr] of stars) {
      setWash("#9C7438", 95);
      drawPoly(makeStar5(sx + 2.5, sy + 3.5, sr, sr * 0.44), 0);
      setWash(C.goldBright, 255);
      drawPoly(makeStar5(sx, sy, sr, sr * 0.44), 0);
      setStroke("cpencil", C.goldDeep, 0.55);
      drawPoly(makeStar5(sx, sy, sr, sr * 0.44), 0);
      setStroke("2H", "#FFF9DC", 0.65);
      brush.line(sx - sr * 0.35, sy - sr * 0.25, sx + sr * 0.15, sy - sr * 0.45);
    }

    // Center Metallic Wire Spiral Binding Coils (14 shiny loops down x = 600!)
    for (let i = 0; i < 14; i++) {
      const sy = by + 28 + i * 43;
      // Punched holes on left & right pages
      setWash("#35283E", 255);
      brush.circle(midX - 18, sy, 5.2);
      brush.circle(midX + 18, sy, 5.2);
      // Curved twin metallic silver wire coil arching over spine
      setStroke("pen", "#5C5868", 2.0);
      brush.spline([[midX - 18, sy + 2], [midX, sy - 11], [midX + 18, sy + 2]], 0.55);
      setStroke("pen", "#F7F5FC", 1.1);
      brush.spline([[midX - 17, sy], [midX, sy - 12], [midX + 17, sy]], 0.55);
    }

    // Crisp outer page ink rules
    setStroke("rotring", "#7A5868", 0.6);
    brush.rect(bx, by, bw / 2 - 6, bh);
    brush.rect(midX + 6, by, bw / 2 - 6, bh);
    resetBrush();
  }

  function drawGelPenAndOrigamiStarJar() {
    // 1. Gleaming Turquoise & Metallic-Pink 90s Gel Pen resting diagonally across right page!
    push();
    translate(790, 695);
    rotate(-34);
    // Cast shadow on page
    setWash("#785265", 90);
    brush.rect(-192, 4, 376, 22);
    // Translucent turquoise barrel
    setWash("#5EA6BF", 255);
    brush.rect(-190, -11, 326, 22);
    // Metallic pink comfort grip & cap band
    setWash("#E87A9E", 255);
    brush.rect(54, -12, 82, 24);
    setWash("#E87A9E", 255);
    brush.rect(-190, -11, 46, 22);
    // Silver cone tip & ballpoint nib
    setWash("#E6EAF2", 255);
    drawPoly([[136, -11], [176, 0], [136, 11]], 0);
    setWash("#325A70", 255);
    brush.circle(178, 0, 2.8);
    // Specular glossy white highlight ridge
    setStroke("pen", "#FFFFFF", 1.25);
    brush.line(-180, -5, 130, -5);
    // Chrome pocket clip
    setWash("#EDEFF5", 255);
    brush.rect(-182, -16, 78, 6);
    setStroke("rotring", "#3C4454", 0.7);
    brush.rect(-190, -11, 326, 22);
    drawPoly([[136, -11], [178, 0], [136, 11]], 0);
    resetBrush();
    pop();

    // 2. Corner Doily Keepsake Vignette: Tiny Glass Jar Overflowing with Folded Paper Origami Stars!
    const jx = 935, jy = 918;
    // Mini scalloped paper lace coaster beneath jar (echoing ref 097.js corner oil-lamp doily!)
    setWash("#4C2B3B", 125);
    drawPoly(makeScallopRing(jx + 5, jy + 8, 126, 112, 22), 0.2);
    setWash("#FAF0E1", 255);
    drawPoly(makeScallopRing(jx, jy, 124, 110, 22), 0.2);
    setStroke("rotring", "#7A4C5D", 0.35);
    drawPoly(makeScallopRing(jx, jy, 124, 110, 22), 0.2);
    brush.circle(jx, jy, 98);
    for (let a = 0; a < 360; a += 18) {
      setWash("#A8546C", 230);
      brush.circle(jx + cos(a) * 105, jy + sin(a) * 105, 3.2);
    }

    // Cute cork-stoppered glass jar filled with pastel origami lucky stars!
    setWash("#EBF5F8", 185);
    brush.circle(jx, jy + 10, 68);
    // Cork stopper & glass neck rim
    setWash("#B58756", 255);
    brush.rect(jx - 28, jy - 78, 56, 24);
    setWash("#D8ECF2", 220);
    brush.rect(jx - 36, jy - 58, 72, 16);

    // Cluster of tiny colorful folded origami lucky stars glowing inside the glass jar!
    const oCols = ["#E89BB2", "#7AB8CC", "#F4CF58", "#9ED4AE", "#C79CE0", "#F7B57E"];
    const jarStars = [
      [-28, 34], [0, 42], [28, 32], [-38, 10], [-12, 16], [16, 18], [40, 8],
      [-24, -12], [6, -6], [30, -14], [-6, -26], [18, -28]
    ];
    for (let i = 0; i < jarStars.length; i++) {
      const [ox, oy] = jarStars[i];
      setWash(oCols[i % oCols.length], 255);
      drawPoly(makeStar5(jx + ox, jy + 12 + oy, 14, 7, i * 23), 0.1);
      setStroke("rotring", "#6E4858", 0.35);
      drawPoly(makeStar5(jx + ox, jy + 12 + oy, 14, 7, i * 23), 0.1);
    }

    // Crisp glass jar outline & glossy curved highlight reflections
    setStroke("rotring", "#5E4C5E", 0.72);
    brush.circle(jx, jy + 10, 68);
    brush.rect(jx - 36, jy - 58, 72, 16);
    brush.rect(jx - 28, jy - 78, 56, 24);
    setStroke("pen", "#FFFFFF", 1.8);
    brush.arc(jx, jy + 10, 56, 195, 255);
    brush.arc(jx, jy + 10, 56, 25, 65);
    resetBrush();
  }

  function drawRoseMadderBloom() {
    // Signature ref 097.js tender uneven rose-madder & warm November sunlight bloom!
    setWater("#332645", 34, 0.42);
    brush.circle(240, 230, 310);

    setWater("#C9506E", 28, 0.44);
    brush.circle(890, 880, 410);
    setWater("#DF6B84", 34, 0.4);
    brush.circle(925, 910, 295);
    brush.circle(695, 815, 115);
    setWater("#F4B878", 38, 0.36);
    brush.circle(935, 918, 175);
    resetBrush();
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(2918);
    noiseSeed(2918);
    initPalette();
    background("#221B2B");

    drawKeepsakeDrawerGround();
    drawPiercedPaperLaceDoily();
    drawOpenBiodataBook();
    drawGelPenAndOrigamiStarJar();
    drawRoseMadderBloom();

    resetBrush();
    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
