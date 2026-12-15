(function (SC) {
  'use strict';
  var ell = SC.ell;

  var clouds = (function () {
    var r = SC.rng(7);
    return Array.from({ length: 6 }, function () {
      return { x: r(), y: 0.06 + r() * 0.24, s: 0.6 + r() * 0.8, v: 0.004 + r() * 0.006 };
    });
  })();

  var grass = (function () {
    var r = SC.rng(21);
    return Array.from({ length: 78 }, function () {
      return { x: r(), y: 0.68 + r() * 0.32, s: 0.5 + r() * 0.8, p: r() * 6.28 };
    });
  })();

  var trees = [
    { x: 0.13, s: 1.0 },
    { x: 0.93, s: 1.12 },
    { x: 0.64, s: 0.55 }
  ];

  var pond = { x: 0.63, y: 0.815, rx: 0.105, ry: 0.024 };

  var termites = [
    { x: 0.455, s: 0.75 },
    { x: 0.72, s: 0.55 },
    { x: 0.045, s: 0.9 }
  ];

  var bushes = [
    { x: 0.06, y: 0.70, s: 0.8 },
    { x: 0.27, y: 0.695, s: 0.55 },
    { x: 0.96, y: 0.705, s: 0.75 },
    { x: 0.51, y: 0.688, s: 0.45 }
  ];

  var rocks = [
    { x: 0.775, y: 0.845, s: 1.0 },
    { x: 0.48, y: 0.87, s: 0.65 },
    { x: 0.08, y: 0.895, s: 0.8 }
  ];

  var skyBirds = (function () {
    var r = SC.rng(33);
    return Array.from({ length: 5 }, function () {
      return { x: r(), y: 0.08 + r() * 0.2, s: 0.6 + r() * 0.7, v: 0.008 + r() * 0.008, p: r() * 6 };
    });
  })();

  var cover = (function () {
    var r = SC.rng(93);
    var rows = [];
    for (var row = 0; row < 3; row++) {
      var arr = [];
      var n = row === 0 ? 26 : row === 1 ? 30 : 34;
      for (var i = 0; i < n; i++) {
        arr.push({ x: r(), s: 0.7 + r() * 0.8, p: r() * 6.28 });
      }
      rows.push(arr);
    }
    return rows;
  })();

  var motes = (function () {
    var r = SC.rng(51);
    return Array.from({ length: 16 }, function () {
      return { x: r(), y: 0.55 + r() * 0.4, s: 0.5 + r(), p: r() * 6.28 };
    });
  })();

  var tall = (function () {
    var r = SC.rng(77);
    return Array.from({ length: 44 }, function () {
      return { x: r(), s: 0.7 + r() * 0.8, p: r() * 6.28 };
    });
  })();

  function hillLayer(ctx, W, H, base, amp, color, seed) {
    ctx.beginPath();
    ctx.moveTo(0, H);
    ctx.lineTo(0, base);
    var segs = 5;
    for (var i = 0; i < segs; i++) {
      var x1 = W * (i + 1) / segs;
      var cx = W * (i + 0.5) / segs;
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
    for (var i = 0; i < grass.length; i++) {
      var g = grass[i];
      if (g.y < minY || g.y >= maxY) continue;
      var px = (g.x - pond.x) / (pond.rx * 1.05);
      var py = (g.y - pond.y) / (pond.ry * 2.4);
      if (px * px + py * py < 1) continue;
      var gx = g.x * W;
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

  function drawBaobab(ctx, x, y, h) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = '#7a5738';
    ctx.beginPath();
    ctx.moveTo(-h * 0.11, 0);
    ctx.quadraticCurveTo(-h * 0.07, -h * 0.45, -h * 0.045, -h * 0.72);
    ctx.lineTo(h * 0.045, -h * 0.72);
    ctx.quadraticCurveTo(h * 0.07, -h * 0.45, h * 0.12, 0);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#7a5738';
    ctx.lineWidth = Math.max(2, h * 0.03);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-h * 0.03, -h * 0.7);
    ctx.lineTo(-h * 0.24, -h * 0.86);
    ctx.moveTo(h * 0.02, -h * 0.7);
    ctx.lineTo(h * 0.25, -h * 0.88);
    ctx.moveTo(0, -h * 0.72);
    ctx.lineTo(0, -h * 0.94);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(90,62,38,.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-h * 0.03, -h * 0.2);
    ctx.quadraticCurveTo(-h * 0.01, -h * 0.45, -h * 0.02, -h * 0.64);
    ctx.moveTo(h * 0.04, -h * 0.12);
    ctx.quadraticCurveTo(h * 0.02, -h * 0.4, h * 0.03, -h * 0.6);
    ctx.stroke();

    var blobs = [
      [-0.24, -0.92, 0.14, 0.07], [-0.06, -1.0, 0.14, 0.06],
      [0.1, -0.98, 0.14, 0.06], [0.26, -0.93, 0.13, 0.06],
      [0.02, -0.9, 0.13, 0.06]
    ];
    blobs.forEach(function (b, i) {
      ell(ctx, b[0] * h, b[1] * h, b[2] * h, b[3] * h, i % 2 ? '#6b8a45' : '#587638');
    });
    ctx.restore();
  }

  function drawTermite(ctx, x, y, h) {
    ctx.fillStyle = '#a9784a';
    ctx.beginPath();
    ctx.moveTo(-h * 0.32, 0);
    ctx.quadraticCurveTo(-h * 0.12, -h * 0.5, -h * 0.05, -h * 0.95);
    ctx.quadraticCurveTo(0, -h * 1.05, h * 0.06, -h * 0.9);
    ctx.quadraticCurveTo(h * 0.18, -h * 0.45, h * 0.36, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(90,60,35,.28)';
    ctx.beginPath();
    ctx.moveTo(0, -h * 0.8);
    ctx.quadraticCurveTo(h * 0.1, -h * 0.4, h * 0.2, 0);
    ctx.lineTo(h * 0.02, 0);
    ctx.closePath();
    ctx.fill();
  }

  function drawBush(ctx, x, y, s) {
    ell(ctx, x - 20 * s, y - 8 * s, 18 * s, 12 * s, '#6f8a45');
    ell(ctx, x + 18 * s, y - 9 * s, 20 * s, 13 * s, '#5f7a3c');
    ell(ctx, x, y - 14 * s, 26 * s, 16 * s, '#7a9649');
    ell(ctx, x - 6 * s, y - 20 * s, 14 * s, 9 * s, '#8aa556');
  }

  function drawRock(ctx, x, y, s) {
    ell(ctx, x - 20 * s, y - 5 * s, 15 * s, 9 * s, '#a3927e');
    ell(ctx, x + 18 * s, y - 6 * s, 17 * s, 10 * s, '#7c6d5d');
    ell(ctx, x, y - 10 * s, 25 * s, 16 * s, '#8f7f6d');
    ell(ctx, x - 5 * s, y - 16 * s, 12 * s, 5 * s, 'rgba(255,255,255,.18)');
    ell(ctx, x + 8 * s, y - 4 * s, 10 * s, 4 * s, 'rgba(0,0,0,.1)');
  }

  function drawWater(ctx, env, t) {
    var W = env.W, H = env.H, bs = env.baseScale;
    var wx = pond.x * W, wy = pond.y * H, rx = pond.rx * W, ry = pond.ry * H;
    ell(ctx, wx, wy + ry * 0.25, rx * 1.12, ry * 1.25, 'rgba(110,80,40,.22)');
    ell(ctx, wx, wy, rx, ry, '#7fb0c4');
    ell(ctx, wx, wy, rx * 0.88, ry * 0.8, '#a3ccd9');
    ell(ctx, wx - rx * 0.25, wy - ry * 0.2, rx * 0.42, ry * 0.3, 'rgba(255,255,255,.5)');
    ell(ctx, wx + rx * 0.3, wy + ry * 0.15, rx * 0.22, ry * 0.18, 'rgba(255,255,255,.35)');

    var sway = Math.sin(t * 1.3) * 4;
    ctx.strokeStyle = '#6f8a45';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    for (var i = 0; i < 12; i++) {
      var side = i < 6 ? -1 : 1;
      var k = (i % 6) / 5;
      var bx = wx + side * rx * (0.72 + k * 0.32);
      var by = wy + ry * (0.5 - k * 0.6);
      var bh = (16 + (i % 3) * 6) * (0.6 + bs * 0.4);
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.quadraticCurveTo(bx + sway * 0.4, by - bh * 0.6, bx + sway * (0.7 + k * 0.3), by - bh);
      ctx.stroke();
    }
  }

  function drawSkyBirds(ctx, env, t) {
    var W = env.W, H = env.H;
    ctx.strokeStyle = 'rgba(60,55,50,.55)';
    ctx.lineCap = 'round';
    for (var i = 0; i < skyBirds.length; i++) {
      var b = skyBirds[i];
      var bx = (((b.x + t * b.v) % 1.25) - 0.12) * W;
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
    for (var i = 0; i < motes.length; i++) {
      var m = motes[i];
      var x = ((m.x + t * 0.006 * m.s) % 1) * W;
      var y = m.y * H + Math.sin(t * 0.7 + m.p) * 14;
      var a = 0.22 + 0.2 * Math.sin(t * 1.1 + m.p);
      if (a <= 0.02) continue;
      ell(ctx, x, y, 2.2 * m.s, 2.2 * m.s, 'rgba(255,244,200,' + a.toFixed(2) + ')');
    }
  }

  function drawTallGrass(ctx, env, t) {
    var W = env.W, H = env.H, bs = env.baseScale;
    ctx.lineCap = 'round';
    for (var i = 0; i < tall.length; i++) {
      var g = tall[i];
      if (g.x > 0.2 && g.x < 0.8 && i % 3 !== 0) continue;
      var gx = g.x * W, gy = H + 4;
      var h = 26 * g.s * bs;
      var sway = Math.sin(t * 1.2 + g.p) * 7 * g.s;
      ctx.strokeStyle = 'rgba(146,112,52,.78)';
      ctx.lineWidth = Math.max(2, 2.6 * g.s);
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.quadraticCurveTo(gx + sway * 0.3, gy - h * 0.6, gx + sway, gy - h);
      ctx.stroke();
    }
  }

  function rowCover(ctx, env, t, rowIndex, row) {
    var W = env.W, H = env.H, bs = env.baseScale;
    var items = cover[rowIndex] || [];
    var baseY = row.y * H + 2;
    var lenBase = (rowIndex === 0 ? 8 : rowIndex === 1 ? 12 : 17) * bs * (0.75 + row.scale * 0.25);
    var col = rowIndex === 0 ? 'rgba(142,126,63,.85)'
      : (rowIndex === 1 ? 'rgba(130,118,58,.88)' : 'rgba(114,108,52,.92)');
    ctx.lineCap = 'round';
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      if (rowIndex === 1 && Math.abs(it.x - pond.x) < pond.rx * 0.55) continue;
      var x = it.x * W;
      var h = lenBase * it.s;
      var sway = Math.sin(t * 1.5 + it.p) * 3 * it.s;
      ctx.strokeStyle = col;
      ctx.lineWidth = Math.max(1.5, (1.4 + rowIndex * 0.7) * bs * it.s);
      for (var b = -2; b <= 2; b++) {
        var bx = x + b * 4.2 * bs * it.s;
        var bh = h * (1 - Math.abs(b) * 0.13);
        ctx.beginPath();
        ctx.moveTo(bx, baseY);
        ctx.quadraticCurveTo(bx + sway * 0.3 + b * 0.6, baseY - bh * 0.6, bx + sway + b * 1.8, baseY - bh);
        ctx.stroke();
      }
    }
  }

  function backdrop(ctx, env, t) {
    var W = env.W, H = env.H;

    var skyBottom = H * 0.72;
    var sky = ctx.createLinearGradient(0, 0, 0, skyBottom);
    sky.addColorStop(0, '#63b0d8');
    sky.addColorStop(0.5, '#b9dedc');
    sky.addColorStop(0.82, '#f6e0aa');
    sky.addColorStop(1, '#f9e9bf');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, skyBottom);

    var sx = W * 0.78, sy = H * 0.19, sr = Math.min(W, H) * 0.075;
    var sg = ctx.createRadialGradient(sx, sy, sr * 0.4, sx, sy, sr * 4);
    sg.addColorStop(0, 'rgba(255,226,130,.75)');
    sg.addColorStop(1, 'rgba(255,226,130,0)');
    ctx.fillStyle = sg;
    ctx.fillRect(sx - sr * 4, sy - sr * 4, sr * 8, sr * 8);
    ell(ctx, sx, sy, sr, sr, '#ffd66a');
    ell(ctx, sx - sr * 0.25, sy - sr * 0.25, sr * 0.55, sr * 0.55, 'rgba(255,255,255,.25)');

    for (var i = 0; i < clouds.length; i++) {
      var c = clouds[i];
      var cx = (((c.x + t * c.v) % 1.3) - 0.15) * W;
      var cy = c.y * H;
      var cs = c.s * Math.min(W, H) * 0.035;
      var col = 'rgba(255,255,255,.72)';
      ell(ctx, cx, cy, cs * 2.1, cs * 0.8, col);
      ell(ctx, cx - cs * 0.9, cy + cs * 0.1, cs * 1.1, cs * 0.65, col);
      ell(ctx, cx + cs * 0.8, cy + cs * 0.12, cs * 1.3, cs * 0.7, col);
      ell(ctx, cx + cs * 0.1, cy - cs * 0.45, cs * 1.0, cs * 0.7, col);
    }

    drawSkyBirds(ctx, env, t);

    hillLayer(ctx, W, H, H * 0.68, H * 0.09, '#cfa76b', 0.4);
    hillLayer(ctx, W, H, H * 0.68, H * 0.055, '#c19459', 2.1);

    var gg = ctx.createLinearGradient(0, H * 0.66, 0, H);
    gg.addColorStop(0, '#d9b06a');
    gg.addColorStop(0.4, '#c99a55');
    gg.addColorStop(1, '#b98546');
    ctx.fillStyle = gg;
    ctx.fillRect(0, H * 0.665, W, H * 0.335);

    drawWater(ctx, env, t);

    for (var j = 0; j < trees.length; j++) {
      var tr = trees[j];
      drawAcacia(ctx, W * tr.x, H * 0.69, H * 0.2 * tr.s);
    }
    drawBaobab(ctx, W * 0.33, H * 0.688, H * 0.2);
    for (var m = 0; m < termites.length; m++) {
      drawTermite(ctx, W * termites[m].x, H * 0.695, H * 0.036 * termites[m].s);
    }
    for (var b = 0; b < bushes.length; b++) {
      drawBush(ctx, W * bushes[b].x, H * bushes[b].y, env.baseScale * bushes[b].s * 1.2);
    }
    for (var rk = 0; rk < rocks.length; rk++) {
      drawRock(ctx, W * rocks[rk].x, H * rocks[rk].y, env.baseScale * rocks[rk].s);
    }

    drawGrass(ctx, env, t, 0, 0.86);
  }

  function foreground(ctx, env, t) {
    drawGrass(ctx, env, t, 0.86, 1.01);
    drawTallGrass(ctx, env, t);
    drawMotes(ctx, env, t);
  }

  SC.registerScene({
    id: 'savane',
    name: 'Savane',
    tagline: "Acacias, herbes hautes et grand soleil : les animaux de la savane sortent quand la classe se calme.",
    rows: [
      { y: 0.72, scale: 0.62 },
      { y: 0.82, scale: 0.85 },
      { y: 0.93, scale: 1.12 }
    ],
    shadows: true,
    backdrop: backdrop,
    foreground: foreground,
    rowCover: rowCover,
    animals: SC.savaneAnimals || []
  });
})(window.SC);
