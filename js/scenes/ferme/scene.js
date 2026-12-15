(function (SC) {
  'use strict';
  var ell = SC.ell, rr = SC.rr;

  var clouds = (function () {
    var r = SC.rng(207);
    return Array.from({ length: 5 }, function () {
      return { x: r(), y: 0.06 + r() * 0.2, s: 0.6 + r() * 0.7, v: 0.004 + r() * 0.005 };
    });
  })();

  var grass = (function () {
    var r = SC.rng(221);
    return Array.from({ length: 44 }, function () {
      return { x: r(), y: 0.70 + r() * 0.29, s: 0.5 + r() * 0.8, p: r() * 6.28 };
    });
  })();

  var tall = (function () {
    var r = SC.rng(277);
    return Array.from({ length: 24 }, function () {
      return { x: r(), s: 0.7 + r() * 0.6, p: r() * 6.28 };
    });
  })();

  var stars = (function () {
    var r = SC.rng(321);
    return Array.from({ length: 64 }, function () {
      return { x: r(), y: r() * 0.6, s: 0.6 + r() * 1.4, p: r() * 6.28, v: 0.5 + r() * 1.7 };
    });
  })();

  var fireflies = (function () {
    var r = SC.rng(331);
    return Array.from({ length: 16 }, function () {
      return { x: r(), y: 0.58 + r() * 0.36, s: 0.6 + r(), p: r() * 6.28, v: 0.4 + r() * 0.8 };
    });
  })();

  var pond = { x: 0.62, y: 0.86, rx: 0.115, ry: 0.026 };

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

  function drawTree(ctx, x, y, h, apples, sway) {
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 0, h * 0.12, h * 0.025, 'rgba(40,60,30,.2)');
    ctx.fillStyle = '#7b5a3a';
    ctx.beginPath();
    ctx.moveTo(-h * 0.05, 0);
    ctx.quadraticCurveTo(-h * 0.035, -h * 0.3, -h * 0.03, -h * 0.52);
    ctx.lineTo(h * 0.03, -h * 0.52);
    ctx.quadraticCurveTo(h * 0.04, -h * 0.3, h * 0.06, 0);
    ctx.closePath();
    ctx.fill();
    var sx = sway || 0;
    var blocks = [
      [-0.24, -0.56, 0.2, 0.16, '#4f7a3a'],
      [0.22, -0.58, 0.21, 0.17, '#4a7336'],
      [0, -0.76, 0.24, 0.18, '#5d8a44'],
      [-0.1, -0.62, 0.19, 0.15, '#66954b'],
      [0.13, -0.68, 0.17, 0.14, '#5d8a44']
    ];
    for (var i = 0; i < blocks.length; i++) {
      var b = blocks[i];
      ell(ctx, b[0] * h + sx, b[1] * h, b[2] * h, b[3] * h, b[4]);
    }
    if (apples) {
      var pts = [[-0.18, -0.58], [0.14, -0.66], [0.02, -0.52], [-0.05, -0.72], [0.26, -0.56], [-0.28, -0.46]];
      for (var j = 0; j < pts.length; j++) {
        ell(ctx, pts[j][0] * h + sx, pts[j][1] * h, h * 0.018, h * 0.02, '#d94b33');
      }
    }
    ctx.restore();
  }

  function drawBarn(ctx, x, y, w, night) {
    var wall = night ? '#7a3a34' : '#b8483a';
    var wallD = night ? '#5f2c2a' : '#97392e';
    var roof = night ? '#3a2f33' : '#6f4a3a';
    var trim = night ? '#cfc6b8' : '#f6efe0';
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 0, w * 0.56, w * 0.05, 'rgba(30,40,20,.2)');
    // walls
    rr(ctx, -w * 0.44, -w * 0.62, w * 0.88, w * 0.62, w * 0.02, wall);
    // roof (gambrel-ish)
    ctx.fillStyle = roof;
    ctx.beginPath();
    ctx.moveTo(-w * 0.52, -w * 0.6);
    ctx.lineTo(-w * 0.34, -w * 0.86);
    ctx.lineTo(w * 0.34, -w * 0.86);
    ctx.lineTo(w * 0.52, -w * 0.6);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = trim;
    ctx.lineWidth = Math.max(2, w * 0.025);
    ctx.beginPath();
    ctx.moveTo(-w * 0.5, -w * 0.6);
    ctx.lineTo(w * 0.5, -w * 0.6);
    ctx.stroke();
    // white cross on doors
    ctx.strokeStyle = trim;
    ctx.lineWidth = Math.max(2, w * 0.022);
    ctx.strokeRect(-w * 0.2, -w * 0.44, w * 0.4, w * 0.44);
    ctx.beginPath();
    ctx.moveTo(-w * 0.2, -w * 0.44);
    ctx.lineTo(w * 0.2, 0);
    ctx.moveTo(w * 0.2, -w * 0.44);
    ctx.lineTo(-w * 0.2, 0);
    ctx.stroke();
    // hayloft window
    if (night) {
      ell(ctx, 0, -w * 0.66, w * 0.13, w * 0.13, 'rgba(255,214,106,.28)');
      ell(ctx, 0, -w * 0.66, w * 0.075, w * 0.075, '#ffd66a');
    } else {
      ell(ctx, 0, -w * 0.66, w * 0.075, w * 0.075, '#3a2a22');
    }
    ctx.strokeStyle = trim;
    ctx.lineWidth = Math.max(1.5, w * 0.018);
    ctx.beginPath();
    ctx.moveTo(-w * 0.075, -w * 0.66);
    ctx.lineTo(w * 0.075, -w * 0.66);
    ctx.moveTo(0, -w * 0.735);
    ctx.lineTo(0, -w * 0.585);
    ctx.stroke();
    ctx.restore();
  }

  function drawSilo(ctx, x, y, h, night) {
    var body = night ? '#6f7478' : '#9aa4a8';
    var bodyD = night ? '#585d61' : '#7c878c';
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 0, h * 0.2, h * 0.03, 'rgba(30,40,20,.2)');
    rr(ctx, -h * 0.16, -h * 0.86, h * 0.32, h * 0.86, h * 0.03, body);
    ctx.fillStyle = bodyD;
    rr(ctx, h * 0.04, -h * 0.86, h * 0.12, h * 0.86, h * 0.02, bodyD);
    ell(ctx, 0, -h * 0.86, h * 0.17, h * 0.16, night ? '#7a5a4e' : '#a65a44');
    ell(ctx, 0, -h * 0.94, h * 0.06, h * 0.04, night ? '#5f463e' : '#8a4636');
    ctx.strokeStyle = 'rgba(40,45,50,.3)';
    ctx.lineWidth = Math.max(1, h * 0.008);
    for (var i = 1; i <= 4; i++) {
      var ly = -h * 0.86 + i * h * 0.16;
      ctx.beginPath();
      ctx.moveTo(-h * 0.16, ly);
      ctx.lineTo(h * 0.16, ly);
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
      var pxp = (g.x - pond.x) / (pond.rx * 1.05);
      var pyp = (g.y - pond.y) / (pond.ry * 2.4);
      if (pxp * pxp + pyp * pyp < 1) continue;
      var gx = g.x * W - px * W * 0.018;
      var gy = g.y * H;
      var sway = Math.sin(t * 1.4 + g.p) * 3 * g.s;
      var gh = 9 * g.s * bs;
      ctx.strokeStyle = g.y > 0.8 ? 'rgba(94,128,60,.8)' : 'rgba(118,142,70,.65)';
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

  function drawGrassClump(ctx, x, y, h, seed, t, color) {
    var n = 8;
    ctx.save();
    ctx.translate(x, y);
    ctx.lineCap = 'round';
    ctx.strokeStyle = color || 'rgba(96,132,62,.94)';
    for (var i = 0; i < n; i++) {
      var f = (i - (n - 1) / 2) / ((n - 1) / 2);
      var lean = f * h * 0.32 + Math.sin(t * 1.3 + seed + i * 0.6) * h * 0.06;
      var bh = h * (1 - Math.abs(f) * 0.42) * (0.82 + 0.18 * Math.sin(seed * 3 + i * 1.7));
      ctx.lineWidth = Math.max(1.5, h * 0.05);
      ctx.beginPath();
      ctx.moveTo(f * h * 0.18, 0);
      ctx.quadraticCurveTo(f * h * 0.22 + lean * 0.3, -bh * 0.6, f * h * 0.26 + lean, -bh);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawBush(ctx, x, y, w, t, seed) {
    var sway = Math.sin(t * 1.1 + (seed || 0)) * w * 0.01;
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 0, w * 0.5, w * 0.08, 'rgba(40,60,25,.18)');
    ell(ctx, -w * 0.22 + sway, -w * 0.18, w * 0.28, w * 0.2, '#4c6e37');
    ell(ctx, w * 0.22 + sway, -w * 0.2, w * 0.3, w * 0.22, '#466630');
    ell(ctx, sway, -w * 0.3, w * 0.34, w * 0.26, '#587c3d');
    ell(ctx, -w * 0.1 + sway, -w * 0.36, w * 0.2, w * 0.15, '#6d944a');
    ell(ctx, w * 0.16 + sway, -w * 0.32, w * 0.18, w * 0.13, '#658c44');
    for (var i = 0; i < 4; i++) {
      var fx = (-0.22 + i * 0.15) * w + sway;
      var fy = -(0.24 + (i % 2) * 0.1) * w;
      ell(ctx, fx, fy, w * 0.018, w * 0.018, i % 2 ? '#f2d06a' : '#f6ead2');
    }
    ctx.restore();
  }

  function drawHayBale(ctx, x, y, w, t) {
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 0, w * 0.5, w * 0.07, 'rgba(40,50,20,.2)');
    var r = w * 0.34;
    ell(ctx, 0, -r, r, r * 0.92, '#e3b653');
    ell(ctx, 0, -r, r * 0.82, r * 0.76, '#ecc26a');
    ctx.strokeStyle = 'rgba(160,112,42,.55)';
    ctx.lineWidth = Math.max(1.2, w * 0.014);
    ctx.lineCap = 'round';
    for (var i = 0; i < 4; i++) {
      var rr2 = r * (0.2 + i * 0.19);
      ctx.beginPath();
      ctx.ellipse(0, -r, rr2, rr2 * 0.92, 0, i * 0.7, i * 0.7 + Math.PI * 1.4);
      ctx.stroke();
    }
    ell(ctx, -r * 0.18, -r * 1.34, r * 0.16, r * 0.07, 'rgba(255,240,190,.35)');
    ctx.strokeStyle = '#b98a3d';
    ctx.lineWidth = Math.max(1.5, w * 0.018);
    ctx.beginPath();
    ctx.moveTo(-r * 1.02, -r * 0.9);
    ctx.lineTo(-r * 1.02, -r * 0.1);
    ctx.stroke();
    ctx.restore();
  }

  function drawFence(ctx, x, y, w) {
    ctx.save();
    ctx.translate(x, y);
    var wood = '#c08f57';
    var woodD = '#8f6438';
    var ph = w * 0.42;
    for (var i = -1; i <= 1; i++) {
      var px = i * w * 0.34;
      rr(ctx, px - w * 0.04, -ph, w * 0.08, ph, w * 0.015, wood);
      ell(ctx, px, -ph, w * 0.04, w * 0.025, woodD);
    }
    rr(ctx, -w * 0.45, -ph * 0.72, w * 0.9, w * 0.06, w * 0.02, wood);
    rr(ctx, -w * 0.45, -ph * 0.36, w * 0.9, w * 0.06, w * 0.02, wood);
    ctx.strokeStyle = 'rgba(120,80,40,.4)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-w * 0.45, -ph * 0.72);
    ctx.lineTo(w * 0.45, -ph * 0.72);
    ctx.moveTo(-w * 0.45, -ph * 0.36);
    ctx.lineTo(w * 0.45, -ph * 0.36);
    ctx.stroke();
    ell(ctx, 0, 0, w * 0.48, w * 0.04, 'rgba(40,50,20,.15)');
    ctx.restore();
  }

  function drawReeds(ctx, x, y, h, t) {
    var sway = Math.sin(t * 1.3) * 4;
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = '#6f9a4c';
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    for (var i = -3; i <= 3; i++) {
      var bh = h * (0.7 + 0.3 * Math.sin(i * 1.7));
      ctx.beginPath();
      ctx.moveTo(i * h * 0.09, 0);
      ctx.quadraticCurveTo(i * h * 0.1 + sway * 0.3, -bh * 0.6, i * h * 0.14 + sway, -bh);
      ctx.stroke();
      if (i % 2 === 0) ell(ctx, i * h * 0.14 + sway, -bh, h * 0.035, h * 0.09, '#8fa84e', sway * 0.01);
    }
    ctx.restore();
  }

  function drawTrough(ctx, x, y, w) {
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 0, w * 0.5, w * 0.05, 'rgba(40,50,20,.18)');
    rr(ctx, -w * 0.42, -w * 0.16, w * 0.84, w * 0.16, w * 0.02, '#a67848');
    rr(ctx, -w * 0.44, -w * 0.26, w * 0.88, w * 0.1, w * 0.03, '#8f6438');
    ell(ctx, 0, -w * 0.24, w * 0.36, w * 0.045, '#8fc0d0');
    ell(ctx, -w * 0.1, -w * 0.25, w * 0.16, w * 0.02, 'rgba(255,255,255,.4)');
    rr(ctx, -w * 0.38, -w * 0.28, w * 0.05, w * 0.2, 2, '#7b5430');
    rr(ctx, w * 0.33, -w * 0.28, w * 0.05, w * 0.2, 2, '#7b5430');
    ctx.restore();
  }

  function drawCart(ctx, x, y, w) {
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 0, w * 0.5, w * 0.05, 'rgba(40,50,20,.18)');
    // tray
    rr(ctx, -w * 0.42, -w * 0.34, w * 0.84, w * 0.18, w * 0.02, '#b08050');
    rr(ctx, -w * 0.42, -w * 0.34, w * 0.84, w * 0.06, w * 0.02, '#8f6438');
    // back board
    rr(ctx, -w * 0.42, -w * 0.42, w * 0.06, w * 0.24, 2, '#8f6438');
    // handle
    ctx.strokeStyle = '#8f6438';
    ctx.lineWidth = Math.max(2, w * 0.045);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(w * 0.38, -w * 0.26);
    ctx.lineTo(w * 0.6, -w * 0.12);
    ctx.stroke();
    // wheel
    var wr = w * 0.24;
    var wx = -w * 0.1, wy = -wr;
    ell(ctx, wx, wy, wr, wr, '#7b5430');
    ell(ctx, wx, wy, wr * 0.76, wr * 0.76, '#d9b06a');
    ell(ctx, wx, wy, wr * 0.2, wr * 0.2, '#7b5430');
    ctx.strokeStyle = 'rgba(90,60,30,.7)';
    ctx.lineWidth = Math.max(1.2, w * 0.016);
    for (var i = 0; i < 6; i++) {
      var a = i * Math.PI / 3;
      ctx.beginPath();
      ctx.moveTo(wx + Math.cos(a) * wr * 0.18, wy + Math.sin(a) * wr * 0.18);
      ctx.lineTo(wx + Math.cos(a) * wr * 0.74, wy + Math.sin(a) * wr * 0.74);
      ctx.stroke();
    }
    ell(ctx, w * 0.32, -w * 0.06, w * 0.07, w * 0.05, '#8f6438');
    ctx.restore();
  }

  function drawWoodPile(ctx, x, y, w) {
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 0, w * 0.5, w * 0.05, 'rgba(40,50,20,.18)');
    var r = w * 0.085;
    var cols = ['#c99a5c', '#b5854a', '#d2a86a', '#a67848'];
    for (var row = 0; row < 3; row++) {
      var n = 4 - row;
      for (var i = 0; i < n; i++) {
        var cx = (i - (n - 1) / 2) * r * 2.05 + (row % 2) * r * 0.2;
        var cy = -r - row * r * 1.72;
        ell(ctx, cx, cy, r, r, cols[(row + i) % cols.length]);
        ell(ctx, cx, cy, r * 0.55, r * 0.55, '#d8b382');
        ctx.strokeStyle = 'rgba(90,60,30,.5)';
        ctx.lineWidth = Math.max(1, w * 0.01);
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.3, 0.3, 4.2);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function drawKennel(ctx, x, y, w) {
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 0, w * 0.48, w * 0.05, 'rgba(40,50,20,.18)');
    rr(ctx, -w * 0.36, -w * 0.42, w * 0.72, w * 0.42, w * 0.02, '#c08f57');
    ctx.fillStyle = '#b84a3a';
    ctx.beginPath();
    ctx.moveTo(-w * 0.44, -w * 0.4);
    ctx.lineTo(0, -w * 0.66);
    ctx.lineTo(w * 0.44, -w * 0.4);
    ctx.closePath();
    ctx.fill();
    ell(ctx, 0, -w * 0.17, w * 0.13, w * 0.16, '#4a3423');
    ell(ctx, 0, -w * 0.14, w * 0.1, w * 0.13, '#2f2116');
    ctx.strokeStyle = 'rgba(90,60,30,.4)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-w * 0.34, -w * 0.24);
    ctx.lineTo(w * 0.34, -w * 0.24);
    ctx.stroke();
    ctx.restore();
  }

  function drawCoop(ctx, x, y, w) {
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 0, w * 0.5, w * 0.05, 'rgba(40,50,20,.18)');
    rr(ctx, -w * 0.38, -w * 0.5, w * 0.76, w * 0.5, w * 0.02, '#d9b06a');
    ctx.fillStyle = '#8f5a3a';
    ctx.beginPath();
    ctx.moveTo(-w * 0.46, -w * 0.48);
    ctx.lineTo(-w * 0.16, -w * 0.74);
    ctx.lineTo(w * 0.16, -w * 0.74);
    ctx.lineTo(w * 0.46, -w * 0.48);
    ctx.closePath();
    ctx.fill();
    ell(ctx, 0, -w * 0.2, w * 0.11, w * 0.13, '#4a3423');
    // ramp
    ctx.strokeStyle = '#a67848';
    ctx.lineWidth = Math.max(3, w * 0.07);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-w * 0.06, -w * 0.08);
    ctx.lineTo(-w * 0.28, 0);
    ctx.stroke();
    ell(ctx, 0, -w * 0.56, w * 0.06, w * 0.06, '#4a3423');
    ctx.restore();
  }

  function drawWater(ctx, env, t) {
    var W = env.W, H = env.H, bs = env.baseScale;
    var px = env.panX || 0;
    var wx = pond.x * W - px * W * 0.024;
    var wy = pond.y * H, rx = pond.rx * W, ry = pond.ry * H;
    ell(ctx, wx, wy + ry * 0.25, rx * 1.12, ry * 1.25, 'rgba(90,70,40,.22)');
    ell(ctx, wx, wy, rx, ry, '#7fb0c4');
    ell(ctx, wx, wy, rx * 0.88, ry * 0.8, '#a3ccd9');
    ell(ctx, wx - rx * 0.25, wy - ry * 0.2, rx * 0.42, ry * 0.3, 'rgba(255,255,255,.5)');
    ell(ctx, wx + rx * 0.3, wy + ry * 0.15, rx * 0.22, ry * 0.18, 'rgba(255,255,255,.35)');
    if (env.night) {
      ell(ctx, wx - rx * 0.2, wy - ry * 0.18, rx * 0.34, ry * 0.26, 'rgba(220,235,255,.45)');
    }
    var sway = Math.sin(t * 1.3) * 4;
    ctx.strokeStyle = '#6f9a4c';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    for (var i = 0; i < 10; i++) {
      var side = i < 5 ? -1 : 1;
      var k = (i % 5) / 4;
      var bx = wx + side * rx * (0.78 + k * 0.26);
      var by = wy + ry * (0.45 - k * 0.6);
      var bh = (18 + (i % 3) * 6) * (0.55 + bs * 0.45);
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.quadraticCurveTo(bx + sway * 0.4, by - bh * 0.6, bx + sway * (0.7 + k * 0.3), by - bh);
      ctx.stroke();
    }
  }

  function drawMotes(ctx, env, t) {
    var W = env.W, H = env.H;
    var px = env.panX || 0;
    for (var i = 0; i < 12; i++) {
      var mx = ((i * 0.083 + t * 0.004) % 1) * W - px * W * 0.03;
      var my = (0.55 + ((i * 0.137) % 0.4)) * H + Math.sin(t * 0.7 + i) * 14;
      var a = 0.2 + 0.18 * Math.sin(t * 1.1 + i * 1.3);
      if (a <= 0.02) continue;
      ell(ctx, mx, my, 2.2, 2.2, 'rgba(255,244,200,' + a.toFixed(2) + ')');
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
      var sway = Math.sin(t * 1.2 + g.p) * 8 * g.s;
      ctx.strokeStyle = 'rgba(78,112,52,.85)';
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
    var wl = 210 * bs;
    var wr = 230 * bs;
    drawBush(ctx, -wl * 0.1, H + H * 0.05, wl, t, 1.2);
    drawGrassClump(ctx, W * 0.02, H + 8, H * 0.13, 4, t, 'rgba(70,102,46,.96)');
    drawBush(ctx, W + wr * 0.1, H + H * 0.055, wr, t, 2.6);
    drawGrassClump(ctx, W * 0.98, H + 8, H * 0.14, 14, t, 'rgba(70,102,46,.96)');
    ctx.restore();
  }

  var rowDecor = [
    [
      { kind: 'hay', x: 0.06, s: 0.75 }, { kind: 'grass', x: 0.115, s: 0.8 },
      { kind: 'hay', x: 0.19, s: 0.85 }, { kind: 'grass', x: 0.26, s: 0.8 },
      { kind: 'fence', x: 0.33, s: 0.85 }, { kind: 'grass', x: 0.40, s: 0.85 },
      { kind: 'bush', x: 0.47, s: 0.7 }, { kind: 'grass', x: 0.55, s: 0.8 },
      { kind: 'hay', x: 0.63, s: 0.8 }, { kind: 'grass', x: 0.70, s: 0.85 },
      { kind: 'bush', x: 0.78, s: 0.85 }, { kind: 'grass', x: 0.86, s: 0.8 },
      { kind: 'fence', x: 0.93, s: 0.75 }
    ],
    [
      { kind: 'hay', x: 0.04, s: 0.8 }, { kind: 'grass', x: 0.115, s: 0.8 },
      { kind: 'bush', x: 0.19, s: 0.75 }, { kind: 'grass', x: 0.26, s: 0.85 },
      { kind: 'hay', x: 0.35, s: 0.9 }, { kind: 'grass', x: 0.43, s: 0.8 },
      { kind: 'kennel', x: 0.51, s: 0.8 }, { kind: 'grass', x: 0.60, s: 0.85 },
      { kind: 'fence', x: 0.66, s: 0.8 }, { kind: 'bush', x: 0.84, s: 0.85 },
      { kind: 'grass', x: 0.92, s: 0.8 }, { kind: 'hay', x: 0.97, s: 0.75 }
    ],
    [
      { kind: 'hay', x: 0.03, s: 0.9 }, { kind: 'grass', x: 0.10, s: 0.85 },
      { kind: 'hay', x: 0.20, s: 0.95 }, { kind: 'grass', x: 0.285, s: 0.8 },
      { kind: 'bush', x: 0.37, s: 0.85 }, { kind: 'grass', x: 0.45, s: 0.85 },
      { kind: 'reeds', x: 0.52, s: 0.9 }, { kind: 'reeds', x: 0.75, s: 1 },
      { kind: 'cart', x: 0.80, s: 0.75 }, { kind: 'grass', x: 0.86, s: 0.8 },
      { kind: 'hay', x: 0.93, s: 0.8 }
    ],
    [
      { kind: 'wood', x: 0.04, s: 0.85 }, { kind: 'grass', x: 0.115, s: 0.85 },
      { kind: 'hay', x: 0.26, s: 0.95 }, { kind: 'grass', x: 0.345, s: 0.8 },
      { kind: 'bush', x: 0.42, s: 0.65 }, { kind: 'grass', x: 0.46, s: 0.85 },
      { kind: 'cart', x: 0.49, s: 0.9 }, { kind: 'grass', x: 0.64, s: 0.8 },
      { kind: 'bush', x: 0.79, s: 0.7 }, { kind: 'grass', x: 0.83, s: 0.85 },
      { kind: 'fence', x: 0.90, s: 0.85 }, { kind: 'grass', x: 0.96, s: 0.8 }
    ]
  ];

  function rowCover(ctx, env, t, rowIndex, row) {
    var W = env.W, H = env.H, bs = env.baseScale;
    var px = env.panX || 0;
    var panK = row.panK !== undefined ? row.panK : 0.012;
    var shift = -px * W * panK;
    var baseY = row.y * H + 2;
    var list = rowDecor[rowIndex] || [];
    var grassH = [26, 36, 48, 66][rowIndex] || 36;
    var bushW = [56, 78, 100, 132][rowIndex] || 70;
    var hayW = [50, 70, 92, 118][rowIndex] || 70;
    var fenceW = [64, 88, 112, 140][rowIndex] || 80;
    var cartW = [70, 96, 120, 150][rowIndex] || 90;
    var grassCols = [
      'rgba(110,140,68,.90)', 'rgba(100,132,62,.93)',
      'rgba(90,124,56,.95)', 'rgba(80,114,50,.97)'
    ];

    for (var i = 0; i < list.length; i++) {
      var it = list[i];
      var x = W * (0.05 + 0.9 * it.x) + shift;
      if (it.kind === 'grass') {
        drawGrassClump(ctx, x, baseY, grassH * bs * it.s, i * 1.7 + rowIndex * 3, t, grassCols[rowIndex]);
      } else if (it.kind === 'bush') {
        drawBush(ctx, x, baseY, bushW * bs * it.s, t, i * 2.1);
      } else if (it.kind === 'hay') {
        drawHayBale(ctx, x, baseY, hayW * bs * it.s, t);
      } else if (it.kind === 'fence') {
        drawFence(ctx, x, baseY, fenceW * bs * it.s);
      } else if (it.kind === 'reeds') {
        drawReeds(ctx, x, baseY, 54 * bs * it.s, t);
      } else if (it.kind === 'kennel') {
        drawKennel(ctx, x, baseY, 62 * bs * it.s);
      } else if (it.kind === 'wood') {
        drawWoodPile(ctx, x, baseY, 72 * bs * it.s);
      } else if (it.kind === 'cart') {
        drawCart(ctx, x, baseY, cartW * bs * it.s);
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
      sky.addColorStop(0, '#6db7e0');
      sky.addColorStop(0.5, '#bfe3ea');
      sky.addColorStop(0.84, '#f4efc4');
      sky.addColorStop(1, '#f9f0cc');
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
    } else {
      var sg = ctx.createRadialGradient(sx, sy, sr * 0.4, sx, sy, sr * 4);
      sg.addColorStop(0, 'rgba(255,232,150,.7)');
      sg.addColorStop(1, 'rgba(255,232,150,0)');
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
      var col = night ? 'rgba(190,205,235,.16)' : 'rgba(255,255,255,.75)';
      ell(ctx, cx, cy, cs * 2.1, cs * 0.8, col);
      ell(ctx, cx - cs * 0.9, cy + cs * 0.1, cs * 1.1, cs * 0.65, col);
      ell(ctx, cx + cs * 0.8, cy + cs * 0.12, cs * 1.3, cs * 0.7, col);
      ell(ctx, cx + cs * 0.1, cy - cs * 0.45, cs * 1.0, cs * 0.7, col);
    }

    ctx.save();
    ctx.translate(-px * W * 0.004, 0);
    hillLayer(ctx, W + 80, H, H * 0.675, H * 0.075, night ? '#2c3a4a' : '#b7d49a', 0.6, -40);
    hillLayer(ctx, W + 80, H, H * 0.68, H * 0.045, night ? '#24303e' : '#9ec27f', 2.4, -40);
    ctx.restore();

    var gg = ctx.createLinearGradient(0, H * 0.66, 0, H);
    if (night) {
      gg.addColorStop(0, '#5c6e58');
      gg.addColorStop(0.4, '#4c5c4c');
      gg.addColorStop(1, '#3f4c42');
    } else {
      gg.addColorStop(0, '#a2ca7c');
      gg.addColorStop(0.4, '#88b663');
      gg.addColorStop(1, '#729d52');
    }
    ctx.fillStyle = gg;
    ctx.fillRect(-20, H * 0.665, W + 40, H * 0.335);

    drawWater(ctx, env, t);

    ctx.save();
    ctx.translate(-px * W * 0.008, 0);
    drawTree(ctx, W * 0.055, H * 0.698, H * 0.22, false, Math.sin(t * 0.8) * 2);
    drawTree(ctx, W * 0.32, H * 0.70, H * 0.27, true, Math.sin(t * 0.7 + 1) * 2);
    drawTree(ctx, W * 0.565, H * 0.695, H * 0.14, false, Math.sin(t * 0.9 + 2) * 1.5);
    drawTree(ctx, W * 0.985, H * 0.70, H * 0.2, false, Math.sin(t * 0.8 + 3) * 1.5);
    drawBarn(ctx, W * 0.765, H * 0.70, H * 0.34, night);
    drawSilo(ctx, W * 0.945, H * 0.70, H * 0.25, night);
    ctx.restore();

    drawGrass(ctx, env, t, 0, 0.80);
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
    id: 'ferme',
    name: 'Ferme',
    tagline: "Grange, bottes de foin, clôtures et mare : les animaux de la ferme sortent de derrière le décor quand le calme s'installe.",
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
    animals: SC.fermeAnimals || []
  });
})(window.SC);
