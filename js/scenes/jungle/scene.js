(function (SC) {
  'use strict';
  var ell = SC.ell, rr = SC.rr, line = SC.line;

  var farBirds = (function () {
    var r = SC.rng(911);
    return Array.from({ length: 5 }, function () {
      return { x: r(), y: 0.08 + r() * 0.16, s: 0.6 + r() * 0.7, p: r() * 6.28, v: 0.005 + r() * 0.005 };
    });
  })();

  var leafLitter = (function () {
    var r = SC.rng(913);
    var cols = ['#6f8a3a', '#8a7a3a', '#4f7a3a', '#a88a4a', '#5f8a4a'];
    return Array.from({ length: 40 }, function () {
      return { x: r(), y: 0.72 + r() * 0.25, s: 0.6 + r() * 0.7, c: cols[Math.floor(r() * cols.length)], a: r() * 6.28 };
    });
  })();

  var riverRipples = (function () {
    var r = SC.rng(917);
    return Array.from({ length: 20 }, function () {
      return { x: 0.60 + r() * 0.36, y: 0.72 + r() * 0.15, w: 0.015 + r() * 0.035, p: r() * 6.28, v: 0.3 + r() * 0.5 };
    });
  })();

  var canopyClusters = (function () {
    var r = SC.rng(919);
    return Array.from({ length: 16 }, function () {
      return { x: r(), y: r() * 0.07, w: 0.08 + r() * 0.07, h: 0.05 + r() * 0.04, c: r() };
    });
  })();

  var topVines = (function () {
    var r = SC.rng(923);
    return Array.from({ length: 11 }, function () {
      return { x: r(), len: 0.10 + r() * 0.16, s: 0.7 + r() * 0.6, p: r() * 6.28 };
    });
  })();

  var rowDecor = [
    [
      { kind: 'bamboo', x: 0.06, s: 0.85 },
      { kind: 'bush', x: 0.16, s: 0.8, flower: true },
      { kind: 'trunk', x: 0.26, s: 0.8 },
      { kind: 'fern', x: 0.34, s: 0.8 },
      { kind: 'leaf', x: 0.44, s: 0.85 },
      { kind: 'rock', x: 0.52, s: 0.7 },
      { kind: 'leaf', x: 0.6556, s: 1.0 },
      { kind: 'bamboo', x: 0.82, s: 0.85 },
      { kind: 'fern', x: 0.92, s: 0.85 }
    ],
    [
      { kind: 'bush', x: 0.04, s: 0.8 },
      { kind: 'fern', x: 0.10, s: 0.85 },
      { kind: 'bamboo', x: 0.255, s: 0.8 },
      { kind: 'trunk', x: 0.5444, s: 0.9 },
      { kind: 'leaf', x: 0.6333, s: 1.0 },
      { kind: 'fern', x: 0.80, s: 0.85 },
      { kind: 'bush', x: 0.90, s: 0.8, flower: true },
      { kind: 'leaf', x: 0.98, s: 0.85 }
    ],
    [
      { kind: 'bamboo', x: 0.04, s: 0.85 },
      { kind: 'bush', x: 0.12, s: 0.8 },
      { kind: 'fern', x: 0.20, s: 0.85 },
      { kind: 'rock', x: 0.28, s: 0.75 },
      { kind: 'leaf', x: 0.36, s: 0.85 },
      { kind: 'trunk', x: 0.44, s: 0.9 },
      { kind: 'bamboo', x: 0.52, s: 0.85 },
      { kind: 'bush', x: 0.60, s: 0.8, flower: true },
      { kind: 'root', x: 0.665, s: 0.85 },
      { kind: 'trunk', x: 0.8333, s: 1.0 },
      { kind: 'bamboo', x: 1.0333, s: 1.0 }
    ],
    [
      { kind: 'trunk', x: 0.0, s: 1.0 },
      { kind: 'root', x: 0.1889, s: 1.0 },
      { kind: 'leaf', x: 0.3722, s: 1.0 },
      { kind: 'rock', x: 0.5444, s: 1.0 },
      { kind: 'leaf', x: 0.70, s: 1.0 },
      { kind: 'burrow', x: 0.8722, s: 1.0 },
      { kind: 'leaf', x: 1.0167, s: 0.9 }
    ]
  ];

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

  function drawClumpLeaf(ctx, x, y, w, h, col, colD, ang) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ang || 0);
    ell(ctx, 0, 0, w, h, col);
    ell(ctx, -w * 0.15, -h * 0.15, w * 0.55, h * 0.5, colD || col, -0.2);
    ctx.strokeStyle = 'rgba(20,50,28,.35)';
    ctx.lineWidth = Math.max(1.2, w * 0.06);
    ctx.beginPath();
    ctx.moveTo(-w * 0.85, 0);
    ctx.quadraticCurveTo(0, -h * 0.18, w * 0.85, 0);
    ctx.stroke();
    ctx.restore();
  }

  function drawMainTree(ctx, x, baseY, topY, w, t, night, branches) {
    var bark = night ? '#1e2a2c' : '#5f4832';
    var barkD = night ? '#162022' : '#4a3626';
    var barkL = night ? '#2b3b3a' : '#7a6044';
    var moss = night ? '#284842' : '#5f8a48';
    var h = baseY - topY;
    ctx.save();
    ctx.translate(x, baseY);
    // Racines contreforts
    ctx.fillStyle = barkD;
    ctx.beginPath();
    ctx.moveTo(-w * 1.1, 0);
    ctx.quadraticCurveTo(-w * 0.75, -h * 0.12, -w * 0.52, -h * 0.3);
    ctx.lineTo(-w * 0.44, -h);
    ctx.lineTo(w * 0.44, -h);
    ctx.lineTo(w * 0.52, -h * 0.3);
    ctx.quadraticCurveTo(w * 0.75, -h * 0.12, w * 1.1, 0);
    ctx.quadraticCurveTo(w * 0.55, -h * 0.04, 0, -h * 0.005);
    ctx.quadraticCurveTo(-w * 0.55, -h * 0.04, -w * 1.1, 0);
    ctx.closePath();
    ctx.fill();
    // Tronc
    ctx.fillStyle = bark;
    ctx.beginPath();
    ctx.moveTo(-w * 0.58, 0);
    ctx.quadraticCurveTo(-w * 0.44, -h * 0.35, -w * 0.4, -h * 0.7);
    ctx.lineTo(-w * 0.34, -h);
    ctx.lineTo(w * 0.34, -h);
    ctx.lineTo(w * 0.4, -h * 0.7);
    ctx.quadraticCurveTo(w * 0.44, -h * 0.35, w * 0.58, 0);
    ctx.closePath();
    ctx.fill();
    // Face ombree
    ctx.fillStyle = barkD;
    ctx.beginPath();
    ctx.moveTo(w * 0.06, 0);
    ctx.lineTo(w * 0.05, -h);
    ctx.lineTo(w * 0.34, -h);
    ctx.lineTo(w * 0.4, -h * 0.7);
    ctx.quadraticCurveTo(w * 0.44, -h * 0.35, w * 0.58, 0);
    ctx.closePath();
    ctx.fill();
    // Ecorce et lianes
    ctx.strokeStyle = 'rgba(30,22,14,.35)';
    ctx.lineWidth = Math.max(1.4, w * 0.06);
    ctx.lineCap = 'round';
    for (var i = 0; i < 4; i++) {
      var lx = (-0.22 + i * 0.14) * w;
      ctx.beginPath();
      ctx.moveTo(lx, -h * 0.92);
      ctx.quadraticCurveTo(lx + w * 0.08, -h * 0.55, lx - w * 0.04, -h * 0.18);
      ctx.stroke();
    }
    ctx.strokeStyle = night ? '#254038' : '#4f7a42';
    ctx.lineWidth = Math.max(2, w * 0.09);
    ctx.beginPath();
    ctx.moveTo(-w * 0.36, -h * 0.92);
    ctx.bezierCurveTo(w * 0.2, -h * 0.75, -w * 0.3, -h * 0.55, w * 0.12, -h * 0.38);
    ctx.bezierCurveTo(w * 0.34, -h * 0.28, -w * 0.2, -h * 0.18, w * 0.1, -h * 0.05);
    ctx.stroke();
    // Mousse et petits champignons
    ell(ctx, -w * 0.14, -w * 0.1, w * 0.42, w * 0.16, moss);
    ell(ctx, w * 0.2, -w * 0.07, w * 0.3, w * 0.12, moss);
    ell(ctx, -w * 0.3, -h * 0.42, w * 0.14, h * 0.11, moss, -0.15);
    ell(ctx, -w * 0.5, -w * 0.16, w * 0.09, w * 0.06, night ? '#7a4a5a' : '#c94b3a');
    ell(ctx, -w * 0.5, -w * 0.12, w * 0.04, w * 0.06, '#f2e6d8');
    ctx.restore();

    // Branches et feuillage
    if (branches) {
      for (var b = 0; b < branches.length; b++) {
        var br = branches[b];
        ctx.strokeStyle = bark;
        ctx.lineWidth = br.w || 10;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(br.x1, br.y1);
        ctx.lineTo(br.x2, br.y2);
        ctx.stroke();
        ctx.strokeStyle = barkD;
        ctx.lineWidth = Math.max(2, (br.w || 10) * 0.32);
        ctx.beginPath();
        ctx.moveTo(br.x1, br.y1 + 3);
        ctx.lineTo(br.x2, br.y2 + 3);
        ctx.stroke();
        // Feuillage autour de la branche (surtout vers le bout)
        var dx = br.x2 - br.x1, dy = br.y2 - br.y1;
        var len = Math.sqrt(dx * dx + dy * dy) || 1;
        var ux = dx / len, uy = dy / len;
        var cols = night ? ['#1c3a32', '#24473c', '#2f5446'] : ['#3f7a3c', '#4f8f46', '#67a653', '#7fb85f'];
        for (var l = 0; l < 5; l++) {
          var k = 0.35 + l * 0.15;
          var lx = br.x1 + dx * k + (l % 2 ? 18 : -14);
          var ly = br.y1 + dy * k - 16 - (l % 2) * 10;
          drawClumpLeaf(ctx, lx, ly, 22 + (l % 3) * 5, 10 + (l % 2) * 3, cols[l % cols.length], cols[(l + 1) % cols.length], (l % 2 ? -0.5 : 0.4) + Math.sin(t * 0.8 + l) * 0.03);
        }
        // Petite liane qui pend de la branche
        ctx.strokeStyle = night ? '#254038' : '#4f7a42';
        ctx.lineWidth = 3;
        for (var v = 0; v < 2; v++) {
          var vx = br.x1 + dx * (0.45 + v * 0.22);
          var vy = br.y1 + dy * (0.45 + v * 0.22);
          var vl = 36 + v * 18;
          var sw = Math.sin(t * 0.9 + b + v) * 5;
          ctx.beginPath();
          ctx.moveTo(vx, vy);
          ctx.quadraticCurveTo(vx + sw * 0.4, vy + vl * 0.5, vx + sw, vy + vl);
          ctx.stroke();
          ell(ctx, vx + sw, vy + vl + 3, 4.6, 7.4, cols[0], sw * 0.03);
        }
      }
    }
  }

  function drawSmallTree(ctx, x, baseY, h, w, night) {
    var bark = night ? '#1a2a2c' : '#4a5f44';
    var leaf = night ? '#18342e' : '#3f6f44';
    var leafL = night ? '#21443a' : '#558a52';
    ctx.save();
    ctx.translate(x, baseY);
    rr(ctx, -w * 0.4, -h * 0.72, w * 0.8, h * 0.72, w * 0.2, bark);
    ell(ctx, 0, -h * 0.74, w * 3.2, h * 0.32, leaf);
    ell(ctx, -w * 1.6, -h * 0.64, w * 1.8, h * 0.24, leaf);
    ell(ctx, w * 1.7, -h * 0.66, w * 1.8, h * 0.24, leafL);
    ell(ctx, w * 0.2, -h * 0.84, w * 2.2, h * 0.2, leafL);
    ctx.restore();
  }

  function drawBamboo(ctx, x, baseY, h, t, night, seed) {
    var col = night ? '#2f4f44' : '#6f9a4a';
    var colD = night ? '#223b34' : '#558038';
    var colL = night ? '#3f6455' : '#9ac06a';
    var stalks = [
      { dx: -0.26, hh: 0.82, w: 0.075 },
      { dx: -0.02, hh: 1.0, w: 0.09 },
      { dx: 0.22, hh: 0.88, w: 0.08 },
      { dx: 0.4, hh: 0.68, w: 0.06 }
    ];
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 2, h * 0.34, h * 0.05, 'rgba(20,40,20,.2)');
    for (var i = 0; i < stalks.length; i++) {
      var s = stalks[i];
      var sw = Math.sin(t * 1.0 + seed + i) * h * 0.018;
      var sh = h * s.hh;
      var sw2 = h * s.w;
      var topX = h * s.dx + sw;
      ctx.fillStyle = i % 2 ? col : colD;
      rr(ctx, topX - sw2 / 2, -sh, sw2, sh, sw2 * 0.45, i % 2 ? col : colD);
      ctx.fillStyle = colL;
      rr(ctx, topX - sw2 * 0.22, -sh, sw2 * 0.22, sh, sw2 * 0.12, colL);
      // Noeuds du bambou
      ctx.strokeStyle = night ? 'rgba(160,200,180,.25)' : 'rgba(210,235,160,.55)';
      ctx.lineWidth = Math.max(1.2, h * 0.014);
      for (var n = 1; n < 5; n++) {
        var ny = -sh * (n / 5);
        ctx.beginPath();
        ctx.moveTo(topX - sw2 * 0.5, ny);
        ctx.lineTo(topX + sw2 * 0.5, ny);
        ctx.stroke();
      }
      // Feuilles fines
      var leafCol = night ? '#2f5648' : '#7fae5a';
      for (var l = 0; l < 3; l++) {
        var ly = -sh * (0.72 + l * 0.09);
        var side = (l + i) % 2 ? 1 : -1;
        ell(ctx, topX + side * sh * 0.1, ly + Math.sin(t * 1.4 + l + i) * 2, sh * 0.11, sh * 0.024, leafCol, side * 0.5);
      }
    }
    ctx.restore();
  }

  function drawBigLeaves(ctx, x, baseY, w, t, night, seed) {
    var greens = night ? ['#1c3a30', '#254a3c', '#2f5a48'] : ['#4f8a44', '#67a653', '#3f7a3c', '#7fb85f'];
    var stems = [
      { dx: -0.34, h: 0.86, ang: -0.55, w: 0.42 },
      { dx: 0.05, h: 1.05, ang: 0.05, w: 0.48 },
      { dx: 0.38, h: 0.88, ang: 0.55, w: 0.42 },
      { dx: -0.12, h: 0.68, ang: -0.25, w: 0.34 }
    ];
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 2, w * 0.5, w * 0.06, 'rgba(18,38,18,.22)');
    var sway = Math.sin(t * 1.0 + seed) * 0.025;
    for (var i = 0; i < stems.length; i++) {
      var s = stems[i];
      var hh = w * s.h;
      var tx = w * s.dx + hh * Math.sin(s.ang + sway) * 0.55;
      var ty = -hh;
      // Tige
      ctx.strokeStyle = night ? '#2c4a38' : '#5f8a45';
      ctx.lineWidth = Math.max(2.4, w * 0.045);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(w * s.dx * 0.4, 0);
      ctx.quadraticCurveTo(w * s.dx * 0.8, -hh * 0.55, tx, ty);
      ctx.stroke();
      // Grand limbe
      var ang = s.ang + sway + (i % 2 ? 0.06 : -0.05);
      ctx.save();
      ctx.translate(tx, ty);
      ctx.rotate(ang);
      ctx.fillStyle = greens[i % greens.length];
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(w * 0.22, -w * s.w * 0.55, w * s.w, -w * s.w * 0.15);
      ctx.quadraticCurveTo(w * 0.24, w * s.w * 0.42, 0, 0);
      ctx.closePath();
      ctx.fill();
      // Nervure centrale
      ctx.strokeStyle = night ? 'rgba(150,200,170,.25)' : 'rgba(210,240,170,.5)';
      ctx.lineWidth = Math.max(1.4, w * 0.022);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(w * s.w * 0.92, -w * s.w * 0.13);
      ctx.stroke();
      // Nervures laterales
      ctx.lineWidth = 1.2;
      for (var v = 1; v <= 3; v++) {
        var k = v / 4;
        ctx.beginPath();
        ctx.moveTo(w * s.w * 0.92 * k, -w * s.w * 0.13 * k);
        ctx.lineTo(w * s.w * 0.92 * k + w * 0.08, -w * s.w * 0.34 * (1 - k * 0.4));
        ctx.moveTo(w * s.w * 0.92 * k, -w * s.w * 0.13 * k);
        ctx.lineTo(w * s.w * 0.92 * k + w * 0.08, w * s.w * 0.2 * (1 - k * 0.4));
        ctx.stroke();
      }
      ctx.restore();
    }
    ctx.restore();
  }

  function drawTreeFern(ctx, x, baseY, w, h, t, night, seed) {
    var trunk = night ? '#23332f' : '#5a4a34';
    var greens = night ? ['#1c3a32', '#254a3c', '#2f5a48'] : ['#3f7a3c', '#4f8f46', '#67a653'];
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 2, w * 0.26, w * 0.05, 'rgba(18,38,18,.22)');
    ctx.fillStyle = trunk;
    rr(ctx, -w * 0.07, -h * 0.62, w * 0.14, h * 0.62, w * 0.06, trunk);
    ctx.strokeStyle = 'rgba(30,24,16,.35)';
    ctx.lineWidth = 1.4;
    for (var r = 1; r < 5; r++) {
      var ry = -h * 0.62 * (r / 5);
      ctx.beginPath();
      ctx.moveTo(-w * 0.07, ry);
      ctx.lineTo(w * 0.07, ry);
      ctx.stroke();
    }
    var topY = -h * 0.64;
    for (var i = 0; i < 7; i++) {
      var f = (i - 3) / 3;
      var sway = Math.sin(t * 1.05 + seed + i * 0.5) * h * 0.03;
      var ang = f * 0.95 + (f > 0 ? -0.1 : 0.1);
      var len = h * (0.5 - Math.abs(f) * 0.13);
      ctx.save();
      ctx.translate(0, topY);
      ctx.rotate(ang);
      ctx.strokeStyle = greens[i % greens.length];
      ctx.lineWidth = Math.max(1.6, w * 0.035);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(len * 0.5, -h * 0.12, len + sway, h * 0.06);
      ctx.stroke();
      // Folioles
      for (var k = 1; k <= 5; k++) {
        var p = k / 6;
        var px = len * p * 0.9 + sway * p;
        var py = -h * 0.1 * Math.sin(p * Math.PI) + h * 0.04 * p;
        ell(ctx, px, py - h * 0.025, w * 0.07, h * 0.016, greens[(i + k) % greens.length], -0.5);
        ell(ctx, px, py + h * 0.025, w * 0.07, h * 0.016, greens[(i + k + 1) % greens.length], 0.5);
      }
      ctx.restore();
    }
    // Cœur de fougere
    ell(ctx, 0, topY - h * 0.02, w * 0.18, h * 0.045, night ? '#3a5f4a' : '#7fae5a');
    ctx.restore();
  }

  function drawMossRock(ctx, x, baseY, w, night) {
    var c1 = night ? '#2f4648' : '#7f8a7a';
    var c2 = night ? '#243a3c' : '#657062';
    var c3 = night ? '#3f5f58' : '#9fa892';
    var moss = night ? '#285248' : '#5f9a4a';
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 2, w * 0.5, w * 0.06, 'rgba(18,38,18,.25)');
    ell(ctx, -w * 0.2, -w * 0.16, w * 0.24, w * 0.2, c2);
    ell(ctx, w * 0.2, -w * 0.2, w * 0.28, w * 0.24, c1);
    ell(ctx, 0, -w * 0.26, w * 0.3, w * 0.24, c1);
    ell(ctx, w * 0.05, -w * 0.34, w * 0.16, w * 0.08, c3, -0.2);
    ell(ctx, -w * 0.16, -w * 0.36, w * 0.22, w * 0.09, moss, -0.15);
    ell(ctx, w * 0.14, -w * 0.26, w * 0.14, w * 0.07, moss, 0.2);
    ctx.restore();
  }

  function drawRoots(ctx, x, baseY, w, night) {
    var bark = night ? '#1e2a2c' : '#5a4630';
    var barkD = night ? '#162022' : '#423224';
    var moss = night ? '#284842' : '#5f8a48';
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 2, w * 0.52, w * 0.07, 'rgba(18,38,18,.25)');
    // Racines en eventail
    ctx.strokeStyle = bark;
    ctx.lineCap = 'round';
    var roots = [
      { x: -w * 0.5, y: 0, w: w * 0.15, h: w * 0.42 },
      { x: -w * 0.22, y: 0, w: w * 0.17, h: w * 0.62 },
      { x: w * 0.1, y: 0, w: w * 0.16, h: w * 0.56 },
      { x: w * 0.42, y: 0, w: w * 0.14, h: w * 0.36 }
    ];
    for (var i = 0; i < roots.length; i++) {
      var r = roots[i];
      ctx.strokeStyle = i % 2 ? bark : barkD;
      ctx.lineWidth = w * 0.13;
      ctx.beginPath();
      ctx.moveTo(r.x * 0.25, -r.h);
      ctx.quadraticCurveTo(r.x * 0.8, -r.h * 0.3, r.x, r.y);
      ctx.stroke();
    }
    // Souche centrale
    rr(ctx, -w * 0.22, -w * 0.38, w * 0.44, w * 0.38, w * 0.1, bark);
    ell(ctx, 0, -w * 0.38, w * 0.22, w * 0.07, night ? '#33403e' : '#b08a5a');
    ell(ctx, 0, -w * 0.38, w * 0.13, w * 0.045, night ? '#283432' : '#96744a');
    ell(ctx, -w * 0.16, -w * 0.08, w * 0.22, w * 0.08, moss);
    ctx.restore();
  }

  function drawBushFlower(ctx, x, baseY, w, t, night, seed) {
    var sway = Math.sin(t * 1.1 + seed) * w * 0.01;
    var greens = night ? ['#1c3a30', '#254a3c', '#2f5a48'] : ['#3f7a3c', '#4f8f46', '#67a653'];
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 2, w * 0.5, w * 0.06, 'rgba(18,38,18,.22)');
    ell(ctx, -w * 0.22 + sway, -w * 0.2, w * 0.28, w * 0.22, greens[0]);
    ell(ctx, w * 0.22 + sway, -w * 0.22, w * 0.3, w * 0.24, greens[1]);
    ell(ctx, sway, -w * 0.34, w * 0.34, w * 0.26, greens[2]);
    ell(ctx, -w * 0.1 + sway, -w * 0.44, w * 0.2, w * 0.15, greens[1]);
    // Fleurs tropicales
    var flowers = [[-0.24, -0.3, '#f29ab8'], [0.2, -0.4, '#f2a03a'], [0.02, -0.52, '#e86a8a'], [0.32, -0.24, '#c98ae0']];
    for (var i = 0; i < flowers.length; i++) {
      var fl = flowers[i];
      var fx = fl[0] * w + sway;
      var fy = fl[1] * w;
      for (var p = 0; p < 5; p++) {
        var a = p * Math.PI * 2 / 5 + i;
        ell(ctx, fx + Math.cos(a) * w * 0.045, fy + Math.sin(a) * w * 0.045, w * 0.042, w * 0.03, fl[2], a);
      }
      ell(ctx, fx, fy, w * 0.022, w * 0.022, '#f2d44a');
    }
    ctx.restore();
  }

  function drawBurrow(ctx, x, baseY, w, night) {
    var h = w * 0.46;
    ell(ctx, x, baseY, w * 0.5, w * 0.08, 'rgba(18,35,15,.28)');
    ctx.fillStyle = night ? '#263b34' : '#6f5a3e';
    ctx.beginPath();
    ctx.moveTo(x - w * 0.5, baseY + 1);
    ctx.quadraticCurveTo(x - w * 0.34, baseY - h * 0.9, x - w * 0.05, baseY - h * 0.85);
    ctx.quadraticCurveTo(x + w * 0.34, baseY - h * 0.9, x + w * 0.5, baseY + 1);
    ctx.closePath();
    ctx.fill();
    ell(ctx, x - w * 0.12, baseY - h * 0.62, w * 0.22, h * 0.16, night ? 'rgba(160,190,170,.2)' : 'rgba(200,180,130,.3)', -0.1);
    ell(ctx, x, baseY - h * 0.34, w * 0.2, h * 0.3, night ? '#101c1a' : '#2f2116');
    ell(ctx, x + w * 0.02, baseY - h * 0.3, w * 0.14, h * 0.22, night ? '#0a1211' : '#1f150d');
    // Feuilles et racines autour
    ell(ctx, x - w * 0.32, baseY - h * 0.2, w * 0.1, w * 0.05, night ? '#2f5a48' : '#5f9a4a', -0.4);
    ell(ctx, x + w * 0.34, baseY - h * 0.3, w * 0.09, w * 0.045, night ? '#3a6a54' : '#7fae5a', 0.4);
    ctx.strokeStyle = night ? '#22332e' : '#5a4630';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - w * 0.3, baseY - h * 0.5);
    ctx.quadraticCurveTo(x - w * 0.38, baseY - h * 0.3, x - w * 0.42, baseY - h * 0.12);
    ctx.stroke();
  }

  function rowCover(ctx, env, t, rowIndex, row) {
    var W = env.W, H = env.H, bs = env.baseScale;
    var px = env.panX || 0;
    var night = !!env.night;
    var panK = row.panK !== undefined ? row.panK : 0.012;
    var shift = -px * W * panK;
    var baseY = row.y * H + 2;
    var list = rowDecor[rowIndex] || [];
    var bambooH = [48, 64, 82, 102][rowIndex] || 64;
    var trunkW = [26, 36, 46, 58][rowIndex] || 36;
    var trunkH = [58, 76, 96, 118][rowIndex] || 76;
    var leafW = [38, 52, 68, 86][rowIndex] || 52;
    var fernW = [30, 42, 56, 72][rowIndex] || 42;
    var fernH = [46, 62, 80, 100][rowIndex] || 62;
    var rockW = [34, 46, 60, 76][rowIndex] || 46;
    var bushW = [40, 54, 68, 86][rowIndex] || 54;
    var rootW = [38, 52, 66, 84][rowIndex] || 52;
    var burrowW = [40, 54, 70, 88][rowIndex] || 54;

    for (var i = 0; i < list.length; i++) {
      var it = list[i];
      var x = W * (0.05 + 0.9 * it.x) + shift;
      if (it.kind === 'bamboo') {
        drawBamboo(ctx, x, baseY, bambooH * bs * it.s, t, night, i * 1.3 + rowIndex * 2.1);
      } else if (it.kind === 'trunk') {
        drawMainTree(ctx, x, baseY, baseY - trunkH * bs * it.s, trunkW * bs * it.s, t, night, null);
      } else if (it.kind === 'leaf') {
        drawBigLeaves(ctx, x, baseY, leafW * bs * it.s, t, night, i * 1.7 + rowIndex);
      } else if (it.kind === 'fern') {
        drawTreeFern(ctx, x, baseY, fernW * bs * it.s, fernH * bs * it.s, t, night, i * 1.9 + rowIndex);
      } else if (it.kind === 'rock') {
        drawMossRock(ctx, x, baseY, rockW * bs * it.s, night);
      } else if (it.kind === 'bush') {
        drawBushFlower(ctx, x, baseY, bushW * bs * it.s, t, night, i * 2.3);
      } else if (it.kind === 'root') {
        drawRoots(ctx, x, baseY, rootW * bs * it.s, night);
      } else if (it.kind === 'burrow') {
        drawBurrow(ctx, x, baseY, burrowW * bs * it.s, night);
      }
    }
  }

  function drawWater(ctx, W, H, t, night) {
    // Riviere sur la droite
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(W * 0.54, H * 0.688);
    ctx.bezierCurveTo(W * 0.68, H * 0.676, W * 0.86, H * 0.68, W * 1.02, H * 0.70);
    ctx.lineTo(W * 1.02, H * 0.90);
    ctx.bezierCurveTo(W * 0.88, H * 0.906, W * 0.74, H * 0.898, W * 0.60, H * 0.892);
    ctx.bezierCurveTo(W * 0.56, H * 0.84, W * 0.54, H * 0.76, W * 0.54, H * 0.688);
    ctx.closePath();
    var wg = ctx.createLinearGradient(0, H * 0.688, 0, H * 0.90);
    if (night) {
      wg.addColorStop(0, '#2f6a70');
      wg.addColorStop(0.45, '#1f4a58');
      wg.addColorStop(1, '#153646');
    } else {
      wg.addColorStop(0, '#a8d9c0');
      wg.addColorStop(0.35, '#6fb4a8');
      wg.addColorStop(1, '#3f8a92');
    }
    ctx.fillStyle = wg;
    ctx.fill();
    ctx.restore();
    // Reflets de la rive et des arbres
    ell(ctx, W * 0.72, H * 0.702, W * 0.12, H * 0.009, night ? 'rgba(20,50,50,.35)' : 'rgba(50,110,80,.28)');
    ell(ctx, W * 0.88, H * 0.704, W * 0.1, H * 0.008, night ? 'rgba(20,50,50,.3)' : 'rgba(50,110,80,.22)');
    // Rides
    for (var i = 0; i < riverRipples.length; i++) {
      var rp = riverRipples[i];
      var rx = ((rp.x + t * 0.002 * rp.v) % 1.02) * W;
      var rw = rp.w * W;
      ctx.strokeStyle = night ? 'rgba(170,220,220,.22)' : 'rgba(240,255,250,.42)';
      ctx.lineWidth = Math.max(1, 1.4);
      ctx.beginPath();
      ctx.moveTo(rx - rw, rp.y * H);
      ctx.quadraticCurveTo(rx, rp.y * H + Math.sin(t * 1.2 + rp.p) * 2, rx + rw, rp.y * H);
      ctx.stroke();
    }
    // Petites plantes au bord de l'eau
    var bankCol = night ? '#2a4a3e' : '#4f8a4a';
    for (var b = 0; b < 12; b++) {
      var bx = W * (0.56 + b * 0.036);
      var by = H * (0.895 + Math.sin(b * 1.3) * 0.004);
      var bh = 12 + (b % 3) * 6;
      var sw = Math.sin(t * 1.2 + b) * 3;
      ctx.strokeStyle = bankCol;
      ctx.lineWidth = 2.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.quadraticCurveTo(bx + sw * 0.4, by - bh * 0.6, bx + sw, by - bh);
      ctx.stroke();
    }
  }

  function drawGodRays(ctx, W, H, t, night) {
    var cols = night ? '170,220,200' : '255,245,180';
    var baseX = [0.12, 0.34, 0.55, 0.74];
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (var i = 0; i < baseX.length; i++) {
      var drift = Math.sin(t * 0.16 + i * 1.6) * W * 0.012;
      var x = baseX[i] * W + drift;
      var wTop = W * (0.028 + (i % 2) * 0.012);
      var wBot = wTop * (2.4 + (i % 3) * 0.4);
      var lean = W * (0.12 + (i % 2) * 0.03);
      var g = ctx.createLinearGradient(x, 0, x + lean, H * 0.86);
      g.addColorStop(0, 'rgba(' + cols + ',' + (night ? 0.07 : 0.16) + ')');
      g.addColorStop(0.6, 'rgba(' + cols + ',' + (night ? 0.03 : 0.07) + ')');
      g.addColorStop(1, 'rgba(' + cols + ',0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + wTop, 0);
      ctx.lineTo(x + lean + wBot, H * 0.9);
      ctx.lineTo(x + lean - wBot * 0.4, H * 0.9);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function drawFarBatBird(ctx, x, y, s, t, p) {
    var flap = Math.sin(t * 2.2 + p) * 0.4;
    ctx.strokeStyle = 'rgba(40,75,55,.45)';
    ctx.lineWidth = Math.max(1.4, 2 * s);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - s * 6, y - s * flap * 2);
    ctx.quadraticCurveTo(x - s * 3, y - s * 4, x, y);
    ctx.quadraticCurveTo(x + s * 3, y - s * 4, x + s * 6, y - s * flap * 2);
    ctx.stroke();
  }

  function drawMistBand(ctx, W, H, night) {
    var y0 = H * 0.48;
    var mgd = ctx.createLinearGradient(0, y0, 0, H * 0.66);
    if (night) {
      mgd.addColorStop(0, 'rgba(90,130,130,0)');
      mgd.addColorStop(0.55, 'rgba(90,130,130,.18)');
      mgd.addColorStop(1, 'rgba(90,130,130,0)');
    } else {
      mgd.addColorStop(0, 'rgba(235,245,220,0)');
      mgd.addColorStop(0.55, 'rgba(235,245,220,.4)');
      mgd.addColorStop(1, 'rgba(235,245,220,0)');
    }
    ctx.fillStyle = mgd;
    ctx.fillRect(-20, y0, W + 40, H * 0.21);
  }

  function backdrop(ctx, env, t) {
    var W = env.W, H = env.H;
    var px = env.panX || 0;
    var night = !!env.night;
    var bs = env.baseScale;

    // Ciel tropical voile
    var skyBottom = H * 0.66;
    var sky = ctx.createLinearGradient(0, 0, 0, skyBottom);
    if (night) {
      sky.addColorStop(0, '#071a24');
      sky.addColorStop(0.45, '#0f2c34');
      sky.addColorStop(0.8, '#1c4040');
      sky.addColorStop(1, '#2b5248');
    } else {
      sky.addColorStop(0, '#a8d4c4');
      sky.addColorStop(0.4, '#d9e8c0');
      sky.addColorStop(0.75, '#cfe0a8');
      sky.addColorStop(1, '#a8c98a');
    }
    ctx.fillStyle = sky;
    ctx.fillRect(-20, 0, W + 40, skyBottom);

    // Montagnes brumeuses
    ctx.save();
    ctx.translate(-px * W * 0.004, 0);
    hillLayer(ctx, W + 80, H, H * 0.56, H * 0.11, night ? '#16343a' : '#8fb0a0', 0.9, -40);
    hillLayer(ctx, W + 80, H, H * 0.58, H * 0.07, night ? '#122c32' : '#7fa690', 2.4, -40);
    ctx.restore();

    // Cascade lointaine sur la falaise
    var wfx = W * 0.60, wftop = H * 0.37, wfbot = H * 0.57;
    ctx.save();
    ctx.strokeStyle = night ? 'rgba(160,210,220,.35)' : 'rgba(240,252,252,.75)';
    ctx.lineWidth = Math.max(3, W * 0.006);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(wfx, wftop);
    ctx.quadraticCurveTo(wfx + W * 0.004, (wftop + wfbot) / 2, wfx - W * 0.002, wfbot);
    ctx.stroke();
    ctx.lineWidth = Math.max(1.4, W * 0.003);
    for (var d = 0; d < 4; d++) {
      var dy = wftop + (wfbot - wftop) * ((d + (t * 0.2 % 1)) % 4) / 4;
      ctx.beginPath();
      ctx.moveTo(wfx - 1, dy);
      ctx.lineTo(wfx - 1, dy + 12);
      ctx.stroke();
    }
    ell(ctx, wfx - W * 0.002, wfbot + 4, W * 0.028, H * 0.01, night ? 'rgba(160,210,220,.16)' : 'rgba(240,252,252,.45)');
    ctx.restore();

    // Oiseaux lointains
    for (var fb = 0; fb < farBirds.length; fb++) {
      var bird = farBirds[fb];
      var bx = ((bird.x + t * bird.v) % 1.15 - 0.05) * W - px * W * 0.003;
      var by = bird.y * H + Math.sin(t * 0.7 + bird.p) * 5;
      drawFarBatBird(ctx, bx, by, bird.s * (0.7 + bs * 0.3), t, bird.p);
    }

    // Arbres et canopee lointains
    ctx.save();
    ctx.translate(-px * W * 0.006, 0);
    drawSmallTree(ctx, W * 0.20, H * 0.69, H * 0.24, W * 0.018, night);
    drawSmallTree(ctx, W * 0.39, H * 0.685, H * 0.2, W * 0.015, night);
    drawSmallTree(ctx, W * 0.55, H * 0.688, H * 0.22, W * 0.017, night);
    drawSmallTree(ctx, W * 0.71, H * 0.69, H * 0.18, W * 0.014, night);
    drawSmallTree(ctx, W * 0.86, H * 0.685, H * 0.21, W * 0.016, night);
    ctx.restore();

    // Brume entre les montagnes et la canopee
    drawMistBand(ctx, W, H, night);

    // Canopee en couches (haut de l'ecran)
    ctx.save();
    ctx.translate(-px * W * 0.008, 0);
    var canCols = night ? ['#0f2826', '#173632', '#1f423c'] : ['#2f5f3c', '#3f7a48', '#4f8f52'];
    for (var cc = 0; cc < canopyClusters.length; cc++) {
      var cl = canopyClusters[cc];
      var cx = cl.x * W * 1.08 - W * 0.04;
      var cy = cl.y * H;
      var cw = cl.w * W;
      var chh = cl.h * H;
      var col = canCols[Math.floor(cl.c * canCols.length) % canCols.length];
      ell(ctx, cx, cy, cw, chh, col);
      ell(ctx, cx - cw * 0.3, cy + chh * 0.35, cw * 0.6, chh * 0.7, col);
      ell(ctx, cx + cw * 0.35, cy + chh * 0.4, cw * 0.55, chh * 0.65, canCols[(Math.floor(cl.c * 3) + 1) % 3]);
    }
    // Lianes suspendues depuis le haut
    for (var v = 0; v < topVines.length; v++) {
      var tv = topVines[v];
      var vx = tv.x * W;
      var vl = tv.len * H;
      var sw = Math.sin(t * 0.8 + tv.p) * W * 0.012 * tv.s;
      ctx.strokeStyle = night ? '#1e4038' : '#3f7040';
      ctx.lineWidth = Math.max(1.8, 2.6 * tv.s);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(vx, -10);
      ctx.bezierCurveTo(vx + sw, vl * 0.35, vx - sw, vl * 0.7, vx + sw * 0.6, vl);
      ctx.stroke();
      for (var lf = 1; lf <= 3; lf++) {
        var lp = lf / 4;
        ell(ctx, vx + sw * lp * 0.6 + (lf % 2 ? 5 : -5), vl * lp, 6, 3.2, night ? '#2f5a48' : '#5f9a4a', lf % 2 ? 0.6 : -0.5);
      }
    }
    ctx.restore();

    // Sol de la foret
    var gn = ctx.createLinearGradient(0, H * 0.665, 0, H);
    if (night) {
      gn.addColorStop(0, '#1f3a30');
      gn.addColorStop(0.4, '#172f28');
      gn.addColorStop(1, '#102420');
    } else {
      gn.addColorStop(0, '#6f8a4a');
      gn.addColorStop(0.35, '#557a3c');
      gn.addColorStop(1, '#3e5c30');
    }
    ctx.fillStyle = gn;
    ctx.fillRect(-20, H * 0.665, W + 40, H * 0.335 + 4);

    // Riviere a droite
    drawWater(ctx, W, H, t, night);

    // Feuilles mortes au sol
    for (var l = 0; l < leafLitter.length; l++) {
      var lf2 = leafLitter[l];
      var lx = ((lf2.x * W - px * W * 0.015) % W + W) % W;
      ell(ctx, lx, lf2.y * H, 5.4 * lf2.s, 2.6 * lf2.s, lf2.c, lf2.a);
    }

    // Grands arbres et branches (alignes sur la rangee 2 : panK 0.024)
    ctx.save();
    ctx.translate(-px * W * 0.024, 0);
    var branchesL = [
      { x1: W * 0.075, y1: H * 0.60, x2: W * 0.33, y2: H * 0.544, w: Math.max(8, W * 0.012) },
      { x1: W * 0.075, y1: H * 0.695, x2: W * 0.30, y2: H * 0.665, w: Math.max(7, W * 0.01) }
    ];
    var branchesR = [
      { x1: W * 0.925, y1: H * 0.64, x2: W * 0.70, y2: H * 0.605, w: Math.max(8, W * 0.012) },
      { x1: W * 0.925, y1: H * 0.535, x2: W * 0.76, y2: H * 0.505, w: Math.max(7, W * 0.01) },
      { x1: W * 0.925, y1: H * 0.445, x2: W * 0.78, y2: H * 0.423, w: Math.max(7, W * 0.01) }
    ];
    drawMainTree(ctx, W * 0.075, H * 0.745, H * 0.03, W * 0.052, t, night, branchesL);
    drawMainTree(ctx, W * 0.925, H * 0.745, H * 0.04, W * 0.046, t, night, branchesR);
    ctx.restore();

    // Rayons de lumiere (god rays)
    drawGodRays(ctx, W, H, t, night);
  }

  function drawFgLeaves(ctx, x, y, size, flip, t, night) {
    var greens = night ? ['#0f2622', '#163430', '#1c4038'] : ['#1c3a2a', '#254b34', '#2f5c3c'];
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(flip, 1);
    var sway = Math.sin(t * 0.8) * 0.02;
    var blades = [
      { a: -1.25 + sway, l: 1.05, w: 0.32, c: 0 },
      { a: -0.82 + sway, l: 1.2, w: 0.36, c: 1 },
      { a: -0.38 + sway, l: 0.95, w: 0.3, c: 2 },
      { a: 0.06 + sway, l: 0.7, w: 0.24, c: 0 }
    ];
    for (var i = 0; i < blades.length; i++) {
      var b = blades[i];
      ctx.save();
      ctx.rotate(b.a);
      var len = size * b.l;
      var wd = size * b.w;
      ctx.fillStyle = greens[b.c];
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(wd * 0.6, -len * 0.45, 0, -len);
      ctx.quadraticCurveTo(-wd * 0.6, -len * 0.45, 0, 0);
      ctx.closePath();
      ctx.fill();
      // Nervures claires
      ctx.strokeStyle = night ? 'rgba(110,160,140,.22)' : 'rgba(130,190,120,.32)';
      ctx.lineWidth = Math.max(1.6, size * 0.012);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -len * 0.95);
      ctx.stroke();
      ctx.lineWidth = Math.max(1, size * 0.007);
      for (var n = 1; n <= 4; n++) {
        var k = n / 5;
        ctx.beginPath();
        ctx.moveTo(0, -len * k);
        ctx.quadraticCurveTo(wd * 0.3, -len * (k + 0.05), wd * 0.42 * (1 - k * 0.5), -len * (k + 0.09));
        ctx.moveTo(0, -len * k);
        ctx.quadraticCurveTo(-wd * 0.3, -len * (k + 0.05), -wd * 0.42 * (1 - k * 0.5), -len * (k + 0.09));
        ctx.stroke();
      }
      ctx.restore();
    }
    ctx.restore();
  }

  function drawOrchid(ctx, x, y, s, t, seed) {
    var sway = Math.sin(t * 0.9 + seed) * 0.06;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(sway);
    for (var p = 0; p < 5; p++) {
      var a = -Math.PI / 2 + (p - 2) * 0.62;
      ell(ctx, Math.cos(a) * s * 0.8, Math.sin(a) * s * 0.8, s * 0.85, s * 0.42, p % 2 ? '#e88ab8' : '#f2a8cc', a + Math.PI / 2);
    }
    ell(ctx, 0, s * 0.3, s * 0.5, s * 0.6, '#f7c6dc', 0);
    ell(ctx, 0, 0, s * 0.34, s * 0.34, '#f2c14a');
    ell(ctx, 0, 0, s * 0.16, s * 0.16, '#d9583a');
    ctx.restore();
  }

  function drawHangingVine(ctx, x, len, t, phase, night, leafCol) {
    var sw = Math.sin(t * 0.85 + phase) * 16;
    ctx.strokeStyle = night ? '#17332c' : '#2f6038';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, -8);
    ctx.bezierCurveTo(x + sw * 0.7, len * 0.3, x - sw, len * 0.68, x + sw * 0.5, len);
    ctx.stroke();
    for (var i = 1; i <= 4; i++) {
      var k = i / 5;
      var lx = x + Math.sin(k * Math.PI + phase) * sw * 0.4;
      var ly = len * k;
      var side = i % 2 ? 1 : -1;
      drawClumpLeaf(ctx, lx + side * 10, ly, 14, 6.5, leafCol, night ? '#24443a' : '#3f7a3c', side * 0.5);
    }
  }

  function foreground(ctx, env, t) {
    var W = env.W, H = env.H;
    var px = env.panX || 0;
    var bs = env.baseScale;
    var night = !!env.night;
    var shift = -px * W * 0.045;

    ctx.save();
    ctx.translate(shift, 0);
    // Grandes feuilles sombres dans les coins
    drawFgLeaves(ctx, -W * 0.02, H * 1.04, H * 0.34, 1, t, night);
    drawFgLeaves(ctx, W * 1.02, H * 1.05, H * 0.36, -1, t, night);
    drawFgLeaves(ctx, W * 0.04, H * 1.02, H * 0.22, 1, t + 1, night);

    // Lianes suspendues dans les coins superieurs
    drawHangingVine(ctx, W * 0.04, H * 0.30, t, 0.6, night, night ? '#1f3f35' : '#3f7a3c');
    drawHangingVine(ctx, W * 0.11, H * 0.22, t, 1.8, night, night ? '#274a3e' : '#4f8f46');
    drawHangingVine(ctx, W * 0.95, H * 0.32, t, 2.4, night, night ? '#1f3f35' : '#3f7a3c');
    drawHangingVine(ctx, W * 0.885, H * 0.23, t, 3.7, night, night ? '#274a3e' : '#4f8f46');

    // Orchidees
    drawOrchid(ctx, W * 0.065, H * 0.62, 16 * bs, t, 0.4);
    drawOrchid(ctx, W * 0.945, H * 0.57, 15 * bs, t, 1.7);
    drawOrchid(ctx, W * 0.90, H * 0.74, 12 * bs, t, 2.9);

    // Gouttes de rosee qui scintillent
    var dew = [[0.08, 0.88], [0.13, 0.80], [0.88, 0.86], [0.93, 0.78], [0.06, 0.70], [0.96, 0.68]];
    for (var d = 0; d < dew.length; d++) {
      var pulse = 0.5 + 0.5 * Math.sin(t * 1.8 + d * 1.3);
      var dx = W * dew[d][0];
      var dy = H * dew[d][1];
      ell(ctx, dx, dy, 3 * bs, 3 * bs, 'rgba(235,250,255,' + (0.35 + pulse * 0.45).toFixed(2) + ')');
      ell(ctx, dx - 1 * bs, dy - 1 * bs, 1.1 * bs, 1.1 * bs, 'rgba(255,255,255,' + (0.5 + pulse * 0.4).toFixed(2) + ')');
    }
    ctx.restore();

    // Brume/atmosphere
    var haze = ctx.createLinearGradient(0, H * 0.1, 0, H);
    if (night) {
      haze.addColorStop(0, 'rgba(4,16,20,0)');
      haze.addColorStop(0.55, 'rgba(4,16,20,.2)');
      haze.addColorStop(1, 'rgba(4,16,20,.42)');
    } else {
      haze.addColorStop(0, 'rgba(40,80,30,0)');
      haze.addColorStop(0.6, 'rgba(40,80,30,.06)');
      haze.addColorStop(1, 'rgba(40,80,30,.2)');
    }
    ctx.fillStyle = haze;
    ctx.fillRect(0, 0, W, H);
  }

  SC.registerScene({
    id: 'jungle',
    name: 'Jungle',
    tagline: "Grands arbres, lianes, larges feuilles et rivière : les animaux de la forêt tropicale sortent de derrière le décor quand le calme s'installe.",
    rows: [
      { y: 0.70, scale: 0.50, panK: 0.009 },
      { y: 0.765, scale: 0.66, panK: 0.015 },
      { y: 0.85, scale: 0.93, panK: 0.024 },
      { y: 0.95, scale: 1.18, panK: 0.035 }
    ],
    shadows: true,
    backdrop: backdrop,
    foreground: foreground,
    rowCover: rowCover,
    perchSpots: [
      { x: 0.10, y: 0.586 },
      { x: 0.2611, y: 0.554 },
      { x: 0.8556, y: 0.516 },
      { x: 0.9167, y: 0.632 },
      { x: 0.90, y: 0.435 }
    ],
    particles: [
      { type: 'motes', count: 20, seed: 901, color: '#fff2b0', size: 2.4, opacity: 0.55, speed: 0.7, when: 'day' },
      { type: 'leaves', count: 14, seed: 902, color: '#5f9a4a', color2: '#9fbf4a', size: 2.2, opacity: 0.7, speed: 0.75 },
      { type: 'petals', count: 8, seed: 903, color: '#f29ab8', color2: '#f7d6e0', size: 1.8, opacity: 0.55, speed: 0.6 },
      { type: 'fireflies', count: 16, seed: 904, color: '#e8f28a', size: 2.2, opacity: 0.75, speed: 0.7, when: 'night' }
    ],
    animals: SC.jungleAnimals || []
  });
})(window.SC);
