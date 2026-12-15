(function (SC) {
  'use strict';
  var ell = SC.ell, rr = SC.rr, line = SC.line;

  var stars = (function () {
    var r = SC.rng(2101);
    return Array.from({ length: 46 }, function () {
      return { x: r(), y: 0.03 + r() * 0.48, s: 0.5 + r() * 1.1, p: r() * 6.28, v: 0.5 + r() * 1.4 };
    });
  })();

  var dust = (function () {
    var r = SC.rng(2103);
    return Array.from({ length: 34 }, function () {
      return { x: r(), y: 0.06 + r() * 0.78, s: 0.5 + r() * 1.1, p: r() * 6.28, v: 0.2 + r() * 0.4, c: r() < 0.5 ? 0 : 1 };
    });
  })();

  var flowersFairy = (function () {
    var r = SC.rng(2105);
    return Array.from({ length: 10 }, function () {
      return { x: r(), y: 0.82 + r() * 0.14, c: r() < 0.5 ? 0 : 1, s: 0.6 + r() * 0.7 };
    });
  })();

  var cloudPuffs = (function () {
    var r = SC.rng(2107);
    return Array.from({ length: 22 }, function () {
      return { x: r(), y: 0.72 + r() * 0.12, s: 0.6 + r() * 1.1, a: 0.35 + r() * 0.35 };
    });
  })();

  function drawFloatingIsland(ctx, x, y, w, h, t, seed) {
    var rock = seed % 2 ? '#8a7ab8' : '#9a8ac8';
    var rockD = seed % 2 ? '#6a5a98' : '#7a6aa8';
    var grass = '#8fe0d0', grassD = '#5fc8b8';
    ctx.save();
    ctx.translate(x, y + Math.sin(t * 0.4 + seed) * 5);
    // Bas rocheux en pointe
    ctx.fillStyle = rockD;
    ctx.beginPath();
    ctx.moveTo(-w * 0.42, 0);
    ctx.quadraticCurveTo(-w * 0.3, h * 0.5, -w * 0.06, h);
    ctx.quadraticCurveTo(w * 0.1, h * 0.56, w * 0.44, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = rock;
    ctx.beginPath();
    ctx.moveTo(-w * 0.36, 0);
    ctx.quadraticCurveTo(-w * 0.22, h * 0.42, -w * 0.02, h * 0.78);
    ctx.quadraticCurveTo(w * 0.08, h * 0.4, w * 0.28, 0);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -w * 0.14, h * 0.24, w * 0.07, h * 0.16, 'rgba(230,220,255,.3)', 0.2);
    // Petit cristal qui depasse
    ell(ctx, w * 0.12, h * 0.34, w * 0.05, h * 0.14, 'rgba(200,240,255,.7)', -0.2);
    // Plateau de nuage et gazon turquoise
    ell(ctx, 0, 0, w * 0.5, h * 0.14, grassD);
    ell(ctx, 0, -h * 0.04, w * 0.46, h * 0.12, grass);
    ell(ctx, -w * 0.16, -h * 0.08, w * 0.2, h * 0.05, 'rgba(240,255,250,.5)', -0.1);
    // Petits arbres a fruits lumineux
    ctx.strokeStyle = '#6a5a8a';
    ctx.lineWidth = Math.max(3, w * 0.03);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-w * 0.1, -h * 0.06);
    ctx.lineTo(-w * 0.1, -h * 0.42);
    ctx.stroke();
    ell(ctx, -w * 0.1, -h * 0.5, w * 0.17, h * 0.16, '#b8a0e0');
    ell(ctx, -w * 0.16, -h * 0.54, w * 0.1, h * 0.09, '#d8c4f7', -0.2);
    ell(ctx, 0, -h * 0.56, w * 0.04, w * 0.04, '#fff2a8');
    ell(ctx, -w * 0.14, -h * 0.42, w * 0.03, w * 0.03, '#fff2a8');
    // Fine cascade de nuages qui tombe du bord
    for (var i = 0; i < 4; i++) {
      var k = ((t * 0.12 + i * 0.25 + seed * 0.1) % 1);
      ell(ctx, w * 0.3 + Math.sin(k * 4 + i) * w * 0.04, h * 0.1 + k * h * 0.9, w * 0.09 * (1 - k * 0.5), h * 0.08 * (1 - k * 0.5), 'rgba(240,236,255,' + (0.4 * (1 - k)).toFixed(2) + ')');
    }
    ctx.restore();
  }

  function drawCrystal(ctx, x, baseY, w, h, t, seed) {
    var glint = 0.55 + 0.45 * Math.sin(t * 2.0 + (seed || 0));
    var c1 = seed % 2 ? '#a8e4f7' : '#d8b8f7';
    var c2 = seed % 2 ? '#e8fbff' : '#f2e0ff';
    var c3 = seed % 2 ? '#6fbcda' : '#a87ad0';
    ctx.save();
    ctx.translate(x, baseY);
    SC.draw.glow(ctx, 0, -h * 0.5, w * 1.4 * glint, c1, 0.28);
    // Cristal principal
    var shards = [
      { dx: -w * 0.24, hh: 0.62, ww: 0.34, rot: -0.26 },
      { dx: 0, hh: 1.0, ww: 0.44, rot: 0 },
      { dx: w * 0.24, hh: 0.7, ww: 0.34, rot: 0.24 }
    ];
    for (var i = 0; i < shards.length; i++) {
      var s = shards[i];
      ctx.save();
      ctx.translate(s.dx, 0);
      ctx.rotate(s.rot);
      var hh = h * s.hh;
      var hw = w * s.ww;
      ctx.beginPath();
      ctx.moveTo(-hw * 0.5, 0);
      ctx.lineTo(-hw * 0.42, -hh * 0.8);
      ctx.lineTo(0, -hh);
      ctx.lineTo(hw * 0.42, -hh * 0.8);
      ctx.lineTo(hw * 0.5, 0);
      ctx.closePath();
      ctx.fillStyle = c3;
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-hw * 0.5, 0);
      ctx.lineTo(-hw * 0.42, -hh * 0.8);
      ctx.lineTo(0, -hh);
      ctx.lineTo(-hw * 0.06, -hh * 0.3);
      ctx.closePath();
      ctx.fillStyle = c1;
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(0, -hh);
      ctx.lineTo(hw * 0.42, -hh * 0.8);
      ctx.lineTo(hw * 0.5, 0);
      ctx.lineTo(hw * 0.06, -hh * 0.26);
      ctx.closePath();
      ctx.fillStyle = c2;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.6)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-hw * 0.4, -hh * 0.8);
      ctx.lineTo(-hw * 0.04, -hh * 0.28);
      ctx.stroke();
      ell(ctx, -hw * 0.12, -hh * 0.68, hw * 0.06, hh * 0.14, 'rgba(255,255,255,.6)', 0.2);
      ctx.restore();
    }
    // Etincelle au sommet
    ctx.save();
    ctx.translate(0, -h - 4);
    ctx.rotate(t * 0.6 + (seed || 0));
    ctx.fillStyle = 'rgba(255,255,255,' + (0.55 + glint * 0.45).toFixed(2) + ')';
    ctx.beginPath();
    for (var k = 0; k < 8; k++) {
      var a = k * Math.PI / 4;
      var r = k % 2 ? 2.4 : 7;
      ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    ctx.restore();
  }

  function drawCloud(ctx, x, baseY, w, h, col, col2) {
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, -w * 0.28, -h * 0.3, w * 0.24, h * 0.32, col);
    ell(ctx, w * 0.26, -h * 0.28, w * 0.24, h * 0.3, col);
    ell(ctx, 0, -h * 0.42, w * 0.32, h * 0.42, col2 || col);
    ell(ctx, -w * 0.08, -h * 0.52, w * 0.18, h * 0.24, 'rgba(255,255,255,.55)', -0.2);
    ell(ctx, 0, -h * 0.05, w * 0.46, h * 0.16, col);
    ctx.restore();
  }

  function drawFruitTree(ctx, x, baseY, w, h, t, seed) {
    var trunk = '#8a7aa8', trunkD = '#6a5a88';
    var cols = ['#b8a0e0', '#9a86d0', '#d8c4f7'];
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 2, w * 0.3, w * 0.04, 'rgba(40,30,70,.2)');
    ctx.strokeStyle = trunkD;
    ctx.lineWidth = Math.max(5, w * 0.075);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-w * 0.06, -h * 0.3, 0, -h * 0.52);
    ctx.moveTo(0, -h * 0.36);
    ctx.quadraticCurveTo(-w * 0.2, -h * 0.48, -w * 0.28, -h * 0.62);
    ctx.moveTo(0, -h * 0.38);
    ctx.quadraticCurveTo(w * 0.2, -h * 0.5, w * 0.28, -h * 0.6);
    ctx.stroke();
    // Feuillage pastel
    var clumps = [[-w * 0.24, -h * 0.68, 0.22, 0.18], [0, -h * 0.8, 0.26, 0.2], [w * 0.24, -h * 0.66, 0.22, 0.18], [0, -h * 0.62, 0.24, 0.16]];
    for (var i = 0; i < clumps.length; i++) {
      var c = clumps[i];
      ell(ctx, c[0], c[1], w * c[2], h * c[3], cols[i % 3]);
    }
    ell(ctx, -w * 0.08, -h * 0.86, w * 0.14, h * 0.06, 'rgba(250,240,255,.5)', -0.2);
    // Fruits lumineux
    var fruits = [[-w * 0.26, -h * 0.62], [-w * 0.04, -h * 0.72], [w * 0.14, -h * 0.76], [w * 0.28, -h * 0.6], [w * 0.04, -h * 0.56]];
    for (var f = 0; f < fruits.length; f++) {
      var fr = fruits[f];
      var tw = 0.55 + 0.45 * Math.sin(t * 2.2 + f + (seed || 0));
      SC.draw.glow(ctx, fr[0], fr[1], 14 * tw, '#fff2a8', 0.4 * tw);
      ell(ctx, fr[0], fr[1], w * 0.045, w * 0.05, '#fff2a8');
      ell(ctx, fr[0] - w * 0.012, fr[1] - w * 0.014, w * 0.02, w * 0.02, '#fffbe0');
    }
    ctx.restore();
  }

  function drawBigMushroom(ctx, x, baseY, w, h, t, seed) {
    var cap = seed % 2 ? '#b87ae0' : '#7fa8e8', capD = seed % 2 ? '#8f5ac0' : '#5a80c8';
    var stem = '#f2eaff', stemD = '#cfc0e8';
    var glint = 0.55 + 0.45 * Math.sin(t * 1.8 + (seed || 0));
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 2, w * 0.3, w * 0.04, 'rgba(40,30,70,.22)');
    rr(ctx, -w * 0.09, -h * 0.52, w * 0.18, h * 0.52, w * 0.08, stemD);
    rr(ctx, -w * 0.06, -h * 0.52, w * 0.1, h * 0.5, w * 0.06, stem);
    ctx.beginPath();
    ctx.moveTo(-w * 0.4, -h * 0.46);
    ctx.bezierCurveTo(-w * 0.38, -h * 1.02, w * 0.38, -h * 1.02, w * 0.4, -h * 0.46);
    ctx.quadraticCurveTo(0, -h * 0.36, -w * 0.4, -h * 0.46);
    ctx.closePath();
    ctx.fillStyle = cap;
    ctx.fill();
    ctx.strokeStyle = capD;
    ctx.lineWidth = 2;
    ctx.stroke();
    ell(ctx, -w * 0.1, -h * 0.76, w * 0.18, h * 0.08, 'rgba(255,255,255,.4)', -0.25);
    // Taches lumineuses
    var spots = [[-w * 0.2, -h * 0.64], [w * 0.04, -h * 0.78], [w * 0.22, -h * 0.58], [-w * 0.02, -h * 0.56]];
    for (var i = 0; i < spots.length; i++) {
      SC.draw.glow(ctx, spots[i][0], spots[i][1], 14 * glint, '#e8d4ff', 0.35);
      ell(ctx, spots[i][0], spots[i][1], w * 0.06, w * 0.045, 'rgba(255,248,230,.9)');
    }
    // Lamelles claires
    ell(ctx, 0, -h * 0.44, w * 0.28, h * 0.04, '#f2d8ff');
    ctx.restore();
  }

  function drawFlowerBush(ctx, x, baseY, w, h, t, seed) {
    var leaf = '#5fc8b8', leafD = '#3f9a98', leafL = '#a8f0e8', pink = '#f2a0d0', gold = '#ffe08a', lav = '#c4b0f0';
    var sway = Math.sin(t * 0.9 + (seed || 0)) * 2;
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, -w * 0.2, -h * 0.3, w * 0.22, h * 0.28, leafD);
    ell(ctx, w * 0.2, -h * 0.28, w * 0.22, h * 0.26, leafD);
    ell(ctx, 0, -h * 0.42, w * 0.26, h * 0.32, leaf);
    ell(ctx, -w * 0.06 + sway * 0.3, -h * 0.52, w * 0.14, h * 0.12, leafL, -0.2);
    var blooms = [[-w * 0.2, -h * 0.4], [w * 0.02, -h * 0.6], [w * 0.22, -h * 0.38], [-w * 0.04, -h * 0.34]];
    for (var b = 0; b < blooms.length; b++) {
      var bl = blooms[b];
      var c1 = b % 2 ? pink : lav;
      var c2 = b % 2 ? '#f7c8e4' : '#e0d4ff';
      for (var p = 0; p < 5; p++) {
        var a = p * Math.PI * 2 / 5 + b;
        ell(ctx, bl[0] + Math.cos(a) * w * 0.055 + sway * 0.3, bl[1] + Math.sin(a) * w * 0.045, w * 0.045, w * 0.032, c1, a);
      }
      ell(ctx, bl[0] + sway * 0.3, bl[1], w * 0.025, w * 0.025, gold);
    }
    // Petites lucioles autour
    for (var f = 0; f < 3; f++) {
      var a2 = t * 1.2 + f * 2.1;
      ell(ctx, Math.cos(a2) * w * 0.36, -h * 0.5 + Math.sin(a2) * h * 0.18, 2.4, 2.4, 'rgba(255,246,180,.8)');
    }
    ctx.restore();
  }

  function drawCloudRock(ctx, x, baseY, w, h, seed) {
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 2, w * 0.46, w * 0.05, 'rgba(40,30,70,.18)');
    ell(ctx, -w * 0.14, -h * 0.4, w * 0.34, h * 0.42, '#cfc4ec');
    ell(ctx, w * 0.18, -h * 0.32, w * 0.3, h * 0.34, '#e0d8f7');
    ell(ctx, 0, -h * 0.5, w * 0.3, h * 0.38, '#f2eeff');
    ell(ctx, -w * 0.1, -h * 0.6, w * 0.16, h * 0.16, '#fff', -0.2);
    ell(ctx, w * 0.16, -h * 0.36, w * 0.12, h * 0.12, '#d8ccf7', 0.2);
    ell(ctx, 0, -h * 0.08, w * 0.42, h * 0.14, '#e8e0fc');
    ctx.restore();
  }

  var rowDecor = [
    [
      { kind: 'cloud', x: 0.06, s: 0.9 }, { kind: 'crystal', x: 0.24, s: 0.9 },
      { kind: 'cloud', x: 0.42, s: 0.8 }, { kind: 'tree', x: 0.6, s: 0.85 },
      { kind: 'crystal', x: 0.8, s: 0.95 }, { kind: 'cloud', x: 0.97, s: 0.85 }
    ],
    [
      { kind: 'tree', x: 0.06, s: 0.95 }, { kind: 'cloudrock', x: 0.24, s: 0.9 },
      { kind: 'crystal', x: 0.44, s: 1.0 }, { kind: 'flowerbush', x: 0.63, s: 0.9 },
      { kind: 'crystal', x: 0.84, s: 0.95 }, { kind: 'cloud', x: 1.01, s: 0.9 }
    ],
    [
      { kind: 'cloudrock', x: 0.04, s: 1.0 }, { kind: 'flowerbush', x: 0.2, s: 0.95 },
      { kind: 'mushroom', x: 0.38, s: 1.0 }, { kind: 'cloudrock', x: 0.56, s: 0.95 },
      { kind: 'flowerbush', x: 0.74, s: 1.0 }, { kind: 'crystal', x: 0.9, s: 0.95 },
      { kind: 'cloud', x: 1.04, s: 0.9 }
    ],
    [
      { kind: 'flowerbush', x: 0.04, s: 1.0 }, { kind: 'cloudrock', x: 0.2, s: 1.0 },
      { kind: 'mushroom', x: 0.36, s: 0.95 }, { kind: 'cloud', x: 0.52, s: 0.85 },
      { kind: 'mushroom', x: 0.67, s: 0.9 }, { kind: 'cloudrock', x: 0.82, s: 1.0 },
      { kind: 'flowerbush', x: 0.98, s: 0.95 }
    ]
  ];

  function rowCover(ctx, env, t, rowIndex, row) {
    var W = env.W, H = env.H;
    var px = env.panX || 0;
    var night = !!env.night;
    var panK = row.panK !== undefined ? row.panK : 0.012;
    var shift = -px * W * panK;
    var baseY = [0.775, 0.845, 0.915, 0.975][rowIndex] * H;
    var scales = [0.78, 0.9, 1.05, 1.2][rowIndex] || 1;
    var list = rowDecor[rowIndex] || [];
    for (var i = 0; i < list.length; i++) {
      var it = list[i];
      var x = W * (-0.04 + 1.08 * it.x) + shift;
      var s = it.s * scales;
      if (it.kind === 'cloud') {
        drawCloud(ctx, x, baseY, W * 0.16 * s, H * 0.09 * s, night ? 'rgba(168,152,224,.72)' : 'rgba(247,242,255,.92)', night ? 'rgba(200,186,240,.8)' : '#ffffff');
      } else if (it.kind === 'cloudrock') {
        drawCloudRock(ctx, x, baseY, W * 0.13 * s, H * 0.1 * s, i + rowIndex);
      } else if (it.kind === 'crystal') {
        drawCrystal(ctx, x, baseY, W * 0.085 * s, H * 0.17 * s, t, i + rowIndex);
      } else if (it.kind === 'tree') {
        drawFruitTree(ctx, x, baseY, W * 0.15 * s, H * 0.26 * s, t, i + rowIndex);
      } else if (it.kind === 'mushroom') {
        drawBigMushroom(ctx, x, baseY, W * 0.13 * s, H * 0.17 * s, t, i + rowIndex);
      } else if (it.kind === 'flowerbush') {
        drawFlowerBush(ctx, x, baseY, W * 0.14 * s, H * 0.12 * s, t, i + rowIndex);
      }
    }
  }

  function backdrop(ctx, env, t) {
    var W = env.W, H = env.H;
    var px = env.panX || 0;
    var night = !!env.night;

    // Ciel onirique (jour pastel / nuit feerique)
    var sky = ctx.createLinearGradient(0, 0, 0, H * 0.84);
    if (night) {
      sky.addColorStop(0, '#1f2252');
      sky.addColorStop(0.3, '#3a3a7a');
      sky.addColorStop(0.58, '#6a4f98');
      sky.addColorStop(0.82, '#a878b8');
      sky.addColorStop(1, '#e0a8c8');
    } else {
      sky.addColorStop(0, '#9ab0f0');
      sky.addColorStop(0.32, '#b8c0f7');
      sky.addColorStop(0.58, '#dcc8f7');
      sky.addColorStop(0.8, '#f7d0e4');
      sky.addColorStop(1, '#c8f0ee');
    }
    ctx.fillStyle = sky;
    ctx.fillRect(-20, 0, W + 40, H * 0.86);

    // Etoiles
    for (var i = 0; i < stars.length; i++) {
      var st = stars[i];
      var a = (night ? 0.45 : 0.2) + (night ? 0.55 : 0.35) * Math.max(0, Math.sin(t * st.v + st.p));
      ell(ctx, st.x * W, st.y * H, 1.6 * st.s, 1.6 * st.s, 'rgba(255,250,235,' + a.toFixed(2) + ')');
      if (i % 7 === 0) {
        ell(ctx, st.x * W, st.y * H, 1, 4.4 * st.s, 'rgba(255,250,235,' + (a * 0.55).toFixed(2) + ')');
        ell(ctx, st.x * W, st.y * H, 4.4 * st.s, 1, 'rgba(255,250,235,' + (a * 0.55).toFixed(2) + ')');
      }
    }

    // Aurores pastel
    var auroraCols = night
      ? ['rgba(160,240,220,.28)', 'rgba(210,170,255,.26)', 'rgba(255,180,220,.22)']
      : ['rgba(255,255,255,.22)', 'rgba(200,240,240,.2)', 'rgba(255,210,235,.18)'];
    for (var a1 = 0; a1 < 3; a1++) {
      ctx.beginPath();
      var baseY = H * (0.16 + a1 * 0.07);
      ctx.moveTo(-20, baseY);
      for (var x = 0; x <= W + 20; x += 36) {
        var y = baseY + Math.sin(x * 0.006 + t * (0.25 + a1 * 0.08) + a1 * 1.8) * H * 0.035 - (x / W) * H * 0.06;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(W + 20, baseY - H * 0.16);
      ctx.lineTo(-20, baseY - H * 0.1);
      ctx.closePath();
      ctx.fillStyle = auroraCols[a1];
      ctx.fill();
    }

    // Arc-en-ciel pastel discret
    ctx.save();
    ctx.globalAlpha = night ? 0.22 : 0.34;
    var rbCols = ['#ffb8d8', '#ffe0a8', '#fff6b8', '#b8f0d8', '#b8d8ff', '#d8b8ff'];
    for (var rbk = 0; rbk < rbCols.length; rbk++) {
      ctx.beginPath();
      ctx.arc(W * 0.72, H * 0.84, W * (0.34 - rbk * 0.014), Math.PI, Math.PI * 2);
      ctx.strokeStyle = rbCols[rbk];
      ctx.lineWidth = W * 0.016;
      ctx.stroke();
    }
    ctx.restore();

    // Iles flottantes lointaines
    ctx.save();
    ctx.translate(-px * W * 0.004, 0);
    drawFloatingIsland(ctx, W * 0.14, H * 0.5, W * 0.2, H * 0.17, t, 1);
    drawFloatingIsland(ctx, W * 0.42, H * 0.4, W * 0.16, H * 0.14, t, 2);
    drawFloatingIsland(ctx, W * 0.72, H * 0.46, W * 0.22, H * 0.18, t, 3);
    drawFloatingIsland(ctx, W * 0.94, H * 0.36, W * 0.14, H * 0.12, t, 4);
    ctx.restore();

    // Foret de cristal lointaine
    ctx.save();
    ctx.translate(-px * W * 0.007, 0);
    var crys = [[0.07, 0.16], [0.18, 0.12], [0.33, 0.15], [0.55, 0.11], [0.66, 0.17], [0.84, 0.14], [1.0, 0.16]];
    for (var c = 0; c < crys.length; c++) {
      drawCrystal(ctx, W * crys[c][0], H * 0.77, W * 0.06, H * crys[c][1], t, c + 4);
    }
    // Petits sapins de nuage pastel
    var r = SC.rng(2111);
    for (var p = 0; p < 10; p++) {
      var px2 = W * (0.02 + p * 0.11);
      var ph = H * (0.1 + r() * 0.05);
      drawCloudRock(ctx, px2, H * 0.79, W * 0.07, H * 0.06, p);
      ell(ctx, px2, H * 0.79 - ph * 0.5, W * 0.035, ph * 0.55, p % 2 ? 'rgba(160,200,240,.65)' : 'rgba(190,170,230,.65)');
      ell(ctx, px2, H * 0.79 - ph * 0.85, W * 0.024, ph * 0.4, p % 2 ? 'rgba(180,220,250,.7)' : 'rgba(210,190,245,.7)');
    }
    ctx.restore();

    // Mer de nuages
    var cg = ctx.createLinearGradient(0, H * 0.72, 0, H);
    cg.addColorStop(0, night ? 'rgba(180,160,224,.35)' : 'rgba(255,250,255,.4)');
    cg.addColorStop(0.4, night ? 'rgba(150,132,200,.6)' : 'rgba(232,224,252,.75)');
    cg.addColorStop(1, night ? 'rgba(110,94,164,.8)' : 'rgba(200,188,244,.9)');
    ctx.fillStyle = cg;
    ctx.fillRect(-20, H * 0.74, W + 40, H * 0.3);
    for (var cp = 0; cp < cloudPuffs.length; cp++) {
      var pu = cloudPuffs[cp];
      drawCloud(ctx, ((pu.x * W + Math.sin(t * 0.12 + cp) * 20 - px * W * 0.01) % (W + 60) + W + 60) % (W + 60) - 30, pu.y * H, W * 0.15 * pu.s, H * 0.07 * pu.s, night ? 'rgba(176,158,226,' + (pu.a * 0.8).toFixed(2) + ')' : 'rgba(247,242,255,' + pu.a.toFixed(2) + ')', night ? 'rgba(206,190,242,' + (pu.a * 0.9).toFixed(2) + ')' : 'rgba(255,255,255,' + (pu.a + 0.15).toFixed(2) + ')');
    }

    // Sol de nuages et flowers feeriques
    var gy = H * 0.82;
    var gg = ctx.createLinearGradient(0, gy, 0, H);
    if (night) {
      gg.addColorStop(0, '#8a7ac0');
      gg.addColorStop(0.5, '#6a5a9e');
      gg.addColorStop(1, '#4a3e78');
    } else {
      gg.addColorStop(0, '#e4dcfa');
      gg.addColorStop(0.5, '#c8bcf0');
      gg.addColorStop(1, '#9f92d2');
    }
    ctx.fillStyle = gg;
    ctx.beginPath();
    ctx.moveTo(-20, gy + H * 0.015);
    ctx.bezierCurveTo(W * 0.2, gy - H * 0.01, W * 0.42, gy + H * 0.02, W * 0.62, gy + H * 0.008);
    ctx.bezierCurveTo(W * 0.8, gy - H * 0.004, W * 0.93, gy + H * 0.016, W + 20, gy + H * 0.004);
    ctx.lineTo(W + 20, H + 4);
    ctx.lineTo(-20, H + 4);
    ctx.closePath();
    ctx.fill();
    // Petites fleurs lumineuses
    for (var ff = 0; ff < flowersFairy.length; ff++) {
      var fl = flowersFairy[ff];
      var fx = fl.x * W;
      var fy = fl.y * H;
      var tw = 0.5 + 0.5 * Math.sin(t * 1.8 + ff);
      ell(ctx, fx, fy, 3.4 * fl.s, 3.4 * fl.s, fl.c ? 'rgba(255,246,180,' + (0.4 + 0.4 * tw).toFixed(2) + ')' : 'rgba(200,240,255,' + (0.4 + 0.4 * tw).toFixed(2) + ')');
      ell(ctx, fx, fy - 4, 1.4, 4, 'rgba(120,160,150,.4)');
    }
  }

  function foreground(ctx, env, t) {
    var W = env.W, H = env.H;
    var px = env.panX || 0;
    var night = !!env.night;
    var shift = -px * W * 0.045;

    // Poussiere d'etoiles
    for (var i = 0; i < dust.length; i++) {
      var du = dust[i];
      var dx = ((du.x * W + Math.sin(t * 0.3 + du.p) * 16) % (W + 20) + W + 20) % (W + 20) - 10;
      var dy = du.y * H + Math.cos(t * 0.24 * du.v + du.p) * 10;
      var da = 0.3 + 0.5 * Math.max(0, Math.sin(t * 1.2 + du.p));
      ell(ctx, dx, dy, 2.2 * du.s, 2.2 * du.s, du.c ? 'rgba(255,246,200,' + da.toFixed(2) + ')' : 'rgba(200,240,255,' + da.toFixed(2) + ')');
      if (i % 4 === 0) SC.draw.glow(ctx, dx, dy, 10 * du.s, du.c ? '#ffe9a0' : '#b8e8ff', da * 0.3);
    }

    // Etoiles filantes
    for (var s = 0; s < 2; s++) {
      var k = ((t * 0.11 + s * 0.5) % 1);
      if (k > 0.28) continue;
      var kk = k / 0.28;
      var sx = W * (0.25 + s * 0.4) + kk * W * 0.22;
      var sy = H * (0.14 + s * 0.1) + kk * H * 0.12;
      var a = (1 - kk) * 0.8;
      ctx.strokeStyle = 'rgba(255,246,200,' + a.toFixed(2) + ')';
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(sx - W * 0.05, sy - H * 0.028);
      ctx.stroke();
      ell(ctx, sx, sy, 3, 3, 'rgba(255,252,230,' + a.toFixed(2) + ')');
    }

    ctx.save();
    ctx.translate(shift, 0);
    // Nuages doux dans les coins
    drawCloud(ctx, -W * 0.01, H + 10 + Math.sin(t * 0.5) * 4, W * 0.26, H * 0.16, night ? 'rgba(120,104,176,.85)' : 'rgba(230,222,252,.9)', night ? 'rgba(160,142,214,.88)' : 'rgba(247,242,255,.95)');
    drawCloud(ctx, W * 1.01, H + 10 + Math.cos(t * 0.5) * 4, W * 0.27, H * 0.17, night ? 'rgba(120,104,176,.85)' : 'rgba(230,222,252,.9)', night ? 'rgba(160,142,214,.88)' : 'rgba(247,242,255,.95)');
    // Pétales de lune
    for (var p = 0; p < 8; p++) {
      var px2 = ((p * 0.127 + t * 0.008 * (p % 2 ? 1 : -1)) % 1 + 1) % 1 * W;
      var py2 = (0.55 + ((p * 0.173) % 0.4) + Math.sin(t * 0.4 + p) * 0.014) * H;
      ell(ctx, px2, py2, 5, 2.6, p % 2 ? 'rgba(255,200,230,.55)' : 'rgba(255,246,210,.5)', t * 0.3 + p);
    }
    ctx.restore();

    // Voile scintillant
    var vg = ctx.createRadialGradient(W * 0.5, H * 0.42, 20, W * 0.5, H * 0.42, W * 0.75);
    vg.addColorStop(0, night ? 'rgba(200,170,255,.08)' : 'rgba(255,255,255,.14)');
    vg.addColorStop(0.7, 'rgba(200,170,255,0)');
    vg.addColorStop(1, night ? 'rgba(30,24,70,.3)' : 'rgba(70,60,130,.12)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, W, H);
  }

  SC.registerScene({
    id: 'imaginaire',
    name: 'Imaginaire',
    tagline: "Monde onirique au-dessus des nuages : îles flottantes, forêt de cristal, arcs-en-ciel pastel et créatures féeriques.",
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
      { x: 0.17, y: 0.56 },
      { x: 0.46, y: 0.53 },
      { x: 0.72, y: 0.56 },
      { x: 0.90, y: 0.52 }
    ],
    particles: [
      { type: 'motes', count: 30, seed: 2102, color: '#fff2b0', size: 2.6, opacity: 0.65, speed: 0.45 },
      { type: 'fireflies', count: 14, seed: 2104, color: '#c8f7ff', color2: '#fff6c8', size: 2.2, opacity: 0.55, speed: 0.4 },
      { type: 'petals', count: 8, seed: 2106, color: '#f7c0dc', color2: '#fff0f6', size: 4.4, opacity: 0.55, speed: 0.38 }
    ],
    animals: SC.imaginaireAnimals || []
  });
})(window.SC);
