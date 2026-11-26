// Scene 057: Tied Bags of Air Tebu & Air Balang (Air Balang Warna-Warni Pasar Malam)
// Style: Backlit Prairie Leaded Stained Glass (ref 059)
(function () {
  const LEAD = "#231D16";
  const NIGHT = "#182032";
  const NIGHT_MID = "#232F48";
  const NIGHT_LT = "#32415E";

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);
  }

  function plate(x, y, w, h, col, alpha = 255) {
    if (w <= 0 || h <= 0) return;
    brush.noStroke();
    brush.noFill();
    brush.noHatch();
    brush.wash(col, alpha);
    brush.rect(x, y, w, h);
    brush.noWash();
  }

  function glowPlate(x, y, w, h, col, alpha = 238) {
    plate(x, y, w, h, col, alpha);
    brush.noStroke();
    brush.noWash();
    brush.fill(col, 68);
    brush.fillBleed(0.08, "in");
    brush.fillTexture(0.32, 0.2);
    brush.rect(x + 2, y + 2, Math.max(2, w - 4), Math.max(2, h - 4));
    brush.noFill();
  }

  function seam(x1, y1, x2, y2, k = 0.52, col = LEAD) {
    brush.noFill();
    brush.noWash();
    brush.set("rotring", col, k);
    brush.line(x1, y1, x2, y2);
  }

  function form(pts, col, alpha = 255) {
    brush.noStroke();
    brush.noFill();
    brush.wash(col, alpha);
    brush.beginShape(0);
    for (const [x, y] of pts) brush.vertex(x, y);
    brush.endShape(true);
    brush.noWash();
  }

  function course(x, y, bottom, panes, k = 0.5) {
    for (const [end, col] of panes) {
      if (col) plate(x, y, end - x, bottom - y, col);
      seam(x, y, x, bottom, k);
      seam(x, y, end, y, k);
      x = end;
    }
    seam(x, y, x, bottom, k);
  }

  function drawTank(x0, w, yTop, yBot, pal, ladleXFrac, priceCol, fruitDots) {
    const lidH = 26;
    const headY = yTop + lidH;
    const liqY = yTop + 68;
    const baseY = yBot - 18;
    const x1 = x0 + w;

    // 1. Acrylic lid & neon price-card stained glass pane clipped atop lid (zero text!)
    plate(x0 - 4, yTop, w + 8, lidH, pal.lid);
    seam(x0 - 4, yTop, x1 + 4, yTop, 0.68);
    seam(x0 - 4, headY, x1 + 4, headY, 0.68);
    seam(x0 - 4, yTop, x0 - 4, headY, 0.68);
    seam(x1 + 4, yTop, x1 + 4, headY, 0.68);

    const px = x0 + 14;
    const py = yTop - 44;
    plate(px, py, 58, 40, priceCol);
    plate(px + 8, py + 9, 42, 8, LEAD);
    plate(px + 8, py + 23, 30, 8, "#FFF8DC");
    seam(px, py, px + 58, py, 0.45);
    seam(px + 58, py, px + 58, py + 40, 0.45);
    seam(px, py, px, py + 40, 0.45);
    seam(px, py + 40, px + 58, py + 40, 0.45);

    // 2. Clear frosted acrylic headspace at top of tank
    plate(x0, headY, w, liqY - headY, "#DDE6F0", 172);
    plate(x0 + 8, headY, 18, liqY - headY, "#F8FAFC", 215);

    // 3. Glowing backlit liquid body subdivided into faceted jewel panes!
    glowPlate(x0, liqY, w, baseY - liqY, pal.main, 252);

    const colSplits = [x0, x0 + w * 0.16, x0 + w * 0.48, x0 + w * 0.80, x1];
    const rowSplits = [liqY, liqY + 72, liqY + 148, liqY + 236, liqY + 324, baseY];

    // Luminous left refraction edge + deep jewel-toned right edge
    plate(colSplits[0], liqY, colSplits[1] - colSplits[0], baseY - liqY, pal.bright, 225);
    plate(colSplits[3], liqY, colSplits[4] - colSplits[3], baseY - liqY, pal.deep, 205);

    // Glowing sunlit core highlight pane in middle of tank!
    plate(colSplits[1], liqY + 148, colSplits[2] - colSplits[1], 88, pal.bright, 115);

    // Faceted floating geometric ICE CUBES suspended in upper half!
    const cubes = [
      [x0 + 18, liqY + 14, 46, 44],
      [x0 + 74, liqY + 24, 52, 46],
      [x0 + 128, liqY + 12, 34, 40],
      [x0 + 36, liqY + 78, 54, 46],
      [x0 + 102, liqY + 86, 48, 42]
    ];
    for (const [cx, cy, cw, ch] of cubes) {
      if (cx + cw > x1 - 6) continue;
      plate(cx, cy, cw, ch, pal.ice, 232);
      plate(cx + 4, cy + 4, cw * 0.44, ch * 0.44, "#FFFFFF", 195);
      for (let j = 1; j <= 2; j++) {
        seam(cx + (j * cw) / 3, cy, cx + (j * cw) / 3, cy + ch, 0.16, "#FFFDF5");
      }
      seam(cx, cy, cx + cw, cy, 0.42);
      seam(cx + cw, cy, cx + cw, cy + ch, 0.42);
      seam(cx + cw, cy + ch, cx, cy + ch, 0.42);
      seam(cx, cy + ch, cx, cy, 0.42);
    }

    if (fruitDots) {
      for (const [fx, fy, fw, fh, fc] of fruitDots) {
        plate(x0 + fx, liqY + fy, fw, fh, fc, 248);
        seam(x0 + fx, liqY + fy, x0 + fx + fw, liqY + fy, 0.35);
        seam(x0 + fx + fw, liqY + fy, x0 + fx + fw, liqY + fy + fh, 0.35);
        seam(x0 + fx + fw, liqY + fy + fh, x0 + fx, liqY + fy + fh, 0.35);
        seam(x0 + fx, liqY + fy + fh, x0 + fx, liqY + fy, 0.35);
      }
    }

    // 4. Slender vertical stainless ladle shaft plunging straight down through ice!
    const lx = x0 + w * ladleXFrac;
    plate(lx, yTop - 68, 10, baseY - (yTop - 68) - 42, "#CCD4DC", 252);
    plate(lx + 6, yTop - 68, 4, baseY - (yTop - 68) - 42, "#788492", 252);
    plate(lx - 18, baseY - 68, 46, 30, "#A0AEB8", 242);
    seam(lx, yTop - 68, lx, baseY - 38, 0.48);
    seam(lx + 10, yTop - 68, lx + 10, baseY - 38, 0.48);
    seam(lx - 18, baseY - 68, lx + 28, baseY - 68, 0.45);
    seam(lx - 18, baseY - 38, lx + 28, baseY - 38, 0.45);

    // 5. Rectilinear stained-glass lead cames & bottom acrylic foot
    plate(x0, baseY, w, 18, pal.deep, 255);
    for (const ry of rowSplits) seam(x0, ry, x1, ry, 0.44);
    seam(colSplits[1], headY, colSplits[1], yBot, 0.38);
    seam(colSplits[3], headY, colSplits[3], yBot, 0.38);
    seam(x0, headY, x0, yBot, 0.74);
    seam(x1, headY, x1, yBot, 0.74);
    seam(x0, yBot, x1, yBot, 0.74);
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(57590);
    noiseSeed(57590);
    background("#141922");

    // 1. ARCHITECTURAL BRONZE REBATE WINDOW FRAME
    plate(28, 28, 1144, 1144, "#3A3125");
    plate(38, 38, 1124, 1124, "#9A845C");
    plate(46, 46, 1108, 1108, "#2C241A");
    plate(56, 56, 1088, 1088, NIGHT);

    // 2. SYNCOPATED PRAIRIE ART-GLASS BORDER SIDELIGHTS
    const borderYs = [56, 116, 148, 268, 530, 808, 842, 1072, 1106, 1144];
    for (const [bx, b1, b2] of [[56, 76, 102], [1098, 1124, 1144]]) {
      for (let i = 0; i < borderYs.length - 1; i++) {
        let pair = [NIGHT_MID, NIGHT];
        if (i === 1) pair = ["#F5C836", "#E84A78"];
        else if (i === 2) pair = ["#7BC950", NIGHT_LT];
        else if (i === 4) pair = ["#C9722A", "#2C3A52"];
        else if (i === 6) pair = ["#E84A78", "#F5C836"];
        else if (i === 7) pair = [NIGHT_LT, "#7BC950"];
        if (bx > 600) pair.reverse();
        course(bx, borderYs[i], borderYs[i + 1], [[b1, pair[0]], [b2, pair[1]]], 0.45);
      }
    }

    // 3. UPPER NIGHT-MARKET CANOPY TRANSOM & RADIANT HANGING BULB PANES
    course(102, 56, 116, [
      [210, NIGHT_MID], [295, "#28588E"], [420, NIGHT], [545, "#B83034"],
      [655, "#B83034"], [780, NIGHT], [905, "#28588E"], [990, NIGHT_MID], [1098, NIGHT]
    ], 0.48);
    course(102, 116, 148, [
      [182, "#2B466E"], [210, "#F5C836"], [375, NIGHT_LT], [405, "#F5C836"],
      [585, NIGHT_MID], [615, "#FFF0A8"], [795, NIGHT_MID], [825, "#F5C836"],
      [990, NIGHT_LT], [1018, "#F5C836"], [1098, "#2B466E"]
    ], 0.48);

    // Night-market dark glass field behind lids & ladles with warm backlit amber bulb halos!
    course(102, 148, 288, [
      [295, NIGHT], [490, NIGHT_MID], [710, NIGHT], [905, NIGHT_MID], [1098, NIGHT]
    ], 0.42);

    const bulbs = [196, 390, 600, 810, 1004];
    for (const bx of bulbs) {
      // Soft glowing stained-glass amber halo squares radiating down from each hanging bulb!
      plate(bx - 46, 162, 92, 86, "#C98424", 46);
      seam(bx - 46, 162, bx + 46, 162, 0.25, LEAD);
      seam(bx - 46, 248, bx + 46, 248, 0.25, LEAD);
      seam(bx, 116, bx, 174, 0.58);
      plate(bx - 22, 174, 44, 44, "#E09624", 215);
      plate(bx - 12, 184, 24, 24, "#FAD654", 252);
      plate(bx - 6, 190, 12, 12, "#FFFDF5", 255);
      seam(bx - 22, 174, bx + 22, 174, 0.45);
      seam(bx + 22, 174, bx + 22, 218, 0.45);
      seam(bx + 22, 218, bx - 22, 218, 0.45);
      seam(bx - 22, 218, bx - 22, 174, 0.45);
    }

    // 4. FIVE GLOWING BACKLIT ACRYLIC AIR BALANG DRINK TANKS!
    const tanks = [
      {
        x0: 112, w: 184, ladle: 0.72, price: "#F5C836",
        pal: { lid: "#C8345E", main: "#E84A78", bright: "#FA88AA", deep: "#B22450", ice: "#FFD6E2" },
        dots: null
      },
      {
        x0: 310, w: 184, ladle: 0.34, price: "#E84A78",
        pal: { lid: "#468C30", main: "#7BC950", bright: "#B8EE8C", deep: "#4E9432", ice: "#E4FCD2" },
        dots: null
      },
      {
        x0: 508, w: 184, ladle: 0.66, price: "#7BC950",
        pal: { lid: "#C8941A", main: "#F5C836", bright: "#FCE682", deep: "#C9921A", ice: "#FFF8D0" },
        dots: [[24, 260, 22, 18, "#E0A41C"], [72, 290, 20, 18, "#D49214"], [126, 250, 22, 18, "#E0A41C"], [46, 345, 24, 18, "#D49214"], [104, 355, 22, 18, "#E0A41C"]]
      },
      {
        x0: 706, w: 184, ladle: 0.36, price: "#F5C836",
        pal: { lid: "#8A4216", main: "#C9722A", bright: "#EB9E52", deep: "#8E4416", ice: "#F7D2A2" },
        dots: [[26, 235, 28, 24, "#5C260C"], [94, 278, 30, 24, "#4A1E08"], [48, 336, 28, 24, "#5C260C"], [124, 318, 26, 22, "#4A1E08"]]
      },
      {
        x0: 904, w: 184, ladle: 0.68, price: "#7BC950",
        pal: { lid: "#52247A", main: "#8240B2", bright: "#B87EE2", deep: "#4E2074", ice: "#E2C8F8" },
        dots: null
      }
    ];

    for (const tk of tanks) drawTank(tk.x0, tk.w, 288, 808, tk.pal, tk.ladle, tk.price, tk.dots);
    for (const gx of [296, 494, 692, 890]) {
      plate(gx, 288, 14, 520, NIGHT);
      seam(gx, 288, gx, 808, 0.5);
      seam(gx + 14, 288, gx + 14, 808, 0.5);
    }

    // 5. ILLUMINATED STALL TABLE COUNTER WITH COLORED STAINED-GLASS TANK REFLECTIONS!
    course(102, 808, 844, [
      [296, "#A6365A"], [494, "#548E3C"], [692, "#B89428"], [890, "#945424"], [1098, "#643888"]
    ], 0.52);
    course(102, 844, 960, [
      [196, "#252D3F"], [296, "#5C2D42"], [396, "#324A34"], [494, "#242D3E"],
      [706, "#2A3242"], [806, "#4A3628"], [890, "#242D3E"], [994, "#442C58"], [1098, "#222A3A"]
    ], 0.48);
    course(102, 960, 1072, [
      [260, "#1D2434"], [430, "#273042"], [770, "#273042"], [940, "#1D2434"], [1098, "#1A202E"]
    ], 0.48);
    course(102, 1072, 1106, [
      [210, "#D49B38"], [340, "#32415E"], [460, "#E84A78"], [740, "#7BC950"],
      [860, "#F5C836"], [990, "#32415E"], [1098, "#C9722A"]
    ], 0.48);
    course(102, 1106, 1144, [
      [340, NIGHT], [600, NIGHT_MID], [860, NIGHT], [1098, NIGHT_MID]
    ], 0.48);

    // 6. HERO FOREGROUND TIED PLASTIC BAG OF AIR SIRAP SELASIH (IKAT TEPI!)
    const bx = 600;
    const bagTop = 786;
    const bagBot = 1094;
    const bagW = 212;

    // Bold diagonal red-and-white striped drinking straw cutting across the stained glass!
    const strawA = [bx + 12, bagTop + 14];
    const strawB = [bx + 174, bagTop - 160];
    const dx = strawB[0] - strawA[0];
    const dy = strawB[1] - strawA[1];
    const slen = Math.hypot(dx, dy);
    const nx = (-dy / slen) * 9;
    const ny = (dx / slen) * 9;
    for (let i = 0; i < 10; i++) {
      const t0 = i / 10, t1 = (i + 1) / 10;
      const p0 = [lerp(strawA[0], strawB[0], t0), lerp(strawA[1], strawB[1], t0)];
      const p1 = [lerp(strawA[0], strawB[0], t1), lerp(strawA[1], strawB[1], t1)];
      form([[p0[0] - nx, p0[1] - ny], [p1[0] - nx, p1[1] - ny], [p1[0] + nx, p1[1] + ny], [p0[0] + nx, p0[1] + ny]], i % 2 === 0 ? "#E83446" : "#FFFDF8");
    }
    seam(strawA[0] - nx, strawA[1] - ny, strawB[0] - nx, strawB[1] - ny, 0.58);
    seam(strawA[0] + nx, strawA[1] + ny, strawB[0] + nx, strawB[1] + ny, 0.58);

    // Iconic Malaysian IKAT TEPI knotted pink raffia string handle looping boldly to the left!
    const loopPts = [
      [bx - 22, bagTop + 12], [bx - 88, bagTop - 18], [bx - 108, bagTop - 52],
      [bx - 76, bagTop - 80], [bx - 42, bagTop - 56], [bx - 18, bagTop + 6]
    ];
    // Outer pink leaded raffia ribbon
    for (let i = 0; i < loopPts.length - 1; i++) {
      const a = loopPts[i], b = loopPts[i + 1];
      const ldx = b[0] - a[0], ldy = b[1] - a[1], ld = Math.hypot(ldx, ldy) || 1;
      const lnx = (-ldy / ld) * 5.5, lny = (ldx / ld) * 5.5;
      form([[a[0] - lnx, a[1] - lny], [b[0] - lnx, b[1] - lny], [b[0] + lnx, b[1] + lny], [a[0] + lnx, a[1] + lny]], "#F24C7C");
      seam(a[0] - lnx, a[1] - lny, b[0] - lnx, b[1] - lny, 0.42);
      seam(a[0] + lnx, a[1] + lny, b[0] + lnx, b[1] + lny, 0.42);
    }

    // Flared ruffled translucent plastic bag top collar
    form([[bx - 48, bagTop - 46], [bx + 48, bagTop - 46], [bx + 22, bagTop + 10], [bx - 22, bagTop + 10]], "#ECF2F6", 225);
    seam(bx - 16, bagTop - 46, bx - 6, bagTop + 10, 0.35, "#7A8C9A");
    seam(bx + 16, bagTop - 46, bx + 6, bagTop + 10, 0.35, "#7A8C9A");
    seam(bx - 48, bagTop - 46, bx + 48, bagTop - 46, 0.55);
    seam(bx - 48, bagTop - 46, bx - 22, bagTop + 10, 0.55);
    seam(bx + 48, bagTop - 46, bx + 22, bagTop + 10, 0.55);

    // Pink plastic cinch knot band
    plate(bx - 28, bagTop + 6, 56, 18, "#F24C7C");
    seam(bx - 28, bagTop + 6, bx + 28, bagTop + 6, 0.55);
    seam(bx - 28, bagTop + 24, bx + 28, bagTop + 24, 0.55);

    // Faceted translucent plastic bag body expanding smoothly down into ruby Air Sirap Selasih!
    const bagOutline = [
      [bx - 24, bagTop + 24], [bx + 24, bagTop + 24],
      [bx + bagW * 0.5, bagTop + 90], [bx + bagW * 0.5, bagBot],
      [bx - bagW * 0.5, bagBot], [bx - bagW * 0.5, bagTop + 90]
    ];
    form(bagOutline, "#E6EEF2", 225);

    const bagLiqY = bagTop + 90;
    glowPlate(bx - bagW * 0.5, bagLiqY, bagW, bagBot - bagLiqY, "#DF2450", 255);
    plate(bx - bagW * 0.5, bagLiqY, 36, bagBot - bagLiqY, "#FF7298", 230);
    plate(bx + bagW * 0.5 - 34, bagLiqY, 34, bagBot - bagLiqY, "#941432", 225);

    // Faceted glowing ice cubes inside the tied bag
    for (const [ix, iy, iw, ih] of [[bx - 76, bagLiqY + 14, 48, 42], [bx - 16, bagLiqY + 22, 54, 44], [bx + 44, bagLiqY + 12, 44, 38], [bx - 44, bagLiqY + 76, 50, 40]]) {
      plate(ix, iy, iw, ih, "#FFD8E4", 235);
      plate(ix + 5, iy + 5, iw * 0.45, ih * 0.42, "#FFFFFF", 220);
      seam(ix, iy, ix + iw, iy, 0.45); seam(ix + iw, iy, ix + iw, iy + ih, 0.45);
      seam(ix + iw, iy + ih, ix, iy + ih, 0.45); seam(ix, iy + ih, ix, iy, 0.45);
    }

    // Floating selasih basil seeds (tiny dark lead squares with translucent white mucilage halo!)
    for (const [sx, sy] of [[-66, 148], [-18, 134], [40, 152], [-46, 184], [12, 174], [64, 188], [-76, 180], [28, 122]]) {
      plate(bx + sx - 3, bagLiqY + sy - 3, 15, 15, "#FFB8CA", 175);
      plate(bx + sx, bagLiqY + sy, 9, 9, "#1A181E");
      plate(bx + sx + 2, bagLiqY + sy + 2, 3, 3, "#E6E8F0");
    }

    for (let i = 0; i < bagOutline.length; i++) {
      const a = bagOutline[i], b = bagOutline[(i + 1) % bagOutline.length];
      seam(a[0], a[1], b[0], b[1], 0.8);
    }
    seam(bx - bagW * 0.5, bagLiqY, bx + bagW * 0.5, bagLiqY, 0.58);
    seam(bx - bagW * 0.5, bagLiqY + 122, bx + bagW * 0.5, bagLiqY + 122, 0.45);
    seam(bx - 36, bagLiqY, bx - 36, bagBot, 0.42);
    seam(bx + 36, bagLiqY, bx + 36, bagBot, 0.42);

    // Master architectural dark bronze frame cames
    seam(56, 56, 1144, 56, 0.95);
    seam(56, 1144, 1144, 1144, 0.95);
    seam(56, 56, 56, 1144, 0.95);
    seam(1144, 56, 1144, 1144, 0.95);

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
