(function () {
  // 042 — Chasing the Aedes Fogging Smoke (Kejar Asap Fogging Nyamuk)
  // Style: Wet-in-Wet Billowing Fog Veil Wash (Ref 015.js)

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

  function billowCloud(cx, cy, rx, ry, col, alpha, bleed) {
    resetState();
    brush.fill(col, alpha);
    brush.fillBleed(bleed === undefined ? 0.62 : bleed, "out");
    brush.fillTexture(0.45, 0.25);
    brush.beginShape(0.75);
    for (let a = 0; a < 360; a += 30) {
      const r = random(0.85, 1.15);
      brush.vertex(cx + cos(a) * rx * r, cy + sin(a) * ry * r);
    }
    brush.endShape(CLOSE);
    brush.noFill();
  }

  function polyShape(pts, curv) {
    brush.beginShape(curv || 0);
    for (let i = 0; i < pts.length; i++) brush.vertex(pts[i][0], pts[i][1]);
    brush.endShape(CLOSE);
  }

  function limbPoly(p1, p2, w1, w2) {
    const dx = p2[0] - p1[0], dy = p2[1] - p1[1], L = Math.hypot(dx, dy) || 1;
    const nx = -dy / L, ny = dx / L;
    return [
      [p1[0] + nx * w1, p1[1] + ny * w1],
      [p2[0] + nx * w2, p2[1] + ny * w2],
      [p2[0] - nx * w2, p2[1] - ny * w2],
      [p1[0] - nx * w1, p1[1] - ny * w1]
    ];
  }

  // Lifelike, joyful Malaysian kid dashing headlong into the golden fogging smoke!
  function drawJoyfulKid(cx, footY, s, pose, darkCol, rimCol) {
    resetState();
    const lean = pose === 2 ? -0.18 : 0.42;
    const headX = cx + lean * 28 * s;
    const headY = footY - 178 * s;
    const neckX = headX - lean * 4 * s, neckY = headY + 22 * s;
    const shX = neckX, shY = neckY + 8 * s;
    const hipX = cx - lean * 14 * s, hipY = footY - 82 * s;

    // 1. Crisp expressive dark silhouette (sculpted limbs, fluttery oversized t-shirt, shorts & hair!)
    brush.wash(darkCol, 248);

    // Expressive head + tousled childhood hair (kid 2 gets flying twin pigtails!)
    brush.circle(headX, headY, 21 * s, 0.2);
    if (pose === 1) {
      // Wind-blown ponytail streaming left behind head
      polyShape([
        [headX - 18 * s, headY - 6 * s], [headX - 44 * s, headY - 18 * s],
        [headX - 50 * s, headY + 2 * s], [headX - 20 * s, headY + 8 * s]
      ], 0.35);
    } else {
      // Tousled spiky 90s boy hair silhouette
      polyShape([
        [headX - 22 * s, headY - 4 * s], [headX - 14 * s, headY - 26 * s],
        [headX + 8 * s, headY - 26 * s], [headX + 24 * s, headY - 12 * s], [headX + 20 * s, headY]
      ], 0.25);
    }

    // Neck & billowing oversized childhood t-shirt
    polyShape(limbPoly([neckX, headY + 12 * s], [shX, shY + 6 * s], 7 * s, 9 * s));
    polyShape([
      [shX - 25 * s, shY], [shX + 24 * s, shY + 2 * s],
      [hipX + 26 * s, hipY + 8 * s], [hipX - 32 * s, hipY + 12 * s]
    ], 0.22);

    // Flared running shorts
    polyShape([
      [hipX - 27 * s, hipY], [hipX + 24 * s, hipY],
      [hipX + 36 * s, hipY + 34 * s], [hipX + 5 * s, hipY + 28 * s],
      [hipX - 30 * s, hipY + 38 * s]
    ], 0.12);

    // Sculpted bent-elbow outstretched arms (tapered upper arm + forearm + open hand!)
    let lElb, lHand, rElb, rHand;
    if (pose === 0) {
      // Hero center kid: full airplane arms flung wide into the clouds!
      lElb = [shX - 54 * s, shY - 10 * s]; lHand = [shX - 102 * s, shY - 36 * s];
      rElb = [shX + 56 * s, shY - 14 * s]; rHand = [shX + 106 * s, shY - 44 * s];
    } else if (pose === 1) {
      // Left kid: charging forward, one arm reaching ahead into the vapor!
      lElb = [shX - 44 * s, shY + 24 * s]; lHand = [shX - 78 * s, shY + 4 * s];
      rElb = [shX + 48 * s, shY - 8 * s]; rHand = [shX + 84 * s, shY - 46 * s];
    } else {
      // Right kid: both arms thrown skyward cheering in the mist!
      lElb = [shX - 42 * s, shY - 26 * s]; lHand = [shX - 64 * s, shY - 76 * s];
      rElb = [shX + 44 * s, shY - 28 * s]; rHand = [shX + 66 * s, shY - 74 * s];
    }
    polyShape(limbPoly([shX - 20 * s, shY + 6 * s], lElb, 10 * s, 7.5 * s));
    polyShape(limbPoly(lElb, lHand, 7.2 * s, 5.2 * s));
    brush.circle(lHand[0], lHand[1], 6.5 * s, 0.25);

    polyShape(limbPoly([shX + 20 * s, shY + 6 * s], rElb, 10 * s, 7.5 * s));
    polyShape(limbPoly(rElb, rHand, 7.2 * s, 5.2 * s));
    brush.circle(rHand[0], rHand[1], 6.5 * s, 0.25);

    // Dynamic mid-stride bent-knee legs + flying rubber slippers!
    const lKnee = [hipX - 36 * s, hipY + 52 * s], lFoot = [hipX - 78 * s, footY - 16 * s];
    const rKnee = [hipX + 34 * s, hipY + 48 * s], rFoot = [hipX + 54 * s, footY + 2 * s];
    polyShape(limbPoly([hipX - 14 * s, hipY + 22 * s], lKnee, 12 * s, 8.5 * s));
    polyShape(limbPoly(lKnee, lFoot, 8.2 * s, 6.0 * s));
    polyShape(limbPoly([hipX + 14 * s, hipY + 22 * s], rKnee, 12 * s, 8.5 * s));
    polyShape(limbPoly(rKnee, rFoot, 8.2 * s, 6.0 * s));
    // Slipper silhouettes
    polyShape([[lFoot[0] - 8 * s, lFoot[1] - 4 * s], [lFoot[0] + 14 * s, lFoot[1] + 6 * s], [lFoot[0] + 10 * s, lFoot[1] + 14 * s], [lFoot[0] - 12 * s, lFoot[1] + 4 * s]]);
    polyShape([[rFoot[0] - 6 * s, rFoot[1] - 4 * s], [rFoot[0] + 22 * s, rFoot[1] - 2 * s], [rFoot[0] + 20 * s, rFoot[1] + 8 * s], [rFoot[0] - 8 * s, rFoot[1] + 6 * s]]);
    brush.noWash();

    // 2. Blazing late-afternoon golden-amber rim light along sun-facing left edge!
    brush.set("HB", rimCol, 1.55 * s);
    brush.spline([[headX - 10 * s, headY - 22 * s], [headX - 22 * s, headY - 2 * s], [shX - 25 * s, shY + 18 * s], [hipX - 32 * s, hipY + 12 * s]], 0.45);
    brush.line(shX - 20 * s, shY - 2 * s, lElb[0], lElb[1] - 6 * s);
    brush.line(lElb[0], lElb[1] - 6 * s, lHand[0], lHand[1] - 4 * s);
    brush.line(hipX - 24 * s, hipY + 26 * s, lKnee[0] - 6 * s, lKnee[1]);
  }

  // Authentic Municipal Dengue Fogger Uncle walking briskly with thermal fogging lance!
  function drawFoggerUncle(ux, uy) {
    resetState();
    const dark = "#2A343B";
    const mid = "#3F4D56";

    brush.wash(dark, 248);
    // Head + brimmed municipal visor cap + respirator chin contour
    brush.circle(ux + 4, uy - 246, 20, 0.2);
    polyShape([[ux - 16, uy - 258], [ux + 20, uy - 264], [ux + 46, uy - 248], [ux + 18, uy - 242]]);
    polyShape([[ux + 12, uy - 242], [ux + 28, uy - 236], [ux + 24, uy - 226], [ux + 8, uy - 230]]);

    // Cylindrical silver/olive chemical backpack tank strapped to back
    brush.wash(mid, 245);
    polyShape([[ux - 54, uy - 216], [ux - 18, uy - 220], [ux - 14, uy - 126], [ux - 50, uy - 120]], 0.18);
    brush.wash(dark, 248);

    // Leaning work-jacket torso
    polyShape([
      [ux - 24, uy - 222], [ux + 24, uy - 212],
      [ux + 26, uy - 108], [ux - 28, uy - 104]
    ], 0.18);

    // Brisk striding legs + knee-high municipal rubber Wellington boots!
    const bKnee = [ux - 16, uy - 54], bFoot = [ux - 42, uy];
    const fKnee = [ux + 22, uy - 56], fFoot = [ux + 44, uy + 2];
    polyShape(limbPoly([ux - 14, uy - 108], bKnee, 14, 11));
    polyShape(limbPoly(bKnee, bFoot, 11, 10));
    polyShape([[bFoot[0] - 10, bFoot[1] - 4], [bFoot[0] + 28, bFoot[1] - 2], [bFoot[0] + 28, bFoot[1] + 10], [bFoot[0] - 12, bFoot[1] + 10]]);

    polyShape(limbPoly([ux + 12, uy - 108], fKnee, 14, 11));
    polyShape(limbPoly(fKnee, fFoot, 11, 10));
    polyShape([[fFoot[0] - 10, fFoot[1] - 4], [fFoot[0] + 30, fFoot[1] - 2], [fFoot[0] + 30, fFoot[1] + 10], [fFoot[0] - 12, fFoot[1] + 10]]);

    // Bent arms cradling the iconic Malaysian pulse-jet thermal fogger!
    const elbow = [ux + 14, uy - 156], hand = [ux + 54, uy - 154];
    polyShape(limbPoly([ux + 10, uy - 204], elbow, 11, 8.5));
    polyShape(limbPoly(elbow, hand, 8.5, 7));

    // Clean sleek metal thermal fogging engine body + long flared nozzle barrel (ZERO muddy blobs!)
    polyShape([[ux + 22, uy - 170], [ux + 88, uy - 175], [ux + 88, uy - 144], [ux + 22, uy - 142]]);
    // Long steel exhaust/fogger lance extending straight forward!
    polyShape([[ux + 86, uy - 164], [ux + 196, uy - 172], [ux + 198, uy - 158], [ux + 86, uy - 154]]);
    // Flared nozzle muzzle
    polyShape([[ux + 192, uy - 176], [ux + 210, uy - 180], [ux + 210, uy - 154], [ux + 192, uy - 156]]);
    brush.noWash();

    // Warm golden-amber backlight catching his visor, backpack tank, boots & gleaming fogger barrel!
    brush.set("HB", "#F6C262", 1.5);
    brush.spline([[ux - 14, uy - 260], [ux - 54, uy - 216], [ux - 50, uy - 120]], 0.45);
    brush.line(ux + 88, uy - 166, ux + 206, uy - 176);
    // Warm orange combustion glint right inside muzzle jet!
    billowCloud(ux + 218, uy - 168, 28, 20, "#F4A442", 165, 0.48);
    billowCloud(ux + 235, uy - 168, 42, 28, "#FFF8E4", 215, 0.55);
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(4249);
    noiseSeed(4249);
    background("#ECEBE3");

    // 1. SEAMLESS WET-IN-WET MISTY SKY-TO-ROAD GROUND (Zero hard horizontal bands!)
    resetState();
    const gradCols = [
      { y: -20, h: 250, col: "#EBE6D8", a: 185 },
      { y: 120, h: 260, col: "#E2E2D6", a: 150 },
      { y: 270, h: 280, col: "#D0D7CE", a: 145 },
      { y: 440, h: 280, col: "#BDC7C0", a: 145 },
      { y: 600, h: 290, col: "#A6B4AE", a: 155 },
      { y: 760, h: 300, col: "#859490", a: 175 },
      { y: 940, h: 290, col: "#6E7D7B", a: 195 }
    ];
    for (const g of gradCols) {
      brush.fill(g.col, g.a);
      brush.fillBleed(0.68, "out");
      brush.fillTexture(0.42, 0.22);
      brush.rect(-40, g.y, 1280, g.h, "corner");
      brush.noFill();
    }

    // 2. RADIANT LATE-AFTERNOON GOLDEN-HOUR GOD-RAYS SLICING THROUGH THE SMOKE!
    resetState();
    const rays = [
      [[25, -30], [315, -30], [935, 1020], [495, 1060]],
      [[205, -30], [485, -30], [1185, 910], [785, 980]],
      [[-40, 85], [195, -20], [635, 1090], [195, 1110]]
    ];
    for (const r of rays) {
      brush.wash("#F5C468", 38);
      polyShape(r);
    }
    brush.noWash();
    // Luminous rust-amber & honey-gold sunbreak heart behind the terrace roofs & fogger plume!
    billowCloud(265, 345, 320, 225, "#F6C868", 125, 0.72);
    billowCloud(425, 515, 295, 200, "#E8A24A", 120, 0.75);
    billowCloud(515, 585, 245, 165, "#C96A3A", 92, 0.72);
    billowCloud(205, 275, 200, 140, "#FFF2C4", 138, 0.75);

    // 3. GLOWING MALAYSIAN TAMAN TERRACE HOUSES, SHUTTERING SILHOUETTES & PALMS!
    resetState();
    const houses = [
      { x: -12, w: 238, roofY: 312, eaveY: 425, wall: "#E4D7BE", roof: "#B56A48" },
      { x: 226, w: 228, roofY: 340, eaveY: 444, wall: "#D7DBD0", roof: "#A8664A" },
      { x: 454, w: 218, roofY: 368, eaveY: 462, wall: "#E0D4BC", roof: "#9E664E" },
      { x: 672, w: 208, roofY: 394, eaveY: 478, wall: "#CFD6CE", roof: "#8C6858" },
      { x: 880, w: 332, roofY: 416, eaveY: 492, wall: "#C8D0C8", roof: "#7E6A60" }
    ];
    for (let hi = 0; hi < houses.length; hi++) {
      const h = houses[hi];
      // Warm sunlit terracotta terrace roofs glowing romantically through the golden smoke!
      brush.fill(h.roof, 118 - hi * 12);
      brush.fillBleed(0.32, "out");
      polyShape([[h.x, h.eaveY], [h.x + 26, h.roofY], [h.x + h.w - 18, h.roofY + 8], [h.x + h.w, h.eaveY]]);
      // Pastel link-house stucco facade dissolving gently downward into mist
      brush.fill(h.wall, 118 - hi * 8);
      brush.fillBleed(0.35, "out");
      brush.rect(h.x + 6, h.eaveY, h.w - 12, 250, "corner");
      brush.noFill();

      // Crisp evocative HB/2H graphite terrace architecture: eaves, roof ridges, louvered windows & car porch!
      brush.set("HB", "#5E6862", 0.95 - hi * 0.1);
      brush.line(h.x, h.eaveY, h.x + h.w, h.eaveY);
      brush.line(h.x + 26, h.roofY, h.x + h.w - 18, h.roofY + 8);
      brush.line(h.x, h.eaveY, h.x + 26, h.roofY);
      brush.line(h.x + 6, h.eaveY, h.x + 6, h.eaveY + 198);

      // Golden sunlight rim glint along sunlit terracotta roof crest!
      if (hi < 3) {
        brush.set("2H", "#FCE096", 1.1);
        brush.line(h.x + 28, h.roofY - 2, h.x + h.w - 20, h.roofY + 6);
      }

      // Upstairs Malaysian louvered window (plus hurried silhouette shutting window in house #1 & #2!)
      const wy = h.eaveY + 24, wx = h.x + h.w * 0.24;
      brush.set("HB", "#545E58", 0.9);
      brush.rect(wx, wy, 58, 66, "corner");
      for (let ly = wy + 12; ly < wy + 62; ly += 12) brush.line(wx + 2, ly, wx + 56, ly);
      if (hi === 0 || hi === 1) {
        // Hurried mum silhouette leaning to yank louvers shut!
        brush.wash("#4F5854", 115);
        brush.circle(wx + 28, wy + 24, 9, 0.25);
        polyShape([[wx + 16, wy + 34], [wx + 42, wy + 34], [wx + 46, wy + 64], [wx + 12, wy + 64]]);
        brush.noWash();
      }
      // Terrace porch awning & low concrete gate wall
      brush.set("2H", "#5E6964", 0.85);
      brush.line(h.x + 8, h.eaveY + 118, h.x + h.w - 8, h.eaveY + 132);
      brush.line(h.x + 8, h.eaveY + 178, h.x + h.w - 8, h.eaveY + 178);
    }

    // Lush swaying evening palms rising behind the terrace roofs
    for (const [px, py, ph] of [[142, 392, 205], [562, 415, 185], [940, 434, 210], [1085, 448, 175]]) {
      const topX = px + random(-14, 18), topY = py - ph;
      brush.set("HB", "#4E5F52", 1.15);
      brush.spline([[px, py + 24], [px + 6, py - ph * 0.5], [topX, topY]], 0.5);
      for (let a = -162; a <= 34; a += 30) {
        const fl = random(68, 104);
        brush.spline([
          [topX, topY],
          [topX + cos(a) * fl * 0.52, topY + sin(a) * fl * 0.40 - 16],
          [topX + cos(a) * fl, topY + sin(a) * fl * 0.65 + 18]
        ], 0.6);
      }
    }
    // Taman timber utility pole & sagging powerlines
    brush.set("2H", "#5D6864", 0.88);
    brush.line(1018, 178, 1024, 695);
    brush.line(984, 218, 1052, 218);
    brush.set("2H", "#798580", 0.55);
    brush.spline([[0, 172], [490, 245], [1018, 218]], 0.5);
    brush.spline([[0, 202], [490, 272], [1018, 234]], 0.5);

    // 4. TAMAN ASPHALT ROAD & CONCRETE KERB
    resetState();
    brush.fill("#566672", 142);
    brush.fillBleed(0.45, "out");
    polyShape([[-20, 745], [1220, 700], [1220, 1220], [-20, 1220]]);
    brush.fill("#C96A3A", 54);
    brush.fillBleed(0.62, "out");
    polyShape([[120, 865], [920, 830], [1000, 1140], [95, 1155]]);
    brush.noFill();
    brush.set("2H", "#566360", 0.92);
    brush.line(0, 745, 1200, 702);
    brush.line(0, 768, 1200, 725);

    // 5. HERO MUNICIPAL DENGUE FOGGER UNCLE SPEWING ROARING WHITE VAPOR CONE!
    drawFoggerUncle(206, 888);

    // 6. MASSIVE BILLOWING OPAQUE CREAMY-WHITE FOGGING SMOKE PLUME (Mid-layer)
    const backPlume = [
      { x: 455, y: 712, rx: 98, ry: 72, c: "#FDFBF5", a: 232 },
      { x: 575, y: 688, rx: 175, ry: 128, c: "#F8F4EC", a: 215 },
      { x: 725, y: 655, rx: 235, ry: 174, c: "#F4F0E5", a: 202 },
      { x: 905, y: 625, rx: 260, ry: 192, c: "#EEEDE3", a: 188 },
      { x: 1080, y: 605, rx: 218, ry: 182, c: "#E5E7DF", a: 178 },
      { x: 625, y: 782, rx: 225, ry: 128, c: "#FAF6EE", a: 202 },
      { x: 850, y: 792, rx: 265, ry: 145, c: "#F2EDE2", a: 190 }
    ];
    for (const p of backPlume) billowCloud(p.x, p.y, p.rx, p.ry, p.c, p.a, 0.66);
    // Warm sunlit golden crests curling along top edges of the billowing smoke!
    billowCloud(528, 572, 198, 92, "#F7C86C", 92, 0.72);
    billowCloud(748, 524, 222, 98, "#E8A24A", 68, 0.75);

    // 7. THREE JOYFUL, LIFELIKE BACKLIT MALAYSIAN KIDS DASHING HEADLONG INTO THE SMOKE!
    drawJoyfulKid(565, 932, 0.94, 1, "#2A3630", "#F8CE78");
    drawJoyfulKid(765, 982, 1.18, 0, "#212A25", "#F6BC5A");
    drawJoyfulKid(982, 945, 1.02, 2, "#313E37", "#F8CE78");

    // 8. FOREGROUND TRANSLUCENT SMOKE PUFFS CURLING AROUND LOWER LEGS & ANKLES
    const lowPuffs = [
      { x: 460, y: 948, rx: 142, ry: 68, c: "#FAF6EE", a: 142 },
      { x: 678, y: 1008, rx: 172, ry: 74, c: "#F4F0E5", a: 145 },
      { x: 912, y: 988, rx: 192, ry: 78, c: "#F8F4EC", a: 140 },
      { x: 1098, y: 940, rx: 162, ry: 88, c: "#ECECE3", a: 142 },
      { x: 780, y: 1088, rx: 280, ry: 90, c: "#EEEAE0", a: 122 }
    ];
    for (const fp of lowPuffs) billowCloud(fp.x, fp.y, fp.rx, fp.ry, fp.c, fp.a, 0.76);

    // 9. HELD-BREATH FINE SPRAY MIST & BACKLIT GOLDEN VAPOR SPECKLES (Ref 015.js!)
    resetState();
    brush.set("spray", "#FDFBF5", 1.5);
    for (let i = 0; i < 48; i++) {
      const x = random(310, 1180), y = random(475, 1040);
      brush.line(x, y, x + random(45, 130), y + random(-14, 14));
    }
    brush.set("spray", "#F6C876", 1.15);
    for (let i = 0; i < 36; i++) {
      const x = random(150, 860), y = random(260, 810);
      brush.line(x, y, x + random(35, 95), y + random(-10, 22));
    }

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
