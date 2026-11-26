// Scene 053: Sizzling Ramly Burger Special (Burger Ramly Special Jalanan)
// Style: 1960s Airbrush Chrome Diner Illustration (ref 066)
(function () {
  const PAPER = "#F6F7F5";
  const C_BLACK = "#0C1016";
  const C_CHARCOAL = "#1A232E";
  const C_SLATE_DARK = "#2A3B4D";
  const C_STEEL_DARK = "#3F5973";
  const C_STEEL = "#5D7E9C";
  const C_STEEL_LIGHT = "#8EABBF";
  const C_MIST = "#C7D6E2";

  const C_EGG = "#F4BE34";
  const C_EGG_BRIGHT = "#FFE066";
  const C_EGG_PALE = "#FFF5BD";
  const C_EGG_DEEP = "#C98014";
  const C_CHILI = "#D93026";
  const C_CHILI_DARK = "#8E1612";
  const C_MAYO = "#FAF8F0";
  const C_CABBAGE = "#468F4C";
  const C_CABBAGE_LT = "#84CC80";
  const C_BUN = "#D48430";
  const C_BUN_LT = "#EDA94E";
  const C_BUN_DEEP = "#8F4D16";
  const C_PATTY = "#381F16";

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);

    brush.add("airbrush_wide", {
      type: "spray", weight: 32, scatter: 46, opacity: 18,
      spacing: 0.65, noise: 0.15, pressure: [0.85, 1, 0.85]
    });
    brush.add("airbrush_fine", {
      type: "spray", weight: 16, scatter: 22, opacity: 24,
      spacing: 0.5, noise: 0.15, pressure: [0.85, 1, 0.85]
    });
    brush.add("graphic_marker", {
      type: "marker", weight: 14, scatter: 0.04, opacity: 165,
      spacing: 0.22, markerTip: false, noise: 0.05, pressure: [1, 1, 1]
    });
    brush.add("ink_tech", {
      type: "default", weight: 2.0, scatter: 0.02, sharpness: 0.98,
      grain: 1, opacity: 242, spacing: 0.18, noise: 0.03, pressure: [0.95, 1, 0.95]
    });
  }

  function washPoly(pts, col, opacity = 255, curv = 0) {
    if (!pts || pts.length < 3) return;
    brush.noStroke();
    brush.noFill();
    brush.noHatch();
    brush.wash(col, opacity);
    brush.beginShape(curv);
    for (const p of pts) brush.vertex(p[0], p[1]);
    brush.endShape(CLOSE);
    brush.noWash();
  }

  function strokeLine(pts, tip, col, weight, closed = false, curv = 0) {
    if (!pts || pts.length < 2) return;
    brush.noWash();
    brush.noFill();
    brush.noHatch();
    brush.set(tip, col, weight);
    brush.beginShape(curv);
    for (const p of pts) brush.vertex(p[0], p[1]);
    brush.endShape(closed ? CLOSE : false);
  }

  // Curved chrome dome burger cloche / steam cover (Signature ref 066 warped reflections!)
  function drawChromeCloche(cx, baseY, rx, ry) {
    const pts = [];
    for (let a = 180; a <= 360; a += 6) {
      pts.push([cx + cos(a) * rx, baseY + sin(a) * ry]);
    }
    // Base pure untouched paper white!
    washPoly(pts, PAPER, 255, 0.15);

    function domeBand(u0, u1, v0, v1, col) {
      const band = [];
      for (let i = 0; i <= 16; i++) {
        const u = lerp(u0, u1, i / 16);
        const a = lerp(180, 360, u);
        band.push([cx + cos(a) * rx * (1 - v0 * 0.04), baseY + sin(a) * ry * (1 - v0)]);
      }
      for (let i = 16; i >= 0; i--) {
        const u = lerp(u0, u1, i / 16);
        const a = lerp(180, 360, u);
        band.push([cx + cos(a) * rx * (1 - v1 * 0.04), baseY + sin(a) * ry * (1 - v1)]);
      }
      washPoly(band, col, 255, 0.1);
    }

    // Hard-edged 1960s warped horizon chrome bands across the dome!
    domeBand(0.0, 1.0, 0.0, 0.34, C_BLACK);        // Lower dark griddle reflection!
    domeBand(0.02, 0.98, 0.34, 0.50, C_STEEL_DARK); // Horizon transition
    domeBand(0.08, 0.92, 0.50, 0.64, C_STEEL_LIGHT);
    // Upper sky band (0.64..0.84) left PURE UNTOUCHED PAPER WHITE for blinding overhead fluorescent!
    domeBand(0.18, 0.82, 0.84, 0.98, C_STEEL);      // Crown zenith steel reflection

    // Warped vertical dark stall stanchion + fiery yellow-red Ramly reflection inside chrome dome!
    domeBand(0.62, 0.78, 0.0, 0.86, C_BLACK);
    domeBand(0.78, 0.88, 0.05, 0.76, C_STEEL);
    // Liquid warped golden-omelet & red-chili smear bouncing in lower-left dome (like ref 066 lemons!)
    domeBand(0.08, 0.44, 0.06, 0.24, C_EGG);
    domeBand(0.16, 0.38, 0.10, 0.18, C_CHILI);

    // Rounded chrome knob handle on top of cloche
    washPoly([[cx - 24, baseY - ry - 4], [cx + 24, baseY - ry - 4], [cx + 18, baseY - ry - 26], [cx - 18, baseY - ry - 26]], C_BLACK, 255);
    washPoly([[cx - 12, baseY - ry - 6], [cx - 2, baseY - ry - 6], [cx - 4, baseY - ry - 24], [cx - 12, baseY - ry - 24]], PAPER, 255);
    // Flared base lip
    washPoly([[cx - rx - 12, baseY], [cx + rx + 12, baseY], [cx + rx + 8, baseY + 14], [cx - rx - 8, baseY + 14]], C_STEEL_LIGHT, 255);
    washPoly([[cx - rx - 10, baseY + 8], [cx + rx + 10, baseY + 8], [cx + rx + 8, baseY + 14], [cx - rx - 8, baseY + 14]], C_BLACK, 255);

    strokeLine(pts, "ink_tech", C_BLACK, 1.35, true, 0.15);
    strokeLine([[cx - rx - 12, baseY], [cx + rx + 12, baseY], [cx + rx + 8, baseY + 14], [cx - rx - 8, baseY + 14]], "ink_tech", C_BLACK, 1.15, true);
  }

  function drawSqueezeBottle(cx, botY, w, h, mainCol, darkCol, shineCol) {
    // Realistic rounded-shoulder Malaysian roadside plastic squeeze bottle (not crayon-shaped!)
    const shY = botY - h * 0.68;
    const neckY = botY - h * 0.78;
    const capY = botY - h * 0.85;
    const tipY = botY - h;

    // Soft cast shadow on stainless shelf
    washPoly([[cx - w * 0.35, botY - 4], [cx + w * 0.82, botY - 4], [cx + w * 0.92, botY + 12], [cx - w * 0.3, botY + 12]], C_BLACK, 145);

    // Cylindrical body with rounded shoulder curve
    const bodyPts = [
      [cx - w * 0.48, botY],
      [cx - w * 0.48, shY + 18],
      [cx - w * 0.40, shY + 2],
      [cx - w * 0.24, neckY],
      [cx + w * 0.24, neckY],
      [cx + w * 0.40, shY + 2],
      [cx + w * 0.48, shY + 18],
      [cx + w * 0.48, botY]
    ];
    washPoly(bodyPts, mainCol, 255, 0.12);

    // Hard-edged cylindrical right shadow band
    washPoly([
      [cx + w * 0.14, botY], [cx + w * 0.14, shY + 6],
      [cx + w * 0.24, neckY], [cx + w * 0.40, shY + 2],
      [cx + w * 0.48, shY + 18], [cx + w * 0.48, botY]
    ], darkCol, 255, 0.08);

    // Glossy pure-white vertical specular flash
    washPoly([
      [cx - w * 0.34, botY - 10], [cx - w * 0.34, shY + 20],
      [cx - w * 0.18, shY + 14], [cx - w * 0.18, botY - 10]
    ], shineCol, 245);

    // Ribbed screw collar & slender conical squeeze nozzle
    washPoly([[cx - w * 0.28, neckY], [cx + w * 0.28, neckY], [cx + w * 0.28, capY], [cx - w * 0.28, capY]], darkCol, 255);
    washPoly([[cx - w * 0.18, capY], [cx - w * 0.05, tipY], [cx + w * 0.05, tipY], [cx + w * 0.18, capY]], mainCol, 255);
    washPoly([[cx - w * 0.11, capY - 2], [cx - w * 0.03, tipY + 4], [cx, tipY + 4], [cx - w * 0.04, capY - 2]], PAPER, 220);

    strokeLine(bodyPts, "ink_tech", C_BLACK, 1.05, true, 0.12);
    strokeLine([[cx - w * 0.28, neckY], [cx + w * 0.28, neckY], [cx + w * 0.28, capY], [cx - w * 0.28, capY]], "ink_tech", C_BLACK, 0.95, true);
    strokeLine([[cx - w * 0.18, capY], [cx - w * 0.05, tipY], [cx + w * 0.05, tipY], [cx + w * 0.18, capY]], "ink_tech", C_BLACK, 0.95, true);
  }

  function drawChromeScraper(x0, y0, angDeg, sc = 1.0) {
    push();
    translate(x0, y0);
    rotate(angDeg);

    // Airbrush cast shadow
    washPoly([[-76 * sc, 22 * sc], [80 * sc, 22 * sc], [50 * sc, 160 * sc], [-38 * sc, 160 * sc]], C_BLACK, 130);

    const blade = [[-84 * sc, -14 * sc], [84 * sc, -14 * sc], [46 * sc, 152 * sc], [-46 * sc, 152 * sc]];
    washPoly(blade, PAPER, 255);
    // Razor-sharp sixties chrome reflections
    washPoly([[-84 * sc, -14 * sc], [-48 * sc, -14 * sc], [-26 * sc, 152 * sc], [-46 * sc, 152 * sc]], C_BLACK, 255);
    washPoly([[-48 * sc, -14 * sc], [-18 * sc, -14 * sc], [-8 * sc, 152 * sc], [-26 * sc, 152 * sc]], C_STEEL, 255);
    // Pure untouched paper flash [-18..+14]
    washPoly([[14 * sc, -14 * sc], [44 * sc, -14 * sc], [28 * sc, 152 * sc], [8 * sc, 152 * sc]], C_CHARCOAL, 255);
    washPoly([[44 * sc, -14 * sc], [84 * sc, -14 * sc], [46 * sc, 152 * sc], [28 * sc, 152 * sc]], C_STEEL_LIGHT, 255);
    // Reflected yellow omelet & red chili glint along front blade edge
    washPoly([[-64 * sc, -12 * sc], [54 * sc, -12 * sc], [42 * sc, 14 * sc], [-52 * sc, 14 * sc]], C_EGG, 220);
    washPoly([[-42 * sc, -12 * sc], [22 * sc, -12 * sc], [14 * sc, 6 * sc], [-36 * sc, 6 * sc]], C_CHILI, 195);

    // Classic crimson riveted handle
    washPoly([[-20 * sc, 152 * sc], [20 * sc, 152 * sc], [26 * sc, 298 * sc], [-26 * sc, 298 * sc]], C_CHILI, 255);
    washPoly([[4 * sc, 152 * sc], [20 * sc, 152 * sc], [26 * sc, 298 * sc], [6 * sc, 298 * sc]], C_CHILI_DARK, 255);
    washPoly([[-12 * sc, 162 * sc], [-4 * sc, 162 * sc], [-6 * sc, 286 * sc], [-14 * sc, 286 * sc]], PAPER, 230);
    for (const ry of [190 * sc, 250 * sc]) {
      brush.noStroke();
      brush.wash(C_BLACK, 255); brush.circle(0, ry, 7 * sc, 0.04);
      brush.wash(PAPER, 255); brush.circle(-1.5 * sc, ry - 1.5 * sc, 3 * sc, 0.04);
      brush.noWash();
    }
    strokeLine(blade, "ink_tech", C_BLACK, 1.2, true);
    strokeLine([[-20 * sc, 152 * sc], [20 * sc, 152 * sc], [26 * sc, 298 * sc], [-26 * sc, 298 * sc]], "ink_tech", C_BLACK, 1.2, true);
    pop();
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(53660);
    noiseSeed(53660);
    background(PAPER);
    brush.noField();

    // 1. RICH SIXTIES AIRBRUSH NIGHT-STALL BACKDROP & STAINLESS BACKSPLASH
    // Deep nocturnal blue-slate upper studio atmosphere behind stall awning
    washPoly([[0, 158], [1200, 158], [1200, 445], [0, 445]], "#172230", 255);
    for (let y = 165; y <= 440; y += 10) {
      const t = (y - 165) / 275;
      brush.set("airbrush_wide", t < 0.45 ? C_STEEL_DARK : C_STEEL_LIGHT, 1.0 + t * 0.6);
      brush.line(0, y, 1200, y);
    }

    // Iconic Ramly Stall Glowing Yellow-Red Fascia Canopy at Top (graphic stripes & burger badge, zero text!)
    washPoly([[0, 0], [1200, 0], [1200, 158], [0, 158]], C_EGG, 255);
    washPoly([[0, 114], [1200, 114], [1200, 158], [0, 158]], C_CHILI, 255);
    // Warm sunlit highlight bar across upper lightbox fascia
    washPoly([[0, 0], [1200, 0], [1200, 26], [0, 26]], C_EGG_PALE, 185);
    // Retro graphic awning stripes & center badge
    washPoly([[72, 24], [385, 24], [365, 94], [52, 94]], C_CHILI, 255);
    washPoly([[88, 42], [336, 42], [330, 56], [82, 56]], C_EGG_PALE, 240);
    washPoly([[82, 68], [270, 68], [266, 78], [78, 78]], PAPER, 230);

    washPoly([[458, 22], [742, 22], [742, 96], [458, 96]], PAPER, 255);
    washPoly([[544, 48], [656, 48], [642, 32], [558, 32]], C_BUN, 255);
    washPoly([[536, 54], [664, 54], [664, 68], [536, 68]], C_CHILI, 255);
    washPoly([[544, 74], [656, 74], [646, 86], [554, 86]], C_BUN, 255);

    washPoly([[815, 24], [1128, 24], [1148, 94], [835, 94]], C_BLACK, 255);
    washPoly([[844, 42], [1106, 42], [1110, 56], [848, 56]], C_EGG, 255);
    washPoly([[848, 68], [1052, 68], [1055, 78], [851, 78]], PAPER, 235);
    strokeLine([[0, 158], [1200, 158]], "ink_tech", C_BLACK, 1.8);

    // Blinding overhead stall fluorescent light tube (pure untouched paper core + soft airbrush glow!)
    for (let i = 0; i < 6; i++) {
      brush.set("airbrush_wide", C_MIST, 1.3);
      brush.line(150, 186 + i * 5, 1050, 186 + i * 5);
    }
    washPoly([[175, 182], [1025, 182], [1025, 206], [175, 206]], PAPER, 255);
    strokeLine([[175, 182], [1025, 182], [1025, 206], [175, 206]], "ink_tech", C_STEEL_DARK, 0.95, true);

    // Soft nocturnal street headlight bokeh circles in the night air behind stall
    brush.noStroke();
    brush.wash("#FFE066", 130); brush.circle(110, 290, 24, 0.08);
    brush.wash("#D93026", 110); brush.circle(165, 325, 16, 0.08);
    brush.wash("#FFE066", 135); brush.circle(1085, 286, 26, 0.08);
    brush.noWash();

    // 2. GLEAMING CHROME BACK-LEDGE, DOME CLOCHE & SQUEEZE SAUCE BOTTLES
    washPoly([[0, 412], [1200, 412], [1200, 496], [0, 496]], C_STEEL_LIGHT, 255);
    washPoly([[0, 412], [1200, 412], [1200, 434], [0, 434]], PAPER, 255); // gleaming chrome top edge!
    washPoly([[0, 456], [1200, 456], [1200, 484], [0, 484]], C_BLACK, 255);
    washPoly([[0, 484], [1200, 484], [1200, 496], [0, 496]], C_STEEL, 255);
    strokeLine([[0, 412], [1200, 412]], "ink_tech", C_BLACK, 1.3);
    strokeLine([[0, 496], [1200, 496]], "ink_tech", C_BLACK, 1.5);

    // Classic roadside burger squeeze bottles (Chili, Mustard/Mayo, Dark Maggi Seasoning)
    drawSqueezeBottle(175, 458, 72, 224, C_CHILI, C_CHILI_DARK, "#FFA49A");
    drawSqueezeBottle(268, 458, 70, 214, C_EGG, C_EGG_DEEP, PAPER);
    drawSqueezeBottle(354, 458, 56, 178, "#281A14", C_BLACK, C_STEEL_LIGHT);
    drawSqueezeBottle(1092, 458, 68, 210, C_MAYO, C_MIST, PAPER);

    // 3. SEASONED DARK IRON GRIDDLE & GLEAMING 1960s CHROME FRONT COUNTER APRON
    washPoly([[0, 496], [1200, 496], [1200, 988], [0, 988]], C_CHARCOAL, 255);
    // Airbrush specular metallic sheen across the sizzling flat-top iron
    for (let y = 508; y <= 976; y += 10) {
      const t = (y - 508) / 468;
      brush.set("airbrush_wide", t < 0.4 ? C_STEEL_DARK : C_BLACK, 0.9 + sin(t * 180) * 0.6);
      brush.line(30, y, 1170, y);
    }
    // Crisp warped fluorescent highlight gleaming across the oiled rear griddle
    washPoly([[110, 526], [710, 526], [685, 558], [140, 558]], C_STEEL, 195);
    washPoly([[185, 534], [660, 534], [642, 548], [202, 548]], C_MIST, 215);

    // Iconic stainless steel curved chrome burger cloche resting squarely ON the hot rear griddle!
    brush.noStroke(); brush.wash(C_BLACK, 165); brush.circle(905, 580, 148, 0.1); brush.noWash();
    drawChromeCloche(902, 578, 154, 122);

    // CURVED 1960s CHROME FRONT COUNTER BULLNOSE (y: 988..1200)
    washPoly([[0, 988], [1200, 988], [1200, 1200], [0, 1200]], PAPER, 255);
    washPoly([[0, 988], [1200, 988], [1200, 1014], [0, 1014]], C_BLACK, 255);
    // Pure untouched paper flash strip (y: 1014..1046)!
    washPoly([[0, 1046], [1200, 1046], [1200, 1086], [0, 1086]], C_STEEL, 255);
    washPoly([[0, 1086], [1200, 1086], [1200, 1142], [0, 1142]], C_BLACK, 255);
    washPoly([[0, 1142], [1200, 1142], [1200, 1168], [0, 1168]], C_STEEL_DARK, 255);
    washPoly([[0, 1168], [1200, 1168], [1200, 1188], [0, 1188]], C_STEEL_LIGHT, 255);
    washPoly([[0, 1188], [1200, 1188], [1200, 1200], [0, 1200]], C_CHARCOAL, 255);

    // Liquid warped yellow omelet & vermilion chili smears reflected on the curved chrome bullnose!
    washPoly([[325, 1052], [835, 1052], [870, 1078], [290, 1078]], C_EGG, 245);
    washPoly([[405, 1094], [755, 1094], [785, 1122], [375, 1122]], C_CHILI, 225);
    strokeLine([[0, 988], [1200, 988]], "ink_tech", C_BLACK, 1.8);
    strokeLine([[0, 1046], [1200, 1046]], "ink_tech", C_BLACK, 1.0);

    // 4. BUTTER-TOASTED GOLDEN SESAME BUN CROWN (LEFT) & CRISP SHREDDED CABBAGE BED
    // Soft airbrush cast shadows under bun & burger
    brush.noStroke();
    brush.wash(C_BLACK, 185);
    brush.circle(228, 822, 134, 0.14);
    brush.circle(576, 808, 232, 0.16);
    brush.noWash();

    // Plump butter-toasted sesame burger bun leaning beside the omelet
    const bunPts = [];
    for (let a = 176; a <= 364; a += 8) bunPts.push([218 + cos(a) * 134, 802 + sin(a) * 102]);
    bunPts.push([350, 824], [218, 848], [86, 824]);
    washPoly(bunPts, C_BUN, 255, 0.22);
    const bunHi = [];
    for (let a = 192; a <= 324; a += 10) bunHi.push([210 + cos(a) * 106, 790 + sin(a) * 78]);
    bunHi.push([218, 765]);
    washPoly(bunHi, C_BUN_LT, 245, 0.25);
    washPoly([[138, 732], [190, 710], [206, 724], [154, 746]], PAPER, 240); // glossy butter sheen
    washPoly([[90, 808], [346, 808], [340, 830], [218, 848], [96, 830]], C_BUN_DEEP, 255);
    // Crisp oval sesame seeds
    brush.noStroke();
    brush.wash(C_MAYO, 255);
    for (const [sx, sy] of [[156, 756], [196, 734], [244, 730], [282, 746], [220, 764], [264, 772], [176, 780], [306, 774], [136, 782]]) {
      washPoly([[sx - 6, sy - 2], [sx + 6, sy - 3], [sx + 5, sy + 3], [sx - 5, sy + 2]], C_MAYO, 255);
    }
    strokeLine(bunPts, "ink_tech", C_BLACK, 1.3, true, 0.22);

    // Lush emerald shredded cabbage & fresh tomato slice peeking beneath the burger!
    const cabPts = [[324, 838], [412, 802], [755, 802], [842, 842], [768, 892], [388, 892]];
    washPoly(cabPts, C_CABBAGE, 255, 0.24);
    for (let i = 0; i < 20; i++) {
      const cx = random(352, 804);
      const cy = random(824, 878);
      brush.set("graphic_marker", C_CABBAGE_LT, 0.85);
      brush.spline([[cx - 28, cy + random(-7, 7)], [cx, cy - 7], [cx + 28, cy + random(-7, 7)]], 0.5);
    }
    // Peek of glossy red tomato wedge at lower-left under omelet
    washPoly([[352, 802], [442, 788], [448, 822], [362, 832]], C_CHILI, 255, 0.18);
    strokeLine(cabPts, "ink_tech", C_BLACK, 1.15, true, 0.24);

    // 5. HERO SIZZLING RAMLY BURGER SPECIAL WRAPPED IN LACY GOLDEN OMELET BLANKET!
    const bx = 576;
    const by = 735;

    // Lacy ruffled crispy fried-egg skirt (organic scalloped silhouette!)
    const eggSkirt = [];
    for (let i = 0; i < 48; i++) {
      const a = i * 7.5;
      const ruf = 1 + 0.085 * sin(a * 6) + 0.05 * cos(a * 11);
      eggSkirt.push([bx + cos(a) * 244 * ruf, by + sin(a) * 142 * ruf]);
    }
    washPoly(eggSkirt, C_EGG_DEEP, 255, 0.35);

    // Plump pillowy golden omelet dome wrapping the thick juicy beef patty
    const eggDome = [];
    for (let i = 0; i < 36; i++) {
      const a = i * 10;
      const wv = 1 + 0.045 * sin(a * 5);
      eggDome.push([bx + cos(a) * 218 * wv, by - 16 + sin(a) * 124 * wv]);
    }
    washPoly(eggDome, C_EGG, 255, 0.3);

    // Bright yellow highlight dome + crisp glossy egg-sheen curves
    const eggHi = [];
    for (let a = 190; a <= 340; a += 10) eggHi.push([bx - 16 + cos(a) * 184, by - 26 + sin(a) * 98]);
    eggHi.push([bx + 54, by - 30], [bx - 72, by - 18]);
    washPoly(eggHi, C_EGG_BRIGHT, 255, 0.26);
    washPoly([[bx - 142, by - 66], [bx - 42, by - 102], [bx - 22, by - 84], [bx - 124, by - 48]], C_EGG_PALE, 245);
    washPoly([[bx + 52, by - 96], [bx + 136, by - 68], [bx + 120, by - 52], [bx + 42, by - 80]], C_EGG_PALE, 235);

    // Thick seared charred beef patty + oozing melted cheddar triangle peeking through folded omelet pocket!
    washPoly([
      [bx - 148, by + 32], [bx + 148, by + 26],
      [bx + 132, by + 76], [bx - 132, by + 80]
    ], C_PATTY, 255, 0.22);
    // Glossy char sear lines on visible beef patty
    brush.set("ink_tech", "#180B07", 1.35);
    brush.line(bx - 115, by + 48, bx + 112, by + 44);
    brush.line(bx - 96, by + 64, bx + 92, by + 60);
    // Melted cheddar corner dripping over patty!
    washPoly([[bx - 64, by + 30], [bx + 48, by + 28], [bx - 10, by + 72]], "#FFAE1A", 255);
    strokeLine([[bx - 64, by + 30], [bx + 48, by + 28], [bx - 10, by + 72]], "ink_tech", C_BLACK, 0.9, true);

    // Overlapping lacy omelet flap tucked snugly across the patty!
    washPoly([
      [bx - 196, by - 16], [bx + 198, by - 28],
      [bx + 168, by + 42], [bx - 168, by + 46]
    ], C_EGG, 255, 0.3);
    strokeLine(eggSkirt, "ink_tech", C_BLACK, 1.4, true, 0.35);
    strokeLine([[bx - 188, by - 10], [bx - 16, by + 46], [bx + 188, by - 18]], "ink_tech", C_EGG_DEEP, 1.25, false, 0.42);

    // 6. ORGANIC HAND-DRIZZLED ZIGZAGS OF GLOSSY CHILI SAUCE & CREAMY MAYO!
    function organicDrizzle(xStart, xEnd, yMid, amp, turns, seedOff) {
      const pts = [];
      for (let i = 0; i <= turns * 4; i++) {
        const t = i / (turns * 4);
        const x = lerp(xStart, xEnd, t) + sin(t * 720 + seedOff) * 7;
        const env = 0.55 + 0.45 * sin(t * 180);
        const y = yMid + sin(t * turns * 360 + seedOff) * amp * env + cos(t * 210) * 6;
        pts.push([x, y]);
      }
      return pts;
    }

    const chiliPts = organicDrizzle(bx - 172, bx + 174, by - 24, 48, 3.5, 18);
    const mayoPts = organicDrizzle(bx - 158, bx + 164, by - 6, 44, 3.8, 128);

    brush.noFill();
    brush.noWash();
    // Chili ribbon shadow + rich vermilion + glossy highlight
    brush.set("graphic_marker", C_CHILI_DARK, 1.65);
    brush.spline(chiliPts.map((p) => [p[0] + 4, p[1] + 6]), 0.55);
    brush.set("graphic_marker", C_CHILI, 1.5);
    brush.spline(chiliPts, 0.55);
    brush.set("ink_tech", "#FFB4AA", 1.05);
    brush.spline(chiliPts.map((p) => [p[0] - 2, p[1] - 4]), 0.55);

    // Creamy white mayo zigzag overlapping dynamically!
    brush.set("graphic_marker", C_EGG_DEEP, 1.4);
    brush.spline(mayoPts.map((p) => [p[0] + 3, p[1] + 5]), 0.55);
    brush.set("graphic_marker", C_MAYO, 1.38);
    brush.spline(mayoPts, 0.55);
    brush.set("ink_tech", C_BLACK, 0.52);
    brush.spline(mayoPts.map((p) => [p[0] + 2, p[1] + 7]), 0.55);

    // Cracked black pepper & golden Maggi seasoning flecks
    brush.noStroke();
    brush.wash(C_BLACK, 240);
    for (let i = 0; i < 44; i++) {
      const a = random(360);
      const r = random(18, 170);
      brush.circle(bx + cos(a) * r, by - 14 + sin(a) * r * 0.54, random(1.8, 3.6), 0.1);
    }
    brush.noWash();

    // 7. TWIN BRUSHED-CHROME STEEL SCRAPERS (KUALI SPATULAS)
    drawChromeScraper(958, 765, -24, 1.08);
    drawChromeScraper(104, 622, 42, 0.72);

    // 8. HOT SIZZLING OIL SPARKLES & AIRBRUSH STEAM RISING TOWARD THE FLUORESCENT TUBE
    for (let i = 0; i < 20; i++) {
      const sx = random(295, 865);
      const sy = random(605, 920);
      brush.noStroke();
      brush.wash(i % 2 === 0 ? PAPER : C_EGG_BRIGHT, 235);
      brush.circle(sx, sy, random(2.4, 5.2), 0.1);
    }
    brush.noWash();

    for (let s = 0; s < 6; s++) {
      const sx = 395 + s * 72;
      brush.set("airbrush_fine", PAPER, 0.85);
      brush.spline([
        [sx, 588],
        [sx + (s % 2 ? 26 : -26), 500],
        [sx + (s % 2 ? -22 : 22), 408],
        [sx + 10, 315]
      ], 0.65);
    }

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
