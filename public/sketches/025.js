(function () {
  // Scene 025: Recess Rush at the School Canteen (Waktu Rehat di Kantin Sekolah)
  // Style: Toned-Paper Coloured-Pencil Canteen Sketch (inspired by BrushArena ref 041.js)

  const C = {
    paper: "#C8B78F",
    paperLight: "#DFD3B4",
    chalk: "#F5F0E4",
    graphite: "#3B3126",
    graphiteMid: "#665847",
    maroon: "#7A2B34",
    maroonDeep: "#521A22",
    sirap: "#D9234B",
    sirapDark: "#961434",
    sirapLight: "#F56E8C",
    mee: "#C46D22",
    meeDark: "#5E2E10",
    meeDeep: "#3B1C09",
    gold: "#E8B038",
    green: "#2C6340",
    greenBright: "#478A5B",
    teal: "#3D7875",
    navy: "#1F3B5C",
    coin: "#9BA5AD"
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
  }

  function polyPts(pts, curve = 0.12) {
    brush.beginShape(curve);
    for (const [x, y] of pts) brush.vertex(x, y);
    brush.endShape(CLOSE);
  }

  function hatchPoly(pts, tool, col, weight, spacing, ang, strokeCol = null, strokeW = 0.75) {
    resetBrush();
    brush.hatchStyle(tool, col, weight);
    brush.hatch(spacing, ang, { rand: 0.18 });
    if (strokeCol) brush.set(tool, strokeCol, strokeW);
    polyPts(pts);
    resetBrush();
  }

  function drawTonedPaperBase() {
    // Rich warm buff sketchbook mottling + glowing sunlit courtyard atmosphere
    resetBrush();
    brush.wash("#B3A076", 75);
    brush.rect(0, 0, 1200, 310);
    brush.wash("#E8DCBC", 115);
    brush.circle(235, 290, 290);
    brush.circle(420, 265, 210);
    resetBrush();

    // Fine hand-drawn sketchbook paper grain lines
    brush.set("cpencil", "#AE9B72", 0.45);
    for (let i = 0; i < 85; i++) {
      const x = random(20, 1180), y = random(20, 1180);
      brush.line(x, y, x + random(-50, 50), y + random(-4, 4));
    }
    resetBrush();
  }

  function drawCanteenArchitecture() {
    // Sunlit tropical rain tree & bright school field visible beyond open left courtyard pillars
    hatchPoly([
      [-10, 185], [140, 130], [310, 154], [435, 224], [470, 338], [-10, 355]
    ], "cpencil", C.green, 0.92, 5.5, -35);
    hatchPoly([
      [20, 200], [235, 165], [365, 240], [20, 305]
    ], "cpencil", C.greenBright, 0.78, 6.5, 45);
    hatchPoly([[-10, 362], [535, 362], [535, 460], [-10, 460]], "cpencil", "#547A4B", 0.72, 6.5, 6);

    // Shaded overhead Malaysian canteen eaves & timber ceiling rafters receding to VP (448, 358)
    const ceiling = [[-10, -10], [1210, -10], [1210, 165], [448, 292], [-10, 168]];
    resetBrush();
    brush.wash("#8C7D63", 95);
    polyPts(ceiling);
    resetBrush();
    hatchPoly(ceiling, "2B", "#4F4336", 0.88, 7.5, -16, C.graphite, 0.95);
    hatchPoly(ceiling, "2B", "#6E5F4D", 0.65, 13, 62);

    // Perspective concrete beams & whirring vintage KDK ceiling fans
    resetBrush();
    brush.set("2B", C.graphite, 1.05);
    for (let i = 0; i < 5; i++) brush.line(lerp(40, 1140, i / 4), 0, 448, 292);
    for (const [fx, fy, fs] of [[695, 164, 1.05], [568, 230, 0.7]]) {
      brush.set("2B", C.graphite, 0.85 * fs);
      brush.line(fx, fy - 46 * fs, fx, fy);
      brush.line(fx - 76 * fs, fy + 8 * fs, fx + 76 * fs, fy - 8 * fs);
      brush.line(fx - 48 * fs, fy - 14 * fs, fx + 48 * fs, fy + 14 * fs);
      brush.circle(fx, fy, 7 * fs);
    }
    resetBrush();

    // Cream & deep maroon painted square Malaysian school canteen pillars along left courtyard!
    const pillars = [
      { x: 34, y: 120, w: 68, h: 495 },
      { x: 214, y: 196, w: 48, h: 356 },
      { x: 334, y: 246, w: 34, h: 258 },
      { x: 410, y: 278, w: 22, h: 192 }
    ];
    for (const p of pillars) {
      resetBrush();
      brush.wash(C.chalk, 175);
      brush.rect(p.x, p.y, p.w, p.h * 0.55);
      brush.wash(C.maroon, 155);
      brush.rect(p.x, p.y + p.h * 0.55, p.w, p.h * 0.45);
      resetBrush();
      hatchPoly([
        [p.x, p.y + p.h * 0.55], [p.x + p.w, p.y + p.h * 0.55],
        [p.x + p.w, p.y + p.h], [p.x, p.y + p.h]
      ], "cpencil", C.maroonDeep, 0.88, 5.2, 85, C.graphite, 0.85);
      resetBrush();
      brush.set("cpencil", "#FFFFFF", 1.25);
      brush.line(p.x + 2, p.y, p.x + 2, p.y + p.h);
      brush.set("2B", C.graphite, 0.95);
      brush.rect(p.x, p.y, p.w, p.h);
      resetBrush();
    }

    // Right Midground: Metal-grilled Canteen Counter & Friendly Makcik!
    const stallWall = [[552, 286], [1210, 120], [1210, 628], [552, 502]];
    resetBrush();
    brush.wash("#A69474", 120);
    polyPts(stallWall);
    resetBrush();
    hatchPoly(stallWall, "2B", "#594B3B", 0.78, 8, 86, C.graphite, 0.9);

    // Dark recessed kitchen interior behind grilles + soft warm overhead kitchen glow
    const winPts = [[608, 324], [1172, 218], [1172, 444], [608, 412]];
    resetBrush();
    brush.wash("#463A2E", 195);
    polyPts(winPts);
    resetBrush();
    brush.fill("#F0CA75", 72);
    brush.fillBleed(0.42, "out");
    brush.circle(865, 335, 92);
    resetBrush();
    hatchPoly(winPts, "2B", "#362C23", 0.85, 6.5, 45, C.graphite, 1.0);

    // Friendly Makcik Kantin in headscarf ladling steaming noodles behind the metal grille!
    resetBrush();
    brush.wash(C.teal, 210);
    polyPts([[820, 405], [836, 334], [894, 334], [912, 410]]);
    brush.wash(C.chalk, 235);
    polyPts([[840, 338], [865, 286], [892, 338]]);
    brush.wash("#C88E65", 230);
    brush.circle(865, 316, 16);
    resetBrush();
    hatchPoly([[820, 405], [836, 334], [894, 334], [912, 410]], "cpencil", "#234F4D", 0.75, 5, 72, C.graphite, 0.85);

    // Gleaming stainless steel serving counter shelf
    const counter = [[562, 410], [1208, 444], [1208, 490], [562, 444]];
    resetBrush();
    brush.wash("#D9D4C5", 205);
    polyPts(counter);
    resetBrush();
    hatchPoly(counter, "2H", "#7D7970", 0.72, 5.5, 6, C.graphite, 0.95);
    resetBrush();
    brush.set("cpencil", "#FFFFFF", 1.25);
    brush.line(570, 416, 1200, 450);

    // Crisp horizontal & vertical metal canteen security grilles!
    brush.set("2B", C.graphite, 0.88);
    for (let i = 0; i <= 10; i++) {
      const t = i / 10;
      const gx = lerp(608, 1172, t);
      brush.line(gx, lerp(324, 218, t), gx, lerp(412, 444, t));
    }
    brush.line(608, 368, 1172, 330);
    resetBrush();

    // Hanging row of tiny knotted colorful ikat-tepi drink bags along the upper counter!
    const bagCols = [C.sirap, C.gold, C.greenBright, C.mee, C.sirap];
    for (let i = 0; i < 5; i++) {
      const bx = 942 + i * 40, by = 292 - i * 6;
      resetBrush();
      brush.wash("#EFE7D6", 120);
      polyPts([[bx - 9, by + 6], [bx + 9, by + 6], [bx + 12, by + 34], [bx - 12, by + 34]], 0.15);
      brush.wash(bagCols[i], 215);
      polyPts([[bx - 10, by + 16], [bx + 10, by + 16], [bx + 12, by + 34], [bx - 12, by + 34]], 0.15);
      resetBrush();
      brush.set("2B", C.graphite, 0.7);
      brush.line(bx, by - 4, bx, by + 6);
      brush.line(bx - 10, by + 8, bx + 10, by + 8);
      polyPts([[bx - 9, by + 6], [bx + 9, by + 6], [bx + 12, by + 34], [bx - 12, by + 34]], 0.15);
      resetBrush();
    }
  }

  function drawQueuingSchoolkids() {
    // Crisp, recognizable sketched primary schoolchildren crowding eagerly along the counter!
    const kids = [
      { x: 432, y: 502, h: 112, skirt: C.teal, tudung: true },
      { x: 525, y: 520, h: 126, skirt: C.navy, tudung: false },
      { x: 606, y: 545, h: 138, skirt: C.teal, tudung: true },
      { x: 698, y: 568, h: 152, skirt: C.navy, tudung: false },
      { x: 806, y: 590, h: 166, skirt: C.navy, tudung: false },
      { x: 928, y: 606, h: 175, skirt: C.teal, tudung: true },
      { x: 1054, y: 620, h: 184, skirt: C.navy, tudung: false }
    ];

    for (const k of kids) {
      const w = k.h * 0.36;
      // Crisp white school shirt with chalk-white pencil sheen
      const shirtPts = [
        [k.x - w * 0.45, k.y - k.h * 0.32], [k.x - w * 0.42, k.y - k.h * 0.72],
        [k.x + w * 0.42, k.y - k.h * 0.72], [k.x + w * 0.45, k.y - k.h * 0.32]
      ];
      resetBrush();
      brush.wash(C.chalk, 225);
      polyPts(shirtPts);
      resetBrush();
      hatchPoly(shirtPts, "cpencil", "#FFFFFF", 0.9, 5, 82, C.graphite, 0.82);

      // Rich navy pinafore / turquoise kain
      const skirtPts = [
        [k.x - w * 0.48, k.y - k.h * 0.34], [k.x + w * 0.48, k.y - k.h * 0.34],
        [k.x + w * 0.54, k.y], [k.x - w * 0.54, k.y]
      ];
      resetBrush();
      brush.wash(k.skirt, 215);
      polyPts(skirtPts);
      resetBrush();
      hatchPoly(skirtPts, "cpencil", k.skirt, 0.9, 4.5, 78, C.graphite, 0.85);

      // Head: neat white tudung or dark hair!
      if (k.tudung) {
        const td = [
          [k.x - w * 0.46, k.y - k.h * 0.68], [k.x - w * 0.34, k.y - k.h * 0.95],
          [k.x, k.y - k.h * 1.02], [k.x + w * 0.34, k.y - k.h * 0.95],
          [k.x + w * 0.46, k.y - k.h * 0.68], [k.x, k.y - k.h * 0.56]
        ];
        resetBrush();
        brush.wash(C.chalk, 238);
        polyPts(td);
        resetBrush();
        hatchPoly(td, "cpencil", "#FFFFFF", 0.85, 5, 85, C.graphite, 0.85);
      } else {
        resetBrush();
        brush.wash("#332922", 230);
        brush.circle(k.x, k.y - k.h * 0.84, k.h * 0.13);
        brush.set("2B", C.graphite, 0.95);
        brush.circle(k.x, k.y - k.h * 0.84, k.h * 0.13, 0.15);
        resetBrush();
      }
    }
  }

  function drawForegroundTiledTable() {
    // Sweeping angled cream-tiled Malaysian canteen table with rich perspective grout lines
    const tablePts = [[-20, 622], [1220, 606], [1220, 1220], [-20, 1220]];
    resetBrush();
    brush.wash("#E3D6B8", 215);
    polyPts(tablePts);
    resetBrush();
    hatchPoly(tablePts, "2H", "#B3A17B", 0.62, 11, 5);

    resetBrush();
    brush.set("2B", "#7A6A4E", 0.72);
    for (const ry of [624, 672, 734, 814, 916, 1052]) brush.line(-10, ry, 1210, ry - 12);
    for (let i = -3; i <= 8; i++) {
      const bx = i * 185;
      const tx = lerp(540, bx, (624 - 355) / (1200 - 355));
      brush.line(tx, 620, bx, 1205);
    }
    // Crisp chalk-white morning light sheen catching table edge
    brush.set("cpencil", "#FFFFFF", 1.35);
    brush.line(0, 626, 1200, 610);
    resetBrush();
  }

  function drawAirSirapIkatTepi() {
    // HERO LEFT: Glowing ruby-red plastic bag of iced air sirap tied cleanly at corner with slender green straw!
    const cx = 315, cy = 838;

    // Ruby-tinted directional colored-pencil cast shadow on tiles
    hatchPoly([
      [cx - 122, cy + 128], [cx + 152, cy + 114], [cx + 186, cy + 168], [cx - 98, cy + 178]
    ], "2B", "#5E393B", 0.82, 5.2, 12);
    hatchPoly([
      [cx - 108, cy + 132], [cx + 138, cy + 120], [cx + 160, cy + 158], [cx - 88, cy + 166]
    ], "cpencil", C.sirapDark, 0.72, 6, -15);

    // Clear upper plastic bag pouch with crinkled shoulder edges
    const bagPts = [
      [cx - 96, cy - 118], [cx - 46, cy - 236], [cx + 22, cy - 246],
      [cx + 68, cy - 210], [cx + 96, cy - 118],
      [cx + 126, cy + 32], [cx + 115, cy + 124], [cx + 62, cy + 154],
      [cx - 64, cy + 154], [cx - 116, cy + 122], [cx - 124, cy + 28]
    ];
    resetBrush();
    brush.wash("#F5EFE2", 118);
    polyPts(bagPts);
    resetBrush();

    // Rich glowing ruby-rose air sirap liquid core!
    const liquidPts = [
      [cx - 106, cy - 68], [cx + 106, cy - 68],
      [cx + 124, cy + 34], [cx + 113, cy + 122], [cx + 60, cy + 150],
      [cx - 62, cy + 150], [cx - 114, cy + 120], [cx - 122, cy + 30]
    ];
    resetBrush();
    brush.fill(C.sirap, 185);
    brush.fillBleed(0.14, "in");
    brush.fillTexture(0.35, 0.2);
    polyPts(liquidPts);
    resetBrush();

    // Dense Prismacolor directional pencil shading sculpting the ruby liquid!
    hatchPoly(liquidPts, "cpencil", C.sirap, 1.05, 4.2, 76);
    hatchPoly([
      [cx + 12, cy - 66], [cx + 105, cy - 66], [cx + 122, cy + 34],
      [cx + 111, cy + 122], [cx + 58, cy + 148], [cx + 4, cy + 148]
    ], "cpencil", C.sirapDark, 1.05, 4.8, -52);
    // Sunlit glowing rose highlight along left side of bag
    hatchPoly([
      [cx - 100, cy - 58], [cx - 28, cy - 58], [cx - 42, cy + 136], [cx - 106, cy + 112]
    ], "cpencil", C.sirapLight, 0.85, 5.5, 82);

    // Floating faceted frosty ice cubes inside the glowing sirap!
    const cubes = [
      [cx - 56, cy - 36, 36], [cx + 8, cy - 42, 38], [cx + 62, cy - 22, 32],
      [cx - 24, cy + 14, 34], [cx + 38, cy + 28, 30]
    ];
    for (const [ix, iy, is] of cubes) {
      resetBrush();
      brush.wash("#FDE0E8", 195);
      brush.rect(ix - is / 2, iy - is / 2, is, is * 0.84);
      brush.set("cpencil", "#FFFFFF", 1.15);
      brush.rect(ix - is / 2, iy - is / 2, is, is * 0.84);
      brush.set("cpencil", C.sirapDark, 0.55);
      brush.line(ix - is / 2, iy + is * 0.34, ix + is / 2, iy + is * 0.34);
      resetBrush();
    }

    // Crisp SLENDER emerald-green bendy drinking straw (drawn cleanly as polygon + crisp pencil outlines — NEVER fat blobby stroke!)
    // Submerged darker green straw inside sirap
    resetBrush();
    brush.wash("#1F4E35", 205);
    polyPts([[cx + 5, cy - 66], [cx + 19, cy - 64], [cx - 18, cy + 114], [cx - 32, cy + 111]], 0);
    // Above-liquid crisp emerald straw shaft
    brush.wash(C.green, 250);
    polyPts([[cx + 5, cy - 66], [cx + 19, cy - 64], [cx + 52, cy - 266], [cx + 38, cy - 268]], 0);
    // Bent upper straw tip
    polyPts([[cx + 38, cy - 268], [cx + 50, cy - 260], [cx + 106, cy - 296], [cx + 96, cy - 308]], 0);
    resetBrush();
    // Crisp white specular highlight line & accordion bend grooves on straw!
    brush.set("cpencil", "#B2E8C2", 0.95);
    brush.line(cx + 8, cy - 68, cx + 41, cy - 264);
    brush.line(cx + 42, cy - 266, cx + 98, cy - 303);
    brush.set("2B", C.graphite, 0.8);
    brush.line(cx + 5, cy - 66, cx + 38, cy - 268);
    brush.line(cx + 19, cy - 64, cx + 52, cy - 266);
    brush.line(cx + 38, cy - 268, cx + 96, cy - 308);
    brush.line(cx + 50, cy - 260, cx + 106, cy - 296);
    resetBrush();

    // Crisp crimson rubber band 'ikat tepi' tie & dangling plastic ear loop!
    resetBrush();
    brush.wash("#B81832", 250);
    polyPts([[cx - 56, cy - 220], [cx + 46, cy - 214], [cx + 46, cy - 203], [cx - 56, cy - 209]], 0);
    resetBrush();
    brush.set("2B", C.graphite, 0.72);
    brush.line(cx - 56, cy - 220, cx + 46, cy - 214);
    brush.line(cx - 56, cy - 209, cx + 46, cy - 203);
    // Plastic ear loop
    brush.set("cpencil", "#FFFFFF", 1.25);
    brush.spline([[cx - 46, cy - 216], [cx - 102, cy - 288], [cx - 32, cy - 314], [cx - 12, cy - 240]], 0.55);
    brush.set("2B", C.graphiteMid, 0.8);
    brush.spline([[cx - 46, cy - 216], [cx - 102, cy - 288], [cx - 32, cy - 314], [cx - 12, cy - 240]], 0.55);

    // Master crisp bag contour, liquid meniscus, glossy plastic highlights & condensation sparkles!
    resetBrush();
    brush.set("2B", C.graphite, 1.05);
    polyPts(bagPts);
    brush.set("cpencil", C.sirapLight, 0.9);
    brush.spline([[cx - 104, cy - 68], [cx, cy - 58], [cx + 104, cy - 68]], 0.5);
    brush.set("cpencil", "#FFFFFF", 1.3);
    brush.spline([[cx - 94, cy - 42], [cx - 104, cy + 40], [cx - 84, cy + 110]], 0.5);
    brush.spline([[cx + 82, cy - 46], [cx + 98, cy + 16]], 0.5);
    for (let i = 0; i < 28; i++) {
      brush.circle(cx + random(-98, 98), cy + random(-52, 134), random(1.8, 3.6));
    }
    resetBrush();
  }

  function drawMeeGorengPlate() {
    // HERO RIGHT: Classic canteen melamine plate piled HIGH with richly sketched dark-amber Mee Goreng!
    const cx = 815, cy = 895, rx = 222, ry = 132;
    const oval = (ox, oy, a, b) => {
      const pts = [];
      for (let ang = 0; ang < 360; ang += 15) pts.push([ox + cos(ang) * a, oy + sin(ang) * b]);
      return pts;
    };

    // Deep graphite plate shadow on canteen tiles
    hatchPoly(oval(cx + 18, cy + 22, rx + 8, ry + 5), "2B", "#4F4235", 0.88, 5.2, 12);

    // Classic vintage canteen pale turquoise-cream melamine plate
    resetBrush();
    brush.wash("#EDE8D8", 250);
    polyPts(oval(cx, cy, rx, ry));
    resetBrush();
    hatchPoly(oval(cx, cy, rx, ry), "cpencil", C.teal, 0.72, 7.2, 18, C.graphite, 1.05);
    resetBrush();
    brush.wash("#F5F0E3", 238);
    polyPts(oval(cx, cy - 4, rx * 0.78, ry * 0.74));
    resetBrush();
    brush.set("2B", "#5A7570", 0.75);
    polyPts(oval(cx, cy - 4, rx * 0.78, ry * 0.74));
    resetBrush();

    // Generous heaped 3D mound of dark soy-fried Mee Goreng!
    const mound = [
      [cx - 148, cy + 8], [cx - 122, cy - 52], [cx - 52, cy - 92],
      [cx + 38, cy - 94], [cx + 116, cy - 58], [cx + 148, cy + 4],
      [cx + 118, cy + 62], [cx + 28, cy + 78], [cx - 64, cy + 74], [cx - 134, cy + 48]
    ];
    resetBrush();
    brush.wash("#C9792E", 225);
    polyPts(mound, 0.3);
    resetBrush();
    hatchPoly(mound, "cpencil", C.mee, 0.95, 4.5, 32);
    hatchPoly([
      [cx - 88, cy + 16], [cx + 128, cy - 12], [cx + 144, cy + 18],
      [cx + 112, cy + 62], [cx + 22, cy + 76], [cx - 72, cy + 68]
    ], "cpencil", C.meeDark, 0.95, 4.8, -36);

    // 130 crisp, energetic curved colored-pencil noodle strands creating unmistakable Mee Goreng texture!
    for (let i = 0; i < 130; i++) {
      const ang = random(360), rad = sqrt(random(0.02, 0.94));
      const nx = cx + cos(ang) * 134 * rad;
      const ny = cy - 14 + sin(ang) * 74 * rad;
      const col = [C.meeDeep, C.meeDark, C.mee, C.gold][i % 4];
      resetBrush();
      brush.set("cpencil", col, random(0.85, 1.35));
      brush.spline([
        [nx - 16, ny + random(-9, 9)],
        [nx - 2, ny - random(5, 14)],
        [nx + 18, ny + random(-8, 10)]
      ], 0.65);
    }
    resetBrush();

    // Sliced canteen fishcakes with golden browned rims, leafy emerald sawi stalks & red chili slices!
    for (const [fx, fy] of [[cx - 68, cy - 32], [cx + 52, cy - 44], [cx + 14, cy + 14], [cx - 24, cy + 28]]) {
      resetBrush();
      brush.wash("#FAF4E6", 250);
      polyPts(oval(fx, fy, 24, 13));
      brush.set("cpencil", "#C46B2B", 1.2);
      polyPts(oval(fx, fy, 24, 13));
      brush.set("2B", C.meeDark, 0.6);
      brush.line(fx - 12, fy, fx + 12, fy);
      resetBrush();
    }
    for (const [sx, sy] of [[cx - 32, cy - 60], [cx + 76, cy - 10], [cx - 86, cy + 12], [cx + 22, cy - 20]]) {
      resetBrush();
      brush.wash(C.green, 235);
      polyPts([[sx - 20, sy], [sx, sy - 15], [sx + 24, sy - 5], [sx + 8, sy + 13]], 0.25);
      brush.set("cpencil", "#1A3D26", 0.8);
      brush.line(sx - 14, sy, sx + 18, sy - 3);
      resetBrush();
    }
    for (const [rx0, ry0] of [[cx - 10, cy - 32], [cx + 34, cy - 32], [cx - 46, cy + 2], [cx + 58, cy + 22]]) {
      resetBrush();
      brush.wash(C.sirap, 245);
      brush.circle(rx0, ry0, 5.5);
      brush.wash("#F5D678", 250);
      brush.circle(rx0, ry0, 2.0);
      resetBrush();
    }

    // Crisp stainless steel canteen fork resting across right plate rim
    resetBrush();
    brush.set("2B", C.graphite, 1.3);
    brush.line(cx + 132, cy + 72, cx + 244, cy - 42);
    brush.set("cpencil", "#FFFFFF", 1.45);
    brush.line(cx + 129, cy + 69, cx + 241, cy - 45);
    for (let t = -1; t <= 1; t++) {
      brush.set("2B", C.graphite, 0.95);
      brush.line(cx + 235 + t * 5, cy - 38 + t * 5, cx + 258 + t * 5, cy - 61 + t * 5);
    }

    // Delicate white chalk-pencil aromatic steam wisps rising from the hot mee!
    for (let s = 0; s < 5; s++) {
      const sx = cx - 84 + s * 42, sy = cy - 92 - (s % 2) * 16;
      brush.set("cpencil", "#FFFFFF", 1.0);
      brush.spline([[sx, sy], [sx - 18, sy - 44], [sx + 16, sy - 90], [sx - 12, sy - 138]], 0.65);
    }
    resetBrush();
  }

  function drawFishballsAndMalaysianCoins() {
    // Two bamboo skewers of golden-brown fried fishballs resting bottom-left!
    const drawSkewer = (x1, y1, x2, y2) => {
      resetBrush();
      brush.set("2B", "#4F3D28", 1.25);
      brush.line(x1, y1, x2, y2);
      for (let i = 0; i < 4; i++) {
        const t = 0.24 + i * 0.19;
        const bx = lerp(x1, x2, t), by = lerp(y1, y2, t);
        brush.wash("#594938", 130); brush.circle(bx + 5, by + 8, 20);
        brush.wash("#E8B03C", 250); brush.circle(bx, by, 21);
        resetBrush();
        brush.hatchStyle("cpencil", C.mee, 0.95);
        brush.hatch(4.0, 42, { rand: 0.18 });
        brush.circle(bx + 3, by + 3, 18);
        brush.noHatch();
        brush.set("2B", C.graphite, 0.9);
        brush.circle(bx, by, 21, 0.12);
        brush.set("cpencil", "#FFFFFF", 1.2);
        brush.arc(bx, by, 13, 195, 275);
        resetBrush();
      }
    };
    drawSkewer(112, 1114, 434, 1024);
    drawSkewer(152, 1162, 474, 1072);

    // 3 glinting silver Malaysian 50-sen & 20-sen canteen coins!
    for (const cn of [
      { x: 562, y: 1094, rx: 33, ry: 20 },
      { x: 644, y: 1126, rx: 28, ry: 17 },
      { x: 598, y: 1152, rx: 24, ry: 15 }
    ]) {
      const pts = [];
      for (let a = 0; a < 360; a += 18) pts.push([cn.x + cos(a) * cn.rx, cn.y + sin(a) * cn.ry]);
      hatchPoly(pts.map(([x, y]) => [x + 5, y + 6]), "2B", "#524538", 0.85, 3.8, 20);
      resetBrush();
      brush.wash(C.coin, 250);
      polyPts(pts);
      resetBrush();
      hatchPoly(pts, "2H", "#69737D", 0.72, 4.2, 35, C.graphite, 0.95);
      brush.set("2B", "#5A626B", 0.65);
      brush.circle(cn.x, cn.y, cn.ry * 0.62);
      brush.set("cpencil", "#FFFFFF", 1.35);
      brush.spline([
        [cn.x - cn.rx * 0.76, cn.y - cn.ry * 0.2],
        [cn.x - cn.rx * 0.18, cn.y - cn.ry * 0.78],
        [cn.x + cn.rx * 0.56, cn.y - cn.ry * 0.5]
      ], 0.5);
      resetBrush();
    }
  }

  function drawSketchbookFinish() {
    resetBrush();
    brush.set("2B", "#594C3E", 0.48);
    for (let i = 0; i < 26; i++) {
      const x = random() < 0.5 ? random(4, 58) : random(1142, 1196);
      const y = random(20, 1180);
      brush.line(x, y, x + random(-8, 8), y + random(24, 72));
    }
    resetBrush();
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(2505);
    noiseSeed(2505);
    background(C.paper);

    drawTonedPaperBase();
    drawCanteenArchitecture();
    drawQueuingSchoolkids();
    drawForegroundTiledTable();
    drawMeeGorengPlate();
    drawAirSirapIkatTepi();
    drawFishballsAndMalaysianCoins();
    drawSketchbookFinish();

    resetBrush();
    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
