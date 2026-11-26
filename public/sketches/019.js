(function () {
  // Scene 019: Baling Selipar Pyramid
  // Style: Shōjo Diagonal-Inset Halftone Manga (inspired by BrushArena ref 011.js)

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);
  }

  function inPoly(poly, x, y) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const xi = poly[i][0], yi = poly[i][1], xj = poly[j][0], yj = poly[j][1];
      if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
    }
    return inside;
  }

  function rotShape(pts, cx, cy, deg, sx = 1, sy = 1) {
    const a = (deg * Math.PI) / 180;
    const c = Math.cos(a), s = Math.sin(a);
    return pts.map(([x, y]) => [cx + (x * sx * c - y * sy * s), cy + (x * sx * s + y * sy * c)]);
  }

  function fillPolyWash(pts, col, op = 255, curv = 0.25) {
    brush.noStroke();
    brush.noFill();
    brush.wash(col, op);
    brush.beginShape(curv);
    for (const p of pts) brush.vertex(p[0], p[1]);
    brush.endShape(true);
    brush.noWash();
  }

  function outlinePoly(pts, w = 2.8, col = "#0d0d0d", curv = 0.25) {
    brush.noFill();
    brush.noWash();
    brush.set("rotring", col, w);
    brush.beginShape(curv);
    for (const p of pts) brush.vertex(p[0], p[1]);
    brush.endShape(true);
    brush.noStroke();
  }

  // Crisp pure-circular halftone dot (polygon disc avoids any diamond-circle artifact!)
  function solidDot(cx, cy, r) {
    const segs = r > 3.2 ? 12 : 8;
    brush.beginShape(0);
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      brush.vertex(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    }
    brush.endShape(true);
  }

  // Crisp Manga Screentone Circular Halftone Dot Matrix clipped strictly inside polygon!
  function screentonePoly(pts, step = 13, gradFn = () => 0.55) {
    let minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
    for (const [x, y] of pts) {
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
    brush.noStroke();
    brush.noFill();
    brush.wash("#141414", 242);
    let rowIdx = 0;
    for (let y = Math.floor(minY / step) * step; y <= maxY; y += step) {
      const xShift = (rowIdx % 2) * (step * 0.5);
      rowIdx++;
      for (let x = Math.floor(minX / step) * step + xShift; x <= maxX; x += step) {
        if (!inPoly(pts, x, y)) continue;
        const d = constrain(gradFn(x, y), 0, 1);
        if (d < 0.14) continue;
        const r = 1.1 + d * (step * 0.34);
        solidDot(x, y, r);
      }
    }
    brush.noWash();
  }

  // Theatrical Shōjo 4-Point Impact Sparkle
  function sparkle(x, y, s) {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4 - Math.PI / 2;
      const r = i % 2 === 0 ? s : s * 0.26;
      pts.push([x + Math.cos(a) * r, y + Math.sin(a) * r]);
    }
    fillPolyWash(pts, "#ffffff", 255, 0);
    outlinePoly(pts, 1.8, "#0a0a0a", 0);
  }

  // RAZOR-SHARP Pure-Black Shōjo Manga Exclamation Mark (solid wash polygon — ZERO blurry grey marker!)
  function exclaim(x, y, len, tilt) {
    const tf = (pts) => rotShape(pts, x, y, tilt, 1, 1);
    const bar = tf([[-16, -len * 0.52], [16, -len * 0.52], [7, len * 0.2], [-7, len * 0.2]]);
    const dotP = [];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      dotP.push([Math.cos(a) * 13, len * 0.44 + Math.sin(a) * 13]);
    }
    // Crisp white manga knockout aura behind exclamation mark so it pops over speed lines!
    fillPolyWash(tf([[-23, -len * 0.58], [23, -len * 0.58], [13, len * 0.26], [-13, len * 0.26]]), "#ffffff", 255, 0.1);
    fillPolyWash(bar, "#0a0a0a", 255, 0.05);
    fillPolyWash(tf(dotP.map(([px, py]) => [px * 1.45, py])), "#ffffff", 255, 0.1);
    fillPolyWash(tf(dotP), "#0a0a0a", 255, 0.1);
  }

  // Upright/Airborne Manga Foam Rubber Slipper (Selipar Jepun) with Circular Halftone Screentone!
  function drawMangaSlipper(cx, cy, deg, scX, scY, toneDark = 0.65, flipStrap = 1) {
    const tf = (pts) => rotShape(pts, cx, cy, deg, scX, scY);

    // Smooth curved rubber flip-flop footbed
    const soleRim = tf([
      [-48, -148], [-12, -162], [38, -152], [62, -112], [68, -28],
      [60, 72], [44, 142], [12, 162], [-34, 152], [-54, 108],
      [-58, 12], [-58, -88]
    ]);
    const foamSide = tf([
      [44, -142], [66, -108], [72, -24], [64, 76], [46, 146],
      [24, 156], [40, 126], [48, 52], [52, -48], [46, -114]
    ]);

    // 1. Clean light-grey/white foam base masking everything underneath
    fillPolyWash(soleRim, "#f4f4f4", 255, 0.35);

    // 2. Smooth circular halftone screentone gradient across shadow side of foam footbed
    screentonePoly(soleRim, 13, (x, y) => {
      const dx = (x - cx) / (74 * scX);
      const dy = (y - cy) / (162 * scY);
      return toneDark * 0.56 + dx * 0.34 + dy * 0.28;
    });

    // 3. Stark pure-white glossy highlight band along upper-left bevel
    fillPolyWash(tf([[-40, -124], [-18, -140], [-10, -44], [-34, -28]]), "#ffffff", 250, 0.35);

    // 4. Solid deep-black foam side thickness with crisp white grip grooves
    fillPolyWash(foamSide, "#141414", 255, 0.25);
    brush.set("rotring", "#ffffff", 1.2);
    for (let g = -98; g <= 116; g += 24) {
      const pA = tf([[49, g]])[0], pB = tf([[64, g + 4]])[0];
      brush.line(pA[0], pA[1], pB[0], pB[1]);
    }
    brush.noStroke();

    // 5. Iconic Rubber Y-Strap arched dramatically over footbed + crisp white highlight ribbon!
    const strap = tf([
      [0 * flipStrap, -86], [28 * flipStrap, -34], [48 * flipStrap, 28],
      [34 * flipStrap, 36], [14 * flipStrap, -14], [0 * flipStrap, -54],
      [-16 * flipStrap, -10], [-36 * flipStrap, 36], [-48 * flipStrap, 26],
      [-28 * flipStrap, -36]
    ]);
    fillPolyWash(strap, "#0d0d0d", 255, 0.25);
    fillPolyWash(tf([
      [-2 * flipStrap, -74], [-22 * flipStrap, -34], [-36 * flipStrap, 18],
      [-30 * flipStrap, 20], [-16 * flipStrap, -28], [0 * flipStrap, -62]
    ]), "#ffffff", 248, 0.25);

    // Circular toe-post anchor plug
    const tp = tf([[0, -86]])[0];
    brush.wash("#0a0a0a", 255);
    solidDot(tp[0], tp[1], 11.5 * scX);
    brush.wash("#ffffff", 255);
    solidDot(tp[0] - 2.2, tp[1] - 2.2, 4.2 * scX);
    brush.noWash();

    // 6. Bold tapering manga ink outline
    outlinePoly(soleRim, 3.4, "#0a0a0a", 0.35);
    outlinePoly(foamSide, 1.9, "#0a0a0a", 0.25);
  }

  // Expressive Manga Silhouettes of Scattering Taman Kids & Terrace Roofline!
  function drawTamanBackdropAndKids() {
    // Crisp architectural manga line art of Malaysian terrace houses & chain-link fence at horizon
    brush.set("rotring", "#161616", 1.15);
    // Terrace house pitched rooflines along left & right horizon
    for (const [hx, hw] of [[18, 220], [238, 210], [890, 240]]) {
      brush.line(hx, 610, hx + 32, 562);
      brush.line(hx + 32, 562, hx + hw - 28, 562);
      brush.line(hx + hw - 28, 562, hx + hw, 610);
      brush.line(hx, 610, hx + hw, 610);
      brush.line(hx + 16, 610, hx + 16, 668);
      brush.line(hx + hw - 16, 610, hx + hw - 16, 668);
    }
    // Taman chain-link fence line
    brush.line(-20, 672, 1220, 652);
    brush.line(-20, 636, 1220, 618);
    for (let x = 24; x < 1200; x += 64) brush.line(x, 672, x, 622);
    brush.noStroke();

    // Expressive manga sprinting taman kids scattering wildly in every direction!
    const kids = [
      { x: 144, y: 742, s: 0.78, dir: -1 },
      { x: 264, y: 716, s: 0.62, dir: -1 },
      { x: 1034, y: 696, s: 0.68, dir: 1 }
    ];
    for (const k of kids) {
      push();
      translate(k.x, k.y);
      scale(k.s * k.dir, k.s);
      // Manga running dust cloud
      fillPolyWash([[-48, 52], [-22, 46], [-10, 66], [-42, 72], [-58, 62]], "#e6e6e6", 240, 0.45);
      outlinePoly([[-48, 52], [-22, 46], [-10, 66], [-42, 72], [-58, 62]], 1.2, "#141414", 0.45);
      // Dynamic leaning runner silhouette (head + tousled hair + pumping arms + sprinting legs!)
      fillPolyWash([[-12, -74], [12, -76], [22, -56], [14, -42], [-10, -44], [-18, -58]], "#121212", 255, 0.4);
      fillPolyWash([[-16, -42], [18, -36], [14, 14], [-24, 10]], "#121212", 255, 0.3);
      fillPolyWash([[14, -32], [54, -56], [60, -44], [18, -16]], "#121212", 255, 0.3);
      fillPolyWash([[-16, -30], [-56, -16], [-52, -4], [-14, -14]], "#121212", 255, 0.3);
      fillPolyWash([[4, 10], [44, 52], [30, 64], [-8, 20]], "#121212", 255, 0.3);
      fillPolyWash([[-14, 10], [-46, 56], [-58, 46], [-26, 2]], "#121212", 255, 0.3);
      // Crisp white manga collar & shorts highlight ticks
      brush.set("rotring", "#ffffff", 1.8);
      brush.line(-10, -34, 14, -28);
      brush.line(-18, -2, 12, 2);
      brush.noStroke();
      pop();
    }
  }

  // Crisp Secondary Rectangular Inset Panel (Lower-Right): Friend's Throwing Hand Mid-Release!
  function drawThrowingHandInset() {
    const px = 804, py = 824, pw = 348, ph = 324;

    // 1. Clean pure-white outer manga gutter frame masking speed lines behind!
    fillPolyWash([[px - 16, py - 16], [px + pw + 16, py - 16], [px + pw + 16, py + ph + 16], [px - 16, py + ph + 16]], "#ffffff", 255, 0);

    // 2. Razor-sharp solid pure-black outer panel border (drawn as crisp polygon — ZERO blurry grey halo!)
    const bw = 9;
    fillPolyWash([[px, py], [px + pw, py], [px + pw, py + ph], [px, py + ph]], "#0a0a0a", 255, 0);
    fillPolyWash([[px + bw, py + bw], [px + pw - bw, py + bw], [px + pw - bw, py + ph - bw], [px + bw, py + ph - bw]], "#ffffff", 255, 0);

    // 3. Dramatic halftone gradient corner inside inset top-right
    const insetTone = [[px + 165, py + bw], [px + pw - bw, py + bw], [px + pw - bw, py + 155]];
    screentonePoly(insetTone, 12, (x, y) => ((x - px) / pw) * 0.72 + (1 - (y - py) / ph) * 0.22);

    // 4. Crisp kinetic throw-release lines shooting upper-left!
    brush.set("rotring", "#111111", 1.7);
    for (let i = 0; i < 11; i++) {
      const sy = py + 24 + i * 24;
      brush.line(px + 18, sy, px + 76 + (i % 3) * 18, sy + 28);
    }

    // 5. Anatomical expressive throwing hand splayed cleanly right after flicking the slipper!
    const handFill = [
      [px + 220, py + ph - bw], [px + 186, py + 246], [px + 104, py + 236], [px + 94, py + 216],
      [px + 166, py + 196], [px + 170, py + 168], [px + 74, py + 84], [px + 92, py + 66],
      [px + 192, py + 144], [px + 136, py + 48], [px + 158, py + 38], [px + 228, py + 142],
      [px + 206, py + 66], [px + 226, py + 60], [px + 258, py + 158], [px + 260, py + 106],
      [px + 278, py + 106], [px + 286, py + 188], [px + 336, py + 266], [px + 336, py + ph - bw]
    ];
    fillPolyWash(handFill, "#ffffff", 255, 0.25);

    brush.set("rotring", "#0a0a0a", 2.3);
    // Index finger flicking straight toward upper-left
    brush.spline([[px + 170, py + 170], [px + 112, py + 114], [px + 74, py + 84], [px + 92, py + 66], [px + 194, py + 146]], 0.35);
    // Middle finger outstretched
    brush.spline([[px + 196, py + 144], [px + 158, py + 76], [px + 136, py + 48], [px + 158, py + 38], [px + 230, py + 144]], 0.35);
    // Ring finger
    brush.spline([[px + 232, py + 146], [px + 218, py + 94], [px + 206, py + 66], [px + 226, py + 60], [px + 260, py + 160]], 0.35);
    // Pinky finger
    brush.spline([[px + 262, py + 164], [px + 264, py + 126], [px + 260, py + 106], [px + 278, py + 106], [px + 286, py + 188]], 0.35);
    // Thumb flicked downward
    brush.spline([[px + 168, py + 196], [px + 114, py + 204], [px + 94, py + 216], [px + 104, py + 236], [px + 186, py + 244]], 0.4);
    // Wrist exiting panel bottom-right
    brush.spline([[px + 186, py + 244], [px + 206, py + 282], [px + 222, py + ph - bw]], 0.35);
    brush.spline([[px + 286, py + 188], [px + 318, py + 234], [px + 336, py + 278]], 0.35);

    // Palm crease hatches & knuckle lines
    brush.set("rotring", "#0a0a0a", 1.25);
    brush.spline([[px + 192, py + 188], [px + 234, py + 198], [px + 268, py + 218]], 0.45);
    brush.spline([[px + 208, py + 224], [px + 248, py + 236], [px + 282, py + 256]], 0.45);
    brush.noStroke();

    sparkle(px + 92, py + 144, 17);

    // Crisp fine inner border hairline
    outlinePoly([[px + 15, py + 15], [px + pw - 15, py + 15], [px + pw - 15, py + ph - 15], [px + 15, py + ph - 15]], 1.25, "#0a0a0a", 0);
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(1911);
    noiseSeed(1911);

    background("#ffffff");

    // ---------- 1. LOWER TAMAN TARMAC CIRCULAR SCREENTONE GRADIENT ----------
    const tarmacBand = [[-20, 725], [1220, 692], [1220, 1220], [-20, 1220]];
    screentonePoly(tarmacBand, 15, (_x, y) => constrain((y - 725) / 495, 0.16, 0.72));

    // ---------- 2. RADIATING MANGA SPEED LINES EXPLODING FROM IMPACT ZONE! ----------
    const ix = 590, iy = 555;
    for (let i = 0; i < 72; i++) {
      const a = random(360), aR = (a * Math.PI) / 180;
      const r0 = 185 + random(18, 108);
      const r1 = r0 + random(180, 560);
      const w = random() < 0.22 ? random(2.8, 4.2) : random(0.95, 2.1);
      brush.set("rotring", "#0d0d0d", w);
      brush.line(ix + Math.cos(aR) * r0, iy + Math.sin(aR) * r0, ix + Math.cos(aR) * r1, iy + Math.sin(aR) * r1);
    }
    // Four bold graphic corner slashes
    brush.set("rotring", "#0a0a0a", 4.0);
    brush.line(40, 82, 310, 250);
    brush.line(1162, 158, 882, 338);
    brush.set("rotring", "#0a0a0a", 1.9);
    brush.line(68, 50, 344, 230);
    brush.line(1136, 118, 864, 304);
    brush.noStroke();

    // ---------- 3. RAZOR-CRISP DIAGONAL SHŌJO MANGA PANEL BORDER (PURE SOLID BLACK + WHITE GUTTERS!) ----------
    // Draw diagonal bars using segmented quads strictly intersecting canvas bounds so WebGL renders every pixel!
    const diagStrip = (yOff, halfH, col) => {
      const segs = 6;
      for (let i = 0; i < segs; i++) {
        const x0 = lerp(-680, 680, i / segs);
        const x1 = lerp(-680, 680, (i + 1) / segs) + 4;
        const pts = rotShape([[x0, yOff - halfH], [x1, yOff - halfH], [x1, yOff + halfH], [x0, yOff + halfH]], 600, 588, -13);
        fillPolyWash(pts, col, 255, 0);
      }
    };
    // Crisp pure-white manga gutters & bold solid black parallel diagonal panel border bars slicing across the page!
    diagStrip(-236, 17, "#ffffff");
    diagStrip(-236, 7.2, "#0a0a0a");
    diagStrip(-208, 2.0, "#0a0a0a");

    diagStrip(244, 17, "#ffffff");
    diagStrip(244, 7.2, "#0a0a0a");
    diagStrip(216, 2.0, "#0a0a0a");

    // ---------- 4. TAMAN TERRACE BACKDROP & SCATTERING KIDS ----------
    drawTamanBackdropAndKids();

    // ---------- 5. HERO UPRIGHT 3-SLIPPER BALING SELIPAR PYRAMID! ----------
    fillPolyWash([[332, 938], [516, 910], [696, 944], [656, 988], [486, 996], [322, 968]], "#141414", 240, 0.4);

    // Back upright center slipper
    drawMangaSlipper(512, 742, -2, 0.92, 1.06, 0.86, 1);
    // Left leaning slipper
    drawMangaSlipper(436, 796, 22, 1.02, 1.12, 0.56, 1);
    // Right leaning slipper
    drawMangaSlipper(594, 796, -24, 1.02, 1.12, 0.72, -1);

    sparkle(512, 574, 24);

    // ---------- 6. HERO SPINNING 4TH RUBBER SLIPPER HURTLING STRAIGHT AT THE PYRAMID! ----------
    brush.set("rotring", "#0a0a0a", 2.8);
    brush.spline([[1125, 222], [968, 304], [824, 394]], 0.5);
    brush.set("rotring", "#0a0a0a", 1.8);
    brush.spline([[1158, 288], [992, 368], [855, 454]], 0.5);
    brush.spline([[1062, 174], [918, 256], [786, 342]], 0.5);
    brush.set("rotring", "#0a0a0a", 2.1);
    brush.spline([[646, 354], [750, 294], [876, 336]], 0.6);
    brush.spline([[864, 546], [748, 576], [646, 520]], 0.6);
    brush.noStroke();

    drawMangaSlipper(756, 434, 58, 1.14, 1.18, 0.46, -1);

    // ---------- 7. RAZOR-CRISP SHŌJO DOUBLE EXCLAMATIONS (UPPER LEFT) & IMPACT SPARKLES! ----------
    exclaim(146, 138, 118, -10);
    exclaim(252, 108, 140, 9);

    sparkle(644, 528, 34);
    sparkle(366, 514, 18);
    sparkle(892, 310, 21);
    sparkle(312, 825, 16);
    sparkle(710, 696, 19);
    sparkle(985, 505, 15);

    for (const [fx, fy, fr] of [[615, 480, 7], [680, 560, 5.5], [405, 625, 6], [855, 260, 6.5]]) {
      brush.wash("#ffffff", 255);
      solidDot(fx, fy, fr);
      brush.noWash();
      brush.set("rotring", "#0a0a0a", 1.5);
      brush.circle(fx, fy, fr, 0.15);
      brush.noStroke();
    }

    // ---------- 8. LOWER-RIGHT INSET PANEL: THROWING HAND MID-RELEASE ----------
    drawThrowingHandInset();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
