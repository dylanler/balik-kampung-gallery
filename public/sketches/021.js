(function () {
  // Scene 021: The Green Milo Truck at Sports Day (Lori Milo Hari Sukan Sekolah)
  // Style: Mid-Century Sunny Graphic Poster (inspired by BrushArena ref 055.js)

  const C = {
    sky: "#C4E3D7",
    skyTop: "#9FD1C0",
    cloud: "#FAF6EA",
    sun: "#F5CE4B",
    sunGlow: "#FCE694",
    miloGreen: "#1E6B38",
    miloLight: "#2D8E4E",
    miloDark: "#124724",
    miloDeep: "#0A2C16",
    cream: "#F5ECD7",
    cocoa: "#5A331C",
    cocoaHi: "#945E38",
    gold: "#E8B72A",
    blue: "#347BC4",
    red: "#DB3E39",
    grassLight: "#5EA35D",
    grassMid: "#478A4B",
    grassShadow: "#235230",
    schoolWall: "#F2E9D4",
    roof: "#C8563C",
    chrome: "#E1E8EC",
    chromeDark: "#8B98A0",
    ink: "#1A1A1A",
    skin1: "#D49B70",
    skin2: "#B87B50",
    skin3: "#E4B58F",
    hair: "#1E1A1A"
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

  function poly(pts, col, alpha = 255, strokeCol = null, strokeW = 1.15) {
    resetBrush();
    if (col) brush.wash(col, alpha);
    if (strokeCol) brush.set("pen", strokeCol, strokeW);
    brush.beginShape(0);
    for (const [x, y] of pts) brush.vertex(x, y);
    brush.endShape(CLOSE);
    resetBrush();
  }

  function box(x, y, w, h, col, strokeCol = null, strokeW = 1.0) {
    resetBrush();
    if (col) brush.wash(col, 255);
    if (strokeCol) brush.set("pen", strokeCol, strokeW);
    brush.rect(x, y, w, h);
    resetBrush();
  }

  function drawSkyAndSchool() {
    // Mid-century sunlit aqua sky
    box(0, 0, 1200, 505, C.sky);
    resetBrush();
    brush.wash(C.skyTop, 115);
    brush.rect(0, 0, 1200, 165);
    resetBrush();

    // Cheerful graphic sunburst in upper-left
    resetBrush();
    brush.wash(C.sunGlow, 120);
    brush.circle(142, 148, 122);
    brush.wash(C.sun, 255);
    brush.circle(142, 148, 76);
    resetBrush();
    // Subtle sun rays radiating mid-century style
    brush.set("pen", C.sunGlow, 1.3);
    for (let a = 0; a < 360; a += 30) {
      brush.line(142 + cos(a) * 86, 148 + sin(a) * 86, 142 + cos(a) * 114, 148 + sin(a) * 114);
    }
    resetBrush();

    // Crisp mid-century geometric clouds
    const drawCloud = (cx, cy, s) => {
      resetBrush();
      brush.wash(C.cloud, 255);
      brush.rect(cx - 80 * s, cy, 160 * s, 30 * s);
      brush.circle(cx - 44 * s, cy - 2 * s, 32 * s);
      brush.circle(cx + 4 * s, cy - 18 * s, 46 * s);
      brush.circle(cx + 48 * s, cy + 2 * s, 28 * s);
      brush.set("pen", "#95C0B2", 0.7);
      brush.line(cx - 82 * s, cy + 30 * s, cx + 82 * s, cy + 30 * s);
      resetBrush();
    };
    drawCloud(560, 118, 1.05);
    drawCloud(960, 124, 1.25);

    // Stylized tropical rain-tree canopies framing far school edge
    for (const [tx, ty, tr] of [[68, 365, 76], [164, 344, 86], [1085, 360, 82], [1172, 395, 68]]) {
      resetBrush();
      brush.wash("#2F7048", 255);
      brush.circle(tx, ty, tr);
      brush.wash("#48935E", 255);
      brush.circle(tx - tr * 0.22, ty - tr * 0.18, tr * 0.68);
      resetBrush();
    }

    // Two-story Malaysian Sekolah Kebangsaan classroom block (left background)
    box(38, 344, 420, 148, C.schoolWall, C.ink, 0.9);
    poly([[20, 348], [54, 294], [442, 294], [476, 348]], C.roof, 255, C.ink, 1.0);
    box(38, 348, 420, 12, "#D2C6B0");
    for (let fl = 0; fl < 2; fl++) {
      const fy = 368 + fl * 60;
      for (let i = 0; i < 6; i++) {
        box(60 + i * 64, fy, 44, 36, "#4A6660");
        box(64 + i * 64, fy + 20, 36, 16, "#2A3E3A");
      }
      box(38, fy + 38, 420, 9, "#FAF6EB", C.ink, 0.55);
    }

    // Colorful Rumah Sukan sports-day canopy tents lining the padang!
    const drawTent = (x, y, w, h, col) => {
      poly([[x, y], [x + w * 0.5, y - h * 0.54], [x + w, y]], "#FAF7EE", 255, C.ink, 0.9);
      poly([[x + w * 0.5, y - h * 0.54], [x + w, y], [x + w * 0.72, y]], "#E1DBCA", 255);
      box(x, y, w, 13, col, C.ink, 0.65);
      box(x + 8, y + 13, w - 16, h * 0.58, "#284636");
      resetBrush();
      brush.set("pen", C.ink, 0.95);
      brush.line(x + 6, y + 13, x + 6, y + h * 0.8);
      brush.line(x + w - 6, y + 13, x + w - 6, y + h * 0.8);
      resetBrush();
    };
    drawTent(24, 434, 140, 68, C.red);
    drawTent(176, 434, 140, 68, C.blue);
    drawTent(328, 434, 140, 68, C.gold);
  }

  function drawHighPennants() {
    // Fluttering Rumah Sukan pennant strings soaring HIGH across the sky — completely clear of the MILO sign!
    const cols = [C.red, C.blue, C.gold, C.miloLight];
    const drawGarland = (x1, y1, x2, y2, sag, count, size) => {
      const pts = [];
      for (let i = 0; i <= 16; i++) {
        const t = i / 16;
        pts.push([lerp(x1, x2, t), lerp(y1, y2, t) + sin(t * 180) * sag]);
      }
      resetBrush();
      brush.set("pen", C.ink, 1.0);
      brush.spline(pts, 0.4);
      resetBrush();

      for (let i = 0; i < count; i++) {
        const t0 = (i + 0.25) / (count + 0.35);
        const t1 = (i + 0.92) / (count + 0.35);
        const tm = (t0 + t1) * 0.5;
        const ax = lerp(x1, x2, t0), ay = lerp(y1, y2, t0) + sin(t0 * 180) * sag;
        const bx = lerp(x1, x2, t1), by = lerp(y1, y2, t1) + sin(t1 * 180) * sag;
        const tx = lerp(x1, x2, tm) + 3, ty = lerp(y1, y2, tm) + sin(tm * 180) * sag + size;
        poly([[ax, ay], [bx, by], [tx, ty]], cols[i % 4], 255, C.ink, 0.8);
      }
    };
    drawGarland(0, 44, 1200, 62, 68, 17, 46);
    drawGarland(0, 174, 495, 118, 34, 8, 36);
  }

  function drawPadangField() {
    box(0, 490, 1200, 710, C.grassLight);
    for (let i = 0; i < 6; i++) {
      if (i % 2 === 1) box(0, 504 + i * 116, 1200, 58, C.grassMid);
    }

    // Crisp white chalk athletics track lines converging subtly across field
    poly([[0, 578], [1200, 532], [1200, 545], [0, 594]], "#F6F3E8", 230);
    poly([[0, 662], [1200, 600], [1200, 613], [0, 678]], "#F6F3E8", 225);
    poly([[0, 1068], [1200, 964], [1200, 985], [0, 1094]], "#F6F3E8", 238);

    // Mid-century graphic spray grass stippling
    resetBrush();
    brush.set("spray", "#2E6A38", 1.15);
    for (let i = 0; i < 45; i++) {
      const gx = random(24, 1176), gy = random(512, 1176);
      brush.line(gx, gy, gx + random(20, 66), gy + random(-3, 3));
    }
    brush.set("spray", "#8AC27B", 0.85);
    for (let i = 0; i < 30; i++) {
      const gx = random(24, 1176), gy = random(516, 1168);
      brush.line(gx, gy, gx + random(16, 48), gy + random(-2, 2));
    }
    resetBrush();
  }

  function drawCrispMiloWordmark(x0, y0, h, col) {
    // Razor-sharp solid geometric polygon block letters for "MILO" (zero p5 text()!)
    const sw = h * 0.25; // stroke thickness
    const drawLetterRect = (x, y, w, hh) => poly([[x, y], [x + w, y], [x + w, y + hh], [x, y + hh]], col);

    // M
    const mx = x0;
    drawLetterRect(mx, y0, sw, h);
    drawLetterRect(mx + h * 0.86, y0, sw, h);
    poly([[mx, y0], [mx + sw * 1.1, y0], [mx + h * 0.56, y0 + h * 0.68], [mx + h * 0.43, y0 + h * 0.68]], col);
    poly([[mx + h * 0.86 + sw, y0], [mx + h * 0.86 - sw * 0.1, y0], [mx + h * 0.43, y0 + h * 0.68], [mx + h * 0.56, y0 + h * 0.68]], col);

    // I
    const ix = mx + h * 1.32;
    drawLetterRect(ix, y0, sw * 1.05, h);

    // L
    const lx = ix + h * 0.52;
    drawLetterRect(lx, y0, sw, h);
    drawLetterRect(lx, y0 + h - sw, h * 0.74, sw);

    // O
    const ox = lx + h * 0.94;
    const ow = h * 0.86;
    drawLetterRect(ox, y0, ow, sw);
    drawLetterRect(ox, y0 + h - sw, ow, sw);
    drawLetterRect(ox, y0, sw, h);
    drawLetterRect(ox + ow - sw, y0, sw, h);
  }

  function drawMiloCup(cx, cy, s, withPour = false) {
    const topW = 28 * s, botW = 20 * s, h = 36 * s;
    poly([
      [cx - topW / 2, cy - h / 2], [cx + topW / 2, cy - h / 2],
      [cx + botW / 2, cy + h / 2], [cx - botW / 2, cy + h / 2]
    ], "#FAF8F2", 255, C.ink, 0.85 * Math.min(1.4, s));

    // Forest-green iconic Milo wrap band + golden energy slash
    poly([
      [cx - lerp(topW, botW, 0.24) / 2, cy - h * 0.26],
      [cx + lerp(topW, botW, 0.24) / 2, cy - h * 0.26],
      [cx + lerp(topW, botW, 0.78) / 2, cy + h * 0.28],
      [cx - lerp(topW, botW, 0.78) / 2, cy + h * 0.28]
    ], C.miloGreen, 255);
    poly([
      [cx - botW * 0.34, cy + h * 0.14], [cx + topW * 0.32, cy - h * 0.14],
      [cx + topW * 0.36, cy - h * 0.02], [cx - botW * 0.3, cy + h * 0.25]
    ], C.gold, 255);

    // Frothy icy chocolate rim
    resetBrush();
    brush.wash(C.cocoa, 255);
    brush.set("pen", C.ink, 0.7 * Math.min(1.3, s));
    const rim = [];
    for (let a = 0; a < 360; a += 20) rim.push([cx + cos(a) * topW * 0.5, cy - h / 2 + sin(a) * 4.5 * s]);
    brush.beginShape(0.2);
    for (const [x, y] of rim) brush.vertex(x, y);
    brush.endShape(CLOSE);
    brush.set("pen", C.cocoaHi, 0.75 * s);
    brush.line(cx - topW * 0.26, cy - h / 2, cx + topW * 0.18, cy - h / 2);
    brush.set("pen", "#FFFFFF", 0.85 * Math.min(1.3, s));
    brush.line(cx - topW * 0.45, cy - h / 2 + 2 * s, cx + topW * 0.45, cy - h / 2 + 2 * s);
    resetBrush();

    if (withPour) {
      resetBrush();
      brush.wash(C.cocoaHi, 255);
      brush.circle(cx - 4 * s, cy - h / 2 - 4 * s, 3.0 * s);
      brush.circle(cx + 5 * s, cy - h / 2 - 4.5 * s, 2.5 * s);
      brush.wash("#EEDAC0", 235);
      brush.circle(cx, cy - h / 2 - 1 * s, 3.8 * s);
      resetBrush();
    }
  }

  function drawMiloTruck() {
    // Hard-edged mid-century diagonal cast sun shadow on padang grass
    poly([[426, 822], [1180, 816], [1202, 922], [352, 932]], C.grassShadow, 238);

    // Front Cab (right side, sleek mid-century angles)
    poly([
      [956, 404], [1086, 404], [1148, 534], [1172, 578], [1172, 808], [956, 808]
    ], C.miloGreen, 255, C.ink, 1.5);
    poly([[956, 404], [1086, 404], [1098, 428], [956, 428]], C.miloLight, 255);
    poly([[956, 738], [1172, 738], [1172, 808], [956, 808]], C.miloDark, 255);
    box(956, 610, 216, 22, C.cream, C.ink, 0.85);
    box(956, 632, 216, 12, C.gold, C.ink, 0.65);
    poly([[980, 434], [1078, 434], [1124, 534], [980, 534]], "#9AD0DA", 255, C.ink, 1.25);
    poly([[996, 438], [1030, 438], [1002, 530], [984, 530]], "#EDF9FB", 230);
    poly([[1044, 438], [1060, 438], [1032, 530], [1018, 530]], "#EDF9FB", 190);
    resetBrush();
    brush.set("pen", C.ink, 1.15);
    brush.line(1060, 540, 1060, 794);
    brush.line(986, 568, 1018, 568);
    resetBrush();
    box(1146, 672, 26, 42, C.sun, C.ink, 1.1);
    box(1134, 764, 50, 34, C.chrome, C.ink, 1.25);
    box(1134, 782, 50, 16, C.chromeDark);

    // Main Cargo Box (x: 465..960, y: 318..815)
    box(465, 318, 495, 497, C.miloGreen, C.ink, 1.55);
    box(465, 318, 495, 36, C.miloLight);
    box(465, 755, 495, 60, C.miloDark, C.ink, 1.0);
    box(465, 678, 495, 25, C.cream, C.ink, 0.85);
    box(465, 703, 495, 16, C.gold, C.ink, 0.65);

    // Iconic Sports Athlete Medallion Badge on flank
    resetBrush();
    brush.wash(C.cream, 255); brush.circle(536, 742, 34);
    brush.wash(C.miloGreen, 255); brush.circle(536, 742, 27);
    brush.wash(C.gold, 255); brush.circle(540, 730, 7.5);
    brush.set("pen", C.cream, 1.6);
    brush.line(520, 754, 540, 738);
    brush.line(540, 738, 556, 750);
    brush.line(524, 738, 552, 734);
    resetBrush();

    // Tires & wheel wells
    const drawWheel = (wx, wy, r) => {
      resetBrush();
      brush.wash("#0C140F", 255); brush.circle(wx, wy, r + 12);
      brush.wash("#191D20", 255); brush.circle(wx, wy, r);
      brush.wash("#31383D", 255); brush.circle(wx, wy, r * 0.72);
      brush.wash(C.cream, 255); brush.circle(wx, wy, r * 0.44);
      brush.wash(C.miloGreen, 255); brush.circle(wx, wy, r * 0.2);
      brush.set("pen", C.ink, 1.45);
      brush.circle(wx, wy, r);
      brush.circle(wx, wy, r * 0.44);
      resetBrush();
    };
    drawWheel(602, 822, 62);
    drawWheel(1056, 822, 62);

    // === OPEN SERVING HATCH RECESS ===
    box(496, 396, 434, 248, C.miloDeep, C.ink, 1.35);
    box(510, 412, 406, 178, "#295C3F");
    poly([[510, 412], [916, 412], [916, 474], [510, 502]], "#143823", 255);

    // Warm friendly Milo Van Uncle with rounded mid-century charm (not stiff trapezoid!)
    poly([
      [682, 594], [690, 526], [712, 504], [774, 504], [796, 526], [804, 594]
    ], "#288246", 255, C.ink, 1.1);
    // Crisp polo collar & cheerful white shoulder stripes
    poly([[720, 504], [743, 534], [766, 504]], C.gold, 255, C.ink, 0.8);
    // Uncle's arm reaching smoothly to tap lever & holding tray
    poly([[694, 526], [652, 514], [656, 498], [702, 510]], C.skin2, 255, C.ink, 0.9);
    poly([[790, 532], [826, 558], [818, 572], [782, 550]], C.skin2, 255, C.ink, 0.9);
    resetBrush();
    brush.wash(C.skin2, 255);
    brush.circle(743, 474, 28);
    brush.set("pen", C.ink, 1.1);
    brush.circle(743, 474, 28);
    // Warm mustache & big uncle grin!
    brush.circle(733, 470, 2.5);
    brush.circle(753, 470, 2.5);
    brush.spline([[732, 484], [743, 492], [754, 484]], 0.5);
    resetBrush();
    poly([[713, 460], [724, 438], [762, 438], [774, 460]], C.miloGreen, 255, C.ink, 1.05);
    poly([[704, 460], [780, 460], [774, 468], [704, 467]], C.gold, 255, C.ink, 0.85);

    // 3 Gleaming Chrome Beverage Dispenser Tanks & Taps pouring icy chocolate!
    const tapXs = [572, 646, 856];
    for (const tx of tapXs) {
      box(tx - 23, 434, 46, 92, C.chrome, C.ink, 1.15);
      box(tx - 23, 434, 13, 92, "#F6FAFB");
      box(tx + 12, 434, 11, 92, C.chromeDark);
      box(tx - 23, 456, 46, 22, C.miloGreen, C.ink, 0.75);
      box(tx - 6, 526, 12, 24, "#EEF3F5", C.ink, 0.95);
      poly([[tx - 16, 514], [tx + 16, 514], [tx + 10, 524], [tx - 10, 524]], C.ink, 255);
      // Thick rich icy cocoa stream pouring down!
      poly([[tx - 5, 548], [tx + 5, 548], [tx + 4, 608], [tx - 4, 608]], C.cocoa, 255);
      resetBrush();
      brush.set("pen", C.cocoaHi, 1.35);
      brush.line(tx - 1.5, 550, tx - 1.5, 604);
      brush.set("pen", "#EED2AE", 0.7);
      brush.line(tx - 3, 556, tx - 3, 594);
      resetBrush();
    }

    // Stainless serving counter + orderly row of tiny green-and-white Milo cups!
    poly([[468, 634], [954, 634], [938, 668], [452, 668]], C.chrome, 255, C.ink, 1.35);
    poly([[452, 668], [938, 668], [938, 682], [452, 682]], C.chromeDark, 255, C.ink, 1.05);
    resetBrush();
    brush.set("pen", "#FFFFFF", 1.2);
    brush.line(476, 640, 944, 640);
    resetBrush();

    for (const cx of [516, 572, 610, 646, 692, 740, 796, 856, 902]) {
      drawMiloCup(cx, 624, 1.05, cx === 572 || cx === 646 || cx === 856);
    }

    // === UNOBSTRUCTED CANTILEVERED OPEN HATCH AWNING WITH CRISP POLYGON "MILO" ===
    poly([[478, 320], [948, 320], [904, 198], [420, 198]], C.miloDark, 255, C.ink, 1.5);
    poly([[420, 198], [904, 198], [926, 294], [442, 294]], C.miloGreen, 255, C.ink, 1.6);
    poly([[420, 198], [904, 198], [910, 215], [426, 215]], C.miloLight, 255);
    poly([[438, 276], [922, 276], [926, 294], [442, 294]], C.gold, 255, C.ink, 0.95);

    // Crisp razor-sharp solid geometric "MILO" wordmark with drop shadow!
    drawCrispMiloWordmark(556, 224, 48, C.miloDeep);
    drawCrispMiloWordmark(552, 220, 48, "#FAF7EE");

    // Chrome awning support struts
    resetBrush();
    brush.set("pen", C.ink, 2.2);
    brush.line(496, 405, 454, 294);
    brush.line(930, 405, 910, 294);
    brush.set("pen", C.chrome, 1.15);
    brush.line(496, 405, 454, 294);
    brush.line(930, 405, 910, 294);
    resetBrush();
  }

  function drawExpressiveSportsDayKids() {
    // Charming, energetic Mary-Blair / mid-century poster silhouettes of 4 queued Rumah Sukan kids!
    const kids = [
      { x: 108, y: 748, s: 0.9, shirt: C.blue, skin: C.skin3, style: "boy", stride: 1, reach: false, hasCup: false },
      { x: 218, y: 794, s: 0.98, shirt: C.gold, skin: C.skin1, style: "tudung", stride: -1, reach: false, hasCup: false },
      { x: 334, y: 844, s: 1.06, shirt: C.red, skin: C.skin2, style: "ponytail", stride: 1, reach: true, hasCup: false },
      { x: 458, y: 874, s: 1.14, shirt: C.miloLight, skin: C.skin1, style: "boy", stride: -1, reach: true, hasCup: true }
    ];

    for (const k of kids) {
      const { x, y, s, shirt, skin, style, stride, reach, hasCup } = k;

      // Hard-edged diagonal cast shadow
      poly([
        [x - 32 * s, y + 108 * s], [x + 32 * s, y + 108 * s],
        [x + 128 * s, y + 158 * s], [x + 44 * s, y + 158 * s]
      ], C.grassShadow, 228);

      // Lively mid-stride tapered legs & crisp white socks/Bata sneakers!
      const lx1 = x - 18 * s - stride * 8 * s;
      const lx2 = x + 16 * s + stride * 8 * s;
      poly([[x - 16 * s, y + 30 * s], [x - 4 * s, y + 30 * s], [lx1 + 6 * s, y + 96 * s], [lx1 - 8 * s, y + 96 * s]], skin, 255, C.ink, 1.05);
      poly([[x + 6 * s, y + 30 * s], [x + 18 * s, y + 30 * s], [lx2 + 8 * s, y + 96 * s], [lx2 - 6 * s, y + 96 * s]], skin, 255, C.ink, 1.05);
      // White socks
      poly([[lx1 - 8 * s, y + 76 * s], [lx1 + 7 * s, y + 76 * s], [lx1 + 7 * s, y + 96 * s], [lx1 - 8 * s, y + 96 * s]], "#FAF8F2", 255, C.ink, 0.85);
      poly([[lx2 - 7 * s, y + 76 * s], [lx2 + 8 * s, y + 76 * s], [lx2 + 8 * s, y + 96 * s], [lx2 - 7 * s, y + 96 * s]], "#FAF8F2", 255, C.ink, 0.85);
      // Classic Bata sneakers (tapered retro silhouette)
      poly([[lx1 - 10 * s, y + 94 * s], [lx1 + 14 * s, y + 94 * s], [lx1 + 24 * s, y + 108 * s], [lx1 - 10 * s, y + 108 * s]], "#FFFFFF", 255, C.ink, 1.15);
      poly([[lx2 - 10 * s, y + 94 * s], [lx2 + 14 * s, y + 94 * s], [lx2 + 24 * s, y + 108 * s], [lx2 - 10 * s, y + 108 * s]], "#FFFFFF", 255, C.ink, 1.15);

      // Tapered navy sports shorts / pleated skirt
      poly([
        [x - 28 * s, y - 4 * s], [x + 30 * s, y - 4 * s],
        [x + 34 * s, y + 40 * s], [x - 30 * s, y + 40 * s]
      ], "#22344C", 255, C.ink, 1.15);

      // Energetic tapered Rumah Sukan house T-shirt leaning slightly forward!
      poly([
        [x - 26 * s, y - 92 * s], [x + 28 * s, y - 92 * s],
        [x + 36 * s, y - 2 * s], [x - 32 * s, y - 2 * s]
      ], shirt, 255, C.ink, 1.25);
      // Crisp white chevron stripe on house jersey
      poly([[x - 14 * s, y - 92 * s], [x + 14 * s, y - 92 * s], [x + 2 * s, y - 76 * s]], "#FAF8F2", 255, C.ink, 0.75);
      poly([[x - 28 * s, y - 44 * s], [x + 33 * s, y - 44 * s], [x + 34 * s, y - 34 * s], [x - 29 * s, y - 34 * s]], "#FAF8F2", 255);

      // Expressive arms
      if (reach) {
        // Reaching high & joyfully toward the Milo counter!
        poly([
          [x + 20 * s, y - 82 * s], [x + 86 * s, y - 122 * s],
          [x + 93 * s, y - 110 * s], [x + 28 * s, y - 64 * s]
        ], skin, 255, C.ink, 1.05);
        poly([
          [x + 18 * s, y - 86 * s], [x + 48 * s, y - 104 * s],
          [x + 55 * s, y - 90 * s], [x + 24 * s, y - 68 * s]
        ], shirt, 255, C.ink, 1.05);
        // Back arm swinging cheerfully for balance
        poly([
          [x - 26 * s, y - 80 * s], [x - 54 * s, y - 46 * s],
          [x - 42 * s, y - 38 * s], [x - 18 * s, y - 68 * s]
        ], skin, 255, C.ink, 1.05);
      } else {
        poly([
          [x - 26 * s, y - 82 * s], [x - 44 * s, y - 28 * s],
          [x - 32 * s, y - 24 * s], [x - 18 * s, y - 68 * s]
        ], skin, 255, C.ink, 1.05);
        poly([
          [x + 22 * s, y - 82 * s], [x + 56 * s, y - 46 * s],
          [x + 46 * s, y - 36 * s], [x + 16 * s, y - 66 * s]
        ], skin, 255, C.ink, 1.05);
      }

      // Rounded expressive head + Malaysian hairstyles / tudung
      if (style === "tudung") {
        poly([
          [x - 28 * s, y - 124 * s], [x + 2 * s, y - 162 * s], [x + 30 * s, y - 124 * s],
          [x + 38 * s, y - 72 * s], [x + 2 * s, y - 58 * s], [x - 36 * s, y - 72 * s]
        ], "#FAF8F2", 255, C.ink, 1.2);
        resetBrush();
        brush.wash(skin, 255); brush.circle(x + 9 * s, y - 124 * s, 20 * s);
        brush.set("pen", C.ink, 1.1);
        brush.circle(x + 16 * s, y - 126 * s, 2.2 * s);
        brush.spline([[x + 11 * s, y - 114 * s], [x + 19 * s, y - 112 * s], [x + 25 * s, y - 116 * s]], 0.5);
        resetBrush();
      } else {
        resetBrush();
        brush.wash(skin, 255); brush.circle(x + 4 * s, y - 126 * s, 26 * s);
        brush.set("pen", C.ink, 1.15); brush.circle(x + 4 * s, y - 126 * s, 26 * s);
        resetBrush();
        poly([
          [x - 24 * s, y - 128 * s], [x - 18 * s, y - 156 * s],
          [x + 16 * s, y - 156 * s], [x + 30 * s, y - 138 * s],
          [x + 10 * s, y - 138 * s], [x - 8 * s, y - 122 * s]
        ], C.hair, 255, C.ink, 0.95);
        if (style === "ponytail") {
          poly([
            [x - 22 * s, y - 140 * s], [x - 54 * s, y - 134 * s],
            [x - 44 * s, y - 102 * s], [x - 18 * s, y - 120 * s]
          ], C.hair, 255, C.ink, 0.95);
          resetBrush();
          brush.wash(C.gold, 255); brush.circle(x - 24 * s, y - 135 * s, 5.5 * s);
          resetBrush();
        }
        resetBrush();
        brush.set("pen", C.ink, 1.15);
        brush.circle(x + 15 * s, y - 128 * s, 2.4 * s);
        brush.spline([[x + 11 * s, y - 114 * s], [x + 20 * s, y - 111 * s], [x + 26 * s, y - 116 * s]], 0.5);
        resetBrush();
      }

      if (hasCup) {
        drawMiloCup(x + 95 * s, y - 128 * s, 1.05, false);
      }
    }
  }

  function drawHeroCupBadge() {
    const cx = 975, cy = 1035;
    resetBrush();
    brush.wash(C.grassShadow, 215); brush.circle(cx + 12, cy + 12, 126);
    brush.wash(C.cream, 255); brush.circle(cx, cy, 124);
    brush.set("pen", C.ink, 1.9); brush.circle(cx, cy, 124);
    brush.set("pen", C.miloGreen, 1.3); brush.circle(cx, cy, 114);
    resetBrush();

    drawMiloCup(cx - 38, cy + 12, 2.25, false);
    drawMiloCup(cx + 38, cy + 2, 2.45, true);

    resetBrush();
    brush.set("pen", C.gold, 1.6);
    for (const [sx, sy, sr] of [[cx - 72, cy - 58, 12], [cx + 76, cy - 62, 14], [cx + 6, cy - 82, 10]]) {
      brush.line(sx - sr, sy, sx + sr, sy);
      brush.line(sx, sy - sr, sx, sy + sr);
      brush.line(sx - sr * 0.6, sy - sr * 0.6, sx + sr * 0.6, sy + sr * 0.6);
      brush.line(sx - sr * 0.6, sy + sr * 0.6, sx + sr * 0.6, sy - sr * 0.6);
    }
    resetBrush();
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(2107);
    noiseSeed(2107);
    background(C.sky);

    drawSkyAndSchool();
    drawPadangField();
    drawMiloTruck();
    drawHighPennants();
    drawExpressiveSportsDayKids();
    drawHeroCupBadge();

    // Clean mid-century graphic poster frame
    resetBrush();
    brush.set("pen", C.ink, 2.0);
    brush.rect(18, 18, 1164, 1164);
    brush.set("pen", C.cream, 0.95);
    brush.rect(26, 26, 1148, 1148);
    resetBrush();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
