(function () {
  // 041 — Heavy Monsoon Rain on a Zinc Roof (Hujan Lebat di Atas Bumbung Zink)
  // Style: Chiaroscuro Dust-Shafts & Rain-Tick Nocturne (Ref 081.js)

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);
  }

  function resetState() {
    brush.noStroke();
    brush.noFill();
    brush.noWash();
    brush.noHatch();
    brush.noMass();
    brush.noField();
    brush.noClip();
  }

  function polyShape(pts) {
    brush.beginShape(0);
    for (let i = 0; i < pts.length; i++) brush.vertex(pts[i][0], pts[i][1]);
    brush.endShape(CLOSE);
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(4129);
    noiseSeed(4129);
    background("#181009");

    const lipY = (x) => 136 + (x / 1200) * 210;

    // 1. DEEP COZY VERANDAH INTERIOR (LEFT) & STORMY MONSOON SKY (RIGHT)
    resetState();
    brush.wash("#160E08", 255);
    brush.rect(0, 0, 1200, 1200, "corner");

    // Rich stormy slate-indigo monsoon atmosphere outside the open kitchen porch
    brush.wash("#1D2C3F", 255);
    polyShape([[435, 190], [1200, 310], [1200, 995], [435, 995]]);
    brush.wash("#2A3F57", 170);
    polyShape([[460, 210], [1200, 325], [1200, 745], [460, 725]]);
    brush.wash("#46607A", 95);
    polyShape([[540, 240], [1200, 340], [1200, 560], [540, 515]]);
    brush.noWash();

    // Soft atmospheric storm cloud drift
    brush.fill("#5E7891", 62);
    brush.fillBleed(0.55, "out");
    brush.fillTexture(0.35, 0.15);
    brush.circle(780, 390, 240, 0.6);
    brush.circle(1050, 440, 220, 0.6);
    brush.noFill();

    // 2. DISTANT STORMY KAMPUNG ROOFTOPS & WIND-WHIPPED BANANA/COCONUT TREES
    resetState();
    // Blurred distant neighbor Malaysian terracotta roofs & misty warm porch glow
    brush.wash("#352424", 210);
    polyShape([[595, 765], [755, 668], [935, 765], [935, 895], [595, 895]]);
    brush.wash("#462B24", 195);
    polyShape([[880, 785], [1055, 692], [1210, 775], [1210, 915], [880, 915]]);
    // Tiny distant cozy neighbor window lights glowing softly through rain mist!
    brush.wash("#E8A444", 145);
    brush.rect(728, 792, 34, 42, "corner");
    brush.rect(1038, 810, 32, 38, "corner");
    brush.noWash();

    // Dramatic bending dark-emerald banana cluster & storm-tossed coconut palm
    brush.wash("#193426", 225);
    polyShape([[865, 990], [902, 725], [936, 725], [916, 990]]);
    const bLeaves = [
      [[922, 745], [1040, 640], [1185, 650], [1110, 720], [935, 772]],
      [[905, 738], [768, 665], [685, 712], [792, 755], [915, 768]],
      [[922, 782], [1082, 752], [1192, 805], [1065, 835], [922, 808]],
      [[545, 855], [678, 770], [778, 795], [688, 852], [552, 882]]
    ];
    for (const lp of bLeaves) polyShape(lp);
    brush.noWash();
    // Wet silver highlights catching storm light on banana leaf spines
    brush.set("2H", "#5E8672", 0.85);
    brush.spline([[922, 745], [1045, 675], [1155, 678]], 0.5);
    brush.spline([[905, 738], [790, 705], [712, 720]], 0.5);

    // Tall bending coconut palm on far right edge
    brush.set("charcoal", "#14291E", 2.3);
    brush.spline([[1100, 995], [1072, 815], [1085, 635], [1128, 488]], 0.5);
    brush.set("2B", "#274D36", 1.3);
    const palmFronds = [
      [[1128, 488], [1038, 448], [952, 478]],
      [[1128, 488], [1048, 505], [978, 558]],
      [[1128, 488], [1185, 442], [1225, 468]],
      [[1128, 488], [1188, 515], [1230, 565]],
      [[1128, 488], [1102, 418], [1048, 404]]
    ];
    for (const pf of palmFronds) brush.spline(pf, 0.65);

    // 3. LEFT SHELTERED TIMBER VERANDAH WALL & COZY GLOWING LOUVERED WINDOW
    resetState();
    brush.wash("#1E130B", 255);
    brush.rect(0, 145, 430, 1055, "corner");
    brush.noWash();

    // Smudged charcoal vertical wall planks (Ref 081.js texture)
    for (let x = 0; x < 415; x += 68) {
      brush.mass("2B", x % 136 === 0 ? "#291A0E" : "#22150B", { precision: 0.35, strength: 0.58, gradient: 0.08, outline: false });
      brush.rect(x + 2, 165, 60, 820, "corner");
      brush.noMass();
      brush.set("charcoal", "#120A05", 0.85);
      brush.line(x, 165, x, 985);
    }

    // Crisp timber porch pillar dividing warm kitchen verandah from torrential monsoon
    brush.wash("#170E08", 255);
    brush.rect(406, 195, 52, 990, "corner");
    brush.noWash();
    brush.mass("charcoal", "#120B06", { precision: 0.3, strength: 0.68, outline: false });
    brush.rect(408, 195, 48, 990, "corner");
    brush.noMass();
    // Warm amber edge highlight kissing the left edge of the timber pillar
    brush.set("2H", "#E8AA48", 1.25);
    brush.line(408, 345, 408, 865);
    // Cool wet silver rim highlight kissing the right storm-facing edge of the pillar
    brush.set("2H", "#98B4CA", 1.15);
    brush.line(456, 225, 456, 980);

    // GLOWING WARM MALAYSIAN KITCHEN LOUVERED WINDOW (Tingkap Nako / Wooden Slats)
    resetState();
    const wx = 78, wy = 355, ww = 252, wh = 368;
    // Soft warm amber halo radiating onto surrounding shadowed timber planks
    for (let k = 3; k >= 1; k--) {
      brush.wash("#F0A842", 18 + (3 - k) * 12);
      brush.rect(wx - k * 14, wy - k * 14, ww + k * 28, wh + k * 28, "corner");
    }
    brush.wash("#F5B84E", 248);
    brush.rect(wx, wy, ww, wh, "corner");
    brush.wash("#FCE49E", 235);
    brush.rect(wx + 12, wy + 16, ww - 24, wh - 32, "corner");
    brush.wash("#FFF7D6", 205);
    brush.rect(wx + 28, wy + 45, ww - 56, wh - 115, "corner");
    brush.noWash();

    // Crisp dark wooden window frame, central mullion & horizontal angled louver blades
    brush.set("charcoal", "#24150B", 2.2);
    brush.rect(wx, wy, ww, wh, "corner");
    brush.line(wx + ww * 0.5, wy, wx + ww * 0.5, wy + wh);
    for (let ly = wy + 34; ly < wy + wh - 10; ly += 32) {
      brush.set("2B", "#3B2412", 1.35);
      brush.line(wx + 4, ly, wx + ww - 4, ly - 5);
      brush.set("2H", "#FFF8DC", 0.95);
      brush.line(wx + 6, ly + 4, wx + ww - 6, ly - 1);
    }

    // 4. SHADOWED CONCRETE VERANDAH FLOOR & FLOODED BRICK-EDGED LONGKANG DRAIN
    resetState();
    brush.wash("#1F1610", 252);
    polyShape([[0, 965], [512, 965], [462, 1200], [0, 1200]]);
    // Flooded storm-blue drain water right bottom
    brush.wash("#1D2C3D", 255);
    polyShape([[462, 968], [1200, 968], [1200, 1200], [422, 1200]]);
    brush.wash("#354F69", 145);
    polyShape([[505, 995], [1200, 995], [1200, 1185], [465, 1185]]);
    // Weathered terracotta brick drain lip separating porch from drain
    brush.wash("#593225", 245);
    polyShape([[462, 958], [534, 958], [492, 1200], [422, 1200]]);
    brush.noWash();
    brush.set("charcoal", "#170E0A", 1.4);
    brush.line(462, 958, 422, 1200);
    brush.line(534, 958, 492, 1200);
    for (let by = 986; by < 1190; by += 34) {
      const t = (by - 958) / 242;
      const bx = lerp(462, 422, t);
      brush.line(bx, by, bx + 68, by + 2);
    }

    // 5. LUMINOUS STRAIGHT BUTTER-GOLD DIAGONAL LIGHT SHAFTS (Clean layered washes — zero blobby bleed rings!)
    resetState();
    const shafts = [
      { y0: 380, y1: 452, dx: 540, dy: 345 },
      { y0: 472, y1: 558, dx: 630, dy: 400 },
      { y0: 576, y1: 655, dx: 570, dy: 380 },
      { y0: 668, y1: 720, dx: 465, dy: 350 }
    ];
    for (const sh of shafts) {
      // 3 nested soft translucent wash trapezoids creating pure atmospheric golden sunbeam glow!
      for (let pass = 0; pass < 3; pass++) {
        const pad = (2 - pass) * 16;
        const alpha = pass === 0 ? 16 : (pass === 1 ? 26 : 36);
        brush.wash(pass === 2 ? "#FCE8A4" : "#F0A842", alpha);
        polyShape([
          [326, sh.y0 - pad * 0.45],
          [326 + sh.dx, sh.y0 + sh.dy - pad],
          [326 + sh.dx, sh.y1 + sh.dy + pad],
          [326, sh.y1 + pad * 0.45]
        ]);
      }
      brush.noWash();
      // Fine golden spray shimmer rays inside each shaft
      brush.set("spray", "#F8E3A0", 1.25);
      for (let r = 0; r < 6; r++) {
        const fy = lerp(sh.y0 + 8, sh.y1 - 8, r / 5);
        brush.line(332, fy, 332 + sh.dx * random(0.75, 1.02), fy + sh.dy * random(0.75, 1.02));
      }
    }

    // Warm golden tungsten puddle reflection across wet porch floor & bubbling drain water
    resetState();
    brush.wash("#F0A842", 48);
    polyShape([[165, 1005], [442, 995], [405, 1148], [92, 1130]]);
    brush.wash("#F8E3A0", 38);
    polyShape([[215, 1025], [412, 1018], [385, 1110], [165, 1098]]);
    brush.wash("#F0A842", 44);
    polyShape([[535, 1025], [885, 1038], [820, 1122], [512, 1104]]);
    brush.noWash();

    // 6. CRYSTALLINE SILVER MONSOON RAIN CURTAIN POURING OFF THE ZINC ROOF LIP!
    resetState();
    // Misty cascading rain sheet glow
    brush.wash("#B8CFE0", 26);
    polyShape([[468, lipY(468)], [1195, lipY(1195)], [1148, 1068], [445, 1058]]);
    brush.noWash();

    // Slanted wind-driven storm streaks in background
    brush.set("2H", "#89A6BD", 0.68);
    for (let i = 0; i < 165; i++) {
      const rx = random(465, 1220);
      const ry = random(lipY(rx) + 12, 1045);
      const rLen = random(60, 155);
      brush.line(rx, ry, rx - rLen * 0.28, ry + rLen);
    }

    // Dense glistening solid silver water streams pouring straight off the corrugated zinc flutes!
    for (let x = 466; x <= 1192; x += 12) {
      const y0 = lipY(x);
      const flutePeak = sin(x * 8.5) > 0.05;
      const col = flutePeak ? "#ECF5FC" : "#9BB6CB";
      const w = flutePeak ? random(1.0, 1.6) : random(0.45, 0.82);
      brush.set("2H", col, w);
      let cy = y0;
      let cx = x;
      while (cy < 1070) {
        const seg = random(55, 145);
        const ny = min(1072, cy + seg);
        const nx = cx - seg * 0.055 + random(-1.8, 1.2);
        brush.line(cx, cy, nx, ny);
        cy = ny + random(4, 15);
        cx = nx;
      }
      // Glowing warm gold highlights where silver rain curtain intersects tungsten shafts!
      if (x > 480 && x < 910 && flutePeak) {
        const hitY = lerp(520, 920, (x - 480) / 430) + random(-55, 55);
        brush.set("2H", "#FFF0B8", 1.3);
        brush.line(x - 8, hitY, x - 14, hitY + random(55, 110));
      }
    }

    // Bubbling white splash crowns, rising mist & concentric ripples in flooded drain!
    resetState();
    brush.set("2H", "#EBF4FC", 1.0);
    for (let i = 0; i < 48; i++) {
      const sx = random(505, 1175);
      const sy = random(1015, 1170);
      const rx = random(15, 52);
      brush.spline([
        [sx - rx, sy], [sx - rx * 0.5, sy - rx * 0.22], [sx + rx * 0.5, sy - rx * 0.22],
        [sx + rx, sy], [sx + rx * 0.5, sy + rx * 0.24], [sx - rx * 0.5, sy + rx * 0.24], [sx - rx, sy]
      ], 0.65);
      for (let k = 0; k < 3; k++) {
        const ang = random(-135, -45);
        const len = random(14, 38);
        brush.line(sx, sy, sx + cos(ang) * len, sy + sin(ang) * len);
      }
    }
    brush.set("spray", "#F0F7FC", 1.25);
    for (let i = 0; i < 55; i++) {
      const sx = random(485, 1185);
      const sy = random(995, 1085);
      brush.line(sx, sy, sx + random(-20, 20), sy - random(10, 32));
    }

    // 7. SLANTED CORRUGATED ZINC ROOF AWNING & RAFTERS (Upper Foreground Hero!)
    resetState();
    brush.wash("#140D08", 255);
    polyShape([[-20, -20], [1220, -20], [1220, lipY(1220) + 16], [-20, lipY(-20) + 16]]);
    brush.wash("#364859", 242);
    polyShape([[-20, -20], [1220, -20], [1220, lipY(1220)], [-20, lipY(-20)]]);
    brush.noWash();

    // Crisp corrugated galvanized zinc flutes catching storm light
    for (let i = 0; i < 38; i++) {
      const bx = -10 + i * 33;
      const by = lipY(bx);
      const tx = bx + 115;
      const ty = -25;
      brush.wash(i % 2 === 0 ? "#6C869C" : "#1F2B38", i % 2 === 0 ? 135 : 185);
      polyShape([[bx, by], [bx + 17, lipY(bx + 17)], [tx + 17, ty], [tx, ty]]);
      brush.noWash();
      brush.set("charcoal", "#121A24", 1.1);
      brush.line(bx, by, tx, ty);
      brush.set("2H", "#DCE9F4", 0.9);
      brush.line(bx + 8, by - 1, tx + 8, ty);
    }

    // Heavy shadowed rafters under zinc eaves
    for (const rf of [{ yOff: 14, h: 34, col: "#21130A" }, { yOff: -56, h: 24, col: "#1A1109" }]) {
      brush.mass("2B", rf.col, { precision: 0.3, strength: 0.65, outline: false });
      polyShape([
        [-20, lipY(-20) + rf.yOff], [1220, lipY(1220) + rf.yOff],
        [1220, lipY(1220) + rf.yOff + rf.h], [-20, lipY(-20) + rf.yOff + rf.h]
      ]);
      brush.noMass();
    }

    // Sharp wet metallic gutter edge
    brush.set("charcoal", "#0E151E", 2.5);
    brush.line(-10, lipY(-10), 1210, lipY(1210));
    brush.set("2H", "#FFFFFF", 1.45);
    brush.line(-10, lipY(-10) - 4, 1210, lipY(1210) - 4);

    // 8. SIGNATURE REF 081.JS AUDIBLE DRUMMING RAIN-TICKS ALONG CORRUGATED ZINC ROOF!
    resetState();
    const tickBands = [
      { offset: -14, col: "#F0F7FD", w: 0.95 },
      { offset: -46, col: "#CBD9E4", w: 0.82 },
      { offset: -82, col: "#FCE8B2", w: 0.75 },
      { offset: -118, col: "#9AB3C7", w: 0.66 },
      { offset: 22, col: "#E2ECF5", w: 0.80 }
    ];
    for (const band of tickBands) {
      for (let x = 22; x < 1185; x += 4.0) {
        const centerDist = abs(x - 660) / 620;
        const prob = 0.80 * (1 - centerDist * 0.72) + 0.08;
        if (random() < prob) {
          const baseY = lipY(x) + band.offset + random(-9, 9);
          if (baseY < 6) continue;
          const len = random(8, 24);
          const ang = random(-104, -74);
          brush.set("2H", band.col, band.w);
          brush.line(x, baseY, x + cos(ang) * len, baseY + sin(ang) * len);
        }
      }
    }
    // Dancing white raindrop rebound sparks bouncing right off the zinc lip!
    brush.set("2H", "#FFFFFF", 1.05);
    for (let x = 35; x < 1175; x += random(10, 22)) {
      const y = lipY(x) - 3;
      const h = random(9, 28);
      brush.line(x, y, x + random(-9, 9), y - h);
      brush.line(x, y, x + random(-11, 11), y - h * 0.68);
    }

    // 9. COZY POTTED PORCH FERN CATCHING GOLDEN KITCHEN WINDOW LIGHT (Lower Left)
    resetState();
    brush.wash("#542E1B", 250);
    polyShape([[128, 916], [238, 916], [218, 1025], [148, 1025]]);
    brush.wash("#8C5230", 145);
    polyShape([[195, 916], [238, 916], [218, 1025], [192, 1025]]);
    brush.noWash();
    brush.set("charcoal", "#160C06", 1.4);
    polyShape([[128, 916], [238, 916], [218, 1025], [148, 1025]]);

    const fronds = [
      [[183, 916], [135, 840], [68, 822]],
      [[183, 916], [164, 808], [146, 742]],
      [[183, 916], [218, 822], [272, 778]],
      [[183, 916], [244, 864], [312, 855]],
      [[183, 916], [118, 878], [58, 896]]
    ];
    for (const f of fronds) {
      brush.set("charcoal", "#1D3B28", 1.35);
      brush.spline(f, 0.7);
      for (let t = 0.22; t <= 0.94; t += 0.13) {
        const fx = (1 - t) * (1 - t) * f[0][0] + 2 * (1 - t) * t * f[1][0] + t * t * f[2][0];
        const fy = (1 - t) * (1 - t) * f[0][1] + 2 * (1 - t) * t * f[1][1] + t * t * f[2][1];
        brush.set("2B", fx > 205 ? "#7C9B52" : "#254932", 0.92);
        brush.line(fx, fy, fx + random(-18, 22), fy + random(-16, 12));
      }
    }

    // 10. SUSPENDED GOLDEN RAIN-MIST MOTES SPARKLING INSIDE THE WARM SHAFTS!
    resetState();
    brush.set("spray", "#FFF2C8", 0.9);
    for (const sh of shafts) {
      for (let i = 0; i < 75; i++) {
        const t = random(0.08, 0.98);
        const px = 326 + sh.dx * t + random(-18, 18);
        const py = lerp(sh.y0, sh.y1, random()) + sh.dy * t + random(-14, 14);
        if (px > 10 && px < 1190 && py > 10 && py < 1190) {
          brush.line(px, py, px + random(-3, 3), py + random(-3, 3));
        }
      }
    }

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
