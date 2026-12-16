(function (SC) {
  'use strict';
  var ell = SC.ell, rr = SC.rr, line = SC.line;

  var bokeh = (function () {
    var r = SC.rng(1501);
    return Array.from({ length: 26 }, function () {
      return {
        x: r(), y: 0.06 + r() * 0.62, s: 0.5 + r() * 1.6,
        p: r() * 6.28, v: 0.14 + r() * 0.25,
        warm: r() < 0.5, a: 0.12 + r() * 0.16
      };
    });
  })();

  var dust = (function () {
    var r = SC.rng(1505);
    return Array.from({ length: 34 }, function () {
      return { x: r(), y: 0.1 + r() * 0.78, s: 0.5 + r() * 1.1, p: r() * 6.28, v: 0.2 + r() * 0.4 };
    });
  })();

  var farStems = (function () {
    var r = SC.rng(1507);
    return Array.from({ length: 16 }, function () {
      return { x: r(), h: 0.25 + r() * 0.5, w: 2.4 + r() * 3.4, lean: (r() - 0.5) * 80, c: r() < 0.5 ? 0 : 1, f: r() < 0.4, fc: r() };
    });
  })();

  var farFlowers = (function () {
    var r = SC.rng(1509);
    return Array.from({ length: 9 }, function () {
      return { x: r(), y: 0.34 + r() * 0.34, s: 0.55 + r() * 0.7, c: r() < 0.5 ? '#f7c0d0' : (r() < 0.6 ? '#f7e8a0' : '#c8b0f0') };
    });
  })();

  var dewSpots = (function () {
    var r = SC.rng(1513);
    return Array.from({ length: 14 }, function () {
      return { x: r(), y: 0.1 + r() * 0.75, s: 0.6 + r() * 1.1, p: r() * 6.28 };
    });
  })();

  var nightStars = (function () {
    var r = SC.rng(1519);
    return Array.from({ length: 44 }, function () {
      return { x: r(), y: 0.03 + r() * 0.58, s: 0.6 + r() * 1.3, p: r() * 6.28, v: 0.5 + r() * 1.4 };
    });
  })();

  var rowDecor = [
    [
      { kind: 'grass', x: 0.04, s: 1.0 }, { kind: 'clover', x: 0.25, s: 0.9 },
      { kind: 'daisy', x: 0.44, s: 0.9 }, { kind: 'moss', x: 0.62, s: 0.85 },
      { kind: 'grass', x: 0.78, s: 0.95 }, { kind: 'dandelion', x: 0.96, s: 0.85 }
    ],
    [
      { kind: 'leaf', x: 0.08, s: 0.9 }, { kind: 'pebble', x: 0.22, s: 0.85 },
      { kind: 'daisy', x: 0.36, s: 1.0 }, { kind: 'grass', x: 0.55, s: 0.95 },
      { kind: 'clover', x: 0.72, s: 0.9 }, { kind: 'pebble', x: 0.9, s: 1.0 },
      { kind: 'mushroom', x: 1.04, s: 0.8 }
    ],
    [
      { kind: 'pebble', x: 0.02, s: 1.0 }, { kind: 'twig', x: 0.14, s: 0.9 },
      { kind: 'leaf', x: 0.3, s: 0.95 }, { kind: 'mushroom', x: 0.44, s: 0.95 },
      { kind: 'grass', x: 0.62, s: 0.95 }, { kind: 'clover', x: 0.78, s: 0.9 },
      { kind: 'pebble', x: 0.94, s: 0.95 }
    ],
    [
      { kind: 'moss', x: 0.03, s: 1.0 }, { kind: 'pebble', x: 0.17, s: 1.0 },
      { kind: 'leaf', x: 0.34, s: 0.9 }, { kind: 'mushroom', x: 0.55, s: 0.9 },
      { kind: 'twig', x: 0.62, s: 0.9 }, { kind: 'pebble', x: 0.8, s: 1.0 },
      { kind: 'moss', x: 0.95, s: 0.95 }
    ]
  ];

  function drawGrassBlade(ctx, x, baseY, h, w, lean, col, colL, sway) {
    ctx.save();
    ctx.translate(x, baseY);
    ctx.strokeStyle = col;
    ctx.lineWidth = w;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(lean * 0.3 + sway * 0.4, -h * 0.55, lean + sway, -h);
    ctx.stroke();
    ctx.strokeStyle = colL;
    ctx.lineWidth = Math.max(1.4, w * 0.32);
    ctx.beginPath();
    ctx.moveTo(-w * 0.18, -h * 0.06);
    ctx.quadraticCurveTo(lean * 0.3 + sway * 0.4 - w * 0.18, -h * 0.55, lean + sway - w * 0.18, -h * 0.94);
    ctx.stroke();
    ctx.restore();
  }

  function drawLeaf(ctx, x, baseY, w, h, col, colD, colL, rot, vein) {
    ctx.save();
    ctx.translate(x, baseY);
    ctx.rotate(rot);
    // Petiole
    line(ctx, 0, 0, 0, -h * 0.24, colD, Math.max(3, w * 0.06));
    ctx.beginPath();
    ctx.moveTo(0, -h * 0.18);
    ctx.bezierCurveTo(-w * 0.55, -h * 0.34, -w * 0.5, -h * 0.86, 0, -h);
    ctx.bezierCurveTo(w * 0.5, -h * 0.86, w * 0.55, -h * 0.34, 0, -h * 0.18);
    ctx.closePath();
    ctx.fillStyle = col;
    ctx.fill();
    ell(ctx, -w * 0.1, -h * 0.6, w * 0.22, h * 0.3, colL, 0.12);
    ell(ctx, w * 0.22, -h * 0.46, w * 0.18, h * 0.28, colD, -0.25);
    if (vein) {
      ctx.strokeStyle = 'rgba(240,255,220,.35)';
      ctx.lineWidth = Math.max(1.4, w * 0.025);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, -h * 0.2);
      ctx.lineTo(0, -h * 0.93);
      for (var i = 0; i < 4; i++) {
        var vy = -h * (0.34 + i * 0.13);
        var vl = w * (0.3 - i * 0.04);
        ctx.moveTo(0, vy);
        ctx.lineTo(-vl, vy - h * 0.09);
        ctx.moveTo(0, vy);
        ctx.lineTo(vl, vy - h * 0.09);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawDaisy(ctx, x, baseY, w, h, t, seed, night) {
    var sway = Math.sin(t * 1.1 + (seed || 0)) * 5;
    var topX = sway;
    var topY = -h;
    ctx.save();
    ctx.translate(x, baseY);
    // Tige
    ctx.strokeStyle = night ? '#3d6250' : '#5f9a3e';
    ctx.lineWidth = Math.max(3.4, w * 0.075);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-w * 0.14 + sway * 0.3, -h * 0.5, topX, topY);
    ctx.stroke();
    ctx.strokeStyle = night ? '#5f8a70' : '#8fc05a';
    ctx.lineWidth = Math.max(1.4, w * 0.028);
    ctx.beginPath();
    ctx.moveTo(-w * 0.02, -h * 0.05);
    ctx.quadraticCurveTo(-w * 0.16 + sway * 0.3, -h * 0.5, topX - w * 0.02, topY + h * 0.04);
    ctx.stroke();
    // Petite feuille sur la tige
    ell(ctx, -w * 0.14, -h * 0.36, w * 0.2, h * 0.07, night ? '#3f6550' : '#7fb04a', -0.55);
    ell(ctx, w * 0.12, -h * 0.56, w * 0.18, h * 0.06, night ? '#4f7a60' : '#8fc05a', 0.5);
    // Petales
    var pc = w * 0.3;
    for (var i = 0; i < 10; i++) {
      var a = i * Math.PI / 5 + 0.1;
      ell(ctx, topX + Math.cos(a) * pc, topY + Math.sin(a) * pc * 0.8, w * 0.17, w * 0.08, night ? (i % 2 ? '#dbe6fb' : '#c8d7f2') : (i % 2 ? '#fffdf6' : '#f7f2e8'), a);
    }
    // Coeur dore
    ell(ctx, topX, topY, w * 0.15, w * 0.13, night ? '#d9b85a' : '#f2c14a');
    ell(ctx, topX - w * 0.04, topY - w * 0.04, w * 0.06, w * 0.05, night ? '#f2e3a0' : '#f7e07a');
    ctx.restore();
  }

  function drawClover(ctx, x, baseY, w, h, t, seed, night) {
    var sway = Math.sin(t * 1.2 + (seed || 0)) * 3;
    ctx.save();
    ctx.translate(x, baseY);
    ctx.strokeStyle = night ? '#3d6250' : '#5f9a3e';
    ctx.lineWidth = Math.max(2.6, w * 0.045);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(sway * 0.3, -h * 0.4, sway, -h * 0.7);
    ctx.stroke();
    var cx = sway, cy = -h * 0.7;
    var r = w * 0.22;
    var hearts = [[-0.54, 0.2, -0.5], [0.5, 0.2, 0.4], [0, -0.55, 0]];
    for (var i = 0; i < 3; i++) {
      var hh = hearts[i];
      ell(ctx, cx + hh[0] * r, cy + hh[1] * r, r * 0.72, r * 0.62, night ? (i % 2 ? '#3f6b58' : '#4f7f68') : (i % 2 ? '#6fae4a' : '#7fc05a'), hh[2]);
      ell(ctx, cx + hh[0] * r - r * 0.16, cy + hh[1] * r - r * 0.12, r * 0.24, r * 0.14, night ? 'rgba(185,220,215,.4)' : 'rgba(210,240,170,.55)', hh[2]);
      ell(ctx, cx + hh[0] * r, cy + hh[1] * r, r * 0.3, r * 0.05, night ? 'rgba(210,230,255,.3)' : 'rgba(255,255,255,.4)', hh[2]);
    }
    // Petite fleur rose de trefle
    ell(ctx, cx - w * 0.16, cy - h * 0.14, w * 0.07, w * 0.07, night ? '#b07aa0' : '#f2b0c8');
    ell(ctx, cx - w * 0.08, cy - h * 0.18, w * 0.06, w * 0.06, night ? '#c48ab8' : '#f7c8d8');
    ctx.restore();
  }

  function drawMushroom(ctx, x, baseY, w, h, seed, night) {
    var stem = night ? '#c8d2e8' : '#f2ead8', stemD = night ? '#9aa8c8' : '#d3c4a8', cap = night ? (seed % 2 ? '#a84a5a' : '#9a6a4a') : (seed % 2 ? '#d9584a' : '#c98a4a'), capD = night ? (seed % 2 ? '#7a3448' : '#6f4a38') : (seed % 2 ? '#b8403a' : '#9a6434'), spot = night ? '#e8f0ff' : '#fff6e0';
    ctx.save();
    ctx.translate(x, baseY);
    if (night) SC.draw.glow(ctx, 0, -h * 0.62, w * 0.65, '#bfe0ff', 0.16);
    ell(ctx, 0, 2, w * 0.3, w * 0.07, night ? 'rgba(8,16,30,.38)' : 'rgba(40,50,20,.3)');
    // Pied
    rr(ctx, -w * 0.13, -h * 0.56, w * 0.26, h * 0.56, w * 0.1, stem);
    ell(ctx, -w * 0.05, -h * 0.3, w * 0.04, h * 0.24, 'rgba(255,255,255,.45)');
    ell(ctx, w * 0.07, -h * 0.24, w * 0.06, h * 0.2, stemD);
    // Petit anneau
    ell(ctx, 0, -h * 0.36, w * 0.16, h * 0.04, stemD);
    // Chapeau
    ctx.beginPath();
    ctx.moveTo(-w * 0.42, -h * 0.52);
    ctx.bezierCurveTo(-w * 0.4, -h * 0.98, w * 0.4, -h * 0.98, w * 0.42, -h * 0.52);
    ctx.quadraticCurveTo(0, -h * 0.42, -w * 0.42, -h * 0.52);
    ctx.closePath();
    ctx.fillStyle = cap;
    ctx.fill();
    ctx.strokeStyle = capD;
    ctx.lineWidth = Math.max(1.8, w * 0.03);
    ctx.stroke();
    ell(ctx, -w * 0.12, -h * 0.78, w * 0.2, h * 0.09, 'rgba(255,220,200,.3)', -0.25);
    // Taches blanches
    ell(ctx, -w * 0.2, -h * 0.66, w * 0.07, w * 0.05, spot);
    ell(ctx, w * 0.08, -h * 0.76, w * 0.08, w * 0.055, spot);
    ell(ctx, w * 0.24, -h * 0.6, w * 0.05, w * 0.04, spot);
    // Lames sous le chapeau
    ctx.strokeStyle = 'rgba(120,80,50,.35)';
    ctx.lineWidth = 1.2;
    for (var i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(i * w * 0.08, -h * 0.48);
      ctx.lineTo(i * w * 0.1, -h * 0.53);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawPebble(ctx, x, baseY, w, h, seed, night) {
    var c1 = night ? (seed % 2 ? '#65718a' : '#707d94') : (seed % 2 ? '#a8a49a' : '#b8b0a0'), c2 = night ? '#4a546c' : '#7f7a70', c3 = night ? '#8b97b0' : '#d0c8b8';
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 2, w * 0.5, w * 0.07, night ? 'rgba(8,16,30,.42)' : 'rgba(40,50,20,.35)');
    ctx.beginPath();
    ctx.moveTo(-w * 0.48, 0);
    ctx.bezierCurveTo(-w * 0.52, -h * 0.52, -w * 0.16, -h * 0.66, w * 0.06, -h * 0.62);
    ctx.bezierCurveTo(w * 0.34, -h * 0.56, w * 0.5, -h * 0.3, w * 0.46, 0);
    ctx.closePath();
    ctx.fillStyle = c1;
    ctx.fill();
    ell(ctx, -w * 0.14, -h * 0.36, w * 0.2, h * 0.13, c3, -0.25);
    ell(ctx, w * 0.2, -h * 0.18, w * 0.16, h * 0.12, c2, 0.2);
    // Mousse sur le galet
    ell(ctx, -w * 0.26, -h * 0.1, w * 0.18, h * 0.1, night ? '#3c5a50' : '#6fa84a');
    ell(ctx, -w * 0.34, -h * 0.06, w * 0.1, h * 0.06, night ? '#4a6a5c' : '#8fc05a');
    ctx.restore();
  }

  function drawMoss(ctx, x, baseY, w, h, seed, night) {
    ctx.save();
    ctx.translate(x, baseY);
    var cols = night ? ['#3d5a4a', '#476a54', '#567a62', '#324a3e'] : ['#5f9a3e', '#6fae4a', '#7fc05a', '#4f8a34'];
    for (var i = 0; i < 9; i++) {
      var mx = (i - 4) * w * 0.1 + (seed % 2 ? 4 : -4);
      var mh = h * (0.4 + 0.4 * Math.sin(i * 1.7 + (seed || 0)));
      ell(ctx, mx, -mh * 0.4, w * 0.14, mh * 0.5, cols[i % 4]);
      ell(ctx, mx - w * 0.03, -mh * 0.56, w * 0.06, mh * 0.22, night ? 'rgba(190,225,210,.35)' : 'rgba(200,240,150,.4)', -0.2);
    }
    // Petites sporanges dorees
    for (var s = 0; s < 4; s++) {
      var sx = (s - 1.5) * w * 0.16;
      ctx.strokeStyle = night ? '#5f8a6a' : '#7fb04a';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(sx, -h * 0.2);
      ctx.lineTo(sx + 2, -h * (0.62 + (s % 2) * 0.12));
      ctx.stroke();
      ell(ctx, sx + 2, -h * (0.64 + (s % 2) * 0.12), 2.4, 3, night ? '#a8b47a' : '#d9a84a');
    }
    ctx.restore();
  }

  function drawTwig(ctx, x, baseY, w, h, seed, night) {
    ctx.save();
    ctx.translate(x, baseY);
    ctx.rotate((seed % 2 ? 0.1 : -0.08));
    ctx.strokeStyle = night ? '#4f4658' : '#7a5a3e';
    ctx.lineWidth = Math.max(4, w * 0.07);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-w * 0.5, 0);
    ctx.quadraticCurveTo(0, -h * 0.16, w * 0.5, -h * 0.06);
    ctx.stroke();
    ctx.strokeStyle = night ? '#6f6480' : '#a07a54';
    ctx.lineWidth = Math.max(1.6, w * 0.025);
    ctx.beginPath();
    ctx.moveTo(-w * 0.46, -w * 0.03);
    ctx.quadraticCurveTo(0, -h * 0.16 - w * 0.03, w * 0.46, -h * 0.06 - w * 0.03);
    ctx.stroke();
    // Petites branches
    ctx.strokeStyle = night ? '#4f4658' : '#7a5a3e';
    ctx.lineWidth = Math.max(2.4, w * 0.04);
    ctx.beginPath();
    ctx.moveTo(w * 0.1, -h * 0.09);
    ctx.lineTo(w * 0.24, -h * 0.34);
    ctx.moveTo(-w * 0.18, -h * 0.06);
    ctx.lineTo(-w * 0.32, -h * 0.26);
    ctx.stroke();
    // Petit bourgeon
    ell(ctx, w * 0.24, -h * 0.36, w * 0.04, w * 0.06, night ? '#5f7a6a' : '#9fc05a', 0.3);
    ctx.restore();
  }

  function drawDandelion(ctx, x, baseY, w, h, t, seed, night) {
    var sway = Math.sin(t * 1.4 + (seed || 0)) * 4;
    ctx.save();
    ctx.translate(x, baseY);
    ctx.strokeStyle = night ? '#4a7060' : '#7fa84a';
    ctx.lineWidth = Math.max(2.4, w * 0.04);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-w * 0.1, -h * 0.5, sway, -h * 0.86);
    ctx.stroke();
    ell(ctx, -w * 0.14, -h * 0.3, w * 0.18, h * 0.055, night ? '#3f6550' : '#8fc05a', -0.6);
    ell(ctx, w * 0.12, -h * 0.46, w * 0.16, h * 0.05, night ? '#4f7a60' : '#7fb04a', 0.5);
    var cx = sway, cy = -h * 0.9;
    // Aigrettes blanches
    for (var i = 0; i < 12; i++) {
      var a = i * Math.PI / 6 + 0.2;
      var r = w * (0.24 + (i % 3) * 0.03);
      ctx.strokeStyle = night ? 'rgba(215,232,255,.75)' : 'rgba(250,250,240,.8)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.8);
      ctx.stroke();
      ell(ctx, cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.8, 2.2, 1.4, night ? 'rgba(230,240,255,.85)' : 'rgba(255,255,250,.85)', a);
    }
    ell(ctx, cx, cy, w * 0.07, w * 0.06, night ? '#c8c8d8' : '#e8d8a8');
    ctx.restore();
  }

  function drawDew(ctx, x, y, s, t, p) {
    var tw = 0.6 + 0.4 * Math.sin(t * 1.4 + p);
    SC.draw.glow(ctx, x, y, 14 * s * tw, '#fff6d0', 0.22);
    ctx.beginPath();
    ctx.ellipse(x, y, 5.4 * s, 6.4 * s, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(225,245,250,.5)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.55)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ell(ctx, x - 1.8 * s, y - 2.2 * s, 1.8 * s, 1.4 * s, 'rgba(255,255,255,.9)', -0.3);
    ell(ctx, x + 1.4 * s, y + 2 * s, 1.2 * s, 0.8 * s, 'rgba(255,250,220,.5)', 0.2);
  }

  function rowCover(ctx, env, t, rowIndex, row) {
    var W = env.W, H = env.H;
    var night = !!env.night;
    var px = env.panX || 0;
    var panK = row.panK !== undefined ? row.panK : 0.012;
    var shift = -px * W * panK;
    var baseY = [0.74, 0.80, 0.885, 0.965][rowIndex] * H;
    var list = rowDecor[rowIndex] || [];
    var scales = [0.78, 0.9, 1.05, 1.22][rowIndex] || 1;

    for (var i = 0; i < list.length; i++) {
      var it = list[i];
      var x = W * (0.04 + 0.94 * it.x) + shift;
      var s = it.s * scales;
      if (it.kind === 'grass') {
        var gh = H * 0.20 * s;
        var gw = H * 0.024 * s;
        drawGrassBlade(ctx, x, baseY, gh, gw, -gh * 0.2, night ? '#2f5548' : '#5f9a3e', night ? '#4f7a68' : '#8fc05a', Math.sin(t * 1.2 + i) * 4);
        drawGrassBlade(ctx, x + gw * 0.6, baseY, gh * 0.82, gw * 0.85, gh * 0.16, night ? '#38705e' : '#6fae4a', night ? '#5f8c78' : '#a8d86a', Math.sin(t * 1.3 + i + 1) * 4);
        drawGrassBlade(ctx, x - gw * 0.5, baseY, gh * 0.64, gw * 0.7, -gh * 0.34, night ? '#274a40' : '#4f8a34', night ? '#3f6558' : '#7fb04a', Math.sin(t * 1.1 + i + 2) * 3);
      } else if (it.kind === 'leaf') {
        drawLeaf(ctx, x, baseY, H * 0.14 * s, H * 0.20 * s, night ? '#355e52' : '#5a9a3e', night ? '#24443e' : '#3f7a2a', night ? '#4f7a68' : '#8fc05a', (i % 2 ? 0.35 : -0.3) + Math.sin(t * 1.1 + i) * 0.03, true);
      } else if (it.kind === 'daisy') {
        drawDaisy(ctx, x, baseY, H * 0.11 * s, H * 0.26 * s, t, i * 1.7 + rowIndex, night);
      } else if (it.kind === 'clover') {
        drawClover(ctx, x, baseY, H * 0.10 * s, H * 0.13 * s, t, i * 1.3 + rowIndex, night);
      } else if (it.kind === 'mushroom') {
        drawMushroom(ctx, x, baseY, H * 0.09 * s, H * 0.12 * s, i + rowIndex, night);
      } else if (it.kind === 'pebble') {
        drawPebble(ctx, x, baseY, H * 0.14 * s, H * 0.09 * s, i + rowIndex, night);
      } else if (it.kind === 'moss') {
        drawMoss(ctx, x, baseY, H * 0.13 * s, H * 0.075 * s, i + rowIndex, night);
      } else if (it.kind === 'twig') {
        drawTwig(ctx, x, baseY, H * 0.14 * s, H * 0.09 * s, i + rowIndex, night);
      } else if (it.kind === 'dandelion') {
        drawDandelion(ctx, x, baseY, H * 0.12 * s, H * 0.27 * s, t, i + rowIndex, night);
      }
    }
  }

  function backdrop(ctx, env, t) {
    var W = env.W, H = env.H;
    var px = env.panX || 0;
    var night = !!env.night;

    // Matin doux ou nuit de clair de lune dans le jardin
    var g = ctx.createLinearGradient(0, 0, 0, H);
    if (night) {
      g.addColorStop(0, '#101a3a');
      g.addColorStop(0.28, '#182b4a');
      g.addColorStop(0.62, '#23444e');
      g.addColorStop(0.86, '#2f5a4e');
      g.addColorStop(1, '#3a6a54');
    } else {
      g.addColorStop(0, '#cfe8c0');
      g.addColorStop(0.28, '#a8d49a');
      g.addColorStop(0.62, '#7fb87a');
      g.addColorStop(0.86, '#5f9a5a');
      g.addColorStop(1, '#4a7a48');
    }
    ctx.fillStyle = g;
    ctx.fillRect(-20, 0, W + 40, H);
    if (night) {
      // Etoiles
      for (var s = 0; s < nightStars.length; s++) {
        var st = nightStars[s];
        var sa = 0.35 + 0.55 * Math.max(0, Math.sin(t * st.v + st.p));
        ell(ctx, st.x * W, st.y * H, 1.5 * st.s, 1.5 * st.s, 'rgba(220,235,255,' + sa.toFixed(2) + ')');
      }
      // Lune froide en haut a gauche
      var mx = W * 0.18, my = H * 0.17;
      SC.draw.glow(ctx, mx, my, H * 0.2, '#cfe4ff', 0.42);
      ell(ctx, mx, my, H * 0.052, H * 0.052, '#e8f2ff');
      ell(ctx, mx - H * 0.015, my - H * 0.012, H * 0.015, H * 0.015, 'rgba(190,210,240,.45)');
      ell(ctx, mx + H * 0.014, my + H * 0.012, H * 0.012, H * 0.012, 'rgba(190,210,240,.4)');
      var lg = ctx.createRadialGradient(mx, my, 10, mx, my, W * 0.65);
      lg.addColorStop(0, 'rgba(200,225,255,.18)');
      lg.addColorStop(1, 'rgba(200,225,255,0)');
      ctx.fillStyle = lg;
      ctx.fillRect(-20, 0, W + 40, H);
    } else {
      // Lumiere rasante doree venant de la gauche
      var lg = ctx.createLinearGradient(0, 0, W * 0.75, H * 0.55);
      lg.addColorStop(0, 'rgba(255,244,190,.55)');
      lg.addColorStop(0.45, 'rgba(255,238,170,.18)');
      lg.addColorStop(1, 'rgba(255,238,170,0)');
      ctx.fillStyle = lg;
      ctx.fillRect(-20, 0, W + 40, H);
    }

    // Bokeh lointain
    for (var b = 0; b < bokeh.length; b++) {
      var bo = bokeh[b];
      var bx = ((bo.x * W + Math.sin(t * 0.08 + bo.p) * 10 - px * W * 0.004) % (W + 60) + W + 60) % (W + 60) - 30;
      var by = bo.y * H + Math.cos(t * 0.1 * bo.v + bo.p) * 8;
      var br = H * 0.035 * bo.s;
      var ba = bo.a * (0.7 + 0.3 * Math.sin(t * bo.v + bo.p));
      var bGlow = night ? (bo.warm ? '#ffe6b0' : '#bfe0ff') : (bo.warm ? '#fff2b0' : '#e8f7c8');
      var bFill = night ? (bo.warm ? 'rgba(255,230,180,' : 'rgba(190,225,255,') : (bo.warm ? 'rgba(255,242,176,' : 'rgba(232,247,200,');
      SC.draw.glow(ctx, bx, by, br * 1.8, bGlow, ba * (night ? 0.36 : 0.5));
      ell(ctx, bx, by, br, br, bFill + ba.toFixed(2) + ')');
      ell(ctx, bx - br * 0.2, by - br * 0.2, br * 0.4, br * 0.3, 'rgba(255,255,255,' + (ba * 0.7).toFixed(2) + ')');
    }

    // Grandes tiges et fleurs lointaines floues
    ctx.save();
    ctx.translate(-px * W * 0.006, 0);
    for (var i = 0; i < farStems.length; i++) {
      var fs = farStems[i];
      var sx = ((fs.x * W - W * 0.04) % (W * 1.08) + W * 1.08) % (W * 1.08) - W * 0.04;
      var sway = Math.sin(t * 0.7 + i * 0.8) * 10;
      ctx.strokeStyle = night ? (fs.c ? 'rgba(70,110,105,.45)' : 'rgba(90,140,120,.4)') : (fs.c ? 'rgba(105,155,92,.5)' : 'rgba(135,185,112,.45)');
      ctx.lineWidth = fs.w;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(sx, H * 0.86);
      ctx.quadraticCurveTo(sx + fs.lean * 0.4, H * (0.86 - fs.h * 0.5), sx + fs.lean + sway, H * (0.86 - fs.h));
      ctx.stroke();
      if (fs.f) {
        var fx = sx + fs.lean + sway;
        var fy = H * (0.86 - fs.h);
        var fc = night ? (fs.fc < 0.5 ? 'rgba(190,160,210,.4)' : 'rgba(210,220,180,.35)') : (fs.fc < 0.5 ? 'rgba(247,190,208,.55)' : 'rgba(247,232,160,.55)');
        for (var p = 0; p < 5; p++) {
          var a = p * Math.PI * 2 / 5;
          ell(ctx, fx + Math.cos(a) * 12, fy + Math.sin(a) * 10, 10, 6, fc, a);
        }
        ell(ctx, fx, fy, 5, 5, night ? 'rgba(220,210,150,.45)' : 'rgba(247,205,90,.65)');
      }
    }
    // Fleurs lointaines douces
    for (var f = 0; f < farFlowers.length; f++) {
      var ff = farFlowers[f];
      var fx2 = ff.x * W - px * W * 0.008;
      var fy2 = ff.y * H + Math.sin(t * 0.6 + f) * 4;
      var ffCol = night ? (ff.s > 0.9 ? '#c8b8e0' : '#9aa8d0') : ff.c;
      for (var q = 0; q < 6; q++) {
        var a2 = q * Math.PI / 3 + f;
        ell(ctx, fx2 + Math.cos(a2) * 9 * ff.s, fy2 + Math.sin(a2) * 7 * ff.s, 7 * ff.s, 4.4 * ff.s, ffCol, a2);
      }
      ell(ctx, fx2, fy2, 4 * ff.s, 3.4 * ff.s, night ? '#d8d0a0' : '#f7d96a');
    }
    ctx.restore();

    // Voile de brume matinale ou brume lunaire
    var hz = ctx.createLinearGradient(0, H * 0.45, 0, H * 0.86);
    hz.addColorStop(0, night ? 'rgba(200,225,255,0)' : 'rgba(255,255,235,0)');
    hz.addColorStop(0.5, night ? 'rgba(200,225,255,.12)' : 'rgba(255,250,220,.18)');
    hz.addColorStop(1, night ? 'rgba(200,225,255,0)' : 'rgba(255,250,220,0)');
    ctx.fillStyle = hz;
    ctx.fillRect(-20, H * 0.45, W + 40, H * 0.42);

    // Sol macro : terre, mousse et humus
    var sy = H * 0.80;
    var sg = ctx.createLinearGradient(0, sy, 0, H);
    if (night) {
      sg.addColorStop(0, '#2b4a3a');
      sg.addColorStop(0.3, '#213b31');
      sg.addColorStop(0.7, '#182c27');
      sg.addColorStop(1, '#101e1d');
    } else {
      sg.addColorStop(0, '#6a7a3e');
      sg.addColorStop(0.3, '#556b34');
      sg.addColorStop(0.7, '#3f5228');
      sg.addColorStop(1, '#2c3a1c');
    }
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.moveTo(-20, sy + H * 0.02);
    ctx.bezierCurveTo(W * 0.2, sy - H * 0.01, W * 0.4, sy + H * 0.025, W * 0.6, sy + H * 0.01);
    ctx.bezierCurveTo(W * 0.78, sy - H * 0.005, W * 0.92, sy + H * 0.02, W + 20, sy + H * 0.005);
    ctx.lineTo(W + 20, H + 4);
    ctx.lineTo(-20, H + 4);
    ctx.closePath();
    ctx.fill();
    // Touffes de mousse et petits cailloux sur le sol
    var r = SC.rng(1517);
    for (var m = 0; m < 26; m++) {
      var mx = r() * W;
      var my = sy + H * 0.02 + r() * H * 0.16;
      var ms = 0.6 + r() * 1.2;
      ell(ctx, mx, my, 16 * ms, 5 * ms, night ? (r() < 0.5 ? 'rgba(80,130,105,.45)' : 'rgba(55,95,78,.4)') : (r() < 0.5 ? 'rgba(110,150,70,.5)' : 'rgba(75,105,50,.45)'));
    }
    for (var sp = 0; sp < 12; sp++) {
      var sx2 = r() * W;
      var sy2 = sy + H * 0.05 + r() * H * 0.14;
      ell(ctx, sx2, sy2, 5 + r() * 7, 2.4 + r() * 2, night ? 'rgba(150,165,190,.35)' : 'rgba(160,150,120,.4)');
    }
  }

  function foreground(ctx, env, t) {
    var W = env.W, H = env.H;
    var night = !!env.night;
    var px = env.panX || 0;
    var shift = -px * W * 0.045;

    // Pollen flottant ou petites lucioles au premier plan
    for (var i = 0; i < 16; i++) {
      var px2 = ((i * 0.073 + t * 0.006 * (i % 2 ? 1 : -1)) % 1 + 1) % 1 * W;
      var py2 = (0.3 + ((i * 0.131) % 0.55) + Math.sin(t * 0.5 + i) * 0.02) * H;
      var pa = 0.35 + 0.4 * Math.max(0, Math.sin(t * 1.2 + i * 1.1));
      ell(ctx, px2, py2, 2.6, 2.6, night ? (i % 3 === 0 ? 'rgba(220,240,255,' : 'rgba(255,246,180,') + pa.toFixed(2) + ')' : (i % 3 === 0 ? 'rgba(255,246,180,' : 'rgba(255,255,235,') + pa.toFixed(2) + ')');
      SC.draw.glow(ctx, px2, py2, night ? 12 : 8, night ? '#cfe4ff' : '#fff6c0', pa * (night ? 0.45 : 0.25));
    }

    ctx.save();
    ctx.translate(shift, 0);
    // Herbes hautes sombres et floues dans les coins
    var blades = [
      { x: -W * 0.02, h: H * 0.34, w: W * 0.055, lean: W * 0.08, flip: 1 },
      { x: W * 0.05, h: H * 0.26, w: W * 0.04, lean: W * 0.05, flip: 1 },
      { x: W * 0.14, h: H * 0.18, w: W * 0.028, lean: W * 0.04, flip: 1 },
      { x: W * 1.03, h: H * 0.36, w: W * 0.06, lean: -W * 0.09, flip: -1 },
      { x: W * 0.96, h: H * 0.27, w: W * 0.042, lean: -W * 0.055, flip: -1 },
      { x: W * 0.87, h: H * 0.18, w: W * 0.028, lean: -W * 0.04, flip: -1 }
    ];
    for (var k = 0; k < blades.length; k++) {
      var bl = blades[k];
      drawGrassBlade(ctx, bl.x, H + 12, bl.h, bl.w, bl.lean, night ? '#12262a' : '#263a1c', night ? '#24443e' : '#3a5228', Math.sin(t * 0.9 + k) * 8);
    }
    // Gouttes de rosee lumineuses sur les herbes proches
    drawDew(ctx, W * 0.115, H * 0.83, 1.5, t, 0.4);
    drawDew(ctx, W * 0.90, H * 0.86, 1.7, t, 1.8);
    drawDew(ctx, W * 0.30, H * 0.90, 1.1, t, 2.6);
    // Petales eparpilles
    ell(ctx, W * 0.2, H * 0.95, 12, 5, night ? 'rgba(180,200,240,.45)' : 'rgba(247,200,215,.5)', 0.3);
    ell(ctx, W * 0.7, H * 0.94, 10, 4.4, night ? 'rgba(210,225,255,.4)' : 'rgba(255,250,235,.45)', -0.4);
    ctx.restore();

    // Gouttes de rosee dans la lumiere
    for (var d = 0; d < dewSpots.length; d++) {
      var ds = dewSpots[d];
      var dx = ((ds.x * W - px * W * 0.03) % (W + 20) + W + 20) % (W + 20) - 10;
      var dy = ds.y * H + Math.sin(t * 0.5 + ds.p) * 6;
      if (d % 3 === 0) drawDew(ctx, dx, dy, 0.7 * ds.s, t, ds.p);
    }

    // Voile dore doux ou voile lunaire
    var vg = ctx.createRadialGradient(W * 0.12, H * 0.1, 10, W * 0.12, H * 0.1, W * 0.7);
    if (night) {
      vg.addColorStop(0, 'rgba(200,225,255,.16)');
      vg.addColorStop(0.6, 'rgba(200,225,255,.04)');
      vg.addColorStop(1, 'rgba(200,225,255,0)');
    } else {
      vg.addColorStop(0, 'rgba(255,244,190,.22)');
      vg.addColorStop(0.6, 'rgba(255,244,190,.05)');
      vg.addColorStop(1, 'rgba(255,244,190,0)');
    }
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, W, H);
    // Vignette vegetation
    var vg2 = ctx.createLinearGradient(0, H * 0.7, 0, H);
    vg2.addColorStop(0, night ? 'rgba(10,22,26,0)' : 'rgba(28,44,20,0)');
    vg2.addColorStop(1, night ? 'rgba(10,22,26,.5)' : 'rgba(28,44,20,.38)');
    ctx.fillStyle = vg2;
    ctx.fillRect(0, H * 0.7, W, H * 0.3);
  }

  SC.registerScene({
    id: 'microcosmos',
    look: 'both',
    name: 'Microcosmos',
    tagline: "Le jardin vu à hauteur d'insecte : brins d'herbe géants, gouttes de rosée et pollen doré, au matin ou au clair de lune.",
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
      { x: 0.16, y: 0.60 },
      { x: 0.42, y: 0.56 },
      { x: 0.70, y: 0.60 },
      { x: 0.90, y: 0.63 }
    ],
    particles: [
      { type: 'motes', count: 30, seed: 1502, color: '#fff2b0', size: 2.6, opacity: 0.65, speed: 0.5 },
      { type: 'fireflies', count: 8, seed: 1503, color: '#f7f27a', size: 2.2, opacity: 0.5, speed: 0.35 },
      { type: 'petals', count: 6, seed: 1504, color: '#f7c8d8', color2: '#fff6e0', size: 4.4, opacity: 0.55, speed: 0.4 }
    ],
    animals: SC.microcosmosAnimals || []
  });
})(window.SC);
