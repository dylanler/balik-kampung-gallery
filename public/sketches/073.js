(function () {
  // Scene 073 — Family Road Trip in a Proton Saga & Kancil
  // Style: Chrome Bumper Fish-Eye Reflection (curved optical chrome gloss study)

  const CX = 606;
  const CY = 594;
  const R = 542;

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

  function plane(points, pigment, alpha = 255) {
    if (!points || points.length < 3) return;
    resetBrush();
    brush.wash(pigment, alpha);
    brush.beginShape(0);
    for (const [x, y] of points) brush.vertex(x, y);
    brush.endShape(CLOSE);
    brush.noWash();
  }

  function ink(points, pigment, weight, tool = "rotring") {
    if (!points || points.length < 2) return;
    resetBrush();
    brush.set(tool, pigment, weight);
    brush.spline(points, 0.45);
    brush.noStroke();
  }

  function trace(f, a = 0, b = 1, n = 44) {
    const out = [];
    for (let i = 0; i <= n; i++) out.push(f(a + ((b - a) * i) / n));
    return out;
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

  function disk(x, y, r, pigment) {
    plane(
      trace((rad) => [x + r * Math.cos(rad), y + r * Math.sin(rad)], 0, Math.PI * 2, 128),
      pigment
    );
  }

  function horizon(u) {
    return 0.08 - 0.14 * u + 0.095 * Math.sin(2.5 * u + 0.35);
  }

  function mirror(a, s) {
    const u = Math.sin(a);
    const c = Math.max(0, Math.cos(a));
    const h = horizon(u);
    const v = s < 0 ? h + s * (1 + h) : h + s * (1 - h);
    return [CX + R * u, CY + R * c * v];
  }

  function band(upper, lower, pigment, a = -Math.PI / 2, b = Math.PI / 2) {
    const n = max(14, ceil((96 * (b - a)) / Math.PI));
    plane(
      trace((t) => mirror(t, upper(t)), a, b, n).concat(
        trace((t) => mirror(t, lower(t)), b, a, n)
      ),
      pigment
    );
  }

  function glint(aRad, bRad, radius, thickness, pigment, drift = 0) {
    function pt(t, outer) {
      const ang = lerp(aRad, bRad, t);
      const taper = Math.pow(Math.sin(Math.PI * t), 0.65);
      const rr = radius + drift * Math.sin(Math.PI * t) + (outer ? thickness * taper : 0);
      return [CX + rr * Math.cos(ang), CY + rr * Math.sin(ang)];
    }
    plane(
      trace((t) => pt(t, true), 0, 1, 36).concat(trace((t) => pt(t, false), 1, 0, 36)),
      pigment
    );
  }

  function drawWarpedPalm(baseA, leanDir, heightS, scale) {
    const trunkL = [];
    const trunkR = [];
    for (let i = 0; i <= 16; i++) {
      const t = i / 16;
      const a = baseA + leanDir * 0.24 * Math.pow(t, 1.35);
      const s = lerp(0.06, -heightS, t);
      const w = lerp(0.022, 0.006, t) * scale;
      trunkL.push(mirror(a - w, s));
      trunkR.push(mirror(a + w, s));
    }
    plane(trunkL.concat(trunkR.reverse()), "#3D3127");
    const crownPt = mirror(baseA + leanDir * 0.24, -heightS);

    const frondAngles = [-155, -124, -90, -52, -16, 18, 148];
    for (let k = 0; k < frondAngles.length; k++) {
      const ang = frondAngles[k];
      const len = (76 + (k % 3) * 18) * scale;
      const col = k % 2 === 0 ? "#2A6834" : "#4A9145";
      const fTop = [];
      const fBot = [];
      for (let j = 0; j <= 10; j++) {
        const u = j / 10;
        const droop = 28 * u * u * scale;
        const fx = crownPt[0] + Math.cos((ang * Math.PI) / 180) * len * u;
        const fy = crownPt[1] + Math.sin((ang * Math.PI) / 180) * len * u + droop;
        const spread = Math.sin(u * Math.PI) * 14 * scale;
        fTop.push([fx, fy - spread * 0.45]);
        fBot.push([fx, fy + spread * 0.92]);
      }
      plane(fTop.concat(fBot.reverse()), col);
      ink(fTop, "#1B4622", 0.35);
    }
  }

  function drawReflectedProtonSagaFlank() {
    // Sleek curving reflection of dad's boxy silver-white 1990s first-generation Proton Saga along the left edge!
    const sagaOuter = trace((s) => mirror(-1.54, s), -0.44, 0.62, 24);
    const sagaInner = [
      mirror(-1.06, 0.62),
      mirror(-0.92, 0.34),
      mirror(-0.88, 0.06),
      mirror(-0.98, -0.22),
      mirror(-1.18, -0.42),
    ];
    plane(sagaOuter.concat(sagaInner), "#EDEAE2");

    // Boxy 1990s Saga tinted rear greenhouse & C-pillar
    plane(
      [mirror(-1.46, -0.38), mirror(-1.16, -0.36), mirror(-1.02, -0.08), mirror(-1.44, -0.04)],
      "#1E2F42"
    );
    plane(
      [mirror(-1.42, -0.34), mirror(-1.18, -0.32), mirror(-1.11, -0.17), mirror(-1.41, -0.19)],
      "#6BAAD8"
    );

    // Nostalgic woven emerald-and-gold ketupat charm dangling inside the rear window!
    const kp = mirror(-1.24, -0.20);
    ink([[kp[0], kp[1] - 28], [kp[0], kp[1] - 6]], "#E8B654", 0.35);
    plane([[kp[0], kp[1] - 12], [kp[0] + 11, kp[1] + 2], [kp[0], kp[1] + 16], [kp[0] - 11, kp[1] + 2]], "#3A8E44");
    plane([[kp[0], kp[1] - 6], [kp[0] + 5.5, kp[1] + 2], [kp[0], kp[1] + 9], [kp[0] - 5.5, kp[1] + 2]], "#F0BF54");
    ink([[kp[0] - 2, kp[1] + 16], [kp[0] - 8, kp[1] + 28]], "#3A8E44", 0.42);
    ink([[kp[0] + 2, kp[1] + 16], [kp[0] + 8, kp[1] + 27]], "#F0BF54", 0.42);

    // Classic horizontal black rubber Proton Saga door trim + iconic rectangular red-and-amber tail-lamp!
    plane(
      [mirror(-1.53, 0.20), mirror(-0.89, 0.19), mirror(-0.91, 0.27), mirror(-1.53, 0.29)],
      "#212830"
    );
    plane(
      [mirror(-1.18, 0.02), mirror(-0.94, 0.02), mirror(-0.92, 0.16), mirror(-1.16, 0.16)],
      "#DB3329"
    );
    plane(
      [mirror(-1.16, 0.09), mirror(-1.02, 0.09), mirror(-1.01, 0.16), mirror(-1.16, 0.16)],
      "#F2A82E"
    );
    // Lower metallic-silver reflection shading on fender
    plane(
      [mirror(-1.50, 0.29), mirror(-0.91, 0.27), mirror(-1.06, 0.62), mirror(-1.48, 0.62)],
      "#B3B8B4"
    );
    ink(sagaInner.slice().reverse(), "#1A2532", 0.72);
  }

  function drawRoadsideFruitStall() {
    // Charming warped Malaysian roadside wooden fruit stall on the right verge
    const b = mirror(0.86, 0.10);
    // Wooden canopy posts
    ink([[b[0] - 32, b[1] - 14], [b[0] - 32, b[1] + 26]], "#4A311C", 1.1);
    ink([[b[0] + 30, b[1] - 6], [b[0] + 30, b[1] + 30]], "#4A311C", 1.1);
    // Red-and-cream striped roadside tarpaulin awning
    plane([[b[0] - 42, b[1] - 30], [b[0] + 44, b[1] - 18], [b[0] + 38, b[1] - 2], [b[0] - 46, b[1] - 12]], "#D93E30");
    plane([[b[0] - 14, b[1] - 26], [b[0] + 12, b[1] - 22], [b[0] + 8, b[1] - 6], [b[0] - 18, b[1] - 10]], "#FAF4E4");
    // Timber stall table piled with golden bananas & green coconuts/durians
    plane([[b[0] - 34, b[1] + 12], [b[0] + 32, b[1] + 18], [b[0] + 30, b[1] + 30], [b[0] - 36, b[1] + 24]], "#8C5932");
    disk(b[0] - 14, b[1] + 6, 8, "#E8B642");
    disk(b[0] + 2, b[1] + 8, 7.5, "#4E8C40");
    disk(b[0] + 16, b[1] + 10, 7, "#D99A2E");
  }

  function drawCompactTealKancil() {
    // Hero focal subject: iconic boxy metallic-teal 1990s Perodua Kancil following cheerfully behind us!
    const kx = 674;
    const ky = 682;

    // Ground cast shadow under the Kancil
    plane([[kx - 142, ky + 66], [kx + 140, ky + 62], [kx + 126, ky + 98], [kx - 130, ky + 102]], "#141D28");

    // Tires with subtle tarmac contact shadow
    plane([[kx - 118, ky + 48], [kx - 76, ky + 48], [kx - 78, ky + 88], [kx - 114, ky + 88]], "#12181F");
    plane([[kx + 76, ky + 46], [kx + 118, ky + 46], [kx + 114, ky + 86], [kx + 78, ky + 86]], "#12181F");

    // Boxy metallic-teal body & curved side shoulder
    plane([[kx - 132, ky - 4], [kx + 130, ky - 7], [kx + 138, ky + 48], [kx - 136, ky + 52]], "#288482");
    // Glossy sunlit top bonnet plane + optical sky-white chrome reflection strip!
    plane([[kx - 122, ky - 18], [kx + 120, ky - 20], [kx + 130, ky - 6], [kx - 130, ky - 3]], "#52B5B2");
    plane([[kx - 96, ky - 14], [kx + 84, ky - 15], [kx + 74, ky - 7], [kx - 102, ky - 6]], "#D6F2F0");
    // Subtle bonnet crease lines
    ink([[kx - 78, ky - 16], [kx - 84, ky + 4]], "#1C5D5C", 0.35);
    ink([[kx + 78, ky - 17], [kx + 84, ky + 2]], "#1C5D5C", 0.35);

    // Tall cute boxy Kancil cabin roof & A-pillars
    plane([[kx - 100, ky - 92], [kx + 96, ky - 94], [kx + 118, ky - 18], [kx - 120, ky - 16]], "#349D9A");
    plane([[kx - 92, ky - 98], [kx + 88, ky - 100], [kx + 96, ky - 92], [kx - 100, ky - 91]], "#92D9D5");

    // Wide boxy windshield with smiling family silhouettes, wipers & hanging mirror!
    plane([[kx - 88, ky - 84], [kx + 84, ky - 86], [kx + 102, ky - 22], [kx - 106, ky - 20]], "#1B2C3E");
    // Diagonal sunlit cloud reflections across windshield
    plane([[kx - 80, ky - 80], [kx - 16, ky - 81], [kx - 54, ky - 24], [kx - 96, ky - 23]], "#82BBE0", 190);
    plane([[kx + 12, ky - 81], [kx + 38, ky - 82], [kx + 10, ky - 24], [kx - 12, ky - 24]], "#A8D4EE", 110);

    // Family silhouettes inside the Kancil (mum driving on right, happy kid waving on left!)
    disk(kx + 42, ky - 50, 14.5, "#111923");
    plane([[kx + 20, ky - 37], [kx + 64, ky - 37], [kx + 70, ky - 21], [kx + 16, ky - 21]], "#111923");
    disk(kx - 28, ky - 46, 12.5, "#111923");
    plane([[kx - 48, ky - 35], [kx - 8, ky - 35], [kx - 4, ky - 21], [kx - 52, ky - 21]], "#111923");
    // Tiny joyful waving kid arm out the passenger side!
    plane([[kx - 68, ky - 58], [kx - 56, ky - 62], [kx - 46, ky - 34], [kx - 56, ky - 30]], "#141D26");
    disk(kx - 64, ky - 64, 6.5, "#D9A87E");
    // Interior rearview mirror & wiper blades
    plane([[kx - 12, ky - 78], [kx + 12, ky - 78], [kx + 12, ky - 72], [kx - 12, ky - 72]], "#111820");
    ink([[kx - 76, ky - 22], [kx - 20, ky - 27]], "#141C24", 0.5);
    ink([[kx + 12, ky - 23], [kx + 74, ky - 28]], "#141C24", 0.5);

    // Iconic tiny boxy Kancil side mirrors
    plane([[kx - 128, ky - 30], [kx - 108, ky - 30], [kx - 108, ky - 15], [kx - 128, ky - 15]], "#182128");
    plane([[kx + 106, ky - 32], [kx + 126, ky - 32], [kx + 126, ky - 17], [kx + 106, ky - 17]], "#182128");

    // Front dark grille + central silver Perodua emblem + gleaming rectangular headlights + amber signals!
    plane([[kx - 70, ky + 6], [kx + 68, ky + 4], [kx + 66, ky + 23], [kx - 68, ky + 25]], "#151E26");
    ink([[kx - 62, ky + 11], [kx + 60, ky + 9]], "#445863", 0.45);
    ink([[kx - 62, ky + 18], [kx + 60, ky + 16]], "#445863", 0.45);
    disk(kx - 1, ky + 14, 5.5, "#C7D2D4");

    // Headlights with glowing warm halogen reflector sheen
    plane([[kx - 120, ky + 6], [kx - 74, ky + 6], [kx - 74, ky + 25], [kx - 120, ky + 26]], "#FAF9EE");
    plane([[kx + 72, ky + 4], [kx + 118, ky + 4], [kx + 118, ky + 23], [kx + 72, ky + 23]], "#FAF9EE");
    plane([[kx - 114, ky + 11], [kx - 82, ky + 11], [kx - 82, ky + 19], [kx - 114, ky + 20]], "#FFFFFF");
    plane([[kx + 80, ky + 9], [kx + 112, ky + 9], [kx + 112, ky + 17], [kx + 80, ky + 17]], "#FFFFFF");
    // Amber corner turn indicators
    plane([[kx - 131, ky + 8], [kx - 120, ky + 8], [kx - 120, ky + 25], [kx - 131, ky + 25]], "#EE9A2C");
    plane([[kx + 118, ky + 6], [kx + 129, ky + 6], [kx + 129, ky + 23], [kx + 118, ky + 23]], "#EE9A2C");

    // Dark molded bumper + unmistakable black Malaysian license plate with white registration ticks!
    plane([[kx - 140, ky + 32], [kx + 138, ky + 29], [kx + 134, ky + 58], [kx - 136, ky + 61]], "#20272E");
    plane([[kx - 40, ky + 37], [kx + 38, ky + 36], [kx + 38, ky + 53], [kx - 40, ky + 54]], "#0C1014");
    for (let cx = -30; cx <= -10; cx += 9) ink([[kx + cx, ky + 42], [kx + cx + 4, ky + 49]], "#F4F4EE", 0.72);
    for (let cx = 2; cx <= 28; cx += 8) ink([[kx + cx, ky + 42], [kx + cx + 3, ky + 49]], "#F4F4EE", 0.72);

    // Crisp optical outline
    ink(
      [
        [kx - 100, ky - 92], [kx + 96, ky - 94], [kx + 118, ky - 18],
        [kx + 138, ky + 30], [kx + 134, ky + 58], [kx - 136, ky + 61],
        [kx - 140, ky + 32], [kx - 120, ky - 16], [kx - 100, ky - 92],
      ],
      "#112029",
      0.65
    );
  }

  function draw() {
    translate(-width / 2, -height / 2);
    randomSeed(7328);
    noiseSeed(7328);
    background("#141B24");
    resetBrush();

    // 1. Sleek dark Proton Saga background planes & chrome mirror arm
    plane([[0, 0], [1200, 0], [1200, 1200], [0, 1200]], "#171F2A");
    plane([[0, 820], [1200, 1085], [1200, 1200], [0, 1200]], "#242B34");
    plane([[0, 0], [460, 0], [0, 290]], "#202A37");
    plane([[0, 960], [275, 815], [345, 925], [0, 1135]], "#2B333C");
    plane([[0, 985], [260, 845], [285, 882], [0, 1030]], "#8B9396");

    // 2. Brushed-chrome bezel & spherical convex mirror dome
    disk(CX + 7, CY + 13, 560, "#0C1118");
    disk(CX, CY, 556, "#4A5259");
    disk(CX, CY, 550, "#C7CCC8");
    disk(CX, CY, R, "#15253A");

    // 3. Warped Malaysian cerulean tropical sky bands
    const skyRamp = [
      "#163861", "#2A6096", "#488CC4", "#66ADE0",
      "#93C9EC", "#C2E0F2", "#E6EFF2", "#FAF6EA",
    ];
    const skyFold = (a) => 0.14 * Math.sin(2.1 * a + 0.4) + 0.055 * Math.sin(4.2 * a);
    const skyEdge = (t, a) => t - 1 + skyFold(a) * Math.sin(Math.PI * t);
    for (let i = 0; i < 28; i++) {
      band((a) => skyEdge(i / 28, a), (a) => skyEdge(min(1, (i + 1.04) / 28), a), ramp(skyRamp, i / 27));
    }

    // Lens-stretched piled tropical cumulus clouds
    const clouds = [
      [-1.38, -0.12, -0.62, 0.08, "#DCE7EE"],
      [-1.25, 0.35, -0.54, 0.055, "#F5F3EA"],
      [-0.85, 0.95, -0.34, 0.095, "#ECEAE0"],
      [-0.62, 1.18, -0.28, 0.05, "#FFFFFF"],
      [0.22, 1.44, -0.56, 0.075, "#E2EAEE"],
      [0.48, 1.48, -0.49, 0.04, "#FFFDF7"],
      [-1.44, -0.45, -0.18, 0.045, "#F2EFE4"],
      [0.18, 1.42, -0.15, 0.055, "#FFFDF4"],
    ];
    for (const [a, b, s, w, col] of clouds) {
      const edge = (x) => s + 0.04 * Math.sin(3.1 * x + 0.5);
      band(edge, (x) => edge(x) + w * Math.pow(Math.sin((Math.PI * (x - a)) / (b - a)), 0.68), col, a, b);
    }

    // 4. Distant hazy blue-green Malaysian mountain range along warped horizon
    band((a) => -0.095 - 0.055 * Math.sin(3.4 * a + 0.8) * Math.cos(a), () => 0.02, "#4B7694", -1.48, 1.48);
    band((a) => -0.045 - 0.03 * Math.sin(5.2 * a - 0.3), () => 0.05, "#366942", -1.52, 1.52);

    // 5. Lush coastal verges & warm sandy shoulders
    const groundRamp = [
      "#3E7A40", "#528E46", "#8BA453", "#D9B35C",
      "#8C7E5E", "#3B4249", "#242D37", "#151D27",
    ];
    const gEdge = (t, a) => 0.02 + 0.98 * t + 0.05 * Math.sin(2.4 * a - 0.4) * Math.sin(Math.PI * t);
    for (let i = 0; i < 20; i++) {
      band((a) => gEdge(i / 20, a), (a) => gEdge(min(1, (i + 1.06) / 20), a), ramp(groundRamp, i / 19));
    }

    // SEAMLESS fish-eye coastal trunk road sweeping ALL THE WAY to the bottom circular rim of the chrome sphere!
    const roadLeft = trace((t) => mirror(lerp(-0.18, -0.92, pow(t, 0.88)), lerp(0.01, 0.995, t)), 0, 1, 32);
    const roadRim = trace((a) => mirror(a, 0.995), -0.92, 1.04, 32);
    const roadRight = trace((t) => mirror(lerp(0.24, 1.04, pow(t, 0.88)), lerp(0.01, 0.995, t)), 1, 0, 32);
    plane(roadLeft.concat(roadRim, roadRight), "#343D47");

    // Stepped glossy chrome tarmac optical reflection bands curving down toward bottom of sphere
    const roadBands = [
      [0.02, 0.34, "#444E58"],
      [0.34, 0.56, "#39434E"],
      [0.56, 0.76, "#2A3440"],
      [0.76, 0.995, "#1A232E"],
    ];
    for (const [s0, s1, col] of roadBands) {
      const aL0 = lerp(-0.18, -0.92, pow(s0, 0.88)), aL1 = lerp(-0.18, -0.92, pow(s1, 0.88));
      const aR0 = lerp(0.24, 1.04, pow(s0, 0.88)), aR1 = lerp(0.24, 1.04, pow(s1, 0.88));
      const pTop = trace((a) => mirror(a, s0), aL0, aR0, 22);
      const pBot = trace((a) => mirror(a, s1), aR1, aL1, 22);
      plane(pTop.concat(pBot), col);
    }

    // Crisp sunlit white highway edge lines & receding dashed center stripes
    ink(trace((t) => mirror(lerp(-0.16, -0.84, pow(t, 0.88)), lerp(0.02, 0.97, t)), 0, 1, 26), "#ECE9E0", 0.92);
    ink(trace((t) => mirror(lerp(0.22, 0.95, pow(t, 0.88)), lerp(0.02, 0.97, t)), 0, 1, 26), "#ECE9E0", 0.92);

    for (let k = 0; k < 5; k++) {
      const t0 = 0.06 + k * 0.18;
      const t1 = min(0.96, t0 + 0.095);
      const sL = trace((t) => mirror(lerp(0.01, -0.02, t) - lerp(0.009, 0.032, t), t), t0, t1, 8);
      const sR = trace((t) => mirror(lerp(0.01, -0.02, t) + lerp(0.009, 0.032, t), t), t1, t0, 8);
      plane(sL.concat(sR), "#FAF6E8");
    }

    // 6. Warped roadside coconut palm groves & colorful roadside fruit stall
    drawWarpedPalm(0.68, -0.9, 0.48, 0.92);
    drawWarpedPalm(0.95, -1.05, 0.62, 1.18);
    drawWarpedPalm(1.22, -1.15, 0.54, 1.05);
    drawWarpedPalm(-0.66, 0.78, 0.44, 0.84);
    drawWarpedPalm(-0.88, 0.92, 0.56, 1.02);
    drawRoadsideFruitStall();

    // 7. Hero reflected cars: Perodua Kancil & Proton Saga flank with ketupat charm!
    drawCompactTealKancil();
    drawReflectedProtonSagaFlank();

    // 8. Razor-sharp curved white & silver chrome specular blades
    glint(-2.95, -1.72, 516, 17, "#9DB2BE", 3);
    glint(-2.88, -1.86, 525, 7.5, "#FFFDF5", 2);
    glint(-2.72, -2.35, 506, 3.2, "#EDF3F5");
    glint(-0.84, 0.46, 518, 18, "#A6B9C2", 1);
    glint(-0.68, 0.34, 527, 8.0, "#FFFFFF", 1);
    glint(-0.42, 0.19, 533, 3.5, "#FFFFFF");
    glint(-0.18, 0.62, 505, 3.4, "#C5D2D4", -4);
    glint(0.72, 2.55, 534, 5.8, "#6E8596", -1);
    glint(1.06, 2.24, 524, 5.2, "#C9D6D8", -5);
    glint(1.28, 1.94, 522, 2.4, "#FFFDF2", -3);
    glint(2.42, 3.05, 532, 4.2, "#B9C3C4");

    resetBrush();
    brush.set("rotring", "#F4F6F4", 0.85);
    brush.circle(CX, CY, 549, 0.04);
    brush.set("rotring", "#1E2834", 1.15);
    brush.circle(CX, CY, 557, 0.04);
    brush.noStroke();

    noLoop();
  }

  window.setup = setup;
  window.draw = draw;
})();
