(function (SC) {
  'use strict';
  var ell = SC.ell, rr = SC.rr, line = SC.line;

  var sandRipples = (function () {
    var r = SC.rng(1107);
    return Array.from({ length: 36 }, function () {
      return { x: r(), y: 0.885 + r() * 0.11, w: 0.025 + r() * 0.05, p: r() * 6.28, v: 0.4 + r() * 0.6 };
    });
  })();

  var pebbles = (function () {
    var r = SC.rng(1109);
    return Array.from({ length: 28 }, function () {
      return { x: r(), y: 0.89 + r() * 0.1, s: 0.5 + r() * 0.8, c: r() };
    });
  })();

  var schools = (function () {
    var r = SC.rng(1113);
    return Array.from({ length: 3 }, function (i) {
      var fish = Array.from({ length: 7 + i * 3 }, function () {
        return { dx: (r() - 0.5) * 120, dy: (r() - 0.5) * 54, s: 0.6 + r() * 0.6, p: r() * 6.28 };
      });
      return { x: 0.18 + i * 0.28, y: 0.46 + i * 0.13, dir: i % 2 ? -1 : 1, sp: 0.006 + r() * 0.005, fish: fish };
    });
  })();

  var farReef = (function () {
    var r = SC.rng(1117);
    return Array.from({ length: 13 }, function () {
      return { x: r(), w: 0.04 + r() * 0.07, h: 0.04 + r() * 0.09, k: r() };
    });
  })();

  var rowDecor = [
    [
      { kind: 'kelp', x: 0.0, s: 1.0 },
      { kind: 'coral', x: 0.1389, s: 0.8 },
      { kind: 'rock', x: 0.1889, s: 1.0 },
      { kind: 'kelp', x: 0.3889, s: 0.9 },
      { kind: 'rock', x: 0.5889, s: 1.1 },
      { kind: 'coral', x: 0.6389, s: 0.8 },
      { kind: 'rock', x: 0.8333, s: 1.0 },
      { kind: 'kelp', x: 0.8778, s: 0.85 },
      { kind: 'coral', x: 1.0111, s: 0.8 }
    ],
    [
      { kind: 'rock', x: 0.0111, s: 0.9 },
      { kind: 'coral', x: 0.1444, s: 0.9 },
      { kind: 'seagrass', x: 0.1944, s: 0.8 },
      { kind: 'rock', x: 0.3167, s: 0.9 },
      { kind: 'coral', x: 0.4889, s: 0.9 },
      { kind: 'seagrass', x: 0.6422, s: 0.75 },
      { kind: 'rock', x: 0.6778, s: 0.9 },
      { kind: 'kelp', x: 0.8556, s: 0.85 },
      { kind: 'coral', x: 1.0333, s: 0.8 }
    ],
    [
      { kind: 'anemone', x: 0.0111, s: 0.9 },
      { kind: 'coral', x: 0.1222, s: 0.8 },
      { kind: 'seaFan', x: 0.1778, s: 0.9 },
      { kind: 'seagrass', x: 0.2889, s: 0.8 },
      { kind: 'coral', x: 0.3444, s: 0.9 },
      { kind: 'shell', x: 0.4611, s: 0.8 },
      { kind: 'coral', x: 0.5111, s: 0.9 },
      { kind: 'sponge', x: 0.6667, s: 0.9 },
      { kind: 'kelp', x: 0.8111, s: 0.85 },
      { kind: 'seagrass', x: 1.0111, s: 0.75 }
    ],
    [
      { kind: 'rock', x: 0.0222, s: 0.85 },
      { kind: 'coral', x: 0.1444, s: 0.85 },
      { kind: 'kelp', x: 0.2667, s: 0.8 },
      { kind: 'seagrass', x: 0.3556, s: 0.65 },
      { kind: 'rock', x: 0.3889, s: 0.85 },
      { kind: 'shell', x: 0.48, s: 0.7 },
      { kind: 'rock', x: 0.5111, s: 1.0 },
      { kind: 'coral', x: 0.6556, s: 0.9 },
      { kind: 'seagrass', x: 0.769, s: 0.65 },
      { kind: 'brain', x: 0.80, s: 0.85 },
      { kind: 'coral', x: 0.9167, s: 0.9 }
    ]
  ];

  function drawRockReef(ctx, x, baseY, w, h, seed, night) {
    var c1 = night ? '#2f4a60' : '#5f7f92';
    var c2 = night ? '#243c52' : '#4f6f82';
    var c3 = night ? '#3f5f74' : '#7f9fae';
    var cr = night ? '#4f6a7e' : '#a8c4c0';
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 1, w * 0.52, w * 0.05, 'rgba(10,40,60,.25)');
    ell(ctx, -w * 0.26, -h * 0.38, w * 0.26, h * 0.4, c2);
    ell(ctx, w * 0.24, -h * 0.32, w * 0.3, h * 0.36, c1);
    ell(ctx, -w * 0.02, -h * 0.58, w * 0.32, h * 0.46, c1);
    ell(ctx, w * 0.06, -h * 0.72, w * 0.18, h * 0.18, c3, -0.15);
    // Algues et coraux accroches
    ell(ctx, -w * 0.18, -h * 0.48, w * 0.14, h * 0.08, cr, -0.2);
    ell(ctx, w * 0.14, -h * 0.4, w * 0.12, h * 0.07, cr, 0.3);
    ell(ctx, 0, -h * 0.86, w * 0.1, h * 0.06, night ? '#6f5a82' : '#f29ab8');
    ell(ctx, -w * 0.14, -h * 0.66, w * 0.05, h * 0.04, night ? '#6f5a82' : '#f2c14a');
    // Petits trous et reliefs
    ell(ctx, w * 0.22, -h * 0.26, w * 0.08, h * 0.08, c2);
    ell(ctx, -w * 0.32, -h * 0.22, w * 0.07, h * 0.07, c2);
    ell(ctx, -w * 0.1, -h * 0.7, w * 0.07, h * 0.04, 'rgba(230,250,255,.22)', -0.3);
    ctx.restore();
  }

  function drawBranchCoral(ctx, x, baseY, w, h, t, seed, night) {
    var palette = night ? ['#5f4a7a', '#4a5f82', '#7a5a8a'] : ['#f07a5a', '#f2a03a', '#e86a9a', '#c98ae0'];
    var col = palette[(seed || 0) % palette.length];
    var colD = (seed || 0) % 2 ? '#a84a42' : '#a85a42';
    if (night) colD = '#3f3558';
    var sway = Math.sin(t * 1.0 + (seed || 0)) * h * 0.02;
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 1, w * 0.42, w * 0.05, 'rgba(10,40,60,.22)');
    ctx.strokeStyle = col;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    var branches = [
      { a: -0.35, len: 0.78, w: 0.16 },
      { a: 0.02, len: 1.0, w: 0.18 },
      { a: 0.38, len: 0.82, w: 0.15 },
      { a: -0.68, len: 0.56, w: 0.12 },
      { a: 0.7, len: 0.52, w: 0.12 }
    ];
    for (var i = 0; i < branches.length; i++) {
      var b = branches[i];
      var bx = Math.sin(b.a) * h * b.len * 0.85 + sway * b.len;
      var by = -Math.cos(b.a) * h * b.len;
      var mx = Math.sin(b.a) * h * b.len * 0.36 + sway * 0.5;
      var my = -Math.cos(b.a) * h * b.len * 0.5;
      ctx.strokeStyle = i % 2 ? col : colD;
      ctx.lineWidth = Math.max(4, w * b.w);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(mx * 0.4, my * 0.7, mx, my);
      ctx.quadraticCurveTo(mx + (bx - mx) * 0.5, my + (by - my) * 0.5, bx, by);
      ctx.stroke();
      // Petites ramifications
      ctx.lineWidth = Math.max(2.4, w * b.w * 0.55);
      ctx.beginPath();
      ctx.moveTo(mx, my);
      ctx.lineTo(mx + Math.sin(b.a + 0.8) * h * 0.22, my - Math.cos(b.a + 0.8) * h * 0.22);
      ctx.moveTo(mx + (bx - mx) * 0.5, my + (by - my) * 0.5);
      ctx.lineTo(bx + Math.sin(b.a - 0.7) * h * 0.15, by - Math.cos(b.a - 0.7) * h * 0.15);
      ctx.stroke();
      // Polypes clairs au bout
      ell(ctx, bx, by, Math.max(3, w * 0.09), Math.max(3, w * 0.09), night ? '#b8a8d8' : '#ffe0d0');
      ell(ctx, mx + Math.sin(b.a + 0.8) * h * 0.22, my - Math.cos(b.a + 0.8) * h * 0.22, Math.max(2.4, w * 0.07), Math.max(2.4, w * 0.07), night ? '#b8a8d8' : '#ffe8d8');
      ell(ctx, bx + Math.sin(b.a - 0.7) * h * 0.15, by - Math.cos(b.a - 0.7) * h * 0.15, Math.max(2.4, w * 0.07), Math.max(2.4, w * 0.07), night ? '#b8a8d8' : '#ffe8d8');
    }
    // Base plus epaisse
    ell(ctx, 0, -h * 0.06, w * 0.32, h * 0.08, colD);
    ctx.restore();
  }

  function drawBrainCoral(ctx, x, baseY, w, h, night) {
    var col = night ? '#3f5f5a' : '#8fb06a';
    var colD = night ? '#2f4a4a' : '#6f8f52';
    var colL = night ? '#4f7a6e' : '#b8c97a';
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 1, w * 0.48, w * 0.05, 'rgba(10,40,60,.22)');
    ell(ctx, 0, -h * 0.42, w * 0.46, h * 0.46, colD);
    ell(ctx, 0, -h * 0.48, w * 0.42, h * 0.42, col);
    ell(ctx, -w * 0.12, -h * 0.68, w * 0.2, h * 0.12, colL, -0.2);
    // Silons du cerveau de corail
    ctx.strokeStyle = night ? 'rgba(160,210,190,.28)' : 'rgba(70,110,55,.55)';
    ctx.lineWidth = Math.max(2, w * 0.024);
    ctx.lineCap = 'round';
    for (var i = 0; i < 5; i++) {
      var y = -h * (0.2 + i * 0.13);
      var ww = w * (0.36 - Math.abs(i - 2) * 0.045);
      ctx.beginPath();
      ctx.moveTo(-ww, y);
      ctx.bezierCurveTo(-ww * 0.4, y - h * 0.1, ww * 0.2, y + h * 0.1, ww, y - h * 0.02);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawSeaFan(ctx, x, baseY, w, h, t, seed, night) {
    var col = night ? '#5a4a82' : ((seed || 0) % 2 ? '#e87a9a' : '#c98ae0');
    var colL = night ? '#7a6aa2' : '#f7b0c8';
    var sway = Math.sin(t * 1.1 + (seed || 0)) * h * 0.025;
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 1, w * 0.36, w * 0.045, 'rgba(10,40,60,.2)');
    ctx.strokeStyle = col;
    ctx.lineCap = 'round';
    var fans = [
      { a: -0.55, len: 0.82 }, { a: -0.2, len: 0.98 }, { a: 0.12, len: 0.92 }, { a: 0.48, len: 0.76 }
    ];
    for (var i = 0; i < fans.length; i++) {
      var f = fans[i];
      var ex = Math.sin(f.a) * h * f.len + sway;
      var ey = -Math.cos(f.a) * h * f.len;
      ctx.lineWidth = Math.max(3, w * 0.08);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(Math.sin(f.a) * h * 0.28 + sway * 0.3, -h * 0.34, ex, ey);
      ctx.stroke();
      ctx.lineWidth = Math.max(1.6, w * 0.035);
      for (var b = 1; b <= 3; b++) {
        var k = b / 4;
        var bx = Math.sin(f.a) * h * f.len * k + sway * (0.5 + k * 0.4);
        var by = -Math.cos(f.a) * h * f.len * k;
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + Math.cos(f.a + 0.7) * h * 0.15 * k, by + Math.sin(f.a + 0.7) * h * 0.15 * k);
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + Math.cos(f.a - 0.7) * h * 0.15 * k, by + Math.sin(f.a - 0.7) * h * 0.15 * k);
        ctx.stroke();
      }
      ell(ctx, ex, ey, Math.max(2.4, w * 0.06), Math.max(2.4, w * 0.06), colL);
    }
    ell(ctx, 0, -h * 0.05, w * 0.24, h * 0.07, col);
    ctx.restore();
  }

  function drawSponge(ctx, x, baseY, w, h, t, seed, night) {
    var cols = night ? ['#5f4f7a', '#4a5f82', '#6f5a82'] : ['#f2c14a', '#c98ae0', '#f2a03a'];
    var dark = night ? '#2c2440' : '#6f5a3a';
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 1, w * 0.44, w * 0.05, 'rgba(10,40,60,.22)');
    var tubes = [
      { dx: -0.26, hh: 0.62, w: 0.24 },
      { dx: 0.02, hh: 1.0, w: 0.28 },
      { dx: 0.28, hh: 0.72, w: 0.23 },
      { dx: -0.08, hh: 0.46, w: 0.2 }
    ];
    for (var i = 0; i < tubes.length; i++) {
      var tb = tubes[i];
      var tx = tb.dx * w;
      var th = h * tb.hh;
      var tw = w * tb.w;
      var sway = Math.sin(t * 1.2 + i + (seed || 0)) * h * 0.014;
      rr(ctx, tx - tw / 2 + sway * 0.4, -th, tw, th, tw * 0.32, cols[i % cols.length]);
      ell(ctx, tx + sway * 0.4, -th, tw * 0.5, tw * 0.2, cols[(i + 1) % cols.length]);
      ell(ctx, tx + sway * 0.4, -th, tw * 0.3, tw * 0.12, dark);
      ell(ctx, tx - tw * 0.18 + sway * 0.4, -th * 0.6, tw * 0.12, th * 0.25, 'rgba(255,255,255,.22)', -0.1);
    }
    ctx.restore();
  }

  function drawAnemone(ctx, x, baseY, w, h, t, seed, night) {
    var col = night ? '#6f5290' : '#f29ab8';
    var colL = night ? '#9a7ab8' : '#f7c6dd';
    var colD = night ? '#4f3a70' : '#d96a94';
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 1, w * 0.42, w * 0.045, 'rgba(10,40,60,.2)');
    ell(ctx, 0, -h * 0.1, w * 0.32, h * 0.14, colD);
    ctx.lineCap = 'round';
    for (var i = 0; i < 9; i++) {
      var f = (i - 4) / 4;
      var sway = Math.sin(t * 1.8 + i * 0.7 + (seed || 0)) * w * 0.06;
      var len = h * (0.68 + 0.14 * Math.cos(f * 1.6));
      var tipX = f * w * 0.5 + sway;
      var tipY = -h * 0.14 - len;
      ctx.strokeStyle = i % 2 ? col : colL;
      ctx.lineWidth = Math.max(4, w * 0.075);
      ctx.beginPath();
      ctx.moveTo(f * w * 0.2, -h * 0.14);
      ctx.quadraticCurveTo(f * w * 0.34 + sway * 0.3, -h * 0.14 - len * 0.55, tipX, tipY);
      ctx.stroke();
      ell(ctx, tipX, tipY, Math.max(3.4, w * 0.06), Math.max(3.4, w * 0.06), night ? '#c9a8e8' : '#ffe0ee');
    }
    ctx.restore();
  }

  function drawKelpRow(ctx, x, baseY, h, t, seed, night) {
    var col = night ? '#1f4a48' : '#2f7a55';
    var colL = night ? '#2f5f5a' : '#4f9a62';
    var count = 3;
    for (var i = 0; i < count; i++) {
      var dx = (i - 1) * h * 0.11;
      var hh = h * (0.82 + 0.18 * Math.cos(i * 1.4 + (seed || 0)));
      SC.draw.kelp(ctx, x + dx, baseY, hh, t, (seed || 0) + i * 1.4, i % 2 ? col : colL);
      // Petites feuilles supplementaires
      ell(ctx, x + dx + Math.sin(t + i) * h * 0.05, baseY - hh * (0.55 + i * 0.08), h * 0.09, h * 0.028, i % 2 ? colL : col, 0.5);
    }
  }

  function drawSeaGrassRow(ctx, x, baseY, h, t, seed, night) {
    var cols = night ? ['#2f5a58', '#3a6a62', '#254a4c'] : ['#3f9a5a', '#5fb06a', '#2f7f4a'];
    ctx.save();
    ctx.translate(x, baseY);
    ctx.lineCap = 'round';
    for (var i = 0; i < 7; i++) {
      var f = (i - 3) / 3;
      var bh = h * (0.7 + 0.3 * Math.sin(i * 1.7 + (seed || 0)));
      var sway = Math.sin(t * 1.3 + i * 0.7 + (seed || 0)) * h * 0.09;
      ctx.strokeStyle = cols[i % cols.length];
      ctx.lineWidth = Math.max(2, h * 0.035);
      ctx.beginPath();
      ctx.moveTo(f * h * 0.08, 0);
      ctx.quadraticCurveTo(f * h * 0.16 + sway * 0.4, -bh * 0.6, f * h * 0.22 + sway, -bh);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawShell(ctx, x, baseY, w, night) {
    var col = night ? '#7a7890' : '#f2d9c0';
    var colD = night ? '#5f5f78' : '#d9b090';
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 1, w * 0.44, w * 0.05, 'rgba(10,40,60,.22)');
    ell(ctx, 0, -w * 0.2, w * 0.36, w * 0.28, colD);
    ell(ctx, 0, -w * 0.24, w * 0.32, w * 0.25, col);
    ctx.strokeStyle = 'rgba(140,100,80,.4)';
    ctx.lineWidth = Math.max(1.4, w * 0.03);
    for (var i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(0, -w * 0.02);
      ctx.lineTo(i * w * 0.12, -w * 0.46);
      ctx.stroke();
    }
    ell(ctx, -w * 0.1, -w * 0.32, w * 0.08, w * 0.04, 'rgba(255,255,255,.4)', -0.3);
    ctx.restore();
  }

  function rowCover(ctx, env, t, rowIndex, row) {
    var W = env.W, H = env.H, bs = env.baseScale;
    var px = env.panX || 0;
    var night = !!env.night;
    var panK = row.panK !== undefined ? row.panK : 0.012;
    var shift = -px * W * panK;
    var baseY = [0.87, 0.89, 0.92, 0.955][rowIndex] * H;
    var list = rowDecor[rowIndex] || [];
    var rockW = [H * 0.12, H * 0.11, H * 0.085, H * 0.065][rowIndex] || H * 0.09;
    var rockH = [H * 0.17, H * 0.15, H * 0.10, H * 0.07][rowIndex] || H * 0.11;
    var coralH = [H * 0.17, H * 0.15, H * 0.115, H * 0.09][rowIndex] || H * 0.12;
    var coralW = [H * 0.085, H * 0.08, H * 0.07, H * 0.06][rowIndex] || H * 0.07;
    var kelpH = [H * 0.25, H * 0.21, H * 0.16, H * 0.115][rowIndex] || H * 0.17;
    var grassH = [H * 0.10, H * 0.085, H * 0.07, H * 0.055][rowIndex] || H * 0.07;
    var fanH = [H * 0.14, H * 0.13, H * 0.105, H * 0.08][rowIndex] || H * 0.11;
    var fanW = [H * 0.085, H * 0.08, H * 0.07, H * 0.055][rowIndex] || H * 0.07;
    var spongeH = [H * 0.10, H * 0.095, H * 0.085, H * 0.065][rowIndex] || H * 0.08;
    var spongeW = [H * 0.065, H * 0.06, H * 0.05, H * 0.04][rowIndex] || H * 0.05;
    var anemH = [H * 0.11, H * 0.10, H * 0.085, H * 0.07][rowIndex] || H * 0.08;
    var anemW = [H * 0.08, H * 0.075, H * 0.065, H * 0.055][rowIndex] || H * 0.065;
    var brainH = [H * 0.10, H * 0.09, H * 0.075, H * 0.06][rowIndex] || H * 0.07;
    var brainW = [H * 0.09, H * 0.085, H * 0.07, H * 0.055][rowIndex] || H * 0.065;
    var shellW = [H * 0.05, H * 0.045, H * 0.04, H * 0.035][rowIndex] || H * 0.04;

    for (var i = 0; i < list.length; i++) {
      var it = list[i];
      var x = W * (0.05 + 0.9 * it.x) + shift;
      if (it.kind === 'rock') {
        drawRockReef(ctx, x, baseY, rockW * it.s, rockH * it.s, i + rowIndex, night);
      } else if (it.kind === 'coral') {
        drawBranchCoral(ctx, x, baseY, coralW * it.s, coralH * it.s, t, i * 1.9 + rowIndex, night);
      } else if (it.kind === 'kelp') {
        drawKelpRow(ctx, x, baseY, kelpH * it.s, t, i * 1.3 + rowIndex, night);
      } else if (it.kind === 'seagrass') {
        drawSeaGrassRow(ctx, x, baseY, grassH * it.s, t, i * 1.7 + rowIndex, night);
      } else if (it.kind === 'seaFan') {
        drawSeaFan(ctx, x, baseY, fanW * it.s, fanH * it.s, t, i + rowIndex, night);
      } else if (it.kind === 'sponge') {
        drawSponge(ctx, x, baseY, spongeW * it.s, spongeH * it.s, t, i + rowIndex, night);
      } else if (it.kind === 'anemone') {
        drawAnemone(ctx, x, baseY, anemW * it.s, anemH * it.s, t, i + rowIndex, night);
      } else if (it.kind === 'brain') {
        drawBrainCoral(ctx, x, baseY, brainW * it.s, brainH * it.s, night);
      } else if (it.kind === 'shell') {
        drawShell(ctx, x, baseY, shellW * it.s, night);
      }
    }
  }

  function drawTinyFishSchool(ctx, school, W, H, t, night) {
    var cx = ((school.x + t * school.sp * school.dir) % 1.2 + 0.2) % 1.2;
    var baseX = (cx - 0.1) * W;
    var baseY = school.y * H + Math.sin(t * 0.4 + school.y * 10) * 8;
    var col = night ? 'rgba(150,190,220,.35)' : 'rgba(40,105,135,.5)';
    for (var i = 0; i < school.fish.length; i++) {
      var f = school.fish[i];
      var fx = baseX + f.dx + Math.sin(t * 0.8 + f.p) * 4;
      var fy = baseY + f.dy + Math.cos(t * 0.7 + f.p) * 3;
      if (fx < -40 || fx > W + 40) continue;
      ell(ctx, fx, fy, 6.4 * f.s, 2.6 * f.s, col);
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(fx - 5 * f.s, fy);
      ctx.lineTo(fx - 10 * f.s, fy - 3.6 * f.s);
      ctx.lineTo(fx - 10 * f.s, fy + 3.6 * f.s);
      ctx.closePath();
      ctx.fill();
    }
  }

  function drawSandFloor(ctx, W, H, t, night) {
    var y0 = H * 0.865;
    var g = ctx.createLinearGradient(0, y0, 0, H);
    if (night) {
      g.addColorStop(0, '#3f5f78');
      g.addColorStop(0.4, '#33526a');
      g.addColorStop(1, '#243e56');
    } else {
      g.addColorStop(0, '#c9d8c4');
      g.addColorStop(0.4, '#a8c4b8');
      g.addColorStop(1, '#7f9fa8');
    }
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-20, y0 + H * 0.02);
    ctx.bezierCurveTo(W * 0.2, y0 - H * 0.008, W * 0.4, y0 + H * 0.018, W * 0.6, y0 + H * 0.004);
    ctx.bezierCurveTo(W * 0.8, y0 - H * 0.006, W * 0.9, y0 + H * 0.015, W + 20, y0);
    ctx.lineTo(W + 20, H + 4);
    ctx.lineTo(-20, H + 4);
    ctx.closePath();
    ctx.fill();
    // Ondes de lumiere sur le sable
    for (var i = 0; i < sandRipples.length; i++) {
      var rp = sandRipples[i];
      var rx = ((rp.x + t * 0.002 * rp.v) % 1.08 - 0.04) * W;
      var rw = rp.w * W;
      ctx.strokeStyle = night ? 'rgba(170,210,235,.16)' : 'rgba(245,255,240,.4)';
      ctx.lineWidth = Math.max(1, 1.4);
      ctx.beginPath();
      ctx.moveTo(rx - rw, rp.y * H);
      ctx.quadraticCurveTo(rx, rp.y * H - 3, rx + rw, rp.y * H + 1);
      ctx.stroke();
    }
    // Galets et petits coquillages
    for (var p = 0; p < pebbles.length; p++) {
      var pb = pebbles[p];
      var px = pb.x * W;
      var py = pb.y * H;
      var pc = pb.c < 0.5 ? (night ? '#4f6a80' : '#8fa8a0') : (night ? '#5f7a8e' : '#b8c8b0');
      ell(ctx, px, py, 5.4 * pb.s, 2.4 * pb.s, pc);
      ell(ctx, px - 1, py - 0.8, 2.4 * pb.s, 0.9 * pb.s, 'rgba(240,250,245,.35)');
    }
    // Petites etoiles de mer decoratives
    ell(ctx, W * 0.33, H * 0.905, 5, 2.4, night ? '#7a4a5a' : '#e88a5a', 0.2);
    ell(ctx, W * 0.67, H * 0.885, 4.4, 2, night ? '#7a4a5a' : '#f2a03a', -0.3);
    ell(ctx, W * 0.12, H * 0.93, 4, 2, night ? '#5a6a80' : '#c9b8a0');
  }

  function backdrop(ctx, env, t) {
    var W = env.W, H = env.H;
    var px = env.panX || 0;
    var night = !!env.night;

    // Eau turquoise vers bleu profond
    var wg = ctx.createLinearGradient(0, 0, 0, H);
    if (night) {
      wg.addColorStop(0, '#0f3a58');
      wg.addColorStop(0.35, '#0a2a46');
      wg.addColorStop(0.75, '#071d34');
      wg.addColorStop(1, '#051524');
    } else {
      wg.addColorStop(0, '#8fe0dc');
      wg.addColorStop(0.18, '#4fbfc8');
      wg.addColorStop(0.5, '#2f8fae');
      wg.addColorStop(0.82, '#1f6a90');
      wg.addColorStop(1, '#185478');
    }
    ctx.fillStyle = wg;
    ctx.fillRect(-20, 0, W + 40, H);

    // Surface et lumiere du soleil
    var sx = W * 0.52 - px * W * 0.002;
    var sg = ctx.createRadialGradient(sx, 0, 10, sx, 0, H * 0.55);
    if (night) {
      sg.addColorStop(0, 'rgba(180,220,245,.2)');
      sg.addColorStop(1, 'rgba(180,220,245,0)');
    } else {
      sg.addColorStop(0, 'rgba(245,255,240,.7)');
      sg.addColorStop(0.5, 'rgba(200,245,240,.2)');
      sg.addColorStop(1, 'rgba(200,245,240,0)');
    }
    ctx.fillStyle = sg;
    ctx.fillRect(-20, 0, W + 40, H * 0.6);
    // Vagues de surface vues d'en dessous
    ctx.strokeStyle = night ? 'rgba(180,220,245,.2)' : 'rgba(245,255,250,.55)';
    ctx.lineWidth = Math.max(2, 3 * env.baseScale);
    for (var s = 0; s < 4; s++) {
      var sy = H * (0.025 + s * 0.024);
      ctx.beginPath();
      for (var x = -20; x <= W + 20; x += 40) {
        var yy = sy + Math.sin(x * 0.018 + t * (0.7 + s * 0.2) + s * 1.3) * 6;
        if (x === -20) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
      }
      ctx.stroke();
    }

    // Bancs de petits poissons lointains
    for (var sc = 0; sc < schools.length; sc++) {
      drawTinyFishSchool(ctx, schools[sc], W, H, t, night);
    }

    // Silhouettes de recifs lointains
    ctx.save();
    ctx.translate(-px * W * 0.004, 0);
    var sil = night ? '#123a54' : '#2f7f98';
    var sil2 = night ? '#0f334c' : '#3f8fa6';
    for (var fr = 0; fr < farReef.length; fr++) {
      var rf = farReef[fr];
      var rx = rf.x * W * 1.06 - W * 0.03;
      var rw = rf.w * W;
      var rh = rf.h * H;
      var baseY = H * 0.872;
      ell(ctx, rx, baseY - rh * 0.5, rw * 0.62, rh * 0.55, fr % 2 ? sil : sil2);
      ell(ctx, rx - rw * 0.3, baseY - rh * 0.28, rw * 0.36, rh * 0.3, sil);
      ell(ctx, rx + rw * 0.32, baseY - rh * 0.34, rw * 0.35, rh * 0.34, sil2);
      // Petites branches de corail en silhouette
      ctx.strokeStyle = fr % 2 ? sil : sil2;
      ctx.lineWidth = Math.max(2, rw * 0.03);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(rx + rw * 0.1, baseY - rh * 0.7);
      ctx.lineTo(rx + rw * 0.16, baseY - rh * 1.02);
      ctx.moveTo(rx + rw * 0.02, baseY - rh * 0.62);
      ctx.lineTo(rx - rw * 0.04, baseY - rh * 0.9);
      ctx.stroke();
    }
    ctx.restore();

    // Fond sableux
    drawSandFloor(ctx, W, H, t, night);

    // Brume aquatique lointaine
    var haze = ctx.createLinearGradient(0, H * 0.55, 0, H * 0.86);
    if (night) {
      haze.addColorStop(0, 'rgba(20,60,90,0)');
      haze.addColorStop(0.5, 'rgba(20,60,90,.18)');
      haze.addColorStop(1, 'rgba(20,60,90,0)');
    } else {
      haze.addColorStop(0, 'rgba(190,240,240,0)');
      haze.addColorStop(0.5, 'rgba(190,240,240,.22)');
      haze.addColorStop(1, 'rgba(190,240,240,0)');
    }
    ctx.fillStyle = haze;
    ctx.fillRect(-20, H * 0.55, W + 40, H * 0.32);
  }

  function drawFgCoral(ctx, x, y, w, h, t, flip, night) {
    var col = night ? '#0f2a3a' : '#0f3a4a';
    var colD = night ? '#0a1e2c' : '#0b2a38';
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(flip, 1);
    var sway = Math.sin(t * 0.8) * h * 0.012;
    var branches = [
      { a: -0.6, l: 0.8 }, { a: -0.2, l: 1.0 }, { a: 0.22, l: 0.88 }, { a: 0.62, l: 0.65 }
    ];
    for (var i = 0; i < branches.length; i++) {
      var b = branches[i];
      var ex = Math.sin(b.a) * h * b.l + sway;
      var ey = -Math.cos(b.a) * h * b.l;
      ctx.strokeStyle = i % 2 ? col : colD;
      ctx.lineWidth = Math.max(6, w * 0.16);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(Math.sin(b.a) * h * 0.35, -h * 0.4, ex, ey);
      ctx.stroke();
      ctx.lineWidth = Math.max(3, w * 0.1);
      ctx.beginPath();
      ctx.moveTo(ex * 0.55, ey * 0.55);
      ctx.lineTo(ex * 0.7 + Math.cos(b.a + 0.8) * h * 0.24, ey * 0.7 + Math.sin(b.a + 0.8) * h * 0.24);
      ctx.stroke();
      ell(ctx, ex, ey, Math.max(4, w * 0.09), Math.max(4, w * 0.09), night ? '#1f4a5a' : '#1f5a68');
    }
    ctx.restore();
  }

  function drawFgKelp(ctx, x, y, h, t, phase, night) {
    SC.draw.kelp(ctx, x, y, h, t, phase, night ? '#082430' : '#0b3444');
    SC.draw.kelp(ctx, x + h * 0.09, y, h * 0.82, t, phase + 1.4, night ? '#0a2c38' : '#0f3f50');
  }

  function foreground(ctx, env, t) {
    var W = env.W, H = env.H;
    var px = env.panX || 0;
    var night = !!env.night;
    var shift = -px * W * 0.045;

    ctx.save();
    ctx.translate(shift, 0);
    // Algues sombres dans les coins
    drawFgKelp(ctx, W * 0.015, H + 8, H * 0.25, t, 0.4, night);
    drawFgKelp(ctx, W * 0.975, H + 8, H * 0.27, t, 2.2, night);
    // Coraux sombres dans les coins
    drawFgCoral(ctx, -W * 0.02, H + 6, W * 0.10, H * 0.22, t, 1, night);
    drawFgCoral(ctx, W * 1.02, H + 6, W * 0.11, H * 0.24, t, -1, night);
    // Petits coraux sombres en bas
    drawFgCoral(ctx, W * 0.13, H + 8, W * 0.045, H * 0.10, t, 1, night);
    drawFgCoral(ctx, W * 0.87, H + 8, W * 0.045, H * 0.10, t, -1, night);

    // Banc de sable au premier plan
    var fg = ctx.createLinearGradient(0, H * 0.975, 0, H);
    if (night) {
      fg.addColorStop(0, 'rgba(30,58,82,.6)');
      fg.addColorStop(1, 'rgba(18,38,58,.86)');
    } else {
      fg.addColorStop(0, 'rgba(150,180,168,.55)');
      fg.addColorStop(1, 'rgba(110,140,145,.8)');
    }
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.moveTo(-20, H * 0.985);
    ctx.quadraticCurveTo(W * 0.25, H * 0.965, W * 0.5, H * 0.978);
    ctx.quadraticCurveTo(W * 0.76, H * 0.992, W + 20, H * 0.972);
    ctx.lineTo(W + 20, H + 4);
    ctx.lineTo(-20, H + 4);
    ctx.closePath();
    ctx.fill();

    // Petit poisson argentee qui passe au premier plan
    var fx = ((t * 0.025) % 1.2 - 0.1) * W;
    ell(ctx, fx, H * 0.61, 13, 4.6, night ? 'rgba(160,200,225,.35)' : 'rgba(225,245,250,.45)', 0.05);
    ctx.fillStyle = night ? 'rgba(160,200,225,.3)' : 'rgba(225,245,250,.4)';
    ctx.beginPath();
    ctx.moveTo(fx - 10, H * 0.61);
    ctx.lineTo(fx - 21, H * 0.61 - 7);
    ctx.lineTo(fx - 21, H * 0.61 + 7);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Vignette aquatique
    var g = ctx.createLinearGradient(0, H * 0.08, 0, H);
    if (night) {
      g.addColorStop(0, 'rgba(4,16,34,0)');
      g.addColorStop(0.55, 'rgba(4,16,34,.2)');
      g.addColorStop(1, 'rgba(4,16,34,.42)');
    } else {
      g.addColorStop(0, 'rgba(8,50,80,0)');
      g.addColorStop(0.55, 'rgba(8,50,80,.08)');
      g.addColorStop(1, 'rgba(8,50,80,.26)');
    }
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }

  SC.registerScene({
    id: 'ocean',
    name: 'Océan',
    tagline: "Récif corallien, sable clair, kelp ondulant et poissons colorés : les habitants du lagon sortent quand le calme s'installe.",
    aquatic: true,
    noFlowers: true,
    rows: [
      { y: 0.70, scale: 0.50, panK: 0.009 },
      { y: 0.765, scale: 0.66, panK: 0.015 },
      { y: 0.85, scale: 0.93, panK: 0.024 },
      { y: 0.95, scale: 1.18, panK: 0.035 }
    ],
    backdrop: backdrop,
    foreground: foreground,
    rowCover: rowCover,
    particles: [
      { type: 'plankton', count: 24, seed: 1101, color: '#c8fff4', color2: '#e8fff8', size: 2.2, opacity: 0.55, speed: 0.6 },
      { type: 'motes', count: 16, seed: 1102, color: '#fff6c8', size: 2.0, opacity: 0.4, speed: 0.5 }
    ],
    animals: SC.oceanAnimals || []
  });
})(window.SC);
