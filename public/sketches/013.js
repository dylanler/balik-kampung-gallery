(function () {
  // Scene 013: Zero Point Rubber Band Skipping
  // Style: Barragán Architectural Colour-Field (inspired by BrushArena ref 099.js)

  async function setup() {
    createCanvas(1200, 1200, WEBGL);

    // Subtle whisper-flat architectural glaze (registered BEFORE scaleBrushes(6) like ref 099.js!)
    brush.add("flat_glaze", {
      type: "marker",
      weight: 3.5,
      scatter: 0,
      opacity: 3,
      spacing: 0.25,
      pressure: [1, 1],
      markerTip: false,
      noise: 0
    });

    brush.add("razor_ink", {
      type: "default",
      weight: 0.42,
      scatter: 0,
      sharpness: 0.96,
      grain: 1,
      opacity: 255,
      spacing: 0.08,
      pressure: [1, 1],
      noise: 0
    });

    brush.scaleBrushes(6);
    angleMode(DEGREES);
  }

  function fillPoly(pts, col, alpha = 255, curv = 0) {
    brush.noField();
    brush.noStroke();
    brush.noFill();
    brush.noHatch();
    brush.wash(col, alpha);
    brush.beginShape(curv);
    for (let i = 0; i < pts.length; i++) brush.vertex(pts[i][0], pts[i][1]);
    brush.endShape(true);
    brush.noWash();
  }

  // Ultra-clean whisper-subtle stucco surface modulation (strictly clipped inside wall bounds!)
  function stuccoGlaze(bounds, dir, col) {
    const [x1, y1, x2, y2] = bounds;
    brush.noField();
    brush.noFill();
    brush.noWash();
    brush.noHatch();
    brush.clip([x1, y1, x2, y2]);
    brush.set("flat_glaze", col, 1);
    if (dir === "vertical") {
      for (let x = x1 + 14; x < x2; x += 26) brush.line(x, y1, x, y2);
    } else {
      for (let y = y1 + 14; y < y2; y += 26) brush.line(x1, y, x2, y);
    }
    brush.noStroke();
    brush.noClip();
  }

  function ovalPoly(cx, cy, rx, ry, n = 18) {
    const out = [];
    for (let i = 0; i < n; i++) {
      const a = i * (360 / n);
      out.push([cx + cos(a) * rx, cy + sin(a) * ry]);
    }
    return out;
  }

  function drawMangoLeaf(x, y, ang, len, wid, col) {
    const ca = cos(ang), sa = sin(ang);
    const nx = -sa, ny = ca;
    fillPoly([
      [x, y],
      [x + ca * len * 0.42 + nx * wid, y + sa * len * 0.42 + ny * wid],
      [x + ca * len, y + sa * len],
      [x + ca * len * 0.42 - nx * wid, y + sa * len * 0.42 - ny * wid]
    ], col, 255);
  }

  function drawMangoBranch() {
    const woodDark = "#181326";
    const leafDark = "#2d6b3c";
    const leafMid = "#4c9154";
    const leafLit = "#73b568";
    const shadCol = "#96859e";

    // Connected high-noon architectural cast shadow of mango branch on cream stucco wall!
    fillPoly([[134, 152], [140, 152], [238, 224], [234, 228]], shadCol);
    fillPoly([[234, 224], [238, 220], [326, 220], [324, 225]], shadCol);
    for (const [lx, ly, a, l, w] of [
      [182, 188, 38, 66, 13], [218, 214, 15, 74, 14], [156, 204, 62, 58, 12],
      [256, 222, 32, 64, 13], [286, 214, 52, 58, 12], [234, 224, -18, 56, 11]
    ]) {
      drawMangoLeaf(lx, ly, a, l, w, shadCol);
    }

    // Crisp woody twigs poking over top-left parapet
    brush.set("razor_ink", woodDark, 2.2);
    brush.line(42, 152, 148, 112);
    brush.line(148, 112, 268, 106);
    brush.line(148, 112, 196, 70);
    brush.line(268, 106, 342, 134);
    brush.set("razor_ink", woodDark, 1.3);
    brush.line(196, 70, 256, 60);
    brush.line(268, 106, 288, 166);
    brush.noStroke();

    // Two ripening tropical golden-green mangoes hanging cleanly
    for (const [mx, my, rot] of [[252, 148, 12], [176, 156, -8]]) {
      const pts = [];
      for (let i = 0; i < 16; i++) {
        const a = i * 22.5;
        const rx = i > 8 ? 18.5 : 22;
        const ry = 29;
        const x = cos(a) * rx, y = sin(a) * ry;
        pts.push([mx + x * cos(rot) - y * sin(rot), my + x * sin(rot) + y * cos(rot)]);
      }
      fillPoly(pts, "#ebb642");
      fillPoly([[mx - 12, my - 22], [mx + 6, my - 26], [mx + 14, my - 4], [mx - 4, my - 2]], "#6fa44b");
    }

    const clusters = [
      [136, 116, -155, 86, 15, leafDark], [142, 112, -120, 78, 14, leafMid],
      [148, 112, -45, 78, 14, leafLit], [150, 116, 22, 82, 15, leafDark],
      [196, 70, -162, 72, 13, leafMid], [196, 70, -98, 66, 12, leafLit],
      [198, 70, -28, 76, 14, leafDark], [256, 60, -18, 68, 12, leafMid],
      [268, 106, -42, 74, 13, leafLit], [268, 106, 18, 86, 15, leafDark],
      [268, 106, 62, 78, 14, leafMid], [268, 106, 128, 70, 13, leafDark],
      [342, 134, 14, 68, 12, leafLit], [342, 134, 56, 62, 11, leafMid]
    ];
    for (const c of clusters) drawMangoLeaf(...c);
  }

  function drawWindowGrille() {
    const wx = 175, wy = 292, ww = 250, wh = 278;
    fillPoly([[wx, wy], [wx + ww, wy], [wx + ww, wy + wh], [wx, wy + wh]], "#231a42");
    for (let y = wy + 18; y < wy + wh - 12; y += 34) {
      fillPoly([[wx + 12, y], [wx + ww - 12, y], [wx + ww - 12, y + 10], [wx + 12, y + 10]], "#4c7296", 150);
    }
    fillPoly([[wx, wy], [wx + ww, wy], [wx + ww - 14, wy + 14], [wx + 14, wy + 14]], "#d94a38");
    fillPoly([[wx, wy + wh], [wx + ww, wy + wh], [wx + ww + 12, wy + wh + 14], [wx - 12, wy + wh + 14]], "#e0d3be");

    brush.set("razor_ink", "#f4ece0", 1.8);
    brush.rect(wx, wy, ww, wh);
    for (let x = wx + 50; x < wx + ww; x += 50) brush.line(x, wy, x, wy + wh);
    for (let y = wy + 70; y < wy + wh; y += 70) brush.line(wx, y, wx + ww, y);
    brush.set("razor_ink", "#f4ece0", 1.15);
    for (let x = wx + 25; x < wx + ww; x += 50) {
      for (let y = wy + 35; y < wy + wh; y += 70) {
        brush.line(x, y - 16, x + 14, y);
        brush.line(x + 14, y, x, y + 16);
        brush.line(x, y + 16, x - 14, y);
        brush.line(x - 14, y, x, y - 16);
      }
    }
    brush.noStroke();
  }

  // Graceful modernist stylized anchor friends holding the braided Zero Point rope!
  function drawAnchorFriend(cx, baseY, facing, shirtCol, skirtCol, inShadow = false) {
    const f = facing;
    const skin = inShadow ? "#5e362a" : "#985d3d";
    const skinD = inShadow ? "#472722" : "#7c492e";

    // Cast shadow on concrete porch
    if (!inShadow) {
      fillPoly([[cx - 32, baseY], [cx + 46, baseY - 4], [cx + 92, baseY + 18], [cx - 24, baseY + 20]], "#221548");
    }

    // Tapered athletic legs + white socks + Bata school sneakers
    fillPoly([[cx - 20 * f, baseY - 122], [cx - 4 * f, baseY - 122], [cx - 10 * f, baseY - 36], [cx - 22 * f, baseY - 36]], skin);
    fillPoly([[cx + 4 * f, baseY - 122], [cx + 20 * f, baseY - 122], [cx + 24 * f, baseY - 36], [cx + 12 * f, baseY - 36]], skinD);
    // White socks & shoes
    fillPoly([[cx - 22 * f, baseY - 38], [cx - 10 * f, baseY - 38], [cx - 8 * f, baseY - 14], [cx - 22 * f, baseY - 14]], inShadow ? "#9aa0bd" : "#f7f4ec");
    fillPoly([[cx + 12 * f, baseY - 38], [cx + 24 * f, baseY - 38], [cx + 26 * f, baseY - 14], [cx + 12 * f, baseY - 14]], inShadow ? "#8a90ad" : "#f7f4ec");
    fillPoly([[cx - 28 * f, baseY - 16], [cx - 4 * f, baseY - 16], [cx + 4 * f, baseY], [cx - 28 * f, baseY]], inShadow ? "#a4a8c4" : "#fbf8f2");
    fillPoly([[cx + 8 * f, baseY - 16], [cx + 32 * f, baseY - 16], [cx + 40 * f, baseY], [cx + 8 * f, baseY]], inShadow ? "#9296b4" : "#fbf8f2");

    // Gently A-line school skirt/shorts
    fillPoly([[cx - 24 * f, baseY - 212], [cx + 24 * f, baseY - 212], [cx + 36 * f, baseY - 116], [cx - 32 * f, baseY - 116]], skirtCol);

    // Tapered shirt torso
    fillPoly([[cx - 22 * f, baseY - 304], [cx + 22 * f, baseY - 304], [cx + 26 * f, baseY - 208], [cx - 24 * f, baseY - 208]], shirtCol);

    // Expressive outstretched arm gripping the braided elastic cord!
    fillPoly([[cx + 12 * f, baseY - 294], [cx + 44 * f, baseY - 266], [cx + 34 * f, baseY - 246], [cx + 4 * f, baseY - 270]], shirtCol); // sleeve
    fillPoly([[cx + 32 * f, baseY - 264], [cx + 76 * f, baseY - 242], [cx + 70 * f, baseY - 228], [cx + 26 * f, baseY - 250]], skin);
    fillPoly(ovalPoly(cx + 74 * f, baseY - 236, 9, 8, 12), skin); // gripped fist!

    // Graceful neck, rounded profile head & neat bob/ponytail
    fillPoly([[cx - 8 * f, baseY - 318], [cx + 8 * f, baseY - 318], [cx + 10 * f, baseY - 300], [cx - 10 * f, baseY - 300]], skin);
    fillPoly(ovalPoly(cx + 2 * f, baseY - 336, 21, 23, 18), skin);
    fillPoly([
      [cx - 22 * f, baseY - 336], [cx - 18 * f, baseY - 360], [cx + 10 * f, baseY - 362],
      [cx + 22 * f, baseY - 348], [cx + 6 * f, baseY - 344], [cx - 8 * f, baseY - 334],
      [cx - 12 * f, baseY - 310], [cx - 28 * f, baseY - 314]
    ], "#14111c");
  }

  function drawRubberBandChain() {
    // Unmistakable Malaysian Getah Zero Point — interlocking braided elastic loops!
    const x0 = 172, y0 = 666;
    const x1 = 1012, y1 = 674;
    const cols = ["#d94a38", "#ebb642", "#4c9154", "#e36836", "#f4c842"];

    // Crisp violet cast shadow of braided cord hovering on concrete apron
    brush.set("razor_ink", "#221548", 2.8);
    brush.spline([[x0 + 34, 942], [595, 962], [x1 + 10, 948]], 0.45);
    brush.noStroke();

    // Subtle taut elastic vibration echo just beneath cord
    brush.set("razor_ink", "#f4c842", 0.72);
    brush.spline([[x0 + 50, y0 + 20], [592, y0 + 46], [x1 - 50, y1 + 18]], 0.5);
    brush.noStroke();

    const links = 44;
    for (let i = 0; i < links; i++) {
      const t = (i + 0.5) / links;
      const sag = sin(t * 180) * 28;
      const cx = lerp(x0, x1, t), cy = lerp(y0, y1, t) + sag;
      const col = cols[i % cols.length];
      // Alternating tilted braided oval rubber-band loop!
      const tilt = i % 2 === 0 ? 18 : -18;
      const pts = [];
      for (let k = 0; k < 12; k++) {
        const a = k * 30;
        const px = cos(a) * 14, py = sin(a) * 6.5;
        pts.push([cx + px * cos(tilt) - py * sin(tilt), cy + px * sin(tilt) + py * cos(tilt)]);
      }
      fillPoly(pts, col);
      // Tiny dark pinch hole inside braided loop
      brush.set("razor_ink", "#221528", 0.75);
      brush.line(cx - 5, cy, cx + 5, cy);
      brush.noStroke();
    }

    // Fine sunlit highlight gliding along upper rim of rubber chain
    brush.set("razor_ink", "#fff5db", 0.7);
    brush.spline([[x0, y0 - 5], [592, (y0 + y1) * 0.5 + 22], [x1, y1 - 5]], 0.5);
    brush.noStroke();
  }

  function drawLeapingGirl() {
    // Seamless, graceful, joyful leaping Malaysian schoolgirl clearing the rubber band!
    const skin = "#a46642";
    const skinD = "#824d30";
    const blouse = "#fbf8f1";
    const blouseShad = "#d4d0de";
    const pinafore = "#1b3668";
    const pinaforeLit = "#3660a8";
    const hair = "#11101b";

    // Crisp Barragán mid-air shadow hovering directly underneath her leap on sunlit porch!
    for (const s of [
      [[472, 906], [658, 900], [682, 920], [486, 926]],
      [[406, 902], [482, 904], [488, 916], [400, 914]],
      [[650, 898], [738, 902], [734, 916], [644, 912]],
      [[538, 892], [616, 888], [622, 904], [536, 906]]
    ]) {
      fillPoly(s, "#221548");
    }

    // Trailing arm flung backward with graceful hand
    fillPoly([[530, 392], [462, 364], [406, 344], [402, 358], [456, 384], [522, 414]], skinD);
    fillPoly(ovalPoly(402, 350, 9, 7, 12), skinD);

    // Seamless connected trailing leg tucked cleanly up & back!
    fillPoly([
      [544, 502], [574, 514], [500, 568], [482, 570], [428, 534], [442, 516],
      [486, 544], [534, 504]
    ], skinD);
    // White sock + Bata shoe on trailing leg
    fillPoly([[442, 516], [412, 496], [400, 514], [428, 534]], blouse);
    fillPoly([[412, 496], [384, 486], [374, 512], [406, 524]], blouse);
    fillPoly([[384, 486], [374, 512], [382, 518], [392, 490]], "#d94a38");

    // White short-sleeved school blouse & collar
    fillPoly([[526, 374], [596, 366], [612, 434], [534, 444]], blouse);
    fillPoly([[578, 368], [598, 366], [612, 434], [586, 438]], blouseShad);
    fillPoly([[528, 378], [488, 364], [478, 394], [524, 412]], blouse);

    // Flaring pleated navy Malaysian school pinafore!
    fillPoly([[538, 374], [556, 372], [562, 436], [542, 438]], pinafore);
    fillPoly([[578, 370], [594, 368], [598, 434], [582, 436]], pinafore);
    fillPoly([[534, 432], [608, 428], [648, 502], [582, 532], [490, 528], [482, 480]], pinafore);
    fillPoly([[546, 436], [568, 434], [546, 524], [516, 522]], pinaforeLit);
    fillPoly([[582, 434], [604, 430], [636, 502], [602, 516]], pinaforeLit);

    // Seamless connected lead leg tucked high over the elastic cord!
    fillPoly([
      [592, 494], [670, 506], [676, 522], [696, 582], [668, 590], [648, 530], [584, 522]
    ], skin);
    fillPoly([[694, 578], [704, 608], [676, 616], [668, 586]], blouse);
    fillPoly([[704, 604], [748, 606], [744, 628], [676, 624]], blouse);
    fillPoly([[676, 622], [744, 626], [742, 632], [676, 628]], pinafore);

    // Lead arm outstretched joyfully forward
    fillPoly([[588, 372], [628, 384], [618, 412], [582, 402]], blouse);
    fillPoly([[622, 386], [684, 374], [734, 348], [742, 364], [688, 392], [620, 408]], skin);
    fillPoly(ovalPoly(740, 354, 9, 7, 12), skin);

    // Graceful rounded head, joyful profile & streaming windblown ponytail + red ribbon!
    fillPoly([[550, 350], [576, 348], [580, 374], [550, 376]], skin);
    fillPoly(ovalPoly(570, 326, 28, 30, 20), skin);
    fillPoly([
      [536, 336], [538, 298], [568, 284], [596, 298], [590, 314], [556, 316], [548, 344]
    ], hair);
    fillPoly([
      [538, 306], [482, 284], [430, 292], [462, 316], [508, 324], [538, 322]
    ], hair);
    fillPoly([[524, 302], [542, 296], [544, 322], [524, 318]], "#d94a38");

    // Precision architectural razor-ink outlines
    brush.set("razor_ink", "#11101b", 0.9);
    brush.line(534, 432, 490, 528);
    brush.line(608, 428, 648, 502);
    brush.spline([[538, 306], [482, 284], [430, 292]], 0.45);
    brush.noStroke();
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(1309);
    noiseSeed(1309);

    const skyCobalt = "#4d98d4";
    const creamWall = "#f4ece0";
    const creamCoping = "#ffffff";
    const coralWall = "#d94a38";
    const coralCoping = "#f06854";
    const marigoldBand = "#ebb642";
    const concreteApron = "#dfcaa8";
    const apronJoint = "#c5af8d";

    const vReturnLit = "#362166";
    const vReturnDeep = "#1e1040";
    const vOnCream = "#291754";
    const vOnCoral = "#33164d";
    const vOnApron = "#221548";

    background(skyCobalt);

    // 1. Crisp Tropical Cobalt Sky (clean smooth architectural color-field!)
    fillPoly([[0, 0], [1200, 0], [1200, 175], [0, 175]], skyCobalt);
    stuccoGlaze([0, 0, 1200, 150], "horizontal", "#367bb8");

    // 2. Monumental Cream Malaysian Terrace Wall (x: 0..780, y: 150..816)
    fillPoly([[0, 150], [780, 150], [780, 816], [0, 816]], creamWall);
    stuccoGlaze([0, 155, 780, 740], "vertical", "#e2d6c3");
    fillPoly([[0, 150], [780, 150], [780, 155], [0, 155]], creamCoping);

    // Bold marigold architectural porch dado band
    fillPoly([[0, 742], [780, 742], [780, 816], [0, 816]], marigoldBand);
    stuccoGlaze([0, 742, 780, 816], "horizontal", "#d49d28");

    // 3. Projecting Coral-Terracotta Courtyard Wall (x: 798..1200, y: 88..892)
    fillPoly([[798, 88], [1200, 88], [1200, 892], [798, 822]], coralWall);
    stuccoGlaze([800, 96, 1200, 680], "vertical", "#bd3928");
    fillPoly([[798, 88], [1200, 88], [1200, 93], [798, 93]], coralCoping);

    // Architectural corner return step
    fillPoly([[780, 88], [798, 88], [798, 668], [780, 688]], vReturnLit);

    // 4. Sunlit Concrete Porch Apron (y: 816..1200)
    fillPoly([[0, 816], [780, 816], [780, 1200], [0, 1200]], concreteApron);
    fillPoly([[780, 816], [1200, 892], [1200, 1200], [780, 1200]], concreteApron);
    stuccoGlaze([0, 822, 885, 1200], "horizontal", "#cbb28b");
    fillPoly([[0, 816], [685, 816], [685, 819], [0, 819]], apronJoint);
    fillPoly([[0, 1020], [890, 1020], [890, 1023], [0, 1023]], apronJoint);
    fillPoly([[380, 816], [335, 1200], [339, 1200], [384, 816]], apronJoint);

    // 5. Recessed Malaysian Security Grille Window
    drawWindowGrille();

    // 6. Sharp Barragán Diagonal Deep-Violet Shadow Cut
    fillPoly([[678, 816], [780, 688], [780, 816]], vOnCream);
    fillPoly([[780, 688], [798, 668], [798, 822], [780, 816]], vReturnDeep);
    fillPoly([[798, 668], [1200, 165], [1200, 892], [798, 822]], vOnCoral);
    fillPoly([[678, 816], [780, 816], [1200, 892], [1200, 1200], [888, 1200]], vOnApron);

    // 7. Tropical Mango Branch Overhanging Parapet
    drawMangoBranch();

    // 8. Two Stylized Anchor Friends Holding the Rubber Band Ends
    drawAnchorFriend(102, 902, 1, "#ebb642", "#1b3668", false);
    drawAnchorFriend(1084, 910, -1, "#cfcce0", "#132145", true);

    // 9. Taut Braided Zero Point Rubber Band Chain
    drawRubberBandChain();

    // 10. Hero Joyful Schoolgirl Suspended Mid-Leap Above the Cord!
    drawLeapingGirl();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
