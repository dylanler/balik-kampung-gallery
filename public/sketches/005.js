(function () {
  // Scene 005: Roti Man on His Motorbike (Pakcik Roti Bermotosikal)
  // Style: Faded Polaroid Instant-Film Snapshot (Ref 022) — Heartfelt 1997 Edition

  const F = { l: 88, t: 78, r: 1112, b: 966 };
  const CARD = "#F4EFDD";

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
  }

  function cropped(points) {
    let p = points;
    for (const [axis, edge, sign] of [
      [0, F.l, 1], [0, F.r, -1], [1, F.t, 1], [1, F.b, -1],
    ]) {
      const q = [];
      for (let i = 0; i < p.length; i++) {
        const a = p[i], b = p[(i + 1) % p.length];
        const ain = (a[axis] - edge) * sign >= 0;
        const bin = (b[axis] - edge) * sign >= 0;
        if (ain) q.push(a);
        if (ain !== bin) {
          const u = (edge - a[axis]) / (b[axis] - a[axis]);
          q.push([lerp(a[0], b[0], u), lerp(a[1], b[1], u)]);
        }
      }
      p = q;
      if (!p.length) break;
    }
    return p;
  }

  function field(points, col, alpha = 255, wet = false, bleed = 0.08) {
    const p = cropped(points);
    if (p.length < 3) return;
    resetBrush();
    if (wet) {
      brush.fillBleed(bleed, "in");
      brush.fillTexture(0.34, 0.2);
      brush.fill(col, alpha);
    } else {
      brush.wash(col, alpha);
    }
    brush.beginShape(0);
    for (const [x, y] of p) brush.vertex(x, y);
    brush.endShape(CLOSE);
    brush.noFill();
    brush.noWash();
  }

  function oval(cx, cy, rx, ry, tilt = 0, irregular = 0, n = 28) {
    const out = [];
    for (let i = 0; i < n; i++) {
      const a = (360 / n) * i;
      const r = 1 + irregular * (0.6 * sin(3 * a + cx) + 0.4 * cos(5 * a + cy));
      const u = rx * cos(a) * r, v = ry * sin(a) * r;
      out.push([cx + u * cos(tilt) - v * sin(tilt), cy + u * sin(tilt) + v * cos(tilt)]);
    }
    return out;
  }

  function mark(type, col, w, pts, curve = 0.6) {
    resetBrush();
    brush.set(type, col, w);
    if (pts.length === 2) {
      brush.line(pts[0][0], pts[0][1], pts[1][0], pts[1][1]);
    } else {
      brush.spline(pts, curve);
    }
  }

  function drawTamanMorningBackdrop() {
    // Sun-bleached creamy-yellow Polaroid morning sky
    field([[F.l, F.t], [F.r, F.t], [F.r, 560], [F.l, 560]], "#E4E8C4");
    field(oval(310, 175, 360, 210, -8, 0.1), "#FBEEAD", 195, true, 0.12);
    field(oval(880, 185, 340, 195, 6, 0.1), "#FFF6CE", 180, true, 0.12);

    // Classic 1990s Malaysian link-house terrace roofline, awning & sunlit cream stucco porch
    field([[88, 224], [742, 224], [778, 336], [88, 346]], "#B86E56");
    resetBrush();
    brush.set("2H", "#8F513D", 0.42);
    for (let rx = 110; rx < 740; rx += 38) {
      brush.line(rx, 228, rx + 12, 338);
    }
    field([[88, 342], [758, 334], [758, 695], [88, 695]], "#F2E9CC");
    field([[102, 395], [380, 395], [380, 675], [102, 675]], "#84A7A0", 165);
    field([[88, 565], [785, 565], [785, 728], [88, 728]], "#E6DCBF");
    field([[88, 565], [785, 565], [785, 580], [88, 580]], "#C6BC9F");

    // Lush soft-focus garden trees & vivid bougainvillea cascading over the terrace fence!
    field(oval(1025, 368, 175, 148, -14, 0.2), "#587D5E", 215, true);
    field(oval(192, 476, 138, 76, -12, 0.18), "#5B7E58", 220, true);
    field(oval(338, 502, 118, 66, 10, 0.18), "#4E7454", 210, true);
    for (const [bx, by, r] of [
      [142, 466, 26], [198, 448, 30], [254, 476, 28], [308, 492, 30], [362, 512, 25], [228, 496, 22],
    ]) {
      field(oval(bx, by, r, r * 0.78, random(-25, 25), 0.16), "#CF4B68", 205, true);
      field(oval(bx - 5, by - 4, r * 0.48, r * 0.38, 0, 0.12), "#F4A4AE", 175);
    }

    // Iconic painted cyan-teal Malaysian iron terrace gate bars
    field([[106, 462], [386, 462], [386, 750], [106, 750]], "#5B8E9C", 65);
    for (let gx = 114; gx <= 382; gx += 33) {
      field([[gx, 466], [gx + 6, 466], [gx + 6, 744], [gx, 744]], "#498092");
    }
    for (const gy of [466, 598, 734]) {
      field([[106, gy], [386, gy], [386, gy + 11], [106, gy + 11]], "#3B6C7C");
    }

    // Eager barefoot taman child peering happily through the gate holding out a blue RM1 note!
    field(oval(286, 566, 28, 30), "#3E2E26");
    field(oval(292, 578, 22, 24), "#CA8F68");
    field(oval(299, 576, 3.2, 3.2, 0, 0, 12), "#3A2820");
    field([[264, 608], [318, 606], [330, 688], [258, 688]], "#ECC448", 230, true);
    field([[264, 686], [322, 686], [320, 744], [266, 744]], "#4A7498");
    field([[314, 626], [374, 606], [380, 620], [320, 642]], "#CA8F68");
    field([[368, 594], [402, 598], [398, 616], [364, 612]], "#629CC4");

    // Warm sun-washed tarmac road drifting toward cool cyan-teal in shadow
    field([[F.l, 725], [F.r, 712], [F.r, F.b], [F.l, F.b]], "#A4AEA4");
    field([[F.l, 745], [F.r, 732], [F.r, 862], [F.l, 882]], "#DFD4B6", 165, true);
    // Crisp morning shadow cast beneath Roti Man & his Honda EX5
    field(oval(688, 892, 276, 48, -2, 0.08), "#59838E", 175, true);
    field(oval(704, 896, 214, 32, -2, 0.06), "#3C6270", 150, true);
  }

  function drawRotiManAndHondaEX5() {
    // Friendly smiling Pakcik Roti standing beside his kapcai handing a warm cream bun!
    field(oval(488, 468, 30, 34), "#B67C52");
    field([[452, 448], [524, 444], [520, 464], [442, 468]], "#3B596E");
    field([[428, 460], [468, 456], [468, 466], [428, 468]], "#2C4558");
    field([[448, 506], [534, 508], [546, 650], [440, 650]], "#E4EAE0");
    field([[496, 512], [536, 514], [546, 648], [498, 648]], "#B4C7BE", 145, true);
    field([[452, 648], [536, 648], [528, 845], [462, 845]], "#465866");
    field([[454, 528], [404, 570], [418, 588], [472, 548]], "#B67C52");
    field(oval(402, 578, 17, 13, -15), "#E8AE52", 230, true);

    // ===== HERO: CLASSIC CURVED RED-AND-CHROME HONDA EX5 KAPCAI =====
    const drawWheel = (wx, wy, r) => {
      field(oval(wx, wy, r, r), "#2A3640");
      field(oval(wx, wy, r * 0.72, r * 0.72), "#D0DCD8");
      field(oval(wx, wy, r * 0.62, r * 0.62), "#587880", 160);
      field(oval(wx, wy, r * 0.22, r * 0.22), "#EFEFD8");
      resetBrush();
      brush.set("2H", "#EAEADA", 0.42);
      for (let a = 0; a < 360; a += 36) {
        brush.line(wx, wy, wx + cos(a) * r * 0.66, wy + sin(a) * r * 0.66);
      }
    };
    drawWheel(542, 818, 76);
    drawWheel(868, 818, 78);

    // Chrome exhaust pipe, rear shock strut & engine block
    field([[664, 804], [918, 786], [924, 814], [666, 826]], "#D4DFDA");
    field([[622, 762], [728, 762], [722, 822], [632, 822]], "#627680");
    resetBrush();
    brush.set("pen", "#889EA4", 0.9);
    brush.line(828, 712, 862, 808);

    // Curved cream-white Honda EX5 leg-shield fairing!
    const legShield = [
      [548, 608], [612, 610], [634, 676], [648, 762],
      [598, 790], [568, 764], [552, 696],
    ];
    field(legShield, "#F8F2D8");
    field([[596, 616], [614, 616], [646, 760], [622, 772]], "#D8D6BA", 145);

    // Sweeping red EX5 front mudguard + contoured chassis + classic white-gold stripe
    field([[484, 762], [534, 728], [588, 734], [608, 762], [550, 766]], "#D14334");
    field([
      [614, 704], [685, 688], [898, 670], [936, 728], [912, 756], [858, 768], [628, 764],
    ], "#D14334");
    field([[622, 728], [886, 704], [876, 734], [626, 748]], "#A82C24", 165, true);
    field([[656, 706], [872, 690], [874, 699], [656, 715]], "#F6E7B8", 215);

    // Contoured black leather saddle
    field([[668, 660], [858, 650], [880, 688], [662, 692]], "#2B323B");

    // Red steering cowl, gleaming round headlamp, rearview mirror & BRASS SQUEEZE-HORN!
    field([[536, 558], [590, 558], [598, 626], [552, 626]], "#D14334");
    field(oval(534, 586, 25, 22), "#FAF5DA");
    field(oval(530, 582, 14, 10, -20), "#FFFFFF", 200);
    mark("pen", "#34444E", 1.0, [[566, 560], [586, 536], [628, 534]]);
    resetBrush();
    brush.set("2H", "#667A82", 0.65);
    brush.line(576, 542, 588, 496);
    field(oval(592, 492, 18, 12, -12), "#DCE8E4");

    // Shiny brass Roti-Man squeeze horn!
    field([[496, 544], [544, 530], [548, 558], [500, 558]], "#E6B44A");
    field(oval(558, 544, 15, 13), "#322E2C");
    field(oval(512, 544, 7, 11), "#FFF5BE");

    // ===== TOWERING BREAD & SNACK MOUNTAIN =====
    field([[706, 454], [978, 454], [968, 668], [712, 668]], "#6A8D96", 195);
    field([[720, 470], [962, 470], [954, 652], [728, 652]], "#CDE0DA", 180);
    const bunPalette = ["#E8B059", "#DC943E", "#F2C672", "#C97E36"];
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 4; col++) {
        const bx = 754 + col * 52, by = 508 + row * 48;
        field(oval(bx, by, 24, 17, random(-8, 8)), bunPalette[(row + col) % 4], 230, true);
        field(oval(bx - 5, by - 5, 11, 6, -12), "#FCE6AA", 200);
      }
    }
    field([[732, 646], [854, 474], [892, 474], [772, 646]], "#FFFDF0", 65);

    // Classic Khong Guan biscuit tin
    field([[696, 320], [818, 320], [818, 452], [696, 452]], "#D8E2DC");
    field([[712, 346], [802, 346], [802, 420], [712, 420]], "#D14334");
    field([[728, 366], [786, 366], [786, 398], [728, 398]], "#F6DF98");

    // Organic clear plastic bags of golden buns & pink-stringed loaves stacked sky-high!
    const drawBreadBag = (cx, cy, rw, rh, bunCol, ribbonCol) => {
      field(oval(cx, cy, rw + 8, rh + 8, random(-4, 4), 0.08), "#F6F5E8", 135);
      field(oval(cx, cy + 4, rw * 0.9, rh * 0.78, random(-5, 5), 0.06), bunCol, 225, true);
      field(oval(cx - rw * 0.16, cy - rh * 0.18, rw * 0.56, rh * 0.36, -8), "#FDE5A6", 190);
      field([[cx - rw, cy - 4], [cx + rw, cy - 4], [cx + rw, cy + 7], [cx - rw, cy + 7]], ribbonCol, 220);
    };
    drawBreadBag(895, 386, 68, 62, "#E8AE52", "#F4DFB4");
    drawBreadBag(780, 256, 66, 56, "#F0C268", "#DF687C");
    drawBreadBag(914, 252, 62, 60, "#E09942", "#4A8AB8");
    drawBreadBag(842, 158, 78, 46, "#ECB858", "#D14334");

    // Swaying colorful keropok & snack packets along front & rear bars!
    const snackCols = ["#D8463C", "#F0B938", "#488E56", "#4686B8", "#E66B8A"];
    for (let i = 0; i < 6; i++) {
      const sy = 248 + i * 74, sx = 978 + sin(i * 42) * 8, tilt = sin(i * 55) * 4;
      field([[sx, sy], [sx + 56, sy + tilt], [sx + 52, sy + 62 + tilt], [sx - 4, sy + 60]], snackCols[i % 5], 225, true);
      field([[sx + 10, sy + 18], [sx + 44, sy + 20], [sx + 42, sy + 38], [sx + 8, sy + 36]], "#FBF2D0", 210);
    }
    for (let i = 0; i < 4; i++) {
      const sy = 342 + i * 72, sx = 640 - i * 3;
      field([[sx, sy], [sx + 50, sy], [sx + 48, sy + 58], [sx - 2, sy + 58]], snackCols[(i + 2) % 5], 220, true);
      field([[sx + 9, sy + 18], [sx + 39, sy + 18], [sx + 38, sy + 34], [sx + 8, sy + 34]], "#FFF5D6", 200);
    }

    // Steel rack struts using clean brush.line!
    resetBrush();
    brush.set("2B", "#4A646B", 0.68);
    brush.line(708, 668, 708, 200);
    brush.line(708, 200, 974, 200);
    brush.line(974, 200, 974, 668);
    brush.line(708, 454, 974, 454);
  }

  function drawInstantFilmFinish() {
    // Warm sunlit Polaroid flash-smear at upper-left + aged emulsion corner smudge at bottom-left
    field(oval(156, 146, 148, 114, -24, 0.15), "#FFF7D6", 115, true, 0.24);
    field(oval(140, 130, 76, 54, -20, 0.12), "#FFFCEB", 135, true, 0.2);
    field(oval(134, 932, 92, 56, 18, 0.22), "#9E8272", 110, true, 0.18);
    field(oval(114, 948, 64, 34, 10, 0.18), "#6C908E", 105, true, 0.16);

    for (const [col, count, w] of [
      ["#FFF2D2", 150, 0.34], ["#8F8370", 95, 0.26], ["#6B8E8C", 82, 0.26],
    ]) {
      resetBrush();
      brush.set("spray", col, w);
      for (let i = 0; i < count; i++) {
        const x = random(F.l + 8, F.r - 8), y = random(F.t + 8, F.b - 8);
        brush.line(x, y, x + random(1.5, 4.8), y + random(-1.6, 1.8));
      }
    }

    // Crisp Polaroid matte card border mask
    resetBrush();
    brush.wash(CARD, 255);
    brush.rect(0, 0, 1200, F.t);
    brush.rect(0, F.b, 1200, 1200 - F.b);
    brush.rect(0, 0, F.l, 1200);
    brush.rect(F.r, 0, 1200 - F.r, 1200);
    brush.noWash();

    // Recessed inner Polaroid picture frame bevel
    resetBrush();
    brush.set("2H", "#B8B09D", 0.75);
    brush.line(F.l, F.t, F.r, F.t);
    brush.line(F.l, F.t, F.l, F.b);
    brush.set("2H", "#DDD6C2", 0.52);
    brush.line(F.r, F.t, F.r, F.b);
    brush.line(F.l, F.b, F.r, F.b);

    // Handwritten vector date '08.1997' in bottom Polaroid strip
    const digits = {
      "1": [[[2, 10], [9, 5], [14, 0], [11, 18], [9, 36]], [[2, 37], [10, 36], [18, 35]]],
      "9": [[[20, 11], [15, 18], [7, 19], [2, 13], [3, 5], [10, 1], [19, 4], [21, 13], [16, 26], [9, 38]]],
      "7": [[[1, 4], [12, 2], [23, 1], [18, 12], [12, 24], [8, 37]], [[5, 18], [12, 17.5], [18, 17]]],
      ".": [[[2, 34], [4, 35], [5, 34]]],
      "0": [[[12, 1], [4, 6], [2, 19], [6, 33], [14, 36], [21, 29], [22, 14], [18, 3], [12, 1]]],
      "8": [[[12, 1], [5, 4], [4, 11], [11, 17], [19, 23], [21, 31], [14, 37], [5, 35], [2, 28], [6, 20], [16, 14], [20, 7], [16, 2], [12, 1]]],
    };
    const caption = [
      ["0", 796, 1068], ["8", 826, 1067], [".", 856, 1067],
      ["1", 872, 1066], ["9", 898, 1065], ["9", 928, 1064], ["7", 958, 1063],
    ];
    for (const [ch, x, y] of caption) {
      for (const stroke of digits[ch]) {
        mark("2B", "#646158", 0.78, stroke.map(([u, v]) => [x + u + v * 0.11, y + v]), 0.55);
      }
    }
    mark("2H", "#AAA190", 0.44, [[870, 1112], [932, 1109], [988, 1105]]);
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(505);
    noiseSeed(505);

    resetBrush();
    brush.wash(CARD, 255);
    brush.rect(0, 0, 1200, 1200);
    brush.noWash();

    drawTamanMorningBackdrop();
    drawRotiManAndHondaEX5();
    drawInstantFilmFinish();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
