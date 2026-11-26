(function () {
  // Scene 074 — Pit Stop at R&R Tapah at Midnight
  // Style: Brutalist Highway-Pavilion & Tile Mosaic (concrete grain + luminous glazed tesserae)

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

  function plane(points, col, alpha = 255) {
    resetBrush();
    brush.wash(col, alpha);
    brush.beginShape(0);
    for (const [x, y] of points) brush.vertex(x, y);
    brush.endShape(CLOSE);
    brush.noWash();
  }

  function rule(x1, y1, x2, y2, col, weight, tool = "2H") {
    brush.noFill();
    brush.noWash();
    brush.set(tool, col, weight);
    brush.line(x1, y1, x2, y2);
  }

  function inside(x, y, poly) {
    let hit = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [a, b] = poly[i];
      const [c, d] = poly[j];
      if ((b > y) !== (d > y) && x < ((c - a) * (y - b)) / (d - b) + a) hit = !hit;
    }
    return hit;
  }

  function cast(poly, base, grit, n, rain = false) {
    plane(poly, base);
    const xs = poly.map((p) => p[0]);
    const ys = poly.map((p) => p[1]);
    const x0 = min(xs), x1 = max(xs), y0 = min(ys), y1 = max(ys);
    brush.set("charcoal", grit, 0.28);
    for (let i = 0; i < n; i++) {
      const x = random(x0, x1);
      const y = random(y0, y1);
      const dx = rain ? random(-1, 1) : random(3, 15);
      const dy = rain ? random(4, 20) : dx * 0.16;
      if (inside(x, y, poly) && inside(x + dx, y + dy, poly)) {
        brush.line(x, y, x + dx, y + dy);
      }
    }
    brush.noStroke();
  }

  function softRadialGlow(cx, cy, maxR, col, peakAlpha = 140) {
    resetBrush();
    const rings = [1.0, 0.72, 0.48, 0.28, 0.14];
    const mults = [0.10, 0.16, 0.26, 0.48, 1.0];
    for (let i = 0; i < rings.length; i++) {
      brush.wash(col, peakAlpha * mults[i]);
      brush.circle(cx, cy, maxR * rings[i], 0.12);
    }
    brush.noWash();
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

  function drawMidnightSkyAndTitiwangsa() {
    // Seamless 20-step vertical midnight-indigo Perak highland sky gradient (zero hard seam lines!)
    const steps = 20;
    for (let i = 0; i < steps; i++) {
      const y0 = (760 * i) / steps;
      const y1 = (760 * (i + 1.05)) / steps;
      const col = mixHex("#0E1524", "#2B3D54", pow(i / (steps - 1), 1.35));
      plane([[0, y0], [1200, y0], [1200, y1], [0, y1]], col);
    }

    // Soft cool mist drifting over the distant Titiwangsa ridge
    resetBrush();
    brush.fill("#4E6684", 36);
    brush.fillBleed(0.55, "out");
    brush.fillTexture(0.5, 0.08);
    brush.beginShape(0.35);
    brush.vertex(-30, 445);
    brush.vertex(390, 425);
    brush.vertex(820, 442);
    brush.vertex(1230, 418);
    brush.vertex(1230, 660);
    brush.vertex(-30, 660);
    brush.endShape(CLOSE);
    brush.noFill();

    // Subtle Perak highland stars + faint waxing moon sliver in upper-left sky
    for (let i = 0; i < 110; i++) {
      const sx = random(18, 1182);
      const sy = random(16, 440);
      const r = random() < 0.14 ? 2.0 : 1.05;
      resetBrush();
      brush.wash(i % 4 === 0 ? "#F7E2B2" : "#CBD9EC", random(95, 225));
      brush.circle(sx, sy, r, 0.08);
    }
    brush.noWash();

    // Looming multi-layered Titiwangsa rainforest hills
    plane(
      [
        [0, 610], [140, 515], [305, 558], [472, 456], [648, 512],
        [812, 448], [982, 504], [1115, 470], [1200, 524], [1200, 810], [0, 810],
      ],
      "#112023"
    );
    plane(
      [
        [0, 690], [178, 622], [350, 648], [542, 602], [734, 636],
        [930, 588], [1088, 616], [1200, 598], [1200, 820], [0, 820],
      ],
      "#182E28"
    );

    // Subtle misty rainforest treetop edge texture
    brush.set("charcoal", "#0C1916", 0.36);
    for (let i = 0; i < 140; i++) {
      const x = random(1200);
      const y = random(605, 760);
      brush.line(x, y, x + random(6, 26), y - random(1, 5));
    }
    brush.noStroke();
  }

  function drawSodiumFloodlights() {
    // Sleek brutalist tapered PLUS highway sodium floodlight towers with soft warm radial blooms!
    const poles = [
      { x: 112, topY: 268, baseY: 850, coneW: 220 },
      { x: 752, topY: 304, baseY: 822, coneW: 255 },
      { x: 1094, topY: 342, baseY: 810, coneW: 215 },
    ];

    for (const p of poles) {
      // Soft atmospheric warm amber light beam descending into humid midnight air
      plane(
        [[p.x - 14, p.topY + 14], [p.x + 14, p.topY + 14], [p.x + p.coneW * 0.72, p.baseY + 45], [p.x - p.coneW * 0.72, p.baseY + 45]],
        "#F2A438",
        16
      );
      plane(
        [[p.x - 24, p.topY + 14], [p.x + 24, p.topY + 14], [p.x + p.coneW, p.baseY + 55], [p.x - p.coneW, p.baseY + 55]],
        "#E8942E",
        11
      );

      // Tapered galvanized steel highway mast
      plane([[p.x - 2.5, p.topY], [p.x + 2.5, p.topY], [p.x + 6, p.baseY], [p.x - 6, p.baseY]], "#5C6872");
      plane([[p.x - 2.5, p.topY], [p.x, p.topY], [p.x, p.baseY], [p.x - 5.5, p.baseY]], "#8E9BA4");

      // Angled twin cobra-head highway luminaire arms & metallic hoods
      plane([[p.x - 32, p.topY + 6], [p.x + 32, p.topY + 6], [p.x + 32, p.topY + 11], [p.x - 32, p.topY + 11]], "#7E8B94");
      plane([[p.x - 38, p.topY + 3], [p.x - 14, p.topY + 3], [p.x - 12, p.topY + 11], [p.x - 40, p.topY + 11]], "#3A444C");
      plane([[p.x + 14, p.topY + 3], [p.x + 38, p.topY + 3], [p.x + 40, p.topY + 11], [p.x + 12, p.topY + 11]], "#3A444C");

      // Velvety multi-ring warm amber sodium glow (zero cartoon frog-eye circles!)
      softRadialGlow(p.x - 26, p.topY + 13, 56, "#F2A438", 135);
      softRadialGlow(p.x + 26, p.topY + 13, 56, "#F2A438", 135);
      resetBrush();
      brush.wash("#FFF5D4", 255);
      brush.rect(p.x - 33, p.topY + 10, 14, 4);
      brush.rect(p.x + 19, p.topY + 10, 14, 4);
      brush.noWash();
    }
  }

  function drawAsphaltParkingBay() {
    // Wide midnight asphalt parking apron
    plane([[0, 812], [1200, 792], [1200, 1200], [0, 1200]], "#1F2630");
    plane([[0, 875], [1200, 828], [1200, 1200], [0, 1200]], "#272F3B");

    // Wide soft warm golden light spill across damp midnight tarmac (no pinpoint bullseye center)
    resetBrush();
    for (const [rx, ry, a] of [[310, 95, 16], [230, 70, 18], [145, 45, 18]]) {
      brush.wash("#E89B35", a);
      brush.beginShape(0);
      for (let ang = 0; ang < 360; ang += 18) {
        brush.vertex(365 + rx * cos(ang), 965 + ry * sin(ang));
      }
      brush.endShape(CLOSE);
    }
    brush.noWash();

    // Concrete island kerb behind parking bays
    plane([[0, 854], [1200, 818], [1200, 830], [0, 868]], "#6C7476");

    // Faded white highway parking bay lines
    plane([[0, 998], [1200, 866], [1200, 874], [0, 1009]], "#98A099", 175);
    plane([[165, 1200], [495, 948], [512, 946], [202, 1200]], "#959D96", 150);
    plane([[595, 1200], [802, 912], [818, 910], [632, 1200]], "#959D96", 150);
    plane([[975, 1200], [1085, 882], [1100, 880], [1012, 1200]], "#959D96", 150);

    // Fine charcoal tarmac aggregate grain
    brush.set("2H", "#171E26", 0.3);
    for (let i = 0; i < 165; i++) {
      const x = random(1200);
      const y = random(835, 1190);
      brush.line(x, y, x + random(5, 24), y - random(0.5, 2.5));
    }
    brush.noStroke();
  }

  function drawExpressBus() {
    // Sleek idling 1990s Malaysian intercity express bus parked in the far midnight bay
    const bx = 790;
    const by = 710;

    // Ground cast shadow & subtle warm headlight beam on tarmac
    plane([[bx - 14, by + 116], [bx + 332, by + 100], [bx + 344, by + 118], [bx - 26, by + 136]], "#0C121B", 235);
    plane([[bx - 8, by + 84], [bx - 125, by + 118], [bx - 115, by + 134], [bx - 6, by + 98]], "#F5D282", 42);

    // High-deck Malaysian express coach body (cream-white, crimson & emerald livery)
    plane([[bx, by], [bx + 318, by - 14], [bx + 326, by + 96], [bx - 8, by + 110]], "#CFD6D4");
    plane([[bx - 2, by - 8], [bx + 312, by - 22], [bx + 318, by - 14], [bx, by]], "#E5ECE8"); // roofline catching sodium light
    plane([[bx - 6, by + 58], [bx + 322, by + 44], [bx + 324, by + 70], [bx - 7, by + 84]], "#BA3A2E");
    plane([[bx - 7, by + 82], [bx + 324, by + 68], [bx + 326, by + 96], [bx - 8, by + 110]], "#21564A");

    // Luggage compartment panel seams along lower flank
    for (let s = 1; s <= 4; s++) {
      const sx = bx + 68 + s * 42;
      rule(sx, by + 68 - s * 2, sx, by + 104 - s * 2, "#183931", 0.55);
    }

    // Glowing passenger coach windows with subtle sleeping curtains
    for (let w = 0; w < 6; w++) {
      const wx0 = bx + 26 + w * 47;
      const wy0 = by + 9 - w * 2.1;
      plane([[wx0, wy0], [wx0 + 40, wy0 - 1.8], [wx0 + 40, wy0 + 36], [wx0, wy0 + 38]], w === 0 ? "#F5C668" : "#E59F40", 225);
      plane([[wx0, wy0], [wx0 + 10, wy0 - 0.5], [wx0 + 8, wy0 + 37], [wx0, wy0 + 38]], "#5A3D22", 160);
      rule(wx0, wy0, wx0 + 40, wy0 - 1.8, "#262E36", 0.55);
    }

    // Front sloped windshield, glowing destination header & headlights
    plane([[bx - 6, by + 6], [bx + 20, by + 9], [bx + 18, by + 54], [bx - 8, by + 54]], "#2F4456");
    plane([[bx - 2, by + 7], [bx + 16, by + 9], [bx + 16, by + 17], [bx - 2, by + 15]], "#F7CF68", 230); // lit destination board
    softRadialGlow(bx - 6, by + 88, 22, "#FFF0C2", 180);
    softRadialGlow(bx + 324, by + 78, 18, "#E83B2E", 165);

    for (const wx of [bx + 54, bx + 246]) {
      resetBrush();
      brush.wash("#12171D", 255);
      brush.circle(wx, by + 108, 21, 0.08);
      brush.wash("#818A90", 255);
      brush.circle(wx, by + 108, 9.5, 0.08);
      brush.noWash();
    }
  }

  function drawBrutalistRRPavilionAndMosaic() {
    // Raised concrete plinth & steps
    plane([[28, 922], [538, 946], [764, 872], [322, 862]], "#626A68");
    plane([[54, 906], [495, 930], [724, 862], [344, 848]], "#8E9690");
    plane([[54, 906], [495, 930], [495, 943], [54, 919]], "#4B5452");
    plane([[495, 930], [724, 862], [724, 872], [495, 943]], "#384140");

    // Concrete back shear wall
    cast([[118, 616], [526, 682], [526, 898], [118, 874]], "#676F6C", "#424B48", 520, true);
    plane([[138, 646], [500, 702], [500, 884], [138, 862]], "#3E3830");

    // === LUMINOUS GEOMETRIC SQUARE-TILE MOSAIC WALL (MEDAN SELERA / SURAU SANCTUARY) ===
    const palettes = [
      ["#1D5E46", "#277557", "#2C5E44"],
      ["#C4482D", "#D65634", "#B33E28"],
      ["#F2A438", "#F7BD4E", "#E69229"],
      ["#F7E2B2", "#FFF0CC", "#EAD29F"],
      ["#1E7F85", "#249499", "#186E75"],
    ];

    const cols = 30;
    const rows = 16;
    function wallPt(u, v) {
      return [140 + 358 * u, lerp(648 + 54 * u, 860 + 22 * u, v)];
    }

    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        let k = 0;
        if (j >= 1 && j <= 3) {
          if (i >= 1 && i <= 11) k = 3;
          else if (i >= 13 && i <= 20) k = 2;
          else if (i >= 22 && i <= 28) k = 4;
        } else if (j >= 5 && j <= 11) {
          const dLeft = (i - 6) * (i - 6) + (j - 8) * (j - 8);
          const dMid = (i - 16) * (i - 16) + (j - 8) * (j - 8);
          if (dLeft < 16) k = 2;
          if (dLeft < 5) k = 3;
          if (dMid < 12) k = 1;
          if (i >= 23 && i <= 27 && j >= 6 && j <= 11) k = 3;
          if (i === 25 && j === 7) k = 0;
        } else if (j >= 12) {
          k = (i + j) % 3 === 0 ? 1 : 2;
        }
        if (i + j === 14 || i + j === 29) k = 3;

        const c = random(palettes[k]);
        const u = (i + 0.5) / cols;
        const v = (j + 0.5) / rows;
        const du = 0.45 / cols;
        const dv = 0.45 / rows;
        plane([wallPt(u - du, v - dv), wallPt(u + du, v - dv), wallPt(u + du, v + dv), wallPt(u - du, v + dv)], c);
        if ((i + j * 5) % 9 === 0) {
          const a = wallPt(u, v - 0.35 / rows);
          const b = wallPt(u, v + 0.35 / rows);
          rule(a[0], a[1], b[0], b[1], c, 0.7, "marker");
        }
      }
    }

    // Glowing fluorescent strip light tucked right beneath concrete eaves + warm glow spill
    rule(144, 650, 496, 704, "#FFF7DC", 2.2, "marker");
    softRadialGlow(315, 760, 170, "#F2A438", 48);

    // === SOARING FOLDED BRUTALIST CANTILEVERED CONCRETE ROOF SHELL ===
    cast(
      [[18, 494], [148, 566], [286, 632], [435, 678], [546, 682], [524, 720], [422, 716], [270, 668], [126, 594]],
      "#8B7C64",
      "#5C4F3E",
      820
    );
    cast(
      [[18, 494], [128, 545], [284, 610], [438, 652], [542, 660], [546, 682], [435, 678], [286, 632], [148, 566]],
      "#A7B0AC",
      "#7B8582",
      950
    );
    cast(
      [[438, 652], [542, 660], [662, 618], [824, 534], [748, 602], [626, 676], [524, 720], [422, 716]],
      "#8D9794",
      "#697471",
      900
    );
    cast(
      [[524, 720], [626, 676], [748, 602], [824, 534], [766, 614], [638, 696], [536, 742]],
      "#5F655E",
      "#414944",
      540
    );

    // Flared central brutalist concrete pier
    cast([[434, 712], [492, 718], [534, 706], [520, 782], [516, 912], [468, 922], [472, 792]], "#949D98", "#6A7470", 580, true);
    cast([[534, 706], [568, 690], [544, 785], [538, 904], [516, 912], [520, 782]], "#5D6865", "#3D4846", 320, true);

    for (const [rx, ry] of [[135, 550], [278, 612], [436, 656], [628, 632], [732, 580]]) {
      rule(rx, ry, rx + 2, ry + 14, "#606B68", 0.45);
    }

    // Low slatted R&R bench beneath pavilion
    rule(188, 868, 188, 906, "#3C4644", 1.3);
    rule(372, 882, 372, 918, "#3C4644", 1.3);
    plane([[166, 864], [362, 876], [386, 870], [190, 858]], "#9A8468");
    plane([[166, 864], [362, 876], [362, 884], [166, 872]], "#4F4A40");
  }

  function drawOpenDooredSedanAndFamily() {
    // Boxy 1990s Malaysian family sedan parked under the warm R&R sodium sanctuary
    const sx = 248;
    const sy = 1006;

    // Ground cast shadow & warm interior dome-light spill out the open car door!
    plane([[sx - 144, sy + 64], [sx + 186, sy + 52], [sx + 202, sy + 78], [sx - 156, sy + 90]], "#0D121B", 235);
    plane([[sx - 12, sy + 54], [sx + 56, sy + 52], [sx + 92, sy + 96], [sx + 4, sy + 100]], "#F2B655", 64);

    // Sedan boxy silhouette with sunlit amber roof & bonnet catch-light
    plane([[sx - 128, sy + 2], [sx + 158, sy - 8], [sx + 174, sy + 50], [sx - 136, sy + 60]], "#394656");
    plane([[sx - 122, sy - 6], [sx + 150, sy - 16], [sx + 158, sy - 8], [sx - 128, sy + 2]], "#9A917E"); // amber hood sheen
    plane([[sx - 132, sy + 26], [sx + 170, sy + 16], [sx + 172, sy + 22], [sx - 134, sy + 32]], "#1E252E"); // side trim strip

    // Cabin roof + glowing cozy yellow interior dome light!
    plane([[sx - 72, sy - 56], [sx + 80, sy - 60], [sx + 118, sy - 12], [sx - 96, sy - 4]], "#4D5A6B");
    plane([[sx - 68, sy - 59], [sx + 76, sy - 63], [sx + 80, sy - 56], [sx - 72, sy - 52]], "#D6BC89");
    plane([[sx - 62, sy - 48], [sx + 70, sy - 52], [sx + 98, sy - 14], [sx - 82, sy - 8]], "#EFA946", 228);
    // Pillows / blankets piled cozily in the backseat!
    plane([[sx - 64, sy - 30], [sx - 18, sy - 34], [sx - 14, sy - 12], [sx - 72, sy - 10]], "#8C4A42", 220);

    // Open car door swung outward catching warm sodium highlight
    plane([[sx - 8, sy - 48], [sx + 54, sy - 26], [sx + 52, sy + 56], [sx - 12, sy + 46]], "#536274");
    plane([[sx + 2, sy - 39], [sx + 44, sy - 24], [sx + 42, sy + 6], [sx - 2, sy - 3]], "#202C3A");
    rule(sx - 8, sy - 48, sx + 54, sy - 26, "#E8C37D", 0.85);

    // Glowing red taillights + warm red puddle reflection on asphalt!
    softRadialGlow(sx - 132, sy + 18, 28, "#E8342A", 145);
    plane([[sx - 136, sy + 10], [sx - 122, sy + 10], [sx - 122, sy + 24], [sx - 136, sy + 24]], "#F03E32");
    softRadialGlow(sx + 170, sy + 14, 24, "#F7C45E", 140);

    for (const wx of [sx - 80, sx + 108]) {
      resetBrush();
      brush.wash("#10151C", 255);
      brush.circle(wx, sy + 56, 25, 0.08);
      brush.wash("#838D94", 255);
      brush.circle(wx, sy + 56, 11, 0.08);
      brush.noWash();
    }

    // === HEARTFELT MIDNIGHT FAMILY STRETCHING UNDER THE SODIUM GLOW ===
    // 1. Father stretching arms joyfully upward in the cool Perak mountain breeze
    const fx = 526, fy = 1044;
    plane([[fx - 18, fy + 26], [fx + 32, fy + 24], [fx + 44, fy + 36], [fx - 8, fy + 38]], "#10161F", 200);
    plane([[fx - 13, fy - 76], [fx + 13, fy - 76], [fx + 16, fy - 24], [fx - 15, fy - 24]], "#2B384A");
    plane([[fx - 13, fy - 24], [fx - 3, fy - 24], [fx - 7, fy + 28], [fx - 16, fy + 28]], "#17202C");
    plane([[fx + 3, fy - 24], [fx + 13, fy - 24], [fx + 17, fy + 28], [fx + 7, fy + 28]], "#17202C");
    resetBrush();
    brush.wash("#26303D", 255);
    brush.circle(fx, fy - 91, 11.5, 0.1);
    brush.noWash();
    // Raised curved stretching arms with warm amber rim-light!
    brush.set("marker", "#2B384A", 1.7);
    brush.spline([[fx - 11, fy - 72], [fx - 26, fy - 94], [fx - 20, fy - 118]], 0.5);
    brush.spline([[fx + 11, fy - 72], [fx + 26, fy - 94], [fx + 18, fy - 116]], 0.5);
    rule(fx - 12, fy - 76, fx + 12, fy - 76, "#F7D286", 0.85);

    // 2. Mother wearing cozy baju kurung & tudung, holding warm steaming paper cup of kopi
    const mx = 590, my = 1042;
    plane([[mx - 22, my + 24], [mx + 34, my + 22], [mx + 46, my + 35], [mx - 12, my + 37]], "#10161F", 200);
    plane([[mx - 16, my - 68], [mx + 14, my - 68], [mx + 22, my + 26], [mx - 22, my + 26]], "#593544");
    // Flowing tudung shawl catching warm amber rim-light from pavilion
    plane([[mx - 14, my - 88], [mx + 12, my - 88], [mx + 20, my - 56], [mx - 18, my - 56]], "#7A4556");
    resetBrush();
    brush.wash("#C89B75", 255);
    brush.circle(mx - 4, my - 80, 9.5, 0.1);
    // Glowing white paper kopi cup held warmly in both hands
    brush.wash("#FFF0CC", 255);
    brush.rect(mx - 25, my - 46, 10, 13);
    brush.noWash();
    brush.set("2H", "#FFF2CF", 0.55);
    brush.spline([[mx - 20, my - 49], [mx - 24, my - 62], [mx - 17, my - 76]], 0.6);
    rule(mx - 15, my - 68, mx - 21, my + 24, "#F5CC7A", 0.65);

    // 3. Sleepy little kid beside mum holding a warm bag of sweet Perak jagung (corn)
    const kx = 640, ky = 1044;
    plane([[kx - 14, ky + 20], [kx + 24, ky + 19], [kx + 32, ky + 30], [kx - 8, ky + 31]], "#10161F", 200);
    plane([[kx - 11, ky - 42], [kx + 11, ky - 42], [kx + 13, ky + 22], [kx - 13, ky + 22]], "#2B6146");
    resetBrush();
    brush.wash("#222F36", 255);
    brush.circle(kx, ky - 53, 9.5, 0.1);
    brush.wash("#F2C038", 245);
    brush.circle(kx + 13, ky - 16, 6.5, 0.15);
    brush.noWash();
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(7460);
    noiseSeed(7460);
    background("#0E1524");
    resetBrush();

    drawMidnightSkyAndTitiwangsa();
    drawSodiumFloodlights();
    drawAsphaltParkingBay();
    drawExpressBus();
    drawBrutalistRRPavilionAndMosaic();
    drawOpenDooredSedanAndFamily();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
