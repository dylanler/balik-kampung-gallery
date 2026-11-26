(function () {
  // Scene 082: Weaving Ketupat & Simmering Rendang (Anyam Ketupat & Kacau Rendang)
  // Style: Stencil-Labelled Ribbon-Weave Schematic (ref 078.js)

  const PAPER = "#FDFCF7";
  const GRAPHITE = "#B8B5AA";
  const GRAPHITE_SOFT = "#CECBC0";
  const PALM_DARK = "#2F5A2E";
  const PALM_MID = "#7BB844";
  const PALM_TINT = "#CBE59B";
  const INDIGO = "#2A2F7A";
  const VERMILION = "#D94D22";
  const SAFFRON = "#D98A32";
  const UMBER = "#5E321C";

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

  // Crisp architectural vector stencil glyphs via brush.line (zero p5 text())
  function drawStencilGlyph(ch, x, y, w = 11, h = 17, col = INDIGO, wt = 1.0) {
    const strokes = {
      "1": [[w * 0.25, h * 0.22, w * 0.55, 0], [w * 0.55, 0, w * 0.55, h], [w * 0.2, h, w * 0.9, h]],
      "2": [[0, h * 0.16, w * 0.3, 0], [w * 0.3, 0, w * 0.85, 0], [w * 0.85, 0, w, h * 0.24], [w, h * 0.24, 0, h], [0, h, w, h]],
      "3": [[0, 0, w, 0], [w, 0, w * 0.45, h * 0.46], [w * 0.45, h * 0.46, w, h * 0.62], [w, h * 0.62, w, h * 0.86], [w, h * 0.86, w * 0.72, h], [w * 0.72, h, 0, h]],
      "A": [[0, h, w * 0.5, 0], [w * 0.5, 0, w, h], [w * 0.2, h * 0.65, w * 0.8, h * 0.65]],
      "B": [[0, 0, 0, h], [0, 0, w * 0.75, 0], [w * 0.75, 0, w, h * 0.22], [w, h * 0.22, w * 0.75, h * 0.48], [0, h * 0.48, w * 0.78, h * 0.48], [w * 0.78, h * 0.48, w, h * 0.74], [w, h * 0.74, w * 0.75, h], [0, h, w * 0.75, h]],
      "K": [[0, 0, 0, h], [w, 0, 0, h * 0.52], [w * 0.25, h * 0.38, w, h]]
    };
    resetBrush();
    brush.set("rotring", col, wt);
    for (const [x1, y1, x2, y2] of strokes[ch] || []) {
      brush.line(x + x1, y + y1, x + x2, y + y2);
    }
  }

  function drawCallout(ch, cx, cy, targetX, targetY, col = INDIGO) {
    resetBrush();
    brush.set("2H", "#9E9B90", 0.78);
    brush.line(cx, cy, targetX, targetY);
    brush.wash(PAPER, 255);
    brush.circle(cx, cy, 22);
    brush.noWash();
    brush.set("rotring", col, 1.05);
    brush.circle(cx, cy, 22, 0.14);
    drawStencilGlyph(ch, cx - 5.5, cy - 8.5, 11, 17, col, 1.0);
  }

  function drawDraftingConstruction() {
    resetBrush();
    brush.set("2H", GRAPHITE, 0.92);
    // Outer minimalist architectural drafting plate border & inner hairline
    brush.rect(82, 82, 1036, 1036, "corner");
    brush.rect(96, 96, 1008, 1008, "corner");

    // Woven mengkuang mat diamond registration ticks along top & bottom plate rules
    brush.set("2H", GRAPHITE_SOFT, 0.75);
    for (let x = 128; x <= 1072; x += 26) {
      brush.line(x, 82, x + 7, 96);
      brush.line(x + 7, 82, x, 96);
      brush.line(x, 1104, x + 7, 1118);
      brush.line(x + 7, 1104, x, 1118);
    }

    // Geometric compass construction arcs centered on the ketupat diamond (600, 470)
    const cx = 600, cy = 470;
    brush.set("2H", GRAPHITE, 0.85);
    brush.arc(cx, cy, 385, 200, 340);
    brush.arc(cx, cy, 385, 20, 160);
    brush.arc(cx, cy, 312, 0, 360);
    brush.arc(280, 860, 285, 290, 355);
    brush.arc(920, 860, 285, 185, 250);

    // Orthogonal & 45-degree drafting axes
    brush.line(110, cy, 1090, cy);
    brush.line(cx, 104, cx, 1096);
    brush.line(cx - 342, cy - 342, cx + 342, cy + 342);
    brush.line(cx + 342, cy - 342, cx - 342, cy + 342);

    // Subtle outer diamond construction envelope
    brush.set("2H", GRAPHITE_SOFT, 0.75);
    brush.line(cx, cy - 295, cx + 295, cy);
    brush.line(cx + 295, cy, cx, cy + 295);
    brush.line(cx, cy + 295, cx - 295, cy);
    brush.line(cx - 295, cy, cx, cy - 295);
  }

  function drawSmallReferenceKetupat(cx, cy, sz, labelCh) {
    // Completed hanging ketupat pouch reference figure in upper margins
    resetBrush();
    brush.set("2H", "#9E9B90", 0.85);
    brush.line(cx, 96, cx, cy - sz - 28);
    // Braided hanging loop
    brush.set("rotring", PALM_DARK, 1.1);
    brush.spline([
      [cx, cy - sz], [cx - 11, cy - sz - 20], [cx, cy - sz - 32], [cx + 11, cy - sz - 20], [cx, cy - sz]
    ], 0.5);

    // Glossy young coconut palm wash
    brush.noStroke();
    brush.wash(PALM_TINT, 195);
    brush.beginShape(0);
    brush.vertex(cx, cy - sz);
    brush.vertex(cx + sz, cy);
    brush.vertex(cx, cy + sz);
    brush.vertex(cx - sz, cy);
    brush.endShape(true);
    brush.noWash();

    // Crisp woven diamond outline & internal 3x3 crosslines
    brush.set("rotring", PALM_DARK, 1.25);
    brush.line(cx, cy - sz, cx + sz, cy);
    brush.line(cx + sz, cy, cx, cy + sz);
    brush.line(cx, cy + sz, cx - sz, cy);
    brush.line(cx - sz, cy, cx, cy - sz);

    brush.set("rotring", PALM_DARK, 0.82);
    for (const f of [0.33, 0.67]) {
      brush.line(lerp(cx, cx + sz, f), lerp(cy - sz, cy, f), lerp(cx - sz, cx, f), lerp(cy, cy + sz, f));
      brush.line(lerp(cx, cx - sz, f), lerp(cy - sz, cy, f), lerp(cx + sz, cx, f), lerp(cy, cy + sz, f));
    }

    // Twin protruding coconut-frond tails at bottom
    brush.set("rotring", PALM_DARK, 1.1);
    brush.spline([[cx - 4, cy + sz - 2], [cx - 22, cy + sz + 26], [cx - 34, cy + sz + 48]], 0.4);
    brush.spline([[cx + 4, cy + sz - 2], [cx + 22, cy + sz + 24], [cx + 32, cy + sz + 46]], 0.4);

    // Clean stencil label underneath
    drawStencilGlyph(labelCh, cx - 5.5, cy + sz + 58, 11, 16, INDIGO, 0.95);
  }

  function drawRendangKawahSchematic() {
    // Backyard blackened iron kawah wok simmering rich dark-amber beef rendang over woodfire!
    const kx = 600, ky = 944;
    const kw = 248, kh = 94;

    // Gentle fragrant steam convection curves rising visibly behind the lower ketupat
    resetBrush();
    for (let i = -3; i <= 3; i++) {
      const sx = kx + i * 50;
      brush.set("2H", i % 2 === 0 ? "#B5AA96" : "#C4BA9F", 0.85);
      const pts = [];
      for (let step = 0; step <= 6; step++) {
        const y = ky - 28 - step * 33;
        const x = sx + sin(step * 62 + i * 45) * 14;
        pts.push([x, y]);
      }
      brush.spline(pts, 0.55);
    }

    // Rich dark caramelized rendang mound dome & cast-iron kawah wash
    resetBrush();
    brush.wash("#8C4B24", 165);
    brush.beginShape(0.35);
    brush.vertex(kx - kw + 18, ky - 4);
    brush.vertex(kx - kw * 0.5, ky - 28);
    brush.vertex(kx, ky - 34);
    brush.vertex(kx + kw * 0.5, ky - 28);
    brush.vertex(kx + kw - 18, ky - 4);
    brush.endShape(true);
    brush.wash("#DFCCB2", 185);
    brush.beginShape(0.3);
    brush.vertex(kx - kw + 8, ky - 4);
    brush.vertex(kx + kw - 8, ky - 4);
    brush.vertex(kx + kw * 0.72, ky + kh * 0.72);
    brush.vertex(kx, ky + kh);
    brush.vertex(kx - kw * 0.72, ky + kh * 0.72);
    brush.endShape(true);
    brush.noWash();

    // Subtle technical crosshatch shading on lower iron belly of the kawah
    brush.hatchStyle("2H", "#8E7A68", 0.55);
    brush.hatch(11, -35, { rand: 0.08 });
    brush.beginShape(0.3);
    brush.vertex(kx - kw * 0.84, ky + 12);
    brush.vertex(kx + kw * 0.84, ky + 12);
    brush.vertex(kx + kw * 0.65, ky + kh * 0.76);
    brush.vertex(kx, ky + kh - 2);
    brush.vertex(kx - kw * 0.65, ky + kh * 0.76);
    brush.endShape(true);
    brush.noHatch();

    // Crisp cast-iron kawah wok silhouette, double rim & loop ear handles
    brush.set("rotring", UMBER, 1.55);
    brush.spline([
      [kx - kw, ky - 6],
      [kx - kw * 0.88, ky + kh * 0.56],
      [kx - kw * 0.48, ky + kh * 0.96],
      [kx, ky + kh + 6],
      [kx + kw * 0.48, ky + kh * 0.96],
      [kx + kw * 0.88, ky + kh * 0.56],
      [kx + kw, ky - 6]
    ], 0.45);
    brush.line(kx - kw - 18, ky - 6, kx + kw + 18, ky - 6);
    brush.set("rotring", UMBER, 0.9);
    brush.line(kx - kw - 14, ky + 2, kx + kw + 14, ky + 2);
    brush.arc(kx - kw - 18, ky - 2, 16, 85, 275);
    brush.arc(kx + kw + 18, ky - 2, 16, -95, 95);

    // Simmering golden-amber rendang bubbles & kerisik coconut flecks
    brush.set("rotring", SAFFRON, 1.05);
    brush.spline([[kx - 172, ky - 12], [kx - 75, ky - 27], [kx + 60, ky - 25], [kx + 174, ky - 12]], 0.5);
    for (let i = 0; i < 15; i++) {
      const rx = kx - 158 + i * 22 + random(-5, 5);
      const ry = ky - 15 + random(-9, 4);
      brush.circle(rx, ry, random(2.8, 5.5), 0.25);
    }

    // Long wooden stirring paddle (sudip kayu) angled diagonally out right
    brush.set("rotring", UMBER, 1.35);
    brush.line(kx + 46, ky - 14, kx + 266, ky - 156);
    brush.line(kx + 60, ky - 8, kx + 275, ky - 146);
    brush.line(kx + 266, ky - 156, kx + 275, ky - 146);

    // Crossed firewood logs & crisp saffron/vermilion woodfire tongues beneath kawah
    brush.set("rotring", UMBER, 1.25);
    brush.line(kx - 162, ky + kh + 34, kx + 120, ky + kh + 10);
    brush.line(kx - 154, ky + kh + 44, kx + 124, ky + kh + 20);
    brush.line(kx - 120, ky + kh + 10, kx + 162, ky + kh + 36);
    brush.line(kx - 124, ky + kh + 20, kx + 154, ky + kh + 46);

    for (const fx of [-74, -26, 22, 70]) {
      brush.set("rotring", fx % 4 === 0 ? VERMILION : SAFFRON, 1.15);
      brush.spline([
        [kx + fx - 12, ky + kh + 25],
        [kx + fx - 5, ky + kh + 4],
        [kx + fx, ky + kh - 8],
        [kx + fx + 6, ky + kh + 5],
        [kx + fx + 12, ky + kh + 25]
      ], 0.45);
    }
  }

  function drawKetupatTopologicalWeave() {
    // Monumental 4x4 diamond ketupat weave centered at (600, 470)
    // U-axis runs down-right (+45 deg), V-axis runs down-left (+135 deg)
    const cx = 600, cy = 470;
    const cell = 78;
    const halfW = 24;
    const gap = 28;

    const ux = cos(45), uy = sin(45);   // (+0.707, +0.707) -> down-right
    const vx = cos(135), vy = sin(135); // (-0.707, +0.707) -> down-left

    function pt(u, v) {
      return [cx + (u * ux + v * vx) * cell, cy + (u * uy + v * vy) * cell];
    }

    const coords = [-1.5, -0.5, 0.5, 1.5];

    // Active continuous weaving strand:
    // Enters from bottom-left into U-strip ui = 1 (u = -0.5), travels UP-RIGHT (v: +2 -> -2)
    // Loops gracefully OUTSIDE the top-right diamond edge to enter V-strip vi = 0 (v = -1.5)
    // Travels DOWN-RIGHT along V-strip vi = 0 (u: -2 -> +2) — wait let's check corners!
    // Wait: at u = -0.5, v = -2.04 is on the TOP-LEFT edge (since u=-0.5 is left, v=-2 is top-right? Let's verify!):
    // u = +2, v = -2 => x = cx + 4*0.707*cell (RIGHT apex!)
    // u = -2, v = -2 => y = cy - 4*0.707*cell (TOP apex!)
    // u = -2, v = +2 => x = cx - 4*0.707*cell (LEFT apex!)
    // u = +2, v = +2 => y = cy + 4*0.707*cell (BOTTOM apex!)
    // YES!! Look at that exact math:
    // - TOP-RIGHT edge has v = -2.04 (u goes from -2 to +2)
    // - TOP-LEFT edge has u = -2.04 (v goes from -2 to +2)
    // - BOTTOM-LEFT edge has v = +2.04 (u goes from -2 to +2)
    // - BOTTOM-RIGHT edge has u = +2.04 (v goes from -2 to +2)
    //
    // So if our active ribbon runs:
    // 1. Enters bottom-left edge at (u = -0.5, v = +2.04) -> travels UP-RIGHT along ui = 1 (u = -0.5) to TOP-RIGHT edge (u = -0.5, v = -2.04)!
    // 2. Curves cleanly OUTSIDE the TOP-RIGHT edge (above-right of the diamond, NEVER crossing inside!) around the RIGHT corner to enter V-strip vi = 1 (v = -0.5) at the TOP-LEFT edge? No — wait:
    //    If it enters at TOP-RIGHT (u = -0.5, v = -2.04) and curves cleanly around the TOP apex (u=-2, v=-2) to enter TOP-LEFT edge at (u = -2.04, v = -0.5),
    //    it NEVER crosses inside the diamond! Let's check:
    //    From (u = -0.5, v = -2.04) [top-right upper edge, x=572, y=319] -> arcs up-left around the outside of the TOP-LEFT/TOP-RIGHT crest? Wait:
    //    Let's verify coordinates of (u=-0.5, v=-2.04):
    //    dx = (-0.5*0.707 + (-2.04)*(-0.707))*78 = (+1.54*0.707)*78 = +85 -> x = 685, y = 470 + (-2.54*0.707)*78 = 330! (That's on the TOP-RIGHT edge!)
    //    And (u = +2.04, v = -0.5):
    //    dx = (2.04 + 0.5)*0.707*78 = +140 -> x = 740, y = 470 + (1.54*0.707)*78 = 555! (That's on the BOTTOM-RIGHT edge!)
    //    OH!! Look how clean a fold around the RIGHT APEX (u=+2.04, v=-2.04 -> x=825, y=470) is:
    //    - Active ribbon enters bottom-left edge at (u = +0.5, v = +2.04) [x=515, y=610]
    //    - Weaves UP-RIGHT through U-strip ui = 2 (u = +0.5) to TOP-RIGHT edge at (u = +0.5, v = -2.04) [x=740, y=385]
    //    - Folds smoothly OUTSIDE the RIGHT APEX in a sweeping vermilion loop around (x=882, y=462)
    //    - Re-enters BOTTOM-RIGHT edge at (u = +2.04, v = -0.5) [x=740, y=555]
    //    - Weaves UP-LEFT through V-strip vi = 1 (v = -0.5) to TOP-LEFT edge at (u = -2.04, v = -0.5) [x=515, y=330]
    //    - Exits gracefully out the TOP-LEFT as a crisp tapering active pull-ribbon pointing toward (320, 275)!!
    //    ZERO self-intersection, ZERO overlap across the diamond, 100% mathematically authentic ketupat fold!!

    // 1. Fresh glossy young coconut frond watercolor tints inside each woven cell
    for (let ui = 0; ui < 4; ui++) {
      for (let vi = 0; vi < 4; vi++) {
        const u = coords[ui];
        const v = coords[vi];
        const uOver = (ui + vi) % 2 === 0;
        const isActive = (uOver && ui === 2) || (!uOver && vi === 1);

        const cPos = pt(u, v);
        const hw = halfW - 1.5;
        const p1 = [cPos[0] + (-ux - vx) * hw, cPos[1] + (-uy - vy) * hw];
        const p2 = [cPos[0] + (ux - vx) * hw, cPos[1] + (uy - vy) * hw];
        const p3 = [cPos[0] + (ux + vx) * hw, cPos[1] + (uy + vy) * hw];
        const p4 = [cPos[0] + (-ux + vx) * hw, cPos[1] + (-uy + vy) * hw];

        resetBrush();
        if (isActive) {
          brush.wash("#FAD2B4", 190);
        } else if (uOver) {
          brush.wash("#C8E496", 195);
        } else {
          brush.wash("#ECF2D8", 215);
        }
        brush.beginShape(0);
        brush.vertex(p1[0], p1[1]);
        brush.vertex(p2[0], p2[1]);
        brush.vertex(p3[0], p3[1]);
        brush.vertex(p4[0], p4[1]);
        brush.endShape(true);
        brush.noWash();
      }
    }

    function drawRibbonSegment(pStart, pEnd, normVec, col, weight) {
      resetBrush();
      brush.set("rotring", col, weight);
      for (const side of [-1, 1]) {
        const ox = normVec[0] * halfW * side;
        const oy = normVec[1] * halfW * side;
        brush.line(pStart[0] + ox, pStart[1] + oy, pEnd[0] + ox, pEnd[1] + oy);
      }
      // Delicate coconut-frond central vein line
      brush.set("2H", col === VERMILION ? "#DF8B62" : "#7FA668", 0.65);
      brush.line(pStart[0], pStart[1], pEnd[0], pEnd[1]);
    }

    // 2. Draw U-strips (ui = 0..3, running along V direction; ui = 2 is ACTIVE vermilion!)
    for (let ui = 0; ui < 4; ui++) {
      const u = coords[ui];
      const isActive = ui === 2;
      const col = isActive ? VERMILION : PALM_DARK;
      const wt = isActive ? 2.15 : 1.6;

      let segStartV = -2.04;
      for (let vi = 0; vi < 4; vi++) {
        const vCross = coords[vi];
        const uOver = (ui + vi) % 2 === 0;
        if (!uOver) {
          const vPre = vCross - gap / cell;
          const vPost = vCross + gap / cell;
          if (vPre > segStartV) drawRibbonSegment(pt(u, segStartV), pt(u, vPre), [ux, uy], col, wt);
          segStartV = vPost;
        }
      }
      if (2.04 > segStartV) drawRibbonSegment(pt(u, segStartV), pt(u, 2.04), [ux, uy], col, wt);
    }

    // 3. Draw V-strips (vi = 0..3, running along U direction; vi = 1 is ACTIVE vermilion!)
    for (let vi = 0; vi < 4; vi++) {
      const v = coords[vi];
      const isActive = vi === 1;
      const col = isActive ? VERMILION : INDIGO;
      const wt = isActive ? 2.15 : 1.6;

      let segStartU = -2.04;
      for (let ui = 0; ui < 4; ui++) {
        const uCross = coords[ui];
        const vOver = (ui + vi) % 2 !== 0;
        if (!vOver) {
          const uPre = uCross - gap / cell;
          const uPost = uCross + gap / cell;
          if (uPre > segStartU) drawRibbonSegment(pt(segStartU, v), pt(uPre, v), [vx, vy], col, wt);
          segStartU = uPost;
        }
      }
      if (2.04 > segStartU) drawRibbonSegment(pt(segStartU, v), pt(2.04, v), [vx, vy], col, wt);
    }

    // 4. Diamond folded outer perimeter edges
    const dTop = pt(-2.04, -2.04);
    const dRight = pt(2.04, -2.04);
    const dBottom = pt(2.04, 2.04);
    const dLeft = pt(-2.04, 2.04);

    resetBrush();
    brush.set("rotring", PALM_DARK, 1.85);
    brush.line(dTop[0], dTop[1], dRight[0], dRight[1]);
    brush.line(dBottom[0], dBottom[1], dLeft[0], dLeft[1]);
    brush.set("rotring", INDIGO, 1.85);
    brush.line(dRight[0], dRight[1], dBottom[0], dBottom[1]);
    brush.line(dLeft[0], dLeft[1], dTop[0], dTop[1]);

    // 5. Continuous ACTIVE VERMILION RIBBON PATH (100% outside diamond — mathematically pure!)
    const enterTip = [355, 764];
    const enterMid = pt(0.5, 2.85);
    const u2Bot = pt(0.5, 2.04);      // bottom-left edge entry
    const u2Top = pt(0.5, -2.04);     // top-right edge exit
    const v1Right = pt(2.04, -0.5);   // bottom-right edge re-entry
    const v1Left = pt(-2.04, -0.5);   // top-left edge final exit
    const exitMid = pt(-2.85, -0.5);
    const exitTip = [322, 232];

    resetBrush();
    brush.set("rotring", VERMILION, 2.25);

    // Entry ribbon from lower-left
    brush.spline([
      [enterTip[0] - 10, enterTip[1] - 10],
      [enterMid[0] - ux * halfW, enterMid[1] - uy * halfW],
      [u2Bot[0] - ux * halfW, u2Bot[1] - uy * halfW]
    ], 0.42);
    brush.spline([
      [enterTip[0] + 10, enterTip[1] + 10],
      [enterMid[0] + ux * halfW, enterMid[1] + uy * halfW],
      [u2Bot[0] + ux * halfW, u2Bot[1] + uy * halfW]
    ], 0.42);
    brush.line(enterTip[0] - 10, enterTip[1] - 10, enterTip[0] - 28, enterTip[1] + 24);
    brush.line(enterTip[0] + 10, enterTip[1] + 10, enterTip[0] - 28, enterTip[1] + 24);

    // Sweeping outer right-apex fold loop connecting u2Top -> v1Right cleanly outside the diamond!
    brush.spline([
      [u2Top[0] - ux * halfW, u2Top[1] - uy * halfW],
      [848, 336],
      [906, 468],
      [854, 600],
      [v1Right[0] + vx * halfW, v1Right[1] + vy * halfW]
    ], 0.5);
    brush.spline([
      [u2Top[0] + ux * halfW, u2Top[1] + uy * halfW],
      [824, 378],
      [862, 468],
      [822, 560],
      [v1Right[0] - vx * halfW, v1Right[1] - vy * halfW]
    ], 0.5);

    // Graceful upper-left exit ribbon pull-tab
    brush.spline([
      [v1Left[0] - vx * halfW, v1Left[1] - vy * halfW],
      [exitMid[0] - vx * halfW, exitMid[1] - vy * halfW],
      [exitTip[0] + 10, exitTip[1] - 10]
    ], 0.42);
    brush.spline([
      [v1Left[0] + vx * halfW, v1Left[1] + vy * halfW],
      [exitMid[0] + vx * halfW, exitMid[1] + vy * halfW],
      [exitTip[0] - 10, exitTip[1] + 10]
    ], 0.42);
    brush.line(exitTip[0] + 10, exitTip[1] - 10, exitTip[0] - 28, exitTip[1] - 24);
    brush.line(exitTip[0] - 10, exitTip[1] + 10, exitTip[0] - 28, exitTip[1] - 24);

    // Crisp directional weave chevrons placed RIGHT on the active ribbon centerline!
    function drawChevron(x, y, angDeg, sz = 12, col = VERMILION) {
      resetBrush();
      brush.set("rotring", col, 1.65);
      brush.line(x, y, x + cos(angDeg + 144) * sz, y + sin(angDeg + 144) * sz);
      brush.line(x, y, x + cos(angDeg - 144) * sz, y + sin(angDeg - 144) * sz);
    }
    drawChevron(432, 692, -45, 13, VERMILION);
    drawChevron(884, 468, 90, 14, VERMILION);
    drawChevron(396, 298, -135, 13, VERMILION);

    // 6. Braided ketupat hanging loop at top apex & twin tapering coconut-frond ekor tails at bottom apex
    resetBrush();
    brush.set("rotring", PALM_DARK, 1.75);
    brush.spline([
      [dTop[0] - 10, dTop[1] + 2], [dTop[0] - 28, dTop[1] - 50],
      [dTop[0], dTop[1] - 88], [dTop[0] + 28, dTop[1] - 50], [dTop[0] + 10, dTop[1] + 2]
    ], 0.5);
    brush.set("rotring", PALM_DARK, 1.05);
    brush.spline([
      [dTop[0] - 4, dTop[1] - 2], [dTop[0] - 16, dTop[1] - 46],
      [dTop[0], dTop[1] - 72], [dTop[0] + 16, dTop[1] - 46], [dTop[0] + 4, dTop[1] - 2]
    ], 0.5);

    brush.set("rotring", PALM_DARK, 1.55);
    brush.spline([[dBottom[0] - 8, dBottom[1] - 2], [dBottom[0] - 32, dBottom[1] + 46], [dBottom[0] - 60, dBottom[1] + 82]], 0.45);
    brush.spline([[dBottom[0] + 2, dBottom[1] + 2], [dBottom[0] - 14, dBottom[1] + 54], [dBottom[0] - 60, dBottom[1] + 82]], 0.45);
    brush.spline([[dBottom[0] + 8, dBottom[1] - 2], [dBottom[0] + 34, dBottom[1] + 46], [dBottom[0] + 62, dBottom[1] + 78]], 0.45);
    brush.spline([[dBottom[0] - 2, dBottom[1] + 2], [dBottom[0] + 16, dBottom[1] + 52], [dBottom[0] + 62, dBottom[1] + 78]], 0.45);

    // 7. Crisp stencil step callouts ('1', '2', '3', 'A', 'B', 'K') pointing precisely to weave anatomy!
    drawCallout("1", 272, 742, 378, 732, VERMILION);
    drawCallout("2", 974, 468, 898, 468, VERMILION);
    drawCallout("3", 206, 382, 344, 286, VERMILION);
    const pA = pt(-0.5, -1.5);
    drawCallout("A", 825, 232, pA[0] + 18, pA[1] - 18, INDIGO);
    const pB = pt(1.5, 1.5);
    drawCallout("B", 842, 686, pB[0] + 24, pB[1] + 18, PALM_DARK);
    drawCallout("K", 268, 948, 350, 944, UMBER);
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(8202);
    noiseSeed(8202);

    background(PAPER);
    drawDraftingConstruction();
    drawSmallReferenceKetupat(212, 206, 52, "A");
    drawSmallReferenceKetupat(988, 206, 52, "B");
    drawRendangKawahSchematic();
    drawKetupatTopologicalWeave();

    resetBrush();
    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
