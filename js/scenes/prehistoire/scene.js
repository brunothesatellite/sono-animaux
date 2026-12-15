(function (SC) {
  'use strict';
  var ell = SC.ell, rr = SC.rr, line = SC.line;

  var stars = (function () {
    var r = SC.rng(2301);
    return Array.from({ length: 36 }, function () {
      return { x: r(), y: 0.03 + r() * 0.36, s: 0.5 + r() * 1.0, p: r() * 6.28, v: 0.5 + r() * 1.2 };
    });
  })();

  var smokePuffs = (function () {
    var r = SC.rng(2303);
    return Array.from({ length: 8 }, function () { return r(); });
  })();

  var farFlyers = (function () {
    var r = SC.rng(2305);
    return Array.from({ length: 4 }, function () {
      return { x: 0.1 + r() * 0.8, y: 0.16 + r() * 0.16, s: 0.7 + r() * 0.6, p: r() * 6.28, v: 0.05 + r() * 0.05 };
    });
  })();

  var ripples = (function () {
    var r = SC.rng(2307);
    return Array.from({ length: 18 }, function () {
      return { x: r(), y: r(), l: 0.4 + r() * 0.8, p: r() * 6.28 };
    });
  })();

  var earthSpecks = (function () {
    var r = SC.rng(2311);
    return Array.from({ length: 26 }, function () {
      return { x: r(), y: 0.86 + r() * 0.13, s: 0.5 + r() * 0.9, c: r(), r: (r() - 0.5) * 1.4 };
    });
  })();

  function drawVolcano(ctx, x, baseY, w, h, t, night) {
    var rock = '#4f3f4a', rockD = '#3a2e3a', rockL = '#6f5a5a';
    var glowCol = night ? '#ff8a5a' : '#ffb060';
    ctx.save();
    ctx.translate(x, baseY);
    // Montagne volcanique
    ctx.fillStyle = rockD;
    ctx.beginPath();
    ctx.moveTo(-w * 0.5, 0);
    ctx.quadraticCurveTo(-w * 0.24, -h * 0.5, -w * 0.08, -h * 0.82);
    ctx.lineTo(w * 0.08, -h * 0.82);
    ctx.quadraticCurveTo(w * 0.26, -h * 0.5, w * 0.5, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = rock;
    ctx.beginPath();
    ctx.moveTo(-w * 0.46, 0);
    ctx.quadraticCurveTo(-w * 0.22, -h * 0.48, -w * 0.07, -h * 0.82);
    ctx.lineTo(0, -h * 0.78);
    ctx.lineTo(-w * 0.06, -h * 0.36);
    ctx.quadraticCurveTo(-w * 0.14, -h * 0.16, -w * 0.26, 0);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -w * 0.12, -h * 0.4, w * 0.1, h * 0.18, 'rgba(160,120,120,.28)', 0.25);
    ell(ctx, w * 0.2, -h * 0.24, w * 0.1, h * 0.12, rockL, -0.2);
    // Cratere lumineux
    ell(ctx, 0, -h * 0.82, w * 0.1, h * 0.035, '#2a1e24');
    SC.draw.glow(ctx, 0, -h * 0.84, w * 0.36, glowCol, 0.45);
    ell(ctx, 0, -h * 0.83, w * 0.07, h * 0.025, islandGlow(glowCol, night));
    // Coulées de lave
    ctx.strokeStyle = 'rgba(255,140,80,.75)';
    ctx.lineWidth = Math.max(3, w * 0.025);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-w * 0.04, -h * 0.8);
    ctx.quadraticCurveTo(-w * 0.14, -h * 0.56, -w * 0.1, -h * 0.36);
    ctx.quadraticCurveTo(-w * 0.16, -h * 0.22, -w * 0.22, -h * 0.12);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,200,110,.7)';
    ctx.lineWidth = Math.max(1.4, w * 0.01);
    ctx.beginPath();
    ctx.moveTo(-w * 0.035, -h * 0.8);
    ctx.quadraticCurveTo(-w * 0.13, -h * 0.56, -w * 0.09, -h * 0.36);
    ctx.stroke();
    listLava(ctx, -w * 0.22, -h * 0.12, w, h);

    // Panache de fumee et braises
    for (var i = 0; i < 9; i++) {
      var k = ((t * 0.07 + i * 0.11 + smokePuffs[i % smokePuffs.length] * 0.05) % 1);
      var sx = Math.sin(k * 5 + i * 1.3 + t * 0.4) * w * (0.06 + k * 0.24) + k * w * 0.2;
      var sy = -h * 0.86 - k * h * 0.6;
      var sr = w * (0.07 + k * 0.16);
      var sc = night ? '120,90,120' : '110,88,96';
      ell(ctx, sx, sy, sr, sr * 0.78, 'rgba(' + sc + ',' + (0.34 * (1 - k)).toFixed(2) + ')');
      ell(ctx, sx - sr * 0.24, sy - sr * 0.2, sr * 0.5, sr * 0.4, 'rgba(230,170,140,' + (0.2 * (1 - k)).toFixed(2) + ')');
    }
    for (var e = 0; e < 5; e++) {
      var ke = ((t * 0.22 + e * 0.2) % 1);
      ell(ctx, Math.sin(ke * 6 + e) * w * 0.12, -h * 0.86 - ke * h * 0.3, 2.4 * (1 - ke * 0.4), 2.4 * (1 - ke * 0.4), 'rgba(255,180,100,' + (0.7 * (1 - ke)).toFixed(2) + ')');
    }
    ctx.restore();
  }

  function islandGlow(col, night) {
    return night ? '#ff9a6a' : '#f7c06a';
  }

  function listLava(ctx, x, y, w, h) {
    // Petits eclats de lave au pied du volcan
    ell(ctx, x + w * 0.06, y + h * 0.04, w * 0.04, h * 0.012, 'rgba(255,160,90,.7)');
    ell(ctx, x - w * 0.04, y - h * 0.02, w * 0.025, h * 0.008, 'rgba(255,200,120,.6)');
  }

  function drawDistantRidge(ctx, W, H, night) {
    var col = night ? '#2f2a48' : '#5a4458';
    var colD = night ? '#24203a' : '#463648';
    ctx.fillStyle = colD;
    ctx.beginPath();
    ctx.moveTo(-20, H * 0.78);
    ctx.lineTo(W * 0.08, H * 0.6);
    ctx.lineTo(W * 0.16, H * 0.66);
    ctx.lineTo(W * 0.26, H * 0.54);
    ctx.lineTo(W * 0.36, H * 0.66);
    ctx.lineTo(W * 0.46, H * 0.6);
    ctx.lineTo(W * 0.56, H * 0.7);
    ctx.lineTo(W * 0.66, H * 0.62);
    ctx.lineTo(W * 0.78, H * 0.72);
    ctx.lineTo(W * 0.9, H * 0.64);
    ctx.lineTo(W + 20, H * 0.76);
    ctx.lineTo(W + 20, H * 0.86);
    ctx.lineTo(-20, H * 0.86);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(-20, H * 0.8);
    ctx.lineTo(W * 0.12, H * 0.68);
    ctx.lineTo(W * 0.22, H * 0.74);
    ctx.lineTo(W * 0.34, H * 0.64);
    ctx.lineTo(W * 0.44, H * 0.74);
    ctx.lineTo(W * 0.58, H * 0.7);
    ctx.lineTo(W * 0.72, H * 0.78);
    ctx.lineTo(W * 0.86, H * 0.7);
    ctx.lineTo(W + 20, H * 0.8);
    ctx.lineTo(W + 20, H * 0.86);
    ctx.lineTo(-20, H * 0.86);
    ctx.closePath();
    ctx.fill();
  }

  function drawTreeFern(ctx, x, baseY, w, h, t, seed) {
    var trunk = '#5a4030', trunkD = '#3f2c22', leaf = '#4f8a3e', leafD = '#3a6a2e', leafL = '#8fc05a';
    var sway = Math.sin(t * 0.9 + (seed || 0)) * 4;
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 3, w * 0.34, w * 0.05, 'rgba(30,20,26,.28)');
    // Tronc legerement incline
    ctx.strokeStyle = trunkD;
    ctx.lineWidth = Math.max(7, w * 0.1);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-w * 0.08, -h * 0.4, sway * 0.4, -h * 0.68);
    ctx.stroke();
    ctx.strokeStyle = trunk;
    ctx.lineWidth = Math.max(4, w * 0.06);
    ctx.beginPath();
    ctx.moveTo(-w * 0.01, -1);
    ctx.quadraticCurveTo(-w * 0.09, -h * 0.4, sway * 0.4 - w * 0.01, -h * 0.67);
    ctx.stroke();
    // Anneaux du tronc
    ctx.strokeStyle = 'rgba(40,26,18,.35)';
    ctx.lineWidth = 1.6;
    for (var r = 0; r < 4; r++) {
      var ry = -h * (0.14 + r * 0.14);
      ctx.beginPath();
      ctx.moveTo(-w * 0.07, ry);
      ctx.lineTo(w * 0.06, ry + 2);
      ctx.stroke();
    }
    // Couronne de frondes
    var cx = sway * 0.4, cy = -h * 0.68;
    var fronds = [
      { a: -1.2, l: 0.34 }, { a: -0.7, l: 0.42 }, { a: -0.25, l: 0.44 },
      { a: 0.2, l: 0.42 }, { a: 0.65, l: 0.38 }, { a: 1.15, l: 0.3 }
    ];
    for (var f = 0; f < fronds.length; f++) {
      var fr = fronds[f];
      var ex = cx + Math.sin(fr.a) * w * fr.l + sway * 0.5;
      var ey = cy - Math.cos(fr.a) * h * fr.l * 0.62 + Math.abs(Math.sin(fr.a)) * h * 0.06;
      ctx.strokeStyle = f % 2 ? leafD : leaf;
      ctx.lineWidth = Math.max(3, w * 0.035);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.quadraticCurveTo(cx + Math.sin(fr.a) * w * fr.l * 0.5, cy - Math.cos(fr.a) * h * fr.l * 0.42 - 10, ex, ey);
      ctx.stroke();
      // Folioles le long de la fronde
      for (var l = 1; l <= 5; l++) {
        var k = l / 6;
        var lx = cx + (ex - cx) * k;
        var ly = cy + (ey - cy) * k - Math.sin(k * Math.PI) * h * 0.05;
        var ll = w * 0.055 * (1 - k * 0.4);
        ell(ctx, lx - ll, ly + 4, ll, 3.4, l % 2 ? leaf : leafL, -0.45);
        ell(ctx, lx + ll, ly + 4, ll, 3.4, l % 2 ? leafD : leaf, 0.45);
      }
    }
    // Petit coeur de fronde
    ell(ctx, cx, cy, w * 0.05, h * 0.03, leafL, 0.2);
    ctx.restore();
  }

  function drawCycad(ctx, x, baseY, w, h, seed) {
    var trunk = '#6a5038', trunkD = '#4f3a28', leaf = '#5a9a4a', leafD = '#3f7a36', leafL = '#98cc6a';
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 3, w * 0.36, w * 0.05, 'rgba(30,20,26,.28)');
    // Petit tronc bourru
    rr(ctx, -w * 0.1, -h * 0.4, w * 0.2, h * 0.4, 6, trunkD);
    rr(ctx, -w * 0.07, -h * 0.38, w * 0.13, h * 0.38, 6, trunk);
    ctx.strokeStyle = 'rgba(40,26,16,.4)';
    ctx.lineWidth = 1.6;
    for (var r = 0; r < 4; r++) {
      ctx.beginPath();
      ctx.moveTo(-w * 0.09, -h * (0.08 + r * 0.08));
      ctx.lineTo(w * 0.09, -h * (0.06 + r * 0.08));
      ctx.stroke();
    }
    // Couronne de feuilles rigides
    var fronds = [
      { a: -1.15, l: 0.4 }, { a: -0.7, l: 0.46 }, { a: -0.22, l: 0.48 },
      { a: 0.22, l: 0.48 }, { a: 0.7, l: 0.46 }, { a: 1.15, l: 0.4 }
    ];
    for (var f = 0; f < fronds.length; f++) {
      var fr = fronds[f];
      var ex = Math.sin(fr.a) * w * fr.l;
      var ey = -h * 0.42 - Math.cos(fr.a) * h * fr.l * 0.6;
      ctx.strokeStyle = f % 2 ? leafD : leaf;
      ctx.lineWidth = Math.max(4, w * 0.05);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, -h * 0.4);
      ctx.quadraticCurveTo(ex * 0.6, ey - 6, ex, ey);
      ctx.stroke();
      ell(ctx, ex, ey, w * 0.045, 3.4, leafL, fr.a);
    }
    ell(ctx, 0, -h * 0.42, w * 0.09, h * 0.045, '#b8a06a');
    ell(ctx, 0, -h * 0.44, w * 0.06, h * 0.03, '#d9c07a');
    ctx.restore();
  }

  function drawFern(ctx, x, baseY, w, h, t, seed) {
    var leaf = '#4f8a3e', leafD = '#3a6a2e', leafL = '#7fb04a';
    var sway = Math.sin(t * 1.0 + (seed || 0)) * 3;
    ctx.save();
    ctx.translate(x, baseY);
    for (var f = 0; f < 5; f++) {
      var a = -0.9 + f * 0.45;
      var ex = Math.sin(a) * w * 0.46 + sway;
      var ey = -Math.cos(a) * h * 0.78;
      ctx.strokeStyle = f % 2 ? leafD : leaf;
      ctx.lineWidth = Math.max(2.6, w * 0.04);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(ex * 0.5, ey * 0.55, ex, ey);
      ctx.stroke();
      for (var l = 1; l <= 4; l++) {
        var k = l / 5;
        var lx = ex * k;
        var ly = ey * k;
        var ll = w * 0.1 * (1 - k * 0.4);
        ell(ctx, lx - ll, ly + 3, ll, 3.2, l % 2 ? leaf : leafL, -0.5);
        ell(ctx, lx + ll, ly + 3, ll, 3.2, l % 2 ? leafD : leaf, 0.5);
      }
    }
    ctx.restore();
  }

  function drawBasaltRock(ctx, x, baseY, w, h, seed) {
    var c1 = seed % 2 ? '#5a4a52' : '#4f424a', c2 = '#3a3038', c3 = '#7a6a70';
    var warm = seed % 3 === 0;
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 3, w * 0.48, w * 0.06, 'rgba(30,20,26,.3)');
    ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.moveTo(-w * 0.46, 0);
    ctx.lineTo(-w * 0.36, -h * 0.5);
    ctx.lineTo(-w * 0.12, -h * 0.84);
    ctx.lineTo(w * 0.1, -h * 0.7);
    ctx.lineTo(w * 0.32, -h * 0.46);
    ctx.lineTo(w * 0.46, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = c1;
    ctx.beginPath();
    ctx.moveTo(-w * 0.34, 0);
    ctx.lineTo(-w * 0.28, -h * 0.42);
    ctx.lineTo(-w * 0.1, -h * 0.8);
    ctx.lineTo(w * 0.02, -h * 0.46);
    ctx.lineTo(-w * 0.1, 0);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -w * 0.1, -h * 0.6, w * 0.14, h * 0.12, c3, -0.3);
    ell(ctx, w * 0.2, -h * 0.3, w * 0.12, h * 0.1, c3, 0.2);
    // Petite fissure chaude
    if (warm) {
      ctx.strokeStyle = 'rgba(255,140,80,.55)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-w * 0.2, -h * 0.1);
      ctx.lineTo(-w * 0.08, -h * 0.3);
      ctx.lineTo(-w * 0.16, -h * 0.46);
      ctx.stroke();
      SC.draw.glow(ctx, -w * 0.14, -h * 0.26, w * 0.2, '#ff9a5a', 0.25);
    }
    // Fougere accrochee
    ell(ctx, w * 0.26, -h * 0.5, w * 0.12, h * 0.05, '#4f8a3e', 0.5);
    ctx.restore();
  }

  function drawFossilTrunk(ctx, x, baseY, w, h, seed) {
    var stone = '#9a8a78', stoneD = '#7a6a5a', stoneL = '#c0b09a';
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 3, w * 0.32, w * 0.05, 'rgba(30,20,26,.3)');
    rr(ctx, -w * 0.16, -h * 0.7, w * 0.32, h * 0.7, 8, stoneD);
    rr(ctx, -w * 0.12, -h * 0.68, w * 0.24, h * 0.68, 8, stone);
    ell(ctx, -w * 0.06, -h * 0.36, w * 0.05, h * 0.3, 'rgba(240,230,210,.35)');
    ctx.strokeStyle = 'rgba(80,66,52,.4)';
    ctx.lineWidth = 2;
    for (var i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(-w * 0.1 + i * w * 0.06, -h * 0.64);
      ctx.quadraticCurveTo(-w * 0.08 + i * w * 0.06, -h * 0.34, -w * 0.1 + i * w * 0.06, -h * 0.04);
      ctx.stroke();
    }
    // Section circulaire en haut avec spirale de bois fossilise
    ell(ctx, 0, -h * 0.7, w * 0.14, h * 0.06, stoneL);
    ell(ctx, 0, -h * 0.7, w * 0.09, h * 0.04, stoneD);
    ell(ctx, 0, -h * 0.7, w * 0.04, h * 0.02, stoneL);
    // Petite branche cassee
    ctx.strokeStyle = stoneD;
    ctx.lineWidth = Math.max(4, w * 0.08);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(w * 0.1, -h * 0.46);
    ctx.lineTo(w * 0.32, -h * 0.58);
    ctx.stroke();
    ctx.restore();
  }

  function drawAmmoniteRock(ctx, x, baseY, w, h, seed) {
    var stone = '#8a7a6a', stoneD = '#6a5c50', stoneL = '#b8a894', spiral = '#4f4438';
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 3, w * 0.44, w * 0.05, 'rgba(30,20,26,.3)');
    ell(ctx, 0, -h * 0.36, w * 0.4, h * 0.42, stoneD);
    ell(ctx, 0, -h * 0.4, w * 0.36, h * 0.38, stone);
    ell(ctx, -w * 0.12, -h * 0.54, w * 0.16, h * 0.1, stoneL, -0.2);
    // Spirale d'ammonite fossile
    ctx.strokeStyle = spiral;
    ctx.lineWidth = Math.max(2.4, w * 0.032);
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (var i = 0; i <= 30; i++) {
      var a = i * 0.34;
      var r = w * 0.24 * (1 - i / 38);
      var sx = Math.cos(a) * r;
      var sy = -h * 0.38 + Math.sin(a) * r * 0.8;
      if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
    }
    ctx.stroke();
    // Cloisonnements
    ctx.strokeStyle = 'rgba(80,68,56,.45)';
    ctx.lineWidth = 1.4;
    for (var c = 0; c < 6; c++) {
      var ca = c * 0.85 + 1.2;
      var cr = w * 0.2 * (1 - c * 0.1);
      ctx.beginPath();
      ctx.moveTo(Math.cos(ca) * cr * 0.4, -h * 0.38 + Math.sin(ca) * cr * 0.34);
      ctx.lineTo(Math.cos(ca) * cr, -h * 0.38 + Math.sin(ca) * cr * 0.8);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawNest(ctx, x, baseY, w, h, t) {
    var twig = '#7a5a3c', twigD = '#5a4030', egg = '#f2ead8', eggD = '#d9cdb8', spot = '#c9a87a';
    var baby = '#7fa355', babyD = '#4f6e36', babyL = '#a8cc70', cream = '#f2ead0', dark = '#2f2a1e';
    var peek = Math.max(0, Math.sin(t * 0.9 + 0.3));
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 3, w * 0.46, w * 0.06, 'rgba(30,20,26,.3)');
    // Nid de branches
    ell(ctx, 0, -h * 0.14, w * 0.42, h * 0.2, twigD);
    ell(ctx, 0, -h * 0.2, w * 0.36, h * 0.14, twig);
    ctx.strokeStyle = twig;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    for (var i = 0; i < 6; i++) {
      var a = -0.9 + i * 0.36;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * w * 0.36, -h * 0.12 + Math.sin(a) * h * 0.06);
      ctx.lineTo(Math.cos(a) * w * 0.48, -h * 0.2 + Math.sin(a) * h * 0.1);
      ctx.stroke();
    }
    function drawEgg(cx, cy, rot) {
      ell(ctx, cx, cy, w * 0.09, h * 0.17, egg, rot);
      ell(ctx, cx - w * 0.02, cy - h * 0.05, w * 0.035, h * 0.06, '#fffdf6', -0.2);
      ell(ctx, cx + w * 0.02, cy + h * 0.03, w * 0.02, w * 0.016, spot);
      ell(ctx, cx - w * 0.03, cy + h * 0.06, w * 0.016, w * 0.013, spot);
    }
    // Oeufs lateraux
    drawEgg(-w * 0.16, -h * 0.34, -0.15);
    drawEgg(w * 0.16, -h * 0.34, 0.15);

    // Bebe T-Rex qui sort de l'oeuf central
    var midX = 0, midY = -h * 0.38;
    var topY = midY - h * 0.17;
    var lift = h * 0.24 * peek;
    var hx = midX + w * 0.005 + Math.sin(t * 1.5) * w * 0.005;
    var hy = topY + h * 0.14 - lift;
    ctx.save();
    // Le bébé n'apparaît qu'au-dessus du bord de l'oeuf
    ctx.beginPath();
    ctx.rect(-w * 0.3, -h * 1.2, w * 0.6, (topY + h * 0.02) + h * 1.2);
    ctx.clip();
    // Petites pointes sur la nuque
    ctx.fillStyle = babyD;
    for (var sp = 0; sp < 3; sp++) {
      var sx = hx - w * 0.08 + sp * w * 0.035;
      var sy = hy - h * 0.095 + sp * h * 0.012;
      ctx.beginPath();
      ctx.moveTo(sx - w * 0.018, sy + h * 0.055);
      ctx.lineTo(sx - w * 0.005, sy - h * 0.022);
      ctx.lineTo(sx + w * 0.03, sy + h * 0.04);
      ctx.closePath();
      ctx.fill();
    }
    // Cou
    ell(ctx, hx - w * 0.015, hy + h * 0.115, w * 0.075, h * 0.14, babyD);
    ell(ctx, hx - w * 0.01, hy + h * 0.115, w * 0.058, h * 0.12, baby);
    // Tête avec contour contrasté
    ell(ctx, hx, hy, w * 0.125, h * 0.135, babyD);
    ell(ctx, hx, hy, w * 0.112, h * 0.122, baby);
    // Museau arrondi
    ell(ctx, hx + w * 0.07, hy + h * 0.032, w * 0.095, h * 0.082, babyD);
    ell(ctx, hx + w * 0.07, hy + h * 0.032, w * 0.083, h * 0.07, baby);
    // Dessous du museau clair
    ell(ctx, hx + w * 0.082, hy + h * 0.058, w * 0.058, h * 0.038, cream);
    // Narine
    ell(ctx, hx + w * 0.13, hy + h * 0.018, w * 0.013, h * 0.012, dark);
    // Grand oeil vif
    ell(ctx, hx + w * 0.02, hy - h * 0.02, w * 0.042, h * 0.05, '#fffdf4');
    ell(ctx, hx + w * 0.028, hy - h * 0.02, w * 0.024, h * 0.03, dark);
    ell(ctx, hx + w * 0.022, hy - h * 0.034, w * 0.01, h * 0.012, '#fff');
    // Sourire
    ctx.strokeStyle = dark;
    ctx.lineWidth = Math.max(1.3, w * 0.008);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx + w * 0.15, hy + h * 0.052);
    ctx.quadraticCurveTo(hx + w * 0.085, hy + h * 0.09, hx + w * 0.02, hy + h * 0.074);
    ctx.stroke();
    // Petite dent
    ell(ctx, hx + w * 0.105, hy + h * 0.068, w * 0.012, h * 0.016, '#fffdf4');
    // Joue
    ell(ctx, hx - w * 0.03, hy + h * 0.048, w * 0.03, h * 0.02, 'rgba(232,150,140,.5)');
    // Petits reflets sur la tête
    ell(ctx, hx - w * 0.04, hy - h * 0.07, w * 0.035, h * 0.018, babyL, -0.3);
    ctx.restore();

    // Oeuf central dessiné par-dessus le bas du bébé
    drawEgg(midX, midY, 0);
    // Fissures sur l'oeuf central
    ctx.strokeStyle = 'rgba(145,125,95,.55)';
    ctx.lineWidth = Math.max(1, w * 0.006);
    ctx.beginPath();
    ctx.moveTo(-w * 0.06, topY + h * 0.055);
    ctx.lineTo(-w * 0.075, topY + h * 0.095);
    ctx.lineTo(-w * 0.048, topY + h * 0.12);
    ctx.moveTo(w * 0.055, topY + h * 0.06);
    ctx.lineTo(w * 0.07, topY + h * 0.1);
    ctx.lineTo(w * 0.045, topY + h * 0.13);
    ctx.stroke();
    ctx.restore();
  }

  function drawHorsetail(ctx, x, baseY, w, h, t, seed) {
    var col = '#6a9a5a', colD = '#4f7a44', colL = '#98c07a';
    var sway = Math.sin(t * 1.1 + (seed || 0)) * 3;
    ctx.save();
    ctx.translate(x, baseY);
    for (var i = 0; i < 5; i++) {
      var k = (i - 2) / 2;
      var gh = h * (0.65 + 0.35 * Math.cos(k * 1.2));
      ctx.strokeStyle = i % 2 ? col : colD;
      ctx.lineWidth = Math.max(3, w * 0.07);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(k * w * 0.16, 0);
      ctx.quadraticCurveTo(k * w * 0.2 + sway * 0.4, -gh * 0.5, k * w * 0.26 + sway, -gh);
      ctx.stroke();
      // Segments articules
      ctx.strokeStyle = colL;
      ctx.lineWidth = 1.8;
      for (var s = 1; s <= 5; s++) {
        var sy = -gh * (s / 6);
        ctx.beginPath();
        ctx.moveTo(k * w * 0.2 - 3, sy);
        ctx.lineTo(k * w * 0.2 + 3, sy);
        ctx.stroke();
      }
      ell(ctx, k * w * 0.26 + sway, -gh, w * 0.045, w * 0.09, '#9a8a5a');
    }
    ctx.restore();
  }

  function drawPrimitiveBush(ctx, x, baseY, w, h, seed) {
    var leaf = '#4f8a4a', leafD = '#3a6a3e', leafL = '#7fb06a', berry = '#d96a5a';
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 3, w * 0.42, w * 0.05, 'rgba(30,20,26,.28)');
    var blobs = [[-w * 0.22, -h * 0.3, 0.22, 0.28], [w * 0.2, -h * 0.28, 0.22, 0.26], [0, -h * 0.44, 0.26, 0.32], [-w * 0.06, -h * 0.24, 0.24, 0.22]];
    for (var i = 0; i < blobs.length; i++) {
      ell(ctx, blobs[i][0], blobs[i][1], w * blobs[i][2], h * blobs[i][3], i % 2 ? leaf : leafD);
    }
    ell(ctx, -w * 0.06, -h * 0.56, w * 0.14, h * 0.1, leafL, -0.2);
    for (var b = 0; b < 4; b++) {
      ell(ctx, -w * 0.16 + b * w * 0.12, -h * 0.42 - (b % 2) * h * 0.1, 3.4, 3, berry);
    }
    ctx.restore();
  }

  function drawLilyPad(ctx, x, baseY, w, h, t) {
    ctx.save();
    ctx.translate(x, baseY + Math.sin(t * 1.2 + x * 0.01) * 1.4);
    ell(ctx, 0, 0, w * 0.5, h * 0.3, '#4f8a5a');
    ell(ctx, -w * 0.1, -h * 0.05, w * 0.24, h * 0.14, 'rgba(160,210,150,.4)', -0.1);
    // Entaille
    ctx.fillStyle = 'rgba(63,150,150,.7)';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(w * 0.46, -h * 0.06);
    ctx.lineTo(w * 0.42, h * 0.14);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  var rowDecor = [
    [
      { kind: 'treefern', x: 0.06, s: 0.9 }, { kind: 'cycad', x: 0.24, s: 0.9 },
      { kind: 'treefern', x: 0.44, s: 0.8 }, { kind: 'cycad', x: 0.64, s: 0.95 },
      { kind: 'treefern', x: 0.86, s: 0.9 }
    ],
    [
      { kind: 'basalt', x: 0.05, s: 0.85 }, { kind: 'horsetail', x: 0.2, s: 0.9 },
      { kind: 'lily', x: 0.36, s: 0.9 }, { kind: 'basalt', x: 0.52, s: 0.75 },
      { kind: 'lily', x: 0.66, s: 1.0 }, { kind: 'horsetail', x: 0.8, s: 0.9 },
      { kind: 'ammonite', x: 0.96, s: 0.85 }
    ],
    [
      { kind: 'treefern', x: 0.04, s: 1.0 }, { kind: 'ammonite', x: 0.22, s: 1.0 },
      { kind: 'fossil', x: 0.38, s: 1.0 }, { kind: 'fern', x: 0.54, s: 1.0 },
      { kind: 'cycad', x: 0.7, s: 1.0 }, { kind: 'bush', x: 0.86, s: 0.95 },
      { kind: 'basalt', x: 1.02, s: 0.95 }
    ],
    [
      { kind: 'fern', x: 0.02, s: 1.0 }, { kind: 'basalt', x: 0.16, s: 1.0 },
      { kind: 'nest', x: 0.32, s: 1.0 }, { kind: 'fossil', x: 0.48, s: 0.95 },
      { kind: 'fern', x: 0.64, s: 1.0 }, { kind: 'ammonite', x: 0.8, s: 1.0 },
      { kind: 'bush', x: 0.96, s: 0.95 }
    ]
  ];

  function rowCover(ctx, env, t, rowIndex, row) {
    var W = env.W, H = env.H;
    var px = env.panX || 0;
    var panK = row.panK !== undefined ? row.panK : 0.012;
    var shift = -px * W * panK;
    var baseY = [0.79, 0.82, 0.9, 0.975][rowIndex] * H;
    var scales = [0.78, 0.86, 1.05, 1.2][rowIndex] || 1;
    var list = rowDecor[rowIndex] || [];
    for (var i = 0; i < list.length; i++) {
      var it = list[i];
      var x = W * (-0.04 + 1.08 * it.x) + shift;
      var s = it.s * scales;
      if (it.kind === 'treefern') {
        drawTreeFern(ctx, x, baseY, W * 0.15 * s, H * 0.32 * s, t, i + rowIndex);
      } else if (it.kind === 'cycad') {
        drawCycad(ctx, x, baseY, W * 0.12 * s, H * 0.2 * s, i + rowIndex);
      } else if (it.kind === 'fern') {
        drawFern(ctx, x, baseY, W * 0.13 * s, H * 0.17 * s, t, i + rowIndex);
      } else if (it.kind === 'bush') {
        drawPrimitiveBush(ctx, x, baseY, W * 0.13 * s, H * 0.11 * s, i + rowIndex);
      } else if (it.kind === 'basalt') {
        drawBasaltRock(ctx, x, baseY, W * 0.14 * s, H * 0.12 * s, i + rowIndex);
      } else if (it.kind === 'fossil') {
        drawFossilTrunk(ctx, x, baseY, W * 0.1 * s, H * 0.2 * s, i + rowIndex);
      } else if (it.kind === 'ammonite') {
        drawAmmoniteRock(ctx, x, baseY, W * 0.12 * s, H * 0.1 * s, i + rowIndex);
      } else if (it.kind === 'nest') {
        drawNest(ctx, x, baseY, W * 0.13 * s, H * 0.11 * s, t);
      } else if (it.kind === 'horsetail') {
        drawHorsetail(ctx, x, baseY, W * 0.08 * s, H * 0.15 * s, t, i + rowIndex);
      } else if (it.kind === 'lily') {
        drawLilyPad(ctx, x, baseY, W * 0.09 * s, H * 0.03 * s, t);
      }
    }
  }

  function drawLagoon(ctx, W, H, t, night) {
    var top = H * 0.735;
    var bottom = H * 0.855;
    var g = ctx.createLinearGradient(0, top, 0, bottom);
    if (night) {
      g.addColorStop(0, '#2f5a6a');
      g.addColorStop(0.5, '#244858');
      g.addColorStop(1, '#1a3644');
    } else {
      g.addColorStop(0, '#6ab0a8');
      g.addColorStop(0.5, '#4a94a0');
      g.addColorStop(1, '#357a8a');
    }
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-20, top + H * 0.012);
    ctx.bezierCurveTo(W * 0.22, top - H * 0.006, W * 0.44, top + H * 0.016, W * 0.66, top + H * 0.004);
    ctx.bezierCurveTo(W * 0.82, top - H * 0.004, W * 0.94, top + H * 0.012, W + 20, top + H * 0.002);
    ctx.lineTo(W + 20, bottom + H * 0.014);
    ctx.bezierCurveTo(W * 0.78, bottom + H * 0.004, W * 0.56, bottom + H * 0.02, W * 0.34, bottom + H * 0.008);
    ctx.bezierCurveTo(W * 0.16, bottom - H * 0.004, W * 0.04, bottom + H * 0.014, -20, bottom + H * 0.008);
    ctx.closePath();
    ctx.fill();
    // Reflets du volcan
    var rg = ctx.createRadialGradient(W * 0.76, top + H * 0.04, 4, W * 0.76, top + H * 0.04, W * 0.2);
    rg.addColorStop(0, night ? 'rgba(255,140,90,.3)' : 'rgba(255,190,130,.32)');
    rg.addColorStop(1, 'rgba(255,190,130,0)');
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, top, W, bottom - top + 16);
    ctx.clip();
    ctx.fillStyle = rg;
    ctx.fillRect(0, top, W, bottom - top + 16);
    // Lignes de courant
    for (var i = 0; i < ripples.length; i++) {
      var rp = ripples[i];
      var rx = ((rp.x + t * 0.012) % 1) * W;
      var ry = top + H * 0.02 + rp.y * (bottom - top);
      var rl = 16 * rp.l;
      ell(ctx, rx, ry, rl, 1.8, i % 3 === 0 ? 'rgba(255,240,210,.45)' : 'rgba(210,245,240,.3)');
      if (i % 4 === 0) {
        ctx.strokeStyle = 'rgba(220,250,245,.25)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.ellipse(rx, ry, rl * 1.6, 4, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    // Petites vapeurs d'eau
    for (var s = 0; s < 4; s++) {
      var k = ((t * 0.1 + s * 0.25) % 1);
      ell(ctx, W * (0.16 + s * 0.22) + Math.sin(k * 5 + s) * 20, top - k * H * 0.06, 26 * (1 - k * 0.4), 8 * (1 - k * 0.4), 'rgba(240,250,250,' + (0.22 * (1 - k)).toFixed(2) + ')');
    }
    ctx.restore();
    // Roseaux primitifs sur la rive
    var r = SC.rng(2313);
    for (var re = 0; re < 12; re++) {
      var rex = W * (0.04 + re * 0.083);
      var rey = top + H * 0.016 + Math.sin(re * 1.7) * 4;
      for (var b = 0; b < 3; b++) {
        line(ctx, rex + b * 3, rey, rex + (b - 1) * 5 + Math.sin(t * 1.2 + re + b) * 2, rey - 18 * (0.6 + r() * 0.5), b % 2 ? '#4f7a44' : '#6a9a5a', 2.4);
      }
    }
  }

  function backdrop(ctx, env, t) {
    var W = env.W, H = env.H;
    var px = env.panX || 0;
    var night = !!env.night;

    // Ciel de vallee volcanique (jour rougeoyant / nuit)
    var sky = ctx.createLinearGradient(0, 0, 0, H * 0.78);
    if (night) {
      sky.addColorStop(0, '#191b3e');
      sky.addColorStop(0.35, '#33295a');
      sky.addColorStop(0.65, '#63355a');
      sky.addColorStop(0.88, '#a84e4a');
      sky.addColorStop(1, '#d97a52');
    } else {
      sky.addColorStop(0, '#5a5a9a');
      sky.addColorStop(0.28, '#9a6a8a');
      sky.addColorStop(0.55, '#d97a6a');
      sky.addColorStop(0.8, '#f2a05a');
      sky.addColorStop(1, '#f7cc7a');
    }
    ctx.fillStyle = sky;
    ctx.fillRect(-20, 0, W + 40, H * 0.82);
    // Etoiles en nuit
    if (night) {
      for (var i = 0; i < stars.length; i++) {
        var st = stars[i];
        var a = 0.35 + 0.55 * Math.max(0, Math.sin(t * st.v + st.p));
        ell(ctx, st.x * W, st.y * H, 1.6 * st.s, 1.6 * st.s, 'rgba(255,244,220,' + a.toFixed(2) + ')');
      }
    }
    // Soleil rouge bas
    var sx = W * 0.2, sy = H * (night ? 0.42 : 0.34);
    SC.draw.glow(ctx, sx, sy, W * 0.13, night ? '#ff7a5a' : '#ffe0a0', 0.55);
    ell(ctx, sx, sy, W * 0.055, W * 0.055, night ? '#ff8a6a' : '#ffeab0');
    ell(ctx, sx - W * 0.012, sy - W * 0.012, W * 0.024, W * 0.024, 'rgba(255,255,240,.55)');

    // Montagnes lointaines
    ctx.save();
    ctx.translate(-px * W * 0.004, 0);
    drawDistantRidge(ctx, W, H, night);
    ctx.restore();

    // Petits pterosaures lointains
    for (var e = 0; e < farFlyers.length; e++) {
      var fe = farFlyers[e];
      var ex = ((fe.x + t * fe.v * 0.01) % 1.1) * W - W * 0.05;
      var ey = fe.y * H + Math.sin(t * 0.5 + fe.p) * 6;
      var flap = Math.sin(t * 2.4 + fe.p) * 2.4;
      ctx.strokeStyle = 'rgba(60,40,60,.55)';
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(ex - 13 * fe.s, ey + flap);
      ctx.quadraticCurveTo(ex - 5 * fe.s, ey - 4 * fe.s, ex, ey);
      ctx.quadraticCurveTo(ex + 5 * fe.s, ey - 4 * fe.s, ex + 13 * fe.s, ey + flap);
      ctx.stroke();
    }

    // Grand volcan
    ctx.save();
    ctx.translate(-px * W * 0.009, 0);
    drawVolcano(ctx, W * 0.76, H * 0.8, W * 0.36, H * 0.48, t, night);
    ctx.restore();

    // Fougeres arborescentes et cycas lointains
    ctx.save();
    ctx.translate(-px * W * 0.007, 0);
    var r = SC.rng(2315);
    for (var p = 0; p < 8; p++) {
      var px2 = p * W * 0.13 - W * 0.02;
      var ph = H * (0.2 + r() * 0.08);
      if (p % 3 === 0) drawCycad(ctx, px2, H * 0.79, W * 0.09, H * 0.13, p);
      else drawTreeFern(ctx, px2, H * 0.79, W * 0.1, ph, t, p);
    }
    ctx.restore();

    // Lagon chaud
    drawLagoon(ctx, W, H, t, night);

    // Rive et terre volcanique
    var gy = H * 0.855;
    var gg = ctx.createLinearGradient(0, gy, 0, H);
    if (night) {
      gg.addColorStop(0, '#4a3a3e');
      gg.addColorStop(0.4, '#352a30');
      gg.addColorStop(1, '#1f1a22');
    } else {
      gg.addColorStop(0, '#7a6a4a');
      gg.addColorStop(0.4, '#5f5038');
      gg.addColorStop(1, '#3f3428');
    }
    ctx.fillStyle = gg;
    ctx.beginPath();
    ctx.moveTo(-20, gy + H * 0.012);
    ctx.bezierCurveTo(W * 0.22, gy - H * 0.008, W * 0.44, gy + H * 0.016, W * 0.66, gy + H * 0.006);
    ctx.bezierCurveTo(W * 0.82, gy - H * 0.002, W * 0.94, gy + H * 0.012, W + 20, gy + H * 0.004);
    ctx.lineTo(W + 20, H + 4);
    ctx.lineTo(-20, H + 4);
    ctx.closePath();
    ctx.fill();
    // Touffes d'herbe primitive et petits cailloux
    for (var g = 0; g < 12; g++) {
      ell(ctx, (g * 0.095 + 0.02) * W, H * (0.89 + (g % 3) * 0.035), W * 0.07, H * 0.018, night ? 'rgba(70,80,50,.45)' : 'rgba(120,130,70,.4)');
    }
    for (var s = 0; s < earthSpecks.length; s++) {
      var sp = earthSpecks[s];
      var gx = sp.x * W;
      var gyy = sp.y * H;
      if (gyy > H + 6) continue;
      if (sp.c < 0.4) {
        ell(ctx, gx, gyy, 8 * sp.s, 3.4 * sp.s, 'rgba(140,110,80,.4)', sp.r);
      } else if (sp.c < 0.75) {
        ell(ctx, gx, gyy, 5 * sp.s, 2.4 * sp.s, 'rgba(90,80,70,.45)', sp.r);
      } else {
        // Petite touffe
        line(ctx, gx, gyy, gx - 3 * sp.s, gyy - 9 * sp.s, 'rgba(110,140,70,.6)', 2);
        line(ctx, gx + 2, gyy, gx + 5 * sp.s, gyy - 8 * sp.s, 'rgba(90,120,60,.55)', 2);
      }
    }
    // Fissures rougeoyantes au loin
    ctx.strokeStyle = 'rgba(255,140,80,.25)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(W * 0.56, H * 0.9);
    ctx.quadraticCurveTo(W * 0.62, H * 0.888, W * 0.68, H * 0.906);
    ctx.moveTo(W * 0.34, H * 0.93);
    ctx.quadraticCurveTo(W * 0.38, H * 0.92, W * 0.42, H * 0.936);
    ctx.stroke();

    // Brume de chaleur
    var mist = ctx.createLinearGradient(0, H * 0.68, 0, H * 0.82);
    mist.addColorStop(0, 'rgba(255,200,160,0)');
    mist.addColorStop(0.5, night ? 'rgba(255,140,110,.1)' : 'rgba(255,210,170,.18)');
    mist.addColorStop(1, 'rgba(255,200,160,0)');
    ctx.fillStyle = mist;
    ctx.fillRect(-20, H * 0.68, W + 40, H * 0.16);
  }

  function foreground(ctx, env, t) {
    var W = env.W, H = env.H;
    var px = env.panX || 0;
    var night = !!env.night;
    var shift = -px * W * 0.045;

    // Braises et etincelles volcaniques
    for (var e = 0; e < 14; e++) {
      var k = ((t * 0.09 + e * 0.08) % 1);
      var ex = ((e * 0.077 + Math.sin(t * 0.5 + e * 1.7) * 0.03 - px * W * 0.01) % 1 + 1) % 1 * W;
      var ey = (0.82 - k * 0.72) * H;
      var ea = (1 - k) * (0.45 + 0.4 * Math.sin(t * 3 + e));
      if (ea > 0.05) {
        SC.draw.glow(ctx, ex, ey, 10 * (1 - k * 0.4), '#ffb060', ea * 0.4);
        ell(ctx, ex, ey, 2.4 * (1 - k * 0.4), 2.4 * (1 - k * 0.4), 'rgba(255,190,110,' + ea.toFixed(2) + ')');
      }
    }
    // Spores lumineuses
    for (var s = 0; s < 10; s++) {
      var sx = ((s * 0.093 + Math.sin(t * 0.3 + s * 1.4) * 0.02) % 1 + 1) % 1 * W;
      var sy = (0.55 + ((s * 0.137) % 0.36) + Math.sin(t * 0.6 + s) * 0.02) * H;
      var sa = 0.3 + 0.45 * Math.max(0, Math.sin(t * 1.4 + s * 1.2));
      ell(ctx, sx, sy, 2.2, 2.2, 'rgba(220,240,160,' + sa.toFixed(2) + ')');
    }

    ctx.save();
    ctx.translate(shift, 0);
    // Grandes fougeres sombres dans les coins
    drawFern(ctx, -W * 0.015, H + 14, W * 0.19, H * 0.3, t, 1);
    drawFern(ctx, W * 0.075, H + 12, W * 0.15, H * 0.22, t, 2);
    drawFern(ctx, W * 1.015, H + 14, W * 0.2, H * 0.31, t, 3);
    drawFern(ctx, W * 0.925, H + 12, W * 0.15, H * 0.23, t, 4);
    // Blocs de basalte sombres
    drawBasaltRock(ctx, -W * 0.005, H + 12, W * 0.15, H * 0.14, 7);
    drawBasaltRock(ctx, W * 1.005, H + 12, W * 0.16, H * 0.15, 8);
    // Feuilles mortes et petites plumes primitives
    for (var l = 0; l < 5; l++) {
      ell(ctx, W * (0.14 + l * 0.17), H * (0.955 + (l % 2) * 0.02), 11, 4.4, l % 2 ? 'rgba(160,90,50,.5)' : 'rgba(120,90,50,.45)', (l - 2) * 0.3);
    }
    ctx.restore();

    // Vignette chaude
    var vg = ctx.createLinearGradient(0, 0, 0, H);
    vg.addColorStop(0, night ? 'rgba(16,14,40,.18)' : 'rgba(50,30,60,.12)');
    vg.addColorStop(0.55, 'rgba(30,20,30,0)');
    vg.addColorStop(1, 'rgba(24,16,20,.42)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, W, H);
  }

  SC.registerScene({
    id: 'prehistoire',
    name: 'Préhistoire',
    tagline: "Vallée volcanique et lagon tiède : dinosaures, ptérosaures et reptiles marins sortent quand le calme s'installe.",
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
      { x: 0.2, y: 0.58 },
      { x: 0.46, y: 0.56 },
      { x: 0.66, y: 0.6 },
      { x: 0.86, y: 0.54 }
    ],
    particles: [
      { type: 'embers', count: 18, seed: 2302, color: '#ffb060', color2: '#ffe0a0', size: 2.2, opacity: 0.6, speed: 0.4 },
      { type: 'motes', count: 22, seed: 2304, color: '#ffe0a0', size: 2.2, opacity: 0.5, speed: 0.4 },
      { type: 'leaves', count: 6, seed: 2306, color: '#a8824a', color2: '#d9b06a', size: 4.4, opacity: 0.45, speed: 0.38 }
    ],
    animals: SC.prehistoireAnimals || []
  });
})(window.SC);
