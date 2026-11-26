(function () {
  // Scene 061: Flying Roti Canai & Roti Tissue Tower
  // Style: Futurist Velocity & Force-Line Poster (inspired by BrushArena 058)

  const STEEL = "#a3a8a7";
  const SILVER = "#c8d2dc";
  const CHALK = "#f7e5c0";
  const CREAM = "#fff8e8";
  const COAL = "#242930";
  const NAVY = "#2a3342";
  const IRON = "#535e65";
  const GOLD = "#d99232";
  const AMBER = "#b8681a";
  const HONEY = "#eeb84c";
  const DHAL = "#e5b432";
  const SAMBAL = "#c84b28";
  const ORANGE = "#ff570d";
  const SKIN = "#9e6244";
  const SKIN_LIT = "#cc8a62";
  const SKIN_SHAD = "#593220";

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);
  }

  function plane(pts, col, alpha = 255, hatchGap = 0, hatchAng = -38, hatchInk = COAL) {
    brush.noStroke();
    brush.noFill();
    brush.wash(col, alpha);
    if (hatchGap > 0) {
      brush.hatchStyle("2B", hatchInk, 0.42);
      brush.hatch(hatchGap, hatchAng, { rand: 0.14, gradient: 0.25 });
    }
    brush.beginShape(0);
    for (const [x, y] of pts) brush.vertex(x, y);
    brush.endShape(true);
    brush.noWash();
    brush.noHatch();
  }

  function slash(x1, y1, x2, y2, col, w = 0.65, tool = "2B") {
    brush.noFill();
    brush.noWash();
    brush.noHatch();
    brush.set(tool, col, w);
    brush.line(x1, y1, x2, y2);
  }

  function track(pts, col, w = 0.8, tool = "cpencil") {
    brush.noFill();
    brush.noWash();
    brush.noHatch();
    brush.set(tool, col, w);
    brush.spline(pts, 0.6);
  }

  function ring(x, y, r, a1, a2, col, w = 0.6) {
    brush.noFill();
    brush.noWash();
    brush.noHatch();
    brush.set("2B", col, w);
    brush.arc(x, y, r, a1, a2);
  }

  function ellipsePts(cx, cy, rx, ry, rotDeg, steps = 16) {
    const pts = [];
    const rad = (rotDeg * Math.PI) / 180;
    const ca = Math.cos(rad);
    const sa = Math.sin(rad);
    for (let i = 0; i < steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      const lx = Math.cos(a) * rx;
      const ly = Math.sin(a) * ry;
      pts.push([cx + lx * ca - ly * sa, cy + lx * sa + ly * ca]);
    }
    return pts;
  }

  function drawFlyingDough(cx, cy, rx, ry, rotDeg, alpha, isHero) {
    const outer = ellipsePts(cx, cy, rx, ry, rotDeg, 20);
    const wavy = outer.map(([x, y], i) => {
      const ang = (i / outer.length) * Math.PI * 2;
      const ripple = Math.sin(ang * 5 + rotDeg) * (isHero ? 7.5 : 4.2);
      const dx = x - cx;
      const dy = y - cy;
      const d = Math.hypot(dx, dy) || 1;
      return [x + (dx / d) * ripple, y + (dy / d) * ripple];
    });

    plane(wavy, isHero ? CREAM : CHALK, alpha, isHero ? 0 : 12, rotDeg + 18, IRON);

    const inner = ellipsePts(cx + 4, cy - 2, rx * 0.66, ry * 0.58, rotDeg, 16);
    plane(inner, isHero ? CHALK : SILVER, alpha * 0.78);

    const core = ellipsePts(cx - 5, cy + 2, rx * 0.34, ry * 0.28, rotDeg, 12);
    plane(core, GOLD, alpha * (isHero ? 0.55 : 0.3));

    const rad = (rotDeg * Math.PI) / 180;
    const ca = Math.cos(rad);
    const sa = Math.sin(rad);
    const ridgeCount = isHero ? 9 : 4;
    for (let i = 0; i < ridgeCount; i++) {
      const a = (i / ridgeCount) * Math.PI * 2 + 0.3;
      const x1 = cx + Math.cos(a) * rx * 0.2 * ca - Math.sin(a) * ry * 0.2 * sa;
      const y1 = cy + Math.cos(a) * rx * 0.2 * sa + Math.sin(a) * ry * 0.2 * ca;
      const x2 = cx + Math.cos(a + 0.45) * rx * 0.94 * ca - Math.sin(a + 0.45) * ry * 0.94 * sa;
      const y2 = cy + Math.cos(a + 0.45) * rx * 0.94 * sa + Math.sin(a + 0.45) * ry * 0.94 * ca;
      slash(x1, y1, x2, y2, isHero ? AMBER : IRON, isHero ? 0.62 : 0.35, "cpencil");
    }

    if (isHero) {
      track(wavy.slice(0, 11), COAL, 0.85, "2B");
      track(wavy.slice(9, 19), ORANGE, 0.95, "cpencil");
    }
  }

  function drawCurryBowl(cx, cy, rx, ry, fillCol, rimCol, highlightCol) {
    plane(ellipsePts(cx + 12, cy + 16, rx * 1.06, ry * 1.12, -4, 14), COAL, 170);
    plane(
      [
        [cx - rx, cy],
        [cx - rx * 0.78, cy + ry * 2.25],
        [cx, cy + ry * 2.6],
        [cx + rx * 0.78, cy + ry * 2.25],
        [cx + rx, cy]
      ],
      SILVER,
      255,
      9,
      -52,
      NAVY
    );
    plane(
      [
        [cx - rx * 0.85, cy + 4],
        [cx - rx * 0.42, cy + ry * 2.3],
        [cx - rx * 0.12, cy + ry * 2.42],
        [cx - rx * 0.48, cy + 6]
      ],
      CREAM,
      220
    );
    plane(ellipsePts(cx, cy, rx, ry, 0, 18), rimCol, 255);
    plane(ellipsePts(cx, cy + 3, rx * 0.84, ry * 0.76, 0, 18), fillCol, 255);
    plane(ellipsePts(cx - rx * 0.18, cy + 1, rx * 0.34, ry * 0.26, -12, 10), highlightCol, 220);
    slash(cx - rx * 0.5, cy + 4, cx + rx * 0.35, cy + 2, CREAM, 0.55, "pen");
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(6109);
    noiseSeed(6109);
    background(STEEL);

    // 1. INTERPENETRATING FUTURIST FORCE PLANES & FLUORESCENT BEAMS
    plane([[0, 0], [490, 0], [0, 690]], SILVER);
    plane([[95, 0], [390, 0], [0, 520]], CHALK, 145, 13, -60, IRON);
    plane([[0, 740], [1080, 0], [1200, 0], [1200, 190]], "#69747c", 195);
    plane([[0, 860], [1200, 120], [1200, 320]], CHALK, 185, 14, -32, IRON);
    plane([[440, 0], [1200, 0], [1200, 580], [720, 420]], NAVY, 215, 11, 38, COAL);
    plane([[160, 1200], [1200, 620], [1200, 1200]], "#767e81");
    plane([[0, 1120], [1200, 700], [1200, 815], [90, 1200]], SILVER, 235);
    plane([[620, 1200], [1200, 910], [1200, 1200]], COAL, 215, 10, -45, NAVY);

    // Bright overhead fluorescent mamak tube beam slicing diagonally from top-left
    plane([[0, 0], [185, 0], [660, 610], [430, 690]], CREAM, 58);

    // Shattered white mamak wall tiles in upper-left background
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 5; col++) {
        const tx = 45 + col * 78 + row * 12;
        const ty = 40 + row * 68 - col * 14;
        if ((row + col) % 2 === 0) {
          plane(
            [[tx, ty], [tx + 68, ty - 14], [tx + 60, ty + 46], [tx - 8, ty + 60]],
            CREAM,
            135
          );
          slash(tx, ty, tx + 68, ty - 14, IRON, 0.35);
          slash(tx + 68, ty - 14, tx + 60, ty + 46, IRON, 0.35);
        }
      }
    }

    // Stacked silver teh tarik mugs silhouetted in geometric facets (far upper-right)
    const mugs = [[1045, 220], [1110, 198], [1072, 145], [1135, 126]];
    for (const [mx, my] of mugs) {
      plane([[mx - 22, my], [mx + 22, my - 8], [mx + 18, my + 56], [mx - 18, my + 62]], SILVER, 215, 7, -45, IRON);
      plane([[mx - 22, my], [mx - 5, my - 3], [mx - 8, my + 60], [mx - 18, my + 62]], CREAM, 185);
      slash(mx + 22, my + 8, mx + 36, my + 12, CREAM, 0.72);
      slash(mx + 36, my + 12, mx + 32, my + 44, CREAM, 0.72);
    }

    // Electric diagonal force-line wedges
    plane([[0, 880], [0, 825], [1040, 130]], ORANGE, 238);
    plane([[0, 922], [0, 906], [710, 445]], COAL, 240);
    plane([[310, 1200], [365, 1200], [1200, 560]], ORANGE, 228);
    plane([[530, 0], [575, 0], [1200, 445], [1200, 415]], GOLD, 178);

    for (let i = 0; i < 22; i++) {
      const x = random(-160, 1020);
      const y = random(60, 1280);
      const len = random(160, 540);
      for (let j = 0; j < 3; j++) {
        slash(x, y + j * 8, x + len, y - len * 0.68 + j * 8, i % 3 === 0 ? CHALK : IRON, random(0.28, 0.72));
      }
    }

    // 2. MIDGROUND LEFT: GLEAMING MAMAK STAINLESS GRIDDLE & SIZZLING ROTI
    plane([[0, 845], [585, 695], [730, 835], [120, 1085], [0, 1060]], IRON, 255, 8, -28, COAL);
    plane([[0, 855], [570, 710], [670, 805], [85, 1015], [0, 985]], "#3a424a", 255);
    plane([[75, 885], [520, 755], [565, 795], [135, 938]], SILVER, 198);
    plane([[0, 1045], [120, 1085], [730, 835], [725, 1200], [0, 1200]], NAVY, 255, 10, 52, COAL);
    plane([[120, 1085], [510, 928], [505, 1200], [115, 1200]], STEEL, 225, 9, -45, IRON);

    const griddledRotis = [
      [[115, 895], [225, 862], [268, 916], [156, 955]],
      [[278, 845], [385, 814], [430, 865], [322, 902]],
      [[422, 798], [520, 770], [564, 815], [468, 846]]
    ];
    for (const r of griddledRotis) {
      plane(r, GOLD, 255, 6, 35, AMBER);
      const midX = (r[0][0] + r[2][0]) / 2;
      const midY = (r[0][1] + r[2][1]) / 2;
      plane([[midX - 24, midY - 6], [midX + 18, midY - 14], [midX + 26, midY + 8], [midX - 16, midY + 14]], HONEY, 232);
      slash(r[0][0] + 10, r[0][1] + 8, r[2][0] - 10, r[2][1] - 8, SAMBAL, 0.72, "cpencil");
    }

    for (let i = 0; i < 12; i++) {
      const sx = 120 + i * 38;
      const sy = 880 - i * 11;
      track([[sx, sy], [sx + 14, sy - 42], [sx - 6, sy - 85], [sx + 18, sy - 128]], i % 2 === 0 ? CREAM : GOLD, 0.58);
    }

    // 3. MAMAK CHEF IN EXPRESSIVE FUTURIST MOTION (SHARP SCULPTURAL FACETS!)
    // Leaning energetic torso + patterned mamak kain pelikat apron
    plane([[130, 518], [272, 420], [384, 438], [418, 536], [368, 758], [148, 810], [104, 678]], COAL);
    plane([[172, 562], [360, 518], [368, 752], [156, 804]], SAMBAL, 245, 8, -42, COAL);
    plane([[185, 610], [362, 568], [366, 635], [176, 680]], GOLD, 222, 7, 45, AMBER);
    plane([[210, 550], [262, 538], [250, 778], [196, 790]], NAVY, 215, 8, -50, COAL);
    // Crisp white cotton shirt shoulder & sleeve lit by fluorescent tube
    plane([[144, 508], [282, 418], [338, 442], [255, 578], [130, 610]], CREAM, 248, 10, -35, IRON);
    plane([[282, 418], [374, 442], [402, 518], [308, 566], [255, 578]], SILVER, 238);
    // Neck, strong chiseled Futurist profile, proud moustache & joyful grin!
    plane([[246, 440], [268, 378], [322, 376], [312, 428], [282, 454]], SKIN_SHAD);
    plane([[255, 326], [332, 312], [358, 336], [354, 362], [372, 378], [354, 388], [344, 420], [296, 434], [256, 392]], SKIN_LIT);
    // Shadowed cheek plane + strong brow ridge
    plane([[255, 326], [312, 330], [308, 368], [326, 382], [292, 418], [256, 392]], SKIN, 240, 6, 42, SKIN_SHAD);
    plane([[328, 344], [354, 340], [352, 351], [327, 353]], COAL); // focused brow
    plane([[336, 355], [349, 352], [347, 362], [335, 363]], COAL); // keen eye gazing up at flying roti
    // Classic friendly mamak moustache & bright smile!
    plane([[338, 384], [362, 384], [356, 395], [332, 394]], COAL);
    slash(332, 402, 354, 397, CREAM, 0.95, "pen");
    // Crisp dark kopiah cap tilted dynamically
    plane([[232, 340], [252, 290], [318, 278], [360, 300], [356, 324], [288, 332], [244, 356]], COAL);
    plane([[256, 294], [318, 284], [350, 302], [288, 316]], NAVY, 245);
    slash(254, 322, 356, 312, ORANGE, 0.9, "2B");

    // Sequential simultaneous arms whipping the roti upward (4 motion phases)
    const armPhases = [
      { ex: 432, ey: 575, hx: 525, hy: 565, a: 78, col: IRON },
      { ex: 455, ey: 515, hx: 558, hy: 482, a: 125, col: IRON },
      { ex: 462, ey: 452, hx: 562, hy: 382, a: 185, col: ORANGE },
      { ex: 438, ey: 392, hx: 518, hy: 298, a: 255, col: SKIN_LIT }
    ];
    for (let i = 0; i < armPhases.length; i++) {
      const p = armPhases[i];
      plane(
        [[338, 462], [372, 452], [p.ex + 12, p.ey - 22], [p.ex + 4, p.ey + 18], [p.ex - 24, p.ey + 14], [322, 512]],
        i === 3 ? CREAM : SILVER,
        p.a,
        i === 3 ? 7 : 0,
        40,
        IRON
      );
      plane(
        [[p.ex - 16, p.ey - 8], [p.ex + 8, p.ey - 20], [p.hx - 8, p.hy - 12], [p.hx + 10, p.hy + 10], [p.ex + 2, p.ey + 16]],
        p.col,
        p.a
      );
      plane(
        [[p.hx - 14, p.hy - 10], [p.hx + 8, p.hy - 24], [p.hx + 32, p.hy - 15], [p.hx + 24, p.hy + 6], [p.hx + 2, p.hy + 12]],
        i === 3 ? SKIN_LIT : SILVER,
        p.a
      );
    }

    for (let i = 0; i < 10; i++) {
      ring(465, 340, 145 + i * 24, 195 + i * 3, 335 + i * 2, i % 3 === 0 ? ORANGE : i % 2 === 0 ? CHALK : IRON, 0.58);
    }

    // 4. SOARING SPINNING ROTI CANAI DOUGH (5 OVERLAPPING MOTION PHASES!)
    const doughPhases = [
      { x: 545, y: 455, rx: 110, ry: 34, rot: -26, a: 72, hero: false },
      { x: 510, y: 375, rx: 132, ry: 40, rot: -18, a: 108, hero: false },
      { x: 470, y: 295, rx: 158, ry: 46, rot: -11, a: 155, hero: false },
      { x: 432, y: 215, rx: 185, ry: 52, rot: -5, a: 205, hero: false },
      { x: 495, y: 148, rx: 220, ry: 62, rot: 8, a: 255, hero: true }
    ];
    for (const d of doughPhases) drawFlyingDough(d.x, d.y, d.rx, d.ry, d.rot, d.a, d.hero);

    for (let i = 0; i < 14; i++) {
      const ang = -165 + i * 16;
      const rad = (ang * Math.PI) / 180;
      const x0 = 495 + Math.cos(rad) * 188;
      const y0 = 148 + Math.sin(rad) * 60;
      const x1 = x0 + Math.cos(rad) * random(35, 95);
      const y1 = y0 + Math.sin(rad) * random(25, 65) + 12;
      track([[x0, y0], [(x0 + x1) / 2, (y0 + y1) / 2 - 8], [x1, y1]], i % 3 === 0 ? ORANGE : CREAM, random(0.45, 1.05));
    }

    // 5. HERO RIGHT FOREGROUND: TOWERING ROTI TISSUE SKYSCRAPER & CURRY BOWLS
    const trayX = 870;
    const trayY = 1015;

    plane(
      [[trayX - 240, trayY + 25], [trayX + 245, trayY + 20], [trayX + 180, trayY + 125], [trayX - 310, trayY + 135]],
      COAL,
      195,
      7,
      -20,
      NAVY
    );
    plane(ellipsePts(trayX, trayY + 10, 252, 68, -2, 24), IRON, 255);
    plane(ellipsePts(trayX, trayY, 248, 64, -2, 24), SILVER, 255, 11, -35, IRON);
    plane(ellipsePts(trayX, trayY - 2, 214, 50, -2, 24), "#dde5ec", 232);
    plane([[trayX - 185, trayY - 12], [trayX - 65, trayY - 36], [trayX - 20, trayY + 26], [trayX - 135, trayY + 34]], CREAM, 218);
    plane([[trayX + 75, trayY - 26], [trayX + 195, trayY - 8], [trayX + 152, trayY + 28], [trayX + 42, trayY + 18]], NAVY, 125);

    const apexX = 905;
    const apexY = 128;
    const baseL = 700;
    const baseR = 1068;
    const baseY = 998;

    plane([[apexX - 36, apexY + 28], [baseL - 42, baseY - 10], [baseR - 34, baseY - 16]], GOLD, 85);
    plane([[apexX, apexY], [930, 560], [1068, baseY], [950, baseY + 34], [845, baseY + 26]], AMBER, 255, 8, 46, COAL);
    plane([[apexX, apexY], [1010, 620], [1068, baseY], [995, baseY + 24], [942, 610]], "#7d3e12", 238, 7, 58, COAL);
    plane([[apexX, apexY], [818, 520], [700, baseY], [835, baseY + 32], [925, baseY + 22], [902, 540]], GOLD, 255, 10, -40, AMBER);
    plane([[apexX, apexY], [780, 560], [700, baseY], [782, baseY + 22], [848, 575]], HONEY, 245);
    plane([[apexX, apexY], [746, 615], [700, baseY], [726, baseY + 8], [774, 625]], CHALK, 235);

    plane(
      [[apexX - 2, apexY + 12], [872, 465], [935, 725], [962, baseY + 25], [938, baseY + 28], [904, 728], [854, 470]],
      "#6e3410",
      220
    );
    slash(apexX, apexY, 948, baseY + 24, COAL, 1.05, "2B");
    slash(apexX, apexY, baseL, baseY, COAL, 0.95, "2B");
    slash(apexX, apexY, baseR, baseY, COAL, 1.1, "2B");

    // Crispy blistered caramel facets & glittering sugar crystals
    for (let i = 0; i < 36; i++) {
      const t = random(0.14, 0.94);
      const y = lerp(apexY, baseY, t);
      const xl = lerp(apexX, baseL, t);
      const xr = lerp(apexX, baseR, t);
      const x = random(xl + 14, xr - 14);
      const s = random(7, 21) * (0.4 + t * 0.7);
      const col = i % 3 === 0 ? CREAM : i % 3 === 1 ? "#8c4414" : HONEY;
      plane([[x, y - s * 0.6], [x + s * 0.7, y], [x, y + s * 0.65], [x - s * 0.6, y + s * 0.1]], col, random(150, 240));
    }

    // Sleek glossy condensed-milk drizzle ribbons (crisp pen + warm caramel shadow!)
    for (let r = 0; r < 5; r++) {
      const tStart = 0.17 + r * 0.14;
      const pts = [];
      for (let k = 0; k <= 7; k++) {
        const t = Math.min(0.96, tStart + k * 0.052);
        const y = lerp(apexY, baseY, t);
        const xl = lerp(apexX, baseL, t);
        const xr = lerp(apexX, baseR, t);
        const side = k % 2 === 0 ? 0.18 : 0.82;
        pts.push([lerp(xl, xr, side + random(-0.07, 0.07)), y]);
      }
      track(pts.map(([x, y]) => [x + 3, y + 3]), "#8a4212", 1.1, "pen");
      track(pts, CREAM, 1.35, "pen");
      track(pts, "#ffffff", 0.6, "rotring");
    }

    const drips = [
      [[902, 165], [886, 310], [878, 455], [858, 620]],
      [[908, 175], [918, 345], [944, 520], [964, 705]],
      [[896, 210], [848, 390], [802, 575], [768, 780]]
    ];
    for (const dr of drips) {
      track(dr, CREAM, 1.05, "pen");
      track(dr, "#ffffff", 0.48, "rotring");
    }

    drawCurryBowl(645, 1020, 74, 24, DHAL, SILVER, CHALK);
    drawCurryBowl(765, 1082, 72, 23, SAMBAL, SILVER, ORANGE);

    // 6. FINAL FUTURIST FORCE SHARDS & RADIANT APEX RAYS
    for (let i = 0; i < 9; i++) {
      const ang = -158 + i * 22;
      const rad = (ang * Math.PI) / 180;
      const x1 = apexX + Math.cos(rad) * 24;
      const y1 = apexY + Math.sin(rad) * 24;
      const x2 = apexX + Math.cos(rad) * random(100, 200);
      const y2 = apexY + Math.sin(rad) * random(100, 200);
      slash(x1, y1, x2, y2, i % 2 === 0 ? ORANGE : CREAM, random(0.7, 1.25), "2B");
    }

    const splinters = [
      [42, 595, 255], [0, 725, 215], [640, 240, 295], [74, 1165, 215], [980, 445, 205]
    ];
    for (const [x, y, l] of splinters) {
      plane([[x, y], [x + l, y - l * 0.72], [x + 11, y + 6]], ORANGE, 245);
      slash(x, y + 13, x + l * 0.8, y + 13 - l * 0.56, COAL, 0.72);
    }

    for (let i = 0; i < 32; i++) {
      const x = random(280, 1185);
      const y = random(65, 1140);
      const l = random(14, 52);
      slash(x, y, x + l, y - l * 0.74, i % 4 === 0 ? ORANGE : i % 3 === 0 ? CREAM : COAL, 0.62);
    }

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
