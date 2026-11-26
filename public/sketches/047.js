(function () {
  // 047 — Puddles Reflecting Neon Shophouses (Lopak Hujan di Jalan Pekan Lama)
  // Style: Fractured Gouache & Crosshatch Noir (Ref 076.js)

  const PAL = {
    ink: "#090D14",
    ground: "#111720",
    deepSlate: "#1E283C",
    midSlate: "#33475E",
    steel: "#556E8A",
    mistBlue: "#6A82A8",
    paleSky: "#A4BBD4",
    plasterCream: "#DDD0B6",
    plasterMint: "#8FA8A4",
    plasterRose: "#C29B92",
    neonRed: "#E33D3D",
    neonRedBright: "#FF847A",
    neonJade: "#38A88A",
    neonJadeBright: "#82E8CB",
    neonGold: "#F2BD44",
    neonGoldBright: "#FFF2B2"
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
    brush.noMass();
    brush.noField();
    brush.noClip();
  }

  function tracePoly(pts, close = true) {
    brush.beginShape(0);
    for (let i = 0; i < pts.length; i++) brush.vertex(pts[i][0], pts[i][1]);
    brush.endShape(close ? CLOSE : undefined);
  }

  function washPoly(pts, col, alpha = 255) {
    resetBrush();
    brush.wash(col, alpha);
    tracePoly(pts, true);
    brush.noWash();
  }

  function fillPoly(pts, col, alpha = 140, bleed = 0.14, tex = 0.5) {
    resetBrush();
    brush.fill(col, alpha);
    brush.fillBleed(bleed, "out");
    brush.fillTexture(tex, 0.4);
    tracePoly(pts, true);
    brush.noFill();
  }

  function hatchPoly(pts, dist, angle, brushName, col, weight, opts = {}) {
    resetBrush();
    brush.hatchStyle(brushName, col, weight);
    brush.hatch(dist, angle, Object.assign({ rand: 0.14, continuous: false, gradient: 0 }, opts));
    tracePoly(pts, true);
    brush.noHatch();
  }

  function crossHatchPoly(pts, d1, a1, d2, a2, brushName, col, weight) {
    hatchPoly(pts, d1, a1, brushName, col, weight);
    hatchPoly(pts, d2, a2, brushName, col, weight * 0.9);
  }

  function strokePoly(pts, brushName, col, weight, closed = true) {
    resetBrush();
    brush.set(brushName, col, weight);
    tracePoly(pts, closed);
  }

  function jaggedLine(x1, y1, x2, y2, segs, jitter, brushName, col, weight) {
    resetBrush();
    brush.set(brushName, col, weight);
    const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len, ny = dx / len;
    brush.beginShape(0);
    for (let i = 0; i <= segs; i++) {
      const t = i / segs, amp = (i === 0 || i === segs) ? 0 : jitter;
      const off = random(-amp, amp);
      brush.vertex(x1 + dx * t + nx * off, y1 + dy * t + ny * off);
    }
    brush.endShape();
  }

  function drawTwilightSkyShards() {
    washPoly([[-20, -20], [1220, -20], [1220, 680], [-20, 680]], PAL.deepSlate, 255);
    const shards = [
      { pts: [[250, -20], [590, -20], [640, 610], [440, 610]], col: PAL.midSlate, a: 235 },
      { pts: [[435, -20], [745, -20], [685, 610], [538, 610]], col: PAL.steel, a: 215 },
      { pts: [[515, -20], [665, -20], [632, 610], [568, 610]], col: PAL.mistBlue, a: 205 },
      { pts: [[562, 110], [642, 85], [632, 610], [575, 610]], col: PAL.paleSky, a: 125 },
      { pts: [[-20, -20], [320, -20], [460, 490], [-20, 420]], col: PAL.ground, a: 235 },
      { pts: [[860, -20], [1220, -20], [1220, 450], [740, 490]], col: PAL.ground, a: 235 }
    ];
    for (const s of shards) washPoly(s.pts, s.col, s.a);
    crossHatchPoly([[0, 0], [465, 0], [538, 430], [0, 390]], 18, 30, 24, -48, "charcoal", PAL.ink, 0.92);
    crossHatchPoly([[725, 0], [1200, 0], [1200, 410], [672, 430]], 18, 145, 24, 58, "charcoal", PAL.ink, 0.92);
  }

  function drawShophouseWing(side) {
    // Ornate two-story pre-war Malaysian heritage shophouses (Penang/Ipoh/Melaka Straits-Eclectic!)
    const xMap = (u) => side === -1 ? lerp(-20, 500, u) : lerp(1220, 700, u);
    const roofY = (u) => lerp(95, 482, Math.pow(u, 0.88)) + (side === -1 ? 0 : 14);
    const midY = (u) => lerp(432, 558, u);
    const floorY = (u) => lerp(685, 612, u);

    const bays = side === -1
      ? [
          { u0: 0.0, u1: 0.35, col: PAL.plasterCream, sh: false, archCol: PAL.neonGold },
          { u0: 0.35, u1: 0.68, col: PAL.plasterMint, sh: true, archCol: PAL.neonJade },
          { u0: 0.68, u1: 1.0, col: PAL.midSlate, sh: true, archCol: PAL.neonRed }
        ]
      : [
          { u0: 0.0, u1: 0.36, col: PAL.plasterRose, sh: true, archCol: PAL.neonGold },
          { u0: 0.36, u1: 0.70, col: PAL.plasterCream, sh: false, archCol: PAL.neonRed },
          { u0: 0.70, u1: 1.0, col: PAL.midSlate, sh: true, archCol: PAL.neonJade }
        ];

    for (let bi = 0; bi < bays.length; bi++) {
      const b = bays[bi];
      const lean = -side * (20 - bi * 6);
      const x0 = xMap(b.u0), x1 = xMap(b.u1);
      const yT0 = roofY(b.u0), yT1 = roofY(b.u1);
      const yM0 = midY(b.u0), yM1 = midY(b.u1);
      const yB0 = floorY(b.u0), yB1 = floorY(b.u1);

      // Ornate Straits-Eclectic curved parapet/pediment crown above upper facade!
      const mxTop = (x0 + x1) * 0.5 + lean * 0.85;
      const myTop = (yT0 + yT1) * 0.5 - (46 - bi * 12);
      const upper = [[x0, yM0], [x1, yM1], [x1 + lean * 0.7, yT1], [mxTop, myTop], [x0 + lean, yT0]];
      washPoly(upper, b.col, 238);
      if (b.sh) crossHatchPoly(upper, 13, 35 * side, 17, -45 * side, "charcoal", PAL.deepSlate, 0.9);
      else hatchPoly(upper, 19, 76, "2B", PAL.deepSlate, 0.75);

      // Decorative vertical pilasters between shophouse bays
      strokePoly([[x0, yM0], [x0 + lean, yT0]], "marker", PAL.ink, 1.8, false);
      strokePoly([[x1, yM1], [x1 + lean * 0.7, yT1]], "marker", PAL.ink, 1.8, false);

      // Tall upper-floor Malaysian timber-louvered shophouse shutters (tingkap kayu)!
      const nWin = bi === 2 ? 1 : 2;
      for (let w = 0; w < nWin; w++) {
        const wu0 = lerp(b.u0, b.u1, (w + 0.16) / nWin);
        const wu1 = lerp(b.u0, b.u1, (w + 0.80) / nWin);
        const wx0 = xMap(wu0) + lean * 0.42, wx1 = xMap(wu1) + lean * 0.42;
        const wyT = lerp(roofY(wu0), midY(wu0), 0.22);
        const wyB = lerp(roofY(wu0), midY(wu0), 0.84);
        const wPoly = [[wx0, wyT], [wx1, wyT - 12 * side], [wx1 - lean * 0.15, wyB - 8 * side], [wx0 - lean * 0.15, wyB]];
        const lit = (bi === 0 && w === 1) || (bi === 1 && w === 0);
        washPoly(wPoly, lit ? PAL.neonGold : "#16202E", lit ? 232 : 245);
        strokePoly(wPoly, "marker", PAL.ink, 1.3, true);
        // Horizontal wooden shutter louver bars
        for (let t = 0.22; t <= 0.78; t += 0.18) {
          jaggedLine(lerp(wx0, wx0 - lean * 0.15, t), lerp(wyT, wyB, t), lerp(wx1, wx1 - lean * 0.15, t), lerp(wyT - 12 * side, wyB - 8 * side, t), 2, 0.6, "2B", PAL.ink, 0.75);
        }
      }

      // Ground-floor KAKI LIMA arched colonnade glowing warmly out onto wet street!
      const colonnade = [[x0, yM0], [x1, yM1], [x1, yB1], [x0, yB0]];
      washPoly(colonnade, PAL.ground, 250);

      const archU0 = lerp(b.u0, b.u1, 0.15), archU1 = lerp(b.u0, b.u1, 0.85);
      const ax0 = xMap(archU0), ax1 = xMap(archU1), am = (ax0 + ax1) * 0.5;
      const ayTop = lerp(yM0, yM1, 0.5) + 20;
      const ayBot0 = floorY(archU0), ayBot1 = floorY(archU1);
      const archPoly = [
        [ax0, ayBot0], [ax0, ayTop + 34], [lerp(ax0, am, 0.52), ayTop + 6],
        [am, ayTop], [lerp(am, ax1, 0.48), ayTop + 8], [ax1, ayTop + 34], [ax1, ayBot1]
      ];
      washPoly(archPoly, b.archCol, bi === 2 ? 155 : 205);
      hatchPoly(archPoly, 14, 90, "2B", PAL.deepSlate, 0.68);
      strokePoly(archPoly, "marker", PAL.ink, 1.5, true);

      strokePoly(upper, "marker", PAL.ink, 1.65, true);
      strokePoly(colonnade, "marker", PAL.ink, 1.75, true);
    }

    // CANTILEVERED RETRO HANGING NEON SHOPHOUSE SIGNBOARDS (Asymmetric Pekan Lama charm!)
    const signs = side === -1
      ? [
          { x: 168, y: 245, w: 68, h: 185, col: PAL.neonRed, hi: PAL.neonRedBright },
          { x: 312, y: 372, w: 56, h: 138, col: PAL.neonJade, hi: PAL.neonJadeBright },
          { x: 416, y: 452, w: 48, h: 92, col: PAL.neonGold, hi: PAL.neonGoldBright }
        ]
      : [
          { x: 966, y: 232, w: 72, h: 192, col: PAL.neonJade, hi: PAL.neonJadeBright },
          { x: 826, y: 365, w: 58, h: 142, col: PAL.neonRed, hi: PAL.neonRedBright },
          { x: 738, y: 448, w: 48, h: 92, col: PAL.neonGold, hi: PAL.neonGoldBright }
        ];

    for (const sg of signs) {
      const sk = -side * 12;
      const pts = [[sg.x, sg.y], [sg.x + sg.w, sg.y + sk], [sg.x + sg.w - sk * 0.4, sg.y + sg.h + sk], [sg.x - sk * 0.4, sg.y + sg.h]];
      fillPoly([[sg.x - 28, sg.y - 24], [sg.x + sg.w + 28, sg.y - 24], [sg.x + sg.w + 28, sg.y + sg.h + 24], [sg.x - 28, sg.y + sg.h + 24]], sg.col, 95, 0.55, 0.3);
      washPoly(pts, sg.col, 252);
      const inner = [[sg.x + 8, sg.y + 8], [sg.x + sg.w - 8, sg.y + sk + 8], [sg.x + sg.w - sk * 0.4 - 8, sg.y + sg.h + sk - 8], [sg.x - sk * 0.4 + 8, sg.y + sg.h - 8]];
      strokePoly(inner, "2B", sg.hi, 1.4, true);
      strokePoly(pts, "marker", PAL.ink, 1.65, true);

      // Stylized kopitiam/kedai ubat vertical neon strokes (pure brushwork, zero text!)
      resetBrush();
      brush.set("charcoal", sg.hi, 1.35);
      const nGlyph = Math.floor(sg.h / 34);
      for (let g = 0; g < nGlyph; g++) {
        const gy = sg.y + 24 + g * 32, gx = sg.x + sg.w * 0.5 - sk * 0.15;
        brush.line(gx - 12, gy, gx + 12, gy + sk * 0.15);
        brush.line(gx, gy - 8, gx, gy + 10);
        if (g % 2 === 0) brush.line(gx - 9, gy + 9, gx + 9, gy + 9);
      }
      jaggedLine(side === -1 ? sg.x - 42 : sg.x + sg.w + 42, sg.y + 24, side === -1 ? sg.x : sg.x + sg.w, sg.y + 24, 2, 1, "marker", PAL.ink, 1.3);
      jaggedLine(side === -1 ? sg.x - 42 : sg.x + sg.w + 42, sg.y + sg.h - 24, side === -1 ? sg.x : sg.x + sg.w, sg.y + sg.h - 24, 2, 1, "marker", PAL.ink, 1.3);
    }
  }

  function drawDistantStreetlights() {
    for (const [lx, ly, r] of [[530, 548, 12], [670, 548, 12], [566, 578, 8], [634, 578, 8], [600, 598, 6]]) {
      resetBrush();
      brush.fill(PAL.neonGold, 90);
      brush.fillBleed(0.65, "out");
      brush.circle(lx, ly, r * 3.8, 0.5);
      brush.noFill();
      brush.wash(PAL.neonGoldBright, 252);
      brush.circle(lx, ly, r, 0.2);
      brush.noWash();
    }
  }

  // VERTICAL SHIMMERING NEON PUDDLE REFLECTION COLUMNS FRACTURED BY EXPRESSIONIST SAWTOOTH RIPPLES!
  function drawPuddleReflectionColumn(xTop, xBot, wTop, wBot, y0, y1, baseCol, brightCol) {
    // 1. Soft vertical wet watercolor sheen column on rain-slicked tarmac
    fillPoly([
      [xTop - wTop * 0.72, y0], [xTop + wTop * 0.72, y0],
      [xBot + wBot * 0.78, y1], [xBot - wBot * 0.78, y1]
    ], baseCol, 120, 0.35, 0.4);

    // 2. Stacked Expressionist sawtooth water-shimmer shards strictly inside this neon column!
    let cy = y0;
    let idx = 0;
    while (cy < y1) {
      const t = (cy - y0) / (y1 - y0);
      const segH = lerp(12, 34, t);
      const cx = lerp(xTop, xBot, t) + sin(idx * 65) * lerp(8, 26, t);
      const hw = lerp(wTop, wBot, t) * random(0.45, 0.92);
      const shard = [
        [cx - hw, cy + random(-4, 4)],
        [cx - hw * 0.35, cy - segH * 0.35],
        [cx + hw * 0.35, cy + segH * 0.15],
        [cx + hw, cy - random(2, 6)],
        [cx + hw * 0.75, cy + segH * 0.85],
        [cx, cy + segH * 0.52],
        [cx - hw * 0.75, cy + segH * 0.92]
      ];
      washPoly(shard, idx % 3 === 0 ? brightCol : baseCol, idx % 2 === 0 ? 225 : 175);
      if (idx % 2 === 1) hatchPoly(shard, 11, 14, "charcoal", PAL.ink, 0.85);
      strokePoly(shard.slice(0, 4), "marker", PAL.ink, lerp(0.7, 1.35, t), false);
      cy += segH * 1.18;
      idx++;
    }
  }

  function drawWetTarmacMirror() {
    // Deep glistening wet charcoal-indigo tarmac spanning y = 610..1220
    washPoly([[-20, 610], [1220, 610], [1220, 1220], [-20, 1220]], PAL.ground, 255);
    fillPoly([[0, 615], [1200, 615], [1200, 1200], [0, 1200]], PAL.deepSlate, 155, 0.16, 0.5);

    // Central cool misty sky reflection lane down the wet street
    drawPuddleReflectionColumn(600, 600, 75, 195, 622, 1190, PAL.steel, PAL.paleSky);

    // VERTICAL GLOWING REFLECTION COLUMNS directly mirroring every signboard & kaki lima arch above!
    // Left crimson kopitiam sign reflection
    drawPuddleReflectionColumn(198, 125, 82, 165, 675, 1195, PAL.neonRed, PAL.neonRedBright);
    // Left jade pharmacy sign reflection
    drawPuddleReflectionColumn(336, 285, 68, 128, 650, 1185, PAL.neonJade, PAL.neonJadeBright);
    // Left-mid golden streetlamp & arch reflection
    drawPuddleReflectionColumn(468, 445, 58, 112, 635, 1180, PAL.neonGold, PAL.neonGoldBright);
    // Right-mid golden lamp reflection
    drawPuddleReflectionColumn(732, 755, 58, 112, 635, 1180, PAL.neonGold, PAL.neonGoldBright);
    // Right crimson sign reflection
    drawPuddleReflectionColumn(858, 912, 68, 128, 650, 1185, PAL.neonRed, PAL.neonRedBright);
    // Right jade sign reflection
    drawPuddleReflectionColumn(1004, 1082, 82, 165, 675, 1195, PAL.neonJade, PAL.neonJadeBright);

    // Fractured Expressionist dark damp roadside kerbs framing left & right lower edges
    const kerbL = [[-20, 685], [140, 745], [52, 955], [-20, 1045]];
    const kerbR = [[1220, 685], [1060, 745], [1148, 955], [1220, 1045]];
    for (const kb of [kerbL, kerbR]) {
      washPoly(kb, PAL.ink, 232);
      crossHatchPoly(kb, 13, 28, 17, -42, "charcoal", PAL.ink, 1.15);
    }

    // Concentric elliptical raindrop ripple rings glittering across the neon mirror puddles!
    const ripples = [
      [225, 965, 95, 23, PAL.neonRedBright],
      [585, 905, 118, 27, PAL.neonGoldBright],
      [965, 985, 98, 24, PAL.neonJadeBright],
      [412, 1082, 122, 28, PAL.neonJadeBright],
      [782, 1098, 112, 26, PAL.neonRedBright],
      [602, 1138, 102, 24, PAL.paleSky]
    ];
    for (const [cx, cy, rx, ry, col] of ripples) {
      for (const sc of [1.0, 0.60, 0.26]) {
        const ring = [];
        for (let a = 0; a <= 360; a += 22) ring.push([cx + cos(a) * rx * sc, cy + sin(a) * ry * sc]);
        strokePoly(ring, "2B", col, sc > 0.7 ? 1.2 : 0.85, true);
      }
    }
  }

  function drawPedestriansWithUmbrellas() {
    // Expressive striding silhouettes beneath vivid yellow & clear umbrellas + wet mirror reflections!
    const ux = 552, uy = 626;
    // Shimmering inverted puddle reflection of yellow umbrella & striding figure directly below!
    fillPoly([[ux - 74, 835], [ux + 74, 835], [ux + 48, 905], [ux - 48, 905]], PAL.neonGold, 155, 0.25, 0.35);
    washPoly([[ux - 22, 772], [ux + 20, 772], [ux + 14, 845], [ux - 16, 845]], PAL.ink, 155);

    // Pedestrian 1: Striding silhouette in flared rain jacket + bent walking legs + bag
    const coat1 = [[ux - 16, 650], [ux + 16, 648], [ux + 32, 738], [ux + 4, 748], [ux - 34, 740]];
    washPoly(coat1, PAL.ink, 255);
    // Warm yellow under-umbrella rim light across shoulders!
    jaggedLine(ux - 16, 650, ux + 16, 648, 3, 1, "2B", PAL.neonGoldBright, 1.3);
    // Striding legs & umbrella handle
    jaggedLine(ux - 6, 742, ux - 22, 796, 2, 1.2, "marker", PAL.ink, 2.3);
    jaggedLine(ux + 10, 742, ux + 28, 792, 2, 1.2, "marker", PAL.ink, 2.3);
    jaggedLine(ux + 4, uy - 44, ux + 6, 678, 2, 0.8, "marker", PAL.ink, 1.2);
    // Lush curved glowing golden-yellow umbrella dome!
    const umbY = [
      [ux - 82, uy + 10], [ux - 54, uy - 24], [ux, uy - 42], [ux + 54, uy - 22], [ux + 82, uy + 12],
      [ux + 42, uy + 2], [ux, uy + 8], [ux - 42, uy + 2]
    ];
    washPoly(umbY, PAL.neonGold, 255);
    washPoly([[ux - 54, uy - 24], [ux, uy - 42], [ux + 14, uy + 4], [ux - 42, uy + 2]], PAL.neonGoldBright, 195);
    strokePoly(umbY, "marker", PAL.ink, 1.85, true);
    jaggedLine(ux, uy - 42, ux - 42, uy + 2, 2, 0.8, "marker", PAL.ink, 1.05);
    jaggedLine(ux, uy - 42, ux + 42, uy + 2, 2, 0.8, "marker", PAL.ink, 1.05);

    // Pedestrian 2: Companion walking under translucent cool rain-lit clear umbrella!
    const px = 674, py = 646;
    fillPoly([[px - 58, 825], [px + 58, 825], [px + 38, 875], [px - 38, 875]], PAL.paleSky, 115, 0.25, 0.35);
    const coat2 = [[px - 14, 668], [px + 14, 666], [px + 26, 744], [px - 24, 746]];
    washPoly(coat2, PAL.ink, 252);
    jaggedLine(px - 14, 668, px + 14, 666, 2, 1, "2B", PAL.paleSky, 1.15);
    jaggedLine(px - 6, 744, px - 18, 790, 2, 1.0, "marker", PAL.ink, 2.0);
    jaggedLine(px + 8, 744, px + 22, 788, 2, 1.0, "marker", PAL.ink, 2.0);
    const umbC = [
      [px - 66, py + 8], [px - 40, py - 22], [px, py - 36], [px + 40, py - 20], [px + 66, py + 10],
      [px + 32, py + 2], [px, py + 6], [px - 32, py + 2]
    ];
    washPoly(umbC, PAL.paleSky, 195);
    strokePoly(umbC, "marker", PAL.ink, 1.6, true);
    jaggedLine(px, py - 36, px - 32, py + 2, 2, 0.8, "2B", PAL.ink, 1.0);
    jaggedLine(px, py - 36, px + 32, py + 2, 2, 0.8, "2B", PAL.ink, 1.0);
  }

  function drawRainSlashes() {
    resetBrush();
    brush.set("2B", PAL.paleSky, 0.56);
    for (let i = 0; i < 155; i++) {
      const rx = random(-20, 1220), ry = random(-20, 1140), len = random(45, 120);
      brush.line(rx, ry, rx - len * 0.22, ry + len);
    }
    brush.set("2B", PAL.neonGoldBright, 0.72);
    for (let i = 0; i < 24; i++) {
      const rx = random(340, 860), ry = random(580, 1080);
      brush.line(rx, ry, rx - 14, ry + 56);
    }
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(4728);
    noiseSeed(4728);
    background(PAL.ground);

    drawTwilightSkyShards();
    drawShophouseWing(-1);
    drawShophouseWing(1);
    drawDistantStreetlights();
    drawWetTarmacMirror();
    drawPedestriansWithUmbrellas();
    drawRainSlashes();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
