(function () {
  // Scene 030: Stomping Empty Susu Kotak Cartons (Susu Kotak Program Sekolah)
  // Style: 16mm Kodachrome Documentary Still (inspired by BrushArena ref 025.js)

  const C = {
    skyTeal: "#849E96",
    skyDeep: "#527370",
    halation: "#ECE0B2",
    wallCream: "#CCC3A6",
    wallDado: "#7A877B",
    tobacco: "#5A473B",
    tobaccoDark: "#3E3129",
    soot: "#302A26",
    concrete: "#929084",
    concreteLit: "#D4CCA9",
    concreteDark: "#605D53",
    milkBlue: "#225FA8",
    milkBlueDark: "#153D70",
    milkWhite: "#F5F2E6",
    milkShade: "#CFCAB8",
    gold: "#DBA63F",
    foliage: "#4D7054",
    navyShorts: "#253B59",
    skin: "#B98B68",
    redAccent: "#B83D37"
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
    brush.noMass();
  }

  function plane(pts, tone, alpha = 255) {
    resetBrush();
    brush.wash(tone, alpha);
    brush.beginShape(0);
    for (const [x, y] of pts) brush.vertex(x, y);
    brush.endShape(CLOSE);
    resetBrush();
  }

  function softHatch(pts, tool, tone, wt, sp, ang) {
    resetBrush();
    brush.hatchStyle(tool, tone, wt);
    brush.hatch(sp, ang, { rand: 0.18 });
    brush.beginShape(0);
    for (const [x, y] of pts) brush.vertex(x, y);
    brush.endShape(CLOSE);
    resetBrush();
  }

  function marks(tool, tone, weight, segs) {
    resetBrush();
    brush.set(tool, tone, weight);
    for (const s of segs) brush.line(s[0], s[1], s[2], s[3]);
    resetBrush();
  }

  function drawKodachromeSkyAndCourtyard() {
    // Washed 1990s RTM 16mm archival sky & courtyard garden visible along right arcade
    resetBrush();
    brush.fillBleed(0.24, "out");
    brush.fillTexture(0.45, 0.08);
    brush.fill(C.skyDeep, 95);
    brush.rect(-40, -40, 1280, 360);
    brush.fill("#ABB6A0", 92);
    brush.rect(620, 160, 620, 480);
    resetBrush();

    // Sunlit tropical courtyard shrubs & palm leaves outside corridor columns
    plane([[700, 330], [1210, 265], [1210, 565], [700, 515]], "#5B7A5E", 215);
    plane([[760, 290], [955, 222], [1160, 255], [1210, 395], [750, 425]], C.foliage, 198);
    marks("2B", "#3B563F", 0.72, [
      [945, 345, 1028, 240], [945, 345, 1068, 286], [945, 345, 868, 258]
    ]);

    // Feathered overexposed 16mm Kodachrome halation glow pouring through the sunny corridor arcade!
    resetBrush();
    brush.fillBleed(0.38, "out");
    brush.fillTexture(0.35, 0.03);
    for (const [hx, hy, hr, ha] of [[810, 365, 230, 36], [830, 358, 150, 46], [848, 355, 88, 62]]) {
      brush.fill(C.halation, ha);
      brush.circle(hx, hy, hr, 0.14);
    }
    resetBrush();
  }

  function drawCorridorArchitecture() {
    // Crisp, refined 16mm documentary perspective down a Malaysian Sekolah Kebangsaan corridor!
    const vpx = 745;

    // 1. Concrete corridor ceiling slab (clean tonal plane + refined archival hatching, NO messy blotches!)
    const ceilPts = [[-10, -10], [1210, -10], [1210, 138], [vpx + 42, 315], [vpx - 180, 315], [-10, 118]];
    plane(ceilPts, "#686659");
    softHatch(ceilPts, "2B", "#474239", 0.55, 11, -18);
    marks("2H", "#A69E87", 0.45, [[-10, 118, vpx - 180, 315], [1210, 138, vpx + 42, 315]]);

    // 2. Left classroom corridor wall in institutional cream + olive-teal dado paint
    const leftWall = [[-10, 86], [575, 315], [575, 585], [-10, 916]];
    plane(leftWall, C.wallCream);
    const dado = [[-10, 564], [575, 485], [575, 585], [-10, 916]];
    plane(dado, C.wallDado);
    softHatch(dado, "2B", "#525C53", 0.45, 12, 8);

    // Warm tobacco-brown wooden classroom doors & louvered jalousie windows
    const door1 = [[38, 228], [186, 272], [186, 795], [38, 886]];
    plane(door1, C.tobacco);
    softHatch(door1, "2B", C.tobaccoDark, 0.62, 8, 88);
    marks("2H", "#B39B7A", 0.48, [[56, 258, 170, 292], [56, 540, 170, 535], [56, 258, 56, 860]]);
    // Classroom glass louver jalousie window
    const win1 = [[238, 302], [430, 348], [430, 494], [238, 514]];
    plane(win1, "#3A4845");
    for (let i = 0; i < 6; i++) {
      const t = i / 5;
      marks("2H", "#C2D1C6", 0.52, [[242, lerp(310, 502, t), 426, lerp(354, 486, t)]]);
    }
    marks("2B", C.soot, 0.68, [[238, 302, 430, 348], [430, 348, 430, 494], [238, 514, 430, 494], [238, 302, 238, 514]]);
    // Distant Door 2
    const door2 = [[472, 356], [534, 372], [534, 608], [472, 642]];
    plane(door2, C.tobacco);
    softHatch(door2, "2B", C.tobaccoDark, 0.55, 8, 88);

    // Classroom noticeboard beside Door 1
    const board = [[248, 542], [422, 518], [422, 622], [248, 672]];
    plane(board, "#5B746A");
    plane([[272, 558], [326, 550], [326, 616], [272, 628]], "#EBE3C8", 232);
    plane([[342, 548], [404, 538], [404, 598], [342, 610]], C.gold, 222);
    marks("2B", C.tobacco, 0.8, [[248, 542, 422, 518], [422, 518, 422, 622], [248, 672, 422, 622], [248, 542, 248, 672]]);

    // 3. Smooth concrete corridor floor with crisp architectural sun & shadow bands!
    const floorPts = [[-15, 916], [575, 585], [820, 585], [1215, 960], [1215, 1215], [-15, 1215]];
    plane(floorPts, C.concrete);
    // Bright geometric afternoon sunlight patches slashing across the cement floor
    plane([[165, 816], [755, 675], [968, 792], [280, 1022]], C.concreteLit, 170);
    plane([[440, 665], [725, 598], [805, 640], [525, 725]], "#DCD4B4", 150);

    // Clean, photographic Kodachrome cast pillar shadows across floor (smooth translucent washes + fine 2B grain!)
    const sh1 = [[-10, 962], [435, 845], [568, 976], [-10, 1188]];
    plane(sh1, "#4E4A40", 140);
    softHatch(sh1, "HB", "#3A342C", 0.48, 9, -14);
    const sh2 = [[512, 742], [790, 665], [900, 736], [612, 826]];
    plane(sh2, "#575247", 125);

    // Floor slab seams
    marks("HB", "#58554C", 0.55, [
      [246, 1200, 665, 585], [692, 1200, 738, 585],
      [90, 886, 915, 745], [320, 735, 820, 650]
    ]);

    // 4. Right Square Concrete Corridor Pillars & Sunlit Parapet Ledge!
    const cols = [
      { x: 752, y: 315, w: 32, h: 278 },
      { x: 855, y: 245, w: 48, h: 375 },
      { x: 1025, y: 120, w: 72, h: 560 }
    ];
    for (const col of cols) {
      plane([[col.x, col.y], [col.x + col.w, col.y], [col.x + col.w, col.y + col.h], [col.x, col.y + col.h]], "#C2BA9C");
      const shSide = [[col.x - col.w * 0.34, col.y + 8], [col.x, col.y], [col.x, col.y + col.h], [col.x - col.w * 0.34, col.y + col.h - 10]];
      plane(shSide, "#6A675A");
      softHatch(shSide, "2B", "#423D34", 0.52, 8, 88);
      marks("2H", C.halation, 0.95, [[col.x + col.w - 2, col.y, col.x + col.w - 2, col.y + col.h]]);
    }

    // Concrete corridor parapet ledge holding the neat cluster of Program Susu Sekolah cartons!
    const ledgeTop = [[735, 565], [1215, 655], [1215, 775], [700, 608]];
    const ledgeSide = [[700, 608], [1215, 775], [1215, 1085], [700, 695]];
    plane(ledgeTop, "#D4CCB0");
    plane(ledgeSide, "#6E6A5C");
    softHatch(ledgeSide, "2B", "#423D34", 0.58, 9, 18);
    marks("2H", "#F2EAD0", 0.78, [[732, 568, 1210, 662], [702, 608, 1210, 775]]);
    marks("2B", C.soot, 0.75, [[700, 608, 1215, 775]]);
  }

  function drawSusuKotakUpright(cx, cy, s, angle = 0) {
    // Crisp iconic white-and-cobalt Malaysian Program Susu Sekolah UHT milk carton!
    push();
    translate(cx, cy);
    rotate(angle);
    scale(s, s);

    // Clean tight cast shadow onto sunlit parapet ledge
    plane([[-30, 60], [34, 60], [72, 76], [-8, 76]], "#4A453B", 155);

    // Right 3D brick-pack side panel
    plane([[28, -58], [52, -46], [52, 56], [28, 64]], C.milkShade);
    plane([[28, -22], [52, -12], [52, 24], [28, 22]], C.milkBlueDark);
    // Top folded-ear roof
    plane([[-32, -58], [28, -58], [52, -46], [-8, -46]], "#ECE8D8");
    marks("2B", "#6B685E", 0.55, [[-12, -52, 34, -52]]);

    // Main front brick-pack face!
    plane([[-32, -58], [28, -58], [28, 64], [-32, 64]], C.milkWhite);
    // Classic cobalt Program Susu Sekolah bands
    plane([[-32, -32], [28, -32], [28, 14], [-32, 14]], C.milkBlue);
    plane([[-32, 46], [28, 46], [28, 64], [-32, 64]], C.milkBlue);
    // Stylized school-milk pasture & gold crest emblem
    plane([[-23, -18], [19, -18], [19, 5], [-23, 5]], C.milkWhite);
    plane([[-23, -2], [19, -2], [19, 5], [-23, 5]], "#588A56");
    plane([[-14, -13], [12, -13], [8, -2], [-10, -2]], C.gold);
    resetBrush();
    brush.wash(C.redAccent, 245);
    brush.circle(13, -24, 4.8);
    resetBrush();

    // Tucked clear-wrapped miniature bendy white straw on carton side!
    marks("2B", "#6A727A", 1.3, [[35, -36, 45, 42]]);
    marks("2H", "#FFFFFF", 1.15, [[34, -36, 44, 42], [34, -36, 22, -44]]);

    marks("2B", C.soot, 0.82, [
      [-32, -58, 28, -58], [28, -58, 28, 64], [28, 64, -32, 64], [-32, 64, -32, -58],
      [28, -58, 52, -46], [52, -46, 52, 56], [52, 56, 28, 64], [-32, -58, -8, -46], [-8, -46, 52, -46]
    ]);
    pop();
  }

  function drawStompHeroAction() {
    // === FOREGROUND CINEMATIC HERO: Poised white Bata shoe about to stomp an inflated Susu Kotak! ===
    const mx = 468, my = 978;

    // 1. Tight contact shadow under inflated milk carton
    plane([[mx - 122, my + 24], [mx + 128, my + 12], [mx + 162, my + 62], [mx - 90, my + 74]], "#3D3830", 165);
    softHatch([[mx - 114, my + 28], [mx + 130, my + 18], [mx + 148, my + 56], [mx - 82, my + 68]], "2B", C.soot, 0.65, 5.5, 14);

    // 2. Plump blown-up empty Susu Kotak lying flat on the corridor floor!
    push();
    translate(mx, my);
    rotate(-7);

    // Unfolded side ear wings!
    plane([[-108, -22], [-146, -2], [-102, 24]], C.milkShade);
    plane([[108, -22], [148, 0], [102, 26]], C.milkShade);
    // Thick puffed side wall
    plane([[-108, 12], [108, 12], [104, 52], [-104, 52]], C.milkShade);
    plane([[-52, 12], [58, 12], [56, 52], [-50, 52]], C.milkBlueDark);
    // Bulging air-inflated top panel
    plane([[-108, 12], [-102, -44], [0, -58], [102, -44], [108, 12], [0, 22]], C.milkWhite);
    plane([[-52, 18], [-48, -52], [0, -58], [54, -51], [58, 17], [0, 22]], C.milkBlue);
    // Cream-and-gold school milk emblem on puffed box
    plane([[-28, -36], [28, -36], [30, -2], [-28, -2]], C.milkWhite);
    plane([[-28, -12], [29, -12], [30, -2], [-28, -2]], "#588A56");
    plane([[-15, -28], [16, -28], [12, -12], [-11, -12]], C.gold);
    // Foil straw hole
    resetBrush();
    brush.wash(C.soot, 255);
    brush.circle(78, -22, 4.4);
    resetBrush();
    // Discarded white bendy straw lying beside carton!
    marks("2B", "#524C44", 1.4, [[146, 56, 236, 32]]);
    marks("2H", "#FAF7EC", 1.3, [[144, 54, 234, 30], [234, 30, 252, 50]]);

    // Crisp documentary pencil contours
    marks("2B", C.soot, 1.0, [
      [-108, 12, -102, -44], [-102, -44, 0, -58], [0, -58, 102, -44], [102, -44, 108, 12],
      [108, 12, 0, 22], [0, 22, -108, 12], [-108, 12, -104, 52], [-104, 52, 104, 52], [104, 52, 108, 12],
      [-108, -22, -146, -2], [-146, -2, -102, 24], [108, -22, 148, 0], [148, 0, 102, 26]
    ]);
    pop();

    // 3. NATURAL LEG ENTERING FROM TOP-LEFT (in navy school shorts hem + crisp white sock + Bata shoe mid-stomp!)
    push();
    translate(418, 764);
    rotate(16);

    // Classic Malaysian primary school navy shorts hem entering cleanly from upper edge!
    const shorts = [[-225, -820], [-20, -820], [-25, -455], [-210, -455]];
    plane(shorts, C.navyShorts);
    softHatch(shorts, "2B", "#162438", 0.58, 8, 78);

    // Smooth tapered calf entering white sock (clean skin shading, zero coarse black smudges!)
    const calf = [[-162, -458], [-54, -458], [-22, -166], [-122, -166]];
    plane(calf, C.skin);
    const calfSh = [[-162, -458], [-116, -458], [-78, -166], [-122, -166]];
    plane(calfSh, "#946A4B");
    softHatch(calfSh, "HB", "#6B4B34", 0.45, 7, 82);

    // Crisp white folded Malaysian school sock
    const sock = [[-126, -176], [-18, -176], [-12, -46], [-118, -46]];
    plane(sock, C.milkWhite);
    plane([[-126, -176], [-78, -176], [-72, -46], [-118, -46]], C.milkShade);
    marks("2B", "#6B675D", 0.65, [[-126, -164, -18, -164], [-126, -150, -18, -150]]);

    // Sculpted iconic White Canvas Bata School Shoe poised inches above the inflated carton!
    const sole = [[-144, 48], [178, 48], [184, 76], [164, 88], [-134, 88], [-150, 74]];
    const upper = [
      [-136, 52], [-138, -44], [-118, -78], [-22, -64],
      [50, -40], [128, -10], [168, 22], [178, 50]
    ];
    plane(sole, "#E3DFD2");
    plane([[-148, 72], [182, 72], [164, 88], [-134, 88]], "#524A42");
    softHatch([[-148, 72], [182, 72], [164, 88], [-134, 88]], "2B", C.soot, 0.55, 5, -35);

    plane(upper, C.milkWhite);
    const heelSh = [[-136, 52], [-138, -44], [-118, -78], [-64, -70], [-58, 52]];
    plane(heelSh, C.milkShade);
    softHatch(heelSh, "HB", "#8C8578", 0.45, 6.5, -55);

    // Crisp white rubber Bata toe-cap & iconic cobalt foxing stripe!
    plane([[106, 50], [126, -12], [166, 20], [178, 50]], "#FAF8F0");
    marks("2B", C.milkBlue, 1.35, [[-144, 58, 180, 58]]);

    // Crisp eyelets & criss-crossed laces
    for (let i = 0; i < 4; i++) {
      const t = i / 3;
      const ex = lerp(-4, 100, t), ey = lerp(-54, -12, t);
      resetBrush();
      brush.wash("#4F4A42", 255); brush.circle(ex, ey, 4.2);
      resetBrush();
      marks("2B", "#6B655B", 1.7, [[ex - 5, ey - 2, ex + 13, ey - 17]]);
      marks("2H", "#FFFFFF", 1.35, [[ex - 6, ey - 3, ex + 12, ey - 18]]);
    }

    // Crisp 2B documentary shoe contours
    marks("2B", C.soot, 1.05, [
      [-136, 52, -138, -44], [-138, -44, -118, -78], [-118, -78, -22, -64],
      [-22, -64, 50, -40], [50, -40, 128, -10], [128, -10, 168, 22], [168, 22, 178, 50],
      [-144, 48, 178, 48], [178, 48, 184, 76], [184, 76, 164, 88], [164, 88, -134, 88],
      [-134, 88, -150, 74], [-150, 74, -144, 48], [106, 50, 126, -12]
    ]);
    pop();

    // Subtle 16mm anticipation motion strokes between descending sneaker sole & puffed carton!
    marks("2H", C.halation, 0.9, [
      [378, 882, 366, 916], [462, 892, 464, 922], [540, 880, 558, 912]
    ]);
  }

  function draw16mmFilmGateAndGrain() {
    // Soft rounded 16mm projector gate corner vignette (matching ref 025.js!)
    for (let i = 0; i < 12; i++) {
      const s = 1 - i / 12;
      const rim = [];
      for (let a = 0; a < 360; a += 10) {
        const u = cos(a), v = sin(a), p = 0.66;
        rim.push([
          602 + Math.sign(u) * pow(abs(u), p) * (788 - 200 * s),
          594 + Math.sign(v) * pow(abs(v), p) * (802 - 202 * s)
        ]);
      }
      const out = rim.map(([x, y]) => [602 + (x - 602) * 2.35, 594 + (y - 594) * 2.35]);
      for (let j = 0; j < rim.length; j++) {
        const k = (j + 1) % rim.length;
        const xs = [rim[j][0], rim[k][0], out[j][0], out[k][0]];
        const ys = [rim[j][1], rim[k][1], out[j][1], out[k][1]];
        if (min(xs) > 1200 || max(xs) < 0 || min(ys) > 1200 || max(ys) < 0) continue;
        plane([rim[j], rim[k], out[k], out[j]], "#2B231D", 11);
      }
    }

    // Fine authentic 16mm Kodachrome silver-halide spray grain (delicate & photographic!)
    for (const [tone, wt] of [
      [color(48, 42, 37, 26), 0.28],
      [color(232, 220, 184, 24), 0.24],
      [color(94, 75, 56, 22), 0.34]
    ]) {
      resetBrush();
      brush.set("spray", tone, wt);
      for (let i = 0; i < 220; i++) {
        const x = random(-10, 1200), y = random(0, 1200);
        brush.line(x, y, x + random(5, 18), y + random(-3, 3));
      }
    }
    resetBrush();

    // 6 delicate vertical 2H film emulsion scratches running down the archival frame
    for (const [x, y, h, wt] of [
      [88, 28, 920, 0.34], [295, 10, 520, 0.24], [648, 195, 780, 0.22],
      [892, 65, 840, 0.26], [1088, 22, 1060, 0.36], [1142, 140, 680, 0.2]
    ]) {
      let yy = y;
      while (yy < y + h) {
        const len = min(random(14, 138), y + h - yy);
        brush.set("2H", color(232, 220, 185, random(52, 132)), wt);
        brush.line(x, yy, x + random(-0.8, 0.8), yy + len);
        yy += len + random(14, 98);
      }
    }
    marks("HB", color(62, 50, 38, 86), 0.26, [
      [96, 42, 96, 265], [652, 380, 652, 610], [1124, 240, 1125, 760]
    ]);
    resetBrush();
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(3021);
    noiseSeed(3021);
    background(C.skyTeal);

    drawKodachromeSkyAndCourtyard();
    drawCorridorArchitecture();

    drawSusuKotakUpright(802, 564, 0.68, -2);
    drawSusuKotakUpright(888, 596, 0.85, 1);
    drawSusuKotakUpright(988, 636, 1.06, -1.5);
    drawSusuKotakUpright(1098, 684, 1.24, 2);

    drawStompHeroAction();
    draw16mmFilmGateAndGrain();

    resetBrush();
    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
