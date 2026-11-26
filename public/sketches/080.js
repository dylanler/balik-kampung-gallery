(function () {
  // Scene 080 — Twin Towers From a Kampung Baru Porch
  // Style: Bleach-Bypass Metallic Skyline Panorama (crushed charcoal blacks + glaring metallic silver)

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);
  }

  function clearMedia() {
    brush.noStroke();
    brush.noFill();
    brush.noWash();
    brush.noHatch();
    brush.noMass();
    brush.noField();
    brush.noClip();
  }

  function contour(points, curv = 0) {
    brush.beginShape(curv);
    for (const p of points) brush.vertex(p[0], p[1]);
    brush.endShape(CLOSE);
  }

  function plane(points, col, opacity = 255, curv = 0) {
    clearMedia();
    brush.wash(col, opacity);
    contour(points, curv);
    brush.noWash();
  }

  function pigment(points, col, strength = 0.92, curv = 0) {
    clearMedia();
    brush.mass("charcoal", col, {
      precision: 0.65,
      strength,
      gradient: 0.12,
      outline: true,
    });
    contour(points, curv);
    brush.noMass();
  }

  function mixHex(a, b, t) {
    const x = parseInt(a.slice(1), 16);
    const y = parseInt(b.slice(1), 16);
    return (
      "#" +
      [16, 8, 0]
        .map((k) =>
          Math.round(lerp((x >> k) & 255, (y >> k) & 255, constrain(t, 0, 1)))
            .toString(16)
            .padStart(2, "0")
        )
        .join("")
    );
  }

  function ramp(colors, t) {
    const u = constrain(t, 0, 1) * (colors.length - 1);
    const k = min(floor(u), colors.length - 2);
    return mixHex(colors[k], colors[k + 1], u - k);
  }

  function softAmberGlow(cx, cy, maxR, peakAlpha = 140) {
    clearMedia();
    const rings = [1.0, 0.72, 0.48, 0.28, 0.14];
    const mults = [0.09, 0.15, 0.26, 0.48, 1.0];
    for (let i = 0; i < rings.length; i++) {
      brush.wash("#F2A842", peakAlpha * mults[i]);
      brush.circle(cx, cy, maxR * rings[i], 0.12);
    }
    brush.noWash();
  }

  function drawBleachBypassTwilightSky() {
    // Seamless 28-step desaturated silver-violet -> dusty dusk mauve -> tarnished silver-amber twilight gradient!
    const skyColors = [
      "#1E1E2C", "#29283B", "#3A394D", "#525761",
      "#6B7375", "#86777C", "#A4958A", "#C4B8A8",
    ];
    const steps = 28;
    for (let i = 0; i < steps; i++) {
      const y0 = lerp(52, 835, i / steps);
      const y1 = lerp(52, 835, (i + 1.05) / steps);
      plane([[0, y0], [1200, y0], [1200, y1], [0, y1]], ramp(skyColors, i / (steps - 1)));
    }

    // Subtle backlit bleach-bypass silver mist rising softly behind the Twin Towers (smooth concentric wash, zero box edge!)
    clearMedia();
    for (const [rx, ry, a] of [[310, 320, 12], [230, 260, 16], [155, 210, 22]]) {
      brush.wash("#DCE8F2", a);
      brush.beginShape(0);
      for (let ang = 0; ang < 360; ang += 15) {
        brush.vertex(600 + rx * cos(ang), 520 + ry * sin(ang));
      }
      brush.endShape(CLOSE);
    }
    brush.noWash();

    // Fine horizontal silver-emulsion cloud streaks across the metallic twilight sky
    brush.set("HB", "#8C9594", 0.14);
    for (let i = 0; i < 120; i++) {
      const y = random(68, 725);
      const x = random(-50, 1150);
      brush.line(x, y, x + random(28, 175), y + random(-1.4, 1.4));
    }
    brush.noStroke();
  }

  function drawPetronasTower(cx, baseY) {
    // Unmistakable stepped 88-story Petronas Twin Tower silhouette
    const tiers = [
      [baseY, 542, 55],
      [542, 412, 46],
      [412, 326, 37],
      [326, 258, 27],
      [258, 208, 17.5],
    ];

    for (let i = 0; i < tiers.length; i++) {
      const [yb, yt, hw] = tiers[i];
      // Core dark steel shaft
      plane([[cx - hw, yt], [cx + hw, yt], [cx + hw + 2, yb], [cx - hw - 2, yb]], "#242D31");
      // Cold brushed stainless mid-facet
      plane([[cx - hw + 2, yt], [cx + hw * 0.42, yt], [cx + hw * 0.45, yb], [cx - hw + 1, yb]], "#88979D");
      // Glaring blown-out burnt-in paper-white metallic specular highlight!
      plane([[cx - hw * 0.72, yt], [cx - hw * 0.06, yt], [cx - hw * 0.04, yb], [cx - hw * 0.72, yb]], "#DEEAF4");
      plane([[cx - hw * 0.48, yt], [cx - hw * 0.20, yt], [cx - hw * 0.18, yb], [cx - hw * 0.48, yb]], "#F9FDFF");
      // Crushed dark graphite shadow right flank
      plane([[cx + hw * 0.42, yt], [cx + hw, yt], [cx + hw + 2, yb], [cx + hw * 0.45, yb]], "#171E21");

      // Islamic 8-point star vertical fluted steel ribs
      clearMedia();
      for (const f of [-0.74, -0.44, -0.1, 0.22, 0.56]) {
        brush.set("2B", f > 0.2 ? "#101618" : "#566368", 0.34);
        brush.line(cx + hw * f, yt, cx + hw * f, yb);
      }

      // Crisp horizontal glowing stainless-steel ribbon floor bands
      const stepY = i < 2 ? 12 : 10;
      for (let y = yt + 6; y < yb - 4; y += stepY) {
        brush.set("HB", "#F2F8FC", 0.36);
        brush.line(cx - hw * 0.85, y, cx + hw * 0.36, y);
        brush.set("2B", "#141A1D", 0.42);
        brush.line(cx - hw, y + 4.5, cx + hw, y + 4.5);
      }

      // Stepped crown collar overhang
      plane([[cx - hw - 2.5, yt - 3], [cx + hw + 2.5, yt - 3], [cx + hw + 2.5, yt + 3], [cx - hw - 2.5, yt + 3]], "#EAF3F8");
      brush.set("2B", "#12181A", 0.52);
      brush.line(cx - hw - 2.5, yt + 3, cx + hw + 2.5, yt + 3);
      brush.noStroke();
    }

    // Tapered stainless-steel pinnacle spire & soaring needle tip
    plane([[cx - 17, 208], [cx, 128], [cx + 17, 208]], "#374348");
    plane([[cx - 15, 208], [cx, 130], [cx + 3, 208]], "#DEEAF4");
    plane([[cx - 7, 208], [cx, 135], [cx - 1, 208]], "#FFFFFF");

    clearMedia();
    brush.wash("#F7FBFF", 255);
    brush.circle(cx, 146, 5.5, 0.08);
    brush.noWash();
    brush.set("HB", "#F4FAFF", 1.05);
    brush.line(cx, 132, cx, 92);
    brush.set("2B", "#141B1E", 0.5);
    brush.line(cx + 1.5, 132, cx + 1.5, 96);
    brush.noStroke();
    brush.wash("#E84A3C", 230);
    brush.circle(cx, 92, 2.8, 0.1);
    brush.noWash();
  }

  function drawSkylineAndPetronasTowers() {
    // Authentic varied KLCC downtown skyline silhouettes (stepped crowns, angled Maxis Tower roof, spires!)
    const klTowers = [
      { x: 185, y: 582, w: 66, topType: "flat" },
      { x: 266, y: 534, w: 62, topType: "step" },
      { x: 344, y: 472, w: 70, topType: "slantL" }, // Menara Maxis-inspired diagonal crown!
      { x: 806, y: 486, w: 72, topType: "step" },
      { x: 896, y: 544, w: 64, topType: "spire" },
      { x: 976, y: 598, w: 74, topType: "slantR" },
    ];
    for (const b of klTowers) {
      const poly =
        b.topType === "slantL"
          ? [[b.x, b.y + 32], [b.x + b.w, b.y], [b.x + b.w, 845], [b.x, 845]]
          : b.topType === "slantR"
          ? [[b.x, b.y], [b.x + b.w, b.y + 28], [b.x + b.w, 845], [b.x, 845]]
          : [[b.x, b.y], [b.x + b.w, b.y], [b.x + b.w, 845], [b.x, 845]];

      plane(poly, "#394146", 230);
      // Lit left silver metallic edge
      plane([[b.x, b.topType === "slantL" ? b.y + 32 : b.y], [b.x + b.w * 0.36, b.topType === "slantL" ? b.y + 20 : b.y], [b.x + b.w * 0.36, 845], [b.x, 845]], "#6A767B", 185);
      if (b.topType === "step") {
        plane([[b.x + 12, b.y - 24], [b.x + b.w - 12, b.y - 24], [b.x + b.w - 12, b.y], [b.x + 12, b.y]], "#4A5459", 230);
      } else if (b.topType === "spire") {
        brush.set("HB", "#8C989E", 0.7);
        brush.line(b.x + b.w * 0.5, b.y, b.x + b.w * 0.5, b.y - 46);
      }
      brush.set("HB", "#D4DFE4", 0.28);
      for (let y = b.y + 36; y < 785; y += 16) {
        if ((y + b.x) % 3 === 0) continue;
        brush.line(b.x + 6, y, b.x + b.w - 8, y);
      }
      brush.noStroke();
    }

    // HERO PETRONAS TWIN TOWERS
    const t1X = 506, t2X = 694, baseY = 855;
    drawPetronasTower(t1X, baseY);
    drawPetronasTower(t2X, baseY);

    // Luminous Double-Decker Skybridge & Crisp Diagonal V-Struts!
    const sbY = 472;
    clearMedia();
    brush.set("2B", "#161E20", 2.1);
    brush.line(t1X + 45, sbY + 96, 600, sbY + 18);
    brush.line(t2X - 45, sbY + 96, 600, sbY + 18);
    brush.set("HB", "#E2EEF6", 0.9);
    brush.line(t1X + 45, sbY + 94, 600, sbY + 16);
    brush.line(t2X - 45, sbY + 94, 600, sbY + 16);

    plane([[t1X + 44, sbY], [t2X - 44, sbY], [t2X - 44, sbY + 22], [t1X + 44, sbY + 22]], "#1F272A");
    plane([[t1X + 44, sbY + 3], [t2X - 44, sbY + 3], [t2X - 44, sbY + 10], [t1X + 44, sbY + 10]], "#F6FBFF");
    plane([[t1X + 44, sbY + 13], [t2X - 44, sbY + 13], [t2X - 44, sbY + 18], [t1X + 44, sbY + 18]], "#C8D8E0");
    brush.set("2B", "#141A1C", 0.55);
    brush.line(t1X + 44, sbY, t2X - 44, sbY);
    brush.line(t1X + 44, sbY + 22, t2X - 44, sbY + 22);
    brush.noStroke();
  }

  function drawKampungBaruMidgroundRoofs() {
    // Dark lush tropical Kampung Baru treetops cradling the village houses
    pigment(
      [
        [0, 790], [110, 745], [235, 765], [375, 738], [520, 772],
        [670, 758], [820, 735], [975, 752], [1115, 725], [1200, 748],
        [1200, 980], [0, 980],
      ],
      "#162420",
      0.94
    );

    const roofs = [
      [[0, 818], [168, 766], [322, 818], [322, 955], [0, 955]],
      [[275, 836], [428, 772], [578, 834], [578, 965], [275, 965]],
      [[542, 845], [665, 794], [792, 845], [792, 970], [542, 970]],
      [[762, 822], [935, 754], [1115, 822], [1115, 965], [762, 965]],
      [[1025, 835], [1165, 785], [1200, 805], [1200, 965], [1025, 965]],
    ];
    for (let i = 0; i < roofs.length; i++) {
      const r = roofs[i];
      pigment(r, i % 2 === 0 ? "#1A1F20" : "#24282A", 0.95);
      // Cool twilight silver moonlight catching pitched zinc roof ridges
      brush.set("HB", "#808C8A", 0.45);
      brush.line(r[0][0] + 6, r[0][1] - 2, r[1][0], r[1][1] + 2);
      brush.line(r[1][0], r[1][1] + 2, r[2][0] - 6, r[2][1] - 2);
      brush.noStroke();
    }

    // Velvety warm amber glowing Kampung Baru wooden louvre windows (zero dark bleed rings!)
    const lamps = [
      [355, 868, 22, 16], [428, 866, 26, 18], [625, 878, 20, 14],
      [685, 882, 18, 14], [855, 854, 24, 16], [928, 858, 20, 15],
    ];
    for (const [lx, ly, lw, lh] of lamps) {
      softAmberGlow(lx + lw / 2, ly + lh / 2, lw * 2.1, 115);
      plane([[lx, ly], [lx + lw, ly], [lx + lw, ly + lh], [lx, ly + lh]], "#F2A842", 252);
      plane([[lx + 3, ly + 3], [lx + lw - 3, ly + 3], [lx + lw - 3, ly + lh - 3], [lx + 3, ly + lh - 3]], "#FFE6A3", 242);
      brush.set("2B", "#141819", 0.55);
      brush.line(lx + lw / 2, ly, lx + lw / 2, ly + lh);
      brush.line(lx, ly + lh * 0.48, lx + lw, ly + lh * 0.48);
      brush.noStroke();
    }

    // Gentle evening Kampung Baru satay-grill smoke wisps drifting up into the twilight haze
    clearMedia();
    brush.wash("#C8D2D4", 24);
    contour([[710, 825], [755, 758], [812, 708], [852, 725], [790, 785], [752, 838]], 0.55);
    contour([[310, 805], [344, 742], [388, 702], [412, 722], [362, 772], [335, 818]], 0.55);
    brush.noWash();
  }

  function drawForegroundKampungPorchAndPalms() {
    // 1. Neighborhood timber utility pole & sagging Kampung Baru overhead wires
    const poleX = 242;
    plane([[poleX - 6, 560], [poleX + 6, 560], [poleX + 10, 1140], [poleX - 10, 1140]], "#0C1112");
    plane([[poleX - 38, 592], [poleX + 38, 592], [poleX + 38, 600], [poleX - 38, 600]], "#0C1112");
    plane([[poleX - 30, 622], [poleX + 30, 622], [poleX + 30, 628], [poleX - 30, 628]], "#0C1112");

    clearMedia();
    brush.set("2B", "#111618", 0.65);
    brush.spline([[0, 545], [115, 588], [poleX - 24, 596]], 0.5);
    brush.spline([[0, 578], [120, 616], [poleX - 22, 625]], 0.5);
    brush.spline([[poleX + 24, 596], [620, 702], [1200, 668]], 0.5);
    brush.spline([[poleX + 22, 625], [640, 738], [1200, 712]], 0.5);
    brush.spline([[poleX + 18, 628], [585, 756], [1200, 754]], 0.5);
    brush.noStroke();

    // 2. Hero Foreground Left: Traditional Wooden Kampung Baru Porch Roof Eave & Carved Scalloped PAPAN CANTIK!
    pigment([[0, 54], [435, 54], [385, 224], [0, 316]], "#080D0D", 0.98);
    pigment([[0, 305], [78, 290], [78, 1150], [0, 1150]], "#080D0D", 0.98);
    // Warm porch rail silhouette across bottom edge
    pigment([[0, 968], [1200, 998], [1200, 1150], [0, 1150]], "#080D0D", 0.98);

    // Carved scalloped Malay wooden fascia trim (papan cantik)
    const numScallops = 14;
    for (let i = 0; i < numScallops; i++) {
      const t0 = i / numScallops, t1 = (i + 1) / numScallops, tm = (t0 + t1) / 2;
      const x0 = lerp(18, 378, t0), y0 = lerp(312, 226, t0);
      const x1 = lerp(18, 378, t1), y1 = lerp(312, 226, t1);
      const xm = lerp(18, 378, tm), ym = lerp(312, 226, tm) + 28;
      plane([[x0, y0 - 4], [x1, y1 - 4], [xm + 4, ym - 6], [xm, ym], [xm - 4, ym - 6]], "#080D0D");
    }

    // Intimate warm hanging kampung porch lamp with velvety radial amber glow (zero bleed halo ring!)
    const lampX = 212, lampY = 342;
    clearMedia();
    brush.set("2B", "#080D0D", 1.1);
    brush.line(lampX, 266, lampX, lampY - 12);
    brush.noStroke();
    softAmberGlow(lampX, lampY + 8, 96, 155);
    plane([[lampX - 24, lampY], [lampX, lampY - 14], [lampX + 24, lampY]], "#121617");
    clearMedia();
    brush.wash("#FFF4C8", 255);
    brush.circle(lampX, lampY + 6, 9.5, 0.08);
    brush.wash("#F2A842", 185);
    brush.circle(lampX, lampY + 6, 17, 0.1);
    brush.noWash();

    // 3. Sweeping Crushed-Charcoal Coconut Palm & Banana Fronds framing right & lower edges
    drawCrushedPalmFrond(1195, 448, -162, 325, 1.15);
    drawCrushedPalmFrond(1195, 466, -138, 295, 1.05);
    drawCrushedPalmFrond(1195, 488, -192, 265, 0.96);
    drawCrushedPalmFrond(1188, 514, 152, 245, 0.92);
    pigment([[1168, 456], [1200, 456], [1200, 1146], [1135, 1146]], "#080D0D", 0.98);

    const bananaLeaves = [
      [[55, 1140], [135, 920], [218, 835], [242, 868], [168, 975], [105, 1140]],
      [[112, 1140], [238, 955], [348, 895], [362, 928], [262, 998], [168, 1140]],
      [[945, 1140], [875, 945], [822, 878], [856, 865], [932, 942], [1015, 1140]],
    ];
    for (const lf of bananaLeaves) pigment(lf, "#090E0E", 0.96);
  }

  function drawCrushedPalmFrond(ox, oy, baseAng, len, sc) {
    clearMedia();
    const pts = [];
    const steps = 12;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      pts.push([ox + cos(baseAng) * len * t, oy + sin(baseAng) * len * t + 55 * t * t * sc]);
    }
    brush.set("charcoal", "#080D0D", 2.2 * sc);
    brush.spline(pts, 0.45);
    brush.set("2B", "#0B1011", 1.15 * sc);
    for (let i = 2; i < pts.length; i++) {
      const [px, py] = pts[i];
      const lLen = (48 * sin((i / steps) * 180) + 14) * sc;
      brush.line(px, py, px - 14 * sc, py + lLen);
      brush.line(px, py, px + 8 * sc, py + lLen * 0.85);
    }
    brush.noStroke();
  }

  function drawCinemaMatteAndEmulsionGrain() {
    // Gritty bleach-bypass 35mm cinema emulsion grain (ref 038.js)
    clearMedia();
    brush.set("spray", "#151D1C", 0.16);
    for (let i = 0; i < 1150; i++) {
      const x = random(1200), y = random(54, 1146);
      brush.line(x, y, x + random(0.5, 2.5), y + random(-0.5, 0.5));
    }
    brush.set("HB", "#343D3B", 0.09);
    for (let i = 0; i < 650; i++) {
      const x = random(1200), y = random(54, 1146);
      brush.line(x, y, x + random(0.6, 2.2), y + random(-0.4, 0.4));
    }
    brush.set("spray", "#C9CFC7", 0.11);
    for (let i = 0; i < 420; i++) {
      const x = random(1200), y = random(54, 1146);
      brush.line(x, y, x + 1.2, y + 0.3);
    }
    brush.noStroke();

    // Sleek panoramic cinema matte borders
    plane([[0, 0], [1200, 0], [1200, 54], [0, 54]], "#070A0B");
    plane([[0, 1146], [1200, 1146], [1200, 1200], [0, 1200]], "#070A0B");
    brush.set("HB", "#586264", 0.45);
    brush.line(0, 54, 1200, 54);
    brush.line(0, 1146, 1200, 1146);
    brush.noStroke();
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(8038);
    noiseSeed(8038);
    background("#292C2C");
    clearMedia();

    drawBleachBypassTwilightSky();
    drawSkylineAndPetronasTowers();
    drawKampungBaruMidgroundRoofs();
    drawForegroundKampungPorchAndPalms();
    drawCinemaMatteAndEmulsionGrain();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
