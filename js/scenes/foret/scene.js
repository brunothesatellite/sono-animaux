(function (SC) {
  'use strict';
  var ell = SC.ell, rr = SC.rr;

  var grass = (function () {
    var r = SC.rng(421);
    return Array.from({ length: 36 }, function () {
      return { x: r(), y: 0.71 + r() * 0.28, s: 0.5 + r() * 0.8, p: r() * 6.28 };
    });
  })();

  var tall = (function () {
    var r = SC.rng(477);
    return Array.from({ length: 22 }, function () {
      return { x: r(), s: 0.7 + r() * 0.6, p: r() * 6.28 };
    });
  })();

  var stars = (function () {
    var r = SC.rng(425);
    return Array.from({ length: 46 }, function () {
      return { x: r(), y: r() * 0.5, s: 0.6 + r() * 1.4, p: r() * 6.28, v: 0.5 + r() * 1.6 };
    });
  })();

  var fireflies = (function () {
    var r = SC.rng(431);
    return Array.from({ length: 18 }, function () {
      return { x: r(), y: 0.55 + r() * 0.4, s: 0.6 + r(), p: r() * 6.28, v: 0.4 + r() * 0.8 };
    });
  })();

  var motes = (function () {
    var r = SC.rng(451);
    return Array.from({ length: 14 }, function () {
      return { x: r(), y: 0.4 + r() * 0.5, s: 0.5 + r(), p: r() * 6.28 };
    });
  })();

  var leaves = (function () {
    var r = SC.rng(461);
    var cols = ['#8a6a3a', '#a67a3f', '#6f7a3a', '#b08545', '#5f6b38'];
    return Array.from({ length: 34 }, function () {
      return { x: r(), y: 0.72 + r() * 0.26, s: 0.6 + r() * 0.8, c: cols[Math.floor(r() * cols.length)], a: r() * 3.14 };
    });
  })();

  var farTrunks = [
    { x: 0.04, w: 0.030, h: 0.66 }, { x: 0.105, w: 0.018, h: 0.64 },
    { x: 0.19, w: 0.024, h: 0.67 }, { x: 0.275, w: 0.016, h: 0.63 },
    { x: 0.36, w: 0.028, h: 0.68 }, { x: 0.45, w: 0.019, h: 0.64 },
    { x: 0.54, w: 0.026, h: 0.66 }, { x: 0.635, w: 0.017, h: 0.63 },
    { x: 0.72, w: 0.022, h: 0.65 }, { x: 0.81, w: 0.028, h: 0.68 },
    { x: 0.895, w: 0.019, h: 0.64 }, { x: 0.965, w: 0.026, h: 0.67 }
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

  function drawTreeTrunk(ctx, x, y, w, h, night) {
    var bark = night ? '#3b3a34' : '#6a5136';
    var barkD = night ? '#2c2b27' : '#523d29';
    var moss = night ? '#3f5a3a' : '#6a8a48';
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 0, w * 0.72, w * 0.12, 'rgba(30,40,20,.22)');
    ctx.fillStyle = bark;
    ctx.beginPath();
    ctx.moveTo(-w * 0.62, 0);
    ctx.quadraticCurveTo(-w * 0.42, -w * 0.5, -w * 0.38, -h * 0.4);
    ctx.lineTo(-w * 0.34, -h);
    ctx.lineTo(w * 0.34, -h);
    ctx.lineTo(w * 0.38, -h * 0.4);
    ctx.quadraticCurveTo(w * 0.42, -w * 0.5, w * 0.62, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = barkD;
    ctx.beginPath();
    ctx.moveTo(w * 0.06, 0);
    ctx.lineTo(w * 0.06, -h);
    ctx.lineTo(w * 0.34, -h);
    ctx.lineTo(w * 0.38, -h * 0.4);
    ctx.quadraticCurveTo(w * 0.42, -w * 0.5, w * 0.62, 0);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(40,28,16,.35)';
    ctx.lineWidth = Math.max(1.5, w * 0.035);
    ctx.lineCap = 'round';
    for (var i = 0; i < 3; i++) {
      var lx = (-0.22 + i * 0.22) * w;
      ctx.beginPath();
      ctx.moveTo(lx, -h * 0.92);
      ctx.quadraticCurveTo(lx + w * 0.06, -h * 0.55, lx - w * 0.02, -h * 0.18);
      ctx.stroke();
    }
    ell(ctx, -w * 0.16, -w * 0.1, w * 0.34, w * 0.12, moss);
    ell(ctx, w * 0.22, -w * 0.06, w * 0.26, w * 0.09, moss);
    ell(ctx, -w * 0.33, -h * 0.42, w * 0.1, h * 0.12, moss, -0.15);
    ell(ctx, -w * 0.65, -w * 0.14, w * 0.1, w * 0.06, '#c94b3a');
    ell(ctx, -w * 0.65, -w * 0.1, w * 0.04, w * 0.07, '#f2e6d8');
    ctx.restore();
  }

  function drawFern(ctx, x, y, w, h, t, seed) {
    ctx.save();
    ctx.translate(x, y);
    var n = 5;
    for (var i = 0; i < n; i++) {
      var f = (i - (n - 1) / 2) / ((n - 1) / 2);
      var sway = Math.sin(t * 1.1 + (seed || 0) + i * 0.5) * h * 0.04;
      var tipX = f * w * 0.55 + sway;
      var tipY = -h * (1 - Math.abs(f) * 0.32);
      var cx = f * w * 0.22;
      var cy = -h * 0.95;
      ctx.strokeStyle = '#3f6b3a';
      ctx.lineWidth = Math.max(1.4, h * 0.03);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(f * w * 0.1, 0);
      ctx.quadraticCurveTo(cx, cy, tipX, tipY);
      ctx.stroke();
      for (var k = 1; k <= 6; k++) {
        var p = k / 7;
        var px = (1 - p) * (1 - p) * f * w * 0.1 + 2 * (1 - p) * p * cx + p * p * tipX;
        var py = (1 - p) * (1 - p) * 0 + 2 * (1 - p) * p * cy + p * p * tipY;
        var side = k % 2 ? 1 : -1;
        ell(ctx, px + side * h * 0.045, py, h * 0.065, h * 0.022, k % 3 ? '#4f8246' : '#5f964f', side * 0.5 + f * 0.3);
      }
    }
    ctx.restore();
  }

  function drawBush(ctx, x, y, w, t, seed) {
    var sway = Math.sin(t * 1.0 + (seed || 0)) * w * 0.008;
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 0, w * 0.52, w * 0.08, 'rgba(25,40,20,.22)');
    ell(ctx, -w * 0.22 + sway, -w * 0.2, w * 0.28, w * 0.22, '#38552f');
    ell(ctx, w * 0.22 + sway, -w * 0.22, w * 0.3, w * 0.24, '#314c2b');
    ell(ctx, sway, -w * 0.34, w * 0.34, w * 0.27, '#446538');
    ell(ctx, -w * 0.08 + sway, -w * 0.42, w * 0.2, w * 0.15, '#58804a');
    ell(ctx, w * 0.18 + sway, -w * 0.36, w * 0.17, w * 0.13, '#4f7643');
    for (var i = 0; i < 4; i++) {
      var fx = (-0.24 + i * 0.16) * w + sway;
      var fy = -(0.26 + (i % 2) * 0.1) * w;
      ell(ctx, fx, fy, w * 0.02, w * 0.02, i % 2 ? '#d94b3a' : '#e86a4a');
    }
    ctx.restore();
  }

  function drawMush(ctx, x, y, w) {
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 0, w * 0.5, w * 0.06, 'rgba(25,40,20,.2)');
    var mk = function (dx, sc, cap) {
      var sw = w * 0.12 * sc;
      rr(ctx, dx - sw / 2, -w * 0.5 * sc, sw, w * 0.5 * sc, sw / 2, '#f2e6d2');
      var capW = w * 0.32 * sc;
      ell(ctx, dx, -w * 0.5 * sc, capW, capW * 0.62, cap);
      ell(ctx, dx - capW * 0.2, -w * 0.62 * sc, capW * 0.22, capW * 0.14, 'rgba(255,255,255,.35)', -0.3);
      var dots = [[-0.45, -0.12], [0.1, -0.26], [0.45, -0.05], [-0.1, 0.02]];
      for (var i = 0; i < dots.length; i++) {
        ell(ctx, dx + dots[i][0] * capW, -w * 0.5 * sc + dots[i][1] * capW * 0.6, capW * 0.1, capW * 0.08, '#f8f2e4');
      }
    };
    mk(-w * 0.16, 0.75, '#c9773a');
    mk(w * 0.14, 1.05, '#c94b3a');
    ell(ctx, -w * 0.32, -w * 0.03, w * 0.1, w * 0.05, 'rgba(104,140,72,.8)');
    ctx.restore();
  }

  function drawBurrow(ctx, x, y, w) {
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 0, w * 0.52, w * 0.08, 'rgba(25,35,15,.22)');
    ctx.fillStyle = '#7a6044';
    ctx.beginPath();
    ctx.moveTo(-w * 0.46, 0);
    ctx.quadraticCurveTo(-w * 0.3, -w * 0.3, 0, -w * 0.32);
    ctx.quadraticCurveTo(w * 0.3, -w * 0.3, w * 0.46, 0);
    ctx.closePath();
    ctx.fill();
    ell(ctx, 0, -w * 0.14, w * 0.24, w * 0.15, '#8a6c4c');
    ell(ctx, w * 0.02, -w * 0.12, w * 0.19, w * 0.13, '#241910');
    ell(ctx, -w * 0.3, -w * 0.03, w * 0.06, w * 0.035, '#a08a68');
    ell(ctx, w * 0.32, -w * 0.04, w * 0.05, w * 0.03, '#a08a68');
    ell(ctx, -w * 0.2, -w * 0.24, w * 0.12, w * 0.05, 'rgba(104,140,72,.75)');
    ctx.restore();
  }

  function drawStump(ctx, x, y, w) {
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 0, w * 0.55, w * 0.07, 'rgba(25,40,20,.22)');
    rr(ctx, -w * 0.36, -w * 0.5, w * 0.72, w * 0.5, w * 0.04, '#6f563a');
    rr(ctx, w * 0.08, -w * 0.5, w * 0.28, w * 0.5, w * 0.03, '#5a452e');
    ell(ctx, 0, -w * 0.5, w * 0.36, w * 0.13, '#c9a36a');
    ell(ctx, 0, -w * 0.5, w * 0.28, w * 0.1, '#b08a52');
    ctx.strokeStyle = 'rgba(110,80,44,.6)';
    ctx.lineWidth = Math.max(1.2, w * 0.02);
    for (var i = 1; i <= 2; i++) {
      ctx.beginPath();
      ctx.ellipse(0, -w * 0.5, w * 0.14 * i, w * 0.05 * i, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ell(ctx, -w * 0.18, -w * 0.08, w * 0.26, w * 0.1, 'rgba(104,140,72,.8)');
    ell(ctx, -w * 0.44, -w * 0.04, w * 0.14, w * 0.06, 'rgba(104,140,72,.7)');
    ctx.restore();
  }

  function drawLog(ctx, x, y, w) {
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 0, w * 0.5, w * 0.055, 'rgba(25,40,20,.22)');
    rr(ctx, -w * 0.5, -w * 0.3, w * 0.92, w * 0.3, w * 0.13, '#6f563a');
    ctx.strokeStyle = 'rgba(40,28,16,.35)';
    ctx.lineWidth = Math.max(1.5, w * 0.014);
    ctx.lineCap = 'round';
    for (var i = 0; i < 4; i++) {
      var ly = -w * (0.24 - i * 0.055);
      ctx.beginPath();
      ctx.moveTo(-w * 0.4, ly);
      ctx.quadraticCurveTo(-w * 0.05, ly + w * 0.02, w * 0.3, ly);
      ctx.stroke();
    }
    ell(ctx, w * 0.42, -w * 0.15, w * 0.1, w * 0.15, '#5a452e');
    ell(ctx, w * 0.42, -w * 0.15, w * 0.065, w * 0.11, '#241a12');
    ell(ctx, -w * 0.14, -w * 0.31, w * 0.3, w * 0.055, 'rgba(104,140,72,.85)');
    ell(ctx, -w * 0.42, -w * 0.26, w * 0.1, w * 0.045, 'rgba(104,140,72,.7)');
    ell(ctx, w * 0.06, -w * 0.34, w * 0.05, w * 0.03, '#c94b3a');
    ell(ctx, w * 0.06, -w * 0.32, w * 0.018, w * 0.035, '#f2e6d2');
    ctx.restore();
  }

  function drawRockMoss(ctx, x, y, w) {
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 0, w * 0.55, w * 0.07, 'rgba(25,40,20,.22)');
    ell(ctx, -w * 0.24, -w * 0.16, w * 0.22, w * 0.18, '#7c7b6f');
    ell(ctx, w * 0.22, -w * 0.2, w * 0.25, w * 0.22, '#6c6a60');
    ctx.fillStyle = '#8f8d80';
    ctx.beginPath();
    ctx.moveTo(-w * 0.34, 0);
    ctx.quadraticCurveTo(-w * 0.4, -w * 0.22, -w * 0.22, -w * 0.38);
    ctx.quadraticCurveTo(-w * 0.05, -w * 0.5, w * 0.12, -w * 0.4);
    ctx.quadraticCurveTo(w * 0.3, -w * 0.3, w * 0.34, -w * 0.1);
    ctx.quadraticCurveTo(w * 0.36, -w * 0.03, w * 0.32, 0);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -w * 0.16, -w * 0.42, w * 0.22, w * 0.09, 'rgba(104,140,72,.85)', -0.15);
    ell(ctx, w * 0.14, -w * 0.36, w * 0.16, w * 0.075, 'rgba(104,140,72,.8)', 0.15);
    ell(ctx, -w * 0.3, -w * 0.04, w * 0.16, w * 0.05, 'rgba(104,140,72,.75)');
    ell(ctx, w * 0.12, -w * 0.02, w * 0.18, w * 0.045, 'rgba(95,125,60,.8)');
    ctx.restore();
  }

  function drawGrassClump(ctx, x, y, h, seed, t, color) {
    var n = 8;
    ctx.save();
    ctx.translate(x, y);
    ctx.lineCap = 'round';
    ctx.strokeStyle = color || 'rgba(92,120,56,.94)';
    for (var i = 0; i < n; i++) {
      var f = (i - (n - 1) / 2) / ((n - 1) / 2);
      var lean = f * h * 0.32 + Math.sin(t * 1.2 + seed + i * 0.6) * h * 0.06;
      var bh = h * (1 - Math.abs(f) * 0.42) * (0.82 + 0.18 * Math.sin(seed * 3 + i * 1.7));
      ctx.lineWidth = Math.max(1.5, h * 0.05);
      ctx.beginPath();
      ctx.moveTo(f * h * 0.18, 0);
      ctx.quadraticCurveTo(f * h * 0.22 + lean * 0.3, -bh * 0.6, f * h * 0.26 + lean, -bh);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawGrass(ctx, env, t, minY, maxY) {
    var W = env.W, H = env.H, bs = env.baseScale;
    var px = env.panX || 0;
    for (var i = 0; i < grass.length; i++) {
      var g = grass[i];
      if (g.y < minY || g.y >= maxY) continue;
      var gx = g.x * W - px * W * 0.018;
      var gy = g.y * H;
      var sway = Math.sin(t * 1.3 + g.p) * 3 * g.s;
      var gh = 9 * g.s * bs;
      ctx.strokeStyle = g.y > 0.8 ? 'rgba(82,112,52,.8)' : 'rgba(100,128,64,.65)';
      ctx.lineWidth = Math.max(1.5, 2 * g.s);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.quadraticCurveTo(gx + sway * 0.4, gy - gh * 0.6, gx + sway, gy - gh);
      ctx.moveTo(gx - 3, gy);
      ctx.quadraticCurveTo(gx - 2 + sway * 0.4, gy - gh * 0.5, gx - 1 + sway * 0.8, gy - gh * 0.8);
      ctx.stroke();
    }
  }

  function drawMotes(ctx, env, t) {
    var W = env.W, H = env.H;
    var px = env.panX || 0;
    for (var i = 0; i < motes.length; i++) {
      var m = motes[i];
      var x = ((m.x + t * 0.005 * m.s) % 1) * W - px * W * 0.03;
      var y = m.y * H + Math.sin(t * 0.7 + m.p) * 14;
      var a = 0.25 + 0.2 * Math.sin(t * 1.1 + m.p);
      if (a <= 0.02) continue;
      ell(ctx, x, y, 2.2 * m.s, 2.2 * m.s, 'rgba(255,244,190,' + a.toFixed(2) + ')');
    }
  }

  function drawFireflies(ctx, env, t) {
    var W = env.W, H = env.H;
    var px = env.panX || 0;
    for (var i = 0; i < fireflies.length; i++) {
      var f = fireflies[i];
      var x = ((f.x + t * 0.004 * f.v + Math.sin(t * 0.3 * f.v + f.p) * 0.02) % 1) * W - px * W * 0.03;
      x = ((x % W) + W) % W;
      var y = f.y * H + Math.sin(t * 0.6 * f.v + f.p) * 16;
      var a = 0.25 + 0.75 * Math.max(0, Math.sin(t * 1.4 * f.v + f.p));
      if (a < 0.06) continue;
      var r = 2.8 * f.s * (0.7 + env.baseScale * 0.3);
      ell(ctx, x, y, r * 2.6, r * 2.6, 'rgba(240,230,120,' + (a * 0.16).toFixed(2) + ')');
      ell(ctx, x, y, r, r, 'rgba(255,247,150,' + a.toFixed(2) + ')');
    }
  }

  function drawTallGrass(ctx, env, t) {
    var W = env.W, H = env.H, bs = env.baseScale;
    var px = env.panX || 0;
    var shift = -px * W * 0.042;
    ctx.lineCap = 'round';
    for (var i = 0; i < tall.length; i++) {
      var g = tall[i];
      if (g.x > 0.2 && g.x < 0.8 && i % 3 !== 0) continue;
      var gx = g.x * W + shift;
      var gy = H + 4;
      var h = 34 * g.s * bs;
      var sway = Math.sin(t * 1.1 + g.p) * 8 * g.s;
      ctx.strokeStyle = 'rgba(70,104,50,.88)';
      ctx.lineWidth = Math.max(2, 2.8 * g.s);
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.quadraticCurveTo(gx + sway * 0.3, gy - h * 0.6, gx + sway, gy - h);
      ctx.stroke();
    }
  }

  function drawForegroundFrame(ctx, env, t) {
    var W = env.W, H = env.H, bs = env.baseScale;
    var px = env.panX || 0;
    var shift = -px * W * 0.042;
    ctx.save();
    ctx.translate(shift, 0);
    var wl = 215 * bs;
    var wr = 235 * bs;
    drawBush(ctx, -wl * 0.1, H + H * 0.05, wl, t, 1.2);
    drawGrassClump(ctx, W * 0.02, H + 8, H * 0.13, 4, t, 'rgba(62,94,44,.96)');
    drawFern(ctx, W * 0.075, H + 6, 80 * bs, 90 * bs, t, 2);
    drawBush(ctx, W + wr * 0.1, H + H * 0.055, wr, t, 2.6);
    drawGrassClump(ctx, W * 0.98, H + 8, H * 0.14, 14, t, 'rgba(62,94,44,.96)');
    drawFern(ctx, W * 0.925, H + 6, 80 * bs, 86 * bs, t, 5);
    ctx.restore();
  }

  var rowDecor = [
    [
      { kind: 'bush', x: 0.04, s: 0.7 }, { kind: 'grass', x: 0.085, s: 0.8 },
      { kind: 'burrow', x: 0.17, s: 0.8 }, { kind: 'grass', x: 0.24, s: 0.85 },
      { kind: 'mush', x: 0.30, s: 0.85 }, { kind: 'grass', x: 0.36, s: 0.8 },
      { kind: 'bush', x: 0.43, s: 0.75 }, { kind: 'grass', x: 0.49, s: 0.85 },
      { kind: 'stump', x: 0.56, s: 0.8 }, { kind: 'grass', x: 0.63, s: 0.8 },
      { kind: 'mush', x: 0.70, s: 0.75 }, { kind: 'grass', x: 0.77, s: 0.85 },
      { kind: 'log', x: 0.84, s: 0.75 }, { kind: 'grass', x: 0.92, s: 0.8 },
      { kind: 'bush', x: 0.97, s: 0.7 }
    ],
    [
      { kind: 'burrow', x: 0.03, s: 0.85 }, { kind: 'grass', x: 0.08, s: 0.8 },
      { kind: 'fern', x: 0.12, s: 0.8 }, { kind: 'bush', x: 0.19, s: 0.75 },
      { kind: 'grass', x: 0.25, s: 0.85 }, { kind: 'mush', x: 0.29, s: 0.7 },
      { kind: 'log', x: 0.36, s: 0.85 }, { kind: 'grass', x: 0.43, s: 0.8 },
      { kind: 'burrow', x: 0.53, s: 0.9 }, { kind: 'grass', x: 0.59, s: 0.85 },
      { kind: 'fern', x: 0.66, s: 0.75 }, { kind: 'bush', x: 0.72, s: 0.85 },
      { kind: 'grass', x: 0.79, s: 0.8 }, { kind: 'rock', x: 0.85, s: 0.6 },
      { kind: 'log', x: 0.91, s: 0.7 }, { kind: 'grass', x: 0.97, s: 0.8 }
    ],
    [
      { kind: 'stump', x: 0.04, s: 0.85 }, { kind: 'grass', x: 0.10, s: 0.85 },
      { kind: 'burrow', x: 0.18, s: 0.85 }, { kind: 'grass', x: 0.24, s: 0.8 },
      { kind: 'rock', x: 0.27, s: 0.65 }, { kind: 'log', x: 0.32, s: 0.9 },
      { kind: 'grass', x: 0.39, s: 0.85 }, { kind: 'fern', x: 0.43, s: 0.75 },
      { kind: 'bush', x: 0.48, s: 0.8 }, { kind: 'grass', x: 0.55, s: 0.8 },
      { kind: 'trunk', x: 0.66, s: 0.9 }, { kind: 'grass', x: 0.72, s: 0.85 },
      { kind: 'mush', x: 0.76, s: 0.8 }, { kind: 'grass', x: 0.83, s: 0.8 },
      { kind: 'fern', x: 0.90, s: 0.85 }, { kind: 'grass', x: 0.96, s: 0.8 }
    ],
    [
      { kind: 'trunk', x: 0.09, s: 1.15 }, { kind: 'grass', x: 0.155, s: 0.85 },
      { kind: 'fern', x: 0.20, s: 0.8 }, { kind: 'rock', x: 0.25, s: 0.6 },
      { kind: 'trunk', x: 0.34, s: 1.0 }, { kind: 'grass', x: 0.41, s: 0.85 },
      { kind: 'bush', x: 0.46, s: 0.6 }, { kind: 'grass', x: 0.50, s: 0.8 },
      { kind: 'log', x: 0.565, s: 0.7 }, { kind: 'rock', x: 0.63, s: 0.85 },
      { kind: 'grass', x: 0.71, s: 0.85 }, { kind: 'stump', x: 0.76, s: 0.7 },
      { kind: 'bush', x: 0.84, s: 0.7 }, { kind: 'fern', x: 0.90, s: 0.75 },
      { kind: 'grass', x: 0.96, s: 0.8 }
    ]
  ];

  function rowCover(ctx, env, t, rowIndex, row) {
    var W = env.W, H = env.H, bs = env.baseScale;
    var px = env.panX || 0;
    var panK = row.panK !== undefined ? row.panK : 0.012;
    var shift = -px * W * panK;
    var baseY = row.y * H + 2;
    var list = rowDecor[rowIndex] || [];
    var grassH = [24, 34, 46, 62][rowIndex] || 34;
    var bushW = [52, 72, 96, 126][rowIndex] || 70;
    var fernW = [40, 54, 72, 92][rowIndex] || 56;
    var mushW = [34, 46, 58, 74][rowIndex] || 46;
    var burrowW = [50, 68, 86, 110][rowIndex] || 68;
    var stumpW = [42, 56, 72, 92][rowIndex] || 56;
    var logW = [56, 76, 96, 122][rowIndex] || 76;
    var rockW = [52, 74, 98, 130][rowIndex] || 74;
    var trunkW = [30, 42, 58, 78][rowIndex] || 42;
    var trunkH = [90, 130, 170, 220][rowIndex] || 130;
    var grassCols = [
      'rgba(100,126,60,.90)', 'rgba(92,118,56,.93)',
      'rgba(84,110,52,.95)', 'rgba(74,100,48,.97)'
    ];

    for (var i = 0; i < list.length; i++) {
      var it = list[i];
      var x = W * (0.05 + 0.9 * it.x) + shift;
      if (it.kind === 'grass') {
        drawGrassClump(ctx, x, baseY, grassH * bs * it.s, i * 1.7 + rowIndex * 3, t, grassCols[rowIndex]);
      } else if (it.kind === 'bush') {
        drawBush(ctx, x, baseY, bushW * bs * it.s, t, i * 2.1);
      } else if (it.kind === 'fern') {
        drawFern(ctx, x, baseY, fernW * bs * it.s, fernW * 1.15 * bs * it.s, t, i * 1.3);
      } else if (it.kind === 'mush') {
        drawMush(ctx, x, baseY, mushW * bs * it.s);
      } else if (it.kind === 'burrow') {
        drawBurrow(ctx, x, baseY, burrowW * bs * it.s);
      } else if (it.kind === 'stump') {
        drawStump(ctx, x, baseY, stumpW * bs * it.s);
      } else if (it.kind === 'log') {
        drawLog(ctx, x, baseY, logW * bs * it.s);
      } else if (it.kind === 'rock') {
        drawRockMoss(ctx, x, baseY, rockW * bs * it.s);
      } else if (it.kind === 'trunk') {
        drawTreeTrunk(ctx, x, baseY, trunkW * bs * it.s, baseY * 1.08, !!env.night);
      }
    }
  }

  function drawBeams(ctx, W, H, t, night) {
    var cols = night ? '170,200,255' : '255,240,180';
    var baseX = [0.16, 0.38, 0.58, 0.76];
    for (var i = 0; i < baseX.length; i++) {
      var x = baseX[i] * W - (state_drift(i, t) * W * 0.01);
      var wTop = W * 0.045;
      var wBot = W * 0.11;
      var g = ctx.createLinearGradient(0, 0, 0, H * 0.85);
      g.addColorStop(0, 'rgba(' + cols + ',' + (night ? 0.10 : 0.16) + ')');
      g.addColorStop(1, 'rgba(' + cols + ',0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + wTop, 0);
      ctx.lineTo(x + W * 0.12 + wBot, H * 0.85);
      ctx.lineTo(x + W * 0.12, H * 0.85);
      ctx.closePath();
      ctx.fill();
    }
  }

  function state_drift(i, t) {
    return Math.sin(t * 0.12 + i * 1.7);
  }

  function drawLeafLitter(ctx, env) {
    var W = env.W, H = env.H;
    var px = env.panX || 0;
    var shift = -px * W * 0.015;
    for (var i = 0; i < leaves.length; i++) {
      var lf = leaves[i];
      ell(ctx, lf.x * W + shift, lf.y * H, 4.5 * lf.s, 2.2 * lf.s, lf.c, lf.a);
    }
  }

  function backdrop(ctx, env, t) {
    var W = env.W, H = env.H;
    var px = env.panX || 0;
    var night = !!env.night;

    var skyBottom = H * 0.72;
    var sky = ctx.createLinearGradient(0, 0, 0, skyBottom);
    if (night) {
      sky.addColorStop(0, '#050f14');
      sky.addColorStop(0.45, '#0f2422');
      sky.addColorStop(0.8, '#233c35');
      sky.addColorStop(1, '#4a5a45');
    } else {
      sky.addColorStop(0, '#234738');
      sky.addColorStop(0.42, '#4f7a5a');
      sky.addColorStop(0.76, '#a8bf90');
      sky.addColorStop(1, '#e6dfb0');
    }
    ctx.fillStyle = sky;
    ctx.fillRect(-20, 0, W + 40, skyBottom);

    var sx = W * 0.76 - px * W * 0.003, sy = H * 0.16, sr = Math.min(W, H) * 0.075;
    if (night) {
      for (var si = 0; si < stars.length; si++) {
        var st = stars[si];
        var tw = 0.45 + 0.45 * Math.sin(t * st.v + st.p);
        var stx = ((st.x * W - px * W * 0.002) % W + W) % W;
        ell(ctx, stx, st.y * H, st.s, st.s, 'rgba(236,242,255,' + tw.toFixed(2) + ')');
      }
      var mg = ctx.createRadialGradient(sx, sy, sr * 0.25, sx, sy, sr * 3.6);
      mg.addColorStop(0, 'rgba(190,210,255,.3)');
      mg.addColorStop(1, 'rgba(190,210,255,0)');
      ctx.fillStyle = mg;
      ctx.fillRect(sx - sr * 4, sy - sr * 4, sr * 8, sr * 8);
      ell(ctx, sx, sy, sr * 0.6, sr * 0.6, '#f3edcf');
      ell(ctx, sx - sr * 0.15, sy - sr * 0.1, sr * 0.12, sr * 0.1, 'rgba(196,190,166,.45)');
    } else {
      var sg = ctx.createRadialGradient(sx, sy, sr * 0.2, sx, sy, sr * 4);
      sg.addColorStop(0, 'rgba(255,244,190,.75)');
      sg.addColorStop(1, 'rgba(255,244,190,0)');
      ctx.fillStyle = sg;
      ctx.fillRect(sx - sr * 4, sy - sr * 4, sr * 8, sr * 8);
    }

    // far trunks (parallax)
    ctx.save();
    ctx.translate(-px * W * 0.008, 0);
    for (var f = 0; f < farTrunks.length; f++) {
      var tr = farTrunks[f];
      var tx = W * tr.x;
      var tw = W * tr.w;
      ctx.fillStyle = night ? '#182c28' : '#3f5a45';
      rr(ctx, tx - tw / 2, H * (0.70 - tr.h), tw, H * tr.h, tw * 0.12, night ? '#182c28' : '#3f5a45');
      ctx.fillStyle = night ? '#122420' : '#2f4636';
      rr(ctx, tx + tw * 0.1, H * (0.70 - tr.h), tw * 0.4, H * tr.h, tw * 0.08, night ? '#122420' : '#2f4636');
    }
    ctx.restore();

    // canopy top
    ctx.save();
    ctx.translate(-px * W * 0.006, 0);
    var can1 = night ? '#122a25' : '#2c4f3c';
    var can2 = night ? '#18332d' : '#356043';
    for (var ci = 0; ci < 9; ci++) {
      var cx = (ci / 8) * W * 1.1 - W * 0.05;
      var cw = W * (0.12 + (ci % 3) * 0.03);
      ell(ctx, cx, -H * 0.02 + (ci % 2) * H * 0.03, cw, H * (0.11 + (ci % 3) * 0.02), ci % 2 ? can1 : can2);
      ell(ctx, cx + cw * 0.4, H * 0.035 + (ci % 2) * H * 0.02, cw * 0.55, H * 0.07, ci % 2 ? can2 : can1);
    }
    ctx.restore();

    // mist band
    var mgd = ctx.createLinearGradient(0, H * 0.5, 0, H * 0.72);
    if (night) {
      mgd.addColorStop(0, 'rgba(40,70,70,0)');
      mgd.addColorStop(0.7, 'rgba(60,95,95,.28)');
      mgd.addColorStop(1, 'rgba(60,95,95,0)');
    } else {
      mgd.addColorStop(0, 'rgba(235,240,220,0)');
      mgd.addColorStop(0.7, 'rgba(240,242,220,.32)');
      mgd.addColorStop(1, 'rgba(240,242,220,0)');
    }
    ctx.fillStyle = mgd;
    ctx.fillRect(-20, H * 0.5, W + 40, H * 0.22);

    ctx.save();
    ctx.translate(-px * W * 0.004, 0);
    hillLayer(ctx, W + 80, H, H * 0.68, H * 0.06, night ? '#22382f' : '#5f8060', 0.5, -40);
    hillLayer(ctx, W + 80, H, H * 0.68, H * 0.035, night ? '#1a2d27' : '#4c6e50', 2.3, -40);
    ctx.restore();

    var gg = ctx.createLinearGradient(0, H * 0.66, 0, H);
    if (night) {
      gg.addColorStop(0, '#3d4a3e');
      gg.addColorStop(0.4, '#333f36');
      gg.addColorStop(1, '#2c352f');
    } else {
      gg.addColorStop(0, '#7c8a56');
      gg.addColorStop(0.4, '#66754a');
      gg.addColorStop(1, '#545f3e');
    }
    ctx.fillStyle = gg;
    ctx.fillRect(-20, H * 0.665, W + 40, H * 0.335);
    drawLeafLitter(ctx, env);

    ctx.save();
    ctx.translate(-px * W * 0.009, 0);
    var bs = env.baseScale;
    drawBush(ctx, W * 0.06, H * 0.70, 56 * bs, t, 1);
    drawBush(ctx, W * 0.26, H * 0.695, 46 * bs, t, 2);
    drawBush(ctx, W * 0.50, H * 0.70, 54 * bs, t, 3);
    drawBush(ctx, W * 0.68, H * 0.695, 42 * bs, t, 4);
    drawBush(ctx, W * 0.90, H * 0.705, 58 * bs, t, 5);
    drawMush(ctx, W * 0.34, H * 0.705, 34 * bs);
    drawMush(ctx, W * 0.57, H * 0.70, 30 * bs);
    drawRockMoss(ctx, W * 0.80, H * 0.705, 46 * bs);
    ctx.restore();

    drawBeams(ctx, W, H, t, night);

    drawGrass(ctx, env, t, 0, 0.80);
  }

  function foreground(ctx, env, t) {
    drawGrass(ctx, env, t, 0.80, 1.01);
    drawTallGrass(ctx, env, t);
    drawForegroundFrame(ctx, env, t);
    if (env.night) {
      var W = env.W, H = env.H;
      var g = ctx.createLinearGradient(0, H * 0.16, 0, H);
      g.addColorStop(0, 'rgba(4,14,20,0)');
      g.addColorStop(0.42, 'rgba(4,14,20,.32)');
      g.addColorStop(1, 'rgba(4,14,20,.54)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      drawFireflies(ctx, env, t);
    } else {
      drawMotes(ctx, env, t);
    }
  }

  SC.registerScene({
    id: 'foret',
    name: 'Forêt',
    tagline: "Grands troncs, fougères, champignons et terriers : les animaux du sous-bois sortent de derrière le décor quand le calme s'installe.",
    rows: [
      { y: 0.695, scale: 0.50, panK: 0.009 },
      { y: 0.755, scale: 0.66, panK: 0.015 },
      { y: 0.85, scale: 0.93, panK: 0.024 },
      { y: 0.95, scale: 1.18, panK: 0.035 }
    ],
    shadows: true,
    backdrop: backdrop,
    foreground: foreground,
    rowCover: rowCover,
    animals: SC.foretAnimals || []
  });
})(window.SC);
