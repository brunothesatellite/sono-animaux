(function (SC) {
  'use strict';
  var ell = SC.ell, rr = SC.rr, line = SC.line;

  var farLights = (function () {
    var r = SC.rng(1207);
    return Array.from({ length: 48 }, function () {
      return {
        x: r(), y: 0.10 + r() * 0.72, s: 0.6 + r() * 1.2,
        p: r() * 6.28, v: 0.4 + r() * 0.9,
        c: r() < 0.45 ? '#8ff7e8' : (r() < 0.5 ? '#c9a8ff' : '#ff9ab8')
      };
    });
  })();

  var farJellies = (function () {
    var r = SC.rng(1211);
    return Array.from({ length: 4 }, function () {
      return { x: 0.12 + r() * 0.76, y: 0.26 + r() * 0.3, s: 0.7 + r() * 0.7, p: r() * 6.28, v: 0.5 + r() * 0.5 };
    });
  })();

  var sandSpecs = (function () {
    var r = SC.rng(1213);
    return Array.from({ length: 38 }, function () {
      return { x: r(), y: 0.885 + r() * 0.1, s: 0.5 + r() * 0.8, c: r(), p: r() * 6.28 };
    });
  })();

  var farCliffs = (function () {
    var r = SC.rng(1217);
    return Array.from({ length: 9 }, function () {
      return { x: r(), w: 0.06 + r() * 0.08, h: 0.08 + r() * 0.12, k: r() };
    });
  })();

  var rowDecor = [
    [
      { kind: 'vent', x: 0.0222, s: 1.0 },
      { kind: 'rock', x: 0.1889, s: 0.9 },
      { kind: 'rock', x: 0.2556, s: 1.0 },
      { kind: 'blackcoral', x: 0.5222, s: 0.9 },
      { kind: 'rock', x: 0.7444, s: 1.0 },
      { kind: 'vent', x: 0.7889, s: 0.9 },
      { kind: 'concretion', x: 1.0222, s: 0.8 }
    ],
    [
      { kind: 'rock', x: 0.0111, s: 0.9 },
      { kind: 'blackcoral', x: 0.1278, s: 0.6 },
      { kind: 'anemone', x: 0.1667, s: 0.9 },
      { kind: 'tubeworms', x: 0.3111, s: 0.9 },
      { kind: 'rock', x: 0.4556, s: 0.9 },
      { kind: 'vent', x: 0.6111, s: 1.0 },
      { kind: 'blackcoral', x: 0.7778, s: 0.85 },
      { kind: 'rock', x: 0.9444, s: 1.0 },
      { kind: 'concretion', x: 1.0333, s: 0.8 }
    ],
    [
      { kind: 'rock', x: 0.0111, s: 0.95 },
      { kind: 'rock', x: 0.1556, s: 0.9 },
      { kind: 'anemone', x: 0.30, s: 0.9 },
      { kind: 'blackcoral', x: 0.4444, s: 0.9 },
      { kind: 'vent', x: 0.5889, s: 0.9 },
      { kind: 'rock', x: 0.7778, s: 1.0 },
      { kind: 'tubeworms', x: 0.9444, s: 0.9 },
      { kind: 'blackcoral', x: 1.0333, s: 0.8 }
    ],
    [
      { kind: 'rock', x: 0.0, s: 0.9 },
      { kind: 'rock', x: 0.20, s: 0.9 },
      { kind: 'anemone', x: 0.3778, s: 0.85 },
      { kind: 'blackcoral', x: 0.5556, s: 0.85 },
      { kind: 'vent', x: 0.7556, s: 0.9 },
      { kind: 'whalefall', x: 0.9444, s: 1.0 }
    ]
  ];

  function drawVolcanicRock(ctx, x, baseY, w, h, seed) {
    var c1 = '#16242e', c2 = '#0e1922', c3 = '#24343e';
    var rim = 'rgba(110,225,225,.35)';
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 2, w * 0.52, w * 0.06, 'rgba(0,3,8,.5)');
    // Blocs anguleux
    ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.moveTo(-w * 0.5, 0);
    ctx.lineTo(-w * 0.38, -h * 0.45);
    ctx.lineTo(-w * 0.12, -h * 0.82);
    ctx.lineTo(w * 0.08, -h * 0.56);
    ctx.lineTo(w * 0.3, -h * 0.66);
    ctx.lineTo(w * 0.5, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = c1;
    ctx.beginPath();
    ctx.moveTo(-w * 0.42, 0);
    ctx.lineTo(-w * 0.34, -h * 0.42);
    ctx.lineTo(-w * 0.12, -h * 0.82);
    ctx.lineTo(w * 0.02, -h * 0.48);
    ctx.lineTo(-w * 0.14, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = c3;
    ctx.beginPath();
    ctx.moveTo(-w * 0.34, -h * 0.42);
    ctx.lineTo(-w * 0.12, -h * 0.82);
    ctx.lineTo(-w * 0.02, -h * 0.58);
    ctx.lineTo(-w * 0.18, -h * 0.36);
    ctx.closePath();
    ctx.fill();
    // Fissures et arete lumineuse
    ctx.strokeStyle = rim;
    ctx.lineWidth = Math.max(1.4, w * 0.02);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-w * 0.08, -h * 0.78);
    ctx.lineTo(w * 0.02, -h * 0.44);
    ctx.lineTo(-w * 0.1, -h * 0.16);
    ctx.stroke();
    ell(ctx, w * 0.2, -h * 0.45, w * 0.08, h * 0.1, 'rgba(30,55,65,.6)', -0.2);
    // Petits points mineraux lumineux
    for (var i = 0; i < 4; i++) {
      var k = i / 4;
      var px = (-0.24 + k * 0.36 + (seed % 2) * 0.06) * w;
      var py = (-0.16 - k * 0.36) * h;
      ell(ctx, px, py, Math.max(1.2, w * 0.02), Math.max(1.2, w * 0.02), i % 2 ? 'rgba(143,247,232,.55)' : 'rgba(201,168,255,.45)');
    }
    ctx.restore();
  }

  function drawVent(ctx, x, baseY, w, h, t, seed) {
    var rock = '#14212a', rockD = '#0c161e', rockL = '#23343e';
    var glowP = 0.65 + 0.35 * Math.sin(t * 1.8 + (seed || 0));
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 2, w * 0.52, w * 0.06, 'rgba(0,3,8,.5)');
    // Cheminee en empilement de roches
    var mound = [
      { y: 0, w: 0.42, h: 0.12 },
      { y: -0.12, w: 0.34, h: 0.16 },
      { y: -0.28, w: 0.27, h: 0.18 },
      { y: -0.46, w: 0.2, h: 0.2 },
      { y: -0.66, w: 0.15, h: 0.22 }
    ];
    for (var i = 0; i < mound.length; i++) {
      var m = mound[i];
      ell(ctx, (i % 2 ? 1 : -1) * w * 0.03, m.y * h, w * m.w, h * m.h * 0.62, i % 2 ? rock : rockD);
      ell(ctx, -w * m.w * 0.2, m.y * h - h * 0.03, w * m.w * 0.5, h * m.h * 0.3, rockL, -0.1);
    }
    // Fissures chaudes a la base
    ctx.strokeStyle = 'rgba(255,150,100,' + (0.35 + glowP * 0.35).toFixed(2) + ')';
    ctx.lineWidth = Math.max(1.8, w * 0.026);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-w * 0.16, -h * 0.06);
    ctx.lineTo(-w * 0.02, -h * 0.14);
    ctx.lineTo(w * 0.14, -h * 0.08);
    ctx.stroke();
    SC.draw.glow(ctx, 0, -h * 0.08, w * 0.6 * glowP, '#ff9a68', 0.28);

    // Panaches de fumee et petites bulles
    for (var p = 0; p < 6; p++) {
      var k = ((t * 0.16 + p * 0.17) % 1);
      var px = Math.sin(p * 2.1 + t * 0.8) * w * (0.12 + k * 0.35);
      var py = -h * 0.84 - k * h * 0.28;
      var pr = w * (0.1 + k * 0.2);
      ell(ctx, px, py, pr, pr * 0.7, 'rgba(110,150,170,' + (0.22 * (1 - k)).toFixed(2) + ')');
      if (p % 2 === 0) {
        ell(ctx, px - pr * 0.2, py - pr * 0.2, pr * 0.25, pr * 0.25, 'rgba(200,240,250,' + (0.3 * (1 - k)).toFixed(2) + ')');
      }
    }
    // Petites cheminées satellites
    ell(ctx, -w * 0.38, -h * 0.18, w * 0.16, h * 0.2, rockD);
    ell(ctx, w * 0.4, -h * 0.12, w * 0.14, h * 0.15, rock);
    // Vers tubicoles rouges au pied
    for (var tw = 0; tw < 4; tw++) {
      var tx = -w * 0.34 + tw * w * 0.16;
      var sw = Math.sin(t * 1.4 + tw) * 3;
      ctx.strokeStyle = '#d9d4c0';
      ctx.lineWidth = Math.max(2, w * 0.03);
      ctx.beginPath();
      ctx.moveTo(tx, 0);
      ctx.quadraticCurveTo(tx + 2, -h * 0.07, tx + sw, -h * 0.13);
      ctx.stroke();
      ell(ctx, tx + sw, -h * 0.14, Math.max(2.4, w * 0.04), Math.max(3.4, w * 0.055), '#e85a4a');
    }
    ctx.restore();
  }

  function drawBlackCoral(ctx, x, baseY, w, h, t, seed) {
    var col = '#1f2a3a';
    var colL = '#2f4052';
    var glowCols = ['#8ff7e8', '#c9a8ff', '#ff9ab8'];
    var sway = Math.sin(t * 1.0 + (seed || 0)) * h * 0.02;
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 2, w * 0.42, w * 0.05, 'rgba(0,3,8,.5)');
    var branches = [
      { a: -0.45, l: 0.8, w: 0.16 }, { a: -0.08, l: 1.0, w: 0.18 },
      { a: 0.3, l: 0.88, w: 0.16 }, { a: 0.65, l: 0.6, w: 0.12 }
    ];
    for (var i = 0; i < branches.length; i++) {
      var b = branches[i];
      var bx = Math.sin(b.a) * h * b.l * 0.82 + sway * b.l;
      var by = -Math.cos(b.a) * h * b.l;
      ctx.strokeStyle = i % 2 ? col : colL;
      ctx.lineWidth = Math.max(4, w * b.w);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(Math.sin(b.a) * h * b.l * 0.3 + sway * 0.4, -h * b.l * 0.5, bx, by);
      ctx.stroke();
      // Sous-branches
      ctx.lineWidth = Math.max(2.4, w * b.w * 0.55);
      ctx.beginPath();
      ctx.moveTo(bx * 0.55, by * 0.58);
      ctx.lineTo(bx * 0.55 + Math.cos(b.a + 0.7) * h * 0.2, by * 0.58 + Math.sin(b.a + 0.7) * h * 0.2);
      ctx.stroke();
      // Polypes lumineux
      var gc = glowCols[(i + (seed || 0)) % glowCols.length];
      var pulse = 0.5 + 0.5 * Math.sin(t * 2.2 + i * 1.4);
      ell(ctx, bx, by, Math.max(2.4, w * 0.075), Math.max(2.4, w * 0.075), gc);
      ell(ctx, bx * 0.7, by * 0.78, Math.max(1.8, w * 0.05), Math.max(1.8, w * 0.05), 'rgba(220,250,255,' + (0.4 + pulse * 0.5).toFixed(2) + ')');
    }
    ell(ctx, 0, -h * 0.05, w * 0.26, h * 0.07, col);
    ctx.restore();
  }

  function drawDeepAnemone(ctx, x, baseY, w, h, t, seed) {
    var col = '#7a5aa8', colL = '#c9a8e8', colD = '#4f3a78';
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 2, w * 0.4, w * 0.045, 'rgba(0,3,8,.45)');
    ell(ctx, 0, -h * 0.1, w * 0.3, h * 0.14, colD);
    ctx.lineCap = 'round';
    for (var i = 0; i < 8; i++) {
      var f = (i - 3.5) / 3.5;
      var sw = Math.sin(t * 1.6 + i * 0.7 + (seed || 0)) * w * 0.06;
      var len = h * (0.7 + 0.14 * Math.cos(f * 1.5));
      var tx = f * w * 0.5 + sw;
      var ty = -h * 0.14 - len;
      ctx.strokeStyle = i % 2 ? col : colL;
      ctx.lineWidth = Math.max(3.4, w * 0.07);
      ctx.beginPath();
      ctx.moveTo(f * w * 0.18, -h * 0.14);
      ctx.quadraticCurveTo(f * w * 0.32 + sw * 0.3, -h * 0.14 - len * 0.55, tx, ty);
      ctx.stroke();
      ell(ctx, tx, ty, Math.max(2.8, w * 0.055), Math.max(2.8, w * 0.055), i % 2 ? '#8ff7e8' : '#f2c9ff');
    }
    ctx.restore();
  }

  function drawTubeWorms(ctx, x, baseY, w, h, t, seed) {
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 2, w * 0.4, w * 0.045, 'rgba(0,3,8,.45)');
    for (var i = 0; i < 6; i++) {
      var f = (i - 2.5) / 2.5;
      var hh = h * (0.72 + 0.28 * Math.cos(f * 1.4));
      var sw = Math.sin(t * 1.4 + i * 0.7 + (seed || 0)) * h * 0.06;
      var x0 = f * w * 0.22;
      ctx.strokeStyle = '#cfd6d8';
      ctx.lineWidth = Math.max(4, w * 0.075);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x0, 0);
      ctx.quadraticCurveTo(x0 + sw * 0.4, -hh * 0.6, x0 + sw, -hh);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,.35)';
      ctx.lineWidth = Math.max(1.4, w * 0.02);
      ctx.beginPath();
      ctx.moveTo(x0 - w * 0.02, -hh * 0.1);
      ctx.quadraticCurveTo(x0 + sw * 0.3, -hh * 0.6, x0 + sw - w * 0.02, -hh);
      ctx.stroke();
      // Plumet rouge
      var px = x0 + sw;
      var py = -hh;
      for (var p = 0; p < 3; p++) {
        ell(ctx, px + (p - 1) * w * 0.04, py - h * 0.04 - (p === 1 ? h * 0.03 : 0), w * 0.04, h * 0.05, p % 2 ? '#e85a4a' : '#f27a5a', (p - 1) * 0.4);
      }
    }
    ctx.restore();
  }

  function drawConcretion(ctx, x, baseY, w, h) {
    var c1 = '#15232c', c2 = '#0d1820';
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 2, w * 0.4, w * 0.045, 'rgba(0,3,8,.5)');
    var spikes = [
      { dx: -0.28, hh: 0.5, ww: 0.16 }, { dx: -0.1, hh: 0.85, ww: 0.18 },
      { dx: 0.1, hh: 1.0, ww: 0.2 }, { dx: 0.28, hh: 0.62, ww: 0.15 }
    ];
    for (var i = 0; i < spikes.length; i++) {
      var s = spikes[i];
      var sx = s.dx * w;
      var sh = h * s.hh;
      var sw = w * s.ww;
      ctx.fillStyle = i % 2 ? c1 : c2;
      ctx.beginPath();
      ctx.moveTo(sx - sw / 2, 0);
      ctx.lineTo(sx, -sh);
      ctx.lineTo(sx + sw / 2, 0);
      ctx.closePath();
      ctx.fill();
      ell(ctx, sx - sw * 0.12, -sh * 0.55, sw * 0.1, sh * 0.22, 'rgba(120,180,190,.2)', -0.1);
    }
    ctx.restore();
  }

  function drawWhaleFall(ctx, x, baseY, w, t, seed) {
    var bone = '#cfd6cc';
    var boneD = '#8f9a94';
    var glowP = 0.5 + 0.5 * Math.sin(t * 1.4 + (seed || 0));
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 2, w * 0.46, w * 0.05, 'rgba(0,3,8,.5)');
    // Colonne vertebrale courbe
    ctx.strokeStyle = boneD;
    ctx.lineWidth = Math.max(4, w * 0.06);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-w * 0.34, -w * 0.14);
    ctx.quadraticCurveTo(-w * 0.1, -w * 0.28, w * 0.2, -w * 0.2);
    ctx.stroke();
    ctx.strokeStyle = bone;
    ctx.lineWidth = Math.max(2, w * 0.03);
    ctx.beginPath();
    ctx.moveTo(-w * 0.32, -w * 0.16);
    ctx.quadraticCurveTo(-w * 0.08, -w * 0.3, w * 0.2, -w * 0.22);
    ctx.stroke();
    // Cotes en arc
    for (var i = 0; i < 6; i++) {
      var k = i / 5;
      var rx = -w * 0.26 + k * w * 0.38;
      var ry = -w * 0.2 - Math.sin(k * Math.PI) * w * 0.05;
      var ribH = w * (0.36 + 0.12 * Math.sin(k * Math.PI));
      ctx.strokeStyle = i % 2 ? bone : boneD;
      ctx.lineWidth = Math.max(3, w * 0.036);
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.quadraticCurveTo(rx - w * 0.08, ry - ribH * 0.6, rx + w * 0.04, ry - ribH);
      ctx.stroke();
      ell(ctx, rx + w * 0.04, ry - ribH, Math.max(2.4, w * 0.035), Math.max(2.4, w * 0.035), bone);
    }
    // Crane
    ell(ctx, w * 0.26, -w * 0.2, w * 0.15, w * 0.1, bone);
    ell(ctx, w * 0.38, -w * 0.17, w * 0.1, w * 0.065, boneD);
    ell(ctx, w * 0.45, -w * 0.16, w * 0.05, w * 0.04, '#3a4a4c');
    ell(ctx, w * 0.27, -w * 0.22, w * 0.04, w * 0.04, '#2f3e42');
    // Petits organismes lumineux qui colonisent l'ossature
    ell(ctx, -w * 0.1, -w * 0.26, w * 0.05, w * 0.04, 'rgba(143,247,232,' + (0.2 + glowP * 0.3).toFixed(2) + ')');
    ell(ctx, w * 0.08, -w * 0.3, w * 0.04, w * 0.03, 'rgba(255,154,184,' + (0.15 + glowP * 0.25).toFixed(2) + ')');
    ell(ctx, -w * 0.22, -w * 0.22, w * 0.035, w * 0.025, 'rgba(201,168,255,.35)');
    ctx.restore();
  }

  function rowCover(ctx, env, t, rowIndex, row) {
    var W = env.W, H = env.H;
    var px = env.panX || 0;
    var panK = row.panK !== undefined ? row.panK : 0.012;
    var shift = -px * W * panK;
    var baseY = [0.87, 0.89, 0.92, 0.95][rowIndex] * H;
    var list = rowDecor[rowIndex] || [];
    var rockW = [H * 0.12, H * 0.11, H * 0.085, H * 0.065][rowIndex] || H * 0.09;
    var rockH = [H * 0.17, H * 0.15, H * 0.10, H * 0.075][rowIndex] || H * 0.11;
    var ventW = [H * 0.10, H * 0.095, H * 0.08, H * 0.065][rowIndex] || H * 0.085;
    var ventH = [H * 0.24, H * 0.21, H * 0.16, H * 0.115][rowIndex] || H * 0.17;
    var coralH = [H * 0.17, H * 0.15, H * 0.115, H * 0.085][rowIndex] || H * 0.12;
    var coralW = [H * 0.075, H * 0.07, H * 0.06, H * 0.05][rowIndex] || H * 0.06;
    var anemH = [H * 0.11, H * 0.10, H * 0.085, H * 0.065][rowIndex] || H * 0.08;
    var anemW = [H * 0.08, H * 0.075, H * 0.065, H * 0.05][rowIndex] || H * 0.065;
    var tubeH = [H * 0.12, H * 0.11, H * 0.09, H * 0.07][rowIndex] || H * 0.09;
    var tubeW = [H * 0.085, H * 0.08, H * 0.07, H * 0.055][rowIndex] || H * 0.07;
    var concH = [H * 0.12, H * 0.11, H * 0.09, H * 0.07][rowIndex] || H * 0.09;
    var concW = [H * 0.075, H * 0.07, H * 0.06, H * 0.05][rowIndex] || H * 0.06;
    var whaleW = [H * 0.19, H * 0.18, H * 0.16, H * 0.14][rowIndex] || H * 0.16;

    for (var i = 0; i < list.length; i++) {
      var it = list[i];
      var x = W * (0.05 + 0.9 * it.x) + shift;
      if (it.kind === 'rock') {
        drawVolcanicRock(ctx, x, baseY, rockW * it.s, rockH * it.s, i + rowIndex);
      } else if (it.kind === 'vent') {
        drawVent(ctx, x, baseY, ventW * it.s, ventH * it.s, t, i + rowIndex);
      } else if (it.kind === 'blackcoral') {
        drawBlackCoral(ctx, x, baseY, coralW * it.s, coralH * it.s, t, i * 1.7 + rowIndex);
      } else if (it.kind === 'anemone') {
        drawDeepAnemone(ctx, x, baseY, anemW * it.s, anemH * it.s, t, i + rowIndex);
      } else if (it.kind === 'tubeworms') {
        drawTubeWorms(ctx, x, baseY, tubeW * it.s, tubeH * it.s, t, i + rowIndex);
      } else if (it.kind === 'concretion') {
        drawConcretion(ctx, x, baseY, concW * it.s, concH * it.s);
      } else if (it.kind === 'whalefall') {
        drawWhaleFall(ctx, x, baseY, whaleW * it.s, t, i + rowIndex);
      }
    }
  }

  function drawShipwreck(ctx, x, baseY, w, h, t) {
    var wood = '#10202c';
    var woodD = '#0a1620';
    var woodL = '#1b3140';
    var win = 0.6 + 0.4 * Math.sin(t * 1.4);
    ctx.save();
    ctx.translate(x, baseY);
    // Coque inclinee
    ctx.fillStyle = woodD;
    ctx.beginPath();
    ctx.moveTo(-w * 0.55, 0);
    ctx.quadraticCurveTo(-w * 0.48, -h * 0.42, -w * 0.26, -h * 0.5);
    ctx.lineTo(w * 0.28, -h * 0.52);
    ctx.quadraticCurveTo(w * 0.52, -h * 0.44, w * 0.62, -h * 0.18);
    ctx.lineTo(w * 0.56, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = wood;
    ctx.beginPath();
    ctx.moveTo(-w * 0.5, 0);
    ctx.quadraticCurveTo(-w * 0.42, -h * 0.36, -w * 0.24, -h * 0.44);
    ctx.lineTo(w * 0.25, -h * 0.46);
    ctx.quadraticCurveTo(w * 0.46, -h * 0.38, w * 0.55, -h * 0.16);
    ctx.lineTo(w * 0.5, 0);
    ctx.closePath();
    ctx.fill();
    // Planches
    ctx.strokeStyle = 'rgba(70,110,130,.28)';
    ctx.lineWidth = Math.max(1.4, w * 0.014);
    for (var i = 1; i <= 4; i++) {
      ctx.beginPath();
      ctx.moveTo(-w * 0.44, -h * (0.08 + i * 0.08));
      ctx.quadraticCurveTo(0, -h * (0.16 + i * 0.08), w * 0.5, -h * (0.08 + i * 0.07));
      ctx.stroke();
    }
    // Pont et cabine
    ctx.fillStyle = woodL;
    rr(ctx, -w * 0.14, -h * 0.72, w * 0.36, h * 0.24, 3, woodL);
    rr(ctx, -w * 0.1, -h * 0.8, w * 0.26, h * 0.09, 2, wood);
    // Mat casse
    ctx.strokeStyle = wood;
    ctx.lineWidth = Math.max(4, w * 0.04);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(w * 0.02, -h * 0.72);
    ctx.lineTo(w * 0.10, -h * 1.12);
    ctx.lineTo(w * 0.26, -h * 1.04);
    ctx.stroke();
    ctx.lineWidth = Math.max(2.4, w * 0.022);
    ctx.beginPath();
    ctx.moveTo(w * 0.08, -h * 1.0);
    ctx.lineTo(-w * 0.18, -h * 0.86);
    ctx.moveTo(w * 0.01, -h * 0.78);
    ctx.lineTo(w * 0.22, -h * 0.84);
    ctx.stroke();
    // Voile dechiree
    ctx.fillStyle = 'rgba(40,70,86,.4)';
    ctx.beginPath();
    ctx.moveTo(w * 0.12, -h * 1.08);
    ctx.quadraticCurveTo(w * 0.28, -h * 0.94, w * 0.14, -h * 0.86);
    ctx.quadraticCurveTo(w * 0.06, -h * 0.94, w * 0.12, -h * 1.08);
    ctx.closePath();
    ctx.fill();
    // Hublots lumineux
    var ports = [[-0.26, -0.22], [-0.04, -0.24], [0.2, -0.25], [0.36, -0.22]];
    for (var p = 0; p < ports.length; p++) {
      var px = ports[p][0] * w;
      var py = ports[p][1] * h;
      SC.draw.glow(ctx, px, py, w * 0.14 * win, '#ffd57a', 0.5);
      ell(ctx, px, py, Math.max(3, w * 0.035), Math.max(3, w * 0.035), '#ffd57a');
      ell(ctx, px, py, Math.max(1.8, w * 0.02), Math.max(1.8, w * 0.02), '#3a2d20');
    }
    // Algues accrochees
    ctx.strokeStyle = 'rgba(40,110,100,.7)';
    ctx.lineWidth = Math.max(1.8, w * 0.016);
    for (var a = 0; a < 4; a++) {
      var ax = (-0.3 + a * 0.2) * w;
      var sw = Math.sin(t * 0.9 + a) * 6;
      ctx.beginPath();
      ctx.moveTo(ax, -h * 0.44);
      ctx.quadraticCurveTo(ax + sw, -h * 0.55, ax + sw * 1.3, -h * 0.64);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawFarJelly(ctx, x, y, s, t, p) {
    var pulse = Math.sin(t * 1.6 + p) * 0.08;
    var col = 'rgba(170,225,235,.22)';
    ctx.save();
    ctx.translate(x, y + Math.sin(t * 0.7 + p) * 8);
    ctx.scale(1 + pulse, 1 - pulse * 0.5);
    ctx.beginPath();
    ctx.moveTo(-14 * s, 0);
    ctx.quadraticCurveTo(-14 * s, -20 * s, 0, -21 * s);
    ctx.quadraticCurveTo(14 * s, -20 * s, 14 * s, 0);
    ctx.quadraticCurveTo(7 * s, 4 * s, 0, 1 * s);
    ctx.quadraticCurveTo(-7 * s, 4 * s, -14 * s, 0);
    ctx.closePath();
    ctx.fillStyle = col;
    ctx.fill();
    ctx.strokeStyle = 'rgba(200,245,250,.25)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ell(ctx, -4 * s, -12 * s, 4 * s, 2.6 * s, 'rgba(230,250,255,.2)', -0.3);
    ctx.strokeStyle = 'rgba(170,225,235,.18)';
    for (var i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(i * 4 * s, 2 * s);
      ctx.quadraticCurveTo(i * 4 * s + Math.sin(t * 1.4 + i + p) * 4 * s, 12 * s, i * 4 * s, 22 * s);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawFarCliffs(ctx, W, H, t) {
    for (var i = 0; i < farCliffs.length; i++) {
      var rf = farCliffs[i];
      var rx = rf.x * W * 1.06 - W * 0.03;
      var rw = rf.w * W;
      var rh = rf.h * H;
      ctx.fillStyle = i % 2 ? 'rgba(12,28,42,.8)' : 'rgba(8,20,34,.85)';
      ctx.beginPath();
      ctx.moveTo(rx - rw * 0.5, H * 0.88);
      ctx.lineTo(rx - rw * 0.24, H * 0.88 - rh * 0.66);
      ctx.lineTo(rx - rw * 0.06, H * 0.88 - rh);
      ctx.lineTo(rx + rw * 0.12, H * 0.88 - rh * 0.7);
      ctx.lineTo(rx + rw * 0.36, H * 0.88 - rh * 0.82);
      ctx.lineTo(rx + rw * 0.5, H * 0.88);
      ctx.closePath();
      ctx.fill();
      // Petites lumieres sur les falaises
      ell(ctx, rx, H * 0.88 - rh * 0.5, 1.8, 1.8, 'rgba(143,247,232,.25)');
    }
  }

  function drawSeabed(ctx, W, H, t) {
    var y0 = H * 0.875;
    var g = ctx.createLinearGradient(0, y0, 0, H);
    g.addColorStop(0, '#15232e');
    g.addColorStop(0.4, '#0e1a24');
    g.addColorStop(1, '#070e16');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-20, y0 + H * 0.015);
    ctx.bezierCurveTo(W * 0.22, y0 - H * 0.008, W * 0.42, y0 + H * 0.016, W * 0.62, y0 + H * 0.004);
    ctx.bezierCurveTo(W * 0.82, y0 - H * 0.008, W * 0.92, y0 + H * 0.012, W + 20, y0);
    ctx.lineTo(W + 20, H + 4);
    ctx.lineTo(-20, H + 4);
    ctx.closePath();
    ctx.fill();
    // Reliefs sombres
    ell(ctx, W * 0.28, H * 0.91, W * 0.14, H * 0.008, 'rgba(35,55,68,.5)');
    ell(ctx, W * 0.66, H * 0.93, W * 0.16, H * 0.009, 'rgba(30,50,64,.45)');
    // Petits reflets lumineux sur le fond
    for (var i = 0; i < sandSpecs.length; i++) {
      var sp = sandSpecs[i];
      var tw = 0.3 + 0.6 * Math.max(0, Math.sin(t * 1.2 + sp.p));
      var col = sp.c < 0.4 ? '143,247,232' : (sp.c < 0.75 ? '201,168,255' : '255,154,184');
      ell(ctx, sp.x * W, sp.y * H, 1.8 * sp.s, 1.8 * sp.s, 'rgba(' + col + ',' + (tw * 0.55).toFixed(2) + ')');
    }
    // Fissures chaudes lointaines
    ctx.strokeStyle = 'rgba(255,140,95,.2)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(W * 0.44, H * 0.93);
    ctx.quadraticCurveTo(W * 0.5, H * 0.92, W * 0.56, H * 0.94);
    ctx.moveTo(W * 0.72, H * 0.9);
    ctx.quadraticCurveTo(W * 0.76, H * 0.895, W * 0.8, H * 0.91);
    ctx.stroke();
  }

  function backdrop(ctx, env, t) {
    var W = env.W, H = env.H;
    var px = env.panX || 0;

    // Eau noire bleu nuit
    var wg = ctx.createLinearGradient(0, 0, 0, H);
    wg.addColorStop(0, '#0b2b40');
    wg.addColorStop(0.16, '#071c2e');
    wg.addColorStop(0.5, '#04101e');
    wg.addColorStop(0.85, '#020812');
    wg.addColorStop(1, '#01050b');
    ctx.fillStyle = wg;
    ctx.fillRect(-20, 0, W + 40, H);
    // Tres faible lueur en haut, hors cadre
    var topGlow = ctx.createLinearGradient(0, 0, 0, H * 0.16);
    topGlow.addColorStop(0, 'rgba(80,170,190,.14)');
    topGlow.addColorStop(1, 'rgba(80,170,190,0)');
    ctx.fillStyle = topGlow;
    ctx.fillRect(-20, 0, W + 40, H * 0.16);

    // Falaises lointaines
    ctx.save();
    ctx.translate(-px * W * 0.004, 0);
    drawFarCliffs(ctx, W, H, t);
    ctx.restore();

    // Nuages de plancton lumineux lointains
    for (var i = 0; i < farLights.length; i++) {
      var fl = farLights[i];
      var fx = ((fl.x * W + Math.sin(t * 0.1 + fl.p) * 14 - px * W * 0.006 * (i % 3)) % (W + 20) + W + 20) % (W + 20) - 10;
      var fy = fl.y * H + Math.cos(t * 0.16 * fl.v + fl.p) * 10;
      var a = 0.25 + 0.55 * Math.max(0, Math.sin(t * fl.v + fl.p));
      ell(ctx, fx, fy, 1.8 * fl.s, 1.8 * fl.s, 'rgba(143,247,232,' + (a * 0.5).toFixed(2) + ')');
      if (i % 3 === 0) {
        ell(ctx, fx, fy, 5 * fl.s, 5 * fl.s, fl.c === '#8ff7e8' ? 'rgba(143,247,232,.12)' : (fl.c === '#c9a8ff' ? 'rgba(201,168,255,.12)' : 'rgba(255,154,184,.1)'));
        ell(ctx, fx, fy, 2.2, 2.2, fl.c);
      }
    }

    // Meduses lointaines translucides
    for (var j = 0; j < farJellies.length; j++) {
      var fj = farJellies[j];
      var jx = ((fj.x + t * 0.004 * fj.v) % 1.1) * W - px * W * 0.006;
      var jy = fj.y * H;
      drawFarJelly(ctx, jx, jy, fj.s, t, fj.p);
    }

    // Epave de navire au fond a droite
    ctx.save();
    ctx.translate(-px * W * 0.008, 0);
    drawShipwreck(ctx, W * 0.865, H * 0.878, W * 0.15, H * 0.20, t);
    ctx.restore();

    // Fond rocheux
    drawSeabed(ctx, W, H, t);

    // Brume abyssale
    var haze = ctx.createLinearGradient(0, H * 0.55, 0, H * 0.9);
    haze.addColorStop(0, 'rgba(20,60,80,0)');
    haze.addColorStop(0.55, 'rgba(20,60,80,.12)');
    haze.addColorStop(1, 'rgba(20,60,80,0)');
    ctx.fillStyle = haze;
    ctx.fillRect(-20, H * 0.55, W + 40, H * 0.36);
  }

  function drawFgRock(ctx, x, y, w, h, flip) {
    var c1 = '#071118', c2 = '#03090f', c3 = '#0d1e28';
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(flip, 1);
    ctx.fillStyle = c1;
    ctx.beginPath();
    ctx.moveTo(-w * 0.1, 0);
    ctx.lineTo(w * 0.05, -h * 0.55);
    ctx.lineTo(w * 0.26, -h * 0.85);
    ctx.lineTo(w * 0.52, -h * 1.0);
    ctx.lineTo(w * 0.72, -h * 0.66);
    ctx.lineTo(w * 0.86, -h * 0.32);
    ctx.lineTo(w * 0.94, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.moveTo(w * 0.26, -h * 0.85);
    ctx.lineTo(w * 0.52, -h * 1.0);
    ctx.lineTo(w * 0.6, -h * 0.55);
    ctx.lineTo(w * 0.4, -h * 0.4);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = c3;
    ctx.beginPath();
    ctx.moveTo(w * 0.05, -h * 0.55);
    ctx.lineTo(w * 0.26, -h * 0.85);
    ctx.lineTo(w * 0.26, -h * 0.45);
    ctx.lineTo(w * 0.12, -h * 0.3);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawFgBlackCoral(ctx, x, y, w, h, t, flip) {
    var col = '#061018';
    var tip = '#1f7a78';
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(flip, 1);
    var sway = Math.sin(t * 0.8) * h * 0.015;
    var branches = [
      { a: -0.55, l: 0.78 }, { a: -0.18, l: 1.0 }, { a: 0.22, l: 0.86 }, { a: 0.6, l: 0.64 }
    ];
    for (var i = 0; i < branches.length; i++) {
      var b = branches[i];
      var ex = Math.sin(b.a) * h * b.l + sway;
      var ey = -Math.cos(b.a) * h * b.l;
      ctx.strokeStyle = col;
      ctx.lineWidth = Math.max(5, w * 0.14);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(Math.sin(b.a) * h * 0.32, -h * 0.42, ex, ey);
      ctx.stroke();
      ctx.lineWidth = Math.max(2.4, w * 0.07);
      ctx.beginPath();
      ctx.moveTo(ex * 0.58, ey * 0.58);
      ctx.lineTo(ex * 0.58 + Math.cos(b.a + 0.8) * h * 0.22, ey * 0.58 + Math.sin(b.a + 0.8) * h * 0.22);
      ctx.stroke();
      ell(ctx, ex, ey, Math.max(2.4, w * 0.04), Math.max(2.4, w * 0.04), 'rgba(143,247,232,.4)');
    }
    ctx.restore();
  }

  function foreground(ctx, env, t) {
    var W = env.W, H = env.H;
    var px = env.panX || 0;
    var shift = -px * W * 0.045;

    // Bulles discretes
    SC.draw.bubbles(ctx, { W: W, H: H, panX: px, baseScale: env.baseScale }, t, {
      count: 18, seed: 1221, color: '#bfe8f2', opacity: 0.28
    });

    ctx.save();
    ctx.translate(shift, 0);
    // Rochers volcaniques sombres dans les coins
    drawFgRock(ctx, -W * 0.03, H + 8, W * 0.22, H * 0.26, 1);
    drawFgRock(ctx, W * 1.03, H + 8, W * 0.23, H * 0.28, -1);
    drawFgRock(ctx, W * 0.11, H + 10, W * 0.1, H * 0.13, 1);
    // Coraux noirs dans les coins
    drawFgBlackCoral(ctx, W * 0.24, H + 8, W * 0.075, H * 0.16, t, 1);
    drawFgBlackCoral(ctx, W * 0.77, H + 8, W * 0.08, H * 0.17, t, -1);
    // Plancton lumineux proche du premier plan
    for (var i = 0; i < 14; i++) {
      var px2 = ((i * 0.071 + t * 0.004 * (i % 2 ? 1 : -1)) % 1 + 1) % 1 * W;
      var py2 = (0.78 + ((i * 0.137) % 0.2) + Math.sin(t * 0.5 + i) * 0.012) * H;
      var pa = 0.35 + 0.45 * Math.max(0, Math.sin(t * 1.6 + i * 1.1));
      ell(ctx, px2, py2, 2.2, 2.2, i % 3 === 0 ? 'rgba(255,154,184,' + pa.toFixed(2) + ')' : (i % 3 === 1 ? 'rgba(201,168,255,' + pa.toFixed(2) + ')' : 'rgba(143,247,232,' + pa.toFixed(2) + ')'));
    }
    ctx.restore();

    // Vignette abyssale
    var g = ctx.createLinearGradient(0, H * 0.08, 0, H);
    g.addColorStop(0, 'rgba(1,6,14,0)');
    g.addColorStop(0.55, 'rgba(1,6,14,.24)');
    g.addColorStop(1, 'rgba(1,6,14,.52)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }

  SC.registerScene({
    id: 'abysses',
    look: 'dark',
    name: 'Grandes profondeurs',
    tagline: "Eau noire, cheminées hydrothermales, épave et créatures lumineuses : les habitants des abysses sortent quand le calme s'installe.",
    dark: true,
    shadows: false,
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
      { type: 'plankton', count: 36, seed: 1201, color: '#8ff7e8', color2: '#d8fffa', size: 2.4, opacity: 0.7, speed: 0.4 },
      { type: 'fireflies', count: 24, seed: 1202, color: '#c9a8ff', color2: '#f2d8ff', size: 2.2, opacity: 0.65, speed: 0.45 },
      { type: 'embers', count: 14, seed: 1203, color: '#ff8a9a', color2: '#ffd0d8', size: 2.0, opacity: 0.55, speed: 0.4 }
    ],
    animals: SC.abyssesAnimals || []
  });
})(window.SC);
