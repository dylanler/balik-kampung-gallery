// Scene 060: Piling Durian at a Roadside Bamboo Stall (Gerai Durian Tepi Jalan Malam)
// Style: Cracked-Geode Granulating Mineral Wash (ref 095)
(function () {
  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);
  }

  // Natural slightly cleft/heart-oval split Malaysian durian silhouette (not a mechanical circle!)
  function durianContour(cx, cy, rx, ry, n = 56, wobble = 0.08, seedOff = 0) {
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 360;
      // Subtle top-stem and bottom-split natural durian cleft indentations!
      const cleftTop = Math.exp(-Math.pow((a - 270) / 26, 2)) * 0.075;
      const cleftBot = Math.exp(-Math.pow((a - 90) / 28, 2)) * 0.065;
      // Organic botanical asymmetry
      const org = 1 + (noise(cos(a) * 1.6 + seedOff, sin(a) * 1.6 + seedOff) - 0.5) * wobble - cleftTop - cleftBot;
      pts.push([cx + cos(a) * rx * org, cy + sin(a) * ry * org]);
    }
    return pts;
  }

  function drawPoly(pts, curv = 0.28) {
    brush.beginShape(curv);
    for (const p of pts) brush.vertex(p[0], p[1]);
    brush.endShape(CLOSE);
  }

  function drawCustardLobe(cx, cy, rx, ry, angDeg) {
    // Luscious, deeply rich Musang King butter-yellow durian custard pod in granulating mineral glazes!
    push();
    translate(cx, cy);
    rotate(angDeg);

    // Recessed warm shadow cushion inside the creamy velvet durian chamber
    brush.noStroke();
    brush.fill("#A65C14", 155);
    brush.fillBleed(0.22, "out");
    brush.fillTexture(0.68, 0.46);
    drawPoly(durianContour(6, 8, rx * 1.06, ry * 1.06, 28, 0.14, cx), 0.45);

    // Rich Musang King saffron-orange base custard body
    brush.fill("#E69618", 215);
    brush.fillBleed(0.2, "out");
    brush.fillTexture(0.72, 0.48);
    const bodyPts = durianContour(0, 0, rx, ry, 28, 0.12, cy);
    drawPoly(bodyPts, 0.45);

    // Glowing intense butter-yellow Musang King gold dome!
    brush.fill("#F7C828", 232);
    brush.fillBleed(0.18, "in");
    brush.fillTexture(0.58, 0.38);
    drawPoly(durianContour(-rx * 0.08, -ry * 0.08, rx * 0.84, ry * 0.82, 24, 0.1, cx + cy), 0.45);

    // Silky luminous cream-gold highlight sheen catching the bare stall bulb!
    brush.fill("#FFF094", 205);
    brush.fillBleed(0.15, "in");
    brush.fillTexture(0.32, 0.2);
    brush.circle(-rx * 0.22, -ry * 0.22, Math.min(rx, ry) * 0.45, 0.16);
    brush.noFill();

    // Organic silky wrinkled durian membrane folds & 2B mineral contour echoes
    brush.set("2B", "#A85E12", 0.72);
    brush.spline([
      [-rx * 0.62, -ry * 0.12],
      [-rx * 0.16, -ry * 0.36],
      [rx * 0.34, -ry * 0.24],
      [rx * 0.64, ry * 0.06]
    ], 0.52);
    brush.spline([
      [-rx * 0.48, ry * 0.24],
      [0, ry * 0.38],
      [rx * 0.5, ry * 0.18]
    ], 0.52);
    brush.set("pen", "#7D440E", 0.62);
    drawPoly(bodyPts, 0.45);
    pop();
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(60950);
    noiseSeed(60950);

    const GROUND = "#E8E0D8";
    const HUSK_DK = "#283E1E";
    const HUSK_OLIVE = "#4A7038";
    const HUSK_BRN = "#6B683A";
    const RIND = "#8A7F73";
    const PITH = "#F6F3EE";
    const GOLD = "#F4C430";
    const AMBER = "#D98E32";
    const TABLE_RED = "#C93632";
    const NIGHT = "#1B241E";

    background(GROUND);

    // 1. ROADSIDE NIGHT-STALL MINERAL WASH ATMOSPHERE (BAMBOO CANOPY + RED TABLE)
    brush.noStroke();
    brush.fillBleed(0.44, "out");
    brush.fillTexture(0.68, 0.38);

    // Deep nighttime emerald kampung canopy wash framing top edges
    brush.fill(NIGHT, 95);
    drawPoly([[-20, -20], [1220, -20], [1220, 268], [940, 205], [600, 178], [260, 208], [-20, 272]], 0.3);
    brush.fill("#2E4432", 68);
    brush.circle(135, 118, 250, 0.28);
    brush.circle(1065, 118, 250, 0.28);

    // Soft nocturnal silhouettes of piled roadside durians in upper-left & upper-right shadows
    brush.fill("#364E2E", 58);
    brush.circle(124, 245, 76, 0.25);
    brush.circle(210, 224, 62, 0.25);
    brush.circle(1078, 248, 78, 0.25);
    brush.circle(992, 222, 64, 0.25);

    // Soft red-clothed folding roadside table wash along bottom edge
    brush.fill(TABLE_RED, 68);
    drawPoly([[-20, 1005], [1220, 1002], [1220, 1220], [-20, 1220]], 0.2);
    brush.noFill();

    // Segmented roadside BAMBOO STALL POLE & glowing warm bare bulbs overhead!
    brush.noStroke();
    brush.wash("#8C6F48", 215);
    brush.rect(36, 102, 1128, 16);
    brush.wash("#BFA072", 180);
    brush.rect(36, 102, 1128, 6);
    brush.noWash();
    brush.set("pen", "#3E2E1C", 0.85);
    brush.line(36, 102, 1164, 102);
    brush.line(36, 118, 1164, 118);
    // Bamboo segment nodes
    for (let x = 180; x < 1080; x += 210) {
      brush.set("pen", "#3E2E1C", 1.3);
      brush.line(x, 100, x, 120);
      brush.set("2B", "#DFC69C", 0.9);
      brush.line(x + 4, 101, x + 4, 119);
    }

    for (const [bx, by] of [[212, 152], [600, 138], [988, 152]]) {
      brush.set("pen", "#2A241E", 0.78);
      brush.line(bx, 118, bx, by - 14);
      brush.noStroke();
      brush.fillBleed(0.42, "out");
      brush.fillTexture(0.32, 0.2);
      brush.fill(AMBER, 68);
      brush.circle(bx, by, 76, 0.2);
      brush.fill(GOLD, 95);
      brush.circle(bx, by, 38, 0.14);
      brush.noFill();
      brush.wash("#FFFCEB", 248);
      brush.circle(bx, by, 14, 0.05);
      brush.noWash();
    }

    // 2. MONUMENTAL CRACKED-OPEN MUSANG KING DURIAN GEODE! (CENTERED (600, 636))
    const CX = 600;
    const CY = 636;
    const RX = 438;
    const RY = 468; // Slightly tall organic durian oval!

    // Soft mineral drop shadow pooling under the heavy thorny husk
    brush.noStroke();
    brush.fill("#584F45", 82);
    brush.fillBleed(0.36, "out");
    brush.fillTexture(0.72, 0.48);
    drawPoly(durianContour(CX + 18, CY + 24, RX + 32, RY + 24, 44, 0.09, 3), 0.32);
    brush.noFill();

    // TWO ORGANIC OVERLAPPING RINGS OF VARIED PYRAMIDAL DURIAN THORNS!
    const outerPts = durianContour(CX, CY, RX * 0.95, RY * 0.95, 40, 0.09, 1.2);
    // Back/outer jagged thorn row (organic varied lengths, tilts & earthy olive/brown tones!)
    for (let i = 0; i < outerPts.length; i++) {
      const p1 = outerPts[i];
      const p2 = outerPts[(i + 1) % outerPts.length];
      const mx = (p1[0] + p2[0]) * 0.5;
      const my = (p1[1] + p2[1]) * 0.5;
      const ang = atan2(my - CY, mx - CX) + random(-7, 7);
      const len = random(38, 82) * (0.75 + 0.35 * noise(i * 0.6));
      const tip = [mx + cos(ang) * len, my + sin(ang) * len];
      const ridge = [lerp(mx, tip[0], 0.22), lerp(my, tip[1], 0.22)];

      // Granulating watercolor thorn fill + crisp faceted pen planes
      brush.noStroke();
      brush.wash(random([HUSK_OLIVE, HUSK_BRN, "#567C3E", "#3F6030"]), 232);
      drawPoly([p1, tip, ridge], 0);
      brush.wash(HUSK_DK, 232);
      drawPoly([ridge, tip, p2], 0);
      // Warm browned thorn tip patina (real Malaysian durian!)
      brush.wash("#6E5834", 190);
      drawPoly([lerpPt(p1, tip, 0.65), tip, lerpPt(p2, tip, 0.65)], 0);
      brush.noWash();

      brush.set("pen", "#1F2D19", 0.85);
      brush.line(p1[0], p1[1], tip[0], tip[1]);
      brush.line(tip[0], tip[1], p2[0], p2[1]);
      brush.set("pen", "#829E5E", 0.55);
      brush.line(ridge[0], ridge[1], tip[0], tip[1]);
    }

    function lerpPt(a, b, t) {
      return [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
    }

    // 3. GRANULATING CONCENTRIC GEODE HUSK & FIBROUS PITH BANDS (REF 095 SIGNATURE!)
    brush.noStroke();
    // Band 1: Outer olive-green mineral rind
    brush.fill(HUSK_OLIVE, 198);
    brush.fillBleed(0.32, "out");
    brush.fillTexture(0.78, 0.52);
    drawPoly(durianContour(CX, CY, RX * 0.96, RY * 0.96, 48, 0.09, 1.2), 0.35);

    // Band 2: Earthy grey-brown weathered rind mineral band
    brush.fill(RIND, 138);
    brush.fillBleed(0.28, "out");
    brush.fillTexture(0.76, 0.5);
    drawPoly(durianContour(CX, CY, RX * 0.88, RY * 0.88, 46, 0.085, 2.5), 0.35);

    // Band 3: Pale sage inner husk ring
    brush.fill("#B8C6A0", 172);
    brush.fillBleed(0.25, "out");
    brush.fillTexture(0.68, 0.45);
    drawPoly(durianContour(CX, CY, RX * 0.82, RY * 0.82, 46, 0.08, 4.1), 0.35);

    // Band 4: Thick creamy fibrous pith wall pooling softly at every ring boundary!
    brush.fill("#E5DEC9", 218);
    brush.fillBleed(0.22, "in");
    brush.fillTexture(0.64, 0.42);
    drawPoly(durianContour(CX, CY, RX * 0.75, RY * 0.75, 44, 0.075, 5.7), 0.35);

    // Band 5: Velvet milky-white inner durian cavity
    brush.fill(PITH, 242);
    brush.fillBleed(0.18, "in");
    brush.fillTexture(0.45, 0.28);
    drawPoly(durianContour(CX, CY, RX * 0.66, RY * 0.66, 44, 0.07, 7.3), 0.35);

    // Warm golden glow radiating inside the hollow cavity from the rich custard pods!
    brush.fill("#F4DF9B", 112);
    brush.fillBleed(0.3, "out");
    brush.fillTexture(0.42, 0.24);
    brush.circle(CX, CY, 255, 0.16);
    brush.noFill();

    // 4. FINE 2B TOPOGRAPHIC GEODE CONTOUR RINGS ECHOING EVERY MINERAL LAYER!
    const ringScales = [0.94, 0.88, 0.82, 0.76, 0.71, 0.66];
    const ringCols = ["#364A2B", "#5A6248", "#7C7868", "#A09888", "#B4AC9C", "#C2B8A6"];
    for (let i = 0; i < ringScales.length; i++) {
      brush.noFill(); brush.noWash();
      brush.set("2B", ringCols[i], 0.72);
      drawPoly(durianContour(CX + random(-3, 3), CY + random(-3, 3), RX * ringScales[i], RY * ringScales[i], 46, 0.075, 1.2 + i * 1.1), 0.35);
    }

    // 5. ORGANIC CURVING VELVET-WHITE CARPEL POCKETS (NOT STRAIGHT WHEEL SPOKES!)
    // Softly recessed beige-cream hollow chambers cradling each golden Musang King pod
    const lobeAngles = [-54, 18, 90, 162, 234];
    for (let i = 0; i < lobeAngles.length; i++) {
      const a = lobeAngles[i];
      const hx = CX + cos(a) * 164;
      const hy = CY + sin(a) * 172;
      brush.noStroke();
      brush.fill("#DFD6C4", 165);
      brush.fillBleed(0.2, "out");
      brush.fillTexture(0.55, 0.35);
      push();
      translate(hx, hy);
      rotate(a + 90);
      drawPoly(durianContour(0, 0, 124, 86, 24, 0.14, i * 3.1), 0.42);
      pop();
      brush.noFill();
    }

    // Organic gently curved cream fibrous ridges separating the 5 chambers
    const ridgeAngles = [-90, -18, 54, 126, 198];
    for (let i = 0; i < ridgeAngles.length; i++) {
      const a = ridgeAngles[i];
      const p0 = [CX, CY];
      const p1 = [CX + cos(a + 4) * RX * 0.34, CY + sin(a + 4) * RY * 0.34];
      const p2 = [CX + cos(a - 3) * RX * 0.65, CY + sin(a - 3) * RY * 0.65];
      brush.noFill();
      brush.set("2B", "#B8AE9A", 1.15);
      brush.spline([p0, p1, p2], 0.55);
      brush.set("2B", "#EFE8DA", 2.2);
      brush.spline([[p0[0] + 2, p0[1] + 2], [p1[0] + 2, p1[1] + 2], [p2[0] + 2, p2[1] + 2]], 0.55);
    }

    // 6. GLOWING HOLLOW CORE: 5 LUSCIOUS PLUMP MUSANG KING CUSTARD PODS!
    for (let i = 0; i < lobeAngles.length; i++) {
      const a = lobeAngles[i];
      const lx = CX + cos(a) * 160;
      const ly = CY + sin(a) * 168;
      drawCustardLobe(lx, ly, 114, 78, a + 90 + random(-6, 6));
      // Secondary tucked baby custard pod inside 3 rich chambers
      if (i === 0 || i === 2 || i === 4) {
        const lx2 = CX + cos(a + 14) * 230;
        const ly2 = CY + sin(a + 14) * 238;
        drawCustardLobe(lx2, ly2, 56, 40, a + 76);
      }
    }

    // Soft organic fibrous star pith knot at very center
    brush.noStroke();
    brush.fill("#F2EBE0", 230);
    brush.fillBleed(0.18, "out");
    brush.fillTexture(0.45, 0.25);
    brush.circle(CX, CY, 34, 0.22);
    brush.noFill();
    brush.set("2B", "#A69B88", 0.72);
    brush.circle(CX, CY, 32, 0.22);

    // 7. CRYSTALLINE MINERAL SPARKLE LINES + ORGANICALLY PAINTED ROADSIDE PARANG CLEAVER
    brush.set("pen", "#8C5214", 0.65);
    for (let i = 0; i < 18; i++) {
      const a = random(360), r = random(85, 255);
      brush.flowLine(CX + cos(a) * r, CY + sin(a) * r * 1.04, random(18, 42), a + 90);
    }

    // Heavy durian stall parang cleaver painted organically in mineral watercolor & 2B/pen!
    push();
    translate(1038, 1082);
    rotate(-34);
    brush.noStroke();
    brush.fill("#2E363B", 210);
    brush.fillBleed(0.14, "out");
    brush.fillTexture(0.65, 0.4);
    drawPoly([[-168, -26], [24, -14], [24, 24], [-152, 34]], 0.1);
    brush.fill("#BFC8CE", 175);
    drawPoly([[-162, 18], [22, 15], [22, 24], [-152, 34]], 0.08);
    brush.fill("#6E3E22", 225);
    drawPoly([[24, -12], [136, -16], [140, 20], [24, 22]], 0.1);
    brush.noFill();
    brush.set("2B", NIGHT, 1.05);
    drawPoly([[-168, -26], [24, -14], [24, 24], [-152, 34]], 0.1);
    drawPoly([[24, -12], [136, -16], [140, 20], [24, 22]], 0.1);
    pop();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
