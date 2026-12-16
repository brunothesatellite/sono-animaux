(function (SC) {
  'use strict';
  var ell = SC.ell, rr = SC.rr, line = SC.line;

  var stars = (function () {
    var r = SC.rng(607);
    return Array.from({ length: 68 }, function () {
      return { x: r(), y: r() * 0.5, s: 0.6 + r() * 1.5, p: r() * 6.28, v: 0.5 + r() * 1.7 };
    });
  })();

  var sparkles = (function () {
    var r = SC.rng(613);
    return Array.from({ length: 48 }, function () {
      return { x: r(), y: 0.70 + r() * 0.28, s: 0.5 + r() * 0.8, p: r() * 6.28, v: 0.5 + r() * 1.2 };
    });
  })();

  var treeBalls = (function () {
    var r = SC.rng(619);
    var cols = ['#e04a4a', '#f2c14a', '#6fb0e8', '#f7f4ec', '#7fd07f', '#e88ab8'];
    var arr = [];
    for (var i = 0; i < 28; i++) {
      var y = 0.24 + r() * 0.43;
      var half = 0.14 * ((y - 0.155) / 0.55);
      arr.push({
        x: (r() * 2 - 1) * half * 0.8,
        y: y,
        r2: 2.2 + r() * 2.4,
        c: cols[Math.floor(r() * cols.length)],
        p: r() * 6.28,
        v: 0.7 + r() * 1.3
      });
    }
    return arr;
  })();

  var farPines = (function () {
    var r = SC.rng(623);
    return Array.from({ length: 16 }, function () {
      return { x: r(), h: 0.035 + r() * 0.03, s: 0.7 + r() * 0.6 };
    });
  })();

  var rowDecor = [
    [
      { kind: 'mound', x: 0.04, s: 0.8 }, { kind: 'fir', x: 0.09, s: 0.75 },
      { kind: 'mound', x: 0.14, s: 1.0 }, { kind: 'fir', x: 0.18, s: 0.65 },
      { kind: 'fence', x: 0.27, s: 0.8 }, { kind: 'mound', x: 0.34, s: 0.65 },
      { kind: 'fir', x: 0.39, s: 0.65 }, { kind: 'mound', x: 0.46, s: 0.8 },
      { kind: 'mound', x: 0.50, s: 1.0 }, { kind: 'fir', x: 0.56, s: 0.7 },
      { kind: 'mound', x: 0.68, s: 1.0 }, { kind: 'fir', x: 0.74, s: 0.75 },
      { kind: 'gift', x: 0.82, s: 0.75 }, { kind: 'fir', x: 0.90, s: 0.8 },
      { kind: 'mound', x: 0.97, s: 0.8 }
    ],
    [
      { kind: 'rock', x: 0.04, s: 1.0 }, { kind: 'mound', x: 0.09, s: 0.6 },
      { kind: 'fir', x: 0.17, s: 0.8 }, { kind: 'lamp', x: 0.24, s: 0.9 },
      { kind: 'mound', x: 0.31, s: 0.75 }, { kind: 'fence', x: 0.38, s: 0.85 },
      { kind: 'fir', x: 0.45, s: 0.9 }, { kind: 'mound', x: 0.58, s: 0.8 },
      { kind: 'fir', x: 0.64, s: 1.0 }, { kind: 'mound', x: 0.70, s: 0.75 },
      { kind: 'fir', x: 0.76, s: 0.85 }, { kind: 'mound', x: 0.82, s: 0.7 },
      { kind: 'fir', x: 0.89, s: 0.85 }, { kind: 'mound', x: 0.96, s: 0.8 }
    ],
    [
      { kind: 'fir', x: 0.02, s: 1.0 }, { kind: 'mound', x: 0.10, s: 0.65 },
      { kind: 'sleigh', x: 0.22, s: 1.0 }, { kind: 'mound', x: 0.33, s: 0.6 },
      { kind: 'fir', x: 0.39, s: 0.85 }, { kind: 'gift', x: 0.54, s: 1.0 },
      { kind: 'mound', x: 0.70, s: 1.0 }, { kind: 'fir', x: 0.84, s: 1.0 },
      { kind: 'gift', x: 0.97, s: 1.0 }
    ],
    [
      { kind: 'mound', x: 0.03, s: 1.0 }, { kind: 'fir', x: 0.09, s: 0.8 },
      { kind: 'mound', x: 0.17, s: 1.0 }, { kind: 'rock', x: 0.23, s: 0.65 },
      { kind: 'fir', x: 0.30, s: 1.0 }, { kind: 'mound', x: 0.37, s: 0.65 },
      { kind: 'gift', x: 0.44, s: 0.9 }, { kind: 'mound', x: 0.51, s: 0.55 },
      { kind: 'fir', x: 0.58, s: 0.75 }, { kind: 'mound', x: 0.66, s: 0.65 },
      { kind: 'fir', x: 0.74, s: 1.0 }, { kind: 'mound', x: 0.81, s: 0.65 },
      { kind: 'fir', x: 0.88, s: 0.95 }, { kind: 'snowman', x: 0.945, s: 0.9 }
    ]
  ];

  var giftCols = ['#d9483a', '#4f8ac9', '#4fae5f', '#f2c14a', '#9a6ac9'];

  function hillLayer(ctx, width, H, base, amp, color, seed, x0) {
    ctx.beginPath();
    ctx.moveTo(x0, H);
    ctx.lineTo(x0, base);
    var span = width - x0;
    for (var i = 0; i < 5; i++) {
      var x1 = x0 + span * (i + 1) / 5;
      var cx = x0 + span * (i + 0.5) / 5;
      var peak = base - amp * (0.35 + 0.65 * Math.abs(Math.sin(seed + i * 1.9)));
      var endY = base - amp * (0.1 + 0.2 * Math.abs(Math.sin(seed * 2 + i)));
      ctx.quadraticCurveTo(cx, peak - amp * 0.5, x1, endY);
    }
    ctx.lineTo(width, H);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }

  function treeHalfW(yFrac) {
    return 0.14 * Math.max(0, (yFrac - 0.155) / 0.55);
  }

  function drawStar(ctx, x, y, r, col, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = col;
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    for (var i = 0; i < 10; i++) {
      var a = -Math.PI / 2 + i * Math.PI / 5;
      var rad = i % 2 === 0 ? r : r * 0.45;
      if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
      else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawBigTree(ctx, W, H, t) {
    var cx = W * 0.765, baseY = H * 0.705, topY = H * 0.155;
    // Tronc
    rr(ctx, cx - W * 0.018, H * 0.64, W * 0.036, H * 0.085, 4, '#6f4a32');
    rr(ctx, cx - W * 0.008, H * 0.64, W * 0.016, H * 0.085, 3, '#5a3a26');
    // Tronc: etages du bas vers le haut
    var tiers = [
      { base: 0.705, top: 0.565, hw: 0.138, c: '#2f6b4c' },
      { base: 0.635, top: 0.465, hw: 0.114, c: '#357653' },
      { base: 0.560, top: 0.375, hw: 0.09, c: '#3b805a' },
      { base: 0.485, top: 0.295, hw: 0.066, c: '#438a62' },
      { base: 0.405, top: topY / H, hw: 0.043, c: '#4c966c' }
    ];
    for (var i = 0; i < tiers.length; i++) {
      var tier = tiers[i];
      var by = tier.base * H, ty = tier.top * H, hw = tier.hw * W;
      ctx.fillStyle = tier.c;
      ctx.beginPath();
      ctx.moveTo(cx - hw, by);
      ctx.lineTo(cx, ty);
      ctx.lineTo(cx + hw, by);
      ctx.quadraticCurveTo(cx + hw * 0.5, by + H * 0.018, cx + hw * 0.35, by - H * 0.008);
      ctx.quadraticCurveTo(cx, by + H * 0.022, cx - hw * 0.35, by - H * 0.008);
      ctx.quadraticCurveTo(cx - hw * 0.5, by + H * 0.018, cx - hw, by);
      ctx.closePath();
      ctx.fill();
      // Ombre sur le cote droit
      ctx.fillStyle = 'rgba(20,50,38,.22)';
      ctx.beginPath();
      ctx.moveTo(cx, ty);
      ctx.lineTo(cx + hw, by);
      ctx.quadraticCurveTo(cx + hw * 0.5, by + H * 0.018, cx + hw * 0.35, by - H * 0.008);
      ctx.quadraticCurveTo(cx, by + H * 0.022, cx - hw * 0.15, by);
      ctx.closePath();
      ctx.fill();
      // Neige sur les branches
      ctx.strokeStyle = 'rgba(242,247,255,.88)';
      ctx.lineWidth = Math.max(2.4, H * 0.006);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx - hw * 0.88, by - 2);
      ctx.quadraticCurveTo(cx - hw * 0.45, by + H * 0.014, cx - hw * 0.28, by - 2);
      ctx.moveTo(cx + hw * 0.28, by - 2);
      ctx.quadraticCurveTo(cx + hw * 0.46, by + H * 0.012, cx + hw * 0.86, by - 3);
      ctx.stroke();
      ell(ctx, cx - hw * 0.55, by - H * 0.006, hw * 0.22, H * 0.006, 'rgba(242,247,255,.55)', -0.08);
      ell(ctx, cx + hw * 0.55, by - H * 0.008, hw * 0.18, H * 0.005, 'rgba(242,247,255,.5)', 0.08);
    }

    // Petites branches supports pour les oiseaux (perchoirs)
    var spots = [[0.675, 0.60], [0.855, 0.60], [0.705, 0.50]];
    for (var s = 0; s < spots.length; s++) {
      var sx = spots[s][0] * W, sy = spots[s][1] * H;
      var dir = sx < cx ? 1 : -1;
      ctx.strokeStyle = '#6f4a32';
      ctx.lineWidth = Math.max(2.4, H * 0.005);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(sx - dir * W * 0.022, sy + 2);
      ctx.quadraticCurveTo(sx - dir * W * 0.008, sy, sx, sy);
      ctx.stroke();
      ell(ctx, sx - dir * W * 0.006, sy - 1.4, W * 0.008, H * 0.003, 'rgba(245,248,255,.9)', -0.1);
    }

    // Guirlandes lumineuses
    var gcols = ['#f2c14a', '#e04a4a', '#6fb0e8', '#7fd07f'];
    for (var g = 0; g < 5; g++) {
      var gy = 0.285 + g * 0.078;
      var half = treeHalfW(gy) * W * 0.92;
      var sag = H * 0.035;
      ctx.strokeStyle = 'rgba(242,193,74,.5)';
      ctx.lineWidth = Math.max(1.2, 1.5);
      ctx.beginPath();
      ctx.moveTo(cx - half, gy * H);
      ctx.quadraticCurveTo(cx, gy * H + sag * 2, cx + half, gy * H + H * 0.012);
      ctx.stroke();
      for (var j = 1; j < 8; j++) {
        var u = j / 8;
        var bx = (1 - u) * (1 - u) * (cx - half) + 2 * (1 - u) * u * cx + u * u * (cx + half);
        var by = (1 - u) * (1 - u) * gy * H + 2 * (1 - u) * u * (gy * H + sag * 2) + u * u * (gy * H + H * 0.012);
        var pulse = 0.55 + 0.45 * Math.sin(t * 2.2 + g * 1.3 + j * 0.9);
        var col = gcols[(j + g) % gcols.length];
        SC.draw.glow(ctx, bx, by + 2, Math.max(6, W * 0.008), col, 0.55 * pulse);
        ell(ctx, bx, by + 2, Math.max(1.8, W * 0.0026), Math.max(2.2, W * 0.003), col);
      }
    }

    // Boules de Noel
    for (var b = 0; b < treeBalls.length; b++) {
      var ball = treeBalls[b];
      var ox = cx + ball.x * W;
      var oy = ball.y * H;
      var rr2 = Math.max(3, ball.r2 * (0.75 + 0.25 * W / 1150));
      ell(ctx, ox, oy + rr2 * 0.35, rr2 * 0.9, rr2 * 0.4, 'rgba(20,40,30,.25)');
      ell(ctx, ox, oy, rr2, rr2, ball.c);
      ell(ctx, ox - rr2 * 0.3, oy - rr2 * 0.32, rr2 * 0.34, rr2 * 0.3, 'rgba(255,255,255,.7)');
      ell(ctx, ox + rr2 * 0.15, oy + rr2 * 0.25, rr2 * 0.4, rr2 * 0.28, 'rgba(0,0,0,.12)');
      ell(ctx, ox, oy - rr2 * 1.05, rr2 * 0.24, rr2 * 0.24, '#e8c068');
      var tw = 0.55 + 0.45 * Math.sin(t * ball.v + ball.p);
      ell(ctx, ox - rr2 * 0.35, oy - rr2 * 0.38, rr2 * 0.22 * tw, rr2 * 0.22 * tw, 'rgba(255,255,255,.85)');
    }

    // Etoile au sommet
    var starPulse = 0.7 + 0.3 * Math.sin(t * 1.7);
    SC.draw.glow(ctx, cx, topY + H * 0.008, W * 0.055 * starPulse, '#ffe08a', 0.75);
    drawStar(ctx, cx, topY + H * 0.012, Math.max(11, W * 0.015), '#ffe28a', 1);
    drawStar(ctx, cx, topY + H * 0.012, Math.max(6, W * 0.008), '#fff8dc', 1);

    // Reflet chaud au sol sous le sapin
    var pool = ctx.createRadialGradient(cx, H * 0.715, 2, cx, H * 0.715, W * 0.18);
    pool.addColorStop(0, 'rgba(255,214,140,.24)');
    pool.addColorStop(1, 'rgba(255,214,140,0)');
    ctx.fillStyle = pool;
    ctx.fillRect(cx - W * 0.19, H * 0.60, W * 0.38, H * 0.20);
  }

  function drawHouse(ctx, x, baseY, w, wallCol, roofCol, lit) {
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 2, w * 0.58, w * 0.07, 'rgba(20,30,55,.25)');
    rr(ctx, -w * 0.42, -w * 0.42, w * 0.84, w * 0.42, 2, wallCol);
    // Toit enneige
    ctx.fillStyle = roofCol;
    ctx.beginPath();
    ctx.moveTo(-w * 0.52, -w * 0.4);
    ctx.lineTo(0, -w * 0.72);
    ctx.lineTo(w * 0.52, -w * 0.4);
    ctx.closePath();
    ctx.fill();
    // Neige sur le toit
    ctx.fillStyle = '#e9f0fa';
    ctx.beginPath();
    ctx.moveTo(-w * 0.52, -w * 0.4);
    ctx.lineTo(0, -w * 0.72);
    ctx.lineTo(w * 0.52, -w * 0.4);
    ctx.quadraticCurveTo(w * 0.25, -w * 0.44, 0, -w * 0.4);
    ctx.quadraticCurveTo(-w * 0.25, -w * 0.44, -w * 0.52, -w * 0.4);
    ctx.closePath();
    ctx.fill();
    // Cheminee
    rr(ctx, w * 0.18, -w * 0.68, w * 0.1, w * 0.22, 2, '#6f4a3a');
    ell(ctx, w * 0.23, -w * 0.69, w * 0.075, w * 0.03, '#eef4fc');
    // Fenetres chaudes
    if (lit) {
      rr(ctx, -w * 0.26, -w * 0.32, w * 0.18, w * 0.18, 2, '#ffd66a');
      rr(ctx, w * 0.08, -w * 0.32, w * 0.18, w * 0.18, 2, '#ffd66a');
      SC.draw.glow(ctx, -w * 0.17, -w * 0.23, w * 0.28, '#ffd27a', 0.5);
      SC.draw.glow(ctx, w * 0.17, -w * 0.23, w * 0.28, '#ffd27a', 0.5);
      line(ctx, -w * 0.17, -w * 0.32, -w * 0.17, -w * 0.14, '#8a5a3a', 1.4);
      line(ctx, -w * 0.26, -w * 0.23, -w * 0.08, -w * 0.23, '#8a5a3a', 1.4);
      line(ctx, w * 0.17, -w * 0.32, w * 0.17, -w * 0.14, '#8a5a3a', 1.4);
      line(ctx, w * 0.08, -w * 0.23, w * 0.26, -w * 0.23, '#8a5a3a', 1.4);
    } else {
      rr(ctx, -w * 0.26, -w * 0.32, w * 0.18, w * 0.18, 2, '#2b3a5a');
      rr(ctx, w * 0.08, -w * 0.32, w * 0.18, w * 0.18, 2, '#2b3a5a');
    }
    // Porte
    rr(ctx, -w * 0.06, -w * 0.24, w * 0.13, w * 0.24, 2, '#5a3a28');
    ell(ctx, w * 0.02, -w * 0.12, w * 0.014, w * 0.014, '#f2c14a');
    ctx.restore();
  }

  function drawGingerbreadHouse(ctx, x, baseY, w, t) {
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 2, w * 0.58, w * 0.07, 'rgba(20,30,55,.28)');
    // Murs pain d'epices
    rr(ctx, -w * 0.42, -w * 0.42, w * 0.84, w * 0.42, 4, '#b0703f');
    rr(ctx, -w * 0.42, -w * 0.42, w * 0.84, w * 0.07, 3, '#c98652');
    // Toit chocolat
    ctx.fillStyle = '#5f3828';
    ctx.beginPath();
    ctx.moveTo(-w * 0.52, -w * 0.4);
    ctx.lineTo(0, -w * 0.74);
    ctx.lineTo(w * 0.52, -w * 0.4);
    ctx.closePath();
    ctx.fill();
    // Glaçage blanc sur les bords du toit
    ctx.strokeStyle = '#fff8ee';
    ctx.lineWidth = Math.max(3, w * 0.035);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-w * 0.51, -w * 0.41);
    ctx.lineTo(0, -w * 0.74);
    ctx.lineTo(w * 0.51, -w * 0.41);
    ctx.stroke();
    // Festons de glaçage sous le toit
    ctx.lineWidth = Math.max(2, w * 0.022);
    for (var s = -2; s <= 2; s++) {
      var fx = s * w * 0.15;
      ctx.beginPath();
      ctx.arc(fx, -w * 0.4, w * 0.075, 0.1, Math.PI - 0.1);
      ctx.stroke();
    }
    // Bonbons sur le toit
    var candies = [[-0.28, -0.5, '#e04a5a'], [-0.1, -0.6, '#7fd07f'], [0.1, -0.61, '#f2c14a'], [0.28, -0.5, '#6fb0e8'], [0, -0.5, '#e88ab8']];
    for (var c = 0; c < candies.length; c++) {
      var cd = candies[c];
      ell(ctx, cd[0] * w, cd[1] * w, w * 0.032, w * 0.032, cd[2]);
      ell(ctx, cd[0] * w - w * 0.01, cd[1] * w - w * 0.01, w * 0.012, w * 0.012, 'rgba(255,255,255,.7)');
    }
    // Cheminee en sucre
    rr(ctx, w * 0.19, -w * 0.68, w * 0.11, w * 0.22, 3, '#8a5236');
    rr(ctx, w * 0.17, -w * 0.72, w * 0.15, w * 0.06, 3, '#fff8ee');
    // Fenetres et lueur chaude
    rr(ctx, -w * 0.27, -w * 0.34, w * 0.19, w * 0.19, 4, '#ffe08a');
    rr(ctx, w * 0.08, -w * 0.34, w * 0.19, w * 0.19, 4, '#ffe08a');
    ctx.strokeStyle = '#fff8ee';
    ctx.lineWidth = Math.max(2, w * 0.018);
    ctx.strokeRect(-w * 0.27, -w * 0.34, w * 0.19, w * 0.19);
    ctx.strokeRect(w * 0.08, -w * 0.34, w * 0.19, w * 0.19);
    line(ctx, -w * 0.175, -w * 0.34, -w * 0.175, -w * 0.15, '#fff8ee', Math.max(1.6, w * 0.016));
    line(ctx, w * 0.175, -w * 0.34, w * 0.175, -w * 0.15, '#fff8ee', Math.max(1.6, w * 0.016));
    SC.draw.glow(ctx, -w * 0.175, -w * 0.24, w * 0.36, '#ffd27a', 0.5 + 0.08 * Math.sin(t * 1.4));
    SC.draw.glow(ctx, w * 0.175, -w * 0.24, w * 0.36, '#ffd27a', 0.5 + 0.08 * Math.sin(t * 1.4 + 1));
    // Porte en sucre d'orge
    rr(ctx, -w * 0.07, -w * 0.25, w * 0.15, w * 0.25, w * 0.05, '#a85a34');
    ctx.strokeStyle = '#e04a5a';
    ctx.lineWidth = Math.max(2, w * 0.022);
    ctx.beginPath();
    ctx.moveTo(-w * 0.04, -w * 0.02);
    ctx.lineTo(-w * 0.04, -w * 0.22);
    ctx.quadraticCurveTo(-w * 0.04, -w * 0.29, w * 0.005, -w * 0.29);
    ctx.quadraticCurveTo(w * 0.05, -w * 0.29, w * 0.05, -w * 0.22);
    ctx.lineTo(w * 0.05, -w * 0.02);
    ctx.stroke();
    ell(ctx, w * 0.03, -w * 0.13, w * 0.015, w * 0.015, '#f2c14a');
    // Bonbons aux coins
    ell(ctx, -w * 0.4, -w * 0.07, w * 0.055, w * 0.055, '#fff8ee');
    ell(ctx, w * 0.4, -w * 0.07, w * 0.055, w * 0.055, '#fff8ee');
    ell(ctx, -w * 0.4, -w * 0.07, w * 0.03, w * 0.03, '#e04a5a');
    ell(ctx, w * 0.4, -w * 0.07, w * 0.03, w * 0.03, '#7fd07f');
    // Neige sur le seuil
    ell(ctx, 0, 2, w * 0.55, w * 0.05, '#e9f0fa');
    ctx.restore();
  }

  function drawBackdropSnowman(ctx, x, y, h, t) {
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 0, h * 0.34, h * 0.07, 'rgba(20,35,60,.22)');
    // Corps
    ell(ctx, 0, -h * 0.25, h * 0.25, h * 0.24, '#f2f6fb');
    ell(ctx, -h * 0.06, -h * 0.28, h * 0.1, h * 0.14, '#ffffff');
    ell(ctx, 0, -h * 0.56, h * 0.19, h * 0.18, '#f6f9fc');
    // Tete
    ell(ctx, 0, -h * 0.82, h * 0.14, h * 0.135, '#f8fbff');
    // Chapeau
    ell(ctx, 0, -h * 0.95, h * 0.18, h * 0.032, '#2f3340');
    rr(ctx, -h * 0.1, -h * 1.12, h * 0.2, h * 0.17, 3, '#2f3340');
    ell(ctx, 0, -h * 0.95, h * 0.17, h * 0.022, '#d9483a');
    // Echarpe
    ctx.strokeStyle = '#d9483a';
    ctx.lineWidth = Math.max(2, h * 0.045);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-h * 0.15, -h * 0.69);
    ctx.quadraticCurveTo(0, -h * 0.64, h * 0.15, -h * 0.69);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(h * 0.1, -h * 0.67);
    ctx.lineTo(h * 0.14, -h * 0.53);
    ctx.stroke();
    // Yeux, nez, sourire
    ell(ctx, -h * 0.05, -h * 0.84, h * 0.015, h * 0.017, '#2b2f3a');
    ell(ctx, h * 0.05, -h * 0.84, h * 0.015, h * 0.017, '#2b2f3a');
    ctx.fillStyle = '#e8943a';
    ctx.beginPath();
    ctx.moveTo(0, -h * 0.81);
    ctx.lineTo(h * 0.12, -h * 0.79);
    ctx.lineTo(0, -h * 0.77);
    ctx.closePath();
    ctx.fill();
    for (var i = -2; i <= 2; i++) {
      ell(ctx, i * h * 0.03, -h * 0.745 + Math.abs(i) * h * 0.006, h * 0.01, h * 0.01, '#2b2f3a');
    }
    // Boutons
    ell(ctx, 0, -h * 0.58, h * 0.02, h * 0.02, '#2b2f3a');
    ell(ctx, 0, -h * 0.48, h * 0.02, h * 0.02, '#2b2f3a');
    ell(ctx, 0, -h * 0.38, h * 0.02, h * 0.02, '#2b2f3a');
    // Bras en brindille
    ctx.strokeStyle = '#6f4a32';
    ctx.lineWidth = Math.max(1.5, h * 0.018);
    ctx.beginPath();
    ctx.moveTo(-h * 0.18, -h * 0.56);
    ctx.lineTo(-h * 0.36, -h * 0.65);
    ctx.moveTo(-h * 0.30, -h * 0.62);
    ctx.lineTo(-h * 0.28, -h * 0.72);
    ctx.moveTo(h * 0.18, -h * 0.56);
    ctx.lineTo(h * 0.36, -h * 0.64);
    ctx.moveTo(h * 0.30, -h * 0.61);
    ctx.lineTo(h * 0.33, -h * 0.72);
    ctx.stroke();
    // Neige sur le chapeau
    ell(ctx, -h * 0.02, -h * 1.12, h * 0.09, h * 0.025, '#eef4fc');
    ctx.restore();
  }

  function drawSnowMound(ctx, x, y, w, h, t) {
    var gr = ctx.createLinearGradient(0, y - h, 0, y);
    gr.addColorStop(0, '#eef4fc');
    gr.addColorStop(0.55, '#d3e0f2');
    gr.addColorStop(1, '#aabedc');
    ctx.beginPath();
    ctx.moveTo(x - w * 0.55, y + 2);
    ctx.quadraticCurveTo(x - w * 0.46, y - h * 0.85, x - w * 0.1, y - h);
    ctx.quadraticCurveTo(x + w * 0.28, y - h * 1.05, x + w * 0.5, y - h * 0.25);
    ctx.quadraticCurveTo(x + w * 0.56, y - h * 0.05, x + w * 0.56, y + 2);
    ctx.closePath();
    ctx.fillStyle = gr;
    ctx.fill();
    ell(ctx, x - w * 0.14, y - h * 0.78, w * 0.22, h * 0.11, 'rgba(255,255,255,.65)', -0.12);
  }

  function drawSnowFir(ctx, x, y, h, w, t, seed) {
    var sway = Math.sin(t * 0.9 + (seed || 0)) * h * 0.012;
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 0, w * 0.42, w * 0.08, 'rgba(20,35,60,.2)');
    rr(ctx, -w * 0.045, -h * 0.2, w * 0.09, h * 0.2, 2, '#6f4a32');
    var greens = ['#2f5f4a', '#356b52', '#3b775a', '#42825f'];
    for (var i = 0; i < 4; i++) {
      var k = i / 3;
      var bw = w * (0.5 - k * 0.34);
      var by = -h * (0.12 + i * 0.19);
      var ty = by - h * 0.34;
      ctx.fillStyle = greens[i];
      ctx.beginPath();
      ctx.moveTo(-bw + sway * k, by);
      ctx.lineTo(sway * k, ty);
      ctx.lineTo(bw + sway * k, by);
      ctx.quadraticCurveTo(0, by + h * 0.035, -bw + sway * k, by);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(242,247,255,.82)';
      ctx.lineWidth = Math.max(1.4, h * 0.024);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-bw * 0.82 + sway * k, by - 1);
      ctx.quadraticCurveTo(-bw * 0.3 + sway * k, by + h * 0.02, 0, by + h * 0.006);
      ctx.moveTo(bw * 0.2 + sway * k, by + h * 0.002);
      ctx.quadraticCurveTo(bw * 0.55 + sway * k, by + h * 0.005, bw * 0.82 + sway * k, by - 2);
      ctx.stroke();
      ell(ctx, -bw * 0.35 + sway * k, by - h * 0.008, bw * 0.3, h * 0.014, 'rgba(242,247,255,.72)', -0.1);
    }
    // Cime enneigee
    ell(ctx, sway, -h * 0.93, w * 0.1, h * 0.06, '#eef4fc');
    ctx.restore();
  }

  function drawGift(ctx, x, y, w, seed) {
    var c1 = giftCols[seed % giftCols.length];
    var c2 = giftCols[(seed + 2) % giftCols.length];
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 1, w * 0.48, w * 0.06, 'rgba(20,35,60,.22)');
    // Petit paquet derriere
    if (seed % 2 === 0) {
      rr(ctx, w * 0.12, -w * 0.42, w * 0.42, w * 0.42, 2, c2);
      rr(ctx, w * 0.28, -w * 0.42, w * 0.07, w * 0.42, 1, '#fff8ee');
      rr(ctx, w * 0.12, -w * 0.28, w * 0.42, w * 0.06, 1, '#fff8ee');
      ell(ctx, w * 0.28, -w * 0.44, w * 0.07, w * 0.04, '#fff8ee', -0.4);
      ell(ctx, w * 0.38, -w * 0.44, w * 0.07, w * 0.04, '#fff8ee', 0.4);
    }
    rr(ctx, -w * 0.34, -w * 0.52, w * 0.68, w * 0.52, 3, c1);
    rr(ctx, -w * 0.36, -w * 0.58, w * 0.72, w * 0.12, 3, c1);
    rr(ctx, -w * 0.06, -w * 0.58, w * 0.12, w * 0.58, 1.5, '#fff8ee');
    rr(ctx, -w * 0.36, -w * 0.28, w * 0.72, w * 0.06, 1, '#fff8ee');
    ell(ctx, -w * 0.12, -w * 0.64, w * 0.12, w * 0.075, '#fff8ee', -0.45);
    ell(ctx, w * 0.12, -w * 0.64, w * 0.12, w * 0.075, '#fff8ee', 0.45);
    ell(ctx, 0, -w * 0.6, w * 0.06, w * 0.06, '#f2c14a');
    // Neige sur le couvercle
    ell(ctx, -w * 0.12, -w * 0.59, w * 0.16, w * 0.025, 'rgba(245,248,255,.85)');
    ctx.restore();
  }

  function drawSleigh(ctx, x, y, w, t) {
    var shimmer = 0.8 + 0.2 * Math.sin(t * 2);
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 2, w * 0.48, w * 0.06, 'rgba(20,35,60,.24)');
    // Patins dore
    ctx.strokeStyle = '#e8b84a';
    ctx.lineWidth = Math.max(3, w * 0.032);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-w * 0.42, 0);
    ctx.lineTo(w * 0.35, 0);
    ctx.quadraticCurveTo(w * 0.48, 0, w * 0.46, -w * 0.13);
    ctx.stroke();
    ctx.lineWidth = Math.max(2, w * 0.022);
    ctx.beginPath();
    ctx.moveTo(-w * 0.3, -w * 0.1);
    ctx.lineTo(-w * 0.3, 0);
    ctx.moveTo(w * 0.2, -w * 0.1);
    ctx.lineTo(w * 0.2, 0);
    ctx.stroke();
    // Caisse rouge
    ctx.fillStyle = '#c9483a';
    ctx.beginPath();
    ctx.moveTo(-w * 0.4, -w * 0.1);
    ctx.quadraticCurveTo(-w * 0.42, -w * 0.32, -w * 0.24, -w * 0.34);
    ctx.lineTo(w * 0.18, -w * 0.3);
    ctx.quadraticCurveTo(w * 0.34, -w * 0.36, w * 0.39, -w * 0.46);
    ctx.quadraticCurveTo(w * 0.44, -w * 0.36, w * 0.34, -w * 0.2);
    ctx.lineTo(w * 0.31, -w * 0.1);
    ctx.closePath();
    ctx.fill();
    // Interieur plus sombre
    ell(ctx, -w * 0.02, -w * 0.28, w * 0.21, w * 0.055, '#8f3329');
    // Garniture doree
    ctx.strokeStyle = '#f2c14a';
    ctx.lineWidth = Math.max(2, w * 0.022);
    ctx.beginPath();
    ctx.moveTo(-w * 0.37, -w * 0.2);
    ctx.lineTo(w * 0.31, -w * 0.14);
    ctx.moveTo(-w * 0.3, -w * 0.32);
    ctx.quadraticCurveTo(0, -w * 0.26, w * 0.23, -w * 0.32);
    ctx.stroke();
    // Cadeau dans le traineau
    rr(ctx, -w * 0.08, -w * 0.42, w * 0.24, w * 0.16, 2, '#4fae5f');
    rr(ctx, w * 0.02, -w * 0.42, w * 0.05, w * 0.16, 1, '#fff8ee');
    ell(ctx, w * 0.05, -w * 0.44, w * 0.045, w * 0.03, '#fff8ee', -0.4);
    ell(ctx, w * 0.11, -w * 0.44, w * 0.045, w * 0.03, '#fff8ee', 0.4);
    // Clochette
    ell(ctx, w * 0.33, -w * 0.35, w * 0.035, w * 0.035, '#f2c14a');
    SC.draw.glow(ctx, w * 0.33, -w * 0.35, w * 0.12, '#ffe08a', 0.35 * shimmer);
    // Neige sur le bord
    ell(ctx, -w * 0.22, -w * 0.33, w * 0.11, w * 0.022, 'rgba(245,248,255,.85)', 0.05);
    ell(ctx, w * 0.25, -w * 0.36, w * 0.07, w * 0.018, 'rgba(245,248,255,.8)', -0.2);
    ctx.restore();
  }

  function drawSnowman(ctx, x, y, h, t) {
    drawBackdropSnowman(ctx, x, y, h, t);
  }

  function drawFence(ctx, x, y, w, t) {
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 0, w * 0.48, w * 0.035, 'rgba(20,35,60,.18)');
    var wood = '#a87848', woodD = '#8a5f38';
    for (var i = -1; i <= 1; i++) {
      var px = i * w * 0.34;
      rr(ctx, px - w * 0.035, -w * 0.34, w * 0.07, w * 0.34, 2, wood);
      ell(ctx, px, -w * 0.34, w * 0.045, w * 0.025, '#eef4fc');
      ell(ctx, px + w * 0.015, -w * 0.2, w * 0.04, w * 0.14, woodD, 0);
    }
    rr(ctx, -w * 0.44, -w * 0.26, w * 0.88, w * 0.05, 2, wood);
    rr(ctx, -w * 0.44, -w * 0.14, w * 0.88, w * 0.05, 2, wood);
    ell(ctx, -w * 0.3, -w * 0.27, w * 0.1, w * 0.017, 'rgba(245,248,255,.85)');
    ell(ctx, w * 0.1, -w * 0.27, w * 0.14, w * 0.015, 'rgba(245,248,255,.8)');
    ctx.restore();
  }

  function drawRockSnow(ctx, x, y, w, t) {
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 0, w * 0.5, w * 0.06, 'rgba(20,35,60,.2)');
    ctx.fillStyle = '#6f7f98';
    ctx.beginPath();
    ctx.moveTo(-w * 0.42, 0);
    ctx.quadraticCurveTo(-w * 0.44, -w * 0.22, -w * 0.22, -w * 0.32);
    ctx.quadraticCurveTo(0, -w * 0.42, w * 0.2, -w * 0.3);
    ctx.quadraticCurveTo(w * 0.4, -w * 0.22, w * 0.44, 0);
    ctx.closePath();
    ctx.fill();
    ell(ctx, w * 0.12, -w * 0.14, w * 0.2, w * 0.14, '#5f6f88');
    // Chapka de neige
    ctx.fillStyle = '#eef4fc';
    ctx.beginPath();
    ctx.moveTo(-w * 0.36, -w * 0.16);
    ctx.quadraticCurveTo(-w * 0.32, -w * 0.34, -w * 0.18, -w * 0.37);
    ctx.quadraticCurveTo(0, -w * 0.44, w * 0.16, -w * 0.35);
    ctx.quadraticCurveTo(w * 0.3, -w * 0.28, w * 0.35, -w * 0.16);
    ctx.quadraticCurveTo(w * 0.1, -w * 0.2, -w * 0.12, -w * 0.17);
    ctx.quadraticCurveTo(-w * 0.26, -w * 0.13, -w * 0.36, -w * 0.16);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -w * 0.12, -w * 0.32, w * 0.16, w * 0.04, 'rgba(255,255,255,.65)', -0.1);
    ctx.restore();
  }

  function drawLamp(ctx, x, y, h, t) {
    var glow = 0.8 + 0.2 * Math.sin(t * 2.4 + x * 0.01);
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 0, h * 0.15, h * 0.035, 'rgba(20,35,60,.22)');
    rr(ctx, -h * 0.028, -h * 0.78, h * 0.056, h * 0.78, 2, '#3f4658');
    rr(ctx, -h * 0.09, -h * 0.06, h * 0.18, h * 0.06, 2, '#323848');
    rr(ctx, -h * 0.095, -h * 0.93, h * 0.19, h * 0.17, 3, '#3f4658');
    rr(ctx, -h * 0.07, -h * 0.91, h * 0.14, h * 0.13, 2, '#ffe08a');
    ell(ctx, -h * 0.095, -h * 0.95, h * 0.115, h * 0.03, '#eef4fc');
    ell(ctx, 0, -h * 1.0, h * 0.07, h * 0.035, '#eef4fc');
    SC.draw.glow(ctx, 0, -h * 0.845, h * 0.65 * glow, '#ffd27a', 0.55);
    ctx.restore();
  }

  function rowCover(ctx, env, t, rowIndex, row) {
    var W = env.W, H = env.H, bs = env.baseScale;
    var px = env.panX || 0;
    var panK = row.panK !== undefined ? row.panK : 0.012;
    var shift = -px * W * panK;
    var baseY = row.y * H + 2;
    var list = rowDecor[rowIndex] || [];
    var moundW = [52, 70, 92, 120][rowIndex] || 70;
    var moundH = [16, 24, 34, 46][rowIndex] || 24;
    var firH = [48, 66, 88, 112][rowIndex] || 66;
    var giftW = [26, 36, 48, 62][rowIndex] || 36;
    var sleighW = [64, 86, 110, 136][rowIndex] || 86;
    var snowmanH = [48, 64, 82, 104][rowIndex] || 64;
    var fenceW = [52, 70, 92, 116][rowIndex] || 70;
    var rockW = [46, 64, 84, 106][rowIndex] || 64;
    var lampH = [44, 60, 78, 98][rowIndex] || 60;
    for (var i = 0; i < list.length; i++) {
      var it = list[i];
      var x = W * (0.05 + 0.9 * it.x) + shift;
      if (it.kind === 'mound') {
        drawSnowMound(ctx, x, baseY, moundW * bs * it.s, moundH * bs * it.s, t);
      } else if (it.kind === 'fir') {
        drawSnowFir(ctx, x, baseY, firH * bs * it.s, firH * 0.56 * bs * it.s, t, i * 1.7 + rowIndex * 2.3);
      } else if (it.kind === 'gift') {
        drawGift(ctx, x, baseY, giftW * bs * it.s, i + rowIndex * 3);
      } else if (it.kind === 'sleigh') {
        drawSleigh(ctx, x, baseY, sleighW * bs * it.s, t);
      } else if (it.kind === 'snowman') {
        drawSnowman(ctx, x, baseY, snowmanH * bs * it.s, t);
      } else if (it.kind === 'fence') {
        drawFence(ctx, x, baseY, fenceW * bs * it.s, t);
      } else if (it.kind === 'rock') {
        drawRockSnow(ctx, x, baseY, rockW * bs * it.s, t);
      } else if (it.kind === 'lamp') {
        drawLamp(ctx, x, baseY, lampH * bs * it.s, t);
      }
    }
  }

  function drawForegroundBranch(ctx, x, y, len, ang, t, seed) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ang + Math.sin(t * 0.7 + (seed || 0)) * 0.012);
    // Aiguilles sombres
    ctx.fillStyle = 'rgba(26, 52, 44, .96)';
    for (var i = 0; i < 4; i++) {
      ell(ctx, len * (0.12 + i * 0.23), (i % 2 ? -1 : 1) * len * 0.09, len * 0.28, len * 0.1, i % 2 ? '#224439' : '#1a3830', i % 2 ? 0.35 : -0.3);
    }
    ctx.strokeStyle = '#224439';
    ctx.lineWidth = Math.max(2, len * 0.035);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(len * 0.5, -len * 0.1, len, -len * 0.02);
    ctx.stroke();
    // Neige posee sur les aiguilles
    ctx.fillStyle = 'rgba(236,244,255,.92)';
    for (var s = 0; s < 5; s++) {
      var sx = len * (0.18 + s * 0.16);
      ell(ctx, sx, -len * (0.05 + (s % 2) * 0.05), len * 0.17, len * 0.035, 'rgba(240,247,255,.92)', -0.15);
    }
    ctx.restore();
  }

  function backdrop(ctx, env, t) {
    var W = env.W, H = env.H;
    var px = env.panX || 0;
    var bs = env.baseScale;

    // Ciel nocturne
    var skyBottom = H * 0.69;
    var sky = ctx.createLinearGradient(0, 0, 0, skyBottom);
    sky.addColorStop(0, '#07122e');
    sky.addColorStop(0.45, '#16264d');
    sky.addColorStop(0.80, '#3a3c6d');
    sky.addColorStop(1, '#715b82');
    ctx.fillStyle = sky;
    ctx.fillRect(-20, 0, W + 40, skyBottom);

    // Etoiles
    for (var si = 0; si < stars.length; si++) {
      var st = stars[si];
      var tw = 0.35 + 0.55 * Math.sin(t * st.v + st.p);
      var stx = ((st.x * W - px * W * 0.002) % W + W) % W;
      ell(ctx, stx, st.y * H, st.s, st.s, 'rgba(238,244,255,' + Math.max(0.1, tw).toFixed(2) + ')');
      if (si % 13 === 0) {
        ell(ctx, stx, st.y * H, st.s * 2.4, st.s * 0.5, 'rgba(238,244,255,' + (tw * 0.4).toFixed(2) + ')');
        ell(ctx, stx, st.y * H, st.s * 0.5, st.s * 2.4, 'rgba(238,244,255,' + (tw * 0.4).toFixed(2) + ')');
      }
    }

    // Lune
    var mx = W * 0.56 - px * W * 0.002, my = H * 0.15, mr = Math.min(W, H) * 0.065;
    var mg = ctx.createRadialGradient(mx, my, mr * 0.3, mx, my, mr * 4);
    mg.addColorStop(0, 'rgba(210,224,255,.3)');
    mg.addColorStop(1, 'rgba(210,224,255,0)');
    ctx.fillStyle = mg;
    ctx.fillRect(mx - mr * 4, my - mr * 4, mr * 8, mr * 8);
    ell(ctx, mx, my, mr, mr, '#f3edcf');
    ell(ctx, mx - mr * 0.28, my - mr * 0.16, mr * 0.22, mr * 0.18, 'rgba(196,190,166,.45)');
    ell(ctx, mx + mr * 0.25, my + mr * 0.22, mr * 0.17, mr * 0.14, 'rgba(196,190,166,.4)');
    ell(ctx, mx + mr * 0.05, my - mr * 0.42, mr * 0.1, mr * 0.08, 'rgba(196,190,166,.32)');

    // Collines enneigees lointaines
    ctx.save();
    ctx.translate(-px * W * 0.004, 0);
    hillLayer(ctx, W + 80, H, H * 0.67, H * 0.085, '#2b3d63', 0.7, -40);
    hillLayer(ctx, W + 80, H, H * 0.675, H * 0.055, '#3f547e', 2.1, -40);
    // Sapins lointains sur les cretes
    for (var fp = 0; fp < farPines.length; fp++) {
      var pine = farPines[fp];
      var ppx = pine.x * W * 1.04 - W * 0.02;
      var pph = pine.h * H * pine.s;
      var ppy = H * 0.665;
      ctx.fillStyle = '#24375c';
      ctx.beginPath();
      ctx.moveTo(ppx, ppy - pph);
      ctx.lineTo(ppx + pph * 0.34, ppy);
      ctx.lineTo(ppx - pph * 0.34, ppy);
      ctx.closePath();
      ctx.fill();
      ell(ctx, ppx, ppy - pph * 0.22, pph * 0.22, pph * 0.08, 'rgba(215,228,248,.45)');
    }
    ctx.restore();

    // Sol enneige
    var gn = ctx.createLinearGradient(0, H * 0.665, 0, H);
    gn.addColorStop(0, '#a7b9d8');
    gn.addColorStop(0.35, '#8ea3c7');
    gn.addColorStop(1, '#6f84ae');
    ctx.fillStyle = gn;
    ctx.fillRect(-20, H * 0.665, W + 40, H * 0.335 + 4);
    // Petites bosses de neige
    ell(ctx, W * 0.3 - px * W * 0.01, H * 0.70, W * 0.15, H * 0.02, 'rgba(225,236,250,.45)');
    ell(ctx, W * 0.5 - px * W * 0.01, H * 0.72, W * 0.2, H * 0.018, 'rgba(215,228,246,.35)');
    ell(ctx, W * 0.68 - px * W * 0.01, H * 0.70, W * 0.16, H * 0.018, 'rgba(225,236,250,.4)');

    // Village lointain (maisons)
    ctx.save();
    ctx.translate(-px * W * 0.008, 0);
    drawHouse(ctx, W * 0.34, H * 0.69, W * 0.045, '#5a4a5f', '#3f3550', true);
    drawHouse(ctx, W * 0.44, H * 0.685, W * 0.05, '#5a4a52', '#3f3348', true);
    drawHouse(ctx, W * 0.56, H * 0.69, W * 0.04, '#4f4f6a', '#343a58', true);
    drawHouse(ctx, W * 0.635, H * 0.688, W * 0.045, '#5f4a5a', '#3c3048', true);
    // Petites lumieres de village
    SC.draw.glow(ctx, W * 0.34, H * 0.675, W * 0.04, '#ffd27a', 0.28);
    SC.draw.glow(ctx, W * 0.44, H * 0.672, W * 0.045, '#ffd27a', 0.3);
    SC.draw.glow(ctx, W * 0.635, H * 0.673, W * 0.04, '#ffd27a', 0.26);
    ctx.restore();

    // Sapin, maison en pain d'epices, bonhomme de neige et village principal
    ctx.save();
    ctx.translate(-px * W * 0.015, 0);
    // Bonhomme de neige decoratif du village
    drawBackdropSnowman(ctx, W * 0.345, H * 0.712, H * 0.115, t);
    // Maisons plus proches
    drawHouse(ctx, W * 0.485, H * 0.70, W * 0.052, '#6f4f4f', '#4a3648', true);
    drawHouse(ctx, W * 0.60, H * 0.70, W * 0.05, '#574f6a', '#39405c', true);
    // Grande maison en pain d'epices
    drawGingerbreadHouse(ctx, W * 0.91, H * 0.705, W * 0.10, t);
    // Grand sapin decore
    drawBigTree(ctx, W, H, t);
    // Lumiere chaude sur la neige devant la maison en pain d'epices
    var pool2 = ctx.createRadialGradient(W * 0.90, H * 0.72, 2, W * 0.90, H * 0.72, W * 0.12);
    pool2.addColorStop(0, 'rgba(255,210,130,.22)');
    pool2.addColorStop(1, 'rgba(255,210,130,0)');
    ctx.fillStyle = pool2;
    ctx.fillRect(W * 0.76, H * 0.66, W * 0.26, H * 0.14);
    ctx.restore();

    // Scintillements de neige
    for (var sp = 0; sp < sparkles.length; sp++) {
      var sk = sparkles[sp];
      var sa = 0.25 + 0.55 * Math.max(0, Math.sin(t * sk.v + sk.p));
      var sx = ((sk.x * W - px * W * 0.02) % W + W) % W;
      ell(ctx, sx, sk.y * H, 1.6 * sk.s, 1.6 * sk.s, 'rgba(235,245,255,' + sa.toFixed(2) + ')');
    }
  }

  function foreground(ctx, env, t) {
    var W = env.W, H = env.H;
    var px = env.panX || 0;
    var shift = -px * W * 0.045;

    // Branches de sapin givrees dans les coins
    ctx.save();
    ctx.translate(shift, 0);
    drawForegroundBranch(ctx, W * 0.0, H * 0.78, H * 0.22, 0.34, t, 1.2);
    drawForegroundBranch(ctx, W * 0.02, H * 0.93, H * 0.18, -0.22, t, 2.4);
    drawForegroundBranch(ctx, W, H * 0.80, H * 0.22, Math.PI - 0.3, t, 3.6);
    drawForegroundBranch(ctx, W * 0.98, H * 0.94, H * 0.18, Math.PI + 0.2, t, 4.8);

    // Congere au premier plan
    var fg = ctx.createLinearGradient(0, H * 0.965, 0, H);
    fg.addColorStop(0, 'rgba(225,236,250,.88)');
    fg.addColorStop(1, 'rgba(160,180,214,.92)');
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.moveTo(-20, H * 0.985);
    ctx.quadraticCurveTo(W * 0.22, H * 0.958, W * 0.45, H * 0.975);
    ctx.quadraticCurveTo(W * 0.72, H * 0.99, W + 20, H * 0.968);
    ctx.lineTo(W + 20, H + 4);
    ctx.lineTo(-20, H + 4);
    ctx.closePath();
    ctx.fill();

    // Lanterne chaude au premier plan a droite
    var lx = W * 0.88, ly = H * 0.955;
    var lp = 0.85 + 0.15 * Math.sin(t * 2.2);
    ctx.strokeStyle = '#3f4658';
    ctx.lineWidth = Math.max(3, W * 0.003);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(lx, ly);
    ctx.lineTo(lx, ly - H * 0.085);
    ctx.stroke();
    rr(ctx, lx - W * 0.016, ly - H * 0.105, W * 0.032, H * 0.04, 4, '#3f4658');
    rr(ctx, lx - W * 0.011, ly - H * 0.101, W * 0.022, H * 0.032, 3, '#ffe08a');
    ell(ctx, lx, ly - H * 0.112, W * 0.02, H * 0.012, '#3f4658');
    ell(ctx, lx, ly - H * 0.112, W * 0.014, H * 0.006, '#eef4fc');
    SC.draw.glow(ctx, lx, ly - H * 0.085, W * 0.075 * lp, '#ffd27a', 0.55);
    ctx.restore();

    // Vignette nocturne douce
    var g = ctx.createLinearGradient(0, H * 0.1, 0, H);
    g.addColorStop(0, 'rgba(4,10,30,0)');
    g.addColorStop(0.55, 'rgba(4,10,30,.16)');
    g.addColorStop(1, 'rgba(4,10,30,.34)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }

  function drawFinale(ctx, env, p) {
    var W = env.W, H = env.H, t = env.t;
    var alpha = Math.min(1, p * 8, (1 - p) * 8);
    if (alpha <= 0) return;
    var x = -W * 0.14 + p * W * 1.28;
    var y = H * (0.19 + 0.04 * p) + Math.sin(p * Math.PI * 2) * H * 0.018;
    var w = Math.max(54, W * 0.052);
    ctx.save();
    ctx.globalAlpha = alpha;
    for (var i = 0; i < 16; i++) {
      var q = i / 16;
      var sx = x - w * (1.1 + q * 5.2);
      var sy = y + w * 0.1 - q * w * 0.45 + Math.sin(q * 9 + t * 1.5) * 5;
      SC.draw.glow(ctx, sx, sy, w * (0.3 - q * 0.12), '#ffe08a', (1 - q) * 0.55);
      ell(ctx, sx, sy, Math.max(1.2, w * 0.035 * (1 - q)), Math.max(1.2, w * 0.035 * (1 - q)), '#fff3c4');
    }
    for (var r = 0; r < 3; r++) {
      var rx = x + w * (0.6 + r * 0.62);
      var ry = y - w * 0.02 + Math.sin(t * 4 + r) * w * 0.05 - r * w * 0.05;
      ctx.save();
      ctx.translate(rx, ry);
      var bodyColor = r === 1 ? '#8f5a3a' : '#7a4b33';
      ell(ctx, 0, -w * 0.05, w * 0.22, w * 0.08, bodyColor);
      ell(ctx, w * 0.22, -w * 0.16, w * 0.09, w * 0.07, bodyColor);
      ctx.strokeStyle = '#5a3a28';
      ctx.lineWidth = Math.max(1.5, w * 0.02);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(w * 0.22, -w * 0.21);
      ctx.lineTo(w * 0.15, -w * 0.34);
      ctx.moveTo(w * 0.18, -w * 0.28);
      ctx.lineTo(w * 0.26, -w * 0.34);
      ctx.moveTo(w * 0.25, -w * 0.21);
      ctx.lineTo(w * 0.32, -w * 0.33);
      for (var k = 0; k < 4; k++) {
        var lx = -w * 0.15 + (k % 2) * w * 0.26 + (k > 1 ? w * 0.18 : 0);
        var swing = Math.sin(t * 7 + k + r) * w * 0.08;
        ctx.moveTo(lx, -w * 0.02);
        ctx.quadraticCurveTo(lx + swing * 0.5, w * 0.13, lx + swing, w * 0.28);
      }
      ctx.stroke();
      ctx.restore();
    }
    ctx.save();
    ctx.translate(x - w * 0.12, y - w * 0.1);
    ell(ctx, 0, -w * 0.18, w * 0.14, w * 0.14, '#f4c9a8');
    ell(ctx, 0, -w * 0.02, w * 0.18, w * 0.16, '#c9483a');
    ell(ctx, 0, -w * 0.31, w * 0.15, w * 0.07, '#f4f4f4');
    ell(ctx, 0, -w * 0.37, w * 0.18, w * 0.05, '#c9483a');
    ell(ctx, w * 0.07, -w * 0.35, w * 0.04, w * 0.04, '#fff8ea');
    ell(ctx, 0, -w * 0.14, w * 0.11, w * 0.05, '#f4f4f4');
    ctx.restore();
    ctx.save();
    ctx.translate(x - w * 0.12, y + w * 0.02);
    drawSleigh(ctx, 0, 0, w, t);
    ctx.restore();
    ctx.restore();
  }

  SC.registerScene({
    id: 'noel',
    look: 'night',
    name: 'Noël',
    tagline: "Village sous la neige, grand sapin décoré, maison en pain d'épices et traîneau : les visiteurs de Noël sortent quand le calme s'installe.",
    night: true,
    rows: [
      { y: 0.70, scale: 0.50, panK: 0.009 },
      { y: 0.765, scale: 0.66, panK: 0.015 },
      { y: 0.855, scale: 0.93, panK: 0.024 },
      { y: 0.95, scale: 1.18, panK: 0.035 }
    ],
    shadows: true,
    backdrop: backdrop,
    foreground: foreground,
    rowCover: rowCover,
    perchSpots: [
      { x: 0.675, y: 0.60 },
      { x: 0.855, y: 0.60 },
      { x: 0.705, y: 0.50 }
    ],
    particles: [
      { type: 'snow', count: 78, seed: 601, color: '#ffffff', size: 2.4, opacity: 0.85, speed: 0.9 },
      { type: 'motes', count: 18, seed: 602, color: '#ffe6a8', size: 2.2, opacity: 0.55, speed: 0.7 },
      { type: 'fireflies', count: 10, seed: 603, color: '#ffd36a', size: 2.2, opacity: 0.65, speed: 0.6 }
    ],
    finale: {
      at: 0.8,
      duration: 7,
      toast: "Le Père Noël traverse le ciel avec son traîneau !",
      draw: drawFinale
    },
    animals: SC.noelAnimals || []
  });
})(window.SC);
