(function (SC) {
  'use strict';
  var ell = SC.ell, rr = SC.rr;

  var clouds = (function () {
    var r = SC.rng(7);
    return Array.from({ length: 6 }, function () {
      return { x: r(), y: 0.06 + r() * 0.22, s: 0.6 + r() * 0.8, v: 0.004 + r() * 0.006 };
    });
  })();

  var grass = (function () {
    var r = SC.rng(21);
    return Array.from({ length: 42 }, function () {
      return { x: r(), y: 0.70 + r() * 0.30, s: 0.5 + r() * 0.8, p: r() * 6.28 };
    });
  })();

  var acacias = [
    { x: 0.14, s: 0.9 },
    { x: 0.72, s: 0.5 },
    { x: 0.975, s: 0.8 },
    { x: 0.04, s: 0.6 }
  ];

  var farBaobabs = [
    { x: 0.33, h: 0.30 },
    { x: 0.905, h: 0.19 }
  ];

  var farTermites = [
    { x: 0.19, h: 0.055 },
    { x: 0.475, h: 0.075 },
    { x: 0.77, h: 0.055 },
    { x: 0.985, h: 0.05 }
  ];

  var farBushes = [
    { x: 0.06, y: 0.70, s: 0.8 },
    { x: 0.27, y: 0.695, s: 0.55 },
    { x: 0.52, y: 0.69, s: 0.45 },
    { x: 0.96, y: 0.705, s: 0.75 }
  ];

  var pond = { x: 0.63, y: 0.866, rx: 0.115, ry: 0.026 };

  var skyBirds = (function () {
    var r = SC.rng(33);
    return Array.from({ length: 5 }, function () {
      return { x: r(), y: 0.08 + r() * 0.2, s: 0.6 + r() * 0.7, v: 0.008 + r() * 0.008, p: r() * 6 };
    });
  })();

  var motes = (function () {
    var r = SC.rng(51);
    return Array.from({ length: 16 }, function () {
      return { x: r(), y: 0.55 + r() * 0.4, s: 0.5 + r(), p: r() * 6.28 };
    });
  })();

  var tall = (function () {
    var r = SC.rng(77);
    return Array.from({ length: 26 }, function () {
      return { x: r(), s: 0.7 + r() * 0.6, p: r() * 6.28 };
    });
  })();

  var stars = (function () {
    var r = SC.rng(121);
    return Array.from({ length: 72 }, function () {
      return { x: r(), y: r() * 0.6, s: 0.6 + r() * 1.5, p: r() * 6.28, v: 0.5 + r() * 1.8 };
    });
  })();

  var fireflies = (function () {
    var r = SC.rng(131);
    return Array.from({ length: 18 }, function () {
      return { x: r(), y: 0.58 + r() * 0.36, s: 0.6 + r(), p: r() * 6.28, v: 0.4 + r() * 0.8 };
    });
  })();

  function hillLayer(ctx, W, H, base, amp, color, seed, x0) {
    ctx.beginPath();
    ctx.moveTo(x0, H);
    ctx.lineTo(x0, base);
    var segs = 5;
    var span = W - x0;
    for (var i = 0; i < segs; i++) {
      var x1 = x0 + span * (i + 1) / segs;
      var cx = x0 + span * (i + 0.5) / segs;
      var peak = base - amp * (0.35 + 0.65 * Math.abs(Math.sin(seed + i * 1.9)));
      var endY = base - amp * (0.1 + 0.2 * Math.abs(Math.sin(seed * 2 + i)));
      ctx.quadraticCurveTo(cx, peak - amp * 0.5, x1, endY);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }

  function drawAcacia(ctx, x, y, h) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = '#6a4a2f';
    ctx.beginPath();
    ctx.moveTo(-h * 0.03, 0);
    ctx.quadraticCurveTo(-h * 0.05, -h * 0.35, -h * 0.015, -h * 0.62);
    ctx.lineTo(h * 0.03, -h * 0.62);
    ctx.quadraticCurveTo(h * 0.025, -h * 0.35, h * 0.07, 0);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#6a4a2f';
    ctx.lineWidth = Math.max(2, h * 0.025);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, -h * 0.58);
    ctx.lineTo(-h * 0.22, -h * 0.78);
    ctx.moveTo(0, -h * 0.6);
    ctx.lineTo(h * 0.2, -h * 0.8);
    ctx.moveTo(0, -h * 0.62);
    ctx.lineTo(0, -h * 0.86);
    ctx.stroke();

    var c1 = '#5d7c3f';
    var c2 = '#4e6b35';
    var blobs = [
      [-0.24, -0.84, 0.20, 0.085],
      [-0.06, -0.92, 0.22, 0.09],
      [0.14, -0.88, 0.22, 0.09],
      [0.28, -0.82, 0.16, 0.075],
      [0.04, -0.82, 0.18, 0.08]
    ];
    blobs.forEach(function (b, i) {
      ell(ctx, b[0] * h, b[1] * h, b[2] * h, b[3] * h, i % 2 ? c1 : c2);
    });
    ctx.restore();
  }

  function drawGrass(ctx, env, t, minY, maxY) {
    var W = env.W, H = env.H, bs = env.baseScale;
    var px = env.panX || 0;
    for (var i = 0; i < grass.length; i++) {
      var g = grass[i];
      if (g.y < minY || g.y >= maxY) continue;
      var pxp = (g.x - pond.x) / (pond.rx * 1.05);
      var pyp = (g.y - pond.y) / (pond.ry * 2.4);
      if (pxp * pxp + pyp * pyp < 1) continue;
      var gx = g.x * W - px * W * 0.018;
      var gy = g.y * H;
      var sway = Math.sin(t * 1.4 + g.p) * 3 * g.s;
      var gh = 10 * g.s * bs;
      ctx.strokeStyle = g.y > 0.8 ? 'rgba(122,128,58,.8)' : 'rgba(150,132,66,.65)';
      ctx.lineWidth = Math.max(1.5, 2 * g.s);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.quadraticCurveTo(gx + sway * 0.4, gy - gh * 0.6, gx + sway, gy - gh);
      ctx.moveTo(gx - 3, gy);
      ctx.quadraticCurveTo(gx - 2 + sway * 0.4, gy - gh * 0.5, gx - 1 + sway * 0.8, gy - gh * 0.8);
      ctx.moveTo(gx + 4, gy);
      ctx.quadraticCurveTo(gx + 5 + sway * 0.3, gy - gh * 0.45, gx + 6 + sway * 0.6, gy - gh * 0.7);
      ctx.stroke();
    }
  }

  function drawBaobab(ctx, x, y, h, tone) {
    var trunk = tone || '#7d5a39';
    var c1 = tone ? '#3f5a2c' : '#5f8040';
    var c2 = tone ? '#334a24' : '#4f6d34';
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 0, h * 0.16, h * 0.03, 'rgba(70,50,25,.16)');

    ctx.fillStyle = trunk;
    ctx.beginPath();
    ctx.moveTo(-h * 0.13, 0);
    ctx.quadraticCurveTo(-h * 0.075, -h * 0.2, -h * 0.06, -h * 0.55);
    ctx.quadraticCurveTo(-h * 0.055, -h * 0.7, -h * 0.08, -h * 0.76);
    ctx.lineTo(h * 0.07, -h * 0.76);
    ctx.quadraticCurveTo(h * 0.05, -h * 0.6, h * 0.06, -h * 0.45);
    ctx.quadraticCurveTo(h * 0.075, -h * 0.18, h * 0.14, 0);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = 'rgba(60,40,20,.22)';
    ctx.beginPath();
    ctx.moveTo(h * 0.02, -h * 0.74);
    ctx.quadraticCurveTo(h * 0.04, -h * 0.45, h * 0.05, -h * 0.2);
    ctx.quadraticCurveTo(h * 0.08, -h * 0.08, h * 0.14, 0);
    ctx.lineTo(h * 0.06, 0);
    ctx.quadraticCurveTo(h * 0.02, -h * 0.3, 0, -h * 0.74);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = 'rgba(70,46,24,.35)';
    ctx.lineWidth = Math.max(1.5, h * 0.012);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-h * 0.05, -h * 0.64);
    ctx.quadraticCurveTo(-h * 0.075, -h * 0.42, -h * 0.07, -h * 0.2);
    ctx.moveTo(-h * 0.02, -h * 0.68);
    ctx.quadraticCurveTo(-h * 0.03, -h * 0.4, -h * 0.015, -h * 0.16);
    ctx.stroke();

    ctx.strokeStyle = trunk;
    ctx.lineWidth = Math.max(3, h * 0.055);
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-h * 0.04, -h * 0.72);
    ctx.quadraticCurveTo(-h * 0.16, -h * 0.82, -h * 0.3, -h * 0.9);
    ctx.moveTo(h * 0.03, -h * 0.72);
    ctx.quadraticCurveTo(h * 0.16, -h * 0.84, h * 0.3, -h * 0.92);
    ctx.moveTo(0, -h * 0.74);
    ctx.lineTo(0, -h * 1.0);
    ctx.moveTo(-h * 0.14, -h * 0.82);
    ctx.lineTo(-h * 0.1, -h * 1.0);
    ctx.moveTo(h * 0.15, -h * 0.84);
    ctx.lineTo(h * 0.14, -h * 1.02);
    ctx.stroke();

    var blobs = [
      [-0.32, -0.94, 0.2, 0.09], [-0.12, -1.03, 0.2, 0.085], [0.06, -1.06, 0.2, 0.085],
      [0.24, -1.0, 0.2, 0.085], [0.36, -0.93, 0.17, 0.08], [0.0, -0.94, 0.22, 0.09]
    ];
    blobs.forEach(function (b, i) {
      ell(ctx, b[0] * h, b[1] * h, b[2] * h, b[3] * h, i % 2 ? c1 : c2);
    });
    ell(ctx, -h * 0.08, -h * 1.07, h * 0.13, h * 0.035, 'rgba(255,240,180,.22)');
    ell(ctx, h * 0.2, -h * 1.02, h * 0.1, h * 0.03, 'rgba(255,240,180,.18)');
    ctx.restore();
  }

  function drawTermite(ctx, x, y, h) {
    var w = h * 0.62;
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = 'rgba(70,50,25,.16)';
    ell(ctx, 0, 0, w * 0.55, w * 0.09, 'rgba(70,50,25,.16)');

    ctx.fillStyle = '#96643a';
    ctx.beginPath();
    ctx.moveTo(w * 0.18, 0);
    ctx.quadraticCurveTo(w * 0.34, -h * 0.35, w * 0.26, -h * 0.62);
    ctx.quadraticCurveTo(w * 0.2, -h * 0.72, w * 0.12, -h * 0.58);
    ctx.quadraticCurveTo(w * 0.02, -h * 0.3, -w * 0.02, 0);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#b07a48';
    ctx.beginPath();
    ctx.moveTo(-w * 0.48, 0);
    ctx.quadraticCurveTo(-w * 0.36, -h * 0.35, -w * 0.2, -h * 0.6);
    ctx.quadraticCurveTo(-w * 0.12, -h * 0.78, -w * 0.06, -h * 0.94);
    ctx.quadraticCurveTo(-w * 0.02, -h * 1.02, w * 0.02, -h * 0.94);
    ctx.quadraticCurveTo(w * 0.08, -h * 0.72, w * 0.12, -h * 0.55);
    ctx.quadraticCurveTo(w * 0.16, -h * 0.32, w * 0.2, 0);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = 'rgba(255,225,170,.3)';
    ctx.beginPath();
    ctx.moveTo(-w * 0.48, 0);
    ctx.quadraticCurveTo(-w * 0.36, -h * 0.35, -w * 0.2, -h * 0.6);
    ctx.quadraticCurveTo(-w * 0.12, -h * 0.78, -w * 0.06, -h * 0.94);
    ctx.quadraticCurveTo(-w * 0.02, -h * 1.02, w * 0.02, -h * 0.94);
    ctx.quadraticCurveTo(-w * 0.06, -h * 0.7, -w * 0.1, -h * 0.45);
    ctx.quadraticCurveTo(-w * 0.16, -h * 0.2, -w * 0.2, 0);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = 'rgba(80,50,25,.25)';
    ctx.beginPath();
    ctx.moveTo(w * 0.08, -h * 0.78);
    ctx.quadraticCurveTo(w * 0.14, -h * 0.45, w * 0.2, 0);
    ctx.lineTo(w * 0.03, 0);
    ctx.quadraticCurveTo(w * 0.04, -h * 0.4, w * 0.02, -h * 0.8);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = 'rgba(90,58,30,.45)';
    ctx.lineWidth = Math.max(1.2, h * 0.02);
    ctx.lineCap = 'round';
    for (var i = 1; i <= 3; i++) {
      var yy = -h * 0.22 * i;
      ctx.beginPath();
      ctx.moveTo(-w * (0.34 - i * 0.06), yy);
      ctx.quadraticCurveTo(0, yy + h * 0.035, w * (0.28 - i * 0.06), yy);
      ctx.stroke();
    }
    ell(ctx, -w * 0.06, -h * 0.36, h * 0.028, h * 0.022, 'rgba(70,44,22,.55)');
    ell(ctx, w * 0.03, -h * 0.58, h * 0.024, h * 0.02, 'rgba(70,44,22,.5)');
    ell(ctx, -w * 0.1, -h * 0.16, h * 0.02, h * 0.016, 'rgba(70,44,22,.45)');
    ctx.restore();
  }

  function drawBush(ctx, x, y, w, t, seed) {
    var sway = Math.sin(t * 1.1 + (seed || 0)) * w * 0.01;
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 0, w * 0.52, w * 0.08, 'rgba(70,50,25,.16)');
    ell(ctx, -w * 0.22 + sway, -w * 0.16, w * 0.28, w * 0.2, '#4f6b35');
    ell(ctx, w * 0.22 + sway, -w * 0.18, w * 0.3, w * 0.22, '#48622f');
    ell(ctx, sway, -w * 0.28, w * 0.34, w * 0.26, '#587539');
    ell(ctx, -w * 0.1 + sway, -w * 0.34, w * 0.2, w * 0.15, '#6f8d47');
    ell(ctx, w * 0.16 + sway, -w * 0.3, w * 0.18, w * 0.13, '#64833f');
    ell(ctx, w * 0.02 + sway, -w * 0.42, w * 0.16, w * 0.12, '#7d9b52');
    for (var i = 0; i < 5; i++) {
      var fx = (-0.3 + i * 0.15) * w + sway;
      var fy = -(0.2 + (i % 3) * 0.09) * w;
      ell(ctx, fx, fy, w * 0.016, w * 0.016, i % 2 ? '#e8c36a' : '#e9d8b0');
    }
    ctx.restore();
  }

  function drawRockPile(ctx, x, y, w) {
    var s = w / 150;
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 0, w * 0.55, w * 0.07, 'rgba(70,50,25,.18)');
    ell(ctx, -w * 0.24, -w * 0.16, w * 0.22, w * 0.18, '#8b7c69');
    ell(ctx, w * 0.22, -w * 0.2, w * 0.25, w * 0.22, '#7f7060');
    ctx.fillStyle = '#9c8b76';
    ctx.beginPath();
    ctx.moveTo(-w * 0.34, 0);
    ctx.quadraticCurveTo(-w * 0.4, -w * 0.22, -w * 0.22, -w * 0.38);
    ctx.quadraticCurveTo(-w * 0.05, -w * 0.5, w * 0.12, -w * 0.4);
    ctx.quadraticCurveTo(w * 0.3, -w * 0.3, w * 0.34, -w * 0.1);
    ctx.quadraticCurveTo(w * 0.36, -w * 0.03, w * 0.32, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255,235,200,.25)';
    ctx.beginPath();
    ctx.moveTo(-w * 0.22, -w * 0.38);
    ctx.quadraticCurveTo(-w * 0.05, -w * 0.5, w * 0.12, -w * 0.4);
    ctx.quadraticCurveTo(w * 0.02, -w * 0.34, -w * 0.1, -w * 0.36);
    ctx.quadraticCurveTo(-w * 0.16, -w * 0.34, -w * 0.22, -w * 0.38);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(60,44,26,.2)';
    ctx.beginPath();
    ctx.moveTo(w * 0.32, 0);
    ctx.quadraticCurveTo(w * 0.3, -w * 0.22, w * 0.1, -w * 0.36);
    ctx.quadraticCurveTo(w * 0.2, -w * 0.18, w * 0.16, 0);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -w * 0.28, -w * 0.07, w * 0.17, w * 0.11, '#b5a48e');
    ell(ctx, w * 0.3, -w * 0.06, w * 0.14, w * 0.1, '#a08f7a');
    ctx.strokeStyle = 'rgba(70,55,40,.4)';
    ctx.lineWidth = Math.max(1.2, 2 * s);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-w * 0.08, -w * 0.42);
    ctx.quadraticCurveTo(-w * 0.04, -w * 0.26, -w * 0.12, -w * 0.12);
    ctx.moveTo(w * 0.08, -w * 0.36);
    ctx.quadraticCurveTo(w * 0.16, -w * 0.26, w * 0.14, -w * 0.14);
    ctx.stroke();
    ell(ctx, -w * 0.3, -w * 0.02, w * 0.16, w * 0.045, 'rgba(104,130,58,.75)');
    ell(ctx, w * 0.12, -w * 0.015, w * 0.14, w * 0.04, 'rgba(104,130,58,.65)');
    ctx.restore();
  }

  function drawGrassClump(ctx, x, y, h, seed, t, color) {
    var n = 9;
    ctx.save();
    ctx.translate(x, y);
    ctx.lineCap = 'round';
    ctx.strokeStyle = color || 'rgba(124,130,58,.92)';
    for (var i = 0; i < n; i++) {
      var f = (i - (n - 1) / 2) / ((n - 1) / 2);
      var lean = f * h * 0.35 + Math.sin(t * 1.3 + seed + i * 0.6) * h * 0.06;
      var bh = h * (1 - Math.abs(f) * 0.42) * (0.82 + 0.18 * Math.sin(seed * 3 + i * 1.7));
      ctx.lineWidth = Math.max(1.5, h * 0.05);
      ctx.beginPath();
      ctx.moveTo(f * h * 0.18, 0);
      ctx.quadraticCurveTo(f * h * 0.22 + lean * 0.3, -bh * 0.6, f * h * 0.26 + lean, -bh);
      ctx.stroke();
    }
    ell(ctx, -h * 0.12 + Math.sin(t * 1.3 + seed) * h * 0.06, -h * 0.82, h * 0.035, h * 0.07, 'rgba(190,160,95,.8)', -0.25);
    ctx.restore();
  }

  function drawHollowLog(ctx, x, y, w, t, seed) {
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 0, w * 0.5, w * 0.055, 'rgba(70,50,25,.2)');
    rr(ctx, -w * 0.5, -w * 0.3, w * 0.92, w * 0.3, w * 0.14, '#7b5a3a');
    ctx.strokeStyle = 'rgba(60,40,22,.35)';
    ctx.lineWidth = Math.max(1.5, w * 0.012);
    ctx.lineCap = 'round';
    for (var i = 0; i < 4; i++) {
      var ly = -w * (0.24 - i * 0.055);
      ctx.beginPath();
      ctx.moveTo(-w * 0.4, ly);
      ctx.quadraticCurveTo(-w * 0.05, ly + w * 0.02, w * 0.3, ly);
      ctx.stroke();
    }
    ell(ctx, w * 0.42, -w * 0.15, w * 0.1, w * 0.155, '#5b4028');
    ell(ctx, w * 0.42, -w * 0.15, w * 0.07, w * 0.12, '#2f2116');
    ell(ctx, -w * 0.12, -w * 0.31, w * 0.24, w * 0.05, 'rgba(104,130,58,.8)');
    ell(ctx, -w * 0.38, -w * 0.28, w * 0.1, w * 0.045, 'rgba(104,130,58,.65)');
    var sway = Math.sin(t * 1.4 + (seed || 0)) * 2;
    ctx.strokeStyle = 'rgba(120,126,56,.9)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(w * 0.16, -w * 0.28);
    ctx.quadraticCurveTo(w * 0.17 + sway, -w * 0.38, w * 0.19 + sway, -w * 0.45);
    ctx.stroke();
    ell(ctx, -w * 0.16, -w * 0.34, w * 0.03, w * 0.02, '#e8c36a');
    ell(ctx, w * 0.02, -w * 0.35, w * 0.026, w * 0.018, '#e8d8b8');
    ctx.restore();
  }

  function drawWater(ctx, env, t) {
    var W = env.W, H = env.H, bs = env.baseScale;
    var px = env.panX || 0;
    var wx = pond.x * W - px * W * 0.028;
    var wy = pond.y * H, rx = pond.rx * W, ry = pond.ry * H;
    ell(ctx, wx, wy + ry * 0.25, rx * 1.12, ry * 1.25, 'rgba(110,80,40,.22)');
    ell(ctx, wx, wy, rx, ry, '#7fb0c4');
    ell(ctx, wx, wy, rx * 0.88, ry * 0.8, '#a3ccd9');
    ell(ctx, wx - rx * 0.25, wy - ry * 0.2, rx * 0.42, ry * 0.3, 'rgba(255,255,255,.5)');
    ell(ctx, wx + rx * 0.3, wy + ry * 0.15, rx * 0.22, ry * 0.18, 'rgba(255,255,255,.35)');
    if (env.night) {
      ell(ctx, wx - rx * 0.2, wy - ry * 0.18, rx * 0.34, ry * 0.26, 'rgba(220,235,255,.45)');
    }

    var sway = Math.sin(t * 1.3) * 4;
    ctx.strokeStyle = '#6f8a45';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    for (var i = 0; i < 16; i++) {
      var side = i < 8 ? -1 : 1;
      var k = (i % 8) / 7;
      var bx = wx + side * rx * (0.74 + k * 0.34);
      var by = wy + ry * (0.45 - k * 0.6);
      var bh = (20 + (i % 3) * 8) * (0.55 + bs * 0.45);
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.quadraticCurveTo(bx + sway * 0.4, by - bh * 0.6, bx + sway * (0.7 + k * 0.3), by - bh);
      ctx.stroke();
      if (i % 4 === 0) ell(ctx, bx + sway * 0.9, by - bh, 2.6, 6, '#8a6a3a', 0.2);
    }
  }

  function drawSkyBirds(ctx, env, t) {
    var W = env.W, H = env.H;
    var px = env.panX || 0;
    ctx.strokeStyle = 'rgba(60,55,50,.55)';
    ctx.lineCap = 'round';
    for (var i = 0; i < skyBirds.length; i++) {
      var b = skyBirds[i];
      var bx = (((b.x + t * b.v) % 1.25) - 0.12) * W - px * W * 0.003;
      var by = b.y * H + Math.sin(t * 1.1 + b.p) * 5;
      var s = b.s * Math.min(W, H) * 0.011;
      var flap = Math.sin(t * 6 + b.p) * 0.35;
      ctx.lineWidth = Math.max(1.2, 1.6 * b.s);
      ctx.beginPath();
      ctx.moveTo(bx - s, by - s * (0.35 + flap));
      ctx.quadraticCurveTo(bx - s * 0.4, by - s * 0.15, bx, by);
      ctx.quadraticCurveTo(bx + s * 0.4, by - s * 0.15, bx + s, by - s * (0.35 + flap));
      ctx.stroke();
    }
  }

  function drawMotes(ctx, env, t) {
    var W = env.W, H = env.H;
    var px = env.panX || 0;
    for (var i = 0; i < motes.length; i++) {
      var m = motes[i];
      var x = ((m.x + t * 0.006 * m.s) % 1) * W - px * W * 0.03;
      var y = m.y * H + Math.sin(t * 0.7 + m.p) * 14;
      var a = 0.22 + 0.2 * Math.sin(t * 1.1 + m.p);
      if (a <= 0.02) continue;
      ell(ctx, x, y, 2.2 * m.s, 2.2 * m.s, 'rgba(255,244,200,' + a.toFixed(2) + ')');
    }
  }

  function drawTallGrass(ctx, env, t) {
    var W = env.W, H = env.H, bs = env.baseScale;
    var px = env.panX || 0;
    var shift = -px * W * 0.045;
    ctx.lineCap = 'round';
    for (var i = 0; i < tall.length; i++) {
      var g = tall[i];
      if (g.x > 0.2 && g.x < 0.8 && i % 3 !== 0) continue;
      var gx = g.x * W + shift;
      var gy = H + 4;
      var h = 38 * g.s * bs;
      var sway = Math.sin(t * 1.2 + g.p) * 8 * g.s;
      ctx.strokeStyle = 'rgba(132,104,50,.82)';
      ctx.lineWidth = Math.max(2, 3 * g.s);
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.quadraticCurveTo(gx + sway * 0.3, gy - h * 0.6, gx + sway, gy - h);
      ctx.stroke();
    }
  }

  function drawForegroundFrame(ctx, env, t) {
    var W = env.W, H = env.H, bs = env.baseScale;
    var px = env.panX || 0;
    var shift = -px * W * 0.045;
    ctx.save();
    ctx.translate(shift, 0);
    var wl = 220 * bs;
    var wr = 250 * bs;
    drawBush(ctx, -wl * 0.1, H + H * 0.05, wl, t, 1.2);
    drawGrassClump(ctx, W * 0.02, H + 8, H * 0.14, 4, t, 'rgba(92,100,46,.96)');
    drawBush(ctx, W + wr * 0.1, H + H * 0.055, wr, t, 2.6);
    drawGrassClump(ctx, W * 0.98, H + 8, H * 0.15, 14, t, 'rgba(92,100,46,.96)');
    ctx.restore();
  }

  var rowDecor = [
    [
      { kind: 'bush', x: 0.03, s: 0.7 }, { kind: 'grass', x: 0.075, s: 0.8 },
      { kind: 'bush', x: 0.125, s: 0.7 }, { kind: 'grass', x: 0.20, s: 0.85 },
      { kind: 'rock', x: 0.265, s: 0.8 }, { kind: 'grass', x: 0.335, s: 0.8 },
      { kind: 'bush', x: 0.40, s: 0.65 }, { kind: 'grass', x: 0.47, s: 0.85 },
      { kind: 'grass', x: 0.575, s: 0.8 }, { kind: 'termite', x: 0.66, s: 0.75 },
      { kind: 'grass', x: 0.735, s: 0.85 }, { kind: 'termite', x: 0.81, s: 0.8 },
      { kind: 'grass', x: 0.875, s: 0.8 }, { kind: 'bush', x: 0.94, s: 0.75 },
      { kind: 'grass', x: 0.975, s: 0.85 }
    ],
    [
      { kind: 'bush', x: 0.01, s: 0.75 }, { kind: 'grass', x: 0.06, s: 0.8 },
      { kind: 'termite', x: 0.125, s: 0.75 }, { kind: 'grass', x: 0.19, s: 0.85 },
      { kind: 'bush', x: 0.25, s: 0.65 }, { kind: 'grass', x: 0.31, s: 0.8 },
      { kind: 'termite', x: 0.375, s: 0.8 }, { kind: 'grass', x: 0.46, s: 0.85 },
      { kind: 'grass', x: 0.54, s: 0.8 }, { kind: 'termite', x: 0.625, s: 0.85 },
      { kind: 'grass', x: 0.69, s: 0.85 }, { kind: 'termite', x: 0.755, s: 0.85 },
      { kind: 'grass', x: 0.83, s: 0.8 }, { kind: 'bush', x: 0.885, s: 0.75 },
      { kind: 'grass', x: 0.955, s: 0.85 }
    ],
    [
      { kind: 'bush', x: 0.02, s: 0.75 }, { kind: 'grass', x: 0.08, s: 0.8 },
      { kind: 'bush', x: 0.14, s: 0.7 }, { kind: 'grass', x: 0.19, s: 0.85 },
      { kind: 'rock', x: 0.265, s: 0.7 }, { kind: 'grass', x: 0.33, s: 0.8 },
      { kind: 'rock', x: 0.42, s: 0.8 }, { kind: 'grass', x: 0.49, s: 0.85 },
      { kind: 'grass', x: 0.56, s: 0.8 }, { kind: 'grass', x: 0.63, s: 0.85 },
      { kind: 'termite', x: 0.71, s: 0.9 }, { kind: 'grass', x: 0.76, s: 0.8 },
      { kind: 'bush', x: 0.86, s: 0.8 }, { kind: 'baobab', x: 0.90, s: 1 },
      { kind: 'grass', x: 0.955, s: 0.85 }
    ],
    [
      { kind: 'bush', x: 0.03, s: 0.75 }, { kind: 'grass', x: 0.09, s: 0.8 },
      { kind: 'grass', x: 0.15, s: 0.85 }, { kind: 'rock', x: 0.21, s: 0.7 },
      { kind: 'grass', x: 0.29, s: 0.8 }, { kind: 'rock', x: 0.38, s: 0.8 },
      { kind: 'grass', x: 0.46, s: 0.85 }, { kind: 'reeds', x: 0.505, s: 0.9 },
      { kind: 'grass', x: 0.59, s: 0.8 }, { kind: 'reeds', x: 0.64, s: 1 },
      { kind: 'grass', x: 0.70, s: 0.85 }, { kind: 'grass', x: 0.82, s: 0.8 },
      { kind: 'termite', x: 0.90, s: 0.8 }, { kind: 'grass', x: 0.965, s: 0.85 }
    ],
    [
      { kind: 'rock', x: 0.015, s: 0.8 }, { kind: 'grass', x: 0.065, s: 0.85 },
      { kind: 'bush', x: 0.115, s: 0.8 }, { kind: 'grass', x: 0.19, s: 0.8 },
      { kind: 'grass', x: 0.30, s: 0.85 }, { kind: 'rock', x: 0.37, s: 0.8 },
      { kind: 'grass', x: 0.47, s: 0.8 }, { kind: 'log', x: 0.56, s: 0.9 },
      { kind: 'grass', x: 0.65, s: 0.85 }, { kind: 'rock', x: 0.74, s: 0.8 },
      { kind: 'grass', x: 0.82, s: 0.8 }, { kind: 'bush', x: 0.895, s: 0.8 },
      { kind: 'grass', x: 0.95, s: 0.85 }, { kind: 'termite', x: 0.98, s: 0.8 }
    ]
  ];

  function rowCover(ctx, env, t, rowIndex, row) {
    var W = env.W, H = env.H, bs = env.baseScale;
    var px = env.panX || 0;
    var panK = row.panK !== undefined ? row.panK : 0.012;
    var shift = -px * W * panK;
    var baseY = row.y * H + 2;
    var list = rowDecor[rowIndex] || [];
    var grassH = [28, 38, 48, 60, 78][rowIndex] || 40;
    var bushW = [58, 78, 96, 126, 156][rowIndex] || 80;
    var rockW = [58, 84, 106, 138, 180][rowIndex] || 90;
    var termH = [58, 82, 104, 126, 158][rowIndex] || 80;
    var logW = [90, 120, 150, 180, 210][rowIndex] || 120;
    var grassCols = [
      'rgba(140,126,64,.9)', 'rgba(130,122,60,.93)', 'rgba(120,114,56,.94)',
      'rgba(112,108,52,.96)', 'rgba(100,100,46,.97)'
    ];

    for (var i = 0; i < list.length; i++) {
      var it = list[i];
      var x = W * (0.05 + 0.9 * it.x) + shift;
      if (it.kind === 'grass') {
        drawGrassClump(ctx, x, baseY, grassH * bs * it.s, i * 1.7 + rowIndex * 3, t, grassCols[rowIndex]);
      } else if (it.kind === 'reeds') {
        drawGrassClump(ctx, x, baseY, 100 * bs * it.s, i * 1.3, t, 'rgba(96,132,62,.95)');
      } else if (it.kind === 'bush') {
        drawBush(ctx, x, baseY, bushW * bs * it.s, t, i * 2.1);
      } else if (it.kind === 'rock') {
        drawRockPile(ctx, x, baseY, rockW * bs * it.s);
      } else if (it.kind === 'termite') {
        drawTermite(ctx, x, baseY, termH * bs * it.s);
      } else if (it.kind === 'log') {
        drawHollowLog(ctx, x, baseY, logW * bs * it.s, t, i * 1.9);
      } else if (it.kind === 'baobab') {
        drawBaobab(ctx, x, baseY, H * 0.36 * it.s);
      }
    }
  }

  function backdrop(ctx, env, t) {
    var W = env.W, H = env.H;
    var px = env.panX || 0;
    var night = !!env.night;

    var skyBottom = H * 0.72;
    var sky = ctx.createLinearGradient(0, 0, 0, skyBottom);
    if (night) {
      sky.addColorStop(0, '#081229');
      sky.addColorStop(0.45, '#15234e');
      sky.addColorStop(0.8, '#3a3668');
      sky.addColorStop(1, '#6a4a74');
    } else {
      sky.addColorStop(0, '#63b0d8');
      sky.addColorStop(0.5, '#b9dedc');
      sky.addColorStop(0.82, '#f6e0aa');
      sky.addColorStop(1, '#f9e9bf');
    }
    ctx.fillStyle = sky;
    ctx.fillRect(-20, 0, W + 40, skyBottom);

    var sx = W * 0.78 - px * W * 0.003, sy = H * 0.19, sr = Math.min(W, H) * 0.075;
    if (night) {
      for (var si = 0; si < stars.length; si++) {
        var st = stars[si];
        var tw = 0.45 + 0.45 * Math.sin(t * st.v + st.p);
        var stx = ((st.x * W - px * W * 0.002) % W + W) % W;
        ell(ctx, stx, st.y * H, st.s, st.s, 'rgba(236,242,255,' + tw.toFixed(2) + ')');
      }
      var mg = ctx.createRadialGradient(sx, sy, sr * 0.3, sx, sy, sr * 4);
      mg.addColorStop(0, 'rgba(185,205,255,.32)');
      mg.addColorStop(1, 'rgba(185,205,255,0)');
      ctx.fillStyle = mg;
      ctx.fillRect(sx - sr * 4, sy - sr * 4, sr * 8, sr * 8);
      ell(ctx, sx, sy, sr * 0.78, sr * 0.78, '#f3edcf');
      ell(ctx, sx - sr * 0.2, sy - sr * 0.12, sr * 0.16, sr * 0.14, 'rgba(196,190,166,.45)');
      ell(ctx, sx + sr * 0.22, sy + sr * 0.24, sr * 0.11, sr * 0.1, 'rgba(196,190,166,.4)');
      ell(ctx, sx + sr * 0.18, sy - sr * 0.32, sr * 0.07, sr * 0.06, 'rgba(196,190,166,.35)');
    } else {
      var sg = ctx.createRadialGradient(sx, sy, sr * 0.4, sx, sy, sr * 4);
      sg.addColorStop(0, 'rgba(255,226,130,.75)');
      sg.addColorStop(1, 'rgba(255,226,130,0)');
      ctx.fillStyle = sg;
      ctx.fillRect(sx - sr * 4, sy - sr * 4, sr * 8, sr * 8);
      ell(ctx, sx, sy, sr, sr, '#ffd66a');
      ell(ctx, sx - sr * 0.25, sy - sr * 0.25, sr * 0.55, sr * 0.55, 'rgba(255,255,255,.25)');
    }

    for (var i = 0; i < clouds.length; i++) {
      var c = clouds[i];
      var cx = (((c.x + t * c.v) % 1.3) - 0.15) * W - px * W * 0.003;
      var cy = c.y * H;
      var cs = c.s * Math.min(W, H) * 0.035;
      var col = night ? 'rgba(190,205,235,.16)' : 'rgba(255,255,255,.72)';
      ell(ctx, cx, cy, cs * 2.1, cs * 0.8, col);
      ell(ctx, cx - cs * 0.9, cy + cs * 0.1, cs * 1.1, cs * 0.65, col);
      ell(ctx, cx + cs * 0.8, cy + cs * 0.12, cs * 1.3, cs * 0.7, col);
      ell(ctx, cx + cs * 0.1, cy - cs * 0.45, cs * 1.0, cs * 0.7, col);
    }

    if (!night) drawSkyBirds(ctx, env, t);

    ctx.save();
    ctx.translate(-px * W * 0.004, 0);
    hillLayer(ctx, W + 80, H, H * 0.68, H * 0.09, night ? '#2c2a4a' : '#cfa76b', 0.4, -40);
    hillLayer(ctx, W + 80, H, H * 0.68, H * 0.055, night ? '#23213d' : '#c19459', 2.1, -40);
    ctx.restore();

    var gg = ctx.createLinearGradient(0, H * 0.66, 0, H);
    if (night) {
      gg.addColorStop(0, '#6f6058');
      gg.addColorStop(0.4, '#5c4f48');
      gg.addColorStop(1, '#473c3a');
    } else {
      gg.addColorStop(0, '#d9b06a');
      gg.addColorStop(0.4, '#c99a55');
      gg.addColorStop(1, '#b98546');
    }
    ctx.fillStyle = gg;
    ctx.fillRect(-20, H * 0.665, W + 40, H * 0.335);

    drawWater(ctx, env, t);

    ctx.save();
    ctx.translate(-px * W * 0.008, 0);
    for (var j = 0; j < acacias.length; j++) {
      var tr = acacias[j];
      drawAcacia(ctx, W * tr.x, H * 0.69, H * 0.2 * tr.s);
    }
    var ah = H * 0.2 * 0.9;
    var ax = W * 0.14;
    for (var wn = 0; wn < 4; wn++) {
      var nx = ax + (wn - 1.5) * ah * 0.12;
      var ny = H * 0.69 - ah * (0.68 - Math.abs(wn - 1.5) * 0.03);
      ctx.strokeStyle = '#6a4a2f';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(nx, ny - ah * 0.14);
      ctx.lineTo(nx, ny - ah * 0.05);
      ctx.stroke();
      ell(ctx, nx, ny, ah * 0.035, ah * 0.06, '#8c8a4a');
      ell(ctx, nx, ny + ah * 0.012, ah * 0.016, ah * 0.018, '#4a4224');
    }
    for (var b = 0; b < farBaobabs.length; b++) {
      drawBaobab(ctx, W * farBaobabs[b].x, H * 0.69, H * farBaobabs[b].h);
    }
    for (var m = 0; m < farTermites.length; m++) {
      drawTermite(ctx, W * farTermites[m].x, H * 0.695, H * farTermites[m].h);
    }
    for (var fb = 0; fb < farBushes.length; fb++) {
      drawBush(ctx, W * farBushes[fb].x, H * farBushes[fb].y, 64 * env.baseScale * farBushes[fb].s, t, fb * 2.3);
    }
    ctx.restore();

    drawGrass(ctx, env, t, 0, 0.80);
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

  function foreground(ctx, env, t) {
    drawGrass(ctx, env, t, 0.80, 1.01);
    drawTallGrass(ctx, env, t);
    drawForegroundFrame(ctx, env, t);
    if (env.night) {
      var W = env.W, H = env.H;
      var g = ctx.createLinearGradient(0, H * 0.16, 0, H);
      g.addColorStop(0, 'rgba(8,14,42,0)');
      g.addColorStop(0.42, 'rgba(8,14,42,.30)');
      g.addColorStop(1, 'rgba(8,14,42,.52)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      drawFireflies(ctx, env, t);
    } else {
      drawMotes(ctx, env, t);
    }
  }

  SC.registerScene({
    id: 'savane',
    name: 'Savane',
    tagline: "Cinq plans de profondeur, baobabs, termitières, rochers, tronc creux et point d'eau : les animaux sortent de derrière le décor quand le calme s'installe.",
    rows: [
      { y: 0.695, scale: 0.50, panK: 0.008 },
      { y: 0.735, scale: 0.64, panK: 0.012 },
      { y: 0.80, scale: 0.82, panK: 0.019 },
      { y: 0.875, scale: 1.02, panK: 0.028 },
      { y: 0.955, scale: 1.22, panK: 0.038 }
    ],
    shadows: true,
    backdrop: backdrop,
    foreground: foreground,
    rowCover: rowCover,
    animals: SC.savaneAnimals || []
  });
})(window.SC);
