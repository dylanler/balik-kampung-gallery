(function () {
  // Scene 040: Telekom Coin Payphone at Dusk (Pondok Telefon Awam Telekom)
  // Style: Bleach-Bypass Silver & Burnt-Orange Still (BA #037 inspired — CINEMATIC POLISH!)

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    angleMode(DEGREES);
    brush.scaleBrushes(6);
  }

  function shape(pts, curve = 0) {
    brush.beginShape(curve);
    for (const [x, y] of pts) brush.vertex(x, y);
    brush.endShape(CLOSE);
  }

  function flat(pts, col, alpha = 255) {
    brush.noStroke();
    brush.noFill();
    brush.noHatch();
    brush.noMass();
    brush.wash(col, alpha);
    shape(pts);
    brush.noWash();
  }

  function strokeCurve(pts, col, weight = 0.45, tool = "2B") {
    brush.noFill();
    brush.noWash();
    brush.noHatch();
    brush.noMass();
    brush.set(tool, col, weight);
    if (pts.length === 2) brush.line(pts[0][0], pts[0][1], pts[1][0], pts[1][1]);
    else brush.spline(pts, 0.35);
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(4037);
    noiseSeed(4037);
    background("#080A0B");
    brush.noField();

    // 1. JET-BLACK CINEMATIC WIDESCREEN FILM GATE
    brush.noStroke();
    brush.wash("#080A0B", 255);
    brush.rect(0, 0, 1200, 1200, "corner");
    brush.noWash();

    const TOP = 158;
    const BOT = 1042;
    brush.clip([0, TOP, 1200, BOT]);

    // 2. DRAINED BLEACH-BYPASS PEWTER DUSK SKY (Smooth moody layers + crisp fine 2B hatching, zero muddy blobs!)
    flat([[0, TOP], [1200, TOP], [1200, BOT], [0, BOT]], "#6d7579");
    flat([[0, TOP], [1200, TOP], [1200, 415], [920, 442], [620, 402], [310, 446], [0, 405]], "#3b4348");
    flat([[0, TOP], [1200, TOP], [1200, 312], [860, 342], [490, 304], [190, 348], [0, 315]], "#232a2f");
    // Bleached silvery horizon break behind shoplots
    flat([[0, 445], [290, 428], [580, 452], [930, 424], [1200, 438], [1200, 585], [0, 595]], "#9aa1a3", 160);
    flat([[0, 520], [1200, 505], [1200, 625], [0, 625]], "#b2b8b9", 85);

    // Fine directional '2B' overcast grain hatching across the twilight sky
    brush.noStroke();
    brush.noWash();
    brush.hatchStyle("2B", "#2e363b", 0.36);
    brush.hatch(9, 4, { rand: 0.65, gradient: 0.55 });
    shape([[0, TOP + 15], [1200, TOP + 15], [1200, 470], [640, 445], [0, 480]]);
    brush.noHatch();

    // Subtle thin windswept cloud filaments (fine 2B/charcoal weight, never chunky!)
    for (let i = 0; i < 68; i++) {
      const x = random(-120, 1120), y = random(TOP + 22, 535);
      strokeCurve([
        [x, y],
        [x + random(55, 115), y + random(-7, 7)],
        [x + random(145, 275), y + random(-9, 9)]
      ], random(["#2d3439", "#545d62", "#adb4b5"]), random(0.14, 0.30), "2B");
    }

    // 3. SILHOUETTED MALAYSIAN SHOPLOT FIVE-FOOT WAY (LEFT & MIDGROUND)
    flat([[0, 382], [468, 382], [492, 418], [578, 418], [578, 744], [0, 744]], "#232a2f");
    // Pitched shophouse tiled roof overhang & deep under-eave shadow
    flat([[0, 382], [472, 382], [492, 420], [0, 420]], "#12171b");
    flat([[0, 420], [492, 420], [492, 434], [0, 434]], "#0c1013");

    // Upper-floor shuttered timber louvre windows
    for (let wx = 44; wx <= 368; wx += 92) {
      flat([[wx, 448], [wx + 56, 448], [wx + 56, 548], [wx, 548]], "#434c51");
      for (let ly = 458; ly <= 540; ly += 11) {
        strokeCurve([[wx + 3, ly], [wx + 53, ly]], "#161c20", 0.30, "2B");
      }
      // Window sill catchlight
      strokeCurve([[wx - 4, 549], [wx + 60, 549]], "#8f9698", 0.35, "2B");
    }

    // Ground-floor five-foot way (kaki lima) colonnade pillars & pulled-down corrugated shutters
    flat([[0, 582], [546, 582], [546, 744], [0, 744]], "#161c20");
    for (let ax = 36; ax <= 420; ax += 136) {
      flat([[ax, 608], [ax + 98, 608], [ax + 98, 744], [ax, 744]], "#2d353a");
      for (let sy = 620; sy <= 738; sy += 10) {
        strokeCurve([[ax + 4, sy], [ax + 94, sy]], "#12171b", 0.28, "2B");
      }
    }

    // Detailed Parked Malaysian Kapchai Scooter silhouette beside the five-foot way!
    // Wheels, legshield, seat & handlebars
    brush.noStroke();
    brush.wash("#0d1215", 255);
    brush.circle(382, 742, 22, 0.08);
    brush.circle(472, 742, 22, 0.08);
    brush.noWash();
    strokeCurve([[382, 742], [382, 742]], "#777e81", 0.5, "2B");
    brush.set("2B", "#788084", 0.35);
    brush.circle(382, 742, 13, 0);
    brush.circle(472, 742, 13, 0);
    flat([
      [362, 718], [392, 686], [434, 690], [454, 650], [474, 652], [468, 694],
      [488, 722], [452, 738], [374, 738]
    ], "#101519");
    // Tiny handlebar & mirror catchlight
    strokeCurve([[456, 650], [472, 634]], "#8d9699", 0.35, "2B");

    // Drooping Malaysian utility cables & pale silver streetlight pole!
    strokeCurve([[0, 330], [380, 392], [740, 366], [1200, 326]], "#151a1e", 0.36, "2B");
    strokeCurve([[0, 354], [410, 418], [820, 384], [1200, 344]], "#1d2429", 0.28, "2B");

    flat([[558, 294], [566, 294], [570, 744], [556, 744]], "#161c20");
    flat([[558, 294], [612, 276], [614, 286], [560, 304]], "#161c20");
    // Soft multi-ring hazy bleached streetlight glow!
    brush.noStroke();
    brush.wash("#c8cece", 28);
    brush.circle(610, 286, 86, 0.15);
    brush.wash("#dce0df", 45);
    brush.circle(610, 286, 44, 0.12);
    brush.wash("#f5f5ef", 165);
    brush.circle(610, 286, 15, 0.08);
    brush.noWash();

    // 4. WET TWILIGHT CONCRETE SIDEWALK, RAIN GUTTER & ORGANIC PUDDLE REFLECTIONS!
    flat([[0, 738], [1200, 738], [1200, BOT], [0, BOT]], "#565e62");
    // Sidewalk apron slab with subtle perspective expansion joints
    flat([[0, 738], [1200, 738], [1200, 828], [0, 860]], "#767d80");
    for (let sx = 120; sx <= 1080; sx += 220) {
      strokeCurve([[sx, 738], [sx - 75, 855]], "#495155", 0.35, "2B");
    }
    // Deep wet roadside curb & rain-filled gutter shadow
    flat([[0, 852], [1200, 822], [1200, 850], [0, 882]], "#1a2126");
    // Rain-slicked wet dark asphalt foreground road!
    flat([[0, 882], [1200, 848], [1200, BOT], [0, BOT]], "#232a2f");
    flat([[0, 938], [1200, 916], [1200, BOT], [0, BOT]], "#141a1e", 185);

    // Organic rain-slicked puddle pools with glaring silvery ripples (no boxy rectangles!)
    flat([
      [85, 922], [240, 896], [425, 902], [492, 934], [395, 964], [192, 976], [76, 954]
    ], "#8e9698", 115);
    flat([
      [570, 882], [755, 866], [965, 874], [1058, 912], [935, 962], [685, 972], [545, 924]
    ], "#848c8e", 105);

    // Stretched vertical watery streetlight & burnt-orange payphone reflections shimmering in the wet road!
    for (let i = 0; i < 24; i++) {
      const rx = 595 + random(-32, 32);
      const ry = random(868, 1025);
      strokeCurve([[rx, ry], [rx + random(18, 52), ry]], "#d6dada", random(0.18, 0.38), "2B");
    }
    // Haunting muted burnt-orange reflection shimmering in the wet pavement beneath the payphone booth!
    for (let i = 0; i < 34; i++) {
      const rx = 815 + random(-115, 115);
      const ry = random(865, 1032);
      const col = i % 3 === 0 ? "#E86B24" : "#9c4420";
      strokeCurve([[rx, ry], [rx + random(24, 78), ry]], col, random(0.22, 0.44), "2B");
    }
    // Crisp silvery bleach-bypass wet gutter highlight slashes!
    for (let i = 0; i < 55; i++) {
      const y = random(752, BOT - 10), x = random(20, 1140);
      strokeCurve([[x, y], [x + random(28, 110), y + random(-1.5, 1.5)]],
        random(["#d6dada", "#eef0ec", "#4d5559", "#181e22"]), random(0.16, 0.38), "2B");
    }

    // 5. HERO RIGHT-OF-CENTER: ICONIC BOXY MALAYSIAN TELEKOM COIN PAYPHONE BOOTH!
    // SOLE COLOR ACCENT: Haunting muted burnt-orange rust (#E86B24 / #B84E24) against silver-pewter dusk!
    const px = 816;

    // Soft layered ground shadow pinning the sidewalk post (clean wash, zero chunky blotches!)
    flat([[px - 88, 864], [px + 106, 858], [px + 155, 916], [px - 52, 924]], "#0c1114", 195);
    flat([[px - 62, 874], [px + 74, 870], [px + 96, 902], [px - 42, 906]], "#080b0d", 230);

    // Heavy dark steel sidewalk mounting post & concrete base plinth
    flat([[px - 28, 635], [px + 28, 635], [px + 32, 890], [px - 32, 890]], "#22292e");
    flat([[px - 24, 635], [px - 10, 635], [px - 12, 890], [px - 26, 890]], "#646d72");
    flat([[px - 54, 880], [px + 54, 880], [px + 60, 906], [px - 60, 906]], "#343c41");
    strokeCurve([[px - 54, 880], [px + 54, 880]], "#8f9698", 0.38, "2B");

    // Deep recessed booth hood interior + warm interior tungsten bulb light cone!
    flat([[px - 142, 315], [px + 148, 315], [px + 158, 668], [px - 134, 668]], "#181414");
    // Soft glowing warm interior booth light cone spilling down onto phone & 10-sen coins!
    flat([[px - 85, 344], [px + 95, 344], [px + 135, 668], [px - 118, 668]], "#E86B24", 46);
    brush.noStroke();
    brush.wash("#E86B24", 90);
    brush.circle(px + 4, 382, 118, 0.14);
    brush.wash("#F2B84B", 160);
    brush.circle(px + 4, 360, 58, 0.10);
    brush.wash("#fff1cc", 235);
    brush.circle(px + 4, 344, 22, 0.06);
    brush.noWash();

    // Left Curved Fiberglass Cheek Wall (weathered burnt-orange rust — clean smooth layers + fine weathering!)
    const leftCheek = [
      [px - 154, 305], [px - 118, 252], [px - 92, 248],
      [px - 92, 672], [px - 132, 672], [px - 154, 595]
    ];
    flat(leftCheek, "#B84E24");
    flat([[px - 154, 485], [px - 102, 474], [px - 96, 672], [px - 132, 672], [px - 154, 595]], "#6d2a12", 145);
    // Fine rain-weathering vertical streaks on burnt-orange fiberglass
    for (let i = 0; i < 16; i++) {
      const wx = random(px - 148, px - 98), wy = random(335, 585);
      strokeCurve([[wx, wy], [wx, wy + random(24, 72)]], "#4c1c0b", 0.25, "2B");
    }

    // Right Curved Fiberglass Cheek Wall (brighter weathered burnt orange!)
    const rightCheek = [
      [px + 114, 248], [px + 156, 266], [px + 178, 326],
      [px + 176, 608], [px + 146, 674], [px + 108, 674], [px + 118, 328]
    ];
    flat(rightCheek, "#E86B24");
    flat([[px + 148, 355], [px + 178, 352], [px + 176, 608], [px + 146, 674]], "#8e3918", 135);
    for (let i = 0; i < 16; i++) {
      const wx = random(px + 120, px + 172), wy = random(345, 590);
      strokeCurve([[wx, wy], [wx, wy + random(24, 72)]], "#5c240f", 0.24, "2B");
    }

    // Iconic Boxy Curved Upper Canopy Visor Hood!
    const visor = [
      [px - 122, 250], [px + 148, 250], [px + 176, 302],
      [px + 176, 340], [px - 154, 340], [px - 154, 304]
    ];
    flat(visor, "#E86B24");
    flat([[px - 112, 254], [px + 140, 254], [px + 156, 276], [px - 126, 276]], "#dfa072", 145);

    // Classic muted Telekom-style horizontal visor stripe band (pure geometric bars!)
    flat([[px - 148, 286], [px + 168, 286], [px + 168, 326], [px - 148, 326]], "#202830", 235);
    flat([[px - 124, 296], [px - 76, 296], [px - 76, 316], [px - 124, 316]], "#E86B24");
    flat([[px - 62, 300], [px + 92, 300], [px + 92, 312], [px - 62, 312]], "#cfd5d6");
    flat([[px + 104, 296], [px + 146, 296], [px + 146, 316], [px + 104, 316]], "#F2B84B");

    // 6. STAINLESS-STEEL COIN PAYPHONE UNIT INSIDE THE WARM GLOWING HOOD!
    const ux = px - 72, uy = 382, uw = 158, uh = 248;
    flat([[ux, uy], [ux + uw, uy], [ux + uw, uy + uh], [ux, uy + uh]], "#8a9296");
    // Warm tungsten light glaze across upper metallic face
    flat([[ux + 5, uy + 5], [ux + uw - 5, uy + 5], [ux + uw - 5, uy + 88], [ux + 5, uy + 88]], "#d69c68", 110);
    strokeCurve([[ux, uy], [ux + uw, uy], [ux + uw, uy + uh], [ux, uy + uh], [ux, uy]], "#14191d", 0.72, "2B");

    // Tiny pale-green backlit LCD display window
    flat([[ux + 54, uy + 24], [ux + 136, uy + 24], [ux + 136, uy + 52], [ux + 54, uy + 52]], "#b8d0b6");
    strokeCurve([[ux + 54, uy + 24], [ux + 136, uy + 24], [ux + 136, uy + 52], [ux + 54, uy + 52], [ux + 54, uy + 24]], "#1d2526", 0.5, "2B");

    // Coin insertion slot & coin return pocket
    flat([[ux + 118, uy + 66], [ux + 140, uy + 66], [ux + 140, uy + 94], [ux + 118, uy + 94]], "#232a2e");
    strokeCurve([[ux + 129, uy + 72], [ux + 129, uy + 88]], "#edf1ef", 0.65, "2B");
    flat([[ux + 106, uy + 188], [ux + 144, uy + 188], [ux + 144, uy + 226], [ux + 106, uy + 226]], "#181e23");

    // Chunky 3x4 Metallic Push-Button Keypad Grid!
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 3; c++) {
        const kx = ux + 56 + c * 22;
        const ky = uy + 74 + r * 23;
        flat([[kx, ky], [kx + 15, ky], [kx + 15, ky + 16], [kx, ky + 16]], "#d4dad9");
        strokeCurve([[kx, ky + 16], [kx + 15, ky + 16], [kx + 15, ky]], "#1d2327", 0.45, "2B");
      }
    }

    // Charcoal Handset resting in cradle!
    const handset = [
      [ux + 6, uy + 28], [ux + 42, uy + 28], [ux + 42, uy + 68], [ux + 32, uy + 74],
      [ux + 32, uy + 148], [ux + 42, uy + 156], [ux + 42, uy + 196],
      [ux + 8, uy + 196], [ux + 6, uy + 154], [ux + 14, uy + 144], [ux + 14, uy + 76], [ux + 6, uy + 68]
    ];
    flat(handset, "#14191d");
    strokeCurve([[ux + 12, uy + 36], [ux + 12, uy + 64]], "#c4cccb", 0.55, "2B");
    strokeCurve([[ux + 12, uy + 162], [ux + 12, uy + 190]], "#c4cccb", 0.55, "2B");

    // CRISP GLEAMING COILED ARMORED STEEL HANDSET CORD (Zero blotchy charcoal smudges!)
    const cordPts = [];
    for (let i = 0; i <= 26; i++) {
      const t = i / 26;
      const cx = lerp(ux + 24, ux + 80, t) - Math.sin(t * Math.PI) * 14;
      const cy = lerp(uy + 196, uy + 228, t) + Math.sin(t * Math.PI) * 86;
      cordPts.push([cx, cy]);
    }
    // Dark armored shadow cable underneath + individual gleaming silver metal rings along the coil!
    strokeCurve(cordPts, "#101518", 1.65, "2B");
    for (let i = 1; i < cordPts.length - 1; i++) {
      const p = cordPts[i];
      brush.noStroke();
      brush.wash("#8e969a", 230);
      brush.circle(p[0], p[1], 4.2, 0);
      brush.wash("#f0f3f0", 240);
      brush.circle(p[0] - 1.2, p[1] - 1.2, 1.8, 0);
      brush.noWash();
    }

    // Narrow Steel Coin Ledge with TWO GLEAMING 10-SEN COINS catching warm orange booth light!
    flat([[px - 102, 654], [px + 114, 654], [px + 108, 672], [px - 96, 672]], "#5e666a");
    flat([[px - 102, 654], [px + 114, 654], [px + 114, 659], [px - 102, 659]], "#e0e4e1");
    flat([[px + 34, 645], [px + 54, 645], [px + 56, 654], [px + 32, 654]], "#f6db96");
    flat([[px + 62, 646], [px + 80, 646], [px + 82, 654], [px + 60, 654]], "#ecc678");

    strokeCurve(leftCheek.concat([leftCheek[0]]), "#11161a", 0.65, "2B");
    strokeCurve(rightCheek.concat([rightCheek[0]]), "#11161a", 0.65, "2B");
    strokeCurve(visor.concat([visor[0]]), "#11161a", 0.72, "2B");

    // 7. GRITTY 1990s BLEACH-BYPASS 35mm FILM GRAIN
    for (let i = 0; i < 1350; i++) {
      const gx = random(0, 1200);
      const gy = random(TOP, BOT);
      brush.set("2B", random(["#242c30", "#c2c7c5", "#687174", "#11161a"]), random(0.09, 0.22));
      brush.line(gx, gy, gx + random(0.8, 2.8), gy + random(-1.2, 1.2));
    }

    // 8. DEEP LENS OPTICAL CORNER FALLOFF VIGNETTE (BA #037 signature!)
    for (let k = 0; k < 6; k++) {
      const ins = k * 20;
      flat([
        [0, TOP], [240 - ins, TOP], [110 - ins * 0.4, 480],
        [60 - ins * 0.2, 740], [190 - ins, BOT], [0, BOT]
      ], "#0c1114", 16);
      flat([
        [1200, TOP], [960 + ins, TOP], [1090 + ins * 0.4, 480],
        [1140 + ins * 0.2, 740], [1010 + ins, BOT], [1200, BOT]
      ], "#0c1114", 16);
    }

    brush.noClip();
    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
