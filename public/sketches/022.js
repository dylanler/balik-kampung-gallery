(function () {
  // Scene 022: Chalking White School Shoes on Sunday Night (Kapur Kasut Sekolah Malam Ahad)
  // Style: Expressionist Spotlight Stage-Flat (inspired by BrushArena ref 033.js)

  const C = {
    ink: "#090C12",
    nightDeep: "#0D131F",
    nightMid: "#162030",
    nightSlate: "#243247",
    amber: "#E6A94C",
    amberHot: "#F7D382",
    chalkWhite: "#FAF9F5",
    chalkPure: "#FFFFFF",
    chalkMid: "#D5DDE6",
    chalkShade: "#8F9FB3",
    chalkDeep: "#43546B",
    bottleBlue: "#2668B2",
    bottleHi: "#559BE8",
    bottleDark: "#123666",
    newsLight: "#E6DEC8",
    newsMid: "#C3B9A3",
    hoseGreen: "#1C493E",
    hoseHi: "#3E7A68"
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

  function slab(pts, col, alpha = 255) {
    resetBrush();
    brush.wash(col, alpha);
    brush.beginShape(0);
    for (const [x, y] of pts) brush.vertex(x, y);
    brush.endShape(CLOSE);
    resetBrush();
  }

  function edge(pts, col = C.ink, weight = 1.0, tool = "marker") {
    resetBrush();
    brush.set(tool, col, weight);
    for (let i = 1; i < pts.length; i++) {
      brush.line(pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1]);
    }
    resetBrush();
  }

  function hatchFace(pts, spacing, angle, col, weight = 0.6, tool = "charcoal") {
    resetBrush();
    brush.hatchStyle(tool, col, weight);
    brush.hatch(spacing, angle, { rand: 0.2, continuous: false });
    brush.beginShape(0);
    for (const [x, y] of pts) brush.vertex(x, y);
    brush.endShape(CLOSE);
    resetBrush();
  }

  function drawStageBackdrop() {
    slab([[-10, -10], [1210, -10], [1210, 1210], [-10, 1210]], C.ink);

    // Tilted Caligari Expressionist terrace-house porch back wall
    const backWall = [[-15, -10], [1215, -10], [1215, 650], [-15, 556]];
    slab(backWall, C.nightMid);
    hatchFace(backWall, 14, -52, "#0E1522", 0.68);
    hatchFace(backWall, 24, 32, "#243247", 0.44);

    // Warm sunlit-amber Malaysian terrace screen doorway glowing into Sunday night!
    const doorFrame = [[24, 42], [258, 92], [234, 584], [10, 560]];
    slab(doorFrame, "#141C2B");
    const doorGlow = [[50, 72], [230, 114], [208, 562], [38, 544]];
    slab(doorGlow, C.amber);
    slab([[50, 72], [156, 98], [140, 552], [38, 544]], C.amberHot);
    for (let i = 0; i < 6; i++) {
      edge([[46, 124 + i * 72], [226, 154 + i * 72]], C.ink, 1.25, "marker");
    }
    edge([[138, 94], [122, 552]], C.ink, 1.35, "marker");
    edge([...doorFrame, doorFrame[0]], C.ink, 1.7, "marker");

    // Angular right porch pillar & shadow iron gate bars
    const pillar = [[948, -10], [1215, -10], [1215, 675], [982, 642]];
    slab(pillar, "#111825");
    hatchFace(pillar, 11, 56, "#253347", 0.65);
    hatchFace(pillar, 19, -28, "#080B10", 0.72);
    edge([[948, -10], [982, 642]], C.ink, 1.75, "marker");

    // Concrete porch drying step plinth
    const plinthTop = [[-15, 556], [1215, 650], [1215, 706], [-15, 614]];
    const plinthFront = [[-15, 614], [1215, 706], [1215, 758], [-15, 670]];
    slab(plinthTop, "#2A3648");
    slab(plinthFront, "#192230");
    hatchFace(plinthFront, 11, -48, "#0B101A", 0.65);
    edge([[-15, 556], [1215, 650]], C.ink, 1.55, "charcoal");
    edge([[-15, 614], [1215, 706]], C.ink, 1.45, "marker");

    // Slanted cement terrace apron
    const floor = [[-15, 670], [1215, 758], [1215, 1215], [-15, 1215]];
    slab(floor, "#181F2B");
    hatchFace(floor, 18, 12, "#10151E", 0.56);
    hatchFace(floor, 26, -34, "#273244", 0.42);

    // Coiled green Malaysian porch garden hose on left edge
    for (let k = 0; k < 3; k++) {
      const r = 72 - k * 16;
      resetBrush();
      brush.set("marker", C.ink, 3.8);
      brush.circle(122, 818 + k * 6, r, 0.12);
      brush.set("charcoal", C.hoseGreen, 2.4);
      brush.circle(122, 818 + k * 6, r, 0.12);
      brush.set("2B", C.hoseHi, 0.85);
      brush.arc(122, 818 + k * 6, r - 4, -140, -15);
      resetBrush();
    }
  }

  function drawLuminousSpotlightCone() {
    // Dramatic tiered theatrical porch-bulb cone slashing cleanly from overhead!
    slab([[348, -15], [685, -15], [1165, 1135], [98, 1075]], "#2D3642", 145);
    slab([[410, -15], [625, -15], [1052, 1072], [176, 1020]], "#76694D", 140);
    slab([[468, -15], [574, -15], [935, 1005], [262, 962]], "#D6B46B", 128);
    // Seamless amber filament warmth sweeping all the way down the center of the spotlight cone!
    slab([[490, -15], [552, -15], [820, 965], [322, 935]], C.amberHot, 54);

    // Radiant chalk-cream floor light pool around the drying shoes & cobalt bottle
    slab([[176, 742], [998, 790], [1076, 1080], [128, 1028]], "#E6CA85", 160);
    slab([[256, 768], [886, 808], [952, 1026], [212, 984]], "#FAF0CE", 150);

    // Crisp diagonal theatrical dust shafts inside spotlight
    for (let i = 0; i < 48; i++) {
      const t = random(0, 1);
      const sx = lerp(420, 615, t) + random(-28, 28);
      const sy = random(15, 520);
      const len = random(45, 145);
      const slopeX = lerp(-0.3, 0.38, t);
      edge([[sx, sy], [sx + len * slopeX, sy + len]], i % 2 === 0 ? "#FAF0CC" : "#B59C68", random(0.18, 0.42), "2B");
    }
  }

  function drawSpreadNewspaper() {
    // Spread Sunday-night old newspaper sheets beneath the shoes
    const sheetBack = [[156, 792], [724, 760], [774, 1052], [108, 1034]];
    const sheetFront = [[360, 766], [1046, 814], [998, 1116], [302, 1060]];

    slab(sheetBack.map(([x, y]) => [x - 10, y + 12]), C.ink, 200);
    slab(sheetFront.map(([x, y]) => [x + 12, y + 14]), C.ink, 200);
    slab(sheetBack, C.newsMid);
    slab(sheetFront, C.newsLight);
    // Fold crease down middle of front newspaper spread
    slab([[686, 788], [722, 790], [688, 1090], [650, 1086]], "#CCC1A8");

    // Crisp high-contrast newsprint masthead bars, photo frame & ruled column text marks!
    slab([[406, 800], [648, 814], [646, 830], [404, 816]], "#323438");
    slab([[742, 822], [972, 838], [970, 854], [740, 838]], "#323438");
    const drawCol = (x, y, w, h, n) => {
      for (let i = 0; i < n; i++) {
        const ly = y + (i / n) * h;
        edge([[x, ly], [x + w * random(0.76, 1.0), ly + w * 0.055]], "#57534C", 0.45, "2B");
      }
    };
    drawCol(398, 848, 108, 155, 11);
    drawCol(526, 856, 106, 155, 11);
    drawCol(740, 872, 108, 165, 11);
    drawCol(866, 882, 104, 162, 11);
    drawCol(192, 836, 118, 148, 9);
    // Newsprint halftone photo box
    slab([[748, 954], [850, 962], [844, 1030], [742, 1022]], "#76736C");
    hatchFace([[748, 954], [850, 962], [844, 1030], [742, 1022]], 5.5, -45, "#2F3136", 0.5, "2B");

    edge([...sheetBack, sheetBack[0]], C.ink, 1.4, "marker");
    edge([...sheetFront, sheetFront[0]], C.ink, 1.45, "marker");
    edge([[686, 788], [650, 1086]], "#6B6357", 0.85, "2B");

    // Powdery chalk smudges on the newspaper surface
    resetBrush();
    brush.fill(C.chalkPure, 175);
    brush.fillBleed(0.3, "out");
    brush.circle(455, 974, 58);
    brush.circle(645, 966, 52);
    brush.circle(806, 976, 38);
    resetBrush();
  }

  function drawSculptedBataShoe(cx, cy, s, flipX = 1, tiltDeg = 0) {
    // Unmistakable, cleanly sculpted white Bata canvas Malaysian school shoe blazing under the spotlight!
    push();
    translate(cx, cy);
    rotate(tiltDeg);
    scale(flipX * s, s);

    // Sharp dramatic angular cast shadow streaking across the newspaper
    slab([[-178, 88], [182, 92], [242, 148], [-224, 138]], C.ink, 220);

    // 1. Thick white rubber vulcanized outsole + dark tread lower edge
    const sole = [[-174, 54], [176, 50], [184, 78], [166, 94], [-162, 96], [-180, 82]];
    slab(sole, "#EDF0EC");
    slab([[-178, 78], [182, 74], [166, 94], [-162, 96]], C.chalkShade);
    hatchFace([[-178, 78], [182, 74], [166, 94], [-162, 96]], 6.5, -38, C.chalkDeep, 0.52, "2B");

    // 2. Crisp curved Bata canvas upper silhouette (clean un-speckled glowing chalk-white!)
    const upper = [
      [-166, 56], [-170, -18], [-152, -82], [-86, -98],
      [-32, -52], [36, -48], [116, -20], [164, 16], [176, 52]
    ];
    slab(upper, C.chalkWhite);

    // Sculpted cool slate-blue planar shading along rear heel counter & sole welt!
    const heelCounter = [[-166, 56], [-170, -18], [-152, -82], [-108, -74], [-96, 54]];
    slab(heelCounter, C.chalkMid);
    hatchFace(heelCounter, 8.5, -58, "#6A7D94", 0.45, "2B");
    // Crisp curved heel seam stitch
    edge([[-108, -74], [-96, 54]], "#4E6078", 0.85, "2B");

    // 3. Deep dark ankle collar interior opening & sculpted white canvas tongue
    const interior = [[-148, -80], [-108, -94], [-64, -92], [-34, -56], [-88, -42], [-132, -54]];
    slab(interior, "#141D2C");
    hatchFace(interior, 5.5, 45, C.ink, 0.72, "charcoal");
    const tongue = [[-74, -92], [-26, -126], [22, -96], [-12, -46], [-56, -50]];
    slab(tongue, C.chalkPure);
    slab([[-74, -92], [-46, -108], [-32, -48], [-56, -50]], C.chalkMid);
    edge([...tongue, tongue[0]], C.ink, 1.35, "marker");

    // 4. Iconic ribbed blinding-white rubber toe-cap & curved canvas quarter seam!
    const toeCap = [[96, 52], [112, -22], [154, 4], [174, 38], [176, 52]];
    slab(toeCap, C.chalkPure);
    // Crisp toe-cap rim curve + bumper ribbing
    edge([[96, 52], [112, -22]], C.ink, 1.35, "marker");
    edge([[156, 12], [172, 46]], "#8E9EB0", 0.75, "2B");
    edge([[144, 4], [160, 50]], "#AAB7C4", 0.65, "2B");
    // Side decorative Bata quarter stitch arc
    resetBrush();
    brush.set("2B", "#62748A", 0.8);
    brush.spline([[-56, -42], [-34, 4], [-22, 54]], 0.5);
    resetBrush();

    // 5. Crisp Eyestay Panel, 5 Dark Metal Eyelets & High-Contrast Criss-Cross Shoelaces!
    const eyestay = [[-44, -58], [26, -48], [104, -18], [92, 4], [16, -24], [-52, -34]];
    slab(eyestay, C.chalkPure);
    edge([...eyestay, eyestay[0]], "#47596E", 0.95, "2B");

    for (let i = 0; i < 5; i++) {
      const t = i / 4;
      const ex = lerp(-34, 84, t);
      const ey = lerp(-43, -8, t);
      // Crisp lace shadow beneath white cotton lace band so laces pop vividly!
      edge([[ex - 3, ey - 1], [ex + 17, ey - 22]], "#4F6075", 2.3, "marker");
      edge([[ex - 5, ey - 3], [ex + 15, ey - 24]], C.chalkPure, 1.7, "marker");
      // Metal lace eyelet ring
      resetBrush();
      brush.wash("#222F40", 255); brush.circle(ex, ey, 5.2);
      brush.wash(C.chalkPure, 255); brush.circle(ex, ey, 2.1);
      resetBrush();
    }
    // Untied flopping white shoelace bow & tails draping across the newspaper!
    resetBrush();
    brush.set("marker", "#4B5B70", 2.1);
    brush.spline([[6, -48], [-16, -10], [-4, 34], [24, 62], [58, 86]], 0.55);
    brush.set("marker", C.chalkPure, 1.45);
    brush.spline([[4, -50], [-18, -12], [-6, 32], [22, 60], [56, 84]], 0.55);
    resetBrush();

    // Iconic cobalt-blue Bata foxing pinstripe along the rubber sole!
    edge([[-174, 64], [178, 60]], C.bottleBlue, 1.5, "marker");

    // Razor-sharp Expressionist black marker contours locking every plane cleanly!
    edge([...upper, upper[0]], C.ink, 1.85, "marker");
    edge([...sole, sole[0]], C.ink, 1.75, "marker");

    pop();
  }

  function drawChalkBottleAndBlock() {
    // Vivid cobalt liquid white shoe-cleaner bottle with rounded chalk-soaked sponge dauber!
    push();
    translate(892, 766);
    rotate(7);

    slab([[-54, 162], [60, 162], [178, 224], [26, 220]], C.ink, 215);

    const body = [[-64, -74], [64, -74], [76, 162], [-76, 162]];
    slab(body, C.bottleBlue);
    slab([[-64, -74], [-22, -74], [-26, 162], [-76, 162]], C.bottleHi);
    const rShade = [[24, -74], [64, -74], [76, 162], [28, 162]];
    slab(rShade, C.bottleDark);
    hatchFace(rShade, 7.5, -50, C.ink, 0.55, "charcoal");

    // Iconic white wraparound Kiwi/Bata cleaner label with crisp graphic shoe badge
    const label = [[-69, -22], [69, -22], [72, 110], [-72, 110]];
    slab(label, C.chalkWhite);
    slab([[26, -22], [69, -22], [72, 110], [28, 110]], C.chalkMid);
    slab([[-70, -6], [70, -6], [71, 14], [-71, 14]], C.bottleBlue);
    // Stylized shoe graphic on bottle label
    slab([[-42, 34], [38, 34], [48, 62], [-42, 62]], C.bottleBlue);
    slab([[-36, 48], [40, 48], [42, 56], [-36, 56]], C.amber);
    edge([[-46, 80], [46, 80]], C.bottleDark, 1.35, "marker");
    edge([[-34, 94], [34, 94]], C.bottleBlue, 0.9, "2B");

    // Shoulder, ribbed neck & chalk-white sponge applicator dome
    const shoulder = [[-64, -74], [-36, -120], [36, -120], [64, -74]];
    slab(shoulder, C.bottleBlue);
    slab([[-64, -74], [-36, -120], [-12, -120], [-22, -74]], C.bottleHi);
    const neck = [[-36, -160], [36, -160], [38, -118], [-38, -118]];
    slab(neck, C.chalkWhite);
    for (let x = -28; x <= 28; x += 9) edge([[x, -158], [x, -120]], "#7D8C9E", 0.55, "2B");
    const dome = [[-30, -160], [-24, -188], [0, -200], [24, -188], [30, -160]];
    slab(dome, C.chalkPure);
    slab([[8, -194], [24, -188], [30, -160], [8, -160]], C.chalkMid);
    // Wet white chalk drip running down collar
    slab([[-18, -160], [-9, -160], [-11, -130], [-19, -136]], C.chalkPure);

    edge([...body, body[0]], C.ink, 1.85, "marker");
    edge([...shoulder, shoulder[0]], C.ink, 1.65, "marker");
    edge([...neck, neck[0]], C.ink, 1.5, "marker");
    edge([...dome, dome[0]], C.ink, 1.6, "marker");
    edge([...label, label[0]], C.ink, 1.15, "marker");
    pop();

    // Solid white rectangular kapur kasut chalk block resting on foreground newspaper!
    const bx = 674, by = 968;
    slab([[bx - 52, by + 32], [bx + 76, by + 24], [bx + 116, by + 56], [bx - 22, by + 62]], C.ink, 215);
    const cTop = [[bx - 58, by - 14], [bx + 36, by - 34], [bx + 76, by - 4], [bx - 18, by + 16]];
    const cFront = [[bx - 58, by - 14], [bx - 18, by + 16], [bx - 18, by + 54], [bx - 58, by + 26]];
    const cSide = [[bx - 18, by + 16], [bx + 76, by - 4], [bx + 76, by + 34], [bx - 18, by + 54]];
    slab(cTop, C.chalkPure);
    slab(cFront, "#E8EAE4");
    slab(cSide, "#B7C3D0");
    hatchFace(cSide, 6, -45, "#4E5F73", 0.5, "2B");
    edge([...cTop, cTop[0]], C.ink, 1.45, "marker");
    edge([...cFront, cFront[0]], C.ink, 1.45, "marker");
    edge([...cSide, cSide[0]], C.ink, 1.45, "marker");
  }

  function drawForegroundStageWings() {
    const leftWing = [[-20, 882], [92, 922], [58, 988], [164, 1054], [116, 1118], [218, 1218], [-20, 1218]];
    const rightWing = [[1220, 865], [1110, 918], [1142, 976], [1048, 1056], [1092, 1126], [990, 1218], [1220, 1218]];
    slab(leftWing, C.nightDeep);
    slab(rightWing, C.nightDeep);
    hatchFace(leftWing, 11, -50, "#2C3A4E", 0.65);
    hatchFace(rightWing, 11, 50, "#2C3A4E", 0.65);
    edge(leftWing, C.ink, 1.8, "marker");
    edge(rightWing, C.ink, 1.8, "marker");
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(2219);
    noiseSeed(2219);
    background(C.ink);

    drawStageBackdrop();
    drawLuminousSpotlightCone();
    drawSpreadNewspaper();

    drawSculptedBataShoe(372, 720, 1.12, 1, -11);
    drawSculptedBataShoe(566, 816, 1.18, -1, 8);

    drawChalkBottleAndBlock();
    drawForegroundStageWings();

    resetBrush();
    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
