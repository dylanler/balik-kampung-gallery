(function () {
  // 045 — Hot Maggi Kari During a Downpour (Maggi Kari Panas Waktu Hujan)
  // Style: Half-Finished Rainy-Window Paint-by-Numbers (Ref 100.js)

  const PAPER_HEX = "#F6F0E2";
  const PEN_HEX = "#4E6170";
  const NUM_HEX = "#445664";
  const GHOST_NUM_HEX = "#8C918A";

  const KIT_PALETTE = [
    null,
    { num: 1, base: "#E36624", light: "#F08542", dark: "#C24B14" }, // 1: Fiery Maggi Kari Broth
    { num: 2, base: "#F2C641", light: "#F8DA78", dark: "#D9A822" }, // 2: Curly Noodles & Poached Yolk
    { num: 3, base: "#F2ECE0", light: "#FAF6EE", dark: "#DFD7C8" }, // 3: Egg White & Warm Steam
    { num: 4, base: "#3D7D47", light: "#579C62", dark: "#2A5E33" }, // 4: Crisp Sawi & Tropical Leaf
    { num: 5, base: "#275436", light: "#386E4A", dark: "#1B3D26" }, // 5: Wet Rainy Banana Frond
    { num: 6, base: "#486075", light: "#5E7991", dark: "#34495C" }, // 6: Monsoon Downpour Slate
    { num: 7, base: "#8FA8BA", light: "#ACC2D1", dark: "#728EA3" }, // 7: Frosted Tingkap Nako Louver
    { num: 8, base: "#32758C", light: "#4B92AA", dark: "#22576B" }, // 8: Vintage Floral Porcelain Teal
    { num: 9, base: "#A87042", light: "#C28B5B", dark: "#87552C" }, // 9: Wooden Kitchen Sill & Chopsticks
    { num: 10, base: "#C9342A", light: "#E05248", dark: "#9E2219" } // 10: Red Chili & Porcelain Accent
  ];

  const DIGIT_GLYPHS = {
    "0": [{ type: "spline", pts: [[0, -0.5], [0.31, -0.36], [0.36, 0], [0.31, 0.36], [0, 0.5], [-0.31, 0.36], [-0.36, 0], [-0.31, -0.36], [0, -0.5]] }],
    "1": [{ type: "line", pts: [[-0.2, -0.3], [0.04, -0.5]] }, { type: "line", pts: [[0.04, -0.5], [0.04, 0.5]] }, { type: "line", pts: [[-0.22, 0.5], [0.26, 0.5]] }],
    "2": [{ type: "spline", pts: [[-0.32, -0.26], [-0.16, -0.46], [0.08, -0.5], [0.29, -0.37], [0.31, -0.16], [0.12, 0.08], [-0.34, 0.5]] }, { type: "line", pts: [[-0.34, 0.5], [0.35, 0.5]] }],
    "3": [{ type: "spline", pts: [[-0.3, -0.33], [-0.12, -0.49], [0.14, -0.48], [0.3, -0.31], [0.22, -0.1], [-0.05, -0.02]] }, { type: "spline", pts: [[-0.05, -0.02], [0.25, 0.06], [0.34, 0.28], [0.16, 0.48], [-0.12, 0.5], [-0.32, 0.34]] }],
    "4": [{ type: "line", pts: [[0.16, -0.5], [-0.35, 0.19]] }, { type: "line", pts: [[-0.35, 0.19], [0.37, 0.19]] }, { type: "line", pts: [[0.16, -0.5], [0.16, 0.5]] }],
    "5": [{ type: "line", pts: [[0.29, -0.5], [-0.26, -0.5]] }, { type: "line", pts: [[-0.26, -0.5], [-0.3, -0.04]] }, { type: "spline", pts: [[-0.3, -0.04], [-0.05, -0.14], [0.23, -0.04], [0.34, 0.2], [0.2, 0.45], [-0.08, 0.5], [-0.32, 0.35]] }],
    "6": [{ type: "spline", pts: [[0.24, -0.4], [0.02, -0.5], [-0.24, -0.34], [-0.34, 0.05], [-0.27, 0.38], [0.02, 0.5], [0.3, 0.36], [0.32, 0.12], [0.06, -0.03], [-0.23, 0.06], [-0.31, 0.22]] }],
    "7": [{ type: "line", pts: [[-0.33, -0.5], [0.34, -0.5]] }, { type: "line", pts: [[0.34, -0.5], [-0.1, 0.5]] }],
    "8": [{ type: "spline", pts: [[0, -0.03], [-0.26, -0.14], [-0.28, -0.34], [0, -0.5], [0.28, -0.34], [0.26, -0.14], [0, -0.03]] }, { type: "spline", pts: [[0, -0.03], [0.32, 0.1], [0.34, 0.34], [0, 0.5], [-0.34, 0.34], [-0.32, 0.1], [0, -0.03]] }],
    "9": [{ type: "spline", pts: [[-0.24, 0.4], [-0.02, 0.5], [0.24, 0.34], [0.34, -0.05], [0.27, -0.38], [-0.02, -0.5], [-0.3, -0.36], [-0.32, -0.12], [-0.06, 0.03], [0.23, -0.06], [0.31, -0.22]] }]
  };

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);

    brush.add("techPen", {
      type: "default", weight: 0.24, scatter: 0.02, sharpness: 0.90,
      grain: 16, opacity: 215, spacing: 0.14, pressure: [0.95, 1.0, 0.95], noise: 0.08
    });
    brush.add("numPen", {
      type: "default", weight: 0.20, scatter: 0.015, sharpness: 0.94,
      grain: 16, opacity: 228, spacing: 0.11, pressure: [0.96, 1.0, 0.96], noise: 0.04
    });
    brush.add("gouacheStreak", {
      type: "marker", weight: 0.94, scatter: 0.12, opacity: 32,
      spacing: 0.24, pressure: [0.88, 1.06, 0.88], markerTip: false, noise: 0.20
    });
    brush.add("gouacheRim", {
      type: "marker", weight: 0.46, scatter: 0.08, opacity: 26,
      spacing: 0.22, pressure: [0.7, 1.0, 0.7], markerTip: false, noise: 0.22
    });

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

  function polyCenter(pts) {
    let sx = 0, sy = 0;
    for (const p of pts) { sx += p[0]; sy += p[1]; }
    return [sx / pts.length, sy / pts.length];
  }

  function polyMinR(pts, cx, cy) {
    let best = 1e9;
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      const dx = b[0] - a[0], dy = b[1] - a[1];
      const l2 = dx * dx + dy * dy || 1;
      const t = constrain(((cx - a[0]) * dx + (cy - a[1]) * dy) / l2, 0, 1);
      const d = Math.hypot(cx - (a[0] + t * dx), cy - (a[1] + t * dy));
      if (d < best) best = d;
    }
    return best;
  }

  function ellipsePoly(cx, cy, rx, ry, n, rotDeg, wob) {
    const out = [];
    const r = rotDeg || 0;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 360;
      const j = wob ? 1 + (noise(cos(a) * 1.6 + cx * 0.02, sin(a) * 1.6 + cy * 0.02) - 0.5) * wob : 1;
      const lx = cos(a) * rx * j, ly = sin(a) * ry * j;
      out.push([cx + lx * cos(r) - ly * sin(r), cy + lx * sin(r) + ly * cos(r)]);
    }
    return out;
  }

  function slipPolygon(pts, cx, cy, mag) {
    const slipAng = random(360);
    return pts.map(p => {
      const a = atan2(p[1] - cy, p[0] - cx);
      let d = Math.abs(a - slipAng);
      if (d > 180) d = 360 - d;
      const push = mag * Math.exp(-(d * d) / 2600) + random(-1.2, 1.5);
      const len = Math.hypot(p[0] - cx, p[1] - cy) || 1;
      return [p[0] + ((p[0] - cx) / len) * push, p[1] + ((p[1] - cy) / len) * push];
    });
  }

  function renderKitNumber(num, cx, cy, rInscribed) {
    const str = String(num);
    const isTwo = str.length === 2;
    const minR = isTwo ? 9.2 : 6.8;
    if (rInscribed < minR) return;
    const h = isTwo ? constrain(rInscribed * 0.68, 9.2, 13.0) : constrain(rInscribed * 0.78, 9.8, 14.0);
    const wScale = h * 0.68;
    const adv = h * 0.66;
    const startX = isTwo ? cx - adv * 0.5 : cx;

    for (let d = 0; d < str.length; d++) {
      const glyph = DIGIT_GLYPHS[str[d]];
      if (!glyph) continue;
      const ox = startX + d * adv;
      for (const st of glyph) {
        const tPts = st.pts.map(p => [ox + p[0] * wScale, cy + p[1] * h]);
        if (st.type === "line" || tPts.length === 2) brush.line(tPts[0][0], tPts[0][1], tPts[1][0], tPts[1][1]);
        else brush.spline(tPts, 0.42);
      }
    }
  }

  // Draws ONE properly occluded Paint-by-Numbers layer cleanly!
  // Every cell first masks underlying layers in opaque PAPER_HEX so background lines NEVER bleed through foreground subjects!
  function renderCellLayer(cells, maskPaper) {
    for (const c of cells) {
      const [cx, cy] = c.center || polyCenter(c.poly);
      const rIn = polyMinR(c.poly, cx, cy);

      // 1. Clean opaque paper mask so overlapping foreground cells occlude background lines cleanly!
      if (maskPaper) {
        resetState();
        brush.wash(PAPER_HEX, 255);
        brush.beginShape(0);
        for (const p of c.poly) brush.vertex(p[0], p[1]);
        brush.endShape(CLOSE);
        brush.noWash();
      }

      // 2. If painted: streaky hand-slipped hobbyist gouache fill!
      if (c.painted) {
        const swatch = KIT_PALETTE[c.colorNum];
        const slips = random() < 0.42;
        const paintPts = slips ? slipPolygon(c.poly, cx, cy, random(3.8, 7.6)) : c.poly;

        resetState();
        brush.wash(swatch.base, 232);
        brush.beginShape(0);
        for (const p of paintPts) brush.vertex(p[0], p[1]);
        brush.endShape(CLOSE);
        brush.noWash();

        if (rIn > 8.5) {
          const polyObj = new brush.Polygon(paintPts);
          brush.hatchStyle("gouacheStreak", swatch.light, 0.92);
          polyObj.hatch(8.2, c.angle !== undefined ? c.angle : -24, { rand: 0.14 });
          brush.hatchStyle("gouacheStreak", swatch.dark, 0.78);
          polyObj.hatch(15.0, (c.angle !== undefined ? c.angle : -24) + 3, { rand: 0.18 });
          brush.noHatch();
        }
        if (paintPts.length >= 4 && random() < 0.55) {
          brush.set("gouacheRim", swatch.dark, 0.84);
          const sub = paintPts.slice(0, Math.max(3, Math.floor(paintPts.length * 0.5)));
          brush.spline(sub, 0.24);
          brush.noStroke();
        }
        // Subtle ghosted kit number under select pale washes
        if ((c.colorNum === 2 || c.colorNum === 3 || c.colorNum === 7) && random() < 0.22) {
          brush.set("numPen", GHOST_NUM_HEX, 0.72);
          renderKitNumber(c.colorNum, cx, cy, rIn);
          brush.noStroke();
        }
      } else {
        // 3. Unpainted bare cream kit cell showing crisp tiny vector number!
        resetState();
        brush.set("numPen", NUM_HEX, 0.96);
        renderKitNumber(c.colorNum, cx, cy, rIn);
        brush.noStroke();
      }

      // 4. Crisp thin technical-pen puzzle border around cell!
      resetState();
      brush.set("techPen", PEN_HEX, 0.94);
      brush.beginShape(0);
      for (const p of c.poly) brush.vertex(p[0], p[1]);
      brush.endShape(CLOSE);
      brush.noStroke();
    }
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(4527);
    noiseSeed(4527);
    background(PAPER_HEX);

    // 1. Subtle cream kit cardboard texture
    resetState();
    brush.fill("#EDE4CF", 22);
    brush.fillBleed(0.35);
    brush.fillTexture(0.55, 0.08);
    brush.rect(600, 600, 1140, 1140, "center");
    brush.noFill();

    // =========================================================================
    // LAYER 1: TINGKAP NAKO LOUVER WINDOW & ORGANIC RAIN-BLURRED TROPICAL LEAVES
    // =========================================================================
    const bgCells = [];
    // Left & right kitchen wall strips
    const wallYs = [56, 218, 392, 566, 748];
    for (let i = 0; i < wallYs.length - 1; i++) {
      bgCells.push({ poly: [[56, wallYs[i]], [136, wallYs[i]], [136, wallYs[i + 1]], [56, wallYs[i + 1]]], colorNum: 3, painted: i === 1 || i === 2, angle: 88 });
      bgCells.push({ poly: [[1064, wallYs[i]], [1144, wallYs[i]], [1144, wallYs[i + 1]], [1064, wallYs[i + 1]]], colorNum: 3, painted: i === 0 || i === 2, angle: 88 });
    }

    // 7 Horizontal Malaysian Tingkap Nako Louver Glass Slats subdivided by ORGANIC wavy contours (NOT rigid squares!)
    const nSlats = 7;
    const slatH = (748 - 56) / nSlats;
    for (let s = 0; s < nSlats; s++) {
      const y0 = 56 + s * slatH;
      const y1 = y0 + slatH;
      // Organic staggered curve junctions across each glass louver slat!
      const cuts = [136];
      const baseCuts = [312, 495, 685, 875];
      for (let k = 0; k < baseCuts.length; k++) {
        const wave = sin(s * 52 + k * 75) * 44;
        cuts.push(baseCuts[k] + wave);
      }
      cuts.push(1064);

      for (let k = 0; k < cuts.length - 1; k++) {
        const x0 = cuts[k], x1 = cuts[k + 1];
        const tilt = (k > 0 && k < cuts.length - 1) ? 18 : 0;
        const p = [
          [x0 + (k > 0 ? tilt : 0), y0],
          [x1 + (k < cuts.length - 2 ? tilt : 0), y0],
          [x1 - (k < cuts.length - 2 ? tilt : 0), y1],
          [x0 - (k > 0 ? tilt : 0), y1]
        ];
        // Rainy blue-slate overcast sky in center/top; wet green banana haze at sides!
        const isLeaf = (k === 0 && s >= 1 && s <= 5) || (k === 4 && s >= 1 && s <= 4);
        const col = isLeaf ? ((s + k) % 2 === 0 ? 4 : 5) : ((s + k) % 2 === 0 ? 7 : 6);
        // Half-finished pattern: paint inner rainy glow + lush left/right leaf zones, keep upper corners bare!
        const mx = (x0 + x1) * 0.5, my = (y0 + y1) * 0.5;
        const dC = Math.hypot(mx - 600, my - 460);
        const painted = dC < 390 ? (random() < 0.68) : (random() < 0.34);
        bgCells.push({ poly: p, colorNum: col, painted, angle: -18 });
      }
      // Metal nako louver clips at window jambs
      bgCells.push({ poly: [[136, y0 + 20], [164, y0 + 20], [164, y1 - 20], [136, y1 - 20]], colorNum: 6, painted: s >= 2 && s <= 5, angle: 90 });
      bgCells.push({ poly: [[1036, y0 + 20], [1064, y0 + 20], [1064, y1 - 20], [1036, y1 - 20]], colorNum: 6, painted: s >= 3 && s <= 5, angle: 90 });
    }

    // Wooden Malaysian kitchen sill / counter bands (y = 748..1082)
    const sillCuts = [56, 255, 480, 725, 955, 1144];
    for (let k = 0; k < sillCuts.length - 1; k++) {
      const x0 = sillCuts[k], x1 = sillCuts[k + 1];
      bgCells.push({ poly: [[x0, 748], [x1, 748], [x1, 845], [x0, 845]], colorNum: 9, painted: k === 1 || k === 2 || k === 3, angle: 4 });
      bgCells.push({ poly: [[x0, 845], [x1, 845], [x1, 1082], [x0, 1082]], colorNum: k === 0 || k === 4 ? 3 : 9, painted: k === 1 || k === 3, angle: -5 });
    }
    renderCellLayer(bgCells, false);

    // =========================================================================
    // LAYER 2: WET BANANA LEAVES & REFRACTIVE GLASS RAINDROPS ON LOUVERS (Occluded!)
    // =========================================================================
    const glassOverlay = [
      // Organic curved tropical banana fronds pressed softly outside the rainy louver panes!
      { poly: [[166, 265], [278, 198], [418, 242], [358, 326], [214, 336]], colorNum: 4, painted: true, angle: -24 },
      { poly: [[166, 338], [326, 335], [422, 405], [292, 445], [166, 412]], colorNum: 5, painted: true, angle: -18 },
      { poly: [[785, 185], [965, 145], [1034, 212], [935, 288], [768, 258]], colorNum: 4, painted: false, angle: -28 },
      { poly: [[745, 290], [918, 285], [1032, 348], [945, 422], [790, 382]], colorNum: 5, painted: true, angle: -20 },
      { poly: [[835, 415], [992, 392], [1032, 468], [915, 505], [812, 472]], colorNum: 4, painted: false, angle: -16 },
      // Refractive glass raindrop beads clinging to frosted nako glass!
      { poly: ellipsePoly(262, 148, 17, 24, 14, 4, 0.08), colorNum: 7, painted: false, angle: 82 },
      { poly: ellipsePoly(428, 138, 16, 23, 14, -4, 0.08), colorNum: 6, painted: true, angle: 82 },
      { poly: ellipsePoly(708, 142, 18, 26, 14, 5, 0.08), colorNum: 7, painted: true, angle: 82 },
      { poly: ellipsePoly(912, 224, 17, 25, 14, -3, 0.08), colorNum: 6, painted: false, angle: 82 },
      { poly: ellipsePoly(245, 515, 18, 26, 14, 4, 0.08), colorNum: 6, painted: true, angle: 82 },
      { poly: ellipsePoly(362, 588, 16, 24, 14, -4, 0.08), colorNum: 7, painted: false, angle: 82 },
      { poly: ellipsePoly(895, 558, 18, 26, 14, 3, 0.08), colorNum: 7, painted: true, angle: 82 },
      { poly: ellipsePoly(962, 628, 16, 23, 14, -3, 0.08), colorNum: 6, painted: false, angle: 82 }
    ];
    renderCellLayer(glassOverlay, true);

    // Subtle Malaysian vertical metal window grille bars behind steam & bowl
    resetState();
    brush.set("techPen", "#667A8A", 0.78);
    for (const gx of [305, 468, 745, 905]) brush.line(gx, 58, gx, 645);

    // =========================================================================
    // LAYER 3: BILLOWING STEAM RIBBONS RISING AGAINST RAINY GLASS (Occluded!)
    // =========================================================================
    const steamCells = [
      { poly: [[412, 665], [382, 555], [418, 442], [462, 452], [434, 552], [464, 658]], colorNum: 3, painted: false, angle: 78 },
      { poly: [[495, 595], [468, 478], [512, 345], [556, 355], [522, 476], [542, 592]], colorNum: 3, painted: true, angle: 78 },
      { poly: [[685, 612], [670, 492], [722, 365], [764, 378], [720, 498], [732, 608]], colorNum: 3, painted: false, angle: 78 },
      { poly: [[568, 412], [545, 305], [592, 195], [634, 208], [596, 308], [612, 408]], colorNum: 3, painted: false, angle: 78 }
    ];
    renderCellLayer(steamCells, true);

    // =========================================================================
    // LAYER 4: HERO STEAMING VINTAGE PORCELAIN BOWL OF MAGGI KARI (Fully occluded!)
    // =========================================================================
    const bx = 595, by = 780;

    // 4A. Bowl cast shadow + porcelain spoon on wooden sill
    renderCellLayer([
      { poly: ellipsePoly(bx + 15, by + 232, 248, 42, 22, 0, 0.05), colorNum: 6, painted: true, angle: 0 },
      { poly: [[202, 962], [338, 942], [344, 972], [208, 992]], colorNum: 3, painted: false, angle: -8 },
      { poly: ellipsePoly(178, 982, 54, 26, 16, -8, 0.05), colorNum: 8, painted: true, angle: -8 }
    ], true);

    // 4B. Porcelain Bowl Outer Silhouette Mask + Subdivided Ceramic Facets
    const bowlBody = [
      // Foot pedestal
      { poly: [[bx - 122, by + 184], [bx + 122, by + 184], [bx + 136, by + 234], [bx - 136, by + 234]], colorNum: 8, painted: true, angle: 0 },
      // Left lit cream porcelain body
      { poly: [[bx - 288, by - 4], [bx - 165, by + 32], [bx - 136, by + 186], [bx - 224, by + 134], [bx - 278, by + 62]], colorNum: 3, painted: true, angle: 18 },
      // Center-left unpainted bare numbered porcelain facet (iconic half-finished charm!)
      { poly: [[bx - 165, by + 32], [bx - 22, by + 50], [bx - 16, by + 194], [bx - 136, by + 186]], colorNum: 3, painted: false, angle: 8 },
      // Center-right vintage teal glazed band
      { poly: [[bx - 22, by + 50], [bx + 125, by + 40], [bx + 108, by + 190], [bx - 16, by + 194]], colorNum: 8, painted: true, angle: -8 },
      // Right shadowed porcelain facet
      { poly: [[bx + 125, by + 40], [bx + 288, by - 4], [bx + 272, by + 72], [bx + 208, by + 148], [bx + 108, by + 190]], colorNum: 7, painted: true, angle: -18 },
      // Crimson rim stripe around outer lip
      { poly: [[bx - 288, by - 14], [bx - 75, by + 28], [bx - 75, by + 46], [bx - 284, by + 6]], colorNum: 10, painted: true, angle: 8 },
      { poly: [[bx - 75, by + 28], [bx + 105, by + 24], [bx + 105, by + 42], [bx - 75, by + 46]], colorNum: 10, painted: true, angle: 0 },
      { poly: [[bx + 105, by + 24], [bx + 288, by - 14], [bx + 284, by + 6], [bx + 105, by + 42]], colorNum: 10, painted: false, angle: -8 },
      // Vintage floral red medallions painted on ceramic bowl belly
      { poly: ellipsePoly(bx - 98, by + 118, 34, 26, 14, -12, 0.10), colorNum: 10, painted: true, angle: -10 },
      { poly: ellipsePoly(bx + 46, by + 122, 36, 26, 14, 8, 0.10), colorNum: 10, painted: true, angle: 10 },
      { poly: ellipsePoly(bx + 184, by + 104, 30, 22, 14, 16, 0.10), colorNum: 4, painted: false, angle: 18 }
    ];
    renderCellLayer(bowlBody, true);

    // 4C. Bowl Interior Rim + Fiery Orange Maggi Kari Broth Surface
    renderCellLayer([
      { poly: ellipsePoly(bx, by - 16, 288, 114, 28, 0, 0.02), colorNum: 3, painted: true, angle: 0 },
      { poly: ellipsePoly(bx, by - 14, 258, 94, 26, 0, 0.03), colorNum: 1, painted: true, angle: -10 },
      { poly: ellipsePoly(bx + 115, by - 8, 92, 42, 16, 12, 0.12), colorNum: 10, painted: true, angle: 14 },
      { poly: ellipsePoly(bx - 115, by + 12, 95, 38, 16, -8, 0.12), colorNum: 1, painted: true, angle: -12 }
    ], true);

    // 4D. Golden Curly Maggi Noodles, Glossy Poached Egg, Crisp Emerald Sawi & Red Chilies!
    const toppings = [
      // Golden curly Maggi noodle mounds nestled in curry broth
      { poly: ellipsePoly(bx - 122, by + 16, 74, 32, 18, -8, 0.18), colorNum: 2, painted: true, angle: -8 },
      { poly: ellipsePoly(bx - 6, by + 22, 88, 36, 18, 4, 0.18), colorNum: 2, painted: true, angle: 4 },
      { poly: ellipsePoly(bx + 112, by + 18, 76, 32, 18, -10, 0.18), colorNum: 2, painted: true, angle: -10 },
      { poly: ellipsePoly(bx + 26, by - 38, 90, 32, 18, 4, 0.18), colorNum: 2, painted: false, angle: 4 },
      // Soft poached egg white & radiant golden yolk!
      { poly: ellipsePoly(bx - 102, by - 28, 78, 44, 18, -12, 0.14), colorNum: 3, painted: true, angle: -8 },
      { poly: ellipsePoly(bx - 94, by - 30, 38, 28, 16, -6, 0.06), colorNum: 2, painted: true, angle: -12 },
      { poly: ellipsePoly(bx - 106, by - 38, 13, 9, 10, -14, 0.04), colorNum: 3, painted: true, angle: 0 },
      // Crisp emerald sawi leaves + stems
      { poly: [[bx + 76, by - 72], [bx + 165, by - 100], [bx + 232, by - 60], [bx + 184, by - 14], [bx + 92, by - 26]], colorNum: 4, painted: true, angle: -24 },
      { poly: [[bx + 126, by - 24], [bx + 216, by - 48], [bx + 246, by - 2], [bx + 174, by + 28], [bx + 116, by + 4]], colorNum: 5, painted: true, angle: -12 },
      { poly: [[bx - 222, by - 42], [bx - 150, by - 78], [bx - 118, by - 42], [bx - 182, by - 10]], colorNum: 4, painted: true, angle: -28 },
      // Red bird's-eye chili slices floating brightly
      { poly: ellipsePoly(bx + 54, by + 30, 18, 11, 12, -16, 0.08), colorNum: 10, painted: true, angle: -16 },
      { poly: ellipsePoly(bx - 18, by + 48, 18, 11, 12, 20, 0.08), colorNum: 10, painted: true, angle: 20 },
      { poly: ellipsePoly(bx + 134, by + 40, 17, 10, 12, -8, 0.08), colorNum: 10, painted: false, angle: -8 },
      { poly: ellipsePoly(bx - 166, by + 24, 18, 11, 12, 14, 0.08), colorNum: 10, painted: true, angle: 14 }
    ];
    renderCellLayer(toppings, true);

    // 4E. LIFTED CURLY MAGGI NOODLE RIBBONS & WOODEN CHOPSTICKS (Hero foreground!)
    // Build wavy crimped instant-noodle silhouettes so they scream "MAGGI NOODLES"!
    function wavyRibbon(xTop, xBot, yTop, yBot, w) {
      const left = [], right = [];
      const steps = 10;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const cx = lerp(xTop, xBot, t) + sin(i * 95) * 8;
        const cy = lerp(yTop, yBot, t);
        left.push([cx - w, cy]);
        right.unshift([cx + w, cy]);
      }
      return left.concat(right);
    }
    const liftedLayer = [
      { poly: wavyRibbon(bx - 10, bx - 38, by - 245, by - 22, 16), colorNum: 2, painted: true, angle: 82 },
      { poly: wavyRibbon(bx + 26, bx + 4, by - 255, by - 18, 18), colorNum: 2, painted: true, angle: 82 },
      { poly: wavyRibbon(bx + 60, bx + 42, by - 242, by - 24, 15), colorNum: 1, painted: true, angle: 82 },
      // Wooden chopsticks gripping the lifted noodles cleanly from upper-right
      { poly: [[bx - 38, by - 225], [bx + 368, by - 462], [bx + 382, by - 440], [bx - 26, by - 208]], colorNum: 9, painted: true, angle: -31 },
      { poly: [[bx - 24, by - 266], [bx + 342, by - 518], [bx + 356, by - 496], [bx - 12, by - 246]], colorNum: 9, painted: true, angle: -35 }
    ];
    renderCellLayer(liftedLayer, true);

    // Subtle crisp crimped-noodle wave hairlines inside lifted noodles
    resetState();
    brush.set("techPen", "#9E6A1A", 0.72);
    for (const dx of [-24, 14, 50]) {
      const pts = [];
      for (let i = 0; i <= 10; i++) pts.push([bx + dx + sin(i * 105) * 6, lerp(by - 236, by - 28, i / 10)]);
      brush.spline(pts, 0.55);
    }

    // Crisp outer paint-by-numbers sheet frame border
    resetState();
    brush.set("techPen", PEN_HEX, 1.18);
    brush.rect(56, 56, 1088, 1026, "corner");

    // 5. BOTTOM 10-POT KIT PALETTE LEGEND STRIP (Fixed: #8 is genuine vintage teal!)
    resetState();
    const legY = 1110, swW = 86, startX = 112;
    for (let n = 1; n <= 10; n++) {
      const sx = startX + (n - 1) * 99;
      const swatch = KIT_PALETTE[n];
      // Show 8 actively painted color pots + 2 crisp bare kit swatches (#3 cream & #7 pale mist)
      if (n !== 3 && n !== 7) {
        brush.wash(swatch.base, 236);
        brush.rect(sx, legY, swW, 38, "corner");
        brush.noWash();
      }
      brush.set("techPen", PEN_HEX, 0.94);
      brush.rect(sx, legY, swW, 38, "corner");
      const darkPot = (n === 1 || n === 4 || n === 5 || n === 6 || n === 8 || n === 9 || n === 10);
      brush.set("numPen", darkPot ? "#FAF6EE" : NUM_HEX, 0.98);
      renderKitNumber(n, sx + swW * 0.5, legY + 19, 15);
    }

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
