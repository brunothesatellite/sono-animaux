(function (SC) {
  'use strict';
  var ell = SC.ell, rr = SC.rr, line = SC.line;

  var stars = (function () {
    var r = SC.rng(707);
    return Array.from({ length: 64 }, function () {
      return { x: r(), y: r() * 0.48, s: 0.6 + r() * 1.4, p: r() * 6.28, v: 0.5 + r() * 1.6 };
    });
  })();

  var farLeaves = (function () {
    var r = SC.rng(709);
    return Array.from({ length: 26 }, function () {
      return { x: r(), y: 0.70 + r() * 0.27, s: 0.5 + r() * 0.8, c: r() < 0.5 ? '#d97a3a' : '#8a5ac0', a: r() * 6.28 };
    });
  })();

  var skyBats = (function () {
    var r = SC.rng(713);
    return Array.from({ length: 6 }, function () {
      return { x: r(), y: 0.08 + r() * 0.18, s: 0.6 + r() * 0.8, p: r() * 6.28, v: 0.004 + r() * 0.005 };
    });
  })();

  var rowDecor = [
    [
      { kind: 'pumpkin', x: 0.08, s: 0.9, face: true },
      { kind: 'rock', x: 0.14, s: 0.7 },
      { kind: 'pumpkin', x: 0.24, s: 0.8 },
      { kind: 'crate', x: 0.31, s: 0.8 },
      { kind: 'fence', x: 0.38, s: 0.8 },
      { kind: 'pumpkinpile', x: 0.50, s: 1.0 },
      { kind: 'pumpkin', x: 0.66, s: 0.85 },
      { kind: 'pumpkin', x: 0.74, s: 0.7 },
      { kind: 'bush', x: 0.82, s: 0.8 },
      { kind: 'pumpkin', x: 0.90, s: 0.9, face: true },
      { kind: 'pumpkin', x: 0.97, s: 0.75 }
    ],
    [
      { kind: 'bush', x: 0.04, s: 0.85 },
      { kind: 'tomb', x: 0.10, s: 0.75 },
      { kind: 'mound', x: 0.16, s: 0.65 },
      { kind: 'hay', x: 0.24, s: 0.95 },
      { kind: 'rock', x: 0.31, s: 0.7 },
      { kind: 'pumpkin', x: 0.38, s: 0.85 },
      { kind: 'fence', x: 0.46, s: 0.85 },
      { kind: 'bush', x: 0.54, s: 0.75 },
      { kind: 'tomb', x: 0.62, s: 0.8 },
      { kind: 'pumpkin', x: 0.70, s: 0.9, face: true },
      { kind: 'hay', x: 0.78, s: 0.75 },
      { kind: 'bush', x: 0.86, s: 0.7 },
      { kind: 'bramble', x: 0.92, s: 0.95 },
      { kind: 'pumpkin', x: 0.98, s: 0.8 }
    ],
    [
      { kind: 'tomb', x: 0.01, s: 1.0 },
      { kind: 'pumpkin', x: 0.156, s: 0.85 },
      { kind: 'bush', x: 0.28, s: 0.85 },
      { kind: 'log', x: 0.32, s: 1.0 },
      { kind: 'hay', x: 0.50, s: 1.0 },
      { kind: 'pillar', x: 0.66, s: 1.0 },
      { kind: 'hay', x: 0.80, s: 0.95 },
      { kind: 'cauldron', x: 0.96, s: 1.0 }
    ],
    [
      { kind: 'bush', x: 0.04, s: 0.9 },
      { kind: 'pumpkin', x: 0.20, s: 0.8 },
      { kind: 'cauldron', x: 0.24, s: 0.9 },
      { kind: 'hay', x: 0.41, s: 0.85 },
      { kind: 'tomb', x: 0.46, s: 1.0 },
      { kind: 'pumpkin', x: 0.64, s: 0.9, face: true },
      { kind: 'pumpkinpile', x: 0.84, s: 1.0 },
      { kind: 'bramble', x: 0.967, s: 0.9 }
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

  function rr2(ctx, x, y, w, h, r, fill) {
    rr(ctx, x, y, w, h, r, fill);
  }

  function drawMiniStar(ctx, x, y, r, col, rot) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot || 0);
    ctx.fillStyle = col;
    ctx.beginPath();
    for (var i = 0; i < 10; i++) {
      var a = -Math.PI / 2 + i * Math.PI / 5;
      var rad = i % 2 === 0 ? r : r * 0.45;
      if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
      else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawManor(ctx, x, baseY, w, t) {
    var flick = 0.86 + 0.14 * Math.sin(t * 2.1);
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 3, w * 0.62, w * 0.07, 'rgba(14,8,26,.35)');

    // Corps principal
    rr2(ctx, -w * 0.34, -w * 0.66, w * 0.68, w * 0.66, w * 0.03, '#46376a');
    rr2(ctx, -w * 0.30, -w * 0.64, w * 0.26, w * 0.64, w * 0.02, '#52417a');
    // Tour gauche
    rr2(ctx, -w * 0.52, -w * 0.9, w * 0.24, w * 0.9, w * 0.02, '#3f3160');
    rr2(ctx, -w * 0.52, -w * 0.9, w * 0.08, w * 0.9, 2, '#4f3f76');
    // Tour droite
    rr2(ctx, w * 0.28, -w * 0.82, w * 0.22, w * 0.82, w * 0.02, '#433468');
    // Toits pointus legerement penches
    ctx.fillStyle = '#2b2048';
    ctx.beginPath();
    ctx.moveTo(-w * 0.40, -w * 0.64);
    ctx.lineTo(-w * 0.04, -w * 0.98);
    ctx.lineTo(w * 0.38, -w * 0.64);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-w * 0.58, -w * 0.88);
    ctx.lineTo(-w * 0.44, -w * 1.2);
    ctx.lineTo(-w * 0.26, -w * 0.88);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(w * 0.24, -w * 0.8);
    ctx.lineTo(w * 0.39, -w * 1.12);
    ctx.lineTo(w * 0.54, -w * 0.8);
    ctx.closePath();
    ctx.fill();
    // Reflets sur les toits
    ctx.strokeStyle = 'rgba(122,98,184,.5)';
    ctx.lineWidth = Math.max(1.4, w * 0.018);
    ctx.beginPath();
    ctx.moveTo(-w * 0.36, -w * 0.66);
    ctx.lineTo(-w * 0.04, -w * 0.95);
    ctx.moveTo(-w * 0.26, -w * 0.9);
    ctx.lineTo(-w * 0.44, -w * 1.17);
    ctx.moveTo(w * 0.28, -w * 0.82);
    ctx.lineTo(w * 0.39, -w * 1.08);
    ctx.stroke();
    // Cheminee
    rr2(ctx, w * 0.06, -w * 0.92, w * 0.08, w * 0.24, 2, '#35294f');
    // Fumee en volutes
    ctx.strokeStyle = 'rgba(180,160,220,.35)';
    ctx.lineWidth = Math.max(2, w * 0.022);
    ctx.lineCap = 'round';
    for (var s = 0; s < 3; s++) {
      var sy = -w * (0.96 + s * 0.12);
      var sx = w * 0.1 + Math.sin(t * 0.9 + s * 1.3) * w * 0.035;
      ctx.beginPath();
      ctx.arc(sx, sy, w * (0.035 + s * 0.014), 0.2, Math.PI * 1.4);
      ctx.stroke();
    }
    // Fenetres chaudes
    var wins = [[-0.24, -0.46, 0.15, 0.2], [0.10, -0.46, 0.15, 0.2], [-0.04, -0.34, 0.12, 0.16], [-0.45, -0.72, 0.11, 0.16], [0.35, -0.62, 0.1, 0.15]];
    for (var wi = 0; wi < wins.length; wi++) {
      var wn = wins[wi];
      rr2(ctx, wn[0] * w, wn[1] * w, wn[2] * w, wn[3] * w, w * 0.025, '#ffd76a');
      ctx.strokeStyle = '#3a2d58';
      ctx.lineWidth = Math.max(1.2, w * 0.016);
      ctx.beginPath();
      ctx.moveTo((wn[0] + wn[2] / 2) * w, wn[1] * w);
      ctx.lineTo((wn[0] + wn[2] / 2) * w, (wn[1] + wn[3]) * w);
      ctx.moveTo(wn[0] * w, (wn[1] + wn[3] / 2) * w);
      ctx.lineTo((wn[0] + wn[2]) * w, (wn[1] + wn[3] / 2) * w);
      ctx.stroke();
      SC.draw.glow(ctx, (wn[0] + wn[2] / 2) * w, (wn[1] + wn[3] / 2) * w, w * 0.28 * flick, '#ffcf7a', 0.45);
    }
    // Porte arquee
    ctx.fillStyle = '#2b2144';
    ctx.beginPath();
    ctx.moveTo(-w * 0.08, 0);
    ctx.lineTo(-w * 0.08, -w * 0.22);
    ctx.quadraticCurveTo(0, -w * 0.32, w * 0.08, -w * 0.22);
    ctx.lineTo(w * 0.08, 0);
    ctx.closePath();
    ctx.fill();
    ell(ctx, w * 0.035, -w * 0.12, w * 0.014, w * 0.014, '#f2c14a');
    // Marches
    rr2(ctx, -w * 0.14, -w * 0.03, w * 0.28, w * 0.06, 2, '#5a4a72');
    rr2(ctx, -w * 0.18, 0, w * 0.36, w * 0.04, 2, '#4a3c60');
    ctx.restore();
  }

  function drawTwistedTree(ctx, x, baseY, h, t, branchTarget, W) {
    var bark = '#3b2d52', barkD = '#2c2040', barkL = '#4f3e6c';
    var tw = h * 0.105;
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 0, tw * 1.2, tw * 0.2, 'rgba(14,8,26,.32)');
    // Tronc tordu avec renflements
    ctx.fillStyle = bark;
    ctx.beginPath();
    ctx.moveTo(-tw * 0.72, 0);
    ctx.bezierCurveTo(-tw * 0.35, -h * 0.22, -tw * 0.72, -h * 0.42, -tw * 0.28, -h * 0.62);
    ctx.bezierCurveTo(tw * 0.08, -h * 0.78, -tw * 0.42, -h * 0.9, -tw * 0.16, -h);
    ctx.lineTo(tw * 0.3, -h);
    ctx.bezierCurveTo(tw * 0.1, -h * 0.82, tw * 0.52, -h * 0.62, tw * 0.18, -h * 0.4);
    ctx.bezierCurveTo(-tw * 0.1, -h * 0.22, tw * 0.35, -h * 0.1, tw * 0.68, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = barkD;
    ctx.beginPath();
    ctx.moveTo(tw * 0.08, 0);
    ctx.bezierCurveTo(tw * 0.3, -h * 0.28, tw * 0.02, -h * 0.52, tw * 0.26, -h * 0.72);
    ctx.lineTo(tw * 0.3, -h);
    ctx.bezierCurveTo(tw * 0.1, -h * 0.82, tw * 0.52, -h * 0.62, tw * 0.18, -h * 0.4);
    ctx.bezierCurveTo(-tw * 0.1, -h * 0.22, tw * 0.35, -h * 0.1, tw * 0.68, 0);
    ctx.closePath();
    ctx.fill();
    // Spirales d'ecorce
    ctx.strokeStyle = barkL;
    ctx.lineWidth = Math.max(1.6, tw * 0.08);
    ctx.lineCap = 'round';
    for (var i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(-tw * 0.3 + i * tw * 0.18, -h * 0.12);
      ctx.bezierCurveTo(tw * 0.15, -h * 0.34, -tw * 0.3, -h * 0.58, tw * 0.1, -h * 0.82);
      ctx.stroke();
    }
    // Branches du haut
    var branches = [
      [-tw * 0.1, -h * 0.88, -h * 0.24, -h * 0.16],
      [tw * 0.15, -h * 0.78, h * 0.22, -h * 0.12],
      [0, -h * 0.96, h * 0.12, -h * 0.08]
    ];
    for (var b = 0; b < branches.length; b++) {
      var br = branches[b];
      ctx.strokeStyle = bark;
      ctx.lineWidth = Math.max(3, tw * 0.15);
      ctx.beginPath();
      ctx.moveTo(br[0], br[1]);
      ctx.quadraticCurveTo(br[0] + br[2] * 0.6, br[1] + br[3] * 0.3, br[0] + br[2], br[1] + br[3]);
      ctx.stroke();
      // Spirale au bout
      ctx.strokeStyle = barkL;
      ctx.lineWidth = Math.max(1.6, tw * 0.07);
      ctx.beginPath();
      ctx.arc(br[0] + br[2], br[1] + br[3], tw * 0.16, 0.4, Math.PI * 1.8);
      ctx.stroke();
    }
    // Feuilles d'automne suspendues
    var leafCols = ['#e88a3a', '#d9583a', '#9a5ac9', '#f2b441'];
    for (var lf = 0; lf < 7; lf++) {
      var lx = (-0.3 + lf * 0.11) * h * 0.4;
      var ly = -h * (0.86 + (lf % 3) * 0.05) + Math.sin(t * 1.2 + lf) * 4;
      ell(ctx, lx, ly, h * 0.018, h * 0.011, leafCols[lf % leafCols.length], 0.5 + Math.sin(t + lf) * 0.2);
    }
    ctx.restore();

    // Branche horizontale (perchoir)
    if (branchTarget) {
      var dir = branchTarget.x < x ? -1 : 1;
      var startX = x + dir * tw * 0.2;
      var startY = branchTarget.y + h * 0.05;
      var endX = branchTarget.x + dir * W * 0.045;
      var endY = branchTarget.y - h * 0.01;
      ctx.strokeStyle = bark;
      ctx.lineWidth = Math.max(5, tw * 0.22);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.quadraticCurveTo((startX + branchTarget.x) / 2, branchTarget.y + h * 0.015, endX, endY);
      ctx.stroke();
      ctx.strokeStyle = barkL;
      ctx.lineWidth = Math.max(1.6, tw * 0.06);
      ctx.beginPath();
      ctx.moveTo(startX, startY - 3);
      ctx.quadraticCurveTo((startX + branchTarget.x) / 2, branchTarget.y, endX, endY - 2);
      ctx.stroke();
      // Petites brindilles
      ctx.strokeStyle = bark;
      ctx.lineWidth = Math.max(2, tw * 0.07);
      ctx.beginPath();
      ctx.moveTo(branchTarget.x + dir * W * 0.01, branchTarget.y);
      ctx.lineTo(branchTarget.x + dir * W * 0.018, branchTarget.y - h * 0.05);
      ctx.stroke();
      ell(ctx, branchTarget.x + dir * W * 0.018, branchTarget.y - h * 0.055, h * 0.016, h * 0.01, '#e88a3a', -0.4);
    }
  }

  function drawSpiderWeb(ctx, W, H, t) {
    var cx = 0, cy = 0;
    var rays = [0.15, 0.32, 0.55, 0.8, 1.08, 1.36];
    var R = Math.min(W * 0.24, H * 0.46);
    ctx.save();
    ctx.strokeStyle = 'rgba(235,230,255,.38)';
    ctx.lineWidth = 1.2;
    for (var i = 0; i < rays.length; i++) {
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(rays[i]) * R * 1.12, cy + Math.sin(rays[i]) * R * 1.12);
      ctx.stroke();
    }
    for (var ring = 1; ring <= 4; ring++) {
      var rr = R * (0.22 + ring * 0.2);
      ctx.beginPath();
      for (var j = 0; j < rays.length; j++) {
        var rx = cx + Math.cos(rays[j]) * rr;
        var ry = cy + Math.sin(rays[j]) * rr;
        if (j === 0) ctx.moveTo(rx, ry);
        else {
          var prevA = rays[j - 1];
          var midA = (prevA + rays[j]) / 2;
          ctx.quadraticCurveTo(cx + Math.cos(midA) * rr * 0.88, cy + Math.sin(midA) * rr * 0.88, rx, ry);
        }
      }
      ctx.stroke();
    }
    // Fil qui descend jusqu'a l'araignee
    ctx.strokeStyle = 'rgba(240,236,255,.55)';
    ctx.lineWidth = 1.3;
    var anchorX = W * 0.14;
    ctx.beginPath();
    ctx.moveTo(anchorX, cy);
    ctx.lineTo(anchorX + Math.sin(t * 0.8) * 2, H * 0.36);
    ctx.stroke();
    // Petites gouttes de rosee
    for (var d = 0; d < 5; d++) {
      ell(ctx, cx + Math.cos(rays[d % rays.length]) * R * (0.45 + (d % 2) * 0.25), cy + Math.sin(rays[d % rays.length]) * R * (0.45 + (d % 2) * 0.25), 2, 2, 'rgba(240,235,255,.5)');
    }
    ctx.restore();
  }

  function drawJack(ctx, x, y, w, t, lit, seed) {
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 1, w * 0.42, w * 0.06, 'rgba(14,8,26,.25)');
    // Tige et feuille
    ctx.strokeStyle = '#5f8a4a';
    ctx.lineWidth = Math.max(2.4, w * 0.045);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, -w * 0.42);
    ctx.quadraticCurveTo(w * 0.02, -w * 0.52, w * 0.08, -w * 0.56);
    ctx.stroke();
    ell(ctx, w * 0.16, -w * 0.48, w * 0.15, w * 0.07, '#5f9a58', 0.4);
    // Quartiers
    ell(ctx, -w * 0.24, -w * 0.26, w * 0.22, w * 0.29, '#e07428');
    ell(ctx, w * 0.24, -w * 0.26, w * 0.22, w * 0.29, '#e07428');
    ell(ctx, -w * 0.12, -w * 0.26, w * 0.24, w * 0.32, '#ee862e');
    ell(ctx, w * 0.12, -w * 0.26, w * 0.24, w * 0.32, '#ee862e');
    ell(ctx, 0, -w * 0.26, w * 0.34, w * 0.31, '#f49a40');
    ell(ctx, -w * 0.1, -w * 0.38, w * 0.16, w * 0.09, 'rgba(255,236,185,.25)', -0.2);
    if (lit) {
      SC.draw.glow(ctx, 0, -w * 0.25, w * 0.6, '#ffb347', 0.28 + 0.08 * Math.sin(t * 2.2 + (seed || 0)));
      ctx.fillStyle = '#4a2214';
      ctx.beginPath();
      ctx.moveTo(-w * 0.18, -w * 0.32);
      ctx.lineTo(-w * 0.08, -w * 0.4);
      ctx.lineTo(-w * 0.06, -w * 0.3);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(w * 0.18, -w * 0.32);
      ctx.lineTo(w * 0.08, -w * 0.4);
      ctx.lineTo(w * 0.06, -w * 0.3);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(w * 0.02, -w * 0.26);
      ctx.lineTo(-w * 0.03, -w * 0.2);
      ctx.lineTo(w * 0.07, -w * 0.2);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-w * 0.2, -w * 0.14);
      ctx.quadraticCurveTo(-w * 0.1, -w * 0.04, 0, -w * 0.04);
      ctx.quadraticCurveTo(w * 0.1, -w * 0.04, w * 0.2, -w * 0.14);
      ctx.quadraticCurveTo(w * 0.1, -w * 0.1, 0, -w * 0.1);
      ctx.quadraticCurveTo(-w * 0.1, -w * 0.1, -w * 0.2, -w * 0.14);
      ctx.closePath();
      ctx.fill();
      ell(ctx, -w * 0.11, -w * 0.34, w * 0.02, w * 0.02, '#ffd86a');
      ell(ctx, w * 0.11, -w * 0.34, w * 0.02, w * 0.02, '#ffd86a');
    }
    ctx.restore();
  }

  function drawPumpkinPile(ctx, x, y, w, t) {
    drawJack(ctx, x - w * 0.28, y, w * 0.62, t, false, 1);
    drawJack(ctx, x + w * 0.30, y, w * 0.55, t, false, 2);
    drawJack(ctx, x + w * 0.02, y + w * 0.04, w * 0.78, t, true, 3);
    drawJack(ctx, x - w * 0.06, y - w * 0.28, w * 0.56, t, true, 4);
  }

  function drawTomb(ctx, x, y, w, t, seed) {
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 1, w * 0.46, w * 0.06, 'rgba(14,8,26,.25)');
    var col = (seed || 0) % 2 ? '#8a86a8' : '#7f7b9c';
    var colD = '#6b678a';
    ctx.fillStyle = col;
    if ((seed || 0) % 2) {
      ctx.beginPath();
      ctx.moveTo(-w * 0.36, 0);
      ctx.lineTo(-w * 0.36, -w * 0.42);
      ctx.quadraticCurveTo(-w * 0.34, -w * 0.72, 0, -w * 0.76);
      ctx.quadraticCurveTo(w * 0.34, -w * 0.72, w * 0.36, -w * 0.42);
      ctx.lineTo(w * 0.36, 0);
      ctx.closePath();
      ctx.fill();
    } else {
      rr2(ctx, -w * 0.32, -w * 0.68, w * 0.64, w * 0.68, w * 0.12, col);
      rr2(ctx, -w * 0.4, -w * 0.14, w * 0.8, w * 0.14, 3, colD);
    }
    ell(ctx, -w * 0.18, -w * 0.52, w * 0.08, w * 0.16, 'rgba(210,205,235,.2)', -0.2);
    // Coeur grave et petite fleur
    ell(ctx, 0, -w * 0.44, w * 0.09, w * 0.08, '#5f5b7c');
    ell(ctx, -w * 0.055, -w * 0.48, w * 0.05, w * 0.05, '#5f5b7c');
    ell(ctx, w * 0.055, -w * 0.48, w * 0.05, w * 0.05, '#5f5b7c');
    ctx.fillStyle = '#5f5b7c';
    ctx.beginPath();
    ctx.moveTo(-w * 0.09, -w * 0.42);
    ctx.lineTo(0, -w * 0.3);
    ctx.lineTo(w * 0.09, -w * 0.42);
    ctx.closePath();
    ctx.fill();
    // Mousse
    ell(ctx, -w * 0.24, -w * 0.08, w * 0.18, w * 0.06, 'rgba(111,154,106,.85)');
    ell(ctx, w * 0.12, -w * 0.62, w * 0.12, w * 0.04, 'rgba(111,154,106,.7)', 0.2);
    // Petite citrouille au pied
    drawJack(ctx, w * 0.36, 0, w * 0.26, t, false, 1);
    ctx.restore();
  }

  function drawHayBale(ctx, x, y, w, t) {
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 1, w * 0.5, w * 0.07, 'rgba(14,8,26,.25)');
    var r = w * 0.33;
    ell(ctx, 0, -r, r, r * 0.9, '#d9a94a');
    ell(ctx, 0, -r, r * 0.82, r * 0.74, '#e8bc5e');
    ctx.strokeStyle = 'rgba(150,104,36,.55)';
    ctx.lineWidth = Math.max(1.2, w * 0.014);
    ctx.lineCap = 'round';
    for (var i = 0; i < 4; i++) {
      var rr3 = r * (0.2 + i * 0.19);
      ctx.beginPath();
      ctx.ellipse(0, -r, rr3, rr3 * 0.9, 0, i * 0.7, i * 0.7 + Math.PI * 1.4);
      ctx.stroke();
    }
    // Feuilles d'automne posees dessus
    ell(ctx, -r * 0.3, -r * 1.78, r * 0.18, r * 0.08, '#d9583a', -0.3);
    ell(ctx, r * 0.35, -r * 1.7, r * 0.16, r * 0.07, '#9a5ac9', 0.4);
    ctx.restore();
  }

  function drawCrookedFence(ctx, x, y, w, t) {
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 0, w * 0.48, w * 0.035, 'rgba(14,8,26,.2)');
    var wood = '#6f5a8a', woodD = '#55446e';
    for (var i = -1; i <= 1; i++) {
      var px = i * w * 0.34;
      var tilt = i * 0.1;
      ctx.save();
      ctx.translate(px, 0);
      ctx.rotate(tilt);
      rr2(ctx, -w * 0.036, -w * 0.42, w * 0.072, w * 0.42, 2, i % 2 ? wood : woodD);
      ell(ctx, 0, -w * 0.44, w * 0.06, w * 0.035, '#f2b441', 0.1);
      ctx.restore();
    }
    ctx.save();
    ctx.rotate(-0.04);
    rr2(ctx, -w * 0.46, -w * 0.32, w * 0.92, w * 0.055, 2, wood);
    rr2(ctx, -w * 0.46, -w * 0.18, w * 0.92, w * 0.055, 2, woodD);
    ctx.restore();
    ctx.restore();
  }

  function drawBush(ctx, x, y, w, t, seed) {
    var sway = Math.sin(t * 1.0 + (seed || 0)) * w * 0.01;
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 0, w * 0.52, w * 0.07, 'rgba(14,8,26,.22)');
    ell(ctx, -w * 0.22 + sway, -w * 0.18, w * 0.28, w * 0.2, '#4a3a6a');
    ell(ctx, w * 0.22 + sway, -w * 0.2, w * 0.3, w * 0.22, '#42325f');
    ell(ctx, sway, -w * 0.3, w * 0.34, w * 0.26, '#5a4880');
    ell(ctx, -w * 0.1 + sway, -w * 0.36, w * 0.2, w * 0.15, '#6f5a98');
    // Feuilles et petites baies orange
    for (var i = 0; i < 4; i++) {
      var fx = (-0.22 + i * 0.15) * w + sway;
      var fy = -(0.22 + (i % 2) * 0.1) * w;
      ell(ctx, fx, fy, w * 0.034, w * 0.024, i % 2 ? '#e88a3a' : '#f2b441', 0.4);
      if (i % 2 === 0) ell(ctx, fx + w * 0.06, fy + w * 0.03, w * 0.018, w * 0.018, '#c95a9a');
    }
    ctx.restore();
  }

  function drawBramble(ctx, x, y, w, t) {
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 0, w * 0.5, w * 0.06, 'rgba(14,8,26,.22)');
    ctx.strokeStyle = '#3f2f52';
    ctx.lineWidth = Math.max(2, w * 0.035);
    ctx.lineCap = 'round';
    for (var i = 0; i < 5; i++) {
      var f = (i - 2) / 2;
      var sway = Math.sin(t * 1.1 + i) * w * 0.015;
      ctx.beginPath();
      ctx.moveTo(f * w * 0.16, 0);
      ctx.bezierCurveTo(f * w * 0.3 + w * 0.15, -w * 0.3, f * w * 0.1 - w * 0.15, -w * 0.48, f * w * 0.24 + sway, -w * 0.66);
      ctx.stroke();
      ell(ctx, f * w * 0.24 + sway, -w * 0.68, w * 0.05, w * 0.03, i % 2 ? '#d9583a' : '#9a5ac9', f * 0.5);
    }
    ell(ctx, -w * 0.24, -w * 0.18, w * 0.2, w * 0.14, '#4a3a6a');
    ell(ctx, w * 0.2, -w * 0.2, w * 0.22, w * 0.16, '#42325f');
    ell(ctx, 0, -w * 0.26, w * 0.22, w * 0.18, '#5a4880');
    ctx.restore();
  }

  function drawCauldron(ctx, x, y, w, t) {
    var glow = 0.78 + 0.22 * Math.sin(t * 2.4);
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 1, w * 0.44, w * 0.06, 'rgba(14,8,26,.3)');
    // Trépied
    ctx.strokeStyle = '#2b2340';
    ctx.lineWidth = Math.max(3, w * 0.045);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-w * 0.24, -w * 0.16);
    ctx.lineTo(-w * 0.32, 0);
    ctx.moveTo(w * 0.24, -w * 0.16);
    ctx.lineTo(w * 0.32, 0);
    ctx.moveTo(0, -w * 0.12);
    ctx.lineTo(0, 0);
    ctx.stroke();
    // Marmite
    ell(ctx, 0, -w * 0.26, w * 0.38, w * 0.28, '#342c4a');
    ell(ctx, -w * 0.16, -w * 0.36, w * 0.12, w * 0.13, 'rgba(160,140,210,.25)', -0.4);
    ell(ctx, 0, -w * 0.49, w * 0.4, w * 0.1, '#463e62');
    // Potion coloree qui bout
    ell(ctx, 0, -w * 0.5, w * 0.33, w * 0.075, '#6fd07f');
    ell(ctx, -w * 0.1, -w * 0.51, w * 0.14, w * 0.03, '#a8e88a');
    // Bulles colorees
    for (var i = 0; i < 5; i++) {
      var ph = (t * (0.45 + i * 0.07) + i * 0.23) % 1;
      var bx = (-0.2 + i * 0.1) * w + Math.sin(t * 2 + i) * w * 0.03;
      var by = -w * 0.5 - ph * w * 0.34;
      var br = w * (0.035 + 0.02 * (i % 2));
      var cols = ['#f08aa8', '#f2d44a', '#8fd8ff', '#c9a8ff', '#7fd07f'];
      ell(ctx, bx, by, br, br, cols[i]);
      ell(ctx, bx - br * 0.3, by - br * 0.3, br * 0.3, br * 0.3, 'rgba(255,255,255,.6)');
    }
    SC.draw.glow(ctx, 0, -w * 0.52, w * 0.7 * glow, '#a8f0a0', 0.35);
    // Louche en bois qui depasse
    line(ctx, w * 0.16, -w * 0.48, w * 0.34, -w * 0.76, '#a87848', Math.max(3, w * 0.04));
    ctx.restore();
  }

  function drawPillar(ctx, x, y, w, h) {
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 1, w * 0.46, w * 0.06, 'rgba(14,8,26,.28)');
    rr2(ctx, -w * 0.3, -h, w * 0.6, h, w * 0.03, '#6f6a8e');
    rr2(ctx, -w * 0.3, -h, w * 0.18, h, 2, '#827da4');
    // Assises et chapiteau
    rr2(ctx, -w * 0.4, -w * 0.12, w * 0.8, w * 0.12, 3, '#625d82');
    rr2(ctx, -w * 0.4, -h - w * 0.07, w * 0.8, w * 0.12, 3, '#827da4');
    rr2(ctx, -w * 0.34, -h, w * 0.68, w * 0.05, 2, '#625d82');
    // Briques et fissures
    ctx.strokeStyle = 'rgba(50,44,74,.45)';
    ctx.lineWidth = 1.4;
    for (var i = 1; i < 5; i++) {
      var yy = -h * (i / 5);
      ctx.beginPath();
      ctx.moveTo(-w * 0.3, yy);
      ctx.lineTo(w * 0.3, yy);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(0, -h);
    ctx.lineTo(w * 0.06, -h * 0.7);
    ctx.lineTo(-w * 0.03, -h * 0.52);
    ctx.stroke();
    // Mousse
    ell(ctx, -w * 0.24, -w * 0.16, w * 0.16, w * 0.06, 'rgba(111,154,106,.85)');
    ell(ctx, w * 0.16, -h * 0.3, w * 0.12, w * 0.08, 'rgba(111,154,106,.7)');
    ell(ctx, -w * 0.18, -h * 0.82, w * 0.14, w * 0.06, 'rgba(111,154,106,.75)');
    ctx.restore();
  }

  function drawLog(ctx, x, y, w, t) {
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 1, w * 0.52, w * 0.055, 'rgba(14,8,26,.25)');
    rr2(ctx, -w * 0.5, -w * 0.32, w * 0.92, w * 0.32, w * 0.14, '#5f4a52');
    rr2(ctx, -w * 0.46, -w * 0.3, w * 0.8, w * 0.13, w * 0.07, '#7a6068');
    ell(ctx, w * 0.42, -w * 0.16, w * 0.1, w * 0.16, '#4a3840');
    ell(ctx, w * 0.42, -w * 0.16, w * 0.065, w * 0.11, '#2a1e26');
    ell(ctx, -w * 0.14, -w * 0.33, w * 0.3, w * 0.06, 'rgba(111,154,106,.8)');
    ell(ctx, -w * 0.34, -w * 0.3, w * 0.12, w * 0.05, '#e88a3a', 0.3);
    ctx.restore();
  }

  function drawRock(ctx, x, y, w) {
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 1, w * 0.46, w * 0.06, 'rgba(14,8,26,.24)');
    ell(ctx, -w * 0.2, -w * 0.14, w * 0.24, w * 0.18, '#5a5274');
    ell(ctx, w * 0.18, -w * 0.2, w * 0.27, w * 0.23, '#6b6388');
    ell(ctx, 0, -w * 0.26, w * 0.3, w * 0.22, '#7f779c');
    ell(ctx, w * 0.05, -w * 0.34, w * 0.16, w * 0.07, '#948bad', -0.2);
    ell(ctx, -w * 0.12, -w * 0.32, w * 0.14, w * 0.05, 'rgba(111,154,106,.8)', -0.15);
    ctx.restore();
  }

  function drawCrate(ctx, x, y, w) {
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 1, w * 0.46, w * 0.05, 'rgba(14,8,26,.22)');
    rr2(ctx, -w * 0.38, -w * 0.38, w * 0.76, w * 0.38, 3, '#6f5a52');
    rr2(ctx, -w * 0.38, -w * 0.38, w * 0.76, w * 0.08, 2, '#8a7268');
    ctx.strokeStyle = 'rgba(50,38,42,.4)';
    ctx.lineWidth = 1.6;
    for (var i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.moveTo(i * w * 0.2, -w * 0.36);
      ctx.lineTo(i * w * 0.2, 0);
      ctx.stroke();
    }
    drawJack(ctx, 0, -w * 0.34, w * 0.44, 0, false, 1);
    ctx.restore();
  }

  function drawMound(ctx, x, y, w, h, t) {
    var gr = ctx.createLinearGradient(0, y - h, 0, y);
    gr.addColorStop(0, '#8a6aa4');
    gr.addColorStop(1, '#55416b');
    ctx.beginPath();
    ctx.moveTo(x - w * 0.55, y + 2);
    ctx.quadraticCurveTo(x - w * 0.46, y - h * 0.85, x - w * 0.1, y - h);
    ctx.quadraticCurveTo(x + w * 0.28, y - h * 1.05, x + w * 0.5, y - h * 0.25);
    ctx.quadraticCurveTo(x + w * 0.56, y - h * 0.05, x + w * 0.56, y + 2);
    ctx.closePath();
    ctx.fillStyle = gr;
    ctx.fill();
    ell(ctx, x - w * 0.14, y - h * 0.78, w * 0.22, h * 0.11, 'rgba(210,180,235,.35)', -0.12);
  }

  function rowCover(ctx, env, t, rowIndex, row) {
    var W = env.W, H = env.H, bs = env.baseScale;
    var px = env.panX || 0;
    var panK = row.panK !== undefined ? row.panK : 0.012;
    var shift = -px * W * panK;
    var baseY = row.y * H + 2;
    var list = rowDecor[rowIndex] || [];
    var pumpkinW = [42, 58, 76, 98][rowIndex] || 58;
    var tombW = [40, 56, 74, 96][rowIndex] || 56;
    var hayW = [46, 64, 86, 110][rowIndex] || 64;
    var fenceW = [52, 72, 94, 120][rowIndex] || 72;
    var bushW = [50, 68, 88, 112][rowIndex] || 68;
    var cauldronW = [54, 74, 96, 122][rowIndex] || 74;
    var pillarW = [40, 54, 70, 90][rowIndex] || 54;
    var logW = [56, 76, 98, 124][rowIndex] || 76;
    var rockW = [44, 60, 80, 102][rowIndex] || 60;
    var crateW = [38, 52, 68, 88][rowIndex] || 52;
    var moundW = [46, 62, 82, 106][rowIndex] || 62;
    var moundH = [14, 20, 28, 38][rowIndex] || 20;

    for (var i = 0; i < list.length; i++) {
      var it = list[i];
      var x = W * (0.05 + 0.9 * it.x) + shift;
      if (it.kind === 'pumpkin') {
        drawJack(ctx, x, baseY, pumpkinW * bs * it.s, t, it.face, i + rowIndex);
      } else if (it.kind === 'pumpkinpile') {
        drawPumpkinPile(ctx, x, baseY, pumpkinW * 1.35 * bs * it.s, t);
      } else if (it.kind === 'tomb') {
        drawTomb(ctx, x, baseY, tombW * bs * it.s, t, i + rowIndex);
      } else if (it.kind === 'hay') {
        drawHayBale(ctx, x, baseY, hayW * bs * it.s, t);
      } else if (it.kind === 'fence') {
        drawCrookedFence(ctx, x, baseY, fenceW * bs * it.s, t);
      } else if (it.kind === 'bush') {
        drawBush(ctx, x, baseY, bushW * bs * it.s, t, i * 2.1);
      } else if (it.kind === 'bramble') {
        drawBramble(ctx, x, baseY, bushW * bs * it.s, t);
      } else if (it.kind === 'cauldron') {
        drawCauldron(ctx, x, baseY, cauldronW * bs * it.s, t);
      } else if (it.kind === 'pillar') {
        drawPillar(ctx, x, baseY, pillarW * bs * it.s, H * 0.238);
      } else if (it.kind === 'log') {
        drawLog(ctx, x, baseY, logW * bs * it.s, t);
      } else if (it.kind === 'rock') {
        drawRock(ctx, x, baseY, rockW * bs * it.s);
      } else if (it.kind === 'crate') {
        drawCrate(ctx, x, baseY, crateW * bs * it.s);
      } else if (it.kind === 'mound') {
        drawMound(ctx, x, baseY, moundW * bs * it.s, moundH * bs * it.s, t);
      }
    }
  }

  function drawFarBat(ctx, x, y, s, t, p) {
    var flap = Math.sin(t * 4 + p) * 0.5 + 0.5;
    ctx.strokeStyle = 'rgba(30,22,52,.65)';
    ctx.lineWidth = Math.max(1.6, 2.2 * s);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - s * 8, y - flap * s * 4);
    ctx.quadraticCurveTo(x - s * 4, y - s * 5, x, y);
    ctx.quadraticCurveTo(x + s * 4, y - s * 5, x + s * 8, y - flap * s * 4);
    ctx.stroke();
  }

  function backdrop(ctx, env, t) {
    var W = env.W, H = env.H;
    var px = env.panX || 0;
    var bs = env.baseScale;

    // Ciel violet crepuscule
    var skyBottom = H * 0.70;
    var sky = ctx.createLinearGradient(0, 0, 0, skyBottom);
    sky.addColorStop(0, '#0b0924');
    sky.addColorStop(0.42, '#24163f');
    sky.addColorStop(0.78, '#4a2559');
    sky.addColorStop(1, '#80406a');
    ctx.fillStyle = sky;
    ctx.fillRect(-20, 0, W + 40, skyBottom);

    // Etoiles
    for (var si = 0; si < stars.length; si++) {
      var st = stars[si];
      var tw = 0.35 + 0.55 * Math.sin(t * st.v + st.p);
      var stx = ((st.x * W - px * W * 0.002) % W + W) % W;
      ell(ctx, stx, st.y * H, st.s, st.s, 'rgba(255,240,220,' + Math.max(0.1, tw).toFixed(2) + ')');
    }

    // Lune orange toute ronde avec un petit sourire
    var mx = W * 0.60 - px * W * 0.002, my = H * 0.14, mr = Math.min(W, H) * 0.068;
    var mg = ctx.createRadialGradient(mx, my, mr * 0.3, mx, my, mr * 4.2);
    mg.addColorStop(0, 'rgba(255,190,110,.34)');
    mg.addColorStop(1, 'rgba(255,190,110,0)');
    ctx.fillStyle = mg;
    ctx.fillRect(mx - mr * 4.2, my - mr * 4.2, mr * 8.4, mr * 8.4);
    ell(ctx, mx, my, mr, mr, '#ffd27a');
    ell(ctx, mx - mr * 0.22, my - mr * 0.18, mr * 0.82, mr * 0.78, '#ffc05e');
    ell(ctx, mx - mr * 0.28, my - mr * 0.12, mr * 0.16, mr * 0.13, 'rgba(214,150,80,.45)');
    ell(ctx, mx + mr * 0.24, my + mr * 0.2, mr * 0.12, mr * 0.1, 'rgba(214,150,80,.4)');
    ell(ctx, mx + mr * 0.05, my - mr * 0.38, mr * 0.08, mr * 0.07, 'rgba(214,150,80,.35)');
    // Petit visage doux sur la lune
    ctx.strokeStyle = 'rgba(150,90,50,.5)';
    ctx.lineWidth = Math.max(1.6, mr * 0.05);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(mx, my + mr * 0.1, mr * 0.32, 0.35, Math.PI - 0.35);
    ctx.stroke();
    ell(ctx, mx - mr * 0.32, my + mr * 0.08, mr * 0.06, mr * 0.04, 'rgba(220,130,100,.4)');
    ell(ctx, mx + mr * 0.32, my + mr * 0.08, mr * 0.06, mr * 0.04, 'rgba(220,130,100,.4)');

    // Chauves-souris lointaines
    for (var sb = 0; sb < skyBats.length; sb++) {
      var fb = skyBats[sb];
      var bx = ((fb.x + t * fb.v) % 1.15 - 0.05) * W - px * W * 0.003;
      var by = fb.y * H + Math.sin(t * 0.7 + fb.p) * 6;
      drawFarBat(ctx, bx, by, fb.s * (0.7 + bs * 0.4), t, fb.p);
    }

    // Collines lointaines violettes
    ctx.save();
    ctx.translate(-px * W * 0.004, 0);
    hillLayer(ctx, W + 80, H, H * 0.67, H * 0.10, '#2f2148', 0.6, -40);
    hillLayer(ctx, W + 80, H, H * 0.675, H * 0.06, '#3f2c58', 2.2, -40);
    // Silhouettes d'arbres tordus lointains
    for (var ft = 0; ft < 7; ft++) {
      var fx = (0.04 + ft * 0.135) * W;
      var fh = (0.09 + (ft % 3) * 0.025) * H;
      ctx.strokeStyle = '#2a1d42';
      ctx.lineWidth = Math.max(2, fh * 0.06);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(fx, H * 0.665);
      ctx.quadraticCurveTo(fx - fh * 0.1, H * 0.665 - fh * 0.5, fx + fh * 0.06, H * 0.665 - fh);
      ctx.moveTo(fx + fh * 0.02, H * 0.665 - fh * 0.6);
      ctx.lineTo(fx - fh * 0.2, H * 0.665 - fh * 0.8);
      ctx.moveTo(fx + fh * 0.04, H * 0.665 - fh * 0.75);
      ctx.lineTo(fx + fh * 0.22, H * 0.665 - fh * 0.95);
      ctx.stroke();
    }
    ctx.restore();

    // Sol d'automne
    var gn = ctx.createLinearGradient(0, H * 0.665, 0, H);
    gn.addColorStop(0, '#6f5786');
    gn.addColorStop(0.38, '#59446e');
    gn.addColorStop(1, '#3e3150');
    ctx.fillStyle = gn;
    ctx.fillRect(-20, H * 0.665, W + 40, H * 0.335 + 4);
    // Petites buttes douces
    ell(ctx, W * 0.25 - px * W * 0.01, H * 0.70, W * 0.18, H * 0.022, 'rgba(140,110,170,.35)');
    ell(ctx, W * 0.55 - px * W * 0.01, H * 0.72, W * 0.2, H * 0.02, 'rgba(130,100,160,.3)');
    ell(ctx, W * 0.8 - px * W * 0.01, H * 0.705, W * 0.16, H * 0.02, 'rgba(140,110,170,.32)');
    // Feuilles mortes au sol
    for (var lf = 0; lf < farLeaves.length; lf++) {
      var lv = farLeaves[lf];
      var lx = ((lv.x * W - px * W * 0.015) % W + W) % W;
      ell(ctx, lx, lv.y * H, 5 * lv.s, 2.6 * lv.s, lv.c, lv.a);
    }

    // Manoir rigolo
    ctx.save();
    ctx.translate(-px * W * 0.008, 0);
    drawManor(ctx, W * 0.80, H * 0.70, W * 0.18, t);
    var pool = ctx.createRadialGradient(W * 0.80, H * 0.72, 2, W * 0.80, H * 0.72, W * 0.16);
    pool.addColorStop(0, 'rgba(255,190,110,.2)');
    pool.addColorStop(1, 'rgba(255,190,110,0)');
    ctx.fillStyle = pool;
    ctx.fillRect(W * 0.60, H * 0.66, W * 0.4, H * 0.18);
    ctx.restore();

    // Arbres tordus et perchoirs (alignes sur la rangee 1 : panK 0.015)
    ctx.save();
    ctx.translate(-px * W * 0.015, 0);
    var spot0 = { x: W * 0.195, y: H * 0.586 };
    var spot1 = { x: W * 0.885, y: H * 0.603 };
    drawTwistedTree(ctx, W * 0.10, H * 0.73, H * 0.46, t, spot0, W);
    drawTwistedTree(ctx, W * 0.94, H * 0.73, H * 0.44, t, spot1, W);
    ctx.restore();

    // Toile d'araignee dans le coin (alignee sur la rangee 2 : panK 0.024)
    ctx.save();
    ctx.translate(-px * W * 0.024, 0);
    drawSpiderWeb(ctx, W, H, t);
    ctx.restore();

    // Brume douce
    var fg = ctx.createLinearGradient(0, H * 0.60, 0, H * 0.78);
    fg.addColorStop(0, 'rgba(190,160,230,0)');
    fg.addColorStop(0.5, 'rgba(190,160,230,.14)');
    fg.addColorStop(1, 'rgba(190,160,230,0)');
    ctx.fillStyle = fg;
    ctx.fillRect(-20, H * 0.60, W + 40, H * 0.2);
  }

  function drawFgBranch(ctx, x, y, len, ang, t, seed) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ang + Math.sin(t * 0.7 + (seed || 0)) * 0.012);
    ctx.strokeStyle = 'rgba(30, 20, 44, .96)';
    ctx.lineWidth = Math.max(4, len * 0.045);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(len * 0.35, -len * 0.16, len * 0.62, -len * 0.12);
    ctx.quadraticCurveTo(len * 0.82, -len * 0.08, len, -len * 0.22);
    ctx.stroke();
    // Rameaux
    ctx.lineWidth = Math.max(2.4, len * 0.026);
    ctx.beginPath();
    ctx.moveTo(len * 0.32, -len * 0.1);
    ctx.quadraticCurveTo(len * 0.44, -len * 0.26, len * 0.56, -len * 0.3);
    ctx.moveTo(len * 0.6, -len * 0.12);
    ctx.quadraticCurveTo(len * 0.72, len * 0.02, len * 0.86, len * 0.04);
    ctx.stroke();
    // Feuilles d'automne
    var cols = ['#c95a3a', '#e88a3a', '#9a5ac9', '#f2b441'];
    var pts = [[0.36, -0.2, 0.5], [0.5, -0.28, -0.2], [0.64, -0.24, 0.4], [0.78, -0.16, -0.3], [0.9, -0.2, 0.2], [0.7, -0.02, 0.6]];
    for (var i = 0; i < pts.length; i++) {
      var pt = pts[i];
      var sway = Math.sin(t * 1.1 + i + (seed || 0)) * len * 0.008;
      ell(ctx, len * pt[0], len * (pt[1] - 0.04) + sway, len * 0.075, len * 0.034, cols[i % cols.length], pt[2]);
    }
    ctx.restore();
  }

  function drawFgLantern(ctx, x, y, r, t, seed) {
    var sw = Math.sin(t * 1.2 + (seed || 0)) * 0.08;
    var glow = 0.85 + 0.15 * Math.sin(t * 2.3 + (seed || 0));
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(sw);
    line(ctx, 0, -r * 1.6, 0, 0, 'rgba(240,225,200,.35)', 1.4);
    ell(ctx, 0, r * 0.9, r * 0.9, r * 1.25, '#5a3f8a');
    ell(ctx, 0, r * 0.9, r * 0.66, r * 0.95, '#ffd66a');
    ell(ctx, -r * 0.2, r * 0.6, r * 0.24, r * 0.36, 'rgba(255,255,255,.55)', -0.3);
    rr2(ctx, -r * 0.8, -r * 0.3, r * 1.6, r * 0.4, 2, '#3f2f66');
    ell(ctx, 0, -r * 0.35, r * 0.62, r * 0.24, '#7a5a9f');
    SC.draw.glow(ctx, 0, r * 0.9, r * 4.2 * glow, '#ffcf7a', 0.5);
    ctx.restore();
  }

  function drawTinySpider(ctx, x, y, s, t, phase) {
    var bob = Math.sin(t * 2 + phase) * 1.5;
    ctx.save();
    ctx.translate(x, y + bob);
    ctx.strokeStyle = 'rgba(240,235,255,.4)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, -s * 3);
    ctx.lineTo(0, -s * 0.6);
    ctx.stroke();
    ctx.strokeStyle = '#3f2f5a';
    ctx.lineWidth = Math.max(1, s * 0.16);
    ctx.lineCap = 'round';
    for (var side = -1; side <= 1; side += 2) {
      for (var i = 0; i < 3; i++) {
        var a = (-0.5 + i * 0.5) * side;
        ctx.beginPath();
        ctx.moveTo(side * s * 0.4, 0);
        ctx.quadraticCurveTo(side * s * 1.1, -Math.cos(a) * s * 0.9, side * s * 1.8, Math.sin(a) * s * 0.8 + s * 0.2);
        ctx.stroke();
      }
    }
    ell(ctx, 0, 0, s * 0.65, s * 0.55, '#4f3a72');
    ell(ctx, -s * 0.2, -s * 0.08, s * 0.16, s * 0.18, '#fff');
    ell(ctx, s * 0.2, -s * 0.08, s * 0.16, s * 0.18, '#fff');
    ell(ctx, -s * 0.18, -s * 0.06, s * 0.08, s * 0.1, '#2b2140');
    ell(ctx, s * 0.22, -s * 0.06, s * 0.08, s * 0.1, '#2b2140');
    ctx.restore();
  }

  function foreground(ctx, env, t) {
    var W = env.W, H = env.H;
    var px = env.panX || 0;
    var bs = env.baseScale;
    var shift = -px * W * 0.045;

    ctx.save();
    ctx.translate(shift, 0);
    // Branches sombres dans les coins
    drawFgBranch(ctx, -W * 0.01, H * 0.62, H * 0.34, 0.5, t, 1.1);
    drawFgBranch(ctx, W * 1.01, H * 0.64, H * 0.33, Math.PI - 0.45, t, 2.7);
    drawFgBranch(ctx, -W * 0.02, H * 0.92, H * 0.22, 0.18, t, 3.3);
    // Lanternes suspendues
    drawFgLantern(ctx, W * 0.045, H * 0.34, 13 * bs, t, 0.4);
    drawFgLantern(ctx, W * 0.955, H * 0.37, 12 * bs, t, 1.8);

    // Citrouilles souriantes au premier plan
    SC.draw.glow(ctx, W * 0.085, H * 0.90, 130 * bs, '#ffb347', 0.22);
    ctx.save();
    ctx.translate(W * 0.085, H * 0.985);
    ctx.scale(1.5 * bs, 1.5 * bs);
    SC.draw.pumpkin(ctx, t, 0.85);
    ctx.restore();
    SC.draw.glow(ctx, W * 0.92, H * 0.91, 120 * bs, '#ffb347', 0.2);
    ctx.save();
    ctx.translate(W * 0.92, H * 0.99);
    ctx.scale(1.35 * bs, 1.35 * bs);
    SC.draw.pumpkin(ctx, t + 1.2, 0.85);
    ctx.restore();

    // Petite congere de feuilles en bas
    var fgGrad = ctx.createLinearGradient(0, H * 0.975, 0, H);
    fgGrad.addColorStop(0, 'rgba(70,50,92,.55)');
    fgGrad.addColorStop(1, 'rgba(42,30,62,.85)');
    ctx.fillStyle = fgGrad;
    ctx.beginPath();
    ctx.moveTo(-20, H * 0.985);
    ctx.quadraticCurveTo(W * 0.25, H * 0.965, W * 0.5, H * 0.978);
    ctx.quadraticCurveTo(W * 0.75, H * 0.99, W + 20, H * 0.972);
    ctx.lineTo(W + 20, H + 4);
    ctx.lineTo(-20, H + 4);
    ctx.closePath();
    ctx.fill();

    // Petites araignees rigolotes sur leurs fils dans les coins
    drawTinySpider(ctx, W * 0.24, H * 0.11, 5.4 * bs, t, 0.3);
    drawTinySpider(ctx, W * 0.78, H * 0.20, 4.6 * bs, t, 1.7);
    ctx.restore();

    // Vignette violette douce
    var g = ctx.createLinearGradient(0, H * 0.08, 0, H);
    g.addColorStop(0, 'rgba(8,4,24,0)');
    g.addColorStop(0.55, 'rgba(8,4,24,.14)');
    g.addColorStop(1, 'rgba(8,4,24,.34)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }

  SC.registerScene({
    id: 'halloween',
    look: 'night',
    name: 'Halloween',
    castLabel: 'créatures',
    castOne: 'créature',
    tagline: "Manoir rigolo, citrouilles souriantes, chaudron à bulles et arbres tordus : les petites créatures d'Halloween sortent quand le calme s'installe.",
    night: true,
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
      { x: 0.1611, y: 0.586 },
      { x: 0.9278, y: 0.603 }
    ],
    particles: [
      { type: 'leaves', count: 20, seed: 701, color: '#e88a3a', color2: '#9a5ac9', size: 2.2, opacity: 0.85, speed: 0.9 },
      { type: 'embers', count: 24, seed: 702, color: '#ffb45a', color2: '#ffe08a', size: 2.4, opacity: 0.8, speed: 0.7 },
      { type: 'fireflies', count: 16, seed: 703, color: '#c9a8ff', color2: '#ffd98a', size: 2.4, opacity: 0.75, speed: 0.75 }
    ],
    animals: SC.halloweenAnimals || []
  });
})(window.SC);
