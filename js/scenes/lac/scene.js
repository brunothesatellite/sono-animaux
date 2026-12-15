(function (SC) {
  'use strict';
  var ell = SC.ell, rr = SC.rr, line = SC.line;

  var clouds = (function () {
    var r = SC.rng(307);
    return Array.from({ length: 5 }, function () {
      return { x: r(), y: 0.05 + r() * 0.18, s: 0.55 + r() * 0.7, v: 0.003 + r() * 0.004 };
    });
  })();

  var stars = (function () {
    var r = SC.rng(311);
    return Array.from({ length: 56 }, function () {
      return { x: r(), y: r() * 0.5, s: 0.6 + r() * 1.4, p: r() * 6.28, v: 0.5 + r() * 1.6 };
    });
  })();

  var ripples = (function () {
    var r = SC.rng(331);
    return Array.from({ length: 38 }, function () {
      return { x: r(), y: 0.575 + r() * 0.33, w: 0.015 + r() * 0.055, p: r() * 6.28, v: 0.25 + r() * 0.5 };
    });
  })();

  var glints = (function () {
    var r = SC.rng(337);
    return Array.from({ length: 18 }, function () {
      return { x: (r() - 0.5) * 0.055, y: 0.57 + r() * 0.30, w: 0.012 + r() * 0.04, p: r() * 6.28, v: 0.8 + r() * 1.6 };
    });
  })();

  var farTrees = (function () {
    var r = SC.rng(349);
    return Array.from({ length: 26 }, function () {
      return { x: r(), h: 0.035 + r() * 0.055, w: 0.022 + r() * 0.028, kind: r() < 0.5 ? 0 : 1 };
    });
  })();

  var bankGrass = (function () {
    var r = SC.rng(353);
    return Array.from({ length: 42 }, function () {
      return { x: r(), y: 0.915 + r() * 0.08, s: 0.5 + r() * 0.8, p: r() * 6.28 };
    });
  })();

  var fgReeds = (function () {
    var r = SC.rng(359);
    return Array.from({ length: 22 }, function () {
      return { x: r(), h: 0.10 + r() * 0.11, s: 0.75 + r() * 0.5, p: r() * 6.28 };
    });
  })();

  var ringRipples = (function () {
    var r = SC.rng(367);
    return Array.from({ length: 7 }, function () {
      return { x: 0.12 + r() * 0.76, y: 0.68 + r() * 0.22, p: r() * 6.28, v: 0.22 + r() * 0.22 };
    });
  })();

  var farBirds = (function () {
    var r = SC.rng(373);
    return Array.from({ length: 5 }, function () {
      return { x: r(), y: 0.12 + r() * 0.16, s: 0.6 + r() * 0.7, p: r() * 6.28, v: 0.006 + r() * 0.006 };
    });
  })();

  var rowDecor = [
    [
      { kind: 'reed', x: 0.03, s: 0.85 }, { kind: 'lily', x: 0.09, s: 0.8, flower: true },
      { kind: 'reed', x: 0.16, s: 0.8 }, { kind: 'lily', x: 0.22, s: 0.7 },
      { kind: 'reed', x: 0.29, s: 0.85 }, { kind: 'lily', x: 0.36, s: 0.75 },
      { kind: 'reed', x: 0.44, s: 0.8 }, { kind: 'lily', x: 0.51, s: 0.8, flower: true },
      { kind: 'reed', x: 0.58, s: 0.75 }, { kind: 'lily', x: 0.65, s: 0.7 },
      { kind: 'reed', x: 0.72, s: 0.85 }, { kind: 'lily', x: 0.78, s: 0.75 },
      { kind: 'reed', x: 0.86, s: 0.9 }, { kind: 'reed', x: 0.90, s: 1.05 },
      { kind: 'lily', x: 0.97, s: 0.7 }
    ],
    [
      { kind: 'reed', x: 0.04, s: 0.85 }, { kind: 'lily', x: 0.10, s: 0.85, flower: true },
      { kind: 'lily', x: 0.18, s: 0.75 }, { kind: 'reed', x: 0.27, s: 0.8 },
      { kind: 'lily', x: 0.34, s: 0.85 }, { kind: 'log', x: 0.43, s: 0.75 },
      { kind: 'lily', x: 0.49, s: 0.8 }, { kind: 'reed', x: 0.55, s: 1.0 },
      { kind: 'lily', x: 0.63, s: 0.8, flower: true }, { kind: 'reed', x: 0.71, s: 0.8 },
      { kind: 'lily', x: 0.79, s: 0.75 }, { kind: 'reed', x: 0.86, s: 1.0 },
      { kind: 'bush', x: 0.97, s: 0.8 }, { kind: 'reed', x: 0.985, s: 0.9 }
    ],
    [
      { kind: 'lily', x: 0.04, s: 0.9 }, { kind: 'lodge', x: 0.15, s: 1.0 },
      { kind: 'reed', x: 0.22, s: 0.9 }, { kind: 'lily', x: 0.29, s: 0.85, flower: true },
      { kind: 'reed', x: 0.34, s: 1.0 }, { kind: 'lily', x: 0.41, s: 0.85 },
      { kind: 'rock', x: 0.50, s: 0.8 }, { kind: 'reed', x: 0.58, s: 0.85 },
      { kind: 'lily', x: 0.65, s: 0.9 }, { kind: 'stump', x: 0.73, s: 0.8 },
      { kind: 'lily', x: 0.80, s: 0.8, flower: true }, { kind: 'reed', x: 0.90, s: 1.05 },
      { kind: 'lily', x: 0.97, s: 0.8 }
    ],
    [
      { kind: 'log', x: 0.04, s: 1.0 }, { kind: 'grass', x: 0.10, s: 0.9 },
      { kind: 'rock', x: 0.17, s: 0.75 }, { kind: 'reed', x: 0.28, s: 1.05 },
      { kind: 'grass', x: 0.34, s: 0.95 }, { kind: 'grass', x: 0.40, s: 0.9 },
      { kind: 'rock', x: 0.44, s: 1.1 }, { kind: 'reed', x: 0.51, s: 0.95 },
      { kind: 'grass', x: 0.58, s: 0.85 }, { kind: 'rock', x: 0.66, s: 0.9 },
      { kind: 'grass', x: 0.72, s: 0.9 }, { kind: 'reed', x: 0.87, s: 1.1 },
      { kind: 'grass', x: 0.94, s: 0.9 }, { kind: 'bush', x: 0.99, s: 0.85 }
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

  function drawCloud(ctx, x, y, s, col) {
    ell(ctx, x, y, s * 2.1, s * 0.8, col);
    ell(ctx, x - s * 0.9, y + s * 0.1, s * 1.1, s * 0.65, col);
    ell(ctx, x + s * 0.8, y + s * 0.12, s * 1.3, s * 0.7, col);
    ell(ctx, x + s * 0.1, y - s * 0.45, s * 1.0, s * 0.7, col);
  }

  function drawWillow(ctx, x, baseY, h, t, night, branchDir, branchLen) {
    var bark = night ? '#3a3b45' : '#6f563c';
    var barkD = night ? '#2b2c35' : '#57422e';
    var tw = h * 0.095;
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 0, tw * 1.1, tw * 0.18, 'rgba(25,40,30,.25)');
    // Tronc
    ctx.fillStyle = bark;
    ctx.beginPath();
    ctx.moveTo(-tw * 0.62, 0);
    ctx.quadraticCurveTo(-tw * 0.44, -h * 0.25, -tw * 0.34, -h * 0.55);
    ctx.quadraticCurveTo(-tw * 0.28, -h * 0.8, -tw * 0.2, -h);
    ctx.lineTo(tw * 0.22, -h);
    ctx.lineTo(tw * 0.3, -h * 0.55);
    ctx.quadraticCurveTo(tw * 0.4, -h * 0.25, tw * 0.64, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = barkD;
    ctx.beginPath();
    ctx.moveTo(tw * 0.05, 0);
    ctx.lineTo(tw * 0.05, -h * 0.58);
    ctx.lineTo(tw * 0.28, -h * 0.55);
    ctx.quadraticCurveTo(tw * 0.4, -h * 0.25, tw * 0.64, 0);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(40,28,16,.35)';
    ctx.lineWidth = Math.max(1.4, tw * 0.06);
    ctx.lineCap = 'round';
    for (var i = 0; i < 4; i++) {
      var lx = (-0.26 + i * 0.18) * tw;
      ctx.beginPath();
      ctx.moveTo(lx, -h * 0.9);
      ctx.quadraticCurveTo(lx + tw * 0.12, -h * 0.5, lx - tw * 0.02, -h * 0.14);
      ctx.stroke();
    }
    ctx.restore();

    // Branche horizontale (perchoirs / grimpeurs)
    if (branchLen) {
      var by = night ? '#4a4a52' : '#6f563c';
      var byD = night ? '#373840' : '#57422e';
      var sx = x + branchDir * tw * 0.28;
      var sy = baseY - h * 0.56;
      var ex = sx + branchDir * branchLen;
      var ey = sy - h * 0.02;
      ctx.strokeStyle = by;
      ctx.lineWidth = Math.max(6, tw * 0.2);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.quadraticCurveTo((sx + ex) / 2, sy - h * 0.035, ex, ey);
      ctx.stroke();
      ctx.strokeStyle = byD;
      ctx.lineWidth = Math.max(2, tw * 0.07);
      ctx.beginPath();
      ctx.moveTo(sx, sy + 3);
      ctx.quadraticCurveTo((sx + ex) / 2, sy - h * 0.02, ex, ey + 2);
      ctx.stroke();
      // Petites brindilles
      ctx.strokeStyle = by;
      ctx.lineWidth = Math.max(2, tw * 0.06);
      ctx.beginPath();
      ctx.moveTo(ex - branchDir * branchLen * 0.16, ey);
      ctx.lineTo(ex - branchDir * branchLen * 0.1, ey - h * 0.035);
      ctx.moveTo(ex, ey);
      ctx.lineTo(ex + branchDir * branchLen * 0.08, ey - h * 0.03);
      ctx.stroke();
    }

    // Feuillage retombant du saule
    var topY = baseY - h;
    var leafA = night ? '#27403d' : '#5f8f4a';
    var leafB = night ? '#32504a' : '#7faa58';
    var leafC = night ? '#3d5f52' : '#98bd66';
    var cluster = [
      [-0.55, -0.04, 1.2], [-0.15, -0.10, 1.35], [0.28, -0.07, 1.3], [0.66, -0.01, 1.1],
      [-0.25, 0.02, 1.05], [0.15, 0.01, 1.0]
    ];
    var canopyR = h * 0.19;
    for (var c = 0; c < cluster.length; c++) {
      var cl = cluster[c];
      var cx = x + cl[0] * h * 0.42 + Math.sin(t * 0.5 + c) * 2;
      var cy = topY + h * 0.08 + cl[1] * h * 0.2;
      ell(ctx, cx, cy, canopyR * cl[2], canopyR * cl[2] * 0.62, c % 2 ? leafA : leafB);
      ell(ctx, cx - canopyR * 0.15, cy - canopyR * 0.18, canopyR * cl[2] * 0.62, canopyR * cl[2] * 0.34, c % 2 ? leafB : leafC);
    }
    // Longues frondes qui pendent
    ctx.lineCap = 'round';
    for (var f = 0; f < 13; f++) {
      var k = (f / 12) - 0.5;
      var fx = x + k * h * 0.78 + Math.sin(t * 0.55 + f * 0.8) * h * 0.008;
      var fy = topY + h * 0.13 + Math.abs(k) * h * 0.035;
      var drop = h * (0.20 + 0.12 * Math.sin(f * 1.7 + 0.6));
      var sway = Math.sin(t * 0.85 + f * 0.75) * h * 0.022;
      ctx.strokeStyle = f % 2 ? leafA : leafB;
      ctx.lineWidth = Math.max(1.5, h * 0.006);
      ctx.beginPath();
      ctx.moveTo(fx, fy);
      ctx.bezierCurveTo(fx + sway * 0.3, fy + drop * 0.35, fx + sway * 0.7, fy + drop * 0.7, fx + sway, fy + drop);
      ctx.stroke();
      ctx.fillStyle = f % 3 ? leafB : leafC;
      for (var l = 0; l < 5; l++) {
        var q = (l + 1) / 6;
        var px = fx + sway * q * q;
        var py = fy + drop * q;
        ell(ctx, px + (l % 2 ? 3 : -3), py, h * 0.013, h * 0.006, f % 2 ? leafB : leafC, l % 2 ? 0.5 : -0.5);
      }
    }
  }

  function drawReeds(ctx, x, baseY, h, t, seed, color, dark) {
    var sway = Math.sin(t * 1.15 + (seed || 0)) * 1.0;
    var n = 8;
    ctx.save();
    ctx.translate(x, baseY);
    ctx.lineCap = 'round';
    for (var i = 0; i < n; i++) {
      var f = (i - (n - 1) / 2) / ((n - 1) / 2);
      var bh = h * (0.68 + 0.32 * Math.abs(Math.sin(seed * 1.7 + i * 1.3)));
      var lean = f * h * 0.16 + sway * Math.sin(t * 1.1 + i * 0.6 + (seed || 0)) * h * 0.06;
      var bx = f * h * 0.09;
      ctx.strokeStyle = color || (dark ? 'rgba(38,66,45,.96)' : (i % 3 === 0 ? '#6f9a52' : '#86ad62'));
      ctx.lineWidth = Math.max(1.8, h * 0.022);
      ctx.beginPath();
      ctx.moveTo(bx, 0);
      ctx.quadraticCurveTo(bx + lean * 0.3, -bh * 0.62, bx + lean, -bh);
      ctx.stroke();
      if (i % 3 === 0) {
        // Massette brune
        ell(ctx, bx + lean, -bh + h * 0.01, h * 0.028, h * 0.085, dark ? '#3d3428' : '#7a5638', lean * 0.015);
        ctx.strokeStyle = dark ? '#2f3f34' : '#6f9a52';
        ctx.lineWidth = Math.max(1.4, h * 0.012);
        ctx.beginPath();
        ctx.moveTo(bx + lean, -bh - h * 0.075);
        ctx.lineTo(bx + lean * 1.04, -bh - h * 0.15);
        ctx.stroke();
      }
      if (i % 2 === 0) {
        // Feuille large
        ell(ctx, bx + lean * 0.55 + h * 0.03, -bh * 0.55, h * 0.024, h * 0.14, dark ? 'rgba(34,62,42,.9)' : '#5f8f4a', 0.5 + lean * 0.006);
      }
    }
    ctx.restore();
  }

  function drawLilyPad(ctx, x, y, w, flower, t, seed, night) {
    var pad = night ? '#3f6f52' : '#5f9a5a';
    var padL = night ? '#4f8062' : '#77b065';
    var rx = w * 0.5, ry = w * 0.16;
    ell(ctx, x, y + ry * 0.4, rx * 1.08, ry * 0.85, 'rgba(20,50,55,.18)');
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.ellipse(x, y, rx, ry, 0, 0.2 + (seed || 0) * 0.08, Math.PI * 2 - 0.2);
    ctx.closePath();
    ctx.fillStyle = pad;
    ctx.fill();
    ell(ctx, x - rx * 0.2, y - ry * 0.25, rx * 0.45, ry * 0.45, padL, 0);
    ctx.strokeStyle = night ? 'rgba(160,210,180,.25)' : 'rgba(40,85,48,.35)';
    ctx.lineWidth = 1;
    for (var i = 0; i < 5; i++) {
      var a = -2.5 + i * 1.1;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(a) * rx * 0.85, y + Math.sin(a) * ry * 0.85);
      ctx.stroke();
    }
    if (flower) {
      var fx = x + rx * 0.12, fy = y - w * 0.065 + Math.sin(t * 1.6 + (seed || 0)) * 1.2;
      ell(ctx, fx, fy + w * 0.02, w * 0.14, w * 0.035, night ? '#3d6a4c' : '#4f8f4a'); // feuille support
      for (var p = 0; p < 6; p++) {
        var pa = -Math.PI / 2 + (p - 2.5) * 0.42;
        ell(ctx, fx + Math.cos(pa) * w * 0.05, fy + Math.sin(pa) * w * 0.045, w * 0.035, w * 0.085, p % 2 ? '#f7d7e4' : '#f2b6cf', pa + Math.PI / 2);
      }
      for (var q = 0; q < 4; q++) {
        var qa = -Math.PI / 2 + (q - 1.5) * 0.5;
        ell(ctx, fx + Math.cos(qa) * w * 0.025, fy + Math.sin(qa) * w * 0.025, w * 0.022, w * 0.05, '#fbe6ef', qa + Math.PI / 2);
      }
      ell(ctx, fx, fy - w * 0.01, w * 0.032, w * 0.028, '#f2c14a');
    }
  }

  function drawLogFloat(ctx, x, y, w, t, night) {
    var bob = Math.sin(t * 0.9 + x * 0.01) * 1.2;
    ctx.save();
    ctx.translate(x, y + bob);
    ell(ctx, 0, w * 0.02 - bob, w * 0.5, w * 0.055, 'rgba(18,45,50,.25)');
    rr(ctx, -w * 0.48, -w * 0.19, w * 0.88, w * 0.19, w * 0.09, night ? '#3f3428' : '#6f532f');
    rr(ctx, -w * 0.44, -w * 0.17, w * 0.76, w * 0.075, w * 0.04, night ? '#4d4032' : '#86663b');
    ell(ctx, w * 0.4, -w * 0.095, w * 0.075, w * 0.095, night ? '#4d4032' : '#7a5b35');
    ell(ctx, w * 0.4, -w * 0.095, w * 0.045, w * 0.065, night ? '#2e261f' : '#c9a36a');
    ctx.strokeStyle = 'rgba(40,28,16,.35)';
    ctx.lineWidth = Math.max(1.2, w * 0.012);
    for (var i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(-w * 0.38, -w * (0.15 - i * 0.035));
      ctx.quadraticCurveTo(-w * 0.08, -w * (0.14 - i * 0.035), w * 0.26, -w * (0.15 - i * 0.035));
      ctx.stroke();
    }
    // Mousse et petite branche
    ell(ctx, -w * 0.2, -w * 0.19, w * 0.2, w * 0.045, night ? 'rgba(55,95,70,.8)' : 'rgba(104,140,72,.85)');
    ell(ctx, w * 0.08, -w * 0.2, w * 0.12, w * 0.035, night ? 'rgba(55,95,70,.75)' : 'rgba(104,140,72,.75)');
    line(ctx, w * 0.14, -w * 0.17, w * 0.3, -w * 0.28, night ? '#4a3c2e' : '#6f532f', Math.max(2, w * 0.025));
    ell(ctx, w * 0.31, -w * 0.29, w * 0.025, w * 0.018, night ? '#4a3c2e' : '#6f532f', -0.4);
    ctx.restore();
  }

  function drawStump(ctx, x, y, w, night) {
    var bark = night ? '#3d342c' : '#6f563a';
    var barkD = night ? '#2e2721' : '#5a452e';
    var ring = night ? '#6b5e4e' : '#c9a36a';
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 0, w * 0.56, w * 0.07, 'rgba(20,40,35,.22)');
    ell(ctx, -w * 0.3, -w * 0.02, w * 0.2, w * 0.06, barkD, -0.2);
    ell(ctx, w * 0.32, -w * 0.02, w * 0.18, w * 0.055, barkD, 0.2);
    rr(ctx, -w * 0.34, -w * 0.46, w * 0.68, w * 0.46, w * 0.06, bark);
    rr(ctx, w * 0.08, -w * 0.46, w * 0.26, w * 0.46, w * 0.04, barkD);
    ell(ctx, 0, -w * 0.46, w * 0.34, w * 0.115, ring);
    ell(ctx, 0, -w * 0.46, w * 0.26, w * 0.085, night ? '#5a4e40' : '#b08a52');
    ctx.strokeStyle = 'rgba(110,80,44,.55)';
    ctx.lineWidth = Math.max(1.1, w * 0.018);
    for (var i = 1; i <= 2; i++) {
      ctx.beginPath();
      ctx.ellipse(0, -w * 0.46, w * 0.13 * i, w * 0.042 * i, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ell(ctx, -w * 0.18, -w * 0.1, w * 0.24, w * 0.09, night ? 'rgba(55,95,70,.8)' : 'rgba(104,140,72,.82)');
    ell(ctx, -w * 0.42, -w * 0.05, w * 0.14, w * 0.055, night ? 'rgba(55,95,70,.72)' : 'rgba(104,140,72,.72)');
    ctx.restore();
  }

  function drawRock(ctx, x, y, w, night) {
    var r1 = night ? '#4a5560' : '#8b918a';
    var r2 = night ? '#3c4750' : '#777e77';
    var r3 = night ? '#58646e' : '#a2a79d';
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 0, w * 0.56, w * 0.07, 'rgba(20,40,45,.22)');
    ell(ctx, -w * 0.24, -w * 0.14, w * 0.24, w * 0.19, r2);
    ell(ctx, w * 0.22, -w * 0.18, w * 0.27, w * 0.23, r1);
    ctx.fillStyle = r1;
    ctx.beginPath();
    ctx.moveTo(-w * 0.36, 0);
    ctx.quadraticCurveTo(-w * 0.4, -w * 0.22, -w * 0.2, -w * 0.35);
    ctx.quadraticCurveTo(-w * 0.02, -w * 0.48, w * 0.14, -w * 0.36);
    ctx.quadraticCurveTo(w * 0.32, -w * 0.28, w * 0.35, -w * 0.08);
    ctx.quadraticCurveTo(w * 0.36, -w * 0.02, w * 0.3, 0);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -w * 0.08, -w * 0.3, w * 0.16, w * 0.07, r3, -0.15);
    ell(ctx, -w * 0.18, -w * 0.36, w * 0.17, w * 0.07, night ? 'rgba(55,95,70,.65)' : 'rgba(104,140,72,.75)', -0.1);
    ell(ctx, w * 0.12, -w * 0.3, w * 0.11, w * 0.055, night ? 'rgba(55,95,70,.55)' : 'rgba(104,140,72,.6)', 0.2);
    // Ligne d'eau
    ctx.strokeStyle = night ? 'rgba(170,200,220,.25)' : 'rgba(230,248,250,.45)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(0, w * 0.02, w * 0.44, w * 0.055, 0, 0, Math.PI);
    ctx.stroke();
    ctx.restore();
  }

  function drawBankBush(ctx, x, y, w, t, seed, night) {
    var sway = Math.sin(t * 1.0 + (seed || 0)) * w * 0.01;
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 0, w * 0.52, w * 0.07, 'rgba(25,45,25,.2)');
    ell(ctx, -w * 0.22 + sway, -w * 0.18, w * 0.28, w * 0.2, night ? '#29443a' : '#4c7a45');
    ell(ctx, w * 0.22 + sway, -w * 0.2, w * 0.3, w * 0.22, night ? '#243d35' : '#456f3e');
    ell(ctx, sway, -w * 0.3, w * 0.34, w * 0.26, night ? '#36584a' : '#5f904d');
    ell(ctx, -w * 0.1 + sway, -w * 0.36, w * 0.2, w * 0.15, night ? '#426858' : '#70a358');
    for (var i = 0; i < 4; i++) {
      var fx = (-0.22 + i * 0.15) * w + sway;
      var fy = -(0.23 + (i % 2) * 0.1) * w;
      ell(ctx, fx, fy, w * 0.022, w * 0.022, i % 2 ? '#e86a6a' : '#f2a0b0');
    }
    ctx.restore();
  }

  function drawBeaverLodge(ctx, x, y, w, t, night) {
    var wood = night ? '#3a3a36' : '#6f5a3c';
    var woodL = night ? '#4a463e' : '#8a6f4a';
    var woodD = night ? '#2c2c29' : '#57452d';
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, w * 0.02, w * 0.52, w * 0.08, 'rgba(18,45,45,.28)');
    // Dome de branchages entrelaces
    ell(ctx, 0, -w * 0.12, w * 0.43, w * 0.27, wood);
    ell(ctx, -w * 0.08, -w * 0.18, w * 0.32, w * 0.2, woodL);
    // Branches croisees
    ctx.strokeStyle = woodD;
    ctx.lineWidth = Math.max(2, w * 0.03);
    ctx.lineCap = 'round';
    var sticks = [
      [-0.4, -0.02, -0.08, -0.34], [-0.3, -0.3, 0.18, -0.05],
      [-0.12, -0.38, 0.34, -0.16], [0.2, -0.35, 0.38, -0.02],
      [-0.42, -0.14, 0.1, -0.26], [-0.2, -0.06, 0.3, -0.24],
      [-0.24, -0.32, 0.02, -0.1], [0.08, -0.36, 0.28, -0.12],
      [-0.36, -0.22, -0.18, -0.02]
    ];
    for (var i = 0; i < sticks.length; i++) {
      var s = sticks[i];
      ctx.beginPath();
      ctx.moveTo(s[0] * w, s[1] * w);
      ctx.lineTo(s[2] * w, s[3] * w);
      ctx.stroke();
    }
    ctx.strokeStyle = woodL;
    ctx.lineWidth = Math.max(1.4, w * 0.018);
    for (var j = 0; j < 4; j++) {
      ctx.beginPath();
      ctx.moveTo((-0.3 + j * 0.15) * w, -0.27 * w);
      ctx.lineTo((-0.12 + j * 0.14) * w, -0.13 * w);
      ctx.stroke();
    }
    // Entree sombre
    ell(ctx, 0, -w * 0.07, w * 0.115, w * 0.095, night ? '#1c2422' : '#2f261c');
    ell(ctx, 0, -w * 0.06, w * 0.09, w * 0.075, night ? '#121a19' : '#1f1811');
    // Reflet et rides
    ctx.strokeStyle = night ? 'rgba(170,200,220,.22)' : 'rgba(230,248,250,.5)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(0, w * 0.03, w * 0.5, w * 0.065, 0, 0, Math.PI);
    ctx.stroke();
    var rip = (t * 0.45) % 1;
    ctx.globalAlpha = (1 - rip) * 0.35;
    ctx.beginPath();
    ctx.ellipse(0, w * 0.02, w * (0.2 + rip * 0.38), w * (0.03 + rip * 0.05), 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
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

  function rowCover(ctx, env, t, rowIndex, row) {
    var W = env.W, H = env.H, bs = env.baseScale;
    var px = env.panX || 0;
    var night = !!env.night;
    var panK = row.panK !== undefined ? row.panK : 0.012;
    var shift = -px * W * panK;
    var baseY = row.y * H + 2;
    var list = rowDecor[rowIndex] || [];
    var grassH = [26, 36, 50, 66][rowIndex] || 36;
    var reedH = [82, 96, 112, 132][rowIndex] || 96;
    var lilyW = [54, 72, 90, 108][rowIndex] || 72;
    var logW = [64, 86, 108, 132][rowIndex] || 86;
    var stumpW = [48, 64, 82, 102][rowIndex] || 64;
    var rockW = [54, 74, 96, 120][rowIndex] || 74;
    var bushW = [56, 78, 102, 130][rowIndex] || 78;
    var lodgeW = [86, 112, 140, 172][rowIndex] || 112;
    var grassCols = [
      'rgba(104,140,72,.88)', 'rgba(96,132,66,.92)',
      'rgba(86,122,60,.94)', 'rgba(76,110,54,.96)'
    ];
    for (var i = 0; i < list.length; i++) {
      var it = list[i];
      var x = W * (0.05 + 0.9 * it.x) + shift;
      if (it.kind === 'grass') {
        drawGrassClump(ctx, x, baseY, grassH * bs * it.s, i * 1.7 + rowIndex * 3, t, grassCols[rowIndex]);
      } else if (it.kind === 'reed') {
        drawReeds(ctx, x, baseY, reedH * bs * it.s, t, i * 1.9 + rowIndex * 3.1, null, night);
      } else if (it.kind === 'lily') {
        drawLilyPad(ctx, x, baseY - 4, lilyW * it.s, it.flower, t, i * 1.3, night);
      } else if (it.kind === 'log') {
        drawLogFloat(ctx, x, baseY - 4, logW * bs * it.s, t, night);
      } else if (it.kind === 'stump') {
        drawStump(ctx, x, baseY, stumpW * bs * it.s, night);
      } else if (it.kind === 'rock') {
        drawRock(ctx, x, baseY, rockW * bs * it.s, night);
      } else if (it.kind === 'bush') {
        drawBankBush(ctx, x, baseY, bushW * bs * it.s, t, i * 2.1, night);
      } else if (it.kind === 'lodge') {
        drawBeaverLodge(ctx, x, baseY - 4, lodgeW * bs * it.s, t, night);
      }
    }
  }

  function drawRippleRing(ctx, x, y, rx, ry, alpha) {
    ctx.strokeStyle = 'rgba(235,250,252,' + alpha.toFixed(2) + ')';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  function drawDecoDragonfly(ctx, x, y, t, phase) {
    var flap = Math.sin(t * 22 + phase) * 0.25;
    ctx.save();
    ctx.translate(x, y + Math.sin(t * 1.4 + phase) * 5);
    ctx.rotate(Math.sin(t * 0.7 + phase) * 0.12);
    ell(ctx, 0, 0, 1.8, 1.8, 'rgba(60,150,160,.8)');
    ell(ctx, -7, 1, 7, 1.4, 'rgba(60,150,160,.75)', 0.15);
    ctx.fillStyle = 'rgba(225,245,255,.4)';
    for (var i = 0; i < 2; i++) {
      ctx.save();
      ctx.rotate(-0.35 - flap + i * 0.7);
      ell(ctx, 3, -2 - i * 2, 11, 2.2, 'rgba(225,245,255,.4)', -0.15);
      ctx.restore();
    }
    ctx.restore();
  }

  function backdrop(ctx, env, t) {
    var W = env.W, H = env.H;
    var px = env.panX || 0;
    var night = !!env.night;
    var bs = env.baseScale;

    // Ciel
    var skyBottom = H * 0.60;
    var sky = ctx.createLinearGradient(0, 0, 0, skyBottom);
    if (night) {
      sky.addColorStop(0, '#08142c');
      sky.addColorStop(0.42, '#16294a');
      sky.addColorStop(0.78, '#34486b');
      sky.addColorStop(1, '#6a6784');
    } else {
      sky.addColorStop(0, '#7dbcd8');
      sky.addColorStop(0.38, '#bfdfdc');
      sky.addColorStop(0.72, '#f1e2b6');
      sky.addColorStop(1, '#f8edc8');
    }
    ctx.fillStyle = sky;
    ctx.fillRect(-20, 0, W + 40, skyBottom);

    var sx = W * 0.72 - px * W * 0.002, sy = H * 0.16, sr = Math.min(W, H) * 0.07;
    if (night) {
      for (var si = 0; si < stars.length; si++) {
        var st = stars[si];
        var tw = 0.4 + 0.5 * Math.sin(t * st.v + st.p);
        var stx = ((st.x * W - px * W * 0.002) % W + W) % W;
        ell(ctx, stx, st.y * H, st.s, st.s, 'rgba(236,242,255,' + tw.toFixed(2) + ')');
      }
      var mg = ctx.createRadialGradient(sx, sy, sr * 0.3, sx, sy, sr * 4);
      mg.addColorStop(0, 'rgba(190,210,255,.32)');
      mg.addColorStop(1, 'rgba(190,210,255,0)');
      ctx.fillStyle = mg;
      ctx.fillRect(sx - sr * 4, sy - sr * 4, sr * 8, sr * 8);
      ell(ctx, sx, sy, sr * 0.75, sr * 0.75, '#f3edcf');
      ell(ctx, sx - sr * 0.2, sy - sr * 0.12, sr * 0.15, sr * 0.13, 'rgba(196,190,166,.45)');
      ell(ctx, sx + sr * 0.22, sy + sr * 0.22, sr * 0.1, sr * 0.09, 'rgba(196,190,166,.4)');
    } else {
      var sg = ctx.createRadialGradient(sx, sy, sr * 0.3, sx, sy, sr * 4.2);
      sg.addColorStop(0, 'rgba(255,232,150,.75)');
      sg.addColorStop(1, 'rgba(255,232,150,0)');
      ctx.fillStyle = sg;
      ctx.fillRect(sx - sr * 4.2, sy - sr * 4.2, sr * 8.4, sr * 8.4);
      ell(ctx, sx, sy, sr * 0.85, sr * 0.85, '#ffe39a');
      ell(ctx, sx - sr * 0.22, sy - sr * 0.22, sr * 0.45, sr * 0.45, 'rgba(255,255,255,.28)');
    }

    for (var i = 0; i < clouds.length; i++) {
      var c = clouds[i];
      var cx = (((c.x + t * c.v) % 1.3) - 0.15) * W - px * W * 0.002;
      var cy = c.y * H;
      var cs = c.s * Math.min(W, H) * 0.034;
      var col = night ? 'rgba(190,205,235,.14)' : 'rgba(255,255,255,.7)';
      drawCloud(ctx, cx, cy, cs, col);
    }

    // Oiseaux lointains
    ctx.strokeStyle = night ? 'rgba(190,205,235,.25)' : 'rgba(80,100,110,.35)';
    ctx.lineWidth = 1.4;
    ctx.lineCap = 'round';
    for (var b = 0; b < farBirds.length; b++) {
      var fb = farBirds[b];
      var bx = ((fb.x + t * fb.v) % 1.15 - 0.05) * W - px * W * 0.004;
      var by = fb.y * H + Math.sin(t * 0.5 + fb.p) * 4;
      var bw2 = 6 * fb.s;
      ctx.beginPath();
      ctx.moveTo(bx - bw2, by);
      ctx.quadraticCurveTo(bx - bw2 * 0.4, by - bw2 * 0.6, bx, by);
      ctx.quadraticCurveTo(bx + bw2 * 0.4, by - bw2 * 0.6, bx + bw2, by);
      ctx.stroke();
    }

    // Collines lointaines
    ctx.save();
    ctx.translate(-px * W * 0.004, 0);
    hillLayer(ctx, W + 80, H, H * 0.55, H * 0.075, night ? '#22353f' : '#9db9a4', 0.8, -40);
    hillLayer(ctx, W + 80, H, H * 0.555, H * 0.04, night ? '#1b2d36' : '#7fa28d', 2.6, -40);
    ctx.restore();

    // Brume d'eau
    var mgd = ctx.createLinearGradient(0, H * 0.46, 0, H * 0.60);
    if (night) {
      mgd.addColorStop(0, 'rgba(100,120,150,0)');
      mgd.addColorStop(0.6, 'rgba(120,140,170,.22)');
      mgd.addColorStop(1, 'rgba(120,140,170,0)');
    } else {
      mgd.addColorStop(0, 'rgba(250,246,225,0)');
      mgd.addColorStop(0.55, 'rgba(250,246,225,.42)');
      mgd.addColorStop(1, 'rgba(250,246,225,0)');
    }
    ctx.fillStyle = mgd;
    ctx.fillRect(-20, H * 0.46, W + 40, H * 0.15);

    // Ligne d'arbres a l'horizon
    ctx.save();
    ctx.translate(-px * W * 0.004, 0);
    for (var ft = 0; ft < farTrees.length; ft++) {
      var tr = farTrees[ft];
      var tx = tr.x * W;
      var th = tr.h * H;
      var tw2 = tr.w * W;
      var base = H * 0.59;
      ctx.fillStyle = night ? '#1b3035' : '#4c705c';
      rr(ctx, tx - tw2 * 0.1, base - th * 0.6, tw2 * 0.2, th * 0.6, 1, night ? '#1b3035' : '#4c705c');
      if (tr.kind === 0) {
        ell(ctx, tx, base - th * 0.72, tw2 * 0.62, th * 0.42, night ? '#203a3d' : '#577d64');
        ell(ctx, tx - tw2 * 0.02, base - th * 0.82, tw2 * 0.42, th * 0.28, night ? '#284744' : '#6b916f');
      } else {
        // Silhouette de saule lointain
        ell(ctx, tx, base - th, tw2 * 0.75, th * 0.55, night ? '#1d3538' : '#4f7760');
        ctx.strokeStyle = night ? '#1d3538' : '#4f7760';
        ctx.lineWidth = 1.6;
        for (var d = -2; d <= 2; d++) {
          ctx.beginPath();
          ctx.moveTo(tx + d * tw2 * 0.25, base - th * 0.85);
          ctx.quadraticCurveTo(tx + d * tw2 * 0.3 + Math.sin(t + d) * 1.5, base - th * 0.45, tx + d * tw2 * 0.32, base - th * 0.15);
          ctx.stroke();
        }
      }
    }
    ctx.restore();

    // Eau
    var waterTop = H * 0.565;
    var wg = ctx.createLinearGradient(0, waterTop, 0, H);
    if (night) {
      wg.addColorStop(0, '#687b98');
      wg.addColorStop(0.16, '#3b5673');
      wg.addColorStop(0.55, '#213b55');
      wg.addColorStop(1, '#15273c');
    } else {
      wg.addColorStop(0, '#d7e8d4');
      wg.addColorStop(0.16, '#a7cfc2');
      wg.addColorStop(0.5, '#65a7ad');
      wg.addColorStop(1, '#3f7f8f');
    }
    ctx.fillStyle = wg;
    ctx.fillRect(-20, waterTop, W + 40, H - waterTop + 4);

    // Reflet du soleil / de la lune
    var refX = W * 0.72 - px * W * 0.01;
    for (var g = 0; g < glints.length; g++) {
      var gl = glints[g];
      var gy = (0.57 + gl.y * 0.40) * H;
      var gw = gl.w * W * (0.6 + 0.5 * Math.sin(t * gl.v + gl.p));
      var ga = 0.18 + 0.16 * Math.sin(t * gl.v * 1.3 + gl.p);
      ell(ctx, refX + gl.x * W * 1.6, gy, Math.abs(gw), 1.8 * bs, night ? 'rgba(205,220,250,' + ga.toFixed(2) + ')' : 'rgba(255,244,190,' + ga.toFixed(2) + ')');
    }

    // Lignes de rides sur l'eau
    for (var rp = 0; rp < ripples.length; rp++) {
      var r = ripples[rp];
      var ry = r.y * H;
      var rx2 = ((r.x + t * 0.003 * r.v) % 1.1 - 0.05) * W - px * W * 0.015;
      var rw = r.w * W * (0.8 + 0.2 * Math.sin(t * 0.7 + r.p));
      ctx.strokeStyle = night ? 'rgba(175,205,235,.16)' : 'rgba(240,252,250,.34)';
      ctx.lineWidth = Math.max(1, 1.4 * bs);
      ctx.beginPath();
      ctx.moveTo(rx2 - rw, ry);
      ctx.quadraticCurveTo(rx2, ry + Math.sin(t * 1.2 + r.p) * 2.2, rx2 + rw, ry);
      ctx.stroke();
    }

    // Roseaux lointains a la surface
    ctx.save();
    ctx.translate(-px * W * 0.008, 0);
    var farReedCol = night ? 'rgba(35,60,55,.9)' : 'rgba(86,126,86,.85)';
    for (var fr = 0; fr < 18; fr++) {
      var frx = (fr / 17) * W * 1.06 - W * 0.03;
      var frh = (18 + (fr % 4) * 9) * (0.6 + bs * 0.4);
      var sw = Math.sin(t * 1.1 + fr) * 3;
      ctx.strokeStyle = farReedCol;
      ctx.lineWidth = Math.max(1.2, 1.8 * bs);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(frx, H * 0.592);
      ctx.quadraticCurveTo(frx + sw * 0.4, H * 0.592 - frh * 0.6, frx + sw, H * 0.592 - frh);
      ctx.stroke();
    }
    ctx.restore();

    // Rives laterales et saules (alignes sur la rangee 2 : panK 0.024)
    ctx.save();
    ctx.translate(-px * W * 0.024, 0);
    var bankTopCol = night ? '#2b4038' : '#6c9758';
    var bankBotCol = night ? '#1f302c' : '#4d7444';
    var lg = ctx.createLinearGradient(0, H * 0.66, 0, H);
    lg.addColorStop(0, bankTopCol);
    lg.addColorStop(1, bankBotCol);
    // Rive gauche
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.moveTo(-40, H * 0.63);
    ctx.quadraticCurveTo(W * 0.10, H * 0.665, W * 0.175, H * 0.705);
    ctx.quadraticCurveTo(W * 0.205, H * 0.75, W * 0.185, H * 0.90);
    ctx.lineTo(W * 0.19, H + 4);
    ctx.lineTo(-40, H + 4);
    ctx.closePath();
    ctx.fill();
    // Berge claire sur le bord de l'eau
    ctx.strokeStyle = night ? 'rgba(140,160,150,.2)' : 'rgba(225,214,165,.55)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-40, H * 0.632);
    ctx.quadraticCurveTo(W * 0.10, H * 0.667, W * 0.173, H * 0.707);
    ctx.quadraticCurveTo(W * 0.203, H * 0.75, W * 0.183, H * 0.90);
    ctx.stroke();
    // Rive droite
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.moveTo(W + 40, H * 0.63);
    ctx.quadraticCurveTo(W * 0.90, H * 0.665, W * 0.825, H * 0.705);
    ctx.quadraticCurveTo(W * 0.80, H * 0.75, W * 0.815, H * 0.90);
    ctx.lineTo(W * 0.81, H + 4);
    ctx.lineTo(W + 40, H + 4);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = night ? 'rgba(140,160,150,.2)' : 'rgba(225,214,165,.55)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(W + 40, H * 0.632);
    ctx.quadraticCurveTo(W * 0.90, H * 0.667, W * 0.827, H * 0.707);
    ctx.quadraticCurveTo(W * 0.80, H * 0.75, W * 0.817, H * 0.90);
    ctx.stroke();

    // Saule gauche et droit
    drawWillow(ctx, W * 0.09, H * 0.74, H * 0.62, t, night, 1, W * 0.16);
    drawWillow(ctx, W * 0.935, H * 0.74, H * 0.60, t, night, -1, W * 0.13);

    // Quelques touffes sur les rives
    drawGrassClump(ctx, W * 0.06, H * 0.75, 26 * bs, 2, t, night ? 'rgba(55,88,62,.9)' : 'rgba(103,142,74,.9)');
    drawGrassClump(ctx, W * 0.15, H * 0.76, 24 * bs, 5, t, night ? 'rgba(55,88,62,.9)' : 'rgba(96,134,68,.9)');
    drawGrassClump(ctx, W * 0.955, H * 0.75, 25 * bs, 8, t, night ? 'rgba(55,88,62,.9)' : 'rgba(103,142,74,.9)');
    ctx.restore();

    // Roseaux supports de la demoiselle (rangee 0, panK 0.009)
    ctx.save();
    ctx.translate(-px * W * 0.009, 0);
    drawReeds(ctx, W * 0.735, H * 0.70, H * 0.135, t, 4.2, night ? 'rgba(42,68,52,.95)' : '#6f9a52', night);
    ctx.restore();

    // Berge au premier plan
    ctx.save();
    ctx.translate(-px * W * 0.032, 0);
    var bankTop = H * 0.915;
    var bg = ctx.createLinearGradient(0, bankTop, 0, H);
    if (night) {
      bg.addColorStop(0, '#2d4437');
      bg.addColorStop(0.45, '#24382f');
      bg.addColorStop(1, '#1b2b26');
    } else {
      bg.addColorStop(0, '#80a65f');
      bg.addColorStop(0.4, '#658d4e');
      bg.addColorStop(1, '#4c6f3e');
    }
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.moveTo(-40, H * 0.925);
    ctx.bezierCurveTo(W * 0.2, H * 0.905, W * 0.36, H * 0.935, W * 0.52, H * 0.92);
    ctx.bezierCurveTo(W * 0.7, H * 0.905, W * 0.84, H * 0.93, W + 40, H * 0.915);
    ctx.lineTo(W + 40, H + 4);
    ctx.lineTo(-40, H + 4);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = night ? 'rgba(160,180,150,.16)' : 'rgba(225,214,165,.6)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-40, H * 0.925);
    ctx.bezierCurveTo(W * 0.2, H * 0.905, W * 0.36, H * 0.935, W * 0.52, H * 0.92);
    ctx.bezierCurveTo(W * 0.7, H * 0.905, W * 0.84, H * 0.93, W + 40, H * 0.915);
    ctx.stroke();
    // Petits cailloux et touffes sur la berge
    for (var p = 0; p < 7; p++) {
      var pebx = W * (0.07 + p * 0.13);
      ell(ctx, pebx, H * (0.945 + (p % 3) * 0.014), 9 * bs, 4 * bs, night ? '#3f4a48' : '#a7a293');
      ell(ctx, pebx - 2 * bs, H * (0.942 + (p % 3) * 0.014), 4 * bs, 1.6 * bs, night ? '#55615e' : '#c9c3b2');
    }
    for (var bg2 = 0; bg2 < bankGrass.length; bg2++) {
      var gr = bankGrass[bg2];
      var gx = ((gr.x * W)) ;
      var gy = gr.y * H;
      var sway = Math.sin(t * 1.3 + gr.p) * 3 * gr.s;
      var gh = 9 * gr.s * bs;
      ctx.strokeStyle = night ? 'rgba(70,108,80,.8)' : 'rgba(96,132,62,.8)';
      ctx.lineWidth = Math.max(1.5, 2 * gr.s);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.quadraticCurveTo(gx + sway * 0.4, gy - gh * 0.6, gx + sway, gy - gh);
      ctx.stroke();
    }
    ctx.restore();
  }

  function foreground(ctx, env, t) {
    var W = env.W, H = env.H, bs = env.baseScale;
    var px = env.panX || 0;
    var night = !!env.night;
    var shift = -px * W * 0.042;

    // Rides circulaires a la surface
    for (var i = 0; i < ringRipples.length; i++) {
      var rr2 = ringRipples[i];
      var phase = (t * rr2.v + rr2.p) % 1;
      var rx = (W * (0.05 + rr2.x * 0.9)) - px * W * 0.028 + Math.cos(rr2.p) * 20;
      var ry = rr2.y * H;
      var a = (1 - phase) * 0.32;
      if (a < 0.02) continue;
      drawRippleRing(ctx, rx, ry, 10 * bs + phase * 34 * bs, (10 * bs + phase * 34 * bs) * 0.24, a);
    }

    // Petites libellules decoratives
    drawDecoDragonfly(ctx, ((0.32 + Math.sin(t * 0.22) * 0.08) * W) - px * W * 0.03, H * 0.60 + Math.sin(t * 0.8) * 8, t, 0.4);
    drawDecoDragonfly(ctx, ((0.66 + Math.cos(t * 0.19 + 1) * 0.07) * W) - px * W * 0.03, H * 0.66 + Math.cos(t * 0.7) * 9, t, 2.1);

    // Roseaux sombres dans les coins
    ctx.save();
    ctx.translate(shift, 0);
    drawReeds(ctx, W * 0.025, H + 8, H * 0.19, t, 1.3, 'rgba(34,58,42,.96)', true);
    drawReeds(ctx, W * 0.085, H + 6, H * 0.15, t, 2.8, 'rgba(38,64,46,.92)', true);
    drawReeds(ctx, W * 0.965, H + 8, H * 0.20, t, 4.1, 'rgba(34,58,42,.96)', true);
    drawReeds(ctx, W * 0.905, H + 6, H * 0.15, t, 5.6, 'rgba(38,64,46,.92)', true);
    for (var f = 0; f < fgReeds.length; f++) {
      var fr = fgReeds[f];
      if (fr.x > 0.24 && fr.x < 0.76) continue;
      var gx = fr.x * W;
      var gy = H + 4;
      var gh = fr.h * H * fr.s;
      var sway = Math.sin(t * 1.1 + fr.p) * 8 * fr.s;
      ctx.strokeStyle = 'rgba(40,68,48,.85)';
      ctx.lineWidth = Math.max(2, 2.8 * fr.s);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.quadraticCurveTo(gx + sway * 0.3, gy - gh * 0.6, gx + sway, gy - gh);
      ctx.stroke();
    }
    // Quelques nenuphars au premier plan pres des coins
    drawLilyPad(ctx, W * 0.14, H * 0.90, 64 * bs, true, t, 2, night);
    drawLilyPad(ctx, W * 0.86, H * 0.905, 58 * bs, false, t, 4, night);
    ctx.restore();

    if (night) {
      var g = ctx.createLinearGradient(0, H * 0.12, 0, H);
      g.addColorStop(0, 'rgba(6,16,36,0)');
      g.addColorStop(0.45, 'rgba(6,16,36,.28)');
      g.addColorStop(1, 'rgba(6,16,36,.48)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    }
  }

  SC.registerScene({
    id: 'lac',
    name: 'Lac',
    tagline: "Roseaux, nénuphars, saules et cabane du castor : les animaux du bord de l'eau sortent quand le calme s'installe.",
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
      { x: 0.195, y: 0.582 },
      { x: 0.865, y: 0.604 },
      { x: 0.735, y: 0.572 }
    ],
    particles: [
      { type: 'motes', count: 16, seed: 511, color: '#fff2c4', size: 2.4, opacity: 0.5, speed: 0.7, when: 'day' },
      { type: 'petals', count: 12, seed: 512, color: '#f7d6e0', color2: '#fff2f6', size: 2.1, opacity: 0.62, speed: 0.8 },
      { type: 'fireflies', count: 16, seed: 513, color: '#f6ef8a', size: 2.5, opacity: 0.9, speed: 0.75, when: 'night' }
    ],
    animals: SC.lacAnimals || []
  });
})(window.SC);
