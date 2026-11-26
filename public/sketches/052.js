// Scene 052: Fanning Charcoal Satay Smoke (Bakar Sate Arang Berasap)
// Style: Expressionist Gouged Charcoal Woodcut (ref 082)
(function () {
  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);
  }

  // Strictly convex quad/triangle helper so WebGL polygon wash NEVER drops concave shapes!
  function slab(pts, col, alpha = 255) {
    brush.noStroke();
    brush.noFill();
    brush.noHatch();
    brush.wash(col, alpha);
    brush.beginShape(0);
    for (const p of pts) brush.vertex(p[0], p[1]);
    brush.endShape(CLOSE);
    brush.noWash();
  }

  function jaggedLine(x1, y1, x2, y2, segs, jitterAmt) {
    let px = x1;
    let py = y1;
    for (let s = 1; s <= segs; s++) {
      const t = s / segs;
      const nx = lerp(x1, x2, t) + (s === segs ? 0 : random(-jitterAmt, jitterAmt));
      const ny = lerp(y1, y2, t) + (s === segs ? 0 : random(-jitterAmt, jitterAmt));
      brush.line(px, py, nx, ny);
      px = nx;
      py = ny;
    }
  }

  // Build an explosive jagged Expressionist woodcut smoke ribbon strictly from convex quads!
  function gougedSmokeColumn(pts, widths, cream, ink) {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const wa = widths[i];
      const wb = widths[i + 1];
      const dx = b[0] - a[0];
      const dy = b[1] - a[1];
      const d = Math.hypot(dx, dy) || 1;
      const nx = -dy / d;
      const ny = dx / d;
      slab([
        [a[0] - nx * wa, a[1] - ny * wa],
        [a[0] + nx * wa, a[1] + ny * wa],
        [b[0] + nx * wb, b[1] + ny * wb],
        [b[0] - nx * wb, b[1] - ny * wb]
      ], cream);
    }
    // Sharp chiselled black wood-grain gouge slashes splitting down the smoke plume!
    brush.noWash();
    brush.set("pen", ink, 2.0);
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const wa = widths[i] * 0.45;
      jaggedLine(a[0] - wa * 0.4, a[1], b[0] - wa * 0.25, b[1], 3, 4);
      if (i % 2 === 0) jaggedLine(a[0] + wa * 0.5, a[1], b[0] + wa * 0.35, b[1], 3, 4);
    }
  }

  function drawKetupat(cx, cy, s, ink, cream) {
    // Carve bold cream halo behind ketupat so its silhouette pops sharply from black night!
    slab([[cx, cy - s * 1.18], [cx + s * 1.02, cy], [cx, cy + s * 1.18], [cx - s * 1.02, cy]], cream);
    slab([[cx, cy - s], [cx + s * 0.84, cy], [cx, cy + s], [cx - s * 0.84, cy]], ink);
    // Crisp woven diamond squares inside ketupat
    const offs = [[0, -0.52], [-0.36, -0.14], [0.36, -0.14], [0, 0.24], [-0.26, 0.54], [0.26, 0.54]];
    for (const [ox, oy] of offs) {
      const qx = cx + ox * s;
      const qy = cy + oy * s;
      const d = s * 0.16;
      slab([[qx, qy - d], [qx + d, qy], [qx, qy + d], [qx - d, qy]], cream);
    }
    // Woven leaf ribbon tails
    brush.set("pen", cream, 1.5);
    brush.line(cx, cy - s * 1.12, cx - 14, cy - s * 1.55);
    brush.line(cx, cy - s * 1.12, cx + 16, cy - s * 1.48);
    brush.line(cx, cy + s * 1.12, cx - 12, cy + s * 1.45);
    brush.line(cx, cy + s * 1.12, cx + 14, cy + s * 1.5);
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(52820);
    noiseSeed(52820);

    const CREAM = "#F3EED9";
    const INK = "#111111";
    const SOOT = "#1B1716";
    const RED = "#CC0000";
    const ORANGE = "#F25822";
    const GOLD = "#F4B438";

    background(CREAM);

    // Subtle uneven handmade paper mottling
    brush.noStroke();
    for (let i = 0; i < 110; i++) {
      brush.wash(random() < 0.5 ? "#E6DEC4" : "#FAF6E6", random(40, 90));
      brush.circle(random(0, 1200), random(0, 1200), random(1.5, 4.5), 0.4);
    }
    brush.noWash();

    // Tilted, cramped, fierce Expressionist woodblock plane
    push();
    translate(600, 600);
    rotate(-4.5);
    translate(-600, -600);

    // 1. HEAVY JET-BLACK NIGHT SKY BLOCK (UPPER 65%)
    slab([[40, 42], [1160, 48], [1156, 745], [46, 785]], INK);

    // 2. DRAMATIC BILLOWING GOUGED CREAM SMOKE PLUMES RISING FROM THE SIZZLING SATAY!
    // Built strictly from convex wedges so EVERY plume prints with ferocious Expressionist power!
    gougedSmokeColumn(
      [[275, 685], [228, 565], [308, 435], [250, 295], [348, 165], [312, 62]],
      [42, 68, 86, 74, 62, 28], CREAM, INK
    );
    gougedSmokeColumn(
      [[488, 665], [442, 520], [548, 385], [486, 240], [595, 122], [568, 55]],
      [54, 88, 108, 92, 74, 34], CREAM, INK
    );
    gougedSmokeColumn(
      [[685, 640], [642, 495], [752, 368], [712, 224], [826, 118], [860, 62]],
      [46, 74, 90, 78, 58, 24], CREAM, INK
    );
    // Sweeping horizontal smoke wave blasted leftward by the kipas sate fan!
    gougedSmokeColumn(
      [[810, 585], [665, 555], [510, 582], [355, 548], [235, 580]],
      [26, 48, 56, 44, 22], CREAM, INK
    );

    // Fierce radiating woodcut gouge rays cutting across the black sky between plumes!
    brush.noWash();
    brush.set("pen", CREAM, 1.85);
    for (let i = 0; i < 36; i++) {
      const sx = random(240, 960);
      const sy = random(95, 610);
      const ang = random(-115, -55);
      const len = random(38, 108);
      jaggedLine(sx, sy, sx + cos(ang) * len, sy + sin(ang) * len, 3, 5);
    }

    // Two bare night-market tungsten bulbs bursting with jagged Expressionist rays!
    for (const [bx, by] of [[144, 152], [1036, 162]]) {
      slab([[bx - 4, 42], [bx + 4, 42], [bx + 3, by - 24], [bx - 3, by - 24]], CREAM);
      slab([[bx - 24, by - 6], [bx, by - 30], [bx + 24, by - 6], [bx + 15, by + 24], [bx - 15, by + 24]], CREAM);
      // Off-register vermilion glow core (+5, -4)
      slab([[bx - 10 + 5, by - 9 - 4], [bx + 11 + 5, by - 7 - 4], [bx + 7 + 5, by + 13 - 4], [bx - 9 + 5, by + 11 - 4]], ORANGE);
      brush.set("pen", CREAM, 1.5);
      for (let a = 0; a < 360; a += 30) {
        const r1 = 30;
        const r2 = random(56, 98);
        jaggedLine(bx + cos(a) * r1, by + sin(a) * r1, bx + cos(a) * r2, by + sin(a) * r2, 2, 3);
      }
    }

    // 3. LEFT STALL SHELF: STACKED WOVEN KETUPAT & STEAMING PEANUT KUAH KACANG POT
    slab([[56, 456], [238, 434], [240, 622], [56, 646]], CREAM);
    // Chunky tin kuah kacang pot
    slab([[70, 502], [214, 486], [204, 614], [82, 628]], INK);
    // Fiery off-register spicy peanut gravy brimming at pot lip!
    slab([[82 + 5, 508 - 4], [204 + 5, 496 - 4], [200 + 5, 524 - 4], [84 + 5, 534 - 4]], ORANGE);
    slab([[96, 544], [116, 542], [114, 602], [98, 604]], CREAM);
    slab([[130, 548], [142, 546], [140, 598], [131, 600]], CREAM);
    // Hanging diamond ketupat rice cakes clearly carved above the shelf!
    drawKetupat(114, 342, 52, INK, CREAM);
    drawKetupat(196, 378, 46, INK, CREAM);

    // 4. MASSIVE BLACKENED STEEL SATAY TROUGH GRILL (DIAGONAL LOWER HALF)
    slab([[34, 725], [965, 624], [1166, 718], [1166, 1148], [34, 1148]], SOOT);
    // Stark chiselled cream steel bevel rails along front edge of trough
    slab([[52, 856], [954, 744], [958, 774], [56, 888]], CREAM);
    slab([[58, 900], [948, 788], [950, 806], [60, 918]], CREAM);

    // Bold gouged woodcut steel sheen lines on dark grill body
    brush.set("pen", CREAM, 1.65);
    for (let i = 0; i < 38; i++) {
      const gx = random(68, 1110);
      const gy = random(842, 1115);
      jaggedLine(gx, gy, gx + random(35, 110), gy + random(-14, 6), 2, 3);
    }

    // 5. ROARING CHARCOAL EMBER BED — RAW VERMILION & RED DIAMONDS SHIFTED OFF-REGISTER!
    slab([[68, 732], [935, 638], [944, 734], [64, 846]], INK);

    for (let i = 0; i < 32; i++) {
      const t = i / 31;
      const cx = lerp(102, 904, t) + random(-14, 14);
      const cy = lerp(788, 690, t) + random(-28, 28);
      const rw = random(28, 52);
      const rh = random(20, 36);

      // Black woodblock charcoal chunk key
      slab([[cx - rw, cy], [cx, cy - rh], [cx + rw, cy], [cx, cy + rh]], INK);
      // Off-register raw vermilion / cadmium-red ember print (+6, -5)!
      const ox = 6, oy = -5;
      slab([
        [cx - rw * 0.9 + ox, cy + oy], [cx + ox, cy - rh * 0.9 + oy],
        [cx + rw * 0.9 + ox, cy + oy], [cx + ox, cy + rh * 0.9 + oy]
      ], i % 3 === 0 ? RED : ORANGE);
      if (i % 3 === 1) {
        slab([
          [cx - rw * 0.4 + ox, cy + oy], [cx + ox, cy - rh * 0.4 + oy],
          [cx + rw * 0.4 + ox, cy + oy], [cx + ox, cy + rh * 0.4 + oy]
        ], GOLD);
      }
    }

    // 6. DOZENS OF HAND-CARVED SATAY SKEWERS SIZZLING ACROSS THE FIERY COALS!
    const numSkewers = 16;
    for (let i = 0; i < numSkewers; i++) {
      const t = i / (numSkewers - 1);
      const xBack = lerp(112, 858, t) + random(-3, 3);
      const yBack = lerp(690, 608, t) + random(-3, 3);
      const xFront = xBack + 28;
      const yFront = yBack + 236;

      // Crisp bamboo skewer rod extending boldly forward
      brush.set("pen", CREAM, 1.75);
      brush.line(xBack - 6, yBack - 26, xFront + 10, yFront + 50);
      brush.set("pen", INK, 0.9);
      brush.line(xBack - 4, yBack - 24, xFront + 12, yFront + 50);

      // 4 organic angular hand-cut satay chunks per skewer
      for (let m = 0; m < 4; m++) {
        const mt = 0.14 + m * 0.205;
        const mx = lerp(xBack, xFront, mt) + random(-3, 3);
        const my = lerp(yBack, yFront, mt) + random(-3, 3);
        const mw = random(15, 22);
        const mh = random(18, 25);

        // Off-register blazing caramel-red under-glow (+5, +4)
        slab([
          [mx - mw + 5, my - mh * 0.45 + 4],
          [mx + mw * 0.9 + 5, my - mh * 0.72 + 4],
          [mx + mw + 5, my + mh * 0.62 + 4],
          [mx - mw * 0.85 + 5, my + mh * 0.58 + 4]
        ], m % 2 === 0 ? ORANGE : RED);

        // Charcoal-seared black woodcut meat chunk
        slab([
          [mx - mw * 0.95, my - mh * 0.52],
          [mx + mw * 0.88, my - mh * 0.78],
          [mx + mw * 0.95, my + mh * 0.52],
          [mx - mw * 0.82, my + mh * 0.68]
        ], INK);

        // Sizzling golden-white fat highlight nick carved on upper bevel
        slab([
          [mx - mw * 0.42, my - mh * 0.25],
          [mx + mw * 0.36, my - mh * 0.42],
          [mx + mw * 0.22, my + mh * 0.04],
          [mx - mw * 0.38, my + mh * 0.14]
        ], m === 1 && i % 3 === 0 ? GOLD : CREAM);
      }
    }

    // 7. WOVEN MENGKUANG SATAY FAN (KIPAS SATE) & SWEEPING HAND AT RIGHT!
    push();
    translate(952, 542);
    rotate(-24);
    // Bold cream halo edge separating fan from dark night backdrop
    slab([[-142, -118], [148, -126], [156, 120], [-134, 128]], CREAM);
    slab([[-132, -108], [138, -116], [146, 110], [-126, 118]], INK);
    slab([[-114, -92], [118, -100], [126, 92], [-108, 100]], CREAM);

    // Classic woven pandanus/mengkuang checker-weave pattern
    brush.noWash();
    brush.set("pen", INK, 2.2);
    for (let x = -110; x <= 116; x += 28) jaggedLine(x, -94, x + 8, 94, 3, 2);
    for (let y = -90; y <= 90; y += 28) jaggedLine(-110, y, 120, y - 6, 3, 2);
    for (let gx = -98; gx <= 92; gx += 56) {
      for (let gy = -78; gy <= 72; gy += 56) {
        slab([[gx, gy], [gx + 24, gy - 2], [gx + 26, gy + 22], [gx + 2, gy + 24]], INK);
      }
    }

    // Sweeping forearm & hand gripping bamboo fan handle
    slab([[124, -36], [285, -62], [295, 22], [128, 30]], INK);
    slab([[138, -22], [238, -36], [238, -18], [140, -6]], CREAM);
    slab([[146, 2], [244, -10], [244, 6], [148, 16]], CREAM);
    pop();

    // 8. EXPLOSIVE FANNING MOTION SLASHES & OFF-REGISTER RISING EMBERS!
    brush.noWash();
    for (let i = 0; i < 28; i++) {
      const sx = random(720, 860);
      const sy = random(380, 670);
      const ang = random(158, 218);
      const len = random(90, 230);
      brush.set("pen", i % 2 === 0 ? INK : CREAM, random(1.4, 2.4));
      jaggedLine(sx, sy, sx + cos(ang) * len, sy + sin(ang) * len, 3, 4);
    }

    // Rising angular fire sparks drifting up through the gouged cream smoke!
    for (let i = 0; i < 42; i++) {
      const sx = random(160, 910);
      const sy = random(95, 640);
      const r = random(7, 18);
      slab([[sx, sy - r], [sx + r * 0.72, sy], [sx, sy + r], [sx - r * 0.72, sy]], INK);
      const col = i % 3 === 0 ? RED : (i % 3 === 1 ? ORANGE : GOLD);
      slab([[sx + 5, sy - r - 4], [sx + r * 0.72 + 5, sy - 4], [sx + 5, sy + r - 4], [sx - r * 0.72 + 5, sy - 4]], col);
    }

    pop();

    // Rough hand-carved outer print border
    brush.noFill();
    brush.noWash();
    brush.set("marker", INK, 2.0);
    jaggedLine(26, 28, 1174, 26, 14, 3);
    jaggedLine(1174, 26, 1172, 1174, 14, 3);
    jaggedLine(1172, 1174, 26, 1172, 14, 3);
    jaggedLine(26, 1172, 26, 28, 14, 3);

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
