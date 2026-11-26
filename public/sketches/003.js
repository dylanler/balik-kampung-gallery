(function () {
  // Scene 003: Half-Boiled Eggs & Kaya Butter Toast (Telur Separuh Masak & Roti Bakar)
  // Style: Pop-Art Ben-Day Dot Screenprint (Ref 021) — Polished Bézier Edition

  const INK = "#16121B";
  const WHITE = "#FFFDF8";
  const CREAM = "#F6F0E2";
  const YOLK = "#F2A516";
  const EMERALD = "#5D8A52";
  const EMERALD_DARK = "#2B562E";
  const KICAP = "#4B2E1E";
  const TOAST = "#C97D3A";
  const TOAST_LIGHT = "#EAA95E";
  const BUTTER = "#FDE68A";
  const CYAN = "#28B8D4";
  const MAGENTA = "#E24472";
  const YELLOW_DOT = "#F4C92B";

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);

    brush.add("keyline", {
      type: "marker",
      weight: 12.2,
      scatter: 0,
      opacity: 255,
      spacing: 0.12,
      pressure: [1, 1, 1],
      markerTip: false,
      noise: 0,
    });
  }

  function resetBrush() {
    brush.noStroke();
    brush.noFill();
    brush.noWash();
    brush.noHatch();
    brush.noField();
  }

  // Smooth cubic Bézier curve sampler (from Ref 021) for silky Pop-Art contours!
  function plate(x, y, ...segments) {
    const points = [[x, y]];
    for (const seg of segments) {
      if (seg.length === 2) {
        [x, y] = seg;
        points.push([x, y]);
        continue;
      }
      const [a, b, c, d, e, f] = seg;
      const n = Math.max(
        6,
        Math.ceil((Math.hypot(a - x, b - y) + Math.hypot(c - a, d - b) + Math.hypot(e - c, f - d)) / 14)
      );
      for (let i = 1; i <= n; i++) {
        const t = i / n, u = 1 - t;
        points.push([
          u * u * u * x + 3 * u * u * t * a + 3 * u * t * t * c + t * t * t * e,
          u * u * u * y + 3 * u * u * t * b + 3 * u * t * t * d + t * t * t * f,
        ]);
      }
      x = e;
      y = f;
    }
    return points;
  }

  function trace(points, closed = true) {
    brush.beginShape(0);
    for (const [x, y] of points) brush.vertex(x, y, 1);
    brush.endShape(closed);
  }

  function flat(points, col) {
    resetBrush();
    brush.wash(col, 255);
    trace(points, true);
    brush.noWash();
  }

  function key(points, weight = 0.84, closed = true, col = INK) {
    resetBrush();
    brush.set("keyline", col, weight);
    trace(points, closed);
  }

  function inside(x, y, points) {
    let hit = false;
    for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
      const [a, b] = points[i], [c, d] = points[j];
      if ((b > y) !== (d > y) && x < a + ((y - b) * (c - a)) / (d - b)) hit = !hit;
    }
    return hit;
  }

  function screen(points, col, pitch, r, stagger = true) {
    const xs = points.map((p) => p[0]);
    const ys = points.map((p) => p[1]);
    const x0 = Math.ceil(Math.min(...xs) / pitch) * pitch;
    const y0 = Math.ceil(Math.min(...ys) / pitch) * pitch;
    const x1 = Math.max(...xs);
    const y1 = Math.max(...ys);

    resetBrush();
    brush.wash(col, 255);
    let row = 0;
    for (let y = y0; y <= y1; y += pitch) {
      const ox = stagger && row % 2 ? pitch * 0.5 : 0;
      for (let x = x0 + ox; x <= x1; x += pitch) {
        if (
          inside(x, y, points) &&
          inside(x - r, y - r, points) &&
          inside(x + r, y - r, points) &&
          inside(x - r, y + r, points) &&
          inside(x + r, y + r, points)
        ) {
          brush.circle(x, y, r, 0);
        }
      }
      row++;
    }
    brush.noWash();
  }

  function ellipsePts(cx, cy, rx, ry, rot = 0, n = 42) {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = (360 / n) * i;
      const u = rx * cos(a), v = ry * sin(a);
      pts.push([cx + u * cos(rot) - v * sin(rot), cy + u * sin(rot) + v * cos(rot)]);
    }
    return pts;
  }

  function drawPopBackground() {
    // Sunny pop-yellow tiled kopitiam wall & cool cyan-dotted marble tabletop
    const tileWall = [[0, 0], [1200, 0], [1200, 292], [0, 442]];
    flat(tileWall, "#FFF5B8");
    screen(tileWall, YELLOW_DOT, 20, 4.4);
    resetBrush();
    brush.set("keyline", "#5B8554", 0.32);
    for (let x = 115; x < 1200; x += 155) {
      brush.line(x, 0, x - 28, 432);
    }
    brush.line(0, 205, 1200, 68);
    key([[0, 442], [1200, 292]], 0.85, false);

    const table = [[0, 442], [1200, 292], [1200, 1200], [0, 1200]];
    flat(table, CREAM);
    screen(table, "#9CD8E8", 22, 4.0);
    key([[20, 650], [200, 624], [335, 666]], 0.28, false, "#90B6C2");
    key([[835, 418], [992, 452], [1165, 412]], 0.28, false, "#90B6C2");
  }

  function drawSoyBottleAndPepper() {
    // Iconic Malaysian dark-soy dispenser bottle with red ridged cap (top-right)
    push();
    translate(955, 255);
    rotate(11);
    flat(ellipsePts(20, 198, 92, 34, 0, 28), INK);
    const body = plate(-68, -42, [68, -42], [78, 170], [74, 188, 62, 194, 46, 194], [-46, 194], [-62, 194, -74, 188, -78, 170], [-68, -42]);
    const neck = [[-36, -138], [36, -138], [68, -42], [-68, -42]];
    const cap = [[-44, -206], [44, -206], [48, -134], [-48, -134]];
    const liquid = [[-64, -18], [64, -18], [72, 168], [52, 188], [-52, 188], [-72, 168]];

    flat(neck, "#E6F6FA");
    flat(body, "#D5EFF7");
    flat(liquid, KICAP);
    screen([[-58, -14], [14, -14], [16, 182], [-58, 182]], "#9A4D2A", 14, 3.4);
    const label = [[-69, 32], [69, 32], [72, 118], [-72, 118]];
    flat(label, "#FFF2B2");
    flat([[-68, 46], [68, 46], [69, 68], [-69, 68]], "#D9382E");
    flat([[-44, 82], [44, 82], [44, 102], [-44, 102]], KICAP);
    key(label, 0.55);

    flat(cap, "#D9382E");
    screen([[8, -202], [44, -202], [46, -138], [8, -138]], "#8C1814", 12, 3.0);
    flat([[-48, -32], [-28, -32], [-34, 168], [-54, 168]], WHITE);
    flat([[-26, -124], [-12, -124], [-22, -52], [-34, -52]], WHITE);
    key(body, 0.8);
    key(neck, 0.78);
    key(cap, 0.8);
    pop();

    // Retro tin white-pepper shaker (top-left)
    push();
    translate(178, 275);
    rotate(-12);
    const tin = [[-52, -75], [52, -75], [58, 92], [-58, 92]];
    const lid = ellipsePts(0, -78, 55, 22, 0, 28);
    flat(tin, "#D8EEF2");
    screen([[4, -72], [54, -72], [56, 88], [4, 88]], CYAN, 14, 3.4);
    flat([[-55, -20], [55, -20], [57, 46], [-57, 46]], "#F2BC32");
    flat([[-38, -68], [-22, -68], [-24, 84], [-40, 84]], WHITE);
    flat(lid, "#B8DFE8");
    for (const [hx, hy] of [[-18, -82], [0, -86], [18, -82], [-10, -73], [10, -73]]) {
      flat(ellipsePts(hx, hy, 4.5, 2.8, 0, 10), INK);
    }
    key(tin, 0.75);
    key(lid, 0.75);
    pop();
  }

  function drawKopitiamEggSaucer() {
    const cx = 445, cy = 626;

    // Dramatic Pop-Art drop shadow
    flat(ellipsePts(cx + 26, cy + 32, 342, 318, -10, 48), INK);

    // Iconic green-rimmed vintage kopitiam porcelain saucer
    const outer = ellipsePts(cx, cy, 340, 316, -10, 52);
    const bandOuter = ellipsePts(cx, cy, 318, 294, -10, 52);
    const bandInner = ellipsePts(cx, cy, 292, 268, -10, 52);
    flat(outer, WHITE);
    flat(bandOuter, EMERALD);
    flat(bandInner, WHITE);

    // Crisp cyan Ben-Day crescent shading across porcelain recess
    screen(ellipsePts(cx + 26, cy + 24, 266, 244, -10, 44), CYAN, 14, 3.4);
    flat(ellipsePts(cx - 12, cy - 14, 232, 212, -10, 44), WHITE);

    // Classic Malaysian kopitiam emerald floral sprays stamped cleanly around saucer rim!
    for (const ang of [-152, -102, -52, 128, 174]) {
      const fx = cx + cos(ang) * 262;
      const fy = cy + sin(ang) * 242;
      // Flanking emerald leaves
      flat(ellipsePts(fx + cos(ang + 90) * 22, fy + sin(ang + 90) * 22, 13, 5.5, ang + 75, 12), EMERALD);
      flat(ellipsePts(fx - cos(ang + 90) * 22, fy - sin(ang + 90) * 22, 13, 5.5, ang - 75, 12), EMERALD);
      for (let p = 0; p < 5; p++) {
        const pa = p * 72 + ang;
        flat(ellipsePts(fx + cos(pa) * 11, fy + sin(pa) * 11, 7.5, 5, pa, 12), EMERALD);
      }
      flat(ellipsePts(fx, fy, 5.8, 5.8, 0, 12), "#E04E3E");
    }

    const well = ellipsePts(cx, cy + 4, 224, 206, -10, 46);
    flat(well, "#FAF6EB");
    screen(ellipsePts(cx + 16, cy + 18, 206, 188, -10, 42), "#7FD0DE", 14, 3.1);
    key(well, 0.52, true, EMERALD_DARK);

    // Silky smooth Bézier quivering translucent half-boiled egg white pool!
    const albumen = plate(
      292, 578,
      [304, 502, 386, 454, 476, 462],
      [568, 470, 628, 536, 628, 622],
      [628, 712, 542, 782, 436, 782],
      [338, 782, 272, 716, 276, 636],
      [278, 610, 286, 594, 292, 578]
    );
    flat(albumen, WHITE);
    const albumenShade = plate(
      344, 720,
      [428, 766, 542, 754, 608, 672],
      [624, 708, 558, 774, 446, 778],
      [372, 780, 326, 748, 344, 720]
    );
    screen(albumenShade, CYAN, 13, 3.3);
    key(albumen, 0.68);

    // Twin quivering glowing half-boiled orange-gold yolks!
    const drawYolk = (yx, yy, rx, ry, rot) => {
      const yPts = ellipsePts(yx, yy, rx, ry, rot, 36);
      flat(yPts, YOLK);
      screen(ellipsePts(yx + 16, yy + 16, rx * 0.88, ry * 0.85, rot, 32), MAGENTA, 12, 3.2);
      flat(ellipsePts(yx - 10, yy - 10, rx * 0.72, ry * 0.68, rot, 30), YOLK);
      // Silky untouched pure-white glossy yolk highlight boomerang!
      const gloss = plate(
        yx - rx * 0.56, yy - ry * 0.12,
        [yx - rx * 0.54, yy - ry * 0.56, yx - rx * 0.22, yy - ry * 0.72, yx - rx * 0.02, yy - ry * 0.66],
        [yx - rx * 0.04, yy - ry * 0.52, yx - rx * 0.34, yy - ry * 0.4, yx - rx * 0.38, yy - ry * 0.06],
        [yx - rx * 0.46, yy - ry * 0.02, yx - rx * 0.56, yy - ry * 0.04, yx - rx * 0.56, yy - ry * 0.12]
      );
      flat(gloss, WHITE);
      flat(ellipsePts(yx + rx * 0.34, yy - ry * 0.42, 11, 7, -30, 14), WHITE);
      key(yPts, 0.76);
    };

    drawYolk(386, 594, 88, 76, -14);
    drawYolk(522, 654, 84, 72, 16);

    // Silky fluid Bézier dark-kicap (soy sauce) ribbons swirling organically across the eggs!
    const kicap1 = plate(
      324, 686,
      [368, 646, 434, 654, 482, 698],
      [518, 730, 558, 722, 578, 704],
      [584, 726, 542, 756, 488, 748],
      [432, 740, 392, 692, 344, 712],
      [328, 718, 314, 696, 324, 686]
    );
    const kicap2 = plate(
      422, 512,
      [462, 496, 514, 502, 566, 536],
      [572, 552, 550, 564, 522, 550],
      [482, 532, 446, 538, 424, 532],
      [412, 528, 412, 516, 422, 512]
    );
    flat(kicap1, KICAP);
    flat(kicap2, KICAP);
    flat([[376, 668], [418, 676], [412, 684], [372, 676]], WHITE);
    flat([[468, 518], [508, 524], [504, 532], [464, 526]], WHITE);
    key(kicap1, 0.48);
    key(kicap2, 0.44);

    // Speckled white pepper dashes over yolks and whites
    for (const [px, py] of [
      [365, 578], [392, 608], [414, 582], [352, 616], [404, 628],
      [502, 642], [534, 666], [552, 636], [516, 682], [484, 662],
      [445, 572], [468, 612], [336, 548], [568, 602], [456, 652],
    ]) {
      flat(ellipsePts(px, py, 4.0, 3.6, 0, 10), "#68523E");
    }

    key(outer, 0.92);
    key(bandOuter, 0.5, true, EMERALD_DARK);
    key(bandInner, 0.5, true, EMERALD_DARK);
  }

  function drawKayaButterToast() {
    const drawToastHalf = (ox, oy, rot) => {
      push();
      translate(ox, oy);
      rotate(rot);

      flat([[-165, 118], [182, 118], [16, -155]].map(([x, y]) => [x + 18, y + 22]), INK);

      // Thick Hainanese bread side profile with oozing pandan kaya & cold melting butter!
      const sideWall = [[-165, 92], [178, 92], [178, 154], [-165, 154]];
      flat(sideWall, "#FFF6E2");
      const kayaBand = [[-162, 110], [175, 110], [175, 136], [-162, 136]];
      flat(kayaBand, EMERALD);
      screen(kayaBand, "#255029", 11, 2.7);
      const butterSlab = plate(
        -102, 98,
        [108, 98],
        [116, 126],
        [88, 140, 54, 126, 22, 136],
        [-14, 148, -56, 126, -104, 128],
        [-102, 98]
      );
      flat(butterSlab, BUTTER);
      flat([[-78, 104], [-12, 104], [-18, 114], [-82, 114]], WHITE);
      key(sideWall, 0.78);
      key(butterSlab, 0.62);

      // Golden charcoal-toasted top bread triangle
      const topTri = [[-165, 92], [178, 92], [8, -162]];
      const crustTri = [[-174, 98], [186, 98], [8, -174]];
      flat(crustTri, "#7D431D");
      flat(topTri, TOAST_LIGHT);
      screen([[10, -142], [172, 88], [-35, 88]], MAGENTA, 13, 3.3);
      screen([[-155, 86], [168, 86], [8, -150]], TOAST, 20, 4.2);

      // Diagonal charcoal grill stripes
      for (const offset of [-78, -22, 34, 88]) {
        const x1 = max(-140, offset - 55);
        const y1 = max(-120, 62 - (offset + 90) * 0.55);
        const x2 = min(145, offset + 68);
        const y2 = min(78, y1 + 48);
        flat([[x1, y1], [x2, y2], [x2 - 8, y2 + 13], [x1 - 8, y1 + 13]], KICAP);
      }
      flat([[-58, -42], [-22, -98], [-4, -84], [-42, -30]], WHITE);
      key(crustTri, 0.88);
      key(topTri, 0.6);
      pop();
    };
    drawToastHalf(885, 760, -18);
    drawToastHalf(842, 928, 7);
  }

  function drawSmoothSpoonAndGlints() {
    // Silky smooth Bézier kopitiam metal teaspoon at lower-left
    push();
    translate(174, 1024);
    rotate(-34);
    const sp = plate(
      -148, -15,
      [54, -12],
      [92, -38, 148, -42, 174, -18],
      [186, -6, 186, 6, 174, 18],
      [148, 42, 92, 38, 54, 12],
      [-148, 15],
      [-156, 8, -156, -8, -148, -15]
    );
    flat(sp.map(([x, y]) => [x + 12, y + 14]), INK);
    flat(sp, "#E2F5FA");
    screen([[24, -34], [178, -28], [178, 32], [24, 34]], CYAN, 12, 3.0);
    flat([[92, -18], [156, -12], [148, -2], [88, -6]], WHITE);
    key(sp, 0.78);
    pop();

    // Two crisp Pop-Art glints kept cleanly off the silhouettes!
    const glint = (gx, gy, r) => {
      const pts = [];
      for (let i = 0; i < 8; i++) {
        const a = i * 45;
        const rad = i % 2 === 0 ? r : r * 0.24;
        pts.push([gx + cos(a) * rad, gy + sin(a) * rad]);
      }
      flat(pts, WHITE);
      key(pts, 0.55);
    };
    glint(778, 442, 40);
    glint(102, 495, 30);
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(303);
    noiseSeed(303);

    drawPopBackground();
    drawSoyBottleAndPepper();
    drawKopitiamEggSaucer();
    drawKayaButterToast();
    drawSmoothSpoonAndGlints();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
