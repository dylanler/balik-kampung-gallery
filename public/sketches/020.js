(function () {
  // Scene 020: Catching Ikan Laga in the Kampung Stream
  // Style: Pre-Raphaelite Luminous Botanical Glaze (inspired by BrushArena ref 032.js)

  const PORCELAIN = "#faffff";

  async function setup() {
    createCanvas(1200, 1200, WEBGL);
    brush.scaleBrushes(6);
  }

  // Uses p5 default RADIANS mode for faithful cubic-bezier & floral math (matching ref 032.js!)
  function path(start, ...curves) {
    const out = [start];
    let [x, y] = start;
    for (const [a, b, c, d, e, f] of curves) {
      const n = max(6, min(28, ceil((dist(x, y, a, b) + dist(a, b, c, d) + dist(c, d, e, f)) / 13)));
      for (let i = 1; i <= n; i++) {
        const t = i / n, s = 1 - t;
        out.push([
          s * s * s * x + 3 * s * s * t * a + 3 * s * t * t * c + t * t * t * e,
          s * s * s * y + 3 * s * s * t * b + 3 * s * t * t * d + t * t * t * f
        ]);
      }
      x = e; y = f;
    }
    return out;
  }

  function shape(p) {
    brush.beginShape(0);
    for (const [x, y] of p) brush.vertex(x, y);
    brush.endShape(true);
  }

  function plane(p, col, alpha = 255) {
    brush.noStroke();
    brush.noFill();
    brush.wash(col, alpha);
    shape(p);
    brush.noWash();
  }

  function glaze(p, col, alpha, bleed = 0.12) {
    brush.noStroke();
    brush.noWash();
    brush.fill(col, alpha);
    brush.fillBleed(bleed, "in");
    brush.fillTexture(0.4, 0.25);
    shape(p);
    brush.noFill();
  }

  function strokePath(p, c, w = 0.28, tool = "rotring", bend = 0.38) {
    brush.noFill();
    brush.noWash();
    brush.set(tool, c, w);
    brush.spline(p, bend);
    brush.noStroke();
  }

  function oval(x, y, rx, ry, a = 0, n = 48) {
    return Array.from({ length: n }, (_, i) => {
      const t = (i * TWO_PI) / n, u = rx * cos(t), v = ry * sin(t);
      return [x + u * cos(a) - v * sin(a), y + u * sin(a) + v * cos(a)];
    });
  }

  function traceOval(x, y, rx, ry, c, w, a = 0, b = 0, e = TWO_PI) {
    const p = Array.from({ length: 36 }, (_, i) => {
      const t = lerp(b, e, i / 35), u = rx * cos(t), v = ry * sin(t);
      return [x + u * cos(a) - v * sin(a), y + u * sin(a) + v * cos(a)];
    });
    strokePath(p, c, w, "rotring");
  }

  function dot(x, y, r, c, a = 255) {
    brush.noStroke();
    brush.wash(c, a);
    brush.circle(x, y, r, 0.13);
    brush.noWash();
  }

  function inside(x, y, p) {
    let yes = false;
    for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
      const [a, b] = p[i], [c, d] = p[j];
      if ((b > y) !== (d > y) && x < ((c - a) * (y - b)) / (d - b) + a) yes = !yes;
    }
    return yes;
  }

  const greens = [
    ["#094944", "#2e6e46", "#64bd94", "#c3e9ad"],
    ["#095a45", "#178b5e", "#69ca92", "#d2edab"],
    ["#1c5939", "#4e933f", "#9ccc60", "#e0f1a5"],
    ["#103c41", "#167b77", "#57bcb4", "#a8e6cb"],
    ["#154e37", "#278756", "#86c973", "#d6eea7"]
  ];

  // Luminous Pre-Raphaelite Botanical Kampung Leaf
  function leaf(x, y, L, W, a, k, light, detail) {
    const [dark, mid, lit, vein] = greens[k];
    const hook = random(-0.18, 0.18) * W;
    const p = path([0, 0], [L * 0.18, -W * 0.72, L * 0.66, -W * 0.66, L, hook],
                   [L * 0.68, W * 0.56, L * 0.28, W * 0.48, 0, 0]);
    push();
    translate(x, y);
    rotate(a);
    plane(p, dark, light ? 220 : 255);
    plane(path([0, 0], [L * 0.42, -W * 0.12, L * 0.76, W * 0.02, L, hook],
               [L * 0.66, -W * 0.62, L * 0.22, -W * 0.66, 0, 0]), mid, light ? 225 : 178);
    plane(path([L * 0.12, 0], [L * 0.34, W * 0.28, L * 0.66, W * 0.34, L * 0.92, hook + W * 0.04],
               [L * 0.62, W * 0.46, L * 0.32, W * 0.46, L * 0.12, 0]), lit, light ? 138 : 108);
    if (detail) {
      glaze(path([L * 0.14, -W * 0.1], [L * 0.46, -W * 0.48, L * 0.76, -W * 0.36, L * 0.96, hook],
                 [L * 0.68, -W * 0.16, L * 0.4, -W * 0.06, L * 0.14, -W * 0.1]), lit, 68, 0.15);
    }
    strokePath([[0, 0], [L * 0.28, -W * 0.03], [L * 0.64, hook * 0.44], [L, hook]], light ? vein : lit, 0.22, "rotring");
    for (let i = 1; i <= 6; i++) {
      const t = i / 8, u = L * t, vy = hook * t;
      const edge = W * pow(sin(PI * t), 0.92);
      strokePath([[u, vy], [u + L * 0.1, vy - edge * 0.22], [u + L * 0.2, vy - edge * 0.44]], light ? vein : lit, 0.11, "2H");
      strokePath([[u, vy], [u + L * 0.09, vy + edge * 0.17], [u + L * 0.17, vy + edge * 0.3]], light ? mid : vein, 0.11, "2H");
    }
    pop();
  }

  // Gently Curved Jointed Tropical Kampung Bamboo Culm (replaces flat vertical bars!)
  function curvedBamboo(pts, w, colDark, colMid, colLit) {
    const dense = path(pts[0], [...pts[1], ...pts[2], ...pts[3]]);
    const left = [], right = [], hi = [];
    for (let i = 0; i < dense.length; i++) {
      const p0 = dense[max(0, i - 1)], p1 = dense[min(dense.length - 1, i + 1)];
      const dx = p1[0] - p0[0], dy = p1[1] - p0[1];
      const mag = Math.hypot(dx, dy) || 1;
      const nx = -dy / mag, ny = dx / mag;
      const hw = w * 0.5 * (1 - 0.18 * (i / dense.length));
      left.push([dense[i][0] + nx * hw, dense[i][1] + ny * hw]);
      right.unshift([dense[i][0] - nx * hw, dense[i][1] - ny * hw]);
      hi.push([dense[i][0] - nx * hw * 0.4, dense[i][1] - ny * hw * 0.4]);
    }
    plane(left.concat(right), colDark, 155);
    glaze(left.concat(right), colMid, 125, 0.14);
    strokePath(hi, colLit, 0.55, "rotring");

    // Jointed bamboo internode rings & delicate sprouting bamboo leaflets!
    for (let k = 1; k <= 5; k++) {
      const idx = floor((k / 6) * (dense.length - 1));
      const [px, py] = dense[idx];
      strokePath([[px - w * 0.6, py - 2], [px + w * 0.6, py + 3]], colLit, 0.48, "rotring");
      strokePath([[px - w * 0.6, py + 2], [px + w * 0.6, py + 7]], "#093a32", 0.36, "rotring");
      const side = px < 600 ? 1 : -1;
      for (let b = 0; b < 3; b++) {
        leaf(px, py, random(48, 86), random(11, 18), (side > 0 ? -0.35 : PI + 0.35) + random(-0.45, 0.45), floor(random(5)), b === 1, false);
      }
    }
  }

  // Lush Edge-to-Edge Pre-Raphaelite Kampung Stream Undergrowth + Shallow Stream Pebbles!
  function kampungUndergrowth() {
    // Organic curved background bamboo stalks framing far left & far right
    curvedBamboo([[52, 1170], [74, 820], [92, 420], [54, 42]], 22, "#1c5939", "#4e933f", "#c3e9ad");
    curvedBamboo([[1154, 1170], [1124, 790], [1096, 390], [1144, 36]], 24, "#154e37", "#2e6e46", "#d2edab");

    // Shallow emerald-aqua sunlit kampung stream water ripples & mossy pebbles at the very bottom!
    glaze(path([260, 1085], [460, 1042, 740, 1042, 940, 1085], [980, 1165, 860, 1210, 600, 1210],
               [340, 1210, 220, 1165, 260, 1085]), "#72c2b8", 68, 0.28);
    for (const [px, py, rx, ry, col] of [
      [446, 1138, 34, 16, "#4d7868"], [538, 1156, 42, 18, "#6a8874"],
      [656, 1144, 38, 16, "#4a6c64"], [752, 1132, 30, 14, "#6e8e7a"]
    ]) {
      plane(oval(px, py, rx, ry, random(-0.2, 0.2), 24), col, 105);
      strokePath([[px - rx * 0.7, py - ry * 0.3], [px, py - ry * 0.65], [px + rx * 0.6, py - ry * 0.2]], "#e6f8eb", 0.3, "rotring");
    }
    // Delicate surface stream ripples
    for (let i = 0; i < 6; i++) {
      const rx = 380 + i * 76, ry = 1075 + (i % 2) * 28;
      strokePath([[rx - 36, ry], [rx, ry + 5], [rx + 36, ry]], "#4ea5a6", 0.28, "rotring");
    }

    // Lush arching Malaysian paku-pakis fern fronds & emerald jungle boughs framing the luminous center
    const boughs = [
      [[84, 668], [96, 456], [198, 254], [372, 102], 16],
      [[42, 498], [76, 314], [114, 168], [268, 72], 14],
      [[168, 645], [156, 456], [244, 308], [442, 152], 14],
      [[220, 344], [322, 165], [515, 72], [705, 86], 18],
      [[386, 206], [525, 98], [674, 82], [832, 142], 16],
      [[615, 92], [755, 50], [938, 112], [1048, 248], 17],
      [[814, 154], [1022, 122], [1096, 278], [1124, 456], 16],
      [[1056, 718], [1142, 514], [1062, 352], [906, 256], 16],
      [[1114, 822], [1186, 582], [1146, 402], [1094, 306], 13],
      [[232, 956], [98, 862], [88, 706], [152, 556], 15],
      [[996, 998], [1116, 872], [1106, 716], [1064, 594], 14],
      // Extra lush upper-corner fern boughs filling corners organically!
      [[36, 224], [122, 108], [246, 46], [408, 42], 13],
      [[1164, 224], [1078, 108], [954, 46], [792, 42], 13]
    ];

    const leaves = [];
    for (let j = 0; j < boughs.length; j++) {
      const [p, q, r, s, n] = boughs[j];
      const f = (t) => {
        const v = 1 - t;
        return [
          v * v * v * p[0] + 3 * v * v * t * q[0] + 3 * v * t * t * r[0] + t * t * t * s[0],
          v * v * v * p[1] + 3 * v * v * t * q[1] + 3 * v * t * t * r[1] + t * t * t * s[1]
        ];
      };
      strokePath(path(p, [...q, ...r, ...s]), j % 2 ? "#2e6e46" : "#3a6e44", 0.56, "pen");
      for (let i = 0; i < n; i++) {
        const t = (i + 0.55) / n;
        const [x, y] = f(t), [u, v] = f(min(1, t + 0.02));
        const a = atan2(v - y, u - x);
        for (const side of [-1, 1]) {
          if (random() < 0.1) continue;
          const dir = a + side * random(0.46, 1.24);
          const len = random(44, 102) * (1 - 0.24 * t);
          const wide = len * random(0.24, 0.44);
          leaves.push([x + random(-8, 8), y + random(-7, 7), len, wide, dir, floor(random(5)), random() < 0.34, random() < 0.36]);
        }
      }
    }
    leaves.sort((a, b) => b[2] - a[2]);
    for (const args of leaves) leaf(...args);

    // Golden sunbeam forest canopy sparkles
    for (let i = 0; i < 42; i++) {
      const a = random(TWO_PI), rr = random(375, 575);
      const sx = 600 + cos(a) * rr, sy = 560 + sin(a) * rr;
      if (sx > 35 && sx < 1165 && sy > 35 && sy < 1120) {
        dot(sx, sy, random(2.4, 6.2), "#e8d278", random(78, 168));
      }
    }
  }

  // Recycled Clear Glass Nescafé Jar
  const jarBody = () => path(
    [438, 224],
    [436, 286, 424, 306, 382, 336], [320, 378, 306, 434, 308, 520],
    [308, 668, 314, 796, 368, 858], [432, 916, 768, 916, 832, 858],
    [886, 796, 892, 668, 892, 520], [894, 434, 880, 378, 818, 336],
    [776, 306, 764, 286, 762, 224], [680, 198, 520, 198, 438, 224]
  );
  const jarWater = () => path(
    [314, 434], [418, 404, 782, 404, 886, 434], [892, 520, 892, 672, 886, 785],
    [872, 845, 832, 872, 768, 896], [662, 916, 538, 916, 432, 896],
    [368, 872, 328, 845, 314, 785], [308, 672, 308, 520, 314, 434]
  );

  function jarBackAndWater() {
    const g = jarBody(), w = jarWater();
    plane(g, "#fbffff", 242);
    glaze(g, "#8ac7cc", 42, 0.16);
    plane(w, "#dcecf0", 178);
    glaze(w, "#4eb4b6", 62, 0.2);

    // Radiant golden backlit forest sunbeam glowing right behind the fish inside the glass lantern!
    glaze(oval(600, 610, 215, 165), "#fff2b8", 85, 0.24);

    glaze(path([318, 472], [326, 678, 442, 804, 610, 818], [768, 822, 874, 704, 886, 505],
               [892, 712, 826, 882, 686, 902], [492, 918, 322, 846, 314, 626], [312, 540, 314, 500, 318, 472]), "#1a7d98", 78);
    glaze(path([356, 466], [420, 522, 416, 738, 558, 806], [412, 756, 336, 616, 356, 466]), "#f7ffef", 125);
    glaze(path([750, 440], [858, 474, 888, 580, 848, 704], [858, 588, 818, 508, 750, 440]), "#fcffff", 130);
    glaze(path([410, 770], [520, 795, 680, 795, 790, 765], [750, 848, 560, 878, 425, 842], [408, 816, 405, 794, 410, 770]), "#c9a84c", 74, 0.18);

    // Sprig of green aquatic stream weed inside jar
    strokePath([[390, 868], [382, 762], [404, 650], [388, 542], [416, 462]], "#2e6e46", 0.45, "rotring");
    for (let i = 0; i < 9; i++) {
      const t = i / 8, wy = lerp(830, 476, t), wx = 392 + sin(t * 7) * 14;
      for (const s of [-1, 1]) leaf(wx, wy, random(28, 48), random(10, 16), s > 0 ? -0.45 : -2.65, i % 2, true, false);
    }

    // Threaded recycled Nescafé glass neck rings
    plane(oval(600, 222, 162, 34), "#e8f6f4", 195);
    traceOval(600, 222, 162, 34, "#277d84", 0.46);
    traceOval(600, 222, 148, 24, "#8ccac6", 0.3, 0, 3.05, 6.2);
    for (let r = 0; r < 3; r++) {
      const ty = 246 + r * 18;
      strokePath([[440, ty], [520, ty + 14], [600, ty + 18], [680, ty + 14], [760, ty]], "#4d9ca2", 0.36, "rotring");
      strokePath([[454, ty + 3], [536, ty + 15], [648, ty + 15], [744, ty + 4]], PORCELAIN, 0.48, "rotring");
    }

    strokePath([[322, 430], [420, 412], [600, 408], [780, 412], [878, 430]], "#4ea5a6", 0.3, "rotring");
    strokePath([[316, 436], [418, 456], [600, 462], [782, 456], [884, 436]], "#3b96a6", 0.32, "rotring");
    strokePath([[336, 440], [450, 452], [600, 454], [750, 452], [858, 440]], PORCELAIN, 0.64, "rotring");

    for (const [x, y, r] of [
      [392, 498, 7], [378, 476, 3.5], [435, 444, 4.2], [788, 536, 5.5], [812, 492, 7.2],
      [796, 462, 3.2], [396, 628, 4.2], [714, 782, 4.5], [732, 756, 6.2], [535, 488, 3.4]
    ]) {
      traceOval(x, y, r, r * 0.92, "#4da6b2", 0.22);
      traceOval(x, y, r * 0.76, r * 0.75, PORCELAIN, 0.34, 0, 3.3, 5.0);
      dot(x + r * 0.4, y + r * 0.5, 1.3, PORCELAIN);
    }
  }

  // HERO JEWEL: Iridescent Cobalt-Blue & Ruby-Crimson Wild Malaysian Ikan Laga!
  function ikanLaga() {
    const caudal = path([664, 578], [722, 540, 772, 494, 838, 498], [856, 542, 858, 616, 838, 682],
                        [804, 728, 742, 704, 692, 654], [676, 636, 668, 634, 660, 628]);
    const dorsal = path([482, 558], [512, 496, 578, 444, 678, 434], [718, 436, 738, 472, 708, 514],
                        [682, 546, 666, 562, 646, 574], [584, 552, 526, 548, 482, 558]);
    const anal = path([516, 654], [548, 718, 616, 756, 706, 766], [742, 758, 738, 710, 704, 668],
                      [676, 646, 656, 638, 638, 634], [588, 652, 552, 656, 516, 654]);
    const ventral = path([472, 646], [486, 694, 514, 738, 546, 758], [530, 712, 518, 678, 504, 652], [490, 648, 480, 646, 472, 646]);

    plane(caudal, "#e64e5c", 225);
    plane(dorsal, "#247bc0", 224);
    plane(anal, "#d93c4e", 226);
    plane(ventral, "#c92e42", 232);

    glaze(caudal, "#c92e42", 142, 0.14);
    glaze(caudal, "#1c76b8", 118, 0.16);
    glaze(dorsal, "#14488c", 122, 0.14);
    glaze(dorsal, "#c92e42", 98, 0.15);
    glaze(anal, "#8f1830", 132, 0.14);
    glaze(anal, "#1c76b8", 112, 0.15);

    const rayCols = ["#12427a", "#c92e42", "#52c4eb", "#e85d6c", "#f0d072"];
    for (let i = 0; i < 28; i++) {
      const t = i / 27, ex = lerp(838, 836, t) + sin(t * PI) * 18, ey = lerp(502, 680, t);
      strokePath([[666, lerp(584, 626, t)], [lerp(666, ex, 0.55), lerp(598, ey, 0.52)], [ex, ey]], rayCols[i % 5], i % 3 ? 0.2 : 0.3);
    }
    for (let i = 0; i < 22; i++) {
      const t = i / 21, ex = lerp(552, 720, t), ey = lerp(474, 466, t) - sin(t * PI) * 34;
      strokePath([[lerp(492, 642, t), lerp(556, 570, t)], [lerp(522, ex, 0.5), lerp(516, ey, 0.5)], [ex, ey]], rayCols[(i + 2) % 5], 0.21);
    }
    for (let i = 0; i < 24; i++) {
      const t = i / 23, ex = lerp(562, 728, t), ey = lerp(724, 756, t);
      strokePath([[lerp(522, 650, t), lerp(652, 636, t)], [lerp(540, ex, 0.55), lerp(690, ey, 0.55)], [ex, ey]], rayCols[(i + 1) % 5], 0.21);
    }
    strokePath(caudal.slice(0, caudal.length - 4), "#8c162c", 0.32, "rotring", 0.15);
    strokePath(dorsal.slice(0, dorsal.length - 8), "#123c74", 0.28, "rotring", 0.15);
    strokePath(anal.slice(0, anal.length - 8), "#8c162c", 0.28, "rotring", 0.15);

    const body = path([388, 594], [414, 572, 448, 554, 492, 548], [554, 538, 622, 558, 676, 582],
                      [698, 594, 700, 616, 676, 630], [626, 652, 560, 664, 492, 656],
                      [444, 648, 412, 630, 392, 612], [384, 606, 382, 600, 388, 594]);
    plane(body, "#1c76b8", 255);
    glaze(body, "#0d3a70", 142, 0.14);
    glaze(path([408, 594], [462, 556, 558, 546, 666, 586], [608, 586, 526, 584, 456, 602], [428, 604, 416, 600, 408, 594]), "#38c2d4", 158, 0.14);
    glaze(path([442, 616], [516, 638, 600, 644, 674, 618], [634, 648, 554, 662, 488, 652], [456, 642, 446, 628, 442, 616]), "#c92e42", 148, 0.14);
    glaze(path([464, 588], [534, 572, 612, 582, 670, 604], [610, 614, 532, 618, 474, 606], [466, 598, 464, 594, 464, 588]), "#7be8f2", 128, 0.14);
    strokePath(body, "#0d2b54", 0.36, "rotring", 0.2);

    // Overlapping rows of shimmering iridescent cobalt-emerald scales
    for (let row = -4; row <= 4; row++) {
      for (let i = 0; i < 18; i++) {
        const x = 468 + i * 11.8 + (row % 2) * 5.8;
        const u = (x - 575) / 115;
        const y = 602 + row * (11.2 - 3.6 * sq(u)) + 10 * sq(u);
        const r = lerp(7.2, 3.6, constrain((x - 585) / 115, 0, 1)), h = r * 0.72;
        const scPts = [[x - r * 0.55, y - h], [x + r * 0.35, y - h * 0.85], [x + r, y], [x + r * 0.4, y + h * 0.85], [x - r * 0.4, y + h]];
        if (!scPts.every(([a, b]) => inside(a, b, body))) continue;
        strokePath(scPts, row > 1 ? "#9e1c36" : "#0e3b6e", 0.18, "rotring", 0.82);
        strokePath([[x - r * 0.3, y - h * 0.7], [x + r * 0.35, y - h * 0.65], [x + r * 0.7, y - h * 0.3]],
          row % 2 === 0 ? "#8cf5f0" : "#f2d680", 0.2, "rotring", 0.75);
        if (random() < 0.5) dot(x + r * 0.25, y - h * 0.4, random(0.55, 1.25), "#d8fffc", 188);
      }
    }

    const gill = path([438, 574], [468, 570, 486, 594, 480, 624], [464, 640, 444, 636, 434, 616], [430, 598, 432, 584, 438, 574]);
    glaze(gill, "#134278", 160, 0.1);
    strokePath([[458, 576], [474, 594], [472, 622], [456, 636]], "#c92e42", 0.56, "rotring");
    strokePath([[464, 578], [480, 596], [478, 620]], "#78eaf2", 0.44, "rotring");
    strokePath([[386, 598], [402, 598], [412, 606], [400, 612], [388, 608]], "#0b2242", 0.32, "rotring");

    plane(oval(426, 592, 12.5, 12), "#0d284a");
    plane(oval(425, 591, 10, 9.5), "#e8c052");
    plane(oval(424, 591, 7.2, 7.2), "#12101e");
    dot(422, 588, 2.8, "#fffff8");
    dot(428, 594, 1.1, "#9ce6f2");

    const pec = path([480, 616], [512, 606, 540, 620, 566, 650], [540, 654, 514, 646, 480, 616]);
    plane(pec, "#a8eef5", 138);
    for (let i = 0; i < 9; i++) {
      const t = i / 8;
      strokePath([[484 + t * 8, 616 + t * 10], [520, 622 + t * 16], [544 + t * 20, 644 + t * 8]], "#4bb8cf", 0.18, "rotring");
    }
  }

  function jarGlassFront() {
    strokePath(path([438, 224], [436, 286, 424, 306, 382, 336], [320, 378, 306, 434, 308, 520],
                    [308, 668, 314, 796, 368, 858]), "#327a82", 0.44, "rotring", 0.18);
    strokePath(path([762, 224], [764, 286, 776, 306, 818, 336], [880, 378, 894, 434, 892, 520],
                    [892, 668, 886, 796, 832, 858], [768, 916, 432, 916, 368, 858]), "#327a82", 0.42, "rotring", 0.18);

    const reflL = path([406, 352], [354, 392, 332, 456, 332, 546], [318, 502, 322, 440, 342, 396], [362, 366, 386, 356, 406, 352]);
    const reflR = path([794, 350], [848, 386, 872, 464, 868, 542], [858, 488, 840, 432, 818, 396], [806, 374, 800, 362, 794, 350]);
    plane(reflL, "#ffffff", 204);
    plane(reflR, "#ffffff", 178);

    strokePath([[334, 520], [332, 590], [338, 662], [350, 724]], PORCELAIN, 1.08, "marker");
    strokePath([[868, 526], [868, 606], [860, 682], [842, 740]], PORCELAIN, 0.74, "marker");
    strokePath([[426, 876], [516, 896], [600, 900], [684, 896], [774, 876]], PORCELAIN, 0.88, "rotring");
    strokePath([[484, 862], [562, 872], [638, 872], [714, 862]], "#e6f8d4", 0.5, "rotring");

    // Sparkling wet stream droplets clinging to the outside of the clear glass jar!
    for (const [dx, dy, dr] of [[368, 374, 4.8], [350, 432, 3.6], [842, 386, 4.4], [858, 482, 3.8], [344, 650, 3.4]]) {
      plane(oval(dx, dy, dr, dr * 1.35, 0, 18), "#e6f9fc", 195);
      traceOval(dx, dy, dr, dr * 1.35, "#3a8c96", 0.2);
      dot(dx - dr * 0.25, dy - dr * 0.35, dr * 0.38, PORCELAIN);
    }

    for (const [x, y, r] of [[352, 412, 4.4], [332, 536, 3.4], [854, 446, 3.6], [866, 560, 3.4], [798, 816, 3.6]]) {
      dot(x, y, r, PORCELAIN);
      strokePath([[x - r * 2.2, y], [x + r * 2.2, y]], PORCELAIN, 0.28, "rotring");
      strokePath([[x, y - r * 2.5], [x, y + r * 2.5]], PORCELAIN, 0.26, "rotring");
    }
  }

  // Two Sun-Tanned Malaysian Child's Hands Cradling the Jar + Rolled Patterned Batik Cotton Cuffs!
  function childHandsAndCuffs() {
    const leftCuff = path([264, 872], [308, 904, 344, 932, 390, 950], [358, 1024, 324, 1102, 304, 1188],
                          [206, 1188, 134, 1172, 82, 1148], [148, 1036, 196, 932, 264, 872]);
    const rightCuff = path([812, 954], [858, 926, 902, 892, 944, 868], [1004, 924, 1048, 1038, 1112, 1148],
                           [1058, 1172, 984, 1188, 900, 1188], [872, 1104, 846, 1032, 812, 954]);

    // Rolled Malaysian indigo-teal kampung cotton cuffs with subtle warm ochre & crimson woven motifs!
    for (const [p, isLeft] of [[leftCuff, true], [rightCuff, false]]) {
      plane(p, "#1a5364", 255);
      glaze(p, "#2b7c8e", 175, 0.16);
      glaze(p, "#103242", 125, 0.16);
      strokePath(p, "#0d2a38", 0.44, "rotring", 0.2);

      // Subtle rolled cuff hem ridge + delicate woven kampung batik diamond dots strictly inside cuff!
      const hx0 = isLeft ? 264 : 812, hy0 = isLeft ? 872 : 954;
      const hx1 = isLeft ? 390 : 944, hy1 = isLeft ? 950 : 868;
      strokePath([[hx0, hy0 + 10], [lerp(hx0, hx1, 0.5), lerp(hy0, hy1, 0.5) + 12], [hx1, hy1 + 10]], "#e8c87a", 0.55, "rotring");
      strokePath([[hx0, hy0 + 18], [lerp(hx0, hx1, 0.5), lerp(hy0, hy1, 0.5) + 20], [hx1, hy1 + 18]], "#c94a4a", 0.42, "rotring");
      for (let i = 0; i < 220; i++) {
        const x = random(isLeft ? 84 : 812, isLeft ? 390 : 1112), y = random(870, 1188);
        if (inside(x, y, p)) {
          const col = i % 9 === 0 ? "#e8c87a" : i % 4 === 0 ? "#103242" : "#3a8fa0";
          dot(x, y, random(0.6, 1.8), col, random(110, 210));
        }
      }
    }

    const leftHand = path(
      [256, 904],
      [278, 864, 294, 814, 296, 770], [296, 738, 288, 720, 276, 694],
      [266, 674, 250, 648, 256, 636], [262, 624, 276, 628, 286, 638],
      [302, 654, 312, 672, 322, 692], [318, 668, 310, 648, 298, 626],
      [284, 606, 278, 588, 284, 578], [290, 566, 302, 574, 312, 588],
      [332, 612, 344, 646, 352, 678], [358, 702, 368, 728, 382, 750],
      [394, 766, 404, 778, 420, 786], [438, 794, 460, 796, 486, 804],
      [502, 808, 512, 820, 506, 830], [500, 840, 476, 836, 456, 836],
      [440, 836, 422, 840, 408, 836], [428, 848, 454, 850, 480, 856],
      [498, 860, 504, 870, 498, 880], [490, 890, 468, 886, 450, 884],
      [428, 882, 412, 886, 396, 882], [408, 894, 428, 894, 454, 902],
      [472, 908, 480, 918, 474, 926], [464, 936, 444, 930, 426, 926],
      [408, 924, 394, 928, 376, 922], [362, 930, 358, 946, 344, 958],
      [312, 946, 278, 928, 256, 904]
    );
    const rightHand = path(
      [856, 964],
      [844, 942, 828, 926, 802, 912], [782, 904, 758, 910, 730, 912],
      [706, 916, 692, 906, 694, 894], [698, 884, 716, 878, 736, 876],
      [764, 872, 784, 860, 804, 852], [782, 856, 752, 854, 728, 854],
      [712, 854, 704, 844, 710, 834], [718, 824, 738, 822, 760, 820],
      [786, 816, 816, 800, 834, 780], [848, 764, 860, 746, 872, 722],
      [884, 700, 890, 678, 898, 650], [902, 632, 912, 612, 926, 614],
      [942, 618, 934, 646, 932, 662], [928, 688, 924, 710, 918, 730],
      [936, 714, 944, 692, 950, 670], [958, 650, 966, 638, 976, 644],
      [986, 650, 980, 678, 974, 698], [966, 726, 958, 752, 940, 772],
      [950, 766, 956, 752, 966, 740], [976, 728, 988, 736, 986, 746],
      [984, 764, 970, 792, 956, 812], [948, 832, 936, 860, 934, 890],
      [928, 924, 894, 950, 856, 964]
    );

    for (const p of [leftHand, rightHand]) {
      plane(p, "#d89c72", 255);
      glaze(p, "#a86448", 120, 0.16);
      glaze(p, "#f4cea6", 88, 0.16);
      strokePath(p, "#5c3426", 0.36, "rotring", 0.22);
    }

    // Warm sunlit modeling & Pre-Raphaelite delicate rose-umber shadow glazes on hands
    glaze(path([320, 794], [332, 824, 348, 846, 368, 854], [348, 860, 332, 882, 322, 902], [308, 892, 316, 830, 320, 794]), "#ffedd2", 155);
    glaze(path([854, 882], [870, 852, 882, 832, 916, 808], [900, 842, 904, 878, 880, 910], [842, 916, 844, 902, 854, 882]), "#ffedd2", 145);
    glaze(path([258, 904], [286, 858, 298, 810, 296, 758], [308, 774, 324, 826, 292, 926], [274, 916, 266, 910, 258, 904]), "#7c4234", 132);
    glaze(path([856, 964], [834, 932, 820, 922, 794, 912], [824, 890, 892, 814, 938, 768], [934, 800, 914, 912, 856, 964]), "#7c4234", 132);

    // Subtle Pre-Raphaelite skin stipple & delicate knuckle/palm creases
    for (let i = 0; i < 160; i++) {
      const p = i % 2 ? leftHand : rightHand;
      const x = i % 2 ? random(258, 505) : random(695, 984), y = random(575, 954);
      if (inside(x, y, p)) dot(x, y, random(0.45, 1.0), i % 3 ? "#b87654" : "#ffebd0", random(60, 150));
    }

    for (const cr of [
      [[318, 690], [326, 710], [334, 728]], [[348, 790], [362, 808], [386, 818]],
      [[396, 882], [376, 876], [362, 868]], [[916, 730], [906, 750], [894, 766]],
      [[854, 802], [868, 800], [880, 792]], [[804, 852], [820, 844], [832, 836]]
    ]) {
      strokePath(cr, "#6e3e30", 0.22, "rotring", 0.65);
      strokePath(cr.map(([x, y]) => [x + 1.4, y + 2.4]), "#ffe4c4", 0.24, "2H", 0.65);
    }

    for (const [nx, ny, rx, ry, a] of [
      [292, 594, 9, 18, -0.5], [266, 648, 7.5, 14, -0.62], [490, 820, 9, 15, 1.75],
      [482, 868, 9, 15, 1.76], [920, 636, 9, 18, 0.32], [968, 662, 7.5, 14, 0.36],
      [726, 840, 8, 14, 1.4], [712, 896, 8.5, 14, 1.4]
    ]) {
      plane(oval(nx, ny, rx, ry, a, 24), "#ecc4b0", 235);
      traceOval(nx, ny, rx, ry, "#8c5444", 0.18, a, 0.4, 5.8);
    }
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(2032);
    noiseSeed(2032);

    background("#ffffff");

    kampungUndergrowth();
    jarBackAndWater();
    ikanLaga();
    jarGlassFront();
    childHandsAndCuffs();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
