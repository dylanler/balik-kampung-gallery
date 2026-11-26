(function () {
  // Scene 081: Lighting Pelita & Panjut Before Raya (Nyalakan Pelita Malam Tujuh Likur)
  // Style: Zhostovo Gold-Scrolled Nocturnal Lacquer (ref 053.js)

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);

    // Register Zhostovo loaded-brush lacquer brushes with rich opaque pigment body
    brush.add("loaded", {
      type: "default",
      weight: 9,
      scatter: 0.14,
      sharpness: 0.45,
      grain: 0.25,
      opacity: 245,
      spacing: 0.18,
      pressure: [0.38, 1.0, 0.16],
      noise: 0.42
    });

    brush.add("comma", {
      type: "default",
      weight: 13,
      scatter: 0.18,
      sharpness: 0.4,
      grain: 0.28,
      opacity: 250,
      spacing: 0.16,
      pressure: [0.16, 1.0, 0.08],
      noise: 0.35
    });

    brush.add("petal", {
      type: "default",
      weight: 17,
      scatter: 0.22,
      sharpness: 0.35,
      grain: 0.3,
      opacity: 242,
      spacing: 0.15,
      pressure: [0.22, 1.0, 0.1],
      noise: 0.38
    });

    brush.add("leaf", {
      type: "default",
      weight: 12,
      scatter: 0.18,
      sharpness: 0.38,
      grain: 0.28,
      opacity: 240,
      spacing: 0.16,
      pressure: [0.18, 1.0, 0.08],
      noise: 0.32
    });

    brush.add("scroll", {
      type: "default",
      weight: 4.5,
      scatter: 0.08,
      sharpness: 0.62,
      grain: 0.18,
      opacity: 245,
      spacing: 0.16,
      pressure: [0.55, 1.0, 0.38],
      noise: 0.22
    });

    brush.add("goldfin", {
      type: "default",
      weight: 14,
      scatter: 0.24,
      sharpness: 0.35,
      grain: 0.3,
      opacity: 245,
      spacing: 0.16,
      pressure: [0.12, 1.0, 0.05],
      noise: 0.42
    });
  }

  function resetBrush() {
    brush.noStroke();
    brush.noFill();
    brush.noWash();
    brush.noHatch();
    brush.noField();
    brush.noClip();
  }

  function ovalPts(cx, cy, rx, ry, n = 96) {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 360;
      pts.push([cx + rx * cos(a), cy + ry * sin(a)]);
    }
    return pts;
  }

  function drawPolyWash(pts, col, alpha = 255, curve = 0.25) {
    resetBrush();
    brush.wash(col, alpha);
    brush.beginShape(curve);
    for (const p of pts) brush.vertex(p[0], p[1]);
    brush.endShape(true);
    brush.noWash();
  }

  function drawLacquerBase() {
    background("#0A0A0A");
    resetBrush();
    brush.wash("#0A0A0A", 255);
    brush.rect(0, 0, 1200, 1200, "corner");
    brush.noWash();

    // Lacquer oval bevel sheen & deep midnight-indigo interior sky
    drawPolyWash(ovalPts(600, 600, 566, 536, 96), "#161310", 220);
    drawPolyWash(ovalPts(600, 600, 536, 506, 96), "#0B1120", 255);

    // Rich velvety midnight-blue tropical night sky gradient
    drawPolyWash(ovalPts(595, 420, 468, 325, 84), "#131E38", 205);
    drawPolyWash(ovalPts(565, 365, 345, 225, 72), "#1B2C4E", 140);
    drawPolyWash(ovalPts(340, 275, 195, 155, 64), "#243860", 110);

    // Warm golden ambient Raya hearth glow cradling the distant stilt kampung house
    drawPolyWash(ovalPts(628, 455, 255, 150, 64), "#3C2614", 110);
    drawPolyWash(ovalPts(628, 455, 165, 95, 56), "#7D4818", 85);

    // Lush dark tropical kampung garden slope filling lower oval
    const earthPts = [];
    for (let a = 8; a <= 172; a += 4) {
      earthPts.push([600 + 528 * cos(a), 600 + 498 * sin(a)]);
    }
    earthPts.push([95, 610], [290, 560], [625, 530], [935, 560], [1110, 610]);
    drawPolyWash(earthPts, "#0B1914", 250);

    // Curving kampung earth path winding from foreground right up to the house stairs
    const pathPts = [
      [592, 532], [652, 532],
      [730, 588], [776, 654], [752, 732], [674, 816], [685, 922], [778, 1055],
      [412, 1055], [468, 922], [492, 814], [580, 726], [616, 650], [608, 585]
    ];
    drawPolyWash(pathPts, "#241913", 240);

    // Warm reflected amber-ochre lantern glow painted down the center of the earth path
    const pathGlow = [
      [608, 542], [638, 542],
      [700, 598], [726, 656], [692, 730], [618, 816], [620, 924], [662, 1035],
      [512, 1035], [534, 916], [546, 814], [624, 724], [648, 654], [628, 594]
    ];
    drawPolyWash(pathGlow, "#4C2E16", 155);
  }

  function drawCrescentAndStars() {
    const mx = 462;
    const my = 224;

    // Gentle velvety silver-indigo moonlight radiance
    resetBrush();
    brush.wash("#1F3157", 82); brush.circle(mx, my, 122);
    brush.wash("#2F487A", 58); brush.circle(mx, my, 76);
    brush.noWash();

    // Luminous sculptural Hari Raya silver-ivory crescent moon built from layered loaded Zhostovo brush arcs!
    resetBrush();
    const layers = 11;
    for (let k = 0; k < layers; k++) {
      const f = k / (layers - 1); // 0 = outer limb, 1 = inner concave belly
      const a0 = lerp(66, 134, f);
      const a1 = lerp(302, 234, f);
      const r = lerp(45.5, 29.0, f);
      const pts = [];
      const nSeg = 18;
      for (let i = 0; i <= nSeg; i++) {
        const a = lerp(a0, a1, i / nSeg);
        pts.push([mx + r * cos(a), my + r * sin(a)]);
      }
      brush.set("scroll", f < 0.35 ? "#FFFFFF" : "#FFF3CE", lerp(0.95, 1.45, sin(f * 180)));
      brush.spline(pts, 0.45);
    }
    // Crisp gleaming silver-white highlight lift along outer crescent edge
    brush.set("scroll", "#FFFFFF", 0.85);
    const outerRim = [];
    for (let a = 66; a <= 302; a += 10) {
      outerRim.push([mx + 46 * cos(a), my + 46 * sin(a)]);
    }
    brush.spline(outerRim, 0.45);

    // Radiant twinkling four-point Zhostovo gold stars & fireflies across midnight sky
    const stars = [
      [340, 212, 1.05], [558, 178, 0.95], [668, 192, 1.25], [774, 218, 1.0],
      [855, 272, 0.9], [414, 336, 0.8], [534, 256, 0.85], [738, 286, 0.9],
      [278, 362, 0.75], [612, 224, 1.05], [898, 338, 0.85], [492, 296, 0.7]
    ];
    for (const [sx, sy, sc] of stars) {
      resetBrush();
      brush.wash("#FFDF78", 70); brush.circle(sx, sy, 14 * sc);
      brush.wash("#FFF9E0", 255); brush.circle(sx, sy, 3.2 * sc);
      brush.noWash();
      brush.set("scroll", "#FFE694", 0.42 * sc);
      const len = 14 * sc;
      brush.line(sx - len, sy, sx + len, sy);
      brush.line(sx, sy - len, sx, sy + len);
    }
  }

  function drawPalmFrond(ox, oy, baseAngle, len, dir) {
    const tipX = ox + cos(baseAngle) * len;
    const tipY = oy + sin(baseAngle) * len + len * 0.25;
    const midX = ox + cos(baseAngle - dir * 10) * len * 0.56;
    const midY = oy + sin(baseAngle - dir * 10) * len * 0.56;

    // Arching palm frond central spine
    resetBrush();
    brush.set("loaded", "#173322", 0.72);
    brush.spline([[ox, oy], [midX, midY], [tipX, tipY]], 0.5);

    // Lush drooping coconut leaflets built with loaded curved leaf blades
    const count = 14;
    for (let i = 1; i <= count; i++) {
      const t = i / (count + 1);
      const bx = lerp(lerp(ox, midX, t), lerp(midX, tipX, t), t);
      const by = lerp(lerp(oy, midY, t), lerp(midY, tipY, t), t);
      const lfLen = (52 + 44 * sin(t * 180)) * (len / 235);

      for (const side of [-1, 1]) {
        const ang = baseAngle + side * (58 - t * 18) + (side === 1 ? 22 : 12);
        const ex = bx + cos(ang) * lfLen;
        const ey = by + sin(ang) * lfLen + lfLen * 0.18;
        const mx = lerp(bx, ex, 0.5) + cos(ang - 90) * 5;
        const my = lerp(by, ey, 0.5) + sin(ang - 90) * 5;
        drawPolyWash([[bx, by], [mx, my], [ex, ey], [lerp(bx, ex, 0.5), lerp(by, ey, 0.5) + 4]], i % 3 === 0 ? "#244D34" : "#143020", 230, 0.35);
      }
    }
  }

  function drawKampungPalmsAndFoliage() {
    // Left curving coconut palm tree framing left oval curve
    drawPolyWash([
      [115, 780], [148, 780], [216, 465], [248, 342],
      [234, 338], [192, 462]
    ], "#131C18", 255, 0.35);
    drawPalmFrond(240, 342, -145, 175, -1);
    drawPalmFrond(240, 342, -92, 185, -1);
    drawPalmFrond(240, 342, -32, 238, 1);
    drawPalmFrond(240, 342, 14, 215, 1);
    drawPalmFrond(240, 342, 58, 170, 1);

    // Right curving coconut palm tree framing right oval curve
    drawPolyWash([
      [1055, 760], [1085, 760], [1005, 455], [964, 326],
      [950, 330], [982, 458]
    ], "#131C18", 255, 0.35);
    drawPalmFrond(956, 328, -148, 238, -1);
    drawPalmFrond(956, 328, -94, 185, -1);
    drawPalmFrond(956, 328, -32, 170, 1);
    drawPalmFrond(956, 328, 168, 215, -1);
    drawPalmFrond(956, 328, 126, 175, -1);

    // Sumptuous Zhostovo dark emerald & firelit tropical foliage clusters cradling lower margins
    const bushes = [
      [148, 690, 330, 118], [176, 775, 350, 125], [156, 865, 18, 115],
      [226, 932, 30, 110], [312, 995, 42, 98],
      [1052, 688, 210, 118], [1024, 778, 190, 125], [1038, 868, 165, 115],
      [974, 936, 152, 110], [888, 998, 140, 98],
      [272, 628, 315, 88], [928, 624, 225, 88]
    ];
    for (const [lx, ly, ang, ln] of bushes) {
      const tipX = lx + cos(ang) * ln;
      const tipY = ly + sin(ang) * ln;
      const nX = -sin(ang) * (ln * 0.22);
      const nY = cos(ang) * (ln * 0.22);
      const midX = lerp(lx, tipX, 0.5);
      const midY = lerp(ly, tipY, 0.5);

      drawPolyWash([
        [lx, ly], [midX + nX, midY + nY], [tipX, tipY], [midX - nX, midY - nY]
      ], "#173D26", 240, 0.45);
      // Warm golden-emerald Zhostovo loaded highlight stroke along upper edge of leaf
      resetBrush();
      brush.set("leaf", "#3B7040", 0.52);
      brush.spline([[lx + nX * 0.3, ly + nY * 0.3], [midX + nX * 0.7, midY + nY * 0.7], [tipX, tipY]], 0.45);
    }

    // Firelight gold leaf-edge highlights near foreground pelitas
    for (const [lx, ly, ang, ln] of [
      [212, 845, 355, 78], [244, 912, 18, 72], [956, 845, 188, 78], [922, 912, 165, 72]
    ]) {
      resetBrush();
      brush.set("scroll", "#C99638", 0.55);
      brush.line(lx, ly, lx + cos(ang) * ln, ly + sin(ang) * ln);
    }
  }

  function drawKampungHouse() {
    // Traditional stilt Malay kampung house glowing with homecoming warmth!
    const hx = 626;
    const hy = 446;

    // Warm golden firelight halo radiating from house windows into the tropical night
    resetBrush();
    brush.wash("#B8621E", 65); brush.circle(hx, hy + 16, 178);
    brush.wash("#F7B538", 52); brush.circle(hx, hy + 16, 114);
    brush.noWash();

    // Wooden stilts (tiang rumah) grounded on stone footings
    resetBrush();
    brush.set("loaded", "#2D1A12", 0.75);
    for (const sx of [hx - 126, hx - 84, hx - 38, hx + 46, hx + 90, hx + 128]) {
      brush.line(sx, hy + 56, sx, hy + 106);
    }

    // Main timber plank wall & glowing verandah (serambi)
    drawPolyWash([
      [hx - 138, hy - 14], [hx + 142, hy - 14],
      [hx + 142, hy + 58], [hx - 138, hy + 58]
    ], "#3B2216", 255, 0.05);
    drawPolyWash([
      [hx - 54, hy - 2], [hx + 44, hy - 2],
      [hx + 44, hy + 56], [hx - 54, hy + 56]
    ], "#8C4818", 250, 0.05);

    // Pitched traditional Malay bumbung panjang roof + front serambi gable
    drawPolyWash([
      [hx - 166, hy - 10], [hx - 78, hy - 92], [hx + 84, hy - 92], [hx + 172, hy - 10]
    ], "#1B1824", 255, 0.08);
    drawPolyWash([
      [hx - 72, hy - 6], [hx - 5, hy - 64], [hx + 62, hy - 6]
    ], "#262030", 255, 0.08);

    // Burnished gold Malay carved roof fascia (papan cantik) & finial (tunjuk langit)
    resetBrush();
    brush.set("scroll", "#E3BA58", 0.65);
    brush.line(hx - 78, hy - 92, hx + 84, hy - 92);
    brush.line(hx - 164, hy - 10, hx + 170, hy - 10);
    brush.line(hx - 70, hy - 6, hx - 5, hy - 64);
    brush.line(hx - 5, hy - 64, hx + 60, hy - 6);
    brush.line(hx - 5, hy - 64, hx - 5, hy - 84);
    // Decorative scalloped gold fascia dots along eaves
    for (let x = hx - 150; x <= hx + 152; x += 18) {
      brush.circle(x, hy - 4, 2.2);
    }

    // Warmly lit glowing timber windows & open welcoming front doorway
    const windows = [
      [hx - 120, hy + 4, 42, 36],
      [hx - 36, hy + 2, 56, 52],
      [hx + 62, hy + 4, 36, 36],
      [hx + 106, hy + 4, 24, 36]
    ];
    for (const [wx, wy, ww, wh] of windows) {
      drawPolyWash([[wx, wy], [wx + ww, wy], [wx + ww, wy + wh], [wx, wy + wh]], "#F7B538", 255, 0.05);
      drawPolyWash([[wx + 5, wy + 5], [wx + ww - 5, wy + 5], [wx + ww - 5, wy + wh - 6], [wx + 5, wy + wh - 6]], "#FFF0A6", 240, 0.05);
      resetBrush();
      brush.set("scroll", "#4A2610", 0.42);
      brush.line(wx, wy, wx + ww, wy);
      brush.line(wx, wy + wh, wx + ww, wy + wh);
      brush.line(wx + ww * 0.5, wy, wx + ww * 0.5, wy + wh);
      brush.line(wx, wy + wh * 0.5, wx + ww, wy + wh * 0.5);
    }

    // Silhouette of welcoming grandmother/parent standing warmly inside the lit front doorway!
    drawPolyWash([
      [hx - 15, hy + 28], [hx - 1, hy + 28], [hx + 3, hy + 54], [hx - 19, hy + 54]
    ], "#5E2E14", 220, 0.2);
    resetBrush();
    brush.wash("#5E2E14", 220); brush.circle(hx - 8, hy + 20, 7); brush.noWash();

    // Wooden stairs (tangga) warmly catching firelight down onto the curving pelita path
    resetBrush();
    brush.set("loaded", "#6B3D1E", 0.65);
    brush.line(hx - 24, hy + 56, hx - 40, hy + 106);
    brush.line(hx + 16, hy + 56, hx + 2, hy + 106);
    brush.set("scroll", "#F0B94E", 0.55);
    for (let s = 1; s <= 5; s++) {
      const t = s / 6;
      brush.line(lerp(hx - 24, hx - 40, t), lerp(hy + 56, hy + 106, t), lerp(hx + 16, hx + 2, t), lerp(hy + 56, hy + 106, t));
    }
  }

  function drawFlame(fx, fy, sc = 1.0, tilt = 0) {
    // Radiant warm amber-gold firelight halo (pure golden amber glow — never muddy!)
    resetBrush();
    brush.wash("#C84A14", 46); brush.circle(fx, fy - 12 * sc, 64 * sc);
    brush.wash("#E8821C", 68); brush.circle(fx, fy - 12 * sc, 39 * sc);
    brush.wash("#F7B838", 110); brush.circle(fx, fy - 12 * sc, 22 * sc);
    brush.noWash();

    // Sculptural dancing teardrop flame in vibrant Zhostovo lacquer layers!
    push();
    translate(fx, fy);
    rotate(tilt);

    // Outer fiery tangerine-gold teardrop tongue
    drawPolyWash([
      [0, 3 * sc],
      [-13 * sc, -7 * sc],
      [-10 * sc, -24 * sc],
      [0, -44 * sc],
      [10 * sc, -24 * sc],
      [13 * sc, -7 * sc]
    ], "#E66818", 255, 0.45);

    // Bright marigold mid-flame
    drawPolyWash([
      [0, 1 * sc],
      [-9 * sc, -8 * sc],
      [-6.5 * sc, -22 * sc],
      [0, -35 * sc],
      [6.5 * sc, -22 * sc],
      [9 * sc, -8 * sc]
    ], "#F7B838", 255, 0.45);

    // Incandescent butter-cream & white-hot heart
    drawPolyWash([
      [0, -1 * sc],
      [-5.2 * sc, -8 * sc],
      [0, -24 * sc],
      [5.2 * sc, -8 * sc]
    ], "#FFF3B0", 255, 0.45);

    resetBrush();
    brush.wash("#FFFFFF", 255);
    brush.circle(0, -8 * sc, 4.2 * sc);
    brush.noWash();

    // Delicate starry 4-point golden flare lines
    if (sc >= 0.52) {
      brush.set("scroll", "#FFE58A", 0.34 * sc);
      const r = 28 * sc;
      brush.line(-r, -13 * sc, r, -13 * sc);
      brush.line(0, -13 * sc - r * 0.9, 0, -13 * sc + r * 0.65);
    }
    pop();
  }

  function drawRecedingPelitas() {
    const leftSide = [
      [568, 562, 0.36], [542, 592, 0.41], [520, 632, 0.46],
      [486, 676, 0.52], [434, 720, 0.6], [386, 772, 0.68], [352, 836, 0.76]
    ];
    const rightSide = [
      [666, 560, 0.36], [716, 588, 0.41], [772, 624, 0.46],
      [810, 668, 0.52], [802, 722, 0.6], [768, 778, 0.68], [750, 846, 0.76]
    ];

    for (const [px, py, sc] of [...leftSide, ...rightSide]) {
      resetBrush();
      brush.set("loaded", "#472A1A", 0.45 * sc);
      brush.line(px, py + 8 * sc, px, py + 76 * sc);

      // Warm tin oil cup reflecting golden firelight
      drawPolyWash([
        [px - 16 * sc, py - 4 * sc], [px + 16 * sc, py - 4 * sc],
        [px + 12 * sc, py + 16 * sc], [px - 12 * sc, py + 16 * sc]
      ], "#8C4C22", 255, 0.08);
      drawPolyWash([
        [px - 16 * sc, py - 6 * sc], [px + 16 * sc, py - 6 * sc],
        [px + 16 * sc, py - 2 * sc], [px - 16 * sc, py - 2 * sc]
      ], "#E8B044", 255, 0.05);

      drawFlame(px, py - 7 * sc, sc, random(-6, 6));
    }
  }

  function drawHeroPelitasAndMatch() {
    // 1. LEFT HERO: Split-bamboo Pelita Buluh mounted on crossed bamboo props
    const bx1 = 226, by1 = 876;
    const bx2 = 426, by2 = 812;

    drawPolyWash([[252, 868], [264, 868], [234, 1025], [220, 1025]], "#2D3B1D", 255, 0.05);
    drawPolyWash([[262, 865], [274, 865], [304, 1022], [290, 1022]], "#3E5228", 255, 0.05);
    drawPolyWash([[388, 825], [400, 825], [372, 1005], [358, 1005]], "#2D3B1D", 255, 0.05);
    drawPolyWash([[398, 822], [410, 822], [438, 1002], [424, 1002]], "#3E5228", 255, 0.05);

    // Glossy segmented green-gold bamboo culm
    drawPolyWash([
      [bx1 - 6, by1 - 24], [bx2 - 6, by2 - 22],
      [bx2 + 8, by2 + 20], [bx1 + 8, by1 + 24]
    ], "#3B622A", 255, 0.12);
    // Firelit upper sheen along bamboo
    drawPolyWash([
      [bx1 - 2, by1 - 22], [bx2 - 2, by2 - 20],
      [bx2 + 2, by2 - 7], [bx1 + 2, by1 - 8]
    ], "#8EB248", 220, 0.12);
    resetBrush();
    brush.set("scroll", "#1F3314", 0.85);
    for (const t of [0.28, 0.64, 0.94]) {
      const nx = lerp(bx1, bx2, t);
      const ny = lerp(by1, by2, t);
      brush.line(nx - 6, ny - 22, nx + 7, ny + 22);
    }
    for (const t of [0.16, 0.46, 0.78]) {
      const wx = lerp(bx1, bx2, t);
      const wy = lerp(by1, by2, t) - 22;
      drawPolyWash([[wx - 7, wy - 5], [wx + 7, wy - 5], [wx + 9, wy + 2], [wx - 9, wy + 2]], "#D8A23C", 255, 0.05);
      drawFlame(wx, wy - 6, 0.92, -5);
    }

    // 2. RIGHT HERO: Crimson-lacquered Malaysian Tin Pelita on stake
    const rx = 868, ry = 842;
    drawPolyWash([[rx - 8, ry + 34], [rx + 8, ry + 34], [rx + 6, 1055], [rx - 6, 1055]], "#3F2618", 255, 0.05);
    drawPolyWash([
      [rx - 40, ry - 4], [rx + 40, ry - 4], [rx + 30, ry + 40], [rx - 30, ry + 40]
    ], "#A4281C", 255, 0.08);
    drawPolyWash([
      [rx - 38, ry - 14], [rx + 38, ry - 14], [rx + 42, ry - 3], [rx - 42, ry - 3]
    ], "#E8AE42", 255, 0.08);
    resetBrush();
    brush.set("scroll", "#F5D06A", 0.65);
    brush.line(rx - 38, ry - 4, rx + 38, ry - 4);
    brush.line(rx - 29, ry + 35, rx + 29, ry + 35);
    brush.spline([[rx - 20, ry + 16], [rx, ry + 6], [rx + 20, ry + 16]], 0.5);
    drawPolyWash([[rx - 9, ry - 28], [rx + 9, ry - 28], [rx + 12, ry - 13], [rx - 12, ry - 13]], "#C88A2E", 255, 0.05);
    drawFlame(rx, ry - 32, 1.24, 4);

    // 3. CENTER FOREGROUND HERO: Close-up emerald-and-gold Tin Pelita just catching fire from wooden matchstick!
    const cx = 566, cy = 895;
    drawPolyWash([[cx - 10, cy + 44], [cx + 10, cy + 44], [cx + 8, 1085], [cx - 8, 1085]], "#4B2D1B", 255, 0.05);
    resetBrush();
    brush.set("scroll", "#A8743E", 0.52);
    brush.line(cx - 5, cy + 48, cx - 5, 1078);

    // Emerald & gold fluted tin oil lamp body
    drawPolyWash([
      [cx - 52, cy - 6], [cx + 52, cy - 6], [cx + 38, cy + 50], [cx - 38, cy + 50]
    ], "#1D5E46", 255, 0.08);
    drawPolyWash([
      [cx - 49, cy - 18], [cx + 49, cy - 18], [cx + 54, cy - 5], [cx - 54, cy - 5]
    ], "#F0B848", 255, 0.08);
    resetBrush();
    brush.set("scroll", "#FFE082", 0.7);
    brush.line(cx - 50, cy - 5, cx + 50, cy - 5);
    brush.line(cx - 38, cy + 45, cx + 38, cy + 45);
    brush.line(cx - 22, cy - 3, cx - 16, cy + 44);
    brush.line(cx + 22, cy - 3, cx + 16, cy + 44);
    // Brass wick spout & white cloth wick
    drawPolyWash([[cx - 11, cy - 36], [cx + 11, cy - 36], [cx + 16, cy - 17], [cx - 16, cy - 17]], "#D49634", 255, 0.05);
    drawPolyWash([[cx - 4, cy - 48], [cx + 4, cy - 48], [cx + 4, cy - 35], [cx - 4, cy - 35]], "#F5E8C6", 255, 0.05);

    // Glorious hero teardrop flame erupting brightly!
    drawFlame(cx, cy - 48, 1.56, -3);

    // Wooden matchstick angled in from the right touching the newly lit wick
    const mx1 = 696, my1 = 796;
    const mx2 = 577, my2 = 842;
    drawPolyWash([
      [mx1 - 2, my1 - 4], [mx1 + 2, my1 + 4], [mx2 + 3, my2 + 4], [mx2 - 1, my2 - 4]
    ], "#DFB97C", 255, 0.05);
    drawPolyWash([
      [mx2 - 8, my2 - 6], [mx2 + 7, my2 - 7], [mx2 + 6, my2 + 7], [mx2 - 7, my2 + 6]
    ], "#D4361C", 255, 0.35);

    // Delicate curling smoke wisps rising softly into the warm golden night
    resetBrush();
    brush.set("scroll", "#92A0C2", 0.38);
    brush.spline([[cx + 3, cy - 122], [cx - 12, cy - 158], [cx + 12, cy - 196], [cx - 6, cy - 234]], 0.55);
    brush.set("scroll", "#7A87A8", 0.32);
    brush.spline([[rx + 4, ry - 98], [rx + 18, ry - 134], [rx + 4, ry - 168]], 0.55);

    // Sparkling fire embers & glowing cream sparks around newly lit wick
    for (const [sx, sy] of [
      [cx - 38, cy - 82], [cx + 42, cy - 90], [cx + 16, cy - 118],
      [cx - 22, cy - 108], [cx + 52, cy - 62], [rx - 30, ry - 68],
      [rx + 34, ry - 74], [326, 816], [398, 782]
    ]) {
      resetBrush();
      brush.wash("#FFF5C8", 255);
      brush.circle(sx, sy, 3.2);
      brush.noWash();
    }
  }

  function drawZhostovoGoldOvalFrame() {
    const cx = 600, cy = 600;
    const rx = 536, ry = 506;

    // Mask outside oval strictly in glossy lacquer black so scene stays cleanly inside the tray
    resetBrush();
    brush.wash("#0A0A0A", 255);
    for (let s = 0; s < 16; s++) {
      const a0 = s * 22.5;
      const a1 = (s + 1) * 22.5 + 0.5;
      const pts = [];
      for (let a = a0; a <= a1; a += 4.5) pts.push([cx + 880 * cos(a), cy + 880 * sin(a)]);
      for (let a = a1; a >= a0; a -= 4.5) pts.push([cx + (rx + 2) * cos(a), cy + (ry + 2) * sin(a)]);
      brush.polygon(pts);
    }
    brush.noWash();

    // Triple burnished gold oval framing rings (continuous crisp gold lacquer bands)
    for (const [rxx, ryy, col, wt] of [
      [rx - 12, ry - 12, "#B38A30", 0.72],
      [rx + 4, ry + 4, "#DFBD5C", 1.15],
      [rx + 24, ry + 24, "#A67C28", 0.85]
    ]) {
      resetBrush();
      brush.set("scroll", col, wt);
      const ring = [];
      for (let i = 0; i <= 120; i++) {
        const a = (i / 120) * 360;
        ring.push([cx + rxx * cos(a), cy + ryy * sin(a)]);
      }
      brush.spline(ring, 0.35);
    }

    // Sumptuous opposing Zhostovo gold scroll filigree curls all around the oval tray rim!
    const segs = 64;
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * 360;
      const x = cx + (rx + 14) * cos(a);
      const y = cy + (ry + 14) * sin(a);
      const tang = a + 90;
      const dx = cos(tang), dy = sin(tang);
      const nx = cos(a), ny = sin(a);

      resetBrush();
      brush.set("scroll", i % 2 === 0 ? "#E6C462" : "#C99F3D", 0.78);
      brush.spline([
        [x - dx * 18, y - dy * 18],
        [x - dx * 6 + nx * 10, y - dy * 6 + ny * 10],
        [x + dx * 6 - nx * 10, y + dy * 6 - ny * 10],
        [x + dx * 18, y + dy * 18]
      ], 0.55);

      // Tiny bright gold Zhostovo bead accent every second scroll
      if (i % 2 === 0) {
        brush.wash("#F5DB84", 255);
        brush.circle(x, y, 3.2);
        brush.noWash();
      }
    }

    // Four sumptuous Zhostovo gilded floral & acanthus filigree sprays in the 4 glossy black corners!
    const corners = [
      [108, 108, 45], [1092, 108, 135], [1092, 1092, 225], [108, 1092, 315]
    ];
    for (const [kx, ky, rot] of corners) {
      push();
      translate(kx, ky);
      rotate(rot);

      // Sweeping gilded acanthus S-scrolls framing the corner
      resetBrush();
      brush.set("scroll", "#DFBA56", 1.15);
      for (const s of [-1, 1]) {
        brush.spline([
          [-45, s * 10], [-12, s * 28], [32, s * 18], [76, s * 48], [102, s * 32]
        ], 0.52);
        brush.spline([
          [-26, s * 56], [8, s * 62], [44, s * 44], [64, s * 66]
        ], 0.52);
      }
      // Small Zhostovo gilded floral rosette (bunga cengkih / lacquer bloom) nestled in each corner
      for (let p = 0; p < 5; p++) {
        const pa = p * 72;
        drawPolyWash([
          [0, 0],
          [cos(pa - 22) * 18, sin(pa - 22) * 18],
          [cos(pa) * 32, sin(pa) * 32],
          [cos(pa + 22) * 18, sin(pa + 22) * 18]
        ], p % 2 === 0 ? "#D4A43C" : "#B87E24", 240, 0.45);
      }
      resetBrush();
      brush.wash("#FFF0B0", 255); brush.circle(0, 0, 7);
      brush.wash("#E8C460", 255);
      brush.circle(-54, 0, 4.5);
      brush.circle(54, -26, 4);
      brush.circle(54, 26, 4);
      brush.noWash();
      pop();
    }
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(8101);
    noiseSeed(8101);

    drawLacquerBase();
    drawCrescentAndStars();
    drawKampungPalmsAndFoliage();
    drawKampungHouse();
    drawRecedingPelitas();
    drawHeroPelitasAndMatch();
    drawZhostovoGoldOvalFrame();

    resetBrush();
    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
