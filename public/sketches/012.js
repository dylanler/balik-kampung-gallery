(function () {
  // Scene 012 (HERO): Playing Batu Seremban
  // Style: Improvisational Batik-Scrap Patchwork Quilt (inspired by BrushArena ref 036.js)

  let seamLines = [];

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(1248);
    noiseSeed(1248);
    seamLines = [];

    background("#eee6d3"); // warm unbleached cotton muslin ground

    brush.fillBleed(0.16, "out");
    brush.fillTexture(0.42, 0.36);

    const teals = ["#2e8a8c", "#236f72", "#3da0a1", "#1c585c", "#52b6b4"];
    const indigos = ["#3d4b7a", "#2b375e", "#4e5f94", "#202a4a"];
    const creams = ["#efe9d8", "#e2d7be", "#f6f1e4", "#d6c8aa"];
    const crimsons = ["#d63a40", "#ad242a", "#e85458", "#82181e"];
    const saffrons = ["#f0b432", "#d4941c", "#f6ca5c", "#b57812"];
    const emeralds = ["#297d56", "#1a5e3e", "#3e996e"];
    const magentas = ["#c83868", "#9c224c", "#e05886"];
    const skins = ["#cc8c60", "#b07248", "#dfa278", "#945b36"];

    // Watercolor bled cloth patch (for background tiles & outer quilt bars)
    function drawPatch(pts, col, alpha = 235, recordSeam = true) {
      brush.noStroke();
      brush.noWash();
      brush.fill(col, alpha);
      brush.beginShape(0.08);
      for (const p of pts) {
        const jx = (noise(p[0] * 0.018, p[1] * 0.018) - 0.5) * 8;
        const jy = (noise(p[0] * 0.018 + 47, p[1] * 0.018 + 47) - 0.5) * 8;
        brush.vertex(p[0] + jx, p[1] + jy);
      }
      brush.endShape(true);
      brush.noFill();

      if (recordSeam) {
        for (let i = 0; i < pts.length; i++) {
          const pA = pts[i], pB = pts[(i + 1) % pts.length];
          seamLines.push([pA[0], pA[1], pB[0], pB[1]]);
        }
      }
    }

    // Opaque layered fabric scrap (blocks underlying tiles from bleeding through hero hand & pouches!)
    function drawOpaqueFabric(pts, baseCol, wcCol, wcAlpha = 165, recordSeam = true, curv = 0.14) {
      brush.noStroke();
      brush.noFill();
      brush.wash(baseCol, 255);
      brush.beginShape(curv);
      for (const p of pts) brush.vertex(p[0], p[1]);
      brush.endShape(true);
      brush.noWash();

      brush.fill(wcCol || baseCol, wcAlpha);
      brush.fillBleed(0.11, "out");
      brush.fillTexture(0.45, 0.35);
      brush.beginShape(curv);
      for (const p of pts) brush.vertex(p[0], p[1]);
      brush.endShape(true);
      brush.noFill();

      if (recordSeam) {
        for (let i = 0; i < pts.length; i++) {
          const pA = pts[i], pB = pts[(i + 1) % pts.length];
          seamLines.push([pA[0], pA[1], pB[0], pB[1]]);
        }
      }
    }

    function strip(x1, y1, x2, y2, x3, y3, x4, y4, col, alpha = 230) {
      drawPatch([[x1, y1], [x2, y2], [x3, y3], [x4, y4]], col, alpha, true);
    }

    // =================================================================
    // 1. ASYMMETRICAL OUTER IMPROVISATIONAL QUILT BORDERS (ref 036.js!)
    // =================================================================
    strip(-20, -20, 620, -20, 605, 92, -20, 74, indigos[1]);
    strip(615, -20, 1220, -20, 1220, 108, 600, 96, teals[1]);
    strip(-20, 70, 390, 88, 375, 178, -20, 165, saffrons[1]);
    strip(385, 84, 885, 98, 875, 188, 370, 182, creams[1]);
    strip(880, 96, 1220, 104, 1220, 212, 870, 192, crimsons[1]);

    strip(-20, 1055, 490, 1078, 478, 1220, -20, 1220, teals[3]);
    strip(485, 1072, 1220, 1038, 1220, 1220, 472, 1220, indigos[0]);
    strip(-20, 945, 315, 962, 305, 1068, -20, 1060, saffrons[0]);
    strip(920, 922, 1220, 902, 1220, 1045, 905, 1058, crimsons[0]);

    strip(-20, 160, 138, 174, 152, 540, -20, 560, teals[0]);
    strip(-20, 555, 152, 535, 138, 952, -20, 950, indigos[2]);
    strip(134, 172, 232, 184, 224, 535, 146, 542, creams[0]);
    strip(144, 535, 228, 528, 218, 958, 134, 952, teals[2]);

    strip(1055, 206, 1220, 208, 1220, 588, 1072, 576, indigos[1]);
    strip(1068, 570, 1220, 582, 1220, 908, 1050, 916, saffrons[1]);
    strip(968, 196, 1060, 208, 1074, 578, 978, 568, creams[1]);
    strip(975, 562, 1072, 572, 1055, 920, 962, 926, teals[0]);

    // Wonky "Housetop" inner ring framing the sunlit mosaic porch center
    strip(225, 180, 975, 192, 966, 255, 236, 244, teals[3]);
    strip(912, 248, 976, 252, 968, 928, 902, 918, indigos[0]);
    strip(218, 895, 912, 916, 906, 982, 214, 962, teals[1]);
    strip(226, 240, 286, 246, 274, 902, 216, 898, crimsons[1]);

    // =================================================================
    // 2. SUNLIT VINTAGE TURQUOISE-AND-CREAM PORCH MOSAIC FLOOR TILES
    // =================================================================
    const cols = 6, rows = 6;
    const gx0 = 282, gy0 = 248, gw = 626, gh = 656;
    const cw = gw / cols, ch = gh / rows;
    const grid = [];
    for (let r = 0; r <= rows; r++) {
      const rowPts = [];
      for (let c = 0; c <= cols; c++) {
        rowPts.push([gx0 + c * cw + random(-5, 5), gy0 + r * ch + random(-5, 5)]);
      }
      grid.push(rowPts);
    }

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const p1 = grid[r][c], p2 = grid[r][c + 1], p3 = grid[r + 1][c + 1], p4 = grid[r + 1][c];
        const cx = (p1[0] + p3[0]) * 0.5, cy = (p1[1] + p3[1]) * 0.5;
        const inSun = (cx + cy > 860 && cx + cy < 1390) || (r === 1 && c >= 2 && c <= 4);
        const col = (r + c) % 2 === 0 ? (inSun ? creams[2] : creams[0]) : (inSun ? teals[4] : teals[0]);
        drawPatch([p1, p2, p3, p4], col, 224, true);

        if ((r + c) % 2 === 0) {
          const dr = 11;
          drawPatch([[cx, cy - dr], [cx + dr, cy], [cx, cy + dr], [cx - dr, cy]], inSun ? saffrons[2] : teals[2], 180, false);
        }
      }
    }

    // Warm sunlit diagonal porch sunbeam wash
    brush.fillBleed(0.3, "out");
    drawPatch([[610, 246], [910, 246], [680, 906], [330, 906]], "#fae5a8", 55, false);
    brush.fillBleed(0.16, "out");

    // Seated friend's folded batik sarong knee peeking warmly from upper-left!
    drawOpaqueFabric([[218, 224], [408, 228], [392, 326], [282, 366], [214, 336]], indigos[1], indigos[0], 170, true, 0.12);
    drawOpaqueFabric([[236, 240], [378, 246], [344, 304], [244, 294]], magentas[0], magentas[1], 140, true, 0.12);
    drawOpaqueFabric([[286, 260], [320, 258], [310, 286], [278, 282]], saffrons[0], saffrons[1], 130, false, 0.1);

    // =================================================================
    // 3. HELPER: PLUMP OPAQUE HAND-SEWN BATIK BATU SEREMBAN CLOTH POUCH!
    // =================================================================
    function drawBatuPouch(cx, cy, size, tiltDeg, mainPal, accentCol, shadowOffset, isAirborne = false) {
      const a = (tiltDeg * Math.PI) / 180;
      const ca = Math.cos(a), sa = Math.sin(a);
      const pt = (x, y) => [cx + (x * ca - y * sa) * size, cy + (x * sa + y * ca) * size];

      // Cast shadow on mosaic floor (deeper & crisp under resting pouches; softer & displaced under soaring #5!)
      const sx = shadowOffset[0], sy = shadowOffset[1];
      brush.noStroke();
      brush.wash(indigos[3], isAirborne ? 88 : 148);
      brush.beginShape(0.25);
      brush.vertex(pt(-0.88, 0.54)[0] + sx, pt(-0.88, 0.54)[1] + sy);
      brush.vertex(pt(0.94, 0.44)[0] + sx, pt(0.94, 0.44)[1] + sy);
      brush.vertex(pt(0.18, -0.78)[0] + sx, pt(0.18, -0.78)[1] + sy);
      brush.endShape(true);
      brush.noWash();

      const apex = pt(-0.04, -0.98);
      const ridge = pt(0.12, 0.14);
      const leftCorner = pt(-0.98, 0.56);
      const rightCorner = pt(1.0, 0.42);
      const bottomCorner = pt(-0.1, 0.9);

      // Plump curved tetrahedral batik cloth faces (opaque base so tiles NEVER bleed through!)
      drawOpaqueFabric([leftCorner, ridge, rightCorner, bottomCorner], mainPal[1], mainPal[3] || mainPal[1], 175, true, 0.16);
      drawOpaqueFabric([apex, ridge, leftCorner], mainPal[0], mainPal[2] || mainPal[0], 155, true, 0.16);
      drawOpaqueFabric([apex, rightCorner, ridge], mainPal[2] || mainPal[1], mainPal[1], 165, true, 0.16);

      // Vibrant Batik floral/diamond/dot patchwork motifs sewn directly onto the cloth!
      const m1 = pt(-0.34, 0.04);
      brush.wash(accentCol, 245);
      brush.beginShape(0.15);
      brush.vertex(m1[0], m1[1] - size * 0.24);
      brush.vertex(m1[0] + size * 0.22, m1[1]);
      brush.vertex(m1[0], m1[1] + size * 0.24);
      brush.vertex(m1[0] - size * 0.22, m1[1]);
      brush.endShape(true);
      // Tiny batik blossom center dot
      brush.wash(creams[2], 245);
      brush.circle(m1[0], m1[1], size * 0.08, 0.2);

      // Secondary calico motif dots on right shaded face
      for (const [dx, dy] of [[0.38, -0.08], [0.54, 0.18], [0.22, 0.42]]) {
        const dp = pt(dx, dy);
        brush.wash(creams[2], 225);
        brush.circle(dp[0], dp[1], size * 0.07, 0.2);
      }
      brush.noWash();

      // Pinch-stitched fabric corner ears (unmistakable handmade batu seremban detail!)
      drawOpaqueFabric([pt(-0.98, 0.56), pt(-1.14, 0.66), pt(-0.88, 0.78)], mainPal[1], mainPal[1], 120, false, 0.1);
      drawOpaqueFabric([pt(1.0, 0.42), pt(1.14, 0.48), pt(0.92, 0.64)], mainPal[0], mainPal[0], 120, false, 0.1);

      // Whipstitched central cloth seams
      seamLines.push([apex[0], apex[1], ridge[0], ridge[1]]);
      seamLines.push([leftCorner[0], leftCorner[1], ridge[0], ridge[1]]);
      seamLines.push([rightCorner[0], rightCorner[1], ridge[0], ridge[1]]);
    }

    // 4 Plump Batu Seremban Cloth Pouches resting on the mosaic floor tiles
    drawBatuPouch(368, 566, 68, -18, indigos, saffrons[0], [18, 22], false);
    drawBatuPouch(448, 738, 72, 22, saffrons, crimsons[0], [16, 20], false);
    drawBatuPouch(792, 742, 70, -14, emeralds, saffrons[2], [18, 22], false);
    drawBatuPouch(824, 532, 66, 32, magentas, creams[2], [16, 20], false);

    // =================================================================
    // 4. GRACEFUL, OPAQUE, PIECED CUPPED CHILD'S HAND POISED TO CATCH!
    // =================================================================
    // Soft shadow beneath cupped hand on tiles
    brush.noStroke();
    brush.wash(indigos[3], 115);
    brush.beginShape(0.35);
    brush.vertex(524, 780); brush.vertex(684, 750); brush.vertex(732, 875);
    brush.vertex(680, 1040); brush.vertex(542, 1030); brush.vertex(492, 882);
    brush.endShape(true);
    brush.noWash();

    // Charming Malaysian batik-striped cotton sleeve cuff entering lower-center
    drawOpaqueFabric([[530, 1020], [678, 1004], [728, 1220], [508, 1220]], crimsons[0], crimsons[1], 160, true, 0.08);
    drawOpaqueFabric([[542, 1068], [692, 1052], [708, 1114], [528, 1132]], saffrons[0], saffrons[1], 150, true, 0.08);
    drawOpaqueFabric([[534, 1136], [712, 1120], [724, 1182], [518, 1196]], teals[0], teals[1], 150, true, 0.08);

    // Opaque warm-skin sculpted hand silhouette (graceful organic cupped wrist, palm & tapered fingers!)
    const handSilhouette = [
      [540, 1024], [534, 938], [496, 868], [462, 814], [472, 792], [496, 796], [534, 846], // opposable thumb!
      [546, 842], [532, 738], [538, 686], [562, 684], [572, 742], [580, 822], // index finger
      [588, 818], [592, 706], [602, 654], [626, 658], [628, 720], [620, 822], // middle finger
      [626, 822], [646, 726], [662, 682], [684, 692], [674, 748], [652, 838], // ring finger
      [656, 844], [692, 772], [712, 736], [728, 750], [706, 804], [676, 878], // pinky finger
      [672, 956], [674, 1012]
    ];
    drawOpaqueFabric(handSilhouette, skins[0], skins[1], 145, true, 0.25);

    // Patchwork tonal facet highlights on sunlit palm heel & shaded outer rim (keeping Gee's Bend cloth soul!)
    drawOpaqueFabric([[542, 944], [594, 858], [620, 932], [562, 998]], skins[2], skins[0], 115, true, 0.2);
    drawOpaqueFabric([[620, 864], [674, 876], [672, 1006], [626, 1012]], skins[1], skins[3], 130, true, 0.18);
    // Warm cupped palm hollow shadow patch
    drawOpaqueFabric([[574, 846], [634, 844], [632, 904], [582, 912]], skins[1], skins[3], 140, false, 0.25);

    // Tiny pale stitched fingernails on fingertips
    for (const [nx, ny] of [[476, 802], [550, 696], [613, 668], [672, 696], [718, 752]]) {
      brush.wash("#f4d6be", 230);
      brush.circle(nx, ny, 7.5, 0.2);
      brush.noWash();
    }

    // =================================================================
    // 5. HERO #5 SOARING CRIMSON BATU SEREMBAN POUCH (MID-AIR TOSS!)
    // =================================================================
    // Warm glowing golden-cream sunlight halo right behind the airborne crimson jewel!
    brush.noStroke();
    brush.wash("#fcf5dd", 170);
    brush.circle(616, 376, 108, 0.22);
    brush.noWash();

    drawBatuPouch(616, 372, 88, -10, crimsons, saffrons[0], [44, 106], true);

    // =================================================================
    // 6. RICH HAND-SEWN GRAPHITE RUNNING STITCHES ALONG EVERY SEAM!
    // =================================================================
    brush.noFill();
    brush.noWash();
    brush.set("2B", "#241d17", 0.72);

    for (const seam of seamLines) {
      const [x1, y1, x2, y2] = seam;
      const d = dist(x1, y1, x2, y2);
      const steps = floor(d / 14);
      if (steps < 2) continue;
      const nx = -(y2 - y1) / d, ny = (x2 - x1) / d;
      for (let i = 0; i < steps; i++) {
        const t1 = i / steps, t2 = (i + 0.62) / steps;
        const w1 = (noise(x1 * 0.04 + i, y1 * 0.04) - 0.5) * 3.4;
        const w2 = (noise(x2 * 0.04 + i, y2 * 0.04) - 0.5) * 3.4;
        brush.line(
          lerp(x1, x2, t1) + nx * w1, lerp(y1, y2, t1) + ny * w1,
          lerp(x1, x2, t2) + nx * w2, lerp(y1, y2, t2) + ny * w2
        );
      }
    }

    // =================================================================
    // 7. CONCENTRIC HAND-QUILTING ECHO RIPPLES & RISING TOSS ARCS
    // =================================================================
    brush.set("HB", "#382c20", 0.56);

    // Buoyant concentric quilting echoes radiating around the soaring crimson pouch!
    for (let r = 104; r <= 296; r += 32) {
      const pts = [];
      const numSegs = floor(r / 6.2);
      for (let s = 0; s <= numSegs; s++) {
        const ang = lerp(-172, 172, s / numSegs);
        const rad = r + (noise(cos(ang) * 1.8 + 10, sin(ang) * 1.8, r * 0.02) - 0.5) * 20;
        pts.push([616 + cos(ang) * rad, 372 + sin(ang) * rad]);
      }
      for (let i = 0; i < pts.length - 1; i += 2) {
        if (random() > 0.12) brush.line(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]);
      }
    }

    // Rhythmic rising toss-trail stitches between outstretched fingers & airborne stone!
    for (let k = -1; k <= 1; k++) {
      const ax = 610 + k * 28;
      for (let y = 474; y < 636; y += 20) {
        brush.line(ax + sin(y * 2) * 3, y, ax + sin((y + 11) * 2) * 3, y + 11);
      }
    }

    // Baptist-fan quilting ripples across outer quilt corners
    for (const fc of [[180, 960], [1040, 260]]) {
      for (let r = 68; r <= 285; r += 30) {
        const numSegs = floor(r / 6);
        const pts = [];
        for (let s = 0; s <= numSegs; s++) {
          const ang = lerp(0, 360, s / numSegs);
          const rad = r + (noise(cos(ang) * 1.4, sin(ang) * 1.4, r * 0.03) - 0.5) * 16;
          const qx = fc[0] + cos(ang) * rad, qy = fc[1] + sin(ang) * rad;
          if (qx > 15 && qx < 1185 && qy > 15 && qy < 1185) pts.push([qx, qy]);
        }
        for (let i = 0; i < pts.length - 1; i += 2) {
          if (random() > 0.14 && dist(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]) < 26) {
            brush.line(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]);
          }
        }
      }
    }

    // Tiny hand-tied thread knots & loose tails
    brush.set("2B", "#1e1711", 0.78);
    for (let k = 0; k < 34; k++) {
      const kx = random(70, 1130), ky = random(70, 1130);
      brush.circle(kx, ky, random(1.5, 2.8), 0.45);
      brush.line(kx, ky, kx + random(-8, 8), ky + random(-8, 8));
    }

    brush.noStroke();
    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
