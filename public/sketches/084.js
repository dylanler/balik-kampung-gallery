(function () {
  // Scene 084: Lion Dance & Shredded Red Firecrackers (Tarian Singa & Mercun Tahun Baru Cina)
  // Style: Kabuki Kumadori Theatrical Tableau (ref 047.js)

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

  function fillPoly(pts, col, alpha = 215, bleed = 0.08, curve = 0.25) {
    resetBrush();
    brush.fill(col, alpha);
    brush.fillBleed(bleed);
    brush.fillTexture(0.28, 0.18);
    brush.beginShape(curve);
    for (const p of pts) brush.vertex(p[0], p[1]);
    brush.endShape(true);
    brush.noFill();
  }

  function washPoly(pts, col, alpha = 255, curve = 0.25) {
    resetBrush();
    brush.wash(col, alpha);
    brush.beginShape(curve);
    for (const p of pts) brush.vertex(p[0], p[1]);
    brush.endShape(true);
    brush.noWash();
  }

  function ovalPts(cx, cy, rx, ry, rotDeg = 0, n = 36) {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 360;
      const lx = rx * cos(a);
      const ly = ry * sin(a);
      pts.push([
        cx + lx * cos(rotDeg) - ly * sin(rotDeg),
        cy + lx * sin(rotDeg) + ly * cos(rotDeg)
      ]);
    }
    return pts;
  }

  function drawShophouseStageFlats() {
    background("#CCD8DC");

    // 1. Cool sunlit Malaysian morning shophouse-sky watercolour wash (ref 047.js)
    resetBrush();
    brush.fill("#C4D5DC", 45);
    brush.fillBleed(0.18);
    brush.rect(0, 0, 1200, 1200, "corner");
    brush.noFill();

    // 2. Five vertical Kabuki-style heritage shophouse stage flats: emerald pine & burnished gold
    const flats = [
      [25, 45, 205, 565, "#1E3F34", 190],
      [265, 25, 195, 585, "#BC9E3A", 172],
      [498, 35, 204, 575, "#1E3F34", 190],
      [740, 25, 195, 585, "#BC9E3A", 172],
      [970, 45, 205, 565, "#1E3F34", 190]
    ];
    for (const [x, y, w, h, col, alpha] of flats) {
      resetBrush();
      brush.fill(col, alpha);
      brush.fillBleed(0.08);
      brush.rect(x, y, w, h, "corner");
      brush.noFill();
    }

    // Heritage louvered shutter ribs & burnished gold cornice rules on pine panels
    resetBrush();
    brush.set("pen", "#E8CF68", 0.9);
    for (const px of [25, 498, 970]) {
      brush.line(px + 12, 56, px + 192, 56);
      brush.line(px + 12, 66, px + 192, 66);
      brush.line(px + 12, 585, px + 192, 585);
    }
    brush.set("pen", "#102820", 0.52);
    for (const px of [45, 990]) {
      for (let sy = 105; sy <= 485; sy += 24) {
        brush.line(px, sy, px + 160, sy);
      }
    }

    // Bold crisp sumi-black ceremonial brush-calligraphy strokes on gold scroll banners (no text())
    for (const bx of [362, 838]) {
      resetBrush();
      brush.set("pen", "#161616", 1.85);
      for (const cy of [152, 294, 438]) {
        brush.spline([[bx - 38, cy - 26], [bx, cy - 29], [bx + 38, cy - 21]], 0.35);
        brush.spline([[bx + 2, cy - 42], [bx - 2, cy - 4], [bx - 4, cy + 38]], 0.3);
        brush.spline([[bx - 30, cy - 2], [bx + 4, cy - 7], [bx + 34, cy + 5]], 0.4);
        brush.spline([[bx - 34, cy + 32], [bx - 4, cy + 12], [bx + 36, cy + 34]], 0.4);
      }
      // Crisp vermilion auspicious square artist seal stamp beside calligraphy
      washPoly([[bx + 38, 474], [bx + 66, 474], [bx + 66, 502], [bx + 38, 502]], "#D92323", 240, 0);
      resetBrush();
      brush.set("pen", "#F5F2EB", 0.42);
      brush.line(bx + 44, 488, bx + 60, 488);
      brush.line(bx + 52, 480, bx + 52, 496);
    }

    // Hanging crimson silk paper lanterns strung diagonally across the shophouse street
    resetBrush();
    brush.set("pen", "#1A181A", 0.65);
    brush.line(0, 72, 480, 148);
    brush.line(720, 148, 1200, 72);
    const lanterns = [[135, 125, 44], [315, 162, 37], [885, 162, 37], [1065, 125, 44]];
    for (const [lx, ly, lr] of lanterns) {
      resetBrush();
      brush.set("pen", "#161616", 0.65);
      brush.line(lx, ly - lr - 30, lx, ly - lr);
      washPoly(ovalPts(lx, ly, lr * 1.02, lr * 0.96, 0, 28), "#D92323", 248, 0.3);
      washPoly([[lx - lr * 0.42, ly - lr - 7], [lx + lr * 0.42, ly - lr - 7], [lx + lr * 0.42, ly - lr + 4], [lx - lr * 0.42, ly - lr + 4]], "#F4C22C", 255, 0);
      washPoly([[lx - lr * 0.4, ly + lr * 0.88], [lx + lr * 0.4, ly + lr * 0.88], [lx + lr * 0.4, ly + lr + 2], [lx - lr * 0.4, ly + lr + 2]], "#F4C22C", 255, 0);
      resetBrush();
      brush.set("pen", "#D92323", 1.1);
      brush.line(lx, ly + lr + 3, lx, ly + lr + 44);
      brush.set("pen", "#F4C22C", 0.75);
      brush.line(lx - 5, ly + lr + 6, lx - 8, ly + lr + 36);
      brush.line(lx + 5, ly + lr + 6, lx + 8, ly + lr + 36);
      brush.set("pen", "#7A1010", 0.6);
      brush.spline([[lx - lr * 0.45, ly - lr * 0.9], [lx - lr * 0.62, ly], [lx - lr * 0.45, ly + lr * 0.88]], 0.5);
      brush.spline([[lx + lr * 0.45, ly - lr * 0.9], [lx + lr * 0.62, ly], [lx + lr * 0.45, ly + lr * 0.88]], 0.5);
      brush.set("pen", "#161616", 0.65);
      brush.circle(lx, ly, lr * 0.98, 0.12);
    }
  }

  function drawRakedFiveFootWay() {
    resetBrush();
    brush.wash("#DDD5C5", 185);
    brush.rect(0, 745, 1200, 455, "corner");
    brush.noWash();

    resetBrush();
    brush.set("HB", "#4A3828", 0.82);
    for (let y = 750; y <= 1165; y += 52) brush.line(18, y, 1182, y + 4);
    brush.set("HB", "#3E3022", 0.55);
    for (let x = 55; x <= 1150; x += 220) brush.line(x, 750, x + 22, 1170);
    brush.set("HB", "#4A3828", 0.36);
    for (let i = 0; i < 20; i++) {
      const gy = 762 + i * 20;
      const gx = 30 + random(0, 620);
      brush.line(gx, gy, gx + random(180, 460), gy + 3);
    }

    // Soft celebratory firecracker smoke drifting gently across the five-foot-way planks
    for (const [sx, sy, sr] of [[245, 920, 140], [490, 965, 175], [760, 955, 165], [965, 915, 130]]) {
      resetBrush();
      brush.wash("#F5F2EB", 82);
      brush.circle(sx, sy, sr);
      brush.noWash();
    }
  }

  function drawTroupeDrumAndCymbals() {
    // Left midground: Massive crimson-and-gold Chinese bass drum (tanggu) on crossed wooden stand
    const dx = 186, dy = 835;
    washPoly([[dx - 56, dy + 58], [dx - 44, dy + 58], [dx - 68, dy + 158], [dx - 80, dy + 158]], "#4A2C1B", 255, 0);
    washPoly([[dx + 44, dy + 58], [dx + 56, dy + 58], [dx + 80, dy + 158], [dx + 68, dy + 158]], "#4A2C1B", 255, 0);
    washPoly([[dx - 68, dy + 116], [dx + 68, dy + 116], [dx + 68, dy + 128], [dx - 68, dy + 128]], "#382012", 255, 0);

    // Barrel drum crimson body & taut ivory drumhead
    washPoly(ovalPts(dx - 8, dy, 96, 86, 0, 36), "#C41E1E", 255, 0.25);
    washPoly(ovalPts(dx + 6, dy, 74, 72, 0, 36), "#F2E7CF", 255, 0.25);

    resetBrush();
    brush.set("pen", "#161616", 1.25);
    brush.circle(dx + 6, dy, 73, 0.12);
    brush.set("pen", "#F4C22C", 1.1);
    for (let a = 0; a < 360; a += 24) {
      brush.wash("#F4C22C", 255);
      brush.circle(dx + 6 + 81 * cos(a), dy + 81 * sin(a), 4.2);
      brush.noWash();
    }
    // Crisp crossed wooden drumsticks + kinetic percussion arcs
    resetBrush();
    brush.set("pen", "#5E341A", 1.85);
    brush.line(dx - 96, dy - 108, dx - 6, dy - 16);
    brush.line(dx + 110, dy - 102, dx + 22, dy - 14);
    brush.wash("#5E341A", 255);
    brush.circle(dx - 6, dy - 16, 7);
    brush.circle(dx + 22, dy - 14, 7);
    brush.noWash();
    brush.set("pen", "#161616", 0.72);
    brush.arc(dx + 6, dy - 20, 108, 215, 265);
    brush.arc(dx + 6, dy - 20, 118, 285, 330);

    // Right midground: Gleaming round brass cymbals (bo) clashing dynamically with silk red ribbons!
    const cx = 1005, cy = 835;
    // Upper cymbal plate (elliptical perspective disc with raised central dome)
    washPoly(ovalPts(cx - 24, cy - 34, 78, 36, -24, 36), "#DDA322", 255, 0.25);
    washPoly(ovalPts(cx - 24, cy - 34, 52, 24, -24, 32), "#F5CA46", 255, 0.25);
    washPoly(ovalPts(cx - 28, cy - 42, 22, 13, -24, 24), "#FFE482", 255, 0.25);
    resetBrush();
    brush.set("pen", "#161616", 1.05);
    brush.spline(ovalPts(cx - 24, cy - 34, 78, 36, -24, 36).concat([ovalPts(cx - 24, cy - 34, 78, 36, -24, 36)[0]]), 0.35);

    // Lower cymbal plate clashing at counter-angle
    washPoly(ovalPts(cx + 22, cy + 28, 80, 38, -16, 36), "#E8B42C", 255, 0.25);
    washPoly(ovalPts(cx + 22, cy + 28, 54, 25, -16, 32), "#FFD454", 255, 0.25);
    washPoly(ovalPts(cx + 24, cy + 36, 22, 13, -16, 24), "#C48A18", 255, 0.25);
    resetBrush();
    brush.set("pen", "#161616", 1.05);
    brush.spline(ovalPts(cx + 22, cy + 28, 80, 38, -16, 36).concat([ovalPts(cx + 22, cy + 28, 80, 38, -16, 36)[0]]), 0.35);

    // Fluttering scarlet silk handle ribbons & sharp acoustic shockwave bursts!
    brush.set("pen", "#D92323", 1.9);
    brush.spline([[cx - 32, cy - 46], [cx - 66, cy - 102], [cx - 102, cy - 84]], 0.5);
    brush.spline([[cx + 28, cy + 40], [cx + 68, cy + 98], [cx + 104, cy + 82]], 0.5);
    brush.set("pen", "#F4C22C", 1.35);
    for (const [ax1, ay1, ax2, ay2] of [
      [cx + 64, cy - 86, cx + 102, cy - 116],
      [cx + 92, cy - 42, cx + 136, cy - 52],
      [cx - 88, cy + 52, cx - 128, cy + 70],
      [cx + 42, cy - 104, cx + 56, cy - 142]
    ]) {
      brush.line(ax1, ay1, ax2, ay2);
    }
  }

  function drawDanglingLettuceAndAngPow() {
    // Iconic Cai Qing ("plucking the green"): crisp ruffled green lettuce + scarlet & gold ang pow!
    const lx = 600, ly = 158;
    resetBrush();
    brush.set("pen", "#D92323", 1.35);
    brush.line(lx, 0, lx, ly - 32);

    const leaves = [
      [[lx, ly - 34], [lx - 60, ly - 10], [lx - 76, ly + 44], [lx - 22, ly + 58], [lx, ly + 25]],
      [[lx, ly - 34], [lx + 60, ly - 10], [lx + 76, ly + 44], [lx + 22, ly + 58], [lx, ly + 25]],
      [[lx - 28, ly - 24], [lx + 28, ly - 24], [lx + 44, ly + 48], [lx, ly + 68], [lx - 44, ly + 48]]
    ];
    fillPoly(leaves[0], "#3E8C44", 228, 0.1, 0.4);
    fillPoly(leaves[1], "#2E7336", 228, 0.1, 0.4);
    fillPoly(leaves[2], "#6CB854", 238, 0.1, 0.4);

    resetBrush();
    brush.set("pen", "#1B4522", 0.95);
    brush.spline([[lx, ly - 32], [lx - 58, ly - 8], [lx - 72, ly + 42], [lx - 20, ly + 56]], 0.45);
    brush.spline([[lx, ly - 32], [lx + 58, ly - 8], [lx + 72, ly + 42], [lx + 20, ly + 56]], 0.45);
    brush.spline([[lx, ly - 28], [lx, ly + 64]], 0.3);

    // Bright scarlet & gold Ang Pow packet tied cleanly to the lettuce
    washPoly([[lx - 26, ly - 8], [lx + 26, ly - 8], [lx + 26, ly + 66], [lx - 26, ly + 66]], "#D92323", 255, 0);
    resetBrush();
    brush.set("pen", "#F4C22C", 1.1);
    brush.line(lx - 22, ly - 3, lx + 22, ly - 3);
    brush.line(lx - 22, ly + 61, lx + 22, ly + 61);
    brush.circle(lx, ly + 28, 13, 0.15);
    brush.set("pen", "#161616", 0.78);
    brush.rect(lx - 26, ly - 8, 52, 74, "corner");
  }

  function drawHeroSouthernLion() {
    const cx = 600;
    const cy = 532;

    // 1. Grounded theatrical shadow beneath leaping lion dancers on raked planks
    resetBrush();
    brush.set("2B", "#2A2420", 1.15);
    for (let i = 0; i < 6; i++) {
      brush.line(372 + i * 12, 998 + i * 6, 828 - i * 10, 1002 + i * 6);
    }

    // 2. Dynamic leaping lion dancer legs in golden sequined trousers & crimson martial shoes
    const leftLeg = [[482, 745], [548, 745], [525, 882], [472, 978], [418, 965], [452, 855]];
    const rightLeg = [[654, 745], [722, 745], [755, 868], [786, 975], [730, 982], [680, 880]];
    fillPoly(leftLeg, "#F4C22C", 235, 0.08, 0.25);
    fillPoly(rightLeg, "#F4C22C", 235, 0.08, 0.25);
    // Fluffy white ankle fur cuffs & crimson shoes
    washPoly([[412, 956], [482, 964], [478, 992], [406, 984]], "#F5F2EB", 255, 0.3);
    washPoly([[722, 964], [794, 956], [798, 984], [726, 992]], "#F5F2EB", 255, 0.3);
    washPoly([[406, 984], [480, 990], [476, 1004], [402, 998]], "#D92323", 255, 0.2);
    washPoly([[724, 990], [798, 984], [802, 998], [728, 1004]], "#D92323", 255, 0.2);
    resetBrush();
    brush.set("pen", "#161616", 1.2);
    brush.spline([[482, 748], [452, 855], [414, 962]], 0.3);
    brush.spline([[548, 748], [524, 882], [478, 976]], 0.3);
    brush.spline([[722, 748], [755, 868], [792, 962]], 0.3);
    brush.spline([[654, 748], [680, 880], [726, 976]], 0.3);

    // 3. Billowing crimson-and-gold silk lion cape with bold theatrical scale bands
    const cape = [
      [392, 608], [808, 608], [848, 758], [778, 864],
      [600, 826], [422, 864], [352, 758]
    ];
    fillPoly(cape, "#C91F1F", 235, 0.1, 0.35);
    resetBrush();
    brush.set("pen", "#F4C22C", 2.2);
    brush.spline([[374, 710], [600, 680], [826, 710]], 0.45);
    brush.spline([[382, 782], [600, 752], [818, 782]], 0.45);
    brush.set("pen", "#161616", 1.65);
    brush.spline([[368, 744], [600, 716], [832, 744]], 0.45);
    brush.spline(cape.concat([cape[0]]), 0.35);

    // 4. HERO SOUTHERN LION HEAD — razor-crisp Kumadori woodblock power & sculptural majesty!
    // Outer scalloped cloud of fluffy white Southern Lion mane fur!
    for (let a = 0; a < 360; a += 18) {
      const fx = cx + 216 * cos(a);
      const fy = cy + 196 * sin(a);
      resetBrush();
      brush.wash("#F5F2EB", 255);
      brush.circle(fx, fy, 34 + (a % 36 === 0 ? 8 : 0));
      brush.noWash();
    }
    // Fine sumi outline ringing outer fur ruff
    resetBrush();
    brush.set("pen", "#2A2422", 0.85);
    for (let a = 0; a < 360; a += 18) {
      const fx = cx + 216 * cos(a);
      const fy = cy + 196 * sin(a);
      brush.arc(fx, fy, 35, a - 68, a + 68);
    }

    // Flaring ornate twin ears with golden border & white fur pom-poms
    for (const s of [-1, 1]) {
      const ear = [
        [cx + s * 150, cy - 132],
        [cx + s * 260, cy - 188],
        [cx + s * 272, cy - 90],
        [cx + s * 194, cy - 58]
      ];
      washPoly(ear, "#D92323", 255, 0.35);
      resetBrush();
      brush.set("pen", "#F4C22C", 1.9);
      brush.spline(ear.concat([ear[0]]), 0.35);
      brush.set("pen", "#161616", 1.35);
      brush.spline([[cx + s * 162, cy - 128], [cx + s * 256, cy - 182], [cx + s * 266, cy - 94]], 0.35);
      // White fluffy ear pom-pom
      brush.wash("#F5F2EB", 255); brush.circle(cx + s * 258, cy - 182, 16); brush.noWash();
      brush.set("pen", "#161616", 0.75); brush.circle(cx + s * 258, cy - 182, 16, 0.15);
    }

    // Sculpted imperial crimson Southern Lion skull & cheeks
    const skull = [
      [cx, cy - 196],
      [cx + 116, cy - 172], [cx + 188, cy - 92], [cx + 204, cy + 16],
      [cx + 166, cy + 118], [cx + 95, cy + 158], [cx, cy + 168],
      [cx - 95, cy + 158], [cx - 166, cy + 118], [cx - 204, cy + 16],
      [cx - 188, cy - 92], [cx - 116, cy - 172]
    ];
    washPoly(skull, "#D92323", 255, 0.42);
    resetBrush();
    brush.set("pen", "#161616", 1.35);
    brush.spline(skull.concat([skull[0]]), 0.42);

    // Wide open joyful roaring mouth interior, curved ivory teeth & scarlet tongue
    washPoly([
      [cx - 124, cy + 48], [cx + 124, cy + 48],
      [cx + 102, cy + 148], [cx, cy + 168], [cx - 102, cy + 148]
    ], "#3E080B", 255, 0.38);
    for (let t = -3; t <= 3; t++) {
      const tx = cx + t * 28;
      washPoly([[tx - 11, cy + 48], [tx + 11, cy + 48], [tx + 8, cy + 78], [tx - 8, cy + 78]], "#F5F2EB", 255, 0.12);
      resetBrush();
      brush.set("pen", "#161616", 0.65);
      brush.line(tx - 11, cy + 48, tx - 8, cy + 78);
      brush.line(tx + 11, cy + 48, tx + 8, cy + 78);
      brush.line(tx - 8, cy + 78, tx + 8, cy + 78);
    }
    washPoly([[cx - 48, cy + 104], [cx + 48, cy + 104], [cx + 34, cy + 148], [cx - 34, cy + 148]], "#E83A3A", 255, 0.45);
    // Scalloped lower jaw cream fur beard!
    washPoly([
      [cx - 138, cy + 142], [cx + 138, cy + 142],
      [cx + 102, cy + 218], [cx, cy + 242], [cx - 102, cy + 218]
    ], "#F5F2EB", 255, 0.45);
    resetBrush();
    brush.set("pen", "#161616", 1.35);
    brush.spline([
      [cx - 138, cy + 142], [cx - 102, cy + 218], [cx, cy + 242], [cx + 102, cy + 218], [cx + 138, cy + 142]
    ], 0.42);
    brush.line(cx - 138, cy + 142, cx + 138, cy + 142);

    // Sculpted bulbous golden-and-crimson lion nose with bold Kumadori swirl nostrils!
    washPoly([
      [cx - 58, cy - 18], [cx + 58, cy - 18],
      [cx + 78, cy + 36], [cx + 38, cy + 54],
      [cx - 38, cy + 54], [cx - 78, cy + 36]
    ], "#F4C22C", 255, 0.42);
    washPoly([[cx - 42, cy - 6], [cx + 42, cy - 6], [cx + 52, cy + 28], [cx - 52, cy + 28]], "#BF261A", 255, 0.4);
    resetBrush();
    brush.set("pen", "#161616", 1.25);
    brush.spline([[cx - 58, cy - 18], [cx + 58, cy - 18], [cx + 76, cy + 36], [cx + 38, cy + 54], [cx - 38, cy + 54], [cx - 76, cy + 36], [cx - 58, cy - 18]], 0.35);

    // Golden horn (tanduk) crowned with a red pom-pom + silver forehead bagua mirror
    washPoly([[cx - 26, cy - 178], [cx, cy - 264], [cx + 26, cy - 178]], "#F4C22C", 255, 0.3);
    resetBrush();
    brush.set("pen", "#161616", 1.45);
    brush.spline([[cx - 26, cy - 178], [cx, cy - 266], [cx + 26, cy - 178]], 0.25);
    brush.wash("#D92323", 255); brush.circle(cx, cy - 268, 12); brush.noWash();
    brush.set("pen", "#161616", 0.75); brush.circle(cx, cy - 268, 12, 0.15);

    resetBrush();
    brush.wash("#F5F2EB", 255); brush.circle(cx, cy - 138, 28); brush.noWash();
    brush.set("pen", "#F4C22C", 2.0); brush.circle(cx, cy - 138, 30, 0.12);
    brush.set("pen", "#161616", 1.1); brush.circle(cx, cy - 138, 35, 0.12);

    // Huge expressive blinking eyes gazing upward toward the Cai Qing lettuce + fluffy scalloped brows!
    for (const s of [-1, 1]) {
      const ex = cx + s * 86;
      const ey = cy - 46;
      resetBrush();
      brush.wash("#FFFFFF", 255); brush.circle(ex, ey, 40);
      brush.wash("#F4C22C", 255); brush.circle(ex - s * 4, ey - 10, 26);
      brush.wash("#161616", 255); brush.circle(ex - s * 6, ey - 16, 17);
      brush.wash("#FFFFFF", 255); brush.circle(ex - s * 11, ey - 22, 6.2);
      brush.noWash();

      resetBrush();
      brush.set("pen", "#161616", 2.3); brush.arc(ex, ey, 42, 165, 375);
      brush.set("pen", "#161616", 1.35); brush.arc(ex, ey, 42, 5, 175);

      washPoly([
        [cx + s * 28, cy - 92], [cx + s * 84, cy - 122], [cx + s * 160, cy - 102],
        [cx + s * 170, cy - 72], [cx + s * 90, cy - 88], [cx + s * 32, cy - 74]
      ], "#F5F2EB", 255, 0.45);
      resetBrush();
      brush.set("pen", "#161616", 1.15);
      brush.spline([[cx + s * 28, cy - 92], [cx + s * 84, cy - 122], [cx + s * 160, cy - 102], [cx + s * 170, cy - 72]], 0.45);
    }

    // 5. RAZOR-CRISP KABUKI KUMADORI BOLD BRUSHWORK (sumi-black & metallic gold face-paint bands!)
    resetBrush();
    brush.set("pen", "#161616", 2.4);
    for (const s of [-1, 1]) {
      brush.spline([[cx + s * 30, cy - 112], [cx + s * 92, cy - 138], [cx + s * 174, cy - 112]], 0.45);
      brush.spline([[cx + s * 130, cy - 14], [cx + s * 176, cy + 28], [cx + s * 146, cy + 94]], 0.45);
      brush.spline([[cx + s * 102, cy + 8], [cx + s * 138, cy + 44], [cx + s * 120, cy + 98]], 0.45);
      brush.circle(cx + s * 26, cy + 22, 10, 0.2);
    }

    brush.set("pen", "#F4C22C", 2.0);
    for (const s of [-1, 1]) {
      brush.spline([[cx + s * 38, cy - 154], [cx + s * 104, cy - 166], [cx + s * 166, cy - 134]], 0.45);
      brush.spline([[cx + s * 68, cy + 26], [cx + s * 134, cy + 62], [cx + s * 162, cy + 22]], 0.45);
      for (let i = 0; i < 4; i++) {
        brush.wash("#F4C22C", 255);
        brush.circle(cx + s * (124 + i * 16), cy + 88 - i * 18, 6.2);
        brush.noWash();
      }
    }
  }

  function drawFirecrackerConfetti() {
    // Crisp fluttering shredded scarlet firecracker paper scraps & metallic gold sequins!
    for (let i = 0; i < 165; i++) {
      const x = random(28, 1172);
      const y = i < 90 ? random(88, 1155) : random(835, 1168);
      const ang = random(360);
      const len = random(11, 22);
      const pick = random();
      const col = pick < 0.72 ? "#D92323" : pick < 0.88 ? "#A81C1C" : "#F4C22C";
      const dx = cos(ang) * len * 0.5, dy = sin(ang) * len * 0.5;
      const nx = -sin(ang) * 3.2, ny = cos(ang) * 3.2;
      washPoly([
        [x - dx - nx, y - dy - ny], [x + dx - nx, y + dy - ny],
        [x + dx + nx, y + dy + ny], [x - dx + nx, y - dy + ny]
      ], col, 235, 0);
    }
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(8404);
    noiseSeed(8404);

    drawShophouseStageFlats();
    drawRakedFiveFootWay();
    drawTroupeDrumAndCymbals();
    drawDanglingLettuceAndAngPow();
    drawHeroSouthernLion();
    drawFirecrackerConfetti();

    resetBrush();
    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
