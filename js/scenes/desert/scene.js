(function (SC) {
  'use strict';
  var ell = SC.ell, rr = SC.rr, line = SC.line;

  var stars = (function () {
    var r = SC.rng(807);
    return Array.from({ length: 58 }, function () {
      return { x: r(), y: r() * 0.48, s: 0.6 + r() * 1.4, p: r() * 6.28, v: 0.5 + r() * 1.6 };
    });
  })();

  var clouds = (function () {
    var r = SC.rng(811);
    return Array.from({ length: 5 }, function () {
      return { x: r(), y: 0.08 + r() * 0.16, s: 0.5 + r() * 0.6, v: 0.002 + r() * 0.003 };
    });
  })();

  var sandRipples = (function () {
    var r = SC.rng(813);
    return Array.from({ length: 34 }, function () {
      return { x: r(), y: 0.72 + r() * 0.24, w: 0.03 + r() * 0.07, p: r() * 6.28 };
    });
  })();

  var windStreaks = (function () {
    var r = SC.rng(817);
    return Array.from({ length: 12 }, function () {
      return { x: r(), y: 0.74 + r() * 0.23, w: 0.04 + r() * 0.06, s: 0.6 + r() * 0.7, p: r() * 6.28 };
    });
  })();

  var fgGrass = (function () {
    var r = SC.rng(821);
    return Array.from({ length: 26 }, function () {
      return { x: r(), h: 0.08 + r() * 0.10, s: 0.75 + r() * 0.5, p: r() * 6.28 };
    });
  })();

  var farBirds = (function () {
    var r = SC.rng(823);
    return Array.from({ length: 4 }, function () {
      return { x: 0.18 + r() * 0.64, y: 0.12 + r() * 0.16, r: 0.05 + r() * 0.035, p: r() * 6.28, v: 0.05 + r() * 0.03 };
    });
  })();

  var rowDecor = [
    [
      { kind: 'brush', x: 0.12, s: 0.8 },
      { kind: 'cactus', x: 0.22, s: 0.75 },
      { kind: 'rock', x: 0.33, s: 0.7 },
      { kind: 'cactus', x: 0.45, s: 0.7 },
      { kind: 'prickly', x: 0.56, s: 0.8 },
      { kind: 'skull', x: 0.64, s: 0.7 },
      { kind: 'dune', x: 0.70, s: 1.15 },
      { kind: 'barrel', x: 0.84, s: 0.8 },
      { kind: 'rock', x: 0.94, s: 0.8 }
    ],
    [
      { kind: 'brush', x: 0.04, s: 0.8 },
      { kind: 'rock', x: 0.16, s: 0.85 },
      { kind: 'cactus', x: 0.31, s: 0.85 },
      { kind: 'organ', x: 0.44, s: 0.85 },
      { kind: 'cactus', x: 0.60, s: 0.95 },
      { kind: 'brush', x: 0.68, s: 0.75 },
      { kind: 'rock', x: 0.9111, s: 0.9 },
      { kind: 'barrel', x: 0.96, s: 0.8 }
    ],
    [
      { kind: 'burrow', x: 0.0667, s: 0.9 },
      { kind: 'rock', x: 0.1667, s: 1.0 },
      { kind: 'cactus', x: 0.356, s: 0.7 },
      { kind: 'burrow', x: 0.4111, s: 0.9 },
      { kind: 'prickly', x: 0.49, s: 0.85 },
      { kind: 'rock', x: 0.70, s: 1.0 },
      { kind: 'rock', x: 1.0111, s: 0.85 }
    ],
    [
      { kind: 'burrow', x: 0.12, s: 1.0 },
      { kind: 'prickly', x: 0.20, s: 0.9 },
      { kind: 'burrow', x: 0.29, s: 1.0 },
      { kind: 'rock', x: 0.35, s: 0.95 },
      { kind: 'brush', x: 0.48, s: 0.7 },
      { kind: 'burrow', x: 0.54, s: 1.0 },
      { kind: 'cactus', x: 0.60, s: 0.85 },
      { kind: 'rock', x: 0.735, s: 0.9 },
      { kind: 'rock', x: 0.88, s: 0.8 },
      { kind: 'burrow', x: 0.95, s: 1.0 }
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

  function drawDuneLayer(ctx, W, H, baseFrac, ampFrac, color, shadow, panX, variant) {
    var baseY = H * baseFrac;
    var amp = H * ampFrac;
    var shift = -panX * W * 0.004 * variant;
    ctx.save();
    ctx.translate(shift, 0);
    ctx.beginPath();
    ctx.moveTo(-80, H + 10);
    ctx.lineTo(-80, baseY);
    var w = W + 160;
    if (variant === 1) {
      ctx.bezierCurveTo(w * 0.12 - 80, baseY - amp * 1.1, w * 0.22 - 80, baseY - amp * 0.6, w * 0.34 - 80, baseY - amp * 0.9);
      ctx.bezierCurveTo(w * 0.48 - 80, baseY - amp * 1.3, w * 0.6 - 80, baseY + amp * 0.1, w * 0.75 - 80, baseY - amp * 0.7);
      ctx.bezierCurveTo(w * 0.86 - 80, baseY - amp * 1.2, w * 0.94 - 80, baseY - amp * 0.3, w - 80, baseY - amp * 0.5);
    } else if (variant === 2) {
      ctx.bezierCurveTo(w * 0.15 - 80, baseY - amp * 0.8, w * 0.26 - 80, baseY + amp * 0.2, w * 0.4 - 80, baseY - amp * 0.8);
      ctx.bezierCurveTo(w * 0.55 - 80, baseY - amp * 1.3, w * 0.68 - 80, baseY - amp * 0.4, w * 0.82 - 80, baseY - amp * 0.9);
      ctx.bezierCurveTo(w * 0.9 - 80, baseY - amp * 1.1, w * 0.96 - 80, baseY - amp * 0.5, w - 80, baseY - amp * 0.6);
    } else {
      ctx.bezierCurveTo(w * 0.18 - 80, baseY - amp * 1.2, w * 0.32 - 80, baseY - amp * 0.2, w * 0.48 - 80, baseY - amp * 0.9);
      ctx.bezierCurveTo(w * 0.62 - 80, baseY - amp * 1.4, w * 0.74 - 80, baseY - amp * 0.3, w * 0.88 - 80, baseY - amp * 0.8);
      ctx.quadraticCurveTo(w * 0.95 - 80, baseY - amp * 0.9, w - 80, baseY - amp * 0.5);
    }
    ctx.lineTo(w - 80, H + 10);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    // Crete claire
    ctx.strokeStyle = shadow || 'rgba(255,240,205,.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    if (variant === 1) {
      ctx.moveTo(-80 + w * 0.3, baseY - amp * 0.9);
      ctx.quadraticCurveTo(-80 + w * 0.48, baseY - amp * 1.28, -80 + w * 0.62, baseY - amp * 0.24);
    } else if (variant === 2) {
      ctx.moveTo(-80 + w * 0.38, baseY - amp * 0.78);
      ctx.quadraticCurveTo(-80 + w * 0.54, baseY - amp * 1.25, -80 + w * 0.7, baseY - amp * 0.52);
    } else {
      ctx.moveTo(-80 + w * 0.42, baseY - amp * 0.82);
      ctx.quadraticCurveTo(-80 + w * 0.62, baseY - amp * 1.36, -80 + w * 0.76, baseY - amp * 0.42);
    }
    ctx.stroke();
    ctx.restore();
  }

  function drawMesa(ctx, x, baseY, w, h, night) {
    var cols = night ? ['#4a3048', '#3f2840', '#5f3d55'] : ['#b55638', '#9a4530', '#d17a4e'];
    ctx.save();
    ctx.translate(x, baseY);
    // Bloc principal
    ctx.fillStyle = cols[0];
    ctx.beginPath();
    ctx.moveTo(-w * 0.5, 0);
    ctx.lineTo(-w * 0.42, -h * 0.72);
    ctx.lineTo(-w * 0.28, -h);
    ctx.lineTo(w * 0.28, -h * 0.94);
    ctx.lineTo(w * 0.44, -h * 0.66);
    ctx.lineTo(w * 0.52, 0);
    ctx.closePath();
    ctx.fill();
    // Face eclairée
    ctx.fillStyle = cols[2];
    ctx.beginPath();
    ctx.moveTo(-w * 0.42, -h * 0.72);
    ctx.lineTo(-w * 0.28, -h);
    ctx.lineTo(w * 0.04, -h * 0.95);
    ctx.lineTo(w * 0.08, -h * 0.62);
    ctx.lineTo(-w * 0.16, -h * 0.64);
    ctx.lineTo(-w * 0.28, -h * 0.3);
    ctx.lineTo(-w * 0.5, 0);
    ctx.closePath();
    ctx.fill();
    // Strates
    ctx.strokeStyle = night ? 'rgba(190,150,190,.16)' : 'rgba(255,212,165,.35)';
    ctx.lineWidth = 2;
    for (var i = 1; i <= 3; i++) {
      var yy = -h * (i / 4);
      ctx.beginPath();
      ctx.moveTo(-w * 0.42, yy);
      ctx.lineTo(w * 0.43, yy - h * 0.02);
      ctx.stroke();
    }
    // Petites mesas satellites
    ctx.fillStyle = cols[1];
    ctx.beginPath();
    ctx.moveTo(w * 0.34, 0);
    ctx.lineTo(w * 0.38, -h * 0.38);
    ctx.lineTo(w * 0.5, -h * 0.42);
    ctx.lineTo(w * 0.56, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawPalm(ctx, x, baseY, h, t, night, phase) {
    var trunk = night ? '#3a2f46' : '#8a6238';
    var trunkD = night ? '#2c2438' : '#6f4a28';
    var leaf = night ? '#273d3d' : '#4f8a4a';
    var leafL = night ? '#34504a' : '#6fa85a';
    var sway = Math.sin(t * 0.8 + (phase || 0)) * h * 0.025;
    ctx.save();
    ctx.translate(x, baseY);
    // Tronc courbe
    ctx.strokeStyle = trunk;
    ctx.lineWidth = Math.max(4, h * 0.055);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(h * 0.1, -h * 0.45, sway, -h * 0.82);
    ctx.stroke();
    ctx.strokeStyle = trunkD;
    ctx.lineWidth = Math.max(1.4, h * 0.018);
    for (var i = 1; i < 5; i++) {
      var k = i / 5;
      ctx.beginPath();
      ctx.moveTo(h * 0.12 * k * (1 - k) * 2, -h * 0.8 * k);
      ctx.lineTo(h * 0.12 * k * (1 - k) * 2 + h * 0.04, -h * 0.8 * k + h * 0.02);
      ctx.stroke();
    }
    // Palmes
    var tx = sway, ty = -h * 0.82;
    for (var p = 0; p < 6; p++) {
      var a = -Math.PI * 0.95 + p * (Math.PI * 1.9 / 5);
      var len = h * (0.26 + (p % 2) * 0.06);
      var ex = tx + Math.cos(a) * len + sway * 0.4;
      var ey = ty + Math.sin(a) * len * 0.55 + h * 0.06;
      ctx.strokeStyle = p % 2 ? leaf : leafL;
      ctx.lineWidth = Math.max(2.4, h * 0.035);
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.quadraticCurveTo(tx + Math.cos(a) * len * 0.55, ty - h * 0.1, ex, ey);
      ctx.stroke();
      var mx = tx + Math.cos(a) * len * 0.55;
      var my = ty - h * 0.07;
      ell(ctx, mx, my + 2, h * 0.07, h * 0.022, p % 2 ? leaf : leafL, a * 0.8);
    }
    ell(ctx, tx, ty + h * 0.02, h * 0.04, h * 0.035, trunk);
    ctx.restore();
  }

  function drawOasis(ctx, W, H, t, night) {
    var ox = W * 0.63, oy = H * 0.728, rx = W * 0.055, ry = H * 0.013;
    ell(ctx, ox, oy + ry * 0.5, rx * 1.12, ry * 1.2, night ? 'rgba(20,18,35,.4)' : 'rgba(150,100,50,.25)');
    ell(ctx, ox, oy, rx, ry, night ? '#2f5a78' : '#6fb4c9');
    ell(ctx, ox - rx * 0.15, oy - ry * 0.2, rx * 0.55, ry * 0.4, night ? 'rgba(150,190,225,.3)' : 'rgba(230,250,255,.5)');
    ell(ctx, ox + rx * 0.2, oy + ry * 0.15, rx * 0.3, ry * 0.18, night ? 'rgba(150,190,225,.2)' : 'rgba(230,250,255,.35)');
    // Petites rides
    ctx.strokeStyle = night ? 'rgba(190,215,245,.25)' : 'rgba(255,255,255,.55)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(ox - rx * 0.55, oy + ry * 0.1);
    ctx.quadraticCurveTo(ox, oy - ry * 0.2, ox + rx * 0.5, oy + ry * 0.05);
    ctx.stroke();
    // Palmiers nains
    drawPalm(ctx, ox - rx * 0.78, oy + 2, H * 0.095, t, night, 0.3);
    drawPalm(ctx, ox + rx * 0.68, oy + 3, H * 0.08, t, night, 1.8);
    drawPalm(ctx, ox + rx * 0.05, oy - 2, H * 0.07, t, night, 2.6);
  }

  function drawPerchSpire(ctx, x, baseY, topY, w, night) {
    var cols = night ? ['#4a3048', '#3f2840', '#5f3d55'] : ['#b55638', '#9a4530', '#d17a4e'];
    ctx.save();
    ctx.translate(x, baseY);
    var h = baseY - topY;
    ctx.fillStyle = cols[0];
    ctx.beginPath();
    ctx.moveTo(-w * 0.55, 0);
    ctx.quadraticCurveTo(-w * 0.48, -h * 0.5, -w * 0.44, -h);
    ctx.lineTo(w * 0.4, -h);
    ctx.quadraticCurveTo(w * 0.48, -h * 0.5, w * 0.6, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = cols[2];
    ctx.beginPath();
    ctx.moveTo(-w * 0.44, -h);
    ctx.lineTo(w * 0.1, -h);
    ctx.lineTo(w * 0.06, -h * 0.45);
    ctx.lineTo(-w * 0.3, -h * 0.32);
    ctx.quadraticCurveTo(-w * 0.48, -h * 0.2, -w * 0.44, -h);
    ctx.closePath();
    ctx.fill();
    ell(ctx, 0, -h, w * 0.44, w * 0.09, cols[2]);
    ell(ctx, -w * 0.1, -h * 0.02, w * 0.3, w * 0.06, night ? 'rgba(130,100,140,.3)' : 'rgba(255,210,160,.35)');
    ctx.strokeStyle = night ? 'rgba(190,150,190,.15)' : 'rgba(255,212,165,.3)';
    ctx.lineWidth = 1.6;
    for (var i = 1; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(-w * 0.42, -h * (i / 4));
      ctx.lineTo(w * 0.44, -h * (i / 4) - 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawSaguaro(ctx, x, y, h, t, night, seed) {
    var green = night ? '#2c4a4a' : '#5f9152';
    var greenD = night ? '#223a3c' : '#4a7a44';
    var greenL = night ? '#3a5f58' : '#7aa86a';
    var w = h * 0.17;
    var sway = Math.sin(t * 0.9 + (seed || 0)) * h * 0.01;
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 2, w * 1.2, w * 0.2, 'rgba(80,45,25,.22)');
    // Tronc
    ctx.fillStyle = green;
    rr(ctx, -w * 0.5, -h + sway, w, h, w * 0.5, green);
    rr(ctx, w * 0.06, -h + sway, w * 0.22, h, w * 0.1, greenD);
    // Cotes
    ctx.strokeStyle = greenL;
    ctx.lineWidth = Math.max(1.2, h * 0.018);
    ctx.beginPath();
    ctx.moveTo(-w * 0.18, -h * 0.85 + sway);
    ctx.lineTo(-w * 0.18, -h * 0.05);
    ctx.moveTo(w * 0.05, -h * 0.85 + sway);
    ctx.lineTo(w * 0.05, -h * 0.05);
    ctx.stroke();
    // Bras
    var arm = function (side, atY, up, len) {
      ctx.strokeStyle = green;
      ctx.lineWidth = w * 0.72;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(side * w * 0.3, -h * atY);
      ctx.quadraticCurveTo(side * (w * 0.3 + len * 0.5), -h * atY + h * 0.02, side * (w * 0.3 + len), -h * atY);
      ctx.lineTo(side * (w * 0.3 + len), -h * (atY + up));
      ctx.stroke();
      ctx.strokeStyle = greenL;
      ctx.lineWidth = Math.max(1.2, h * 0.014);
      ctx.beginPath();
      ctx.moveTo(side * (w * 0.3 + len) + side * w * 0.16, -h * atY);
      ctx.lineTo(side * (w * 0.3 + len) + side * w * 0.16, -h * (atY + up) + w * 0.2);
      ctx.stroke();
      // Fleur au bout du bras
      ell(ctx, side * (w * 0.3 + len), -h * (atY + up) - w * 0.32, w * 0.26, w * 0.2, night ? '#8a5a8a' : '#f29ab8');
      ell(ctx, side * (w * 0.3 + len), -h * (atY + up) - w * 0.4, w * 0.14, w * 0.12, '#f2d44a');
    };
    arm(-1, 0.46, 0.22, w * 1.15);
    arm(1, 0.34, 0.24, w * 1.05);
    // Fleur du sommet
    ell(ctx, 0, -h - w * 0.12 + sway, w * 0.34, w * 0.24, night ? '#8a5a8a' : '#f2a0c0');
    ell(ctx, 0, -h - w * 0.22 + sway, w * 0.18, w * 0.14, '#f2d44a');
    // Petits pics
    ctx.strokeStyle = night ? 'rgba(210,225,205,.35)' : 'rgba(245,255,225,.55)';
    ctx.lineWidth = 1;
    for (var s = 0; s < 6; s++) {
      var sy = -h * (0.2 + s * 0.13);
      ctx.beginPath();
      ctx.moveTo(-w * 0.5, sy);
      ctx.lineTo(-w * 0.66, sy - 3);
      ctx.moveTo(w * 0.5, sy + 4);
      ctx.lineTo(w * 0.66, sy);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawOrganPipe(ctx, x, y, h, t, night) {
    var green = night ? '#29484a' : '#5a8a58';
    var greenD = night ? '#1f393c' : '#437044';
    var greenL = night ? '#3a5f58' : '#78a86a';
    var cols = [
      { dx: -0.18, hh: 0.72, w: 0.13 },
      { dx: 0.16, hh: 0.8, w: 0.14 },
      { dx: -0.02, hh: 1.0, w: 0.16 },
      { dx: 0.32, hh: 0.58, w: 0.11 },
      { dx: -0.32, hh: 0.52, w: 0.1 }
    ];
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 2, h * 0.36, h * 0.05, 'rgba(80,45,25,.22)');
    for (var i = 0; i < cols.length; i++) {
      var c = cols[i];
      var cw = h * c.w;
      var ch = h * c.hh;
      var sway = Math.sin(t * 0.8 + i * 1.2) * h * 0.008;
      rr(ctx, h * c.dx - cw / 2 + sway, -ch, cw, ch, cw / 2, i % 2 ? green : greenD);
      ctx.strokeStyle = greenL;
      ctx.lineWidth = Math.max(1, h * 0.012);
      ctx.beginPath();
      ctx.moveTo(h * c.dx - cw * 0.18 + sway, -ch * 0.9);
      ctx.lineTo(h * c.dx - cw * 0.18, -h * 0.04);
      ctx.stroke();
      // Petite fleur au sommet
      ell(ctx, h * c.dx + sway, -ch - cw * 0.16, cw * 0.24, cw * 0.18, night ? '#8a5a8a' : '#f29ab8');
    }
    ctx.restore();
  }

  function drawPrickly(ctx, x, y, w, t, night) {
    var green = night ? '#2f4f4a' : '#6f9a58';
    var greenD = night ? '#243e3c' : '#557a44';
    var fruit = night ? '#8a4a6a' : '#e06478';
    ctx.save();
    ctx.translate(x, y);
    var sway = Math.sin(t * 1.0 + x * 0.01) * w * 0.008;
    ell(ctx, 0, 2, w * 0.42, w * 0.06, 'rgba(80,45,25,.22)');
    var pads = [
      [-0.16, -0.18, 0.2, 0.26, greenD, -0.15],
      [0.16, -0.2, 0.19, 0.25, green, 0.15],
      [-0.02, -0.42, 0.2, 0.25, green, 0.05],
      [0.08, -0.64, 0.15, 0.2, greenD, 0.12],
      [-0.24, -0.5, 0.14, 0.2, green, -0.2]
    ];
    for (var i = 0; i < pads.length; i++) {
      var p = pads[i];
      ell(ctx, p[0] * w + sway, p[1] * w, p[2] * w, p[3] * w, p[4], p[5]);
    }
    // Fruits
    var fr = [[0.1, -0.82], [-0.28, -0.64], [0.22, -0.6], [-0.02, -0.72]];
    for (var f = 0; f < fr.length; f++) {
      ell(ctx, fr[f][0] * w + sway, fr[f][1] * w, w * 0.055, w * 0.075, fruit, 0.2);
      ell(ctx, fr[f][0] * w - w * 0.015 + sway, fr[f][1] * w - w * 0.02, w * 0.02, w * 0.02, '#f2c14a');
    }
    // Petites epines
    ctx.fillStyle = night ? 'rgba(220,225,205,.45)' : 'rgba(245,250,220,.7)';
    for (var s = 0; s < 16; s++) {
      var a = s * 0.9;
      var sx = Math.cos(a) * w * (0.12 + (s % 3) * 0.05);
      var sy = -w * 0.36 + Math.sin(a) * w * (0.14 + (s % 2) * 0.05);
      ell(ctx, sx + sway, sy, 1.4, 1.4, ctx.fillStyle);
    }
    ctx.restore();
  }

  function drawBarrel(ctx, x, y, w, t, night) {
    var green = night ? '#2d4c48' : '#5f9152';
    var greenD = night ? '#223b3a' : '#497843';
    var flower = night ? '#9a5a8a' : '#f28aa8';
    var r = w * 0.42;
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 2, r * 1.15, w * 0.06, 'rgba(80,45,25,.22)');
    ell(ctx, 0, -r * 0.85, r, r * 0.95, greenD);
    ell(ctx, 0, -r * 0.85, r * 0.88, r * 0.85, green);
    ctx.strokeStyle = night ? 'rgba(120,160,150,.35)' : 'rgba(200,230,175,.45)';
    ctx.lineWidth = Math.max(1.2, w * 0.018);
    for (var i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(i * r * 0.32, -r * 1.7);
      ctx.quadraticCurveTo(i * r * 0.42, -r * 0.85, i * r * 0.32, 0);
      ctx.stroke();
    }
    // Epines dorees
    ctx.strokeStyle = night ? 'rgba(200,185,140,.45)' : 'rgba(248,225,160,.85)';
    ctx.lineWidth = 1.4;
    for (var s = -2; s <= 2; s++) {
      var yy = -r * (0.4 + (s + 2) * 0.3);
      ctx.beginPath();
      ctx.moveTo(-r * 0.9, yy);
      ctx.lineTo(-r * 1.12, yy - 4);
      ctx.moveTo(r * 0.9, yy);
      ctx.lineTo(r * 1.12, yy - 4);
      ctx.stroke();
    }
    // Fleur au sommet
    var fx = Math.sin(t * 1.2 + x * 0.01) * 1.5;
    for (var p = 0; p < 5; p++) {
      var pa = -Math.PI / 2 + (p - 2) * 0.5;
      ell(ctx, fx + Math.cos(pa) * r * 0.3, -r * 1.82 + Math.sin(pa) * r * 0.18, r * 0.2, r * 0.12, flower, pa);
    }
    ell(ctx, fx, -r * 1.86, r * 0.13, r * 0.11, '#f2d44a');
    ctx.restore();
  }

  function drawBrush(ctx, x, y, w, t, seed, night) {
    var sway = Math.sin(t * 1.2 + (seed || 0)) * w * 0.03;
    var twig = night ? '#5a4a6a' : '#8a7048';
    var twigL = night ? '#6f5f80' : '#b09058';
    var leaf = night ? '#3f5f55' : '#8a9a5a';
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 2, w * 0.36, w * 0.05, 'rgba(80,45,25,.18)');
    // Brindilles
    for (var i = 0; i < 7; i++) {
      var f = (i - 3) / 3;
      var len = w * (0.55 + 0.22 * Math.sin(i * 1.7 + 0.6));
      var tipX = f * w * 0.4 + sway * (1 + (i % 2) * 0.4);
      var tipY = -len;
      ctx.strokeStyle = i % 2 ? twig : twigL;
      ctx.lineWidth = Math.max(1.4, w * 0.025);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(f * w * 0.12, 0);
      ctx.quadraticCurveTo(f * w * 0.26 + sway * 0.3, -len * 0.55, tipX, tipY);
      ctx.stroke();
      // Petites feuilles seches
      ell(ctx, tipX, tipY + len * 0.12, w * 0.05, w * 0.024, leaf, f * 0.6);
      ell(ctx, tipX + f * 5, tipY + len * 0.34, w * 0.04, w * 0.02, leaf, -f * 0.5);
    }
    // Fleurs jaunes sechees
    ell(ctx, -w * 0.2 + sway, -w * 0.48, w * 0.035, w * 0.035, '#f2c14a');
    ell(ctx, w * 0.1 + sway, -w * 0.6, w * 0.03, w * 0.03, '#f2c14a');
    ell(ctx, w * 0.3 + sway, -w * 0.38, w * 0.03, w * 0.03, '#e8a83a');
    ctx.restore();
  }

  function drawDuneMound(ctx, x, y, w, h, night) {
    var gr = ctx.createLinearGradient(0, y - h, 0, y);
    if (night) {
      gr.addColorStop(0, '#6a5a82');
      gr.addColorStop(1, '#423657');
    } else {
      gr.addColorStop(0, '#f0c88e');
      gr.addColorStop(0.55, '#e0aa68');
      gr.addColorStop(1, '#c98848');
    }
    ctx.beginPath();
    ctx.moveTo(x - w * 0.55, y + 2);
    ctx.quadraticCurveTo(x - w * 0.42, y - h * 0.95, x - w * 0.02, y - h);
    ctx.quadraticCurveTo(x + w * 0.36, y - h * 1.02, x + w * 0.55, y - h * 0.15);
    ctx.quadraticCurveTo(x + w * 0.58, y + 2, x + w * 0.56, y + 2);
    ctx.closePath();
    ctx.fillStyle = gr;
    ctx.fill();
    ell(ctx, x + w * 0.02, y - h * 0.88, w * 0.28, h * 0.08, night ? 'rgba(210,190,235,.3)' : 'rgba(255,242,205,.45)', -0.05);
    ctx.strokeStyle = night ? 'rgba(190,170,220,.25)' : 'rgba(180,115,60,.3)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(x - w * 0.4, y - h * 0.2);
    ctx.quadraticCurveTo(x, y - h * 0.42, x + w * 0.42, y - h * 0.16);
    ctx.stroke();
  }

  function drawBurrowMound(ctx, x, y, w, night) {
    var h = w * 0.42;
    ell(ctx, 0, 0, 0, 0, 'transparent');
    ell(ctx, x, y, w * 0.52, w * 0.09, night ? 'rgba(20,15,35,.3)' : 'rgba(120,75,35,.25)');
    ctx.fillStyle = night ? '#65577e' : '#d9a263';
    ctx.beginPath();
    ctx.moveTo(x - w * 0.52, y + 1);
    ctx.quadraticCurveTo(x - w * 0.36, y - h * 0.9, x - w * 0.06, y - h * 0.85);
    ctx.quadraticCurveTo(x + w * 0.32, y - h * 0.9, x + w * 0.52, y + 1);
    ctx.closePath();
    ctx.fill();
    ell(ctx, x - w * 0.1, y - h * 0.62, w * 0.25, h * 0.18, night ? 'rgba(190,170,220,.25)' : 'rgba(255,236,195,.4)', -0.1);
    // Entree sombre
    ell(ctx, x, y - h * 0.34, w * 0.2, h * 0.3, night ? '#1c1628' : '#4a2e1a');
    ell(ctx, x + w * 0.02, y - h * 0.3, w * 0.14, h * 0.22, night ? '#120e1c' : '#2f1c0e');
    // Petits cailloux
    ell(ctx, x - w * 0.34, y - h * 0.2, w * 0.05, w * 0.03, night ? '#7a6a92' : '#bf8a55');
    ell(ctx, x + w * 0.35, y - h * 0.26, w * 0.045, w * 0.03, night ? '#6f6088' : '#b07a48');
  }

  function drawRock(ctx, x, y, w, hScale, night) {
    var c1 = night ? '#4f3d5c' : '#b55638';
    var c2 = night ? '#3d2e49' : '#9a4530';
    var c3 = night ? '#66506f' : '#d17a4e';
    var h = w * 0.72 * (hScale || 1);
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, -w * 0.08, 0, w * 0.55, w * 0.07, night ? 'rgba(15,10,25,.35)' : 'rgba(100,55,25,.25)');
    ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.moveTo(-w * 0.42, 0);
    ctx.quadraticCurveTo(-w * 0.5, -h * 0.45, -w * 0.26, -h * 0.82);
    ctx.lineTo(w * 0.1, -h * 0.9);
    ctx.lineTo(w * 0.4, -h * 0.55);
    ctx.quadraticCurveTo(w * 0.48, -h * 0.2, w * 0.44, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = c1;
    ctx.beginPath();
    ctx.moveTo(-w * 0.26, -h * 0.82);
    ctx.lineTo(w * 0.1, -h * 0.9);
    ctx.lineTo(w * 0.2, -h * 0.45);
    ctx.lineTo(-w * 0.16, -h * 0.34);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = c3;
    ctx.beginPath();
    ctx.moveTo(-w * 0.26, -h * 0.82);
    ctx.lineTo(w * 0.06, -h * 0.88);
    ctx.lineTo(w * 0.02, -h * 0.66);
    ctx.lineTo(-w * 0.3, -h * 0.62);
    ctx.closePath();
    ctx.fill();
    // Strates
    ctx.strokeStyle = night ? 'rgba(190,150,190,.16)' : 'rgba(255,205,155,.3)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-w * 0.36, -h * 0.22);
    ctx.quadraticCurveTo(0, -h * 0.28, w * 0.4, -h * 0.2);
    ctx.moveTo(-w * 0.3, -h * 0.5);
    ctx.quadraticCurveTo(0, -h * 0.56, w * 0.24, -h * 0.46);
    ctx.stroke();
    ctx.restore();
  }

  function drawSkull(ctx, x, y, w, night) {
    var bone = night ? '#b8ad9f' : '#f2ead8';
    var boneD = night ? '#8f8578' : '#d6c8ae';
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 1, w * 0.38, w * 0.05, 'rgba(70,40,20,.2)');
    // Cornes
    ctx.strokeStyle = boneD;
    ctx.lineWidth = Math.max(2.4, w * 0.055);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-w * 0.16, -w * 0.18);
    ctx.quadraticCurveTo(-w * 0.48, -w * 0.3, -w * 0.38, -w * 0.62);
    ctx.moveTo(w * 0.16, -w * 0.18);
    ctx.quadraticCurveTo(w * 0.48, -w * 0.3, w * 0.38, -w * 0.62);
    ctx.stroke();
    // Crane
    ell(ctx, 0, -w * 0.22, w * 0.24, w * 0.2, bone);
    ell(ctx, 0, -w * 0.1, w * 0.15, w * 0.13, bone);
    // Orbites
    ell(ctx, -w * 0.09, -w * 0.24, w * 0.055, w * 0.065, '#4a3a2a');
    ell(ctx, w * 0.09, -w * 0.24, w * 0.055, w * 0.065, '#4a3a2a');
    ell(ctx, 0, -w * 0.14, w * 0.025, w * 0.03, '#4a3a2a');
    ctx.restore();
  }

  function rowCover(ctx, env, t, rowIndex, row) {
    var W = env.W, H = env.H, bs = env.baseScale;
    var px = env.panX || 0;
    var night = !!env.night;
    var panK = row.panK !== undefined ? row.panK : 0.012;
    var shift = -px * W * panK;
    var baseY = row.y * H + 2;
    var list = rowDecor[rowIndex] || [];
    var cactusH = [62, 80, 100, 124][rowIndex] || 80;
    var organH = [42, 56, 70, 88][rowIndex] || 56;
    var pricklyW = [44, 58, 74, 94][rowIndex] || 58;
    var barrelW = [28, 38, 48, 62][rowIndex] || 38;
    var brushW = [40, 54, 70, 90][rowIndex] || 54;
    var duneW = [100, 130, 164, 200][rowIndex] || 130;
    var duneH = [44, 58, 74, 92][rowIndex] || 58;
    var burrowW = [42, 56, 72, 92][rowIndex] || 56;
    var rockW = [42, 56, 72, 90][rowIndex] || 56;
    var skullW = [34, 46, 60, 78][rowIndex] || 46;

    for (var i = 0; i < list.length; i++) {
      var it = list[i];
      var x = W * (0.05 + 0.9 * it.x) + shift;
      if (it.kind === 'cactus') {
        drawSaguaro(ctx, x, baseY, cactusH * bs * it.s, t, night, i * 1.7 + rowIndex * 2.3);
      } else if (it.kind === 'organ') {
        drawOrganPipe(ctx, x, baseY, organH * bs * it.s, t, night);
      } else if (it.kind === 'prickly') {
        drawPrickly(ctx, x, baseY, pricklyW * bs * it.s, t, night);
      } else if (it.kind === 'barrel') {
        drawBarrel(ctx, x, baseY, barrelW * bs * it.s, t, night);
      } else if (it.kind === 'brush') {
        drawBrush(ctx, x, baseY, brushW * bs * it.s, t, i * 1.9 + rowIndex, night);
      } else if (it.kind === 'dune') {
        drawDuneMound(ctx, x, baseY, duneW * bs * it.s, duneH * bs * it.s, night);
      } else if (it.kind === 'burrow') {
        drawBurrowMound(ctx, x, baseY, burrowW * bs * it.s, night);
      } else if (it.kind === 'rock') {
        drawRock(ctx, x, baseY, rockW * bs * it.s, 1, night);
      } else if (it.kind === 'skull') {
        drawSkull(ctx, x, baseY, skullW * bs * it.s, night);
      }
    }
  }

  function drawVulture(ctx, x, y, s, t, p) {
    var flap = Math.sin(t * 2.2 + p) * 0.4;
    ctx.strokeStyle = 'rgba(70,48,42,.5)';
    ctx.lineWidth = Math.max(1.4, 2 * s);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - s * 6, y - s * flap * 2);
    ctx.quadraticCurveTo(x - s * 3, y - s * 4, x, y);
    ctx.quadraticCurveTo(x + s * 3, y - s * 4, x + s * 6, y - s * flap * 2);
    ctx.stroke();
  }

  function drawDryGrassClump(ctx, x, y, h, seed, t, col) {
    var n = 7;
    ctx.save();
    ctx.translate(x, y);
    ctx.lineCap = 'round';
    ctx.strokeStyle = col;
    for (var i = 0; i < n; i++) {
      var f = (i - (n - 1) / 2) / ((n - 1) / 2);
      var lean = f * h * 0.26 + Math.sin(t * 1.4 + seed + i * 0.6) * h * 0.08;
      var bh = h * (1 - Math.abs(f) * 0.4) * (0.8 + 0.2 * Math.sin(seed * 3 + i * 1.7));
      ctx.lineWidth = Math.max(1.4, h * 0.04);
      ctx.beginPath();
      ctx.moveTo(f * h * 0.16, 0);
      ctx.quadraticCurveTo(f * h * 0.2 + lean * 0.3, -bh * 0.6, f * h * 0.24 + lean, -bh);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawFgLizard(ctx, x, y, s, t, phase, night) {
    var crawl = Math.sin(t * 1.2 + phase) * s * 2.2;
    var tailWag = Math.sin(t * 3 + phase) * 0.3;
    ctx.save();
    ctx.translate(x + crawl, y);
    ctx.strokeStyle = night ? '#4a3a5c' : '#9a7a52';
    ctx.lineWidth = Math.max(1.6, s * 0.42);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-s * 0.8, 0);
    ctx.quadraticCurveTo(-s * 1.5, -s * 0.2 + tailWag * s * 0.4, -s * 2.1, tailWag * s * 0.6);
    ctx.stroke();
    ell(ctx, 0, -s * 0.05, s * 0.9, s * 0.4, night ? '#4a3a5c' : '#b08a5c');
    ell(ctx, s * 0.95, -s * 0.12, s * 0.42, s * 0.32, night ? '#4a3a5c' : '#b08a5c');
    ell(ctx, s * 1.25, -s * 0.2, s * 0.12, s * 0.12, '#f2d44a');
    ell(ctx, s * 1.28, -s * 0.2, s * 0.06, s * 0.06, '#241c1c');
    line(ctx, -s * 0.4, 0, -s * 0.65, s * 0.35, night ? '#4a3a5c' : '#9a7a52', s * 0.18);
    line(ctx, s * 0.35, 0, s * 0.55, s * 0.35, night ? '#4a3a5c' : '#9a7a52', s * 0.18);
    ctx.restore();
  }

  function backdrop(ctx, env, t) {
    var W = env.W, H = env.H;
    var px = env.panX || 0;
    var night = !!env.night;
    var bs = env.baseScale;

    // Ciel chaud
    var skyBottom = H * 0.70;
    var sky = ctx.createLinearGradient(0, 0, 0, skyBottom);
    if (night) {
      sky.addColorStop(0, '#07132c');
      sky.addColorStop(0.42, '#17274a');
      sky.addColorStop(0.78, '#3a355f');
      sky.addColorStop(1, '#6b4a64');
    } else {
      sky.addColorStop(0, '#7fa9c4');
      sky.addColorStop(0.36, '#d9b898');
      sky.addColorStop(0.7, '#f2c890');
      sky.addColorStop(1, '#f6d7a2');
    }
    ctx.fillStyle = sky;
    ctx.fillRect(-20, 0, W + 40, skyBottom);

    // Etoiles la nuit
    if (night) {
      for (var si = 0; si < stars.length; si++) {
        var st = stars[si];
        var tw = 0.35 + 0.55 * Math.sin(t * st.v + st.p);
        var stx = ((st.x * W - px * W * 0.002) % W + W) % W;
        ell(ctx, stx, st.y * H, st.s, st.s, 'rgba(238,244,255,' + Math.max(0.1, tw).toFixed(2) + ')');
      }
    }

    // Soleil bas le jour, lune la nuit
    var sx = W * 0.73 - px * W * 0.002;
    var sy = night ? H * 0.16 : H * 0.44;
    var sr = Math.min(W, H) * (night ? 0.06 : 0.07);
    if (night) {
      var mg = ctx.createRadialGradient(sx, sy, sr * 0.3, sx, sy, sr * 4);
      mg.addColorStop(0, 'rgba(210,224,255,.28)');
      mg.addColorStop(1, 'rgba(210,224,255,0)');
      ctx.fillStyle = mg;
      ctx.fillRect(sx - sr * 4, sy - sr * 4, sr * 8, sr * 8);
      ell(ctx, sx, sy, sr * 0.75, sr * 0.75, '#f3edcf');
      ell(ctx, sx - sr * 0.2, sy - sr * 0.12, sr * 0.15, sr * 0.13, 'rgba(196,190,166,.45)');
    } else {
      var sg = ctx.createRadialGradient(sx, sy, sr * 0.3, sx, sy, sr * 4.4);
      sg.addColorStop(0, 'rgba(255,226,150,.8)');
      sg.addColorStop(1, 'rgba(255,226,150,0)');
      ctx.fillStyle = sg;
      ctx.fillRect(sx - sr * 4.4, sy - sr * 4.4, sr * 8.8, sr * 8.8);
      ell(ctx, sx, sy, sr, sr, '#ffe1a0');
      ell(ctx, sx - sr * 0.22, sy - sr * 0.2, sr * 0.5, sr * 0.46, 'rgba(255,255,235,.35)');
    }

    // Nuages legerement roses
    for (var c = 0; c < clouds.length; c++) {
      var cl = clouds[c];
      var cx = (((cl.x + t * cl.v) % 1.3) - 0.15) * W - px * W * 0.002;
      var cy = cl.y * H;
      var cs = cl.s * Math.min(W, H) * 0.03;
      var col = night ? 'rgba(180,190,225,.12)' : 'rgba(255,240,220,.6)';
      ell(ctx, cx, cy, cs * 2.2, cs * 0.6, col);
      ell(ctx, cx - cs * 0.8, cy + cs * 0.1, cs * 1.1, cs * 0.5, col);
      ell(ctx, cx + cs * 0.9, cy + cs * 0.08, cs * 1.4, cs * 0.55, col);
    }

    // Vautours lointains qui tournent
    for (var vb = 0; vb < farBirds.length; vb++) {
      var fb2 = farBirds[vb];
      var ang = t * fb2.v * 0.3 + fb2.p;
      var vx = fb2.x * W + Math.cos(ang) * W * fb2.r - px * W * 0.002;
      var vy = fb2.y * H + Math.sin(ang) * H * 0.035;
      drawVulture(ctx, vx, vy, 0.8 + bs * 0.3, t, fb2.p);
    }

    // Mesas rouges lointaines
    ctx.save();
    ctx.translate(-px * W * 0.004, 0);
    drawMesa(ctx, W * 0.16, H * 0.672, W * 0.2, H * 0.105, night);
    drawMesa(ctx, W * 0.87, H * 0.672, W * 0.16, H * 0.08, night);
    drawMesa(ctx, W * 0.47, H * 0.668, W * 0.09, H * 0.045, night);
    ctx.restore();

    // Collines de sable lointaines
    drawDuneLayer(ctx, W, H, 0.655, 0.022, night ? '#3f3558' : '#e8ba7c', night ? 'rgba(190,170,225,.2)' : 'rgba(255,240,205,.45)', px, 1);
    drawDuneLayer(ctx, W, H, 0.675, 0.024, night ? '#372e4e' : '#deaa68', night ? 'rgba(190,170,225,.18)' : 'rgba(255,235,195,.35)', px, 2);
    drawDuneLayer(ctx, W, H, 0.70, 0.022, night ? '#4a3f64' : '#d59a58', night ? 'rgba(190,170,225,.15)' : 'rgba(255,232,190,.3)', px, 3);

    // Ombre douce sur le sable (sans bord visible)
    var gn = ctx.createLinearGradient(0, H * 0.70, 0, H);
    if (night) {
      gn.addColorStop(0, 'rgba(20,14,36,0)');
      gn.addColorStop(0.5, 'rgba(20,14,36,.22)');
      gn.addColorStop(1, 'rgba(20,14,36,.48)');
    } else {
      gn.addColorStop(0, 'rgba(120,60,20,0)');
      gn.addColorStop(0.5, 'rgba(120,60,20,.12)');
      gn.addColorStop(1, 'rgba(120,60,20,.28)');
    }
    ctx.fillStyle = gn;
    ctx.fillRect(-20, H * 0.70, W + 40, H * 0.30 + 4);
    // Oasis discrete
    drawOasis(ctx, W, H, t, night);
    // Rides de sable
    for (var r = 0; r < sandRipples.length; r++) {
      var rp = sandRipples[r];
      var rx = ((rp.x + t * 0.0015 * Math.sin(rp.p)) % 1.1 - 0.05) * W - px * W * 0.02;
      var rw = rp.w * W;
      ctx.strokeStyle = night ? 'rgba(185,170,220,.16)' : 'rgba(255,236,190,.3)';
      ctx.lineWidth = Math.max(1, 1.4 * bs);
      ctx.beginPath();
      ctx.moveTo(rx - rw, rp.y * H);
      ctx.quadraticCurveTo(rx, rp.y * H - 3, rx + rw, rp.y * H + 1);
      ctx.stroke();
    }
    // Rochers a perchoirs (rangee 1, panK 0.015)
    ctx.save();
    ctx.translate(-px * W * 0.015, 0);
    drawPerchSpire(ctx, W * 0.12, H * 0.705, H * 0.612, W * 0.062, night);
    drawPerchSpire(ctx, W * 0.88, H * 0.705, H * 0.602, W * 0.056, night);
    ctx.restore();

    // Brume de chaleur
    var haze = ctx.createLinearGradient(0, H * 0.55, 0, H * 0.72);
    if (night) {
      haze.addColorStop(0, 'rgba(120,110,160,0)');
      haze.addColorStop(0.6, 'rgba(120,110,160,.14)');
      haze.addColorStop(1, 'rgba(120,110,160,0)');
    } else {
      haze.addColorStop(0, 'rgba(255,240,210,0)');
      haze.addColorStop(0.6, 'rgba(255,240,210,.28)');
      haze.addColorStop(1, 'rgba(255,240,210,0)');
    }
    ctx.fillStyle = haze;
    ctx.fillRect(-20, H * 0.55, W + 40, H * 0.18);
  }

  function foreground(ctx, env, t) {
    var W = env.W, H = env.H;
    var px = env.panX || 0;
    var bs = env.baseScale;
    var night = !!env.night;
    var shift = -px * W * 0.042;

    // Herbes seches sombres dans les coins
    ctx.save();
    ctx.translate(shift, 0);
    var col = night ? 'rgba(24,18,38,.95)' : 'rgba(62,46,34,.9)';
    drawDryGrassClump(ctx, W * 0.02, H + 8, H * 0.15, 3, t, col);
    drawDryGrassClump(ctx, W * 0.07, H + 6, H * 0.11, 8, t, col);
    drawDryGrassClump(ctx, W * 0.98, H + 8, H * 0.16, 12, t, col);
    drawDryGrassClump(ctx, W * 0.93, H + 6, H * 0.11, 17, t, col);
    ctx.restore();

    // Petits lezards furtifs
    drawFgLizard(ctx, W * 0.30 - px * W * 0.03, H * 0.975, 7 * bs, t, 0.4, night);
    drawFgLizard(ctx, W * 0.72 - px * W * 0.03, H * 0.968, 6 * bs, t, 2.2, night);

    // Souffles de sable qui traversent le bas de l'ecran
    for (var w = 0; w < windStreaks.length; w++) {
      var ws = windStreaks[w];
      var wx = ((ws.x + t * 0.045 * ws.s) % 1.25 - 0.12) * W;
      var wy = ws.y * H + Math.sin(t * 0.7 + ws.p) * 5;
      var ww = ws.w * W;
      ctx.strokeStyle = night ? 'rgba(190,175,225,.16)' : 'rgba(255,236,190,.28)';
      ctx.lineWidth = Math.max(1.4, 2.2 * bs * ws.s);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(wx - ww, wy);
      ctx.quadraticCurveTo(wx - ww * 0.2, wy - 6, wx + ww, wy + 2);
      ctx.stroke();
    }

    // Petites dunes sombres au tout premier plan
    var fgGrad = ctx.createLinearGradient(0, H * 0.975, 0, H);
    if (night) {
      fgGrad.addColorStop(0, 'rgba(40,32,58,.7)');
      fgGrad.addColorStop(1, 'rgba(24,18,38,.9)');
    } else {
      fgGrad.addColorStop(0, 'rgba(160,100,52,.55)');
      fgGrad.addColorStop(1, 'rgba(120,72,36,.8)');
    }
    ctx.fillStyle = fgGrad;
    ctx.beginPath();
    ctx.moveTo(-20, H * 0.99);
    ctx.quadraticCurveTo(W * 0.25, H * 0.968, W * 0.5, H * 0.98);
    ctx.quadraticCurveTo(W * 0.76, H * 0.995, W + 20, H * 0.975);
    ctx.lineTo(W + 20, H + 4);
    ctx.lineTo(-20, H + 4);
    ctx.closePath();
    ctx.fill();

    // Vignette douce
    var g = ctx.createLinearGradient(0, H * 0.08, 0, H);
    if (night) {
      g.addColorStop(0, 'rgba(4,10,28,0)');
      g.addColorStop(0.5, 'rgba(4,10,28,.16)');
      g.addColorStop(1, 'rgba(4,10,28,.38)');
    } else {
      g.addColorStop(0, 'rgba(90,45,15,0)');
      g.addColorStop(0.55, 'rgba(90,45,15,.06)');
      g.addColorStop(1, 'rgba(90,45,15,.24)');
    }
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }

  SC.registerScene({
    id: 'desert',
    name: 'Désert',
    tagline: "Dunes dorées, rochers rouges, cactus et terriers : les animaux du désert sortent de derrière le décor quand le calme s'installe.",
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
      { x: 0.0778, y: 0.612 },
      { x: 0.9222, y: 0.602 }
    ],
    particles: [
      { type: 'sand', count: 26, seed: 811, color: '#f2d49a', size: 2.4, opacity: 0.55, speed: 0.8, when: 'day' },
      { type: 'motes', count: 14, seed: 812, color: '#ffe8b0', size: 2.2, opacity: 0.45, speed: 0.6, when: 'day' },
      { type: 'sand', count: 14, seed: 813, color: '#b9a8c9', size: 2.2, opacity: 0.35, speed: 0.6, when: 'night' },
      { type: 'fireflies', count: 10, seed: 814, color: '#f2d49a', size: 2.0, opacity: 0.5, speed: 0.6, when: 'night' }
    ],
    animals: SC.desertAnimals || []
  });
})(window.SC);
