(function () {
  // Scene 018: Teng-Teng Chalk Hopscotch
  // Style: Engraved Chinoiserie Gundu-Tile Roundel (inspired by BrushArena ref 063.js)

  const CX = 600, CY = 600;
  const COBALT = "#17478f";
  const COBALT_D = "#0f2e63";
  const ROSE = "#e87a90";
  const GLAZE = "#fbf6e9";
  const TABLE = "#d3dce1";

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);
  }

  function inkCol(alpha = 220, hex = COBALT) {
    const c = color(hex);
    c.setAlpha(alpha);
    return c;
  }

  function dot(x, y, len = 1.0) {
    brush.line(x - len * 0.5, y, x + len * 0.5, y + random(-0.14, 0.14));
  }

  function strokePath(pts, w = 0.55, soft = false, alpha = 220, hex = COBALT) {
    brush.noFill();
    brush.noWash();
    if (soft) {
      brush.set("rotring", inkCol(28, hex), w * 3.1);
      if (pts.length === 2) {
        brush.line(pts[0][0] + 0.7, pts[0][1] + 0.5, pts[1][0] + 0.7, pts[1][1] + 0.5);
      } else {
        brush.spline(pts.map((p) => [p[0] + 0.6, p[1] + 0.45]), 0.5);
      }
    }
    brush.set("rotring", inkCol(alpha, hex), w);
    if (pts.length === 2) brush.line(pts[0][0], pts[0][1], pts[1][0], pts[1][1]);
    else brush.spline(pts, 0.5);
    brush.noStroke();
  }

  function spiralPts(x, y, radius, start, sweep, count = 20) {
    const pts = [];
    for (let i = 0; i < count; i++) {
      const t = i / (count - 1);
      const a = start + sweep * t;
      const r = radius * (1 - 0.8 * t);
      pts.push([x + cos(a) * r, y + sin(a) * r]);
    }
    return pts;
  }

  function plateCircle(r, w, alpha, irr = 0.002) {
    brush.noFill();
    brush.noWash();
    brush.set("rotring", inkCol(alpha), w);
    brush.circle(CX, CY, r, irr);
    brush.noStroke();
  }

  // Rich, dense heirloom Peranakan / Chinoiserie cobalt porcelain lotus-and-wave rim motif (34x!)
  function borderTileMotif() {
    strokePath([[-42, 14], [-30, 4], [-18, -10], [0, -18], [18, -10], [30, 4], [42, 14]], 0.56, false, 215);
    strokePath([[-40, 24], [-22, 16], [0, 24], [22, 16], [40, 24]], 0.46, false, 195);
    strokePath([[-34, -4], [-16, -22], [0, -26], [16, -22], [34, -4]], 0.4, false, 175);
    strokePath([[-36, 33], [-14, 30], [0, 36], [14, 30], [36, 33]], 0.36, false, 160);
    // Twin wave spirals inside each tile bay (echoing ref 063.js!)
    strokePath(spiralPts(-20, 6, 11, 180, -390, 16), 0.38, false, 195);
    strokePath(spiralPts(20, 6, 11, 0, 390, 16), 0.38, false, 195);
    // Central Peranakan porcelain lotus rosette
    brush.set("rotring", inkCol(215), 0.46);
    brush.circle(0, -3, 7, 0.06);
    brush.circle(0, -3, 2.8, 0.06);
    brush.set("pen", inkCol(155), 0.25);
    for (let i = -3; i <= 3; i++) {
      dot(i * 11, 40 + random(-1.2, 1.2), random(0.5, 1.1));
      dot(i * 10, -33 + random(-1.2, 1.2), random(0.45, 0.95));
    }
    brush.noStroke();
  }

  // Vector chalk numeral renderer (1..8) — pure rotring strokes (NEVER p5 text()!)
  function drawVectorNumeral(num, cx, cy, sz = 18) {
    const s = sz;
    const drawSegs = (list) => {
      for (const seg of list) {
        strokePath(seg.map(([x, y]) => [cx + x * s, cy + y * s]), 0.68, true, 220);
      }
    };
    if (num === 1) {
      drawSegs([[[-0.25, -0.6], [0.05, -1], [0.05, 1]], [[-0.35, 1], [0.42, 1]]]);
    } else if (num === 2) {
      drawSegs([[[-0.5, -0.55], [0, -1], [0.5, -0.6], [0.42, -0.05], [-0.52, 0.98], [0.55, 0.98]]]);
    } else if (num === 3) {
      drawSegs([[[-0.45, -0.75], [0.1, -1], [0.48, -0.55], [0.0, -0.05], [0.52, 0.45], [0.08, 1], [-0.48, 0.72]]]);
    } else if (num === 4) {
      drawSegs([[[0.25, 1], [0.25, -1], [-0.55, 0.3], [0.58, 0.3]]]);
    } else if (num === 5) {
      drawSegs([[[0.48, -0.96], [-0.42, -0.96], [-0.46, -0.1], [0.2, -0.18], [0.52, 0.38], [0.1, 1], [-0.48, 0.78]]]);
    } else if (num === 6) {
      drawSegs([[[0.42, -0.82], [-0.2, -0.98], [-0.52, 0.15], [-0.15, 0.98], [0.46, 0.65], [0.35, 0.05], [-0.42, 0.15]]]);
    } else if (num === 7) {
      drawSegs([[[-0.52, -0.96], [0.52, -0.96], [-0.18, 1]]]);
    } else if (num === 8) {
      drawSegs([
        [[0, -0.05], [-0.45, -0.55], [0, -1], [0.45, -0.55], [0, -0.05]],
        [[0, -0.05], [-0.52, 0.5], [0, 1], [0.52, 0.5], [0, -0.05]]
      ]);
    }
  }

  function drawChalkRect(x, y, w, h) {
    // Subtle translucent chalk interior stipple
    brush.set("pen", inkCol(52), 0.24);
    for (let i = 0; i < 24; i++) dot(random(x + 6, x + w - 6), random(y + 6, y + h - 6), random(0.45, 1.0));
    brush.noStroke();

    const jitterLine = (x1, y1, x2, y2) => {
      const pts = [];
      for (let i = 0; i <= 6; i++) {
        const t = i / 6;
        pts.push([lerp(x1, x2, t) + random(-1.6, 1.6), lerp(y1, y2, t) + random(-1.6, 1.6)]);
      }
      strokePath(pts, 0.85, true, 235);
      strokePath(pts.map(([px, py]) => [px + 1.6, py + 1.3]), 0.38, false, 130);
    };
    jitterLine(x, y, x + w, y);
    jitterLine(x + w, y, x + w, y + h);
    jitterLine(x + w, y + h, x, y + h);
    jitterLine(x, y + h, x, y);
  }

  // Hero Flat Blue-Patterned Ceramic Tile Shard ('Gundu') inside Square 7!
  function drawGunduShard(cx, cy) {
    const pts = [
      [cx - 28, cy - 18], [cx + 10, cy - 25], [cx + 32, cy - 4],
      [cx + 20, cy + 23], [cx - 16, cy + 25], [cx - 32, cy + 5]
    ];
    brush.set("pen", inkCol(155), 0.3);
    for (let i = 0; i < 52; i++) dot(cx + 6 + random(-28, 28), cy + 8 + random(-22, 22), random(0.6, 1.35));
    brush.noStroke();

    brush.wash("#eef5fc", 255);
    brush.beginShape(0.1);
    for (const p of pts) brush.vertex(p[0], p[1]);
    brush.endShape(true);
    brush.noWash();

    strokePath([...pts, pts[0]], 0.94, true, 248, COBALT_D);
    strokePath([[cx - 32, cy + 5], [cx - 28, cy + 12], [cx - 14, cy + 31], [cx + 22, cy + 29], [cx + 32, cy + 2]], 0.58, false, 205, COBALT_D);

    // Intricate willow-porcelain rosette motif & cross-engraving on shard face!
    brush.set("rotring", inkCol(238, COBALT_D), 0.48);
    for (let a = 0; a < 360; a += 45) brush.line(cx, cy, cx + cos(a) * 16, cy + sin(a) * 14);
    brush.circle(cx, cy, 8.5, 0.08);
    brush.set("pen", inkCol(195, COBALT_D), 0.3);
    for (let i = -16; i <= 16; i += 6) brush.line(cx - 18, cy + i, cx + 18, cy + i - 5);
    brush.noStroke();
  }

  // Child's Bata Canvas School Sneaker Mid-Hop Landing Inside Box 4!
  function drawHoppingSneaker(cx, cy, rotDeg) {
    push();
    translate(cx, cy);
    rotate(rotDeg);

    // Rich stippled landing cast shadow on sunlit porch concrete
    brush.set("pen", inkCol(155), 0.3);
    for (let i = 0; i < 120; i++) {
      const sx = random(-82, 84), sy = random(20, 58);
      if (sq(sx / 84) + sq((sy - 38) / 24) < 1) dot(sx, sy, random(0.6, 1.4));
    }
    brush.noStroke();

    const shoeBody = [
      [-74, 12], [-72, -18], [-38, -30], [-8, -32], [30, -18],
      [74, -9], [88, 7], [76, 25], [20, 32], [-50, 28], [-74, 21]
    ];
    brush.wash(GLAZE, 255);
    brush.beginShape(0.3);
    for (const p of shoeBody) brush.vertex(p[0], p[1]);
    brush.endShape(true);
    brush.polygon([[-50, -25], [-44, -88], [-4, -88], [-7, -28]]);
    brush.noWash();

    // Ribbed white school sock + twin cuff bands
    strokePath([[-48, -25], [-44, -88]], 0.78, true, 225);
    strokePath([[-7, -28], [-4, -88]], 0.78, true, 225);
    strokePath([[-44, -74], [-4, -74]], 0.58, false, 205);
    strokePath([[-44, -65], [-4, -65]], 0.48, false, 185);
    brush.set("pen", inkCol(145), 0.25);
    for (let i = 0; i < 34; i++) dot(random(-42, -10), random(-62, -30), random(0.5, 1.15));
    brush.noStroke();

    // Sneaker outline, foxing stripe & classic curved Bata toe cap
    strokePath([...shoeBody, shoeBody[0]], 0.92, true, 240, COBALT_D);
    strokePath([[-74, 14], [-25, 21], [36, 21], [84, 12]], 0.68, false, 220);
    strokePath([[52, -13], [48, 5], [59, 19]], 0.66, false, 225);

    for (let i = 0; i < 4; i++) {
      const lx = -2 + i * 13, ly = -25 + i * 4;
      strokePath([[lx - 5, ly - 3], [lx + 7, ly + 9]], 0.56, false, 228);
      strokePath([[lx + 5, ly - 2], [lx - 5, ly + 10]], 0.56, false, 228);
    }
    strokePath([[-7, -30], [-24, -48], [-2, -44], [7, -28]], 0.56, false, 220);
    strokePath([[-7, -30], [14, -46], [21, -30], [-2, -25]], 0.56, false, 220);

    strokePath([[-66, -12], [-42, -7], [-30, 18]], 0.46, false, 190);
    brush.set("pen", inkCol(160), 0.26);
    for (let i = 0; i < 82; i++) dot(random(-66, 64), random(2, 25), random(0.45, 1.2));

    // Lively hop arcs beside heel!
    strokePath([[-88, -20], [-100, -7], [-90, 9]], 0.46, false, 175);
    strokePath([[-100, -16], [-110, -5], [-102, 9]], 0.36, false, 135);
    brush.noStroke();
    pop();
  }

  // Lush Cascading Malaysian Terrace Bougainvillea Spray with Rose-Chalk Blush!
  function drawBougainvilleaSpray(ox, oy, flip = 1) {
    push();
    translate(ox, oy);
    scale(flip, 1);

    // Arching thorny vine hugging upper medallion curve
    strokePath([[0, 0], [42, 22], [94, 62], [136, 126], [156, 204]], 0.78, true, 220);
    strokePath([[42, 22], [104, 18], [164, 42]], 0.58, false, 205);
    strokePath([[94, 62], [144, 72], [186, 108]], 0.52, false, 190);

    // Engraved cobalt pointed leaves with rich stipple shading
    for (const [lx, ly, ang, sc] of [
      [26, 28, 128, 1.1], [68, 32, 48, 1.15], [104, 82, 122, 1.05], [142, 144, 38, 1.1],
      [124, 24, -18, 1.0], [154, 182, 112, 0.95], [168, 92, 22, 0.95]
    ]) {
      push();
      translate(lx, ly);
      rotate(ang);
      scale(sc);
      strokePath([[0, 0], [14, -12], [36, -9], [46, 0], [36, 9], [14, 12], [0, 0]], 0.5, false, 210);
      strokePath([[2, 0], [40, 0]], 0.36, false, 170);
      brush.set("pen", inkCol(145), 0.25);
      for (let i = 0; i < 15; i++) dot(random(8, 36), random(-7, 7), random(0.45, 1.0));
      brush.noStroke();
      pop();
    }

    // Lush clusters of Malaysian papery rose-chalk Bougainvillea bracts (#e87a90) + cobalt engraving!
    const clusters = [
      [18, 12], [56, 26], [96, 56], [132, 38], [158, 52], [136, 110], [168, 104], [148, 168], [156, 206]
    ];
    for (const [bx, by] of clusters) {
      for (let p = 0; p < 3; p++) {
        const a = p * 120 + random(-18, 18);
        const px = bx + cos(a) * 15, py = by + sin(a) * 15;
        brush.noStroke();
        brush.wash(ROSE, 125);
        brush.circle(px, py, 14, 0.22);
        brush.noWash();
        strokePath([
          [bx, by],
          [px + cos(a + 55) * 12, py + sin(a + 55) * 12],
          [bx + cos(a) * 28, by + sin(a) * 28],
          [px + cos(a - 55) * 12, py + sin(a - 55) * 12],
          [bx, by]
        ], 0.46, false, 212);
      }
      brush.wash(GLAZE, 255);
      brush.circle(bx, by, 3.4, 0.1);
      brush.noWash();
    }
    pop();
  }

  // Delicate Engraved Chinoiserie Terrace Swallow fluttering inside medallion sky!
  function drawSwallow(x, y, s) {
    push();
    translate(x, y);
    scale(s);
    strokePath([[-42, 4], [-30, -8], [-16, -12], [-5, -6], [0, 2]], 0.72, true, 220);
    strokePath([[0, 2], [10, -9], [24, -13], [38, -7], [46, 2]], 0.72, true, 220);
    strokePath([[-6, 3], [0, 8], [7, 2]], 0.44, false, 200);
    pop();
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(1863);
    noiseSeed(1863);

    background(TABLE);

    // 1. Cool Blue-Grey Porcelain Contact Shadow
    brush.noStroke();
    brush.noFill();
    for (let i = 0; i < 6; i++) {
      brush.wash("#6885a1", 8);
      brush.circle(CX + 10, CY + 16, 530 + i * 2.6, 0.003);
    }
    brush.noWash();

    // 2. Warm Milky Glazed Porcelain Plate Roundel
    brush.wash(GLAZE, 255);
    brush.circle(CX, CY, 524, 0.002);
    brush.wash("#fffaf0", 85);
    brush.circle(CX - 9, CY - 11, 506, 0.002);
    brush.noWash();

    // 3. Kiln-Bled Cobalt Transfer Rings & Beaded Borders
    plateCircle(521, 3.3, 26);
    plateCircle(517, 1.5, 58);
    plateCircle(514, 0.78, 205);
    plateCircle(503, 0.38, 130);
    plateCircle(494, 0.68, 212);
    plateCircle(484, 0.34, 135);
    plateCircle(392, 0.44, 155);
    plateCircle(384, 0.84, 220);
    plateCircle(377, 2.0, 26);

    brush.set("pen", inkCol(158), 0.28);
    for (let i = 0; i < 180; i++) {
      const a = i * 2, r = 499 + sin(i * 1.7) * 0.65;
      dot(CX + cos(a) * r, CY + sin(a) * r, i % 3 === 0 ? 1.4 : 0.78);
    }
    for (let i = 0; i < 144; i++) {
      const a = i * 2.5 + 1.2, r = 398;
      dot(CX + cos(a) * r, CY + sin(a) * r, i % 4 === 0 ? 1.3 : 0.72);
    }
    brush.noStroke();

    // 4. Dense Heirloom Peranakan Cobalt Lotus & Wave Scroll Rim Border (34 motifs!)
    const motifs = 34;
    for (let i = 0; i < motifs; i++) {
      push();
      translate(CX, CY);
      rotate((i * 360) / motifs);
      translate(0, -439);
      borderTileMotif();
      pop();
    }

    // 5. Delicate Engraved Kaki-Lima Terrace Concrete Paving Lines & Stipple Tone inside Medallion!
    brush.clip([CX - 375, CY - 375, 750, 750]);
    // Subtle perspective terrace concrete apron joint lines (kept strictly inside circle!)
    const apronLines = [
      [[270, 565], [460, 528]], [[725, 480], [945, 442]],
      [[252, 718], [485, 675]], [[705, 636], [952, 594]],
      [[308, 848], [520, 808]], [[692, 776], [902, 738]]
    ];
    for (const ln of apronLines) strokePath(ln, 0.36, false, 118);

    // Rich kiln-transfer concrete stipple shading denser toward lower foreground apron!
    brush.set("pen", inkCol(68), 0.25);
    let placed = 0, tries = 0;
    while (placed < 880 && tries < 4800) {
      tries++;
      const x = random(230, 970), y = random(230, 970);
      if (dist(x, y, CX, CY) < 368) {
        const yBias = map(y, 230, 970, 0.2, 0.78);
        const nBias = 0.2 + 0.45 * noise(x * 0.012, y * 0.012);
        if (random() < yBias * nBias) {
          dot(x, y, random(0.45, 1.2));
          placed++;
        }
      }
    }
    brush.noStroke();
    brush.noClip();

    // 6. HERO ENLARGED TENG-TENG CHALK HOPSCOTCH GRID INSIDE MEDALLION!
    push();
    translate(CX, CY + 28);
    rotate(-10);

    const bw = 104, bh = 98; // ~15% larger so it commands the porcelain medallion heroically!
    // Rounded 'RUMAH' Crown Dome at top
    const domePts = [];
    for (let i = 0; i <= 22; i++) {
      const a = lerp(180, 360, i / 22);
      domePts.push([cos(a) * bw, -238 + sin(a) * 94]);
    }
    strokePath(domePts, 0.9, true, 235);
    strokePath(domePts.map(([px, py]) => [px * 0.9, py + 9]), 0.4, false, 140);
    // Ornamental chalk sunburst inside Rumah dome
    strokePath([[-28, -280], [28, -280]], 0.46, false, 175);
    strokePath([[0, -308], [0, -252]], 0.46, false, 175);
    strokePath([[-20, -300], [20, -260]], 0.38, false, 155);
    strokePath([[-20, -260], [20, -300]], 0.38, false, 155);

    // Row 7-8
    drawChalkRect(-bw, -238, bw, bh);
    drawChalkRect(0, -238, bw, bh);
    drawVectorNumeral(7, -bw * 0.5 - 20, -238 + bh * 0.5 - 18, 15);
    drawVectorNumeral(8, bw * 0.5, -238 + bh * 0.5, 17);

    // Row 6
    drawChalkRect(-bw * 0.5, -140, bw, bh);
    drawVectorNumeral(6, 0, -140 + bh * 0.5, 17);

    // Row 4-5
    drawChalkRect(-bw, -42, bw, bh);
    drawChalkRect(0, -42, bw, bh);
    drawVectorNumeral(4, -bw * 0.5 - 28, -42 + bh * 0.5 + 20, 15);
    drawVectorNumeral(5, bw * 0.5, -42 + bh * 0.5, 17);

    // Row 3, 2, 1
    drawChalkRect(-bw * 0.5, 56, bw, bh);
    drawVectorNumeral(3, 0, 56 + bh * 0.5, 17);

    drawChalkRect(-bw * 0.5, 154, bw, bh);
    drawVectorNumeral(2, 0, 154 + bh * 0.5, 17);

    drawChalkRect(-bw * 0.5, 252, bw, bh);
    drawVectorNumeral(1, 0, 252 + bh * 0.5, 17);

    // Hero Ceramic Gundu Shard inside Square 7!
    drawGunduShard(-bw * 0.36, -180);

    // Hero Bata Sneaker Mid-Hop inside Square 4!
    drawHoppingSneaker(-38, 6, -18);

    // Two Dusty Classroom Chalk Stubs + tiny chalk powder stipple cloud near Box 2!
    for (const [kx, ky, ka] of [[-138, 192, -26], [-116, 232, 18]]) {
      push();
      translate(kx, ky);
      rotate(ka);
      brush.wash("#ffffff", 255);
      brush.rect(-24, -8, 48, 16);
      brush.noWash();
      strokePath([[-24, -8], [24, -8], [24, 8], [-24, 8], [-24, -8]], 0.58, false, 210);
      brush.set("pen", inkCol(130), 0.25);
      for (let i = 0; i < 16; i++) dot(random(-30, 30), random(-14, 14), random(0.45, 0.95));
      brush.noStroke();
      pop();
    }
    pop();

    // 7. Lush Cascading Terrace Bougainvillea Sprays Framing Upper-Left & Upper-Right!
    drawBougainvilleaSpray(306, 370, 1);
    drawBougainvilleaSpray(894, 370, -1);

    // Subtle pair of Malaysian terrace swallows gliding gracefully in open cream sky!
    drawSwallow(408, 304, 0.72);
    drawSwallow(796, 326, 0.58);

    // Engraved leafy potted money-plant fern vignette peeking cleanly at lower-right medallion foot!
    for (let f = 0; f < 5; f++) {
      const ang = -148 + f * 22;
      const len = 76 + (f % 2) * 24;
      const ex = 835 + cos(ang) * len, ey = 842 + sin(ang) * len;
      strokePath([[835, 842], [lerp(835, ex, 0.5) - 6, lerp(842, ey, 0.5) - 8], [ex, ey]], 0.55, false, 195);
      strokePath([[ex, ey], [ex - 12, ey - 8], [ex - 20, ey + 6], [ex, ey]], 0.42, false, 180);
    }

    // 8. Final Fine Inner Unifying Ring & Sparse Kiln-Bled Rim Specks
    plateCircle(381, 0.36, 115);
    brush.set("pen", inkCol(48), 0.3);
    for (let i = 0; i < 95; i++) {
      const a = random(360), r = random(506, 521);
      dot(CX + cos(a) * r, CY + sin(a) * r, random(0.5, 1.5));
    }
    brush.noStroke();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
