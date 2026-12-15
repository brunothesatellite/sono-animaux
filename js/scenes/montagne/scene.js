(function (SC) {
  'use strict';
  var ell = SC.ell, rr = SC.rr, line = SC.line;

  var clouds = (function () {
    var r = SC.rng(1901);
    return Array.from({ length: 6 }, function () {
      return { x: r(), y: 0.16 + r() * 0.22, w: 0.16 + r() * 0.2, s: 0.6 + r() * 0.7, v: 0.02 + r() * 0.02 };
    });
  })();

  var farEagles = (function () {
    var r = SC.rng(1903);
    return Array.from({ length: 4 }, function () {
      return { x: 0.12 + r() * 0.76, y: 0.16 + r() * 0.14, s: 0.7 + r() * 0.6, p: r() * 6.28, v: 0.06 + r() * 0.05 };
    });
  })();

  var snowPatches = (function () {
    var r = SC.rng(1905);
    return Array.from({ length: 14 }, function () {
      return { x: r(), y: 0.79 + r() * 0.16, s: 0.6 + r() * 1.0 };
    });
  })();

  var flowLines = (function () {
    var r = SC.rng(1907);
    return Array.from({ length: 16 }, function () {
      return { x: r(), y: r(), l: 0.4 + r() * 0.6, p: r() * 6.28 };
    });
  })();

  var grassTufts = (function () {
    var r = SC.rng(1911);
    return Array.from({ length: 26 }, function () {
      return { x: r(), y: 0.8 + r() * 0.18, s: 0.5 + r() * 0.9, c: r() };
    });
  })();

  function drawPeak(ctx, x, baseY, w, h, snowLine, seed) {
    var rock = seed % 2 ? '#6a6e88' : '#5f637c';
    var rockD = seed % 2 ? '#4f536c' : '#454962';
    var rockL = '#8a8fa8';
    var snow = '#f2f6ff', snowD = '#cfd9ee', snowL = '#ffffff';
    ctx.save();
    ctx.translate(x, baseY);
    // Versant ombre
    ctx.fillStyle = rockD;
    ctx.beginPath();
    ctx.moveTo(-w * 0.5, 0);
    ctx.lineTo(-w * 0.14, -h * 0.82);
    ctx.lineTo(w * 0.02, -h);
    ctx.lineTo(w * 0.3, -h * 0.7);
    ctx.lineTo(w * 0.5, 0);
    ctx.closePath();
    ctx.fill();
    // Versant lumiere
    ctx.fillStyle = rock;
    ctx.beginPath();
    ctx.moveTo(-w * 0.5, 0);
    ctx.lineTo(-w * 0.14, -h * 0.82);
    ctx.lineTo(w * 0.02, -h);
    ctx.lineTo(-w * 0.04, -h * 0.6);
    ctx.lineTo(-w * 0.24, 0);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -w * 0.08, -h * 0.46, w * 0.08, h * 0.2, 'rgba(160,170,200,.3)', 0.25);
    // Neige au sommet
    ctx.fillStyle = snow;
    ctx.beginPath();
    ctx.moveTo(w * 0.02, -h);
    ctx.lineTo(-w * 0.14, -h * 0.82);
    ctx.lineTo(-w * 0.06, -h * 0.78);
    ctx.lineTo(0, -h * 0.72);
    ctx.lineTo(w * 0.06, -h * 0.78);
    ctx.lineTo(w * 0.14, -h * 0.74);
    ctx.lineTo(w * 0.3, -h * 0.7);
    ctx.lineTo(w * 0.02, -h);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = snowD;
    ctx.beginPath();
    ctx.moveTo(w * 0.02, -h);
    ctx.lineTo(w * 0.3, -h * 0.7);
    ctx.lineTo(w * 0.16, -h * 0.66);
    ctx.lineTo(w * 0.1, -h * 0.72);
    ctx.lineTo(w * 0.04, -h * 0.66);
    ctx.lineTo(-w * 0.02, -h * 0.74);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = snowL;
    ctx.beginPath();
    ctx.moveTo(w * 0.02, -h);
    ctx.lineTo(-w * 0.14, -h * 0.82);
    ctx.lineTo(-w * 0.06, -h * 0.8);
    ctx.lineTo(0, -h * 0.84);
    ctx.closePath();
    ctx.fill();
    ell(ctx, w * 0.22, -h * 0.56, w * 0.06, h * 0.045, 'rgba(255,255,255,.45)', 0.5);
    ctx.restore();
  }

  function drawCliff(ctx, x, baseY, w, h, seed) {
    var c1 = '#6a6a7a', c2 = '#4f5062', c3 = '#8a8a9a', moss = '#6a8a4a';
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 4, w * 0.52, w * 0.04, 'rgba(30,34,50,.3)');
    // Blocs de granite empiles
    ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.moveTo(-w * 0.5, 0);
    ctx.lineTo(-w * 0.42, -h * 0.44);
    ctx.lineTo(-w * 0.22, -h * 0.86);
    ctx.lineTo(-w * 0.02, -h * 0.78);
    ctx.lineTo(w * 0.14, -h * 0.94);
    ctx.lineTo(w * 0.36, -h * 0.52);
    ctx.lineTo(w * 0.48, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = c1;
    ctx.beginPath();
    ctx.moveTo(-w * 0.46, 0);
    ctx.lineTo(-w * 0.4, -h * 0.42);
    ctx.lineTo(-w * 0.22, -h * 0.86);
    ctx.lineTo(-w * 0.08, -h * 0.5);
    ctx.lineTo(-w * 0.16, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = c3;
    ctx.beginPath();
    ctx.moveTo(-w * 0.4, -h * 0.42);
    ctx.lineTo(-w * 0.22, -h * 0.86);
    ctx.lineTo(-w * 0.14, -h * 0.6);
    ctx.lineTo(-w * 0.28, -h * 0.32);
    ctx.closePath();
    ctx.fill();
    ell(ctx, w * 0.14, -h * 0.78, w * 0.1, h * 0.18, 'rgba(200,205,220,.25)', -0.2);
    // Fissures
    ctx.strokeStyle = 'rgba(40,40,56,.45)';
    ctx.lineWidth = Math.max(1.4, w * 0.014);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-w * 0.08, -h * 0.76);
    ctx.lineTo(w * 0.02, -h * 0.46);
    ctx.lineTo(-w * 0.08, -h * 0.2);
    ctx.moveTo(w * 0.16, -h * 0.74);
    ctx.lineTo(w * 0.24, -h * 0.4);
    ctx.stroke();
    // Touffes de mousse et petite neige
    ell(ctx, -w * 0.28, -h * 0.06, w * 0.16, h * 0.04, moss);
    ell(ctx, w * 0.24, -h * 0.08, w * 0.14, h * 0.035, moss);
    ell(ctx, w * 0.14, -h * 0.94, w * 0.12, h * 0.03, '#f2f6ff', -0.1);
    ctx.restore();
  }

  function drawPine(ctx, x, baseY, w, h, seed, larch) {
    var trunk = seed % 2 ? '#5a4634' : '#4f3c2c';
    var cols = larch ? ['#8a9a4a', '#a8b45a', '#6f7a3a'] : ['#2f4a3a', '#3f5a44', '#263e32'];
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 2, w * 0.3, w * 0.04, 'rgba(30,34,50,.25)');
    rr(ctx, -w * 0.05, -h * 0.4, w * 0.1, h * 0.4, 2, trunk);
    // Etages de branches
    var tiers = 5;
    for (var i = 0; i < tiers; i++) {
      var k = i / (tiers - 1);
      var ty = -h * (0.24 + k * 0.68);
      var tw = w * (0.46 - k * 0.3);
      var th = h * 0.16;
      ctx.fillStyle = cols[(i + seed) % 3];
      ctx.beginPath();
      ctx.moveTo(0, ty - th * 0.9);
      ctx.lineTo(tw, ty + th * 0.4);
      ctx.lineTo(tw * 0.44, ty + th * 0.22);
      ctx.lineTo(0, ty + th * 0.5);
      ctx.lineTo(-tw * 0.44, ty + th * 0.22);
      ctx.lineTo(-tw, ty + th * 0.4);
      ctx.closePath();
      ctx.fill();
      ell(ctx, -tw * 0.3, ty + th * 0.08, tw * 0.2, th * 0.2, 'rgba(200,230,180,.2)', -0.3);
    }
    // Sommet
    ctx.fillStyle = cols[1];
    ctx.beginPath();
    ctx.moveTo(0, -h * 1.04);
    ctx.lineTo(w * 0.08, -h * 0.86);
    ctx.lineTo(-w * 0.08, -h * 0.86);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawBoulder(ctx, x, baseY, w, h, seed) {
    var c1 = seed % 2 ? '#8a8a98' : '#9a9aa8', c2 = '#5f6070', c3 = '#c0c0cc';
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 2, w * 0.5, w * 0.06, 'rgba(30,34,50,.3)');
    ctx.beginPath();
    ctx.moveTo(-w * 0.48, 0);
    ctx.bezierCurveTo(-w * 0.52, -h * 0.5, -w * 0.2, -h * 0.76, w * 0.06, -h * 0.72);
    ctx.bezierCurveTo(w * 0.34, -h * 0.66, w * 0.5, -h * 0.34, w * 0.46, 0);
    ctx.closePath();
    ctx.fillStyle = c1;
    ctx.fill();
    ell(ctx, -w * 0.14, -h * 0.44, w * 0.2, h * 0.16, c3, -0.25);
    ell(ctx, w * 0.2, -h * 0.22, w * 0.16, h * 0.14, c2, 0.2);
    ctx.fillStyle = 'rgba(120,140,100,.75)';
    ctx.beginPath();
    ctx.moveTo(-w * 0.48, 0);
    ctx.quadraticCurveTo(-w * 0.22, -h * 0.16, w * 0.04, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawScree(ctx, x, baseY, w, h, seed) {
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 2, w * 0.5, w * 0.05, 'rgba(30,34,50,.25)');
    var r = SC.rng(2000 + (seed || 0) * 7);
    for (var i = 0; i < 14; i++) {
      var sx = (r() - 0.5) * w * 0.9;
      var sy = -r() * h * 0.7;
      var ss = 0.05 + r() * 0.09;
      ell(ctx, sx, sy, w * ss, w * ss * 0.75, i % 3 === 0 ? '#9a9aa8' : (i % 3 === 1 ? '#75768a' : '#b0b0bc'), (r() - 0.5) * 0.5);
      ell(ctx, sx - w * ss * 0.3, sy - w * ss * 0.24, w * ss * 0.4, w * ss * 0.24, 'rgba(230,232,240,.35)');
    }
    ell(ctx, -w * 0.1, -h * 0.06, w * 0.16, h * 0.08, '#6a8a4a');
    ell(ctx, w * 0.2, -h * 0.04, w * 0.12, h * 0.06, '#7f9a5a');
    ctx.restore();
  }

  function drawTrunk(ctx, x, baseY, w, h, seed) {
    var bark = '#6a5038', barkD = '#4a3826', barkL = '#8a6a4a';
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 2, w * 0.36, w * 0.05, 'rgba(30,34,50,.3)');
    rr(ctx, -w * 0.18, -h * 0.82, w * 0.36, h * 0.82, 6, barkD);
    rr(ctx, -w * 0.14, -h * 0.8, w * 0.28, h * 0.8, 6, bark);
    ell(ctx, -w * 0.05, -h * 0.4, w * 0.06, h * 0.36, 'rgba(190,150,110,.3)', 0.05);
    ctx.strokeStyle = 'rgba(50,36,22,.45)';
    ctx.lineWidth = 2;
    for (var i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(-w * 0.1 + i * w * 0.06, -h * 0.76);
      ctx.quadraticCurveTo(-w * 0.08 + i * w * 0.06, -h * 0.4, -w * 0.1 + i * w * 0.06, -h * 0.04);
      ctx.stroke();
    }
    // Branche cassee
    ctx.strokeStyle = barkD;
    ctx.lineWidth = Math.max(4, w * 0.1);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(w * 0.1, -h * 0.6);
    ctx.lineTo(w * 0.34, -h * 0.72);
    ctx.stroke();
    ell(ctx, 0, -h * 0.82, w * 0.16, h * 0.035, '#a88a68');
    ctx.restore();
  }

  function drawRhododendron(ctx, x, baseY, w, h, t, seed) {
    var leaf = '#3a5a3a', leafD = '#2c4630', leafL = '#5a7a4a', flower = '#d96a9a', flowerL = '#f2a0c0';
    var sway = Math.sin(t * 0.9 + (seed || 0)) * 2;
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 2, w * 0.46, w * 0.05, 'rgba(30,34,50,.28)');
    var blobs = [[-w * 0.22, -h * 0.32, 0.26, 0.3], [w * 0.2, -h * 0.3, 0.24, 0.28], [0, -h * 0.46, 0.3, 0.36]];
    for (var i = 0; i < blobs.length; i++) {
      var b = blobs[i];
      ell(ctx, b[0] + sway * 0.3, b[1], w * b[2], h * b[3], i % 2 ? leaf : leafD);
    }
    ell(ctx, -w * 0.08 + sway * 0.4, -h * 0.56, w * 0.16, h * 0.12, leafL, -0.2);
    ell(ctx, w * 0.12 + sway * 0.3, -h * 0.4, w * 0.12, h * 0.09, leafL, 0.2);
    // Grappes de fleurs roses
    var blooms = [[-w * 0.24, -h * 0.46], [w * 0.06, -h * 0.62], [w * 0.26, -h * 0.42], [-w * 0.06, -h * 0.36]];
    for (var f = 0; f < blooms.length; f++) {
      var bl = blooms[f];
      for (var p = 0; p < 5; p++) {
        var a = p * Math.PI * 2 / 5 + f;
        ell(ctx, bl[0] + Math.cos(a) * w * 0.045 + sway * 0.4, bl[1] + Math.sin(a) * w * 0.035, w * 0.035, w * 0.028, f % 2 ? flower : flowerL, a);
      }
      ell(ctx, bl[0] + sway * 0.4, bl[1], w * 0.018, w * 0.018, '#fff0b0');
    }
    ctx.restore();
  }

  function drawEdelweiss(ctx, x, baseY, w, h, seed) {
    ctx.save();
    ctx.translate(x, baseY);
    for (var i = 0; i < 5; i++) {
      var gx = (i - 2) * w * 0.14;
      ctx.strokeStyle = '#6f8a5a';
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(gx, 0);
      ctx.quadraticCurveTo(gx + (i - 2) * 2, -h * 0.4, gx + (i - 2) * 3, -h * 0.66);
      ctx.stroke();
      if (i % 2 === 0) {
        // Petite fleur blanche etoilee
        var fx = gx + (i - 2) * 3;
        var fy = -h * 0.68;
        for (var p = 0; p < 6; p++) {
          var a = p * Math.PI / 3 + 0.3;
          ell(ctx, fx + Math.cos(a) * w * 0.07, fy + Math.sin(a) * w * 0.05, w * 0.055, w * 0.024, '#f7f2e6', a);
        }
        ell(ctx, fx, fy, w * 0.03, w * 0.025, '#e8d06a');
      } else {
        // Petite fleur bleue des alpes
        var bx = gx + (i - 2) * 3;
        var by = -h * 0.64;
        ell(ctx, bx, by, w * 0.045, w * 0.035, '#6a8ae8');
        ell(ctx, bx - w * 0.015, by - w * 0.01, w * 0.022, w * 0.018, '#a8c0ff');
      }
    }
    ell(ctx, 0, 1, w * 0.3, h * 0.04, 'rgba(80,110,70,.5)');
    ctx.restore();
  }

  function drawAlpineGrass(ctx, x, baseY, w, h, t, seed) {
    var sway = Math.sin(t * 1.1 + (seed || 0)) * 4;
    ctx.save();
    ctx.translate(x, baseY);
    for (var i = 0; i < 7; i++) {
      var k = (i - 3) / 3;
      var lean = k * w * 0.4 + sway * (0.5 + Math.abs(k));
      var gh = h * (0.66 + 0.34 * Math.cos(k * 1.4));
      ctx.strokeStyle = i % 2 ? '#5f7a46' : '#78945a';
      ctx.lineWidth = Math.max(2.2, w * 0.055);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(k * w * 0.22, 0);
      ctx.quadraticCurveTo(k * w * 0.3, -gh * 0.55, lean, -gh);
      ctx.stroke();
    }
    // Petits epis dores
    ell(ctx, sway, -h * 0.8, 4, 8, '#d9c06a', 0.2);
    ell(ctx, w * 0.12 + sway, -h * 0.64, 3.4, 7, '#c9b05a', -0.2);
    ctx.restore();
  }

  function drawSnowCongere(ctx, x, baseY, w, h, seed) {
    ctx.save();
    ctx.translate(x, baseY);
    ctx.beginPath();
    ctx.moveTo(-w * 0.5, 0);
    ctx.bezierCurveTo(-w * 0.42, -h * 0.6, -w * 0.1, -h * 0.92, w * 0.1, -h * 0.7);
    ctx.bezierCurveTo(w * 0.3, -h * 0.5, w * 0.46, -h * 0.2, w * 0.5, 0);
    ctx.closePath();
    ctx.fillStyle = '#f2f6ff';
    ctx.fill();
    ell(ctx, -w * 0.14, -h * 0.54, w * 0.22, h * 0.14, '#ffffff', -0.2);
    ell(ctx, w * 0.1, -h * 0.3, w * 0.24, h * 0.14, '#c9d6ec', 0.1);
    ell(ctx, -w * 0.3, -h * 0.06, w * 0.2, h * 0.08, 'rgba(160,180,220,.5)');
    ctx.restore();
  }

  var rowDecor = [
    [
      { kind: 'pine', x: 0.05, s: 0.9 }, { kind: 'larch', x: 0.22, s: 0.85 },
      { kind: 'boulder', x: 0.38, s: 0.85 }, { kind: 'pine', x: 0.55, s: 0.95 },
      { kind: 'cliff', x: 0.74, s: 0.8 }, { kind: 'larch', x: 0.94, s: 0.85 }
    ],
    [
      { kind: 'cliff', x: 0.06, s: 0.9 }, { kind: 'rhodo', x: 0.22, s: 0.9 },
      { kind: 'boulder', x: 0.38, s: 0.95 }, { kind: 'scree', x: 0.55, s: 0.9 },
      { kind: 'pine', x: 0.72, s: 0.95 }, { kind: 'cliff', x: 0.92, s: 0.95 }
    ],
    [
      { kind: 'boulder', x: 0.03, s: 1.0 }, { kind: 'scree', x: 0.2, s: 1.0 },
      { kind: 'trunk', x: 0.36, s: 1.0 }, { kind: 'rhodo', x: 0.52, s: 0.95 },
      { kind: 'boulder', x: 0.68, s: 1.0 }, { kind: 'larch', x: 0.84, s: 0.95 },
      { kind: 'scree', x: 1.02, s: 0.9 }
    ],
    [
      { kind: 'scree', x: 0.0, s: 1.0 }, { kind: 'trunk', x: 0.14, s: 1.0 },
      { kind: 'snow', x: 0.3, s: 1.0 }, { kind: 'rhodo', x: 0.46, s: 0.95 },
      { kind: 'boulder', x: 0.62, s: 1.0 }, { kind: 'edelweiss', x: 0.76, s: 1.0 },
      { kind: 'snow', x: 0.9, s: 1.0 }
    ]
  ];

  function rowCover(ctx, env, t, rowIndex, row) {
    var W = env.W, H = env.H;
    var px = env.panX || 0;
    var panK = row.panK !== undefined ? row.panK : 0.012;
    var shift = -px * W * panK;
    var baseY = [0.775, 0.845, 0.915, 0.975][rowIndex] * H;
    var scales = [0.78, 0.9, 1.05, 1.2][rowIndex] || 1;
    var list = rowDecor[rowIndex] || [];
    for (var i = 0; i < list.length; i++) {
      var it = list[i];
      var x = W * (-0.04 + 1.08 * it.x) + shift;
      var s = it.s * scales;
      if (it.kind === 'cliff') {
        drawCliff(ctx, x, baseY, W * 0.2 * s, H * 0.26 * s, i + rowIndex);
      } else if (it.kind === 'boulder') {
        drawBoulder(ctx, x, baseY, W * 0.15 * s, H * 0.13 * s, i + rowIndex);
      } else if (it.kind === 'scree') {
        drawScree(ctx, x, baseY, W * 0.17 * s, H * 0.1 * s, i + rowIndex);
      } else if (it.kind === 'trunk') {
        drawTrunk(ctx, x, baseY, W * 0.075 * s, H * 0.24 * s, i + rowIndex);
      } else if (it.kind === 'pine') {
        drawPine(ctx, x, baseY, W * 0.12 * s, H * 0.3 * s, i + rowIndex, false);
      } else if (it.kind === 'larch') {
        drawPine(ctx, x, baseY, W * 0.11 * s, H * 0.27 * s, i + rowIndex, true);
      } else if (it.kind === 'rhodo') {
        drawRhododendron(ctx, x, baseY, W * 0.15 * s, H * 0.13 * s, t, i + rowIndex);
      } else if (it.kind === 'edelweiss') {
        drawEdelweiss(ctx, x, baseY, W * 0.09 * s, H * 0.08 * s, i + rowIndex);
      } else if (it.kind === 'grass') {
        drawAlpineGrass(ctx, x, baseY, W * 0.1 * s, H * 0.13 * s, t, i + rowIndex);
      } else if (it.kind === 'snow') {
        drawSnowCongere(ctx, x, baseY, W * 0.17 * s, H * 0.085 * s, i + rowIndex);
      }
    }
  }

  function drawTorrent(ctx, W, H, t) {
    // Torrent qui serpente depuis le fond a droite jusqu'au premier plan
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(W * 0.58, H * 0.74);
    ctx.bezierCurveTo(W * 0.5, H * 0.8, W * 0.72, H * 0.84, W * 0.56, H * 0.9);
    ctx.bezierCurveTo(W * 0.42, H * 0.95, W * 0.52, H, W * 0.4, H + 10);
    ctx.lineTo(W * 0.78, H + 10);
    ctx.bezierCurveTo(W * 0.76, H * 0.94, W * 0.62, H * 0.88, W * 0.72, H * 0.83);
    ctx.bezierCurveTo(W * 0.8, H * 0.79, W * 0.68, H * 0.76, W * 0.66, H * 0.74);
    ctx.closePath();
    var g = ctx.createLinearGradient(W * 0.6, H * 0.74, W * 0.56, H);
    g.addColorStop(0, '#a8d4e8');
    g.addColorStop(0.5, '#6aa8c9');
    g.addColorStop(1, '#3f7f9f');
    ctx.fillStyle = g;
    ctx.fill();
    // Reflets et remous
    for (var i = 0; i < flowLines.length; i++) {
      var fl = flowLines[i];
      var fy = H * (0.76 + fl.y * 0.23);
      var fx = W * (0.54 + fl.x * 0.18) + Math.sin(t * 1.4 + fl.p) * 5;
      var len = 14 * fl.l;
      ell(ctx, fx, fy, len, 2.2, i % 3 === 0 ? 'rgba(255,255,255,.65)' : 'rgba(220,245,255,.45)');
      if (i % 4 === 0) {
        ell(ctx, fx + Math.sin(t * 2 + fl.p) * 4, fy - 2, 3.4, 3.4, 'rgba(245,250,255,.8)');
      }
    }
    // Galets dans le torrent
    var stones = [[0.6, 0.82, 0.022], [0.68, 0.87, 0.028], [0.55, 0.92, 0.03], [0.62, 0.96, 0.026]];
    for (var s = 0; s < stones.length; s++) {
      var st = stones[s];
      ell(ctx, W * st[0], H * st[1], W * st[2], W * st[2] * 0.6, s % 2 ? '#8a90a0' : '#757c8a');
      ell(ctx, W * st[0] - W * st[2] * 0.24, H * st[1] - W * st[2] * 0.16, W * st[2] * 0.4, W * st[2] * 0.2, 'rgba(230,236,246,.5)');
      ell(ctx, W * st[0] + W * st[2] * 0.4, H * st[1] + 2, W * st[2] * 0.5, 2.4, 'rgba(255,255,255,.55)');
    }
    ctx.restore();
  }

  function backdrop(ctx, env, t) {
    var W = env.W, H = env.H;
    var px = env.panX || 0;

    // Ciel du matin
    var sky = ctx.createLinearGradient(0, 0, 0, H * 0.8);
    sky.addColorStop(0, '#7ab0d8');
    sky.addColorStop(0.4, '#a8cfe4');
    sky.addColorStop(0.72, '#d8e8e8');
    sky.addColorStop(0.92, '#f7e4c4');
    sky.addColorStop(1, '#f2d0a8');
    ctx.fillStyle = sky;
    ctx.fillRect(-20, 0, W + 40, H * 0.84);
    // Soleil dore bas sur la gauche
    var sunG = ctx.createRadialGradient(W * 0.16, H * 0.26, 8, W * 0.16, H * 0.26, W * 0.4);
    sunG.addColorStop(0, 'rgba(255,246,210,.75)');
    sunG.addColorStop(0.35, 'rgba(255,236,180,.28)');
    sunG.addColorStop(1, 'rgba(255,236,180,0)');
    ctx.fillStyle = sunG;
    ctx.fillRect(-20, 0, W + 40, H * 0.8);
    SC.draw.glow(ctx, W * 0.16, H * 0.26, W * 0.1, '#fff2c8', 0.55);

    // Nuages accroches aux sommets
    for (var c = 0; c < clouds.length; c++) {
      var cl = clouds[c];
      var cx = ((cl.x + t * cl.v * 0.012) % 1.15) * W - W * 0.08;
      var cy = cl.y * H + Math.sin(t * 0.2 + c) * 4;
      var cw = cl.w * W;
      var cs = cl.s;
      ell(ctx, cx, cy, cw * 0.48, 14 * cs, 'rgba(255,255,255,.55)');
      ell(ctx, cx - cw * 0.2, cy + 5 * cs, cw * 0.28, 10 * cs, 'rgba(255,255,255,.48)');
      ell(ctx, cx + cw * 0.22, cy + 4 * cs, cw * 0.3, 9 * cs, 'rgba(255,255,255,.48)');
      ell(ctx, cx - cw * 0.06, cy - 7 * cs, cw * 0.24, 9 * cs, 'rgba(255,255,255,.4)');
    }

    // Pics enneiges lointains
    ctx.save();
    ctx.translate(-px * W * 0.004, 0);
    drawPeak(ctx, W * 0.12, H * 0.76, W * 0.34, H * 0.46, 0, 1);
    drawPeak(ctx, W * 0.4, H * 0.76, W * 0.38, H * 0.54, 0, 2);
    drawPeak(ctx, W * 0.68, H * 0.76, W * 0.36, H * 0.48, 0, 3);
    drawPeak(ctx, W * 0.94, H * 0.76, W * 0.32, H * 0.42, 0, 4);
    ctx.restore();

    // Aigles lointains
    for (var e = 0; e < farEagles.length; e++) {
      var fe = farEagles[e];
      var ex = ((fe.x + t * fe.v * 0.01) % 1.1) * W - W * 0.05;
      var ey = fe.y * H + Math.sin(t * 0.5 + fe.p) * 8;
      var flap = Math.sin(t * 2.2 + fe.p) * 2.4;
      ctx.strokeStyle = 'rgba(50,54,72,.55)';
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(ex - 12 * fe.s, ey + flap);
      ctx.quadraticCurveTo(ex - 5 * fe.s, ey - 4 * fe.s, ex, ey);
      ctx.quadraticCurveTo(ex + 5 * fe.s, ey - 4 * fe.s, ex + 12 * fe.s, ey + flap);
      ctx.stroke();
    }

    // Foret de sapins et melezes au pied des pics
    ctx.save();
    ctx.translate(-px * W * 0.007, 0);
    var r = SC.rng(1913);
    for (var p = 0; p < 16; p++) {
      var px2 = p * W * 0.07 - W * 0.04;
      var ph = H * (0.14 + r() * 0.08);
      var pw = W * (0.05 + r() * 0.02);
      drawPine(ctx, px2, H * 0.775, pw, ph, p, p % 4 === 0);
    }
    // Falaises de granite plus proches
    drawCliff(ctx, W * 0.82, H * 0.81, W * 0.2, H * 0.3, 5);
    drawCliff(ctx, W * 0.18, H * 0.8, W * 0.15, H * 0.2, 6);
    ctx.restore();

    // Alpage et eboulis
    var gy = H * 0.76;
    var gg = ctx.createLinearGradient(0, gy, 0, H);
    gg.addColorStop(0, '#8fae6a');
    gg.addColorStop(0.28, '#75964f');
    gg.addColorStop(0.6, '#5f7e40');
    gg.addColorStop(1, '#456034');
    ctx.fillStyle = gg;
    ctx.beginPath();
    ctx.moveTo(-20, gy + H * 0.02);
    ctx.bezierCurveTo(W * 0.2, gy - H * 0.012, W * 0.42, gy + H * 0.024, W * 0.6, gy + H * 0.01);
    ctx.bezierCurveTo(W * 0.78, gy - H * 0.006, W * 0.93, gy + H * 0.02, W + 20, gy + H * 0.004);
    ctx.lineTo(W + 20, H + 4);
    ctx.lineTo(-20, H + 4);
    ctx.closePath();
    ctx.fill();
    // Taches de gazon plus clair
    for (var g = 0; g < 10; g++) {
      ell(ctx, (g * 0.11 + 0.04) * W, H * (0.8 + (g % 3) * 0.05), W * 0.09, H * 0.022, 'rgba(170,200,120,.3)');
    }
    // Congeres et neige a l'ombre
    for (var sn = 0; sn < snowPatches.length; sn++) {
      var snp = snowPatches[sn];
      if (snp.x > 0.46 && snp.x < 0.8) continue;
      ell(ctx, snp.x * W, snp.y * H, W * 0.05 * snp.s, H * 0.016 * snp.s, 'rgba(240,246,255,.78)', -0.05);
      ell(ctx, snp.x * W - W * 0.01, snp.y * H - 2, W * 0.026 * snp.s, H * 0.007 * snp.s, 'rgba(255,255,255,.8)', -0.05);
    }
    // Touffes d'herbe alpines
    for (var gt = 0; gt < grassTufts.length; gt++) {
      var gtf = grassTufts[gt];
      var gx = gtf.x * W;
      var gyy = gtf.y * H;
      for (var b = 0; b < 3; b++) {
        line(ctx, gx + (b - 1) * 3, gyy, gx + (b - 1) * 5 + Math.sin(t * 1.2 + gt + b) * 2, gyy - 9 * gtf.s, b % 2 ? 'rgba(120,150,80,.85)' : 'rgba(90,120,60,.8)', 2);
      }
    }
    // Torrent
    drawTorrent(ctx, W, H, t);

    // Brume argente au pied des falaises
    var mist = ctx.createLinearGradient(0, H * 0.64, 0, H * 0.8);
    mist.addColorStop(0, 'rgba(240,248,255,0)');
    mist.addColorStop(0.5, 'rgba(240,248,255,.2)');
    mist.addColorStop(1, 'rgba(240,248,255,0)');
    ctx.fillStyle = mist;
    ctx.fillRect(-20, H * 0.64, W + 40, H * 0.18);
  }

  function foreground(ctx, env, t) {
    var W = env.W, H = env.H;
    var px = env.panX || 0;
    var shift = -px * W * 0.045;

    // Eclaboussures du torrent au premier plan
    for (var s = 0; s < 12; s++) {
      var k = ((t * 0.55 + s * 0.13) % 1);
      var sx = W * (0.5 + ((s * 0.037) % 0.24)) + Math.sin(t * 2 + s) * 4;
      var sy = H * (0.94 - k * 0.07);
      var a = (1 - k) * 0.65;
      ell(ctx, sx, sy, 3 * (1 - k * 0.5), 3 * (1 - k * 0.5), 'rgba(235,248,255,' + a.toFixed(2) + ')');
    }

    ctx.save();
    ctx.translate(shift, 0);
    // Rochers sombres dans les coins
    drawBoulder(ctx, -W * 0.01, H + 12, W * 0.19, H * 0.19, 1);
    drawBoulder(ctx, W * 1.01, H + 12, W * 0.2, H * 0.2, 2);
    // Herbes alpines sombres
    for (var i = 0; i < 4; i++) {
      var bx = i < 2 ? i * W * 0.06 - W * 0.01 : W * 1.01 - (i - 2) * W * 0.06;
      drawAlpineGrass(ctx, bx, H + 14, W * 0.05, H * 0.2, t, i * 1.4);
    }
    ctx.restore();

    // Flocons epars en altitude
    for (var f = 0; f < 12; f++) {
      var fx = ((f * 0.083 + t * 0.012 * (f % 2 ? 1 : -1)) % 1 + 1) % 1 * W;
      var fy = ((0.06 + f * 0.07 + t * 0.02) % 0.8) * H;
      var fa = 0.35 + 0.35 * Math.sin(t * 1.4 + f);
      ell(ctx, fx, fy, 2.2, 2.2, 'rgba(255,255,255,' + Math.max(0, fa).toFixed(2) + ')');
    }

    // Vignette fraiche
    var vg = ctx.createLinearGradient(0, 0, 0, H);
    vg.addColorStop(0, 'rgba(40,70,100,.1)');
    vg.addColorStop(0.55, 'rgba(40,70,100,0)');
    vg.addColorStop(1, 'rgba(24,40,30,.32)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, W, H);
  }

  SC.registerScene({
    id: 'montagne',
    name: 'Montagne',
    tagline: "Alpage d'altitude au petit matin : pics enneigés, falaises de granite, torrent chantant et bouquetins sur les rochers.",
    shadows: true,
    rows: [
      { y: 0.70, scale: 0.50, panK: 0.009 },
      { y: 0.765, scale: 0.66, panK: 0.015 },
      { y: 0.85, scale: 0.93, panK: 0.024 },
      { y: 0.95, scale: 1.18, panK: 0.035 }
    ],
    backdrop: backdrop,
    foreground: foreground,
    rowCover: rowCover,
    perchSpots: [
      { x: 0.33, y: 0.59 },
      { x: 0.55, y: 0.58 },
      { x: 0.84, y: 0.52 },
      { x: 0.13, y: 0.68 }
    ],
    particles: [
      { type: 'snow', count: 20, seed: 1902, color: '#ffffff', size: 2.4, opacity: 0.65, speed: 0.5 },
      { type: 'motes', count: 24, seed: 1904, color: '#fff2c8', size: 2.2, opacity: 0.55, speed: 0.45 }
    ],
    animals: SC.montagneAnimals || []
  });
})(window.SC);
