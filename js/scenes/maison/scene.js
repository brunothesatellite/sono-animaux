(function (SC) {
  'use strict';
  var ell = SC.ell, rr = SC.rr, line = SC.line;

  var stars = (function () {
    var r = SC.rng(1701);
    return Array.from({ length: 44 }, function () {
      return { x: r(), y: 0.03 + r() * 0.42, s: 0.5 + r() * 1.1, p: r() * 6.28, v: 0.5 + r() * 1.2 };
    });
  })();

  var clouds = (function () {
    var r = SC.rng(1703);
    return Array.from({ length: 5 }, function () {
      return { x: r(), y: 0.14 + r() * 0.22, w: 0.18 + r() * 0.2, s: 0.6 + r() * 0.6, v: 0.02 + r() * 0.03 };
    });
  })();

  var hillsTrees = (function () {
    var r = SC.rng(1705);
    return Array.from({ length: 20 }, function () {
      return { x: r(), s: 0.6 + r() * 0.8, y: 0.02 + r() * 0.04 };
    });
  })();

  var smokeSeeds = (function () {
    var r = SC.rng(1707);
    return Array.from({ length: 8 }, function () { return r(); });
  })();

  var grassSeeds = (function () {
    var r = SC.rng(1711);
    return Array.from({ length: 26 }, function () {
      return { x: r(), y: 0.08 + r() * 0.16, s: 0.5 + r() * 1.0, c: r(), rot: (r() - 0.5) * 1.2 };
    });
  })();

  function drawStarField(ctx, W, H, t) {
    for (var i = 0; i < stars.length; i++) {
      var st = stars[i];
      var a = 0.35 + 0.55 * Math.max(0, Math.sin(t * st.v + st.p));
      ell(ctx, st.x * W, st.y * H, 1.6 * st.s, 1.6 * st.s, 'rgba(255,246,220,' + a.toFixed(2) + ')');
      if (i % 6 === 0) {
        ell(ctx, st.x * W, st.y * H, 1, 4.4 * st.s, 'rgba(255,246,220,' + (a * 0.6).toFixed(2) + ')');
        ell(ctx, st.x * W, st.y * H, 4.4 * st.s, 1, 'rgba(255,246,220,' + (a * 0.6).toFixed(2) + ')');
      }
    }
  }

  function drawClouds(ctx, W, H, t) {
    for (var i = 0; i < clouds.length; i++) {
      var c = clouds[i];
      var x = ((c.x + t * c.v * 0.01) % 1.2) * W - W * 0.1;
      var y = c.y * H;
      var w = c.w * W;
      var s = c.s;
      ctx.fillStyle = i % 2 ? 'rgba(180,140,170,.22)' : 'rgba(240,170,170,.2)';
      ell(ctx, x, y, w * 0.5, 12 * s, ctx.fillStyle);
      ell(ctx, x - w * 0.2, y + 5 * s, w * 0.28, 8 * s, ctx.fillStyle);
      ell(ctx, x + w * 0.22, y + 4 * s, w * 0.3, 9 * s, ctx.fillStyle);
      ell(ctx, x - w * 0.06, y - 6 * s, w * 0.24, 8 * s, 'rgba(255,190,170,.2)');
    }
  }

  function drawHills(ctx, W, H) {
    // Collines lointaines en deux couches
    ctx.fillStyle = '#4a4a6a';
    ctx.beginPath();
    ctx.moveTo(-20, H * 0.76);
    ctx.bezierCurveTo(W * 0.15, H * 0.63, W * 0.32, H * 0.7, W * 0.48, H * 0.68);
    ctx.bezierCurveTo(W * 0.66, H * 0.66, W * 0.82, H * 0.73, W + 20, H * 0.68);
    ctx.lineTo(W + 20, H * 0.86);
    ctx.lineTo(-20, H * 0.86);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#3a4258';
    ctx.beginPath();
    ctx.moveTo(-20, H * 0.79);
    ctx.bezierCurveTo(W * 0.2, H * 0.72, W * 0.38, H * 0.77, W * 0.55, H * 0.75);
    ctx.bezierCurveTo(W * 0.72, H * 0.73, W * 0.86, H * 0.78, W + 20, H * 0.75);
    ctx.lineTo(W + 20, H * 0.88);
    ctx.lineTo(-20, H * 0.88);
    ctx.closePath();
    ctx.fill();
    // Petits arbres sur la crete
    for (var i = 0; i < hillsTrees.length; i++) {
      var tr = hillsTrees[i];
      var tx = tr.x * W;
      var ty = H * (0.74 - tr.y);
      ell(ctx, tx, ty, 8 * tr.s, 16 * tr.s, '#323a50');
      ell(ctx, tx, ty + 8 * tr.s, 10 * tr.s, 8 * tr.s, '#2f364a');
    }
  }

  function drawHouse(ctx, x, baseY, w, h, t) {
    var wall = '#e8d4b8', wallD = '#cdb496', timber = '#6a4a3a', timberD = '#4f3528', roof = '#9a4a3e', roofD = '#7a3a32', roofL = '#c96a54';
    var winGlow = 0.75 + 0.25 * Math.sin(t * 1.6);
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 4, w * 0.56, w * 0.055, 'rgba(20,16,28,.35)');

    // Cheminée (derriere le toit)
    var chX = w * 0.26;
    rr(ctx, chX - w * 0.05, -h * 1.08, w * 0.1, h * 0.3, 2, '#b07a5a');
    rr(ctx, chX - w * 0.06, -h * 1.11, w * 0.12, h * 0.045, 2, '#8a5a46');
    rr(ctx, chX - w * 0.04, -h * 1.08, w * 0.025, h * 0.28, 1, 'rgba(255,200,160,.3)');
    // Volutes de fumee
    for (var s = 0; s < 7; s++) {
      var k = ((t * 0.09 + s * 0.14 + smokeSeeds[s % smokeSeeds.length] * 0.1) % 1);
      var sx = chX + Math.sin(k * 5 + s * 1.2 + t * 0.5) * w * (0.04 + k * 0.12);
      var sy = -h * 1.12 - k * h * 0.62;
      var sr = w * (0.025 + k * 0.07);
      ell(ctx, sx, sy, sr, sr * 0.8, 'rgba(200,180,200,' + (0.36 * (1 - k)).toFixed(2) + ')');
      ell(ctx, sx - sr * 0.24, sy - sr * 0.2, sr * 0.5, sr * 0.4, 'rgba(255,220,210,' + (0.22 * (1 - k)).toFixed(2) + ')');
    }

    // Corps de la maison
    rr(ctx, -w * 0.44, -h * 0.62, w * 0.88, h * 0.62, 3, wall);
    ell(ctx, -w * 0.16, -h * 0.46, w * 0.2, h * 0.34, 'rgba(255,245,225,.35)', -0.1);
    // Pierre de fondation
    rr(ctx, -w * 0.46, -h * 0.12, w * 0.92, h * 0.12, 2, '#8a8076');
    for (var st = 0; st < 7; st++) {
      ell(ctx, -w * 0.38 + st * w * 0.125, -h * 0.06, w * 0.05, h * 0.025, '#6f665e', 0.1);
    }
    // Colombages
    ctx.strokeStyle = timber;
    ctx.lineWidth = Math.max(4, w * 0.022);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-w * 0.44, -h * 0.34);
    ctx.lineTo(w * 0.44, -h * 0.34);
    ctx.moveTo(-w * 0.18, -h * 0.62);
    ctx.lineTo(-w * 0.18, -h * 0.12);
    ctx.moveTo(w * 0.12, -h * 0.62);
    ctx.lineTo(w * 0.12, -h * 0.12);
    ctx.moveTo(-w * 0.44, -h * 0.62);
    ctx.lineTo(-w * 0.18, -h * 0.34);
    ctx.moveTo(w * 0.44, -h * 0.62);
    ctx.lineTo(w * 0.12, -h * 0.34);
    ctx.stroke();
    ctx.strokeStyle = timberD;
    ctx.lineWidth = Math.max(2, w * 0.012);
    ctx.beginPath();
    ctx.moveTo(-w * 0.18, -h * 0.34);
    ctx.lineTo(w * 0.12, -h * 0.12);
    ctx.stroke();

    // Toit en tuiles
    ctx.fillStyle = roofD;
    ctx.beginPath();
    ctx.moveTo(-w * 0.52, -h * 0.6);
    ctx.lineTo(-w * 0.24, -h * 0.98);
    ctx.lineTo(w * 0.26, -h * 0.98);
    ctx.lineTo(w * 0.52, -h * 0.6);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = roof;
    ctx.beginPath();
    ctx.moveTo(-w * 0.48, -h * 0.62);
    ctx.lineTo(-w * 0.22, -h * 0.95);
    ctx.lineTo(w * 0.24, -h * 0.95);
    ctx.lineTo(w * 0.48, -h * 0.62);
    ctx.closePath();
    ctx.fill();
    // Tuiles
    ctx.strokeStyle = 'rgba(90,40,34,.45)';
    ctx.lineWidth = Math.max(1.4, w * 0.008);
    for (var r = 1; r <= 4; r++) {
      var ky = -h * (0.6 + r * 0.075);
      var half = w * (0.5 - r * 0.06);
      ctx.beginPath();
      ctx.moveTo(-half, ky);
      ctx.quadraticCurveTo(0, ky + h * 0.02, half, ky);
      ctx.stroke();
    }
    for (var c = -3; c <= 3; c++) {
      ctx.beginPath();
      ctx.moveTo(c * w * 0.11, -h * 0.95);
      ctx.lineTo(c * w * 0.15, -h * 0.6);
      ctx.stroke();
    }
    // Reflet chaud du toit
    ell(ctx, -w * 0.14, -h * 0.86, w * 0.2, h * 0.05, 'rgba(255,180,140,.3)', -0.35);
    // Bordure claire du toit
    ctx.strokeStyle = '#e8c8a8';
    ctx.lineWidth = Math.max(3, w * 0.016);
    ctx.beginPath();
    ctx.moveTo(-w * 0.52, -h * 0.6);
    ctx.lineTo(w * 0.52, -h * 0.6);
    ctx.stroke();

    // Lucarne
    var lx = -w * 0.08, ly = -h * 0.76;
    rr(ctx, lx - w * 0.07, ly - h * 0.07, w * 0.14, h * 0.14, 3, '#6a4a3a');
    rr(ctx, lx - w * 0.05, ly - h * 0.05, w * 0.1, h * 0.1, 2, '#ffd57a');
    ctx.fillStyle = '#ffd57a';
    ctx.beginPath();
    ctx.moveTo(lx - w * 0.08, ly - h * 0.07);
    ctx.lineTo(lx, ly - h * 0.16);
    ctx.lineTo(lx + w * 0.08, ly - h * 0.07);
    ctx.closePath();
    ctx.fill();
    ell(ctx, lx, ly, w * 0.022, h * 0.05, '#6a4a3a');
    ell(ctx, lx, ly, w * 0.05, h * 0.008, '#6a4a3a');

    // Fenetres chaudes
    var drawWindow = function (wx, wy, ww, wh) {
      SC.draw.glow(ctx, wx, wy, ww * 1.7 * winGlow, '#ffd57a', 0.45);
      rr(ctx, wx - ww / 2 - w * 0.014, wy - wh / 2 - h * 0.018, ww + w * 0.028, wh + h * 0.036, 3, timber);
      rr(ctx, wx - ww / 2, wy - wh / 2, ww, wh, 2, '#ffdf8a');
      ctx.strokeStyle = timber;
      ctx.lineWidth = Math.max(2, w * 0.012);
      ctx.beginPath();
      ctx.moveTo(wx, wy - wh / 2);
      ctx.lineTo(wx, wy + wh / 2);
      ctx.moveTo(wx - ww / 2, wy);
      ctx.lineTo(wx + ww / 2, wy);
      ctx.stroke();
      // Rideaux et reflet
      ell(ctx, wx - ww * 0.2, wy - wh * 0.2, ww * 0.2, wh * 0.16, 'rgba(255,250,220,.55)', -0.2);
      ell(ctx, wx + ww * 0.3, wy, ww * 0.16, wh * 0.3, 'rgba(232,150,90,.35)', 0.1);
      // Pot de fleurs sur le rebord
      rr(ctx, wx - ww * 0.3, wy + wh / 2 + h * 0.025, ww * 0.6, h * 0.025, 2, '#7a5a4a');
      ell(ctx, wx - ww * 0.18, wy + wh / 2 + h * 0.015, ww * 0.18, h * 0.02, '#6fae4a');
      ell(ctx, wx + ww * 0.16, wy + wh / 2 + h * 0.012, ww * 0.16, h * 0.018, '#e86a5a');
    };
    drawWindow(-w * 0.29, -h * 0.46, w * 0.16, h * 0.15);
    drawWindow(w * 0.27, -h * 0.46, w * 0.16, h * 0.15);

    // Porte d'entree
    var dx = 0, dy = -h * 0.06;
    rr(ctx, dx - w * 0.085, dy - h * 0.32, w * 0.17, h * 0.32, 4, timberD);
    rr(ctx, dx - w * 0.065, dy - h * 0.29, w * 0.13, h * 0.29, 3, '#7a523a');
    ctx.fillStyle = '#ffd57a';
    ctx.beginPath();
    ctx.moveTo(dx - w * 0.065, dy - h * 0.24);
    ctx.lineTo(dx, dy - h * 0.32);
    ctx.lineTo(dx + w * 0.065, dy - h * 0.24);
    ctx.closePath();
    ctx.fill();
    ell(ctx, dx, dy - h * 0.22, w * 0.022, h * 0.04, '#ffdf8a');
    ell(ctx, dx + w * 0.045, dy - h * 0.15, w * 0.012, w * 0.012, '#f2c84a');
    // Auvent et lanterne
    rr(ctx, dx - w * 0.11, dy - h * 0.35, w * 0.22, h * 0.025, 2, roofD);
    SC.draw.glow(ctx, -w * 0.1, dy - h * 0.28, w * 0.08 * winGlow, '#ffd57a', 0.4);
    rr(ctx, -w * 0.115, dy - h * 0.32, w * 0.034, h * 0.06, 2, '#ffd57a');
    rr(ctx, -w * 0.122, dy - h * 0.328, w * 0.048, h * 0.016, 2, '#4f3528');
    ell(ctx, -w * 0.098, dy - h * 0.29, w * 0.008, h * 0.02, '#fff2c0');
    // Petites marches
    rr(ctx, dx - w * 0.12, dy, w * 0.24, h * 0.035, 2, '#a89a8a');
    rr(ctx, dx - w * 0.15, dy + h * 0.035, w * 0.3, h * 0.035, 2, '#8a8076');
    ctx.restore();
  }

  function drawBarn(ctx, x, baseY, w, h, t) {
    var wood = '#7a4a3a', woodD = '#5a3528', woodL = '#9a6248', roof = '#6a5560', roofD = '#4f3f4a';
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 4, w * 0.54, w * 0.055, 'rgba(20,16,28,.3)');
    rr(ctx, -w * 0.45, -h * 0.62, w * 0.9, h * 0.62, 3, woodD);
    rr(ctx, -w * 0.42, -h * 0.58, w * 0.84, h * 0.58, 3, wood);
    // Planches
    ctx.strokeStyle = 'rgba(60,32,24,.4)';
    ctx.lineWidth = Math.max(1.4, w * 0.012);
    for (var i = 1; i < 6; i++) {
      ctx.beginPath();
      ctx.moveTo(-w * 0.42 + i * w * 0.14, -h * 0.58);
      ctx.lineTo(-w * 0.42 + i * w * 0.14, 0);
      ctx.stroke();
    }
    // Toit arrondi
    ctx.fillStyle = roofD;
    ctx.beginPath();
    ctx.moveTo(-w * 0.52, -h * 0.56);
    ctx.quadraticCurveTo(-w * 0.36, -h * 0.96, 0, -h * 1.0);
    ctx.quadraticCurveTo(w * 0.36, -h * 0.96, w * 0.52, -h * 0.56);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = roof;
    ctx.beginPath();
    ctx.moveTo(-w * 0.46, -h * 0.58);
    ctx.quadraticCurveTo(-w * 0.32, -h * 0.9, 0, -h * 0.94);
    ctx.quadraticCurveTo(w * 0.32, -h * 0.9, w * 0.46, -h * 0.58);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(40,28,40,.4)';
    ctx.lineWidth = Math.max(1.2, w * 0.01);
    for (var r = 0; r < 3; r++) {
      ctx.beginPath();
      ctx.moveTo(-w * (0.4 - r * 0.05), -h * (0.64 + r * 0.1));
      ctx.quadraticCurveTo(0, -h * (0.7 + r * 0.1), w * (0.4 - r * 0.05), -h * (0.64 + r * 0.1));
      ctx.stroke();
    }
    // Grande porte et fenetre du grenier
    rr(ctx, -w * 0.16, -h * 0.4, w * 0.32, h * 0.4, 2, woodD);
    ctx.strokeStyle = woodL;
    ctx.lineWidth = Math.max(3, w * 0.02);
    ctx.beginPath();
    ctx.moveTo(-w * 0.16, -h * 0.4);
    ctx.lineTo(w * 0.16, 0);
    ctx.moveTo(w * 0.16, -h * 0.4);
    ctx.lineTo(-w * 0.16, 0);
    ctx.moveTo(-w * 0.16, -h * 0.2);
    ctx.lineTo(w * 0.16, -h * 0.2);
    ctx.stroke();
    rr(ctx, -w * 0.08, -h * 0.75, w * 0.16, h * 0.12, 3, woodD);
    rr(ctx, -w * 0.06, -h * 0.73, w * 0.12, h * 0.08, 2, '#3a3a4a');
    ell(ctx, -w * 0.02, -h * 0.69, w * 0.025, h * 0.03, 'rgba(255,220,150,.35)');
    // Petite fenetre chaude

    // Paille devant la grange
    ell(ctx, w * 0.28, -h * 0.04, w * 0.14, h * 0.1, '#d9b45a');
    ell(ctx, w * 0.28, -h * 0.06, w * 0.12, h * 0.07, '#f2d076');
    ctx.restore();
  }

  function drawAppleTree(ctx, x, baseY, w, h, t) {
    var trunk = '#5a4030', trunkD = '#3f2c22', trunkL = '#7a5a44', leaf = '#3f4a3a', leafD = '#2f382e', leafL = '#5f6e4e', apple = '#d9483a';
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 4, w * 0.24, w * 0.05, 'rgba(20,16,28,.3)');
    // Racines et tronc tordu
    ctx.fillStyle = trunkD;
    ctx.beginPath();
    ctx.moveTo(-w * 0.16, 0);
    ctx.quadraticCurveTo(-w * 0.08, -h * 0.24, -w * 0.1, -h * 0.46);
    ctx.lineTo(w * 0.08, -h * 0.46);
    ctx.quadraticCurveTo(w * 0.1, -h * 0.22, w * 0.16, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = trunk;
    ctx.beginPath();
    ctx.moveTo(-w * 0.1, 0);
    ctx.quadraticCurveTo(-w * 0.04, -h * 0.24, -w * 0.07, -h * 0.46);
    ctx.lineTo(w * 0.05, -h * 0.46);
    ctx.quadraticCurveTo(w * 0.06, -h * 0.2, w * 0.1, 0);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -w * 0.02, -h * 0.16, w * 0.03, h * 0.14, 'rgba(180,140,110,.35)', 0.1);
    // Branches
    ctx.strokeStyle = trunk;
    ctx.lineWidth = Math.max(4, w * 0.035);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-w * 0.04, -h * 0.42);
    ctx.quadraticCurveTo(-w * 0.24, -h * 0.54, -w * 0.34, -h * 0.64);
    ctx.moveTo(w * 0.02, -h * 0.42);
    ctx.quadraticCurveTo(w * 0.22, -h * 0.52, w * 0.32, -h * 0.62);
    ctx.moveTo(0, -h * 0.44);
    ctx.quadraticCurveTo(-w * 0.06, -h * 0.62, 0, -h * 0.74);
    ctx.moveTo(-w * 0.2, -h * 0.56);
    ctx.quadraticCurveTo(-w * 0.14, -h * 0.66, -w * 0.12, -h * 0.74);
    ctx.moveTo(w * 0.2, -h * 0.54);
    ctx.quadraticCurveTo(w * 0.26, -h * 0.62, w * 0.2, -h * 0.72);
    ctx.stroke();
    // Feuillage en gros amas
    var clumps = [
      [-w * 0.3, -h * 0.68, w * 0.2, h * 0.13], [-w * 0.1, -h * 0.8, w * 0.24, h * 0.16],
      [w * 0.14, -h * 0.8, w * 0.24, h * 0.15], [w * 0.32, -h * 0.68, w * 0.2, h * 0.13],
      [0, -h * 0.92, w * 0.2, h * 0.12], [-w * 0.2, -h * 0.88, w * 0.16, h * 0.1],
      [w * 0.22, -h * 0.88, w * 0.16, h * 0.1], [0, -h * 0.7, w * 0.22, h * 0.12]
    ];
    for (var i = 0; i < clumps.length; i++) {
      var c = clumps[i];
      ell(ctx, c[0], c[1], c[2], c[3], i % 2 ? leaf : leafD);
    }
    for (var j = 0; j < 5; j++) {
      ell(ctx, -w * 0.24 + j * w * 0.12, -h * 0.88 - (j % 2) * h * 0.04, w * 0.1, h * 0.05, leafL, -0.2);
    }
    // Pommes rouges
    var apples = [[-w * 0.26, -h * 0.78], [-w * 0.08, -h * 0.88], [w * 0.12, -h * 0.82], [w * 0.28, -h * 0.74], [0, -h * 0.74], [-w * 0.16, -h * 0.68], [w * 0.2, -h * 0.68], [w * 0.04, -h * 0.94]];
    for (var a = 0; a < apples.length; a++) {
      var ap = apples[a];
      ell(ctx, ap[0], ap[1], w * 0.028, w * 0.03, apple);
      ell(ctx, ap[0] - w * 0.008, ap[1] - w * 0.008, w * 0.01, w * 0.01, 'rgba(255,220,200,.55)');
      line(ctx, ap[0], ap[1] - w * 0.028, ap[0] + w * 0.008, ap[1] - w * 0.044, '#5a4030', 1.6);
    }
    // Branche basse qui sert de perchoir
    ctx.strokeStyle = trunk;
    ctx.lineWidth = Math.max(4, w * 0.03);
    ctx.beginPath();
    ctx.moveTo(-w * 0.06, -h * 0.38);
    ctx.quadraticCurveTo(-w * 0.28, -h * 0.36, -w * 0.4, -h * 0.4);
    ctx.stroke();
    ctx.restore();
  }

  function drawHedge(ctx, x, baseY, w, h, seed) {
    var cols = ['#34402f', '#3f4a3a', '#4a5a44', '#2c382a'];
    ctx.save();
    ctx.translate(x, baseY);
    for (var i = 0; i < 6; i++) {
      var k = (i - 2.5) / 2.5;
      ell(ctx, k * w * 0.38, -h * (0.42 + (1 - Math.abs(k)) * 0.18), w * 0.16, h * 0.36, cols[(i + (seed || 0)) % 4]);
    }
    for (var j = 0; j < 4; j++) {
      ell(ctx, (j - 1.5) * w * 0.16, -h * 0.62, w * 0.09, h * 0.12, 'rgba(140,160,120,.3)', -0.2);
    }
    // Petites baies
    for (var b = 0; b < 5; b++) {
      ell(ctx, (b - 2) * w * 0.14 + w * 0.03, -h * 0.46 + (b % 2) * h * 0.08, 3, 3, b % 2 ? '#c94a5a' : '#e88a5a');
    }
    ctx.restore();
  }

  function drawBush(ctx, x, baseY, w, h, seed) {
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 2, w * 0.42, w * 0.05, 'rgba(20,16,28,.3)');
    ell(ctx, -w * 0.2, -h * 0.34, w * 0.22, h * 0.28, '#34402f');
    ell(ctx, w * 0.18, -h * 0.32, w * 0.22, h * 0.26, '#3f4a3a');
    ell(ctx, 0, -h * 0.46, w * 0.28, h * 0.34, '#4a5a44');
    ell(ctx, -w * 0.06, -h * 0.54, w * 0.14, h * 0.16, '#5f6e4e', -0.2);
    ell(ctx, w * 0.1, -h * 0.42, w * 0.1, h * 0.1, '#3a4a32', 0.2);
    for (var i = 0; i < 4; i++) {
      ell(ctx, -w * 0.16 + i * w * 0.1, -h * 0.36 - (i % 2) * h * 0.1, 3.4, 3, i % 2 ? '#d9485a' : '#e8a84a');
    }
    ctx.restore();
  }

  function drawStoneWall(ctx, x, baseY, w, h, seed) {
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 2, w * 0.5, w * 0.04, 'rgba(20,16,28,.3)');
    // Rangees de pierres irregulieres
    var rows = [
      { y: 0, n: 5, hh: 0.32 },
      { y: -0.3, n: 4, hh: 0.3 },
      { y: -0.58, n: 5, hh: 0.26 }
    ];
    for (var r = 0; r < rows.length; r++) {
      var row = rows[r];
      var offset = r % 2 ? w * 0.08 : 0;
      for (var i = 0; i < row.n; i++) {
        var sw = w / row.n * 0.94;
        var sx = -w * 0.5 + i * w / row.n + sw * 0.5 + offset * 0.3;
        if (sx + sw * 0.5 > w * 0.5) continue;
        var col = (i + r + (seed || 0)) % 3;
        rr(ctx, sx - sw * 0.5, row.y * h - row.hh * h, sw, row.hh * h, 4, col === 0 ? '#8a8076' : (col === 1 ? '#9a9084' : '#756c64'));
        ell(ctx, sx - sw * 0.1, row.y * h - row.hh * h * 0.66, sw * 0.24, row.hh * h * 0.18, 'rgba(210,200,185,.3)', -0.1);
      }
    }
    // Mousse sur le muret
    ell(ctx, -w * 0.26, -h * 0.78, w * 0.1, h * 0.06, '#4a6a3e');
    ell(ctx, w * 0.18, -h * 0.76, w * 0.12, h * 0.07, '#3f5a36');
    ell(ctx, w * 0.06, -h * 0.8, w * 0.08, h * 0.05, '#5f7a4a');
    ctx.restore();
  }

  function drawStump(ctx, x, baseY, w, h, t) {
    var bark = '#5a4030', barkD = '#3f2c22', barkL = '#7a5a44', ring = '#a08060', glowP = 0.5 + 0.5 * Math.sin(t * 1.4);
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 2, w * 0.44, w * 0.05, 'rgba(20,16,28,.32)');
    rr(ctx, -w * 0.34, -h * 0.62, w * 0.68, h * 0.62, 6, barkD);
    rr(ctx, -w * 0.3, -h * 0.6, w * 0.6, h * 0.6, 6, bark);
    ell(ctx, -w * 0.14, -h * 0.34, w * 0.1, h * 0.26, 'rgba(170,130,100,.35)', -0.05);
    // Ecorce
    ctx.strokeStyle = 'rgba(40,26,18,.45)';
    ctx.lineWidth = 2;
    for (var i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(-w * 0.24 + i * w * 0.15, -h * 0.56);
      ctx.quadraticCurveTo(-w * 0.22 + i * w * 0.15, -h * 0.28, -w * 0.24 + i * w * 0.15, -h * 0.04);
      ctx.stroke();
    }
    // Dessus du tronc creux
    ell(ctx, 0, -h * 0.62, w * 0.34, h * 0.1, barkL);
    ell(ctx, 0, -h * 0.63, w * 0.26, h * 0.07, '#2f221a');
    ell(ctx, 0, -h * 0.63, w * 0.16, h * 0.04, '#1f1610');
    // Petite lueur au fond du creux
    ell(ctx, 0, -h * 0.62, w * 0.1, h * 0.03, 'rgba(255,180,90,' + (0.18 + glowP * 0.18).toFixed(2) + ')');
    // Champignons sur le cote
    rr(ctx, w * 0.3, -h * 0.26, w * 0.03, h * 0.12, 2, '#e8dcc8');
    ell(ctx, w * 0.315, -h * 0.28, w * 0.06, h * 0.05, '#c96a4a');
    rr(ctx, w * 0.36, -h * 0.18, w * 0.025, h * 0.08, 2, '#e8dcc8');
    ell(ctx, w * 0.37, -h * 0.2, w * 0.045, h * 0.04, '#d98a5a');
    ctx.restore();
  }

  function drawWell(ctx, x, baseY, w, h, t) {
    var stone = '#8a8076', stoneD = '#6f665e', wood = '#6a4a3a', roof = '#8a4a42', dark = '#1f1a24';
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 2, w * 0.44, w * 0.05, 'rgba(20,16,28,.32)');
    // Base en pierres
    rr(ctx, -w * 0.34, -h * 0.38, w * 0.68, h * 0.38, 6, stoneD);
    rr(ctx, -w * 0.3, -h * 0.38, w * 0.6, h * 0.34, 6, stone);
    ctx.strokeStyle = 'rgba(60,54,50,.4)';
    ctx.lineWidth = 1.6;
    for (var i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(-w * 0.26 + i * w * 0.24, -h * 0.36);
      ctx.lineTo(-w * 0.24 + i * w * 0.24, -h * 0.04);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(-w * 0.3, -h * 0.2);
    ctx.lineTo(w * 0.3, -h * 0.2);
    ctx.stroke();
    ell(ctx, 0, -h * 0.39, w * 0.3, h * 0.06, dark);
    // Poteaux et petit toit
    rr(ctx, -w * 0.28, -h * 0.96, w * 0.06, h * 0.6, 2, wood);
    rr(ctx, w * 0.22, -h * 0.96, w * 0.06, h * 0.6, 2, wood);
    ctx.fillStyle = roof;
    ctx.beginPath();
    ctx.moveTo(-w * 0.42, -h * 0.9);
    ctx.lineTo(0, -h * 1.14);
    ctx.lineTo(w * 0.42, -h * 0.9);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -w * 0.06, -h * 1.0, w * 0.16, h * 0.04, 'rgba(255,190,150,.3)', -0.45);
    // Treuil et seau
    ctx.strokeStyle = wood;
    ctx.lineWidth = Math.max(3, w * 0.035);
    ctx.beginPath();
    ctx.moveTo(-w * 0.24, -h * 0.78);
    ctx.lineTo(w * 0.24, -h * 0.78);
    ctx.stroke();
    line(ctx, 0, -h * 0.78, 0, -h * 0.52 + Math.sin(t * 1.2) * 2, '#c9b89a', 2);
    rr(ctx, -w * 0.09, -h * 0.54 + Math.sin(t * 1.2) * 2, w * 0.18, h * 0.12, 3, '#8a6a4a');
    rr(ctx, -w * 0.06, -h * 0.5 + Math.sin(t * 1.2) * 2, w * 0.12, h * 0.06, 2, '#3a3a4a');
    // Petite lanterne posee sur la margelle
    var glowP = 0.7 + 0.3 * Math.sin(t * 2.2);
    SC.draw.glow(ctx, w * 0.24, -h * 0.46, w * 0.22 * glowP, '#ffd57a', 0.45);
    rr(ctx, w * 0.18, -h * 0.56, w * 0.12, h * 0.16, 3, '#4f3528');
    rr(ctx, w * 0.2, -h * 0.53, w * 0.08, h * 0.1, 2, '#ffd57a');
    ell(ctx, w * 0.24, -h * 0.48, w * 0.02, h * 0.035, '#fff2c0');
    ctx.restore();
  }

  function drawLantern(ctx, x, baseY, w, h, t) {
    var glowP = 0.7 + 0.3 * Math.sin(t * 2.0 + 0.4);
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 2, w * 0.26, w * 0.04, 'rgba(20,16,28,.35)');
    line(ctx, 0, 0, 0, -h * 0.88, '#3f2f28', Math.max(5, w * 0.07));
    rr(ctx, -w * 0.04, -h * 0.12, w * 0.08, h * 0.2, 2, '#3f2f28');
    // Bras en fer forge
    ctx.strokeStyle = '#3f2f28';
    ctx.lineWidth = Math.max(3, w * 0.045);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, -h * 0.86);
    ctx.lineTo(w * 0.3, -h * 0.86);
    ctx.quadraticCurveTo(w * 0.38, -h * 0.84, w * 0.36, -h * 0.76);
    ctx.stroke();
    // Lanterne suspendue
    ctx.save();
    ctx.translate(w * 0.36, -h * 0.74 + Math.sin(t * 1.6) * 2);
    ctx.rotate(Math.sin(t * 1.4) * 0.05);
    SC.draw.glow(ctx, 0, 0, w * 0.65 * glowP, '#ffd57a', 0.55);
    rr(ctx, -w * 0.09, -h * 0.12, w * 0.18, h * 0.24, 4, '#3f2f28');
    rr(ctx, -w * 0.065, -h * 0.09, w * 0.13, h * 0.18, 3, '#ffdf8a');
    ell(ctx, -w * 0.015, -h * 0.02, w * 0.035, h * 0.08, '#fff6d0');
    ctx.beginPath();
    ctx.moveTo(-w * 0.11, -h * 0.12);
    ctx.lineTo(0, -h * 0.2);
    ctx.lineTo(w * 0.11, -h * 0.12);
    ctx.closePath();
    ctx.fillStyle = '#3f2f28';
    ctx.fill();
    ell(ctx, 0, h * 0.12, w * 0.06, h * 0.025, '#3f2f28');
    ctx.restore();
    ctx.restore();
  }

  function drawFence(ctx, x, baseY, w, h, seed) {
    ctx.save();
    ctx.translate(x, baseY);
    var col = '#6a5548', colD = '#4f3e34', colL = '#8a7060';
    // Barreaux
    for (var i = 0; i < 6; i++) {
      var px = -w * 0.45 + i * w * 0.18;
      var lean = ((i + (seed || 0)) % 3 - 1) * w * 0.01;
      rr(ctx, px - w * 0.035 + lean, -h * 0.7, w * 0.07, h * 0.76, 2, i % 2 ? col : colD);
      ctx.fillStyle = i % 2 ? col : colD;
      ctx.beginPath();
      ctx.moveTo(px - w * 0.035 + lean, -h * 0.7);
      ctx.lineTo(px + lean, -h * 0.82);
      ctx.lineTo(px + w * 0.035 + lean, -h * 0.7);
      ctx.closePath();
      ctx.fill();
      rr(ctx, px - w * 0.018 + lean, -h * 0.62, w * 0.018, h * 0.6, 1, 'rgba(220,190,160,.25)');
    }
    // Lisses
    rr(ctx, -w * 0.48, -h * 0.52, w * 0.96, h * 0.08, 2, col);
    rr(ctx, -w * 0.48, -h * 0.26, w * 0.96, h * 0.08, 2, colD);
    rr(ctx, -w * 0.48, -h * 0.52, w * 0.96, h * 0.025, 1, colL);
    ctx.restore();
  }

  function drawHay(ctx, x, baseY, w, h, seed) {
    var hay = '#d9b45a', hayD = '#b8923e', hayL = '#f2d076';
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 2, w * 0.46, w * 0.05, 'rgba(20,16,28,.3)');
    rr(ctx, -w * 0.42, -h * 0.76, w * 0.84, h * 0.78, 8, hayD);
    rr(ctx, -w * 0.38, -h * 0.74, w * 0.76, h * 0.74, 8, hay);
    ell(ctx, -w * 0.12, -h * 0.6, w * 0.22, h * 0.12, 'rgba(255,240,180,.4)', -0.2);
    // Brins de paille
    ctx.strokeStyle = 'rgba(140,105,40,.45)';
    ctx.lineWidth = 1.6;
    for (var i = 0; i < 9; i++) {
      var sx = -w * 0.32 + (i * 0.083) * w;
      ctx.beginPath();
      ctx.moveTo(sx, -h * 0.7);
      ctx.quadraticCurveTo(sx + w * 0.03, -h * 0.36, sx - w * 0.02, -h * 0.04);
      ctx.stroke();
    }
    // Ficelle
    ctx.strokeStyle = '#8a6a4a';
    ctx.lineWidth = Math.max(2.4, w * 0.024);
    ctx.beginPath();
    ctx.moveTo(-w * 0.42, -h * 0.4);
    ctx.quadraticCurveTo(0, -h * 0.36, w * 0.42, -h * 0.4);
    ctx.stroke();
    // Brins qui depassent
    for (var k = 0; k < 5; k++) {
      line(ctx, -w * 0.3 + k * w * 0.15, -h * 0.74, -w * 0.36 + k * w * 0.17, -h * (0.86 + (k % 2) * 0.06), hayL, 2);
    }
    ctx.restore();
  }

  function drawMushrooms(ctx, x, baseY, w, h, seed) {
    var caps = ['#c96a4a', '#d9a06a', '#b85a5a'];
    for (var i = 0; i < 3; i++) {
      var mx = x + (i - 1) * w * 0.26;
      var mh = h * (i === 1 ? 1 : 0.7);
      ctx.save();
      ctx.translate(mx, baseY);
      ell(ctx, 0, 2, w * 0.14, w * 0.03, 'rgba(20,16,28,.3)');
      rr(ctx, -w * 0.04, -mh * 0.62, w * 0.08, mh * 0.62, 3, '#e8dcc8');
      ell(ctx, 0, -mh * 0.62, w * 0.16, mh * 0.3, caps[(i + (seed || 0)) % 3]);
      ell(ctx, -w * 0.06, -mh * 0.68, w * 0.06, mh * 0.1, 'rgba(255,220,200,.4)', -0.2);
      ell(ctx, w * 0.04, -mh * 0.64, 2.4, 2.4, '#fff0d8');
      ell(ctx, -w * 0.02, -mh * 0.7, 2, 2, '#fff0d8');
      ctx.restore();
    }
  }

  function drawTallGrass(ctx, x, baseY, w, h, t, seed) {
    ctx.save();
    ctx.translate(x, baseY);
    for (var i = 0; i < 7; i++) {
      var k = (i - 3) / 3;
      var lean = k * w * 0.5 + Math.sin(t * 1.1 + i + (seed || 0)) * 4;
      var gh = h * (0.72 + 0.28 * Math.cos(k * 1.3));
      ctx.strokeStyle = i % 2 ? '#34482c' : '#405a34';
      ctx.lineWidth = Math.max(2.4, w * 0.055);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(k * w * 0.3, 0);
      ctx.quadraticCurveTo(k * w * 0.38, -gh * 0.55, lean, -gh);
      ctx.stroke();
    }
    ctx.restore();
  }

  var rowDecor = [
    [
      { kind: 'fence', x: 0.08, s: 0.9 }, { kind: 'hay', x: 0.26, s: 0.9 },
      { kind: 'hedge', x: 0.44, s: 0.95 }, { kind: 'mushrooms', x: 0.58, s: 0.85 },
      { kind: 'bush', x: 0.74, s: 0.9 }, { kind: 'grass', x: 0.93, s: 0.9 }
    ],
    [
      { kind: 'hedge', x: 0.05, s: 1.0 }, { kind: 'fence', x: 0.22, s: 1.0 },
      { kind: 'hay', x: 0.37, s: 0.95 }, { kind: 'well', x: 0.52, s: 0.95 },
      { kind: 'bush', x: 0.72, s: 1.0 }, { kind: 'lantern', x: 0.87, s: 0.9 },
      { kind: 'stonewall', x: 1.02, s: 0.95 }
    ],
    [
      { kind: 'stonewall', x: 0.04, s: 1.0 }, { kind: 'bush', x: 0.21, s: 1.0 },
      { kind: 'stump', x: 0.37, s: 0.95 }, { kind: 'grass', x: 0.54, s: 1.0 },
      { kind: 'mushrooms', x: 0.68, s: 0.95 }, { kind: 'stonewall', x: 0.84, s: 1.0 },
      { kind: 'hedge', x: 1.02, s: 0.95 }
    ],
    [
      { kind: 'grass', x: 0.03, s: 1.0 }, { kind: 'stump', x: 0.17, s: 1.0 },
      { kind: 'bush', x: 0.34, s: 0.95 }, { kind: 'mushrooms', x: 0.49, s: 0.9 },
      { kind: 'stonewall', x: 0.64, s: 1.0 }, { kind: 'grass', x: 0.82, s: 1.0 },
      { kind: 'hay', x: 0.96, s: 0.9 }
    ]
  ];

  function rowCover(ctx, env, t, rowIndex, row) {
    var W = env.W, H = env.H;
    var px = env.panX || 0;
    var panK = row.panK !== undefined ? row.panK : 0.012;
    var shift = -px * W * panK;
    var baseY = [0.775, 0.835, 0.905, 0.975][rowIndex] * H;
    var scales = [0.78, 0.9, 1.05, 1.2][rowIndex] || 1;
    var list = rowDecor[rowIndex] || [];
    for (var i = 0; i < list.length; i++) {
      var it = list[i];
      var x = W * (-0.04 + 1.08 * it.x) + shift;
      var s = it.s * scales;
      if (it.kind === 'hedge') {
        drawHedge(ctx, x, baseY, W * 0.19 * s, H * 0.13 * s, i + rowIndex);
      } else if (it.kind === 'bush') {
        drawBush(ctx, x, baseY, W * 0.15 * s, H * 0.14 * s, i + rowIndex);
      } else if (it.kind === 'stonewall') {
        drawStoneWall(ctx, x, baseY, W * 0.17 * s, H * 0.105 * s, i + rowIndex);
      } else if (it.kind === 'stump') {
        drawStump(ctx, x, baseY, W * 0.13 * s, H * 0.14 * s, t);
      } else if (it.kind === 'well') {
        drawWell(ctx, x, baseY, W * 0.13 * s, H * 0.23 * s, t);
      } else if (it.kind === 'lantern') {
        drawLantern(ctx, x, baseY, W * 0.075 * s, H * 0.27 * s, t);
      } else if (it.kind === 'fence') {
        drawFence(ctx, x, baseY, W * 0.18 * s, H * 0.12 * s, i + rowIndex);
      } else if (it.kind === 'hay') {
        drawHay(ctx, x, baseY, W * 0.13 * s, H * 0.11 * s, i + rowIndex);
      } else if (it.kind === 'mushrooms') {
        drawMushrooms(ctx, x, baseY, W * 0.09 * s, H * 0.07 * s, i + rowIndex);
      } else if (it.kind === 'grass') {
        drawTallGrass(ctx, x, baseY, W * 0.1 * s, H * 0.13 * s, t, i + rowIndex);
      }
    }
  }

  function backdrop(ctx, env, t) {
    var W = env.W, H = env.H;
    var px = env.panX || 0;

    // Ciel crepusculaire rose et bleu nuit
    var sky = ctx.createLinearGradient(0, 0, 0, H * 0.82);
    sky.addColorStop(0, '#232a56');
    sky.addColorStop(0.28, '#3f3f78');
    sky.addColorStop(0.52, '#7a5490');
    sky.addColorStop(0.72, '#c97a8a');
    sky.addColorStop(0.88, '#f2a87a');
    sky.addColorStop(1, '#f7c48a');
    ctx.fillStyle = sky;
    ctx.fillRect(-20, 0, W + 40, H * 0.86);

    // Etoiles
    ctx.save();
    ctx.translate(-px * W * 0.003, 0);
    drawStarField(ctx, W, H, t);
    ctx.restore();
    // Nuages dores
    drawClouds(ctx, W, H, t);
    // Lueur rose a l'horizon
    var hg = ctx.createLinearGradient(0, H * 0.55, 0, H * 0.84);
    hg.addColorStop(0, 'rgba(255,190,150,0)');
    hg.addColorStop(0.65, 'rgba(255,190,150,.35)');
    hg.addColorStop(1, 'rgba(255,190,150,0)');
    ctx.fillStyle = hg;
    ctx.fillRect(-20, H * 0.55, W + 40, H * 0.3);

    // Collines lointaines
    ctx.save();
    ctx.translate(-px * W * 0.004, 0);
    drawHills(ctx, W, H);
    ctx.restore();

    // Grange et vieux pommier (arriere-plan)
    ctx.save();
    ctx.translate(-px * W * 0.008, 0);
    drawBarn(ctx, W * 0.15, H * 0.83, W * 0.22, H * 0.26, t);
    drawAppleTree(ctx, W * 0.38, H * 0.835, W * 0.26, H * 0.46, t);
    ctx.restore();

    // Maison de campagne
    ctx.save();
    ctx.translate(-px * W * 0.011, 0);
    drawHouse(ctx, W * 0.77, H * 0.845, W * 0.28, H * 0.46, t);
    ctx.restore();

    // Brume basse doree
    var mist = ctx.createLinearGradient(0, H * 0.66, 0, H * 0.86);
    mist.addColorStop(0, 'rgba(240,190,170,0)');
    mist.addColorStop(0.5, 'rgba(240,190,170,.16)');
    mist.addColorStop(1, 'rgba(240,190,170,0)');
    ctx.fillStyle = mist;
    ctx.fillRect(-20, H * 0.66, W + 40, H * 0.2);

    // Sol du jardin
    var sy = H * 0.8;
    var sg = ctx.createLinearGradient(0, sy, 0, H);
    sg.addColorStop(0, '#3f4a38');
    sg.addColorStop(0.3, '#34402f');
    sg.addColorStop(0.7, '#283224');
    sg.addColorStop(1, '#1c261a');
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.moveTo(-20, sy + H * 0.02);
    ctx.bezierCurveTo(W * 0.2, sy - H * 0.012, W * 0.42, sy + H * 0.022, W * 0.62, sy + H * 0.008);
    ctx.bezierCurveTo(W * 0.8, sy - H * 0.006, W * 0.93, sy + H * 0.018, W + 20, sy + H * 0.004);
    ctx.lineTo(W + 20, H + 4);
    ctx.lineTo(-20, H + 4);
    ctx.closePath();
    ctx.fill();
    // Touffes d'herbe sombres et cailloux sur le sol
    var r = SC.rng(1713);
    for (var m = 0; m < 24; m++) {
      var mx = r() * W;
      var my = sy + H * 0.03 + r() * H * 0.16;
      var ms = 0.6 + r() * 1.1;
      ell(ctx, mx, my, 16 * ms, 5 * ms, r() < 0.5 ? 'rgba(55,72,48,.6)' : 'rgba(40,54,38,.55)');
    }
  }

  function foreground(ctx, env, t) {
    var W = env.W, H = env.H;
    var px = env.panX || 0;
    var shift = -px * W * 0.045;

    // Braises de cheminee qui montent
    for (var e = 0; e < 10; e++) {
      var k = ((t * 0.08 + e * 0.1) % 1);
      var ex = ((0.77 * W - px * W * 0.011 * 0.45) + Math.sin(t * 0.8 + e * 1.7) * W * 0.035 * (0.5 + k));
      var ey = (0.36 - k * 0.26) * H;
      var ea = (1 - k) * (0.45 + 0.35 * Math.sin(t * 3 + e));
      if (ea > 0.05) {
        SC.draw.glow(ctx, ex, ey, 10 * (1 - k * 0.4), '#ffb060', ea * 0.45);
        ell(ctx, ex, ey, 2.4 * (1 - k * 0.4), 2.4 * (1 - k * 0.4), 'rgba(255,190,110,' + ea.toFixed(2) + ')');
      }
    }
    // Lucioles flottantes au premier plan
    for (var i = 0; i < 12; i++) {
      var lx = ((i * 0.087 + Math.sin(t * 0.35 + i * 1.3) * 0.02 - px * W * 0.02) % 1 + 1) % 1 * W;
      var ly = (0.52 + ((i * 0.137) % 0.38) + Math.sin(t * 0.7 + i) * 0.02) * H;
      var la = 0.3 + 0.65 * Math.max(0, Math.sin(t * 1.8 + i * 1.4));
      SC.draw.glow(ctx, lx, ly, 12 * la, '#f7f27a', 0.35 * la);
      ell(ctx, lx, ly, 2.2, 2.2, 'rgba(247,242,122,' + la.toFixed(2) + ')');
    }

    ctx.save();
    ctx.translate(shift, 0);
    // Herbes hautes sombres et floues dans les coins
    var blades = [
      { x: -W * 0.02, h: H * 0.3, w: W * 0.05, lean: W * 0.07 },
      { x: W * 0.05, h: H * 0.22, w: W * 0.038, lean: W * 0.045 },
      { x: W * 1.03, h: H * 0.32, w: W * 0.055, lean: -W * 0.08 },
      { x: W * 0.96, h: H * 0.24, w: W * 0.04, lean: -W * 0.05 }
    ];
    for (var b = 0; b < blades.length; b++) {
      var bl = blades[b];
      drawTallGrass(ctx, bl.x, H + 12, bl.w * 2.4, bl.h, t, b * 1.7);
    }
    // Feuilles mortes eparpillees
    for (var g = 0; g < grassSeeds.length; g++) {
      var gs = grassSeeds[g];
      var gx = gs.x * W;
      var gy = (0.88 + gs.y) * H;
      if (gy > H + 10) continue;
      ell(ctx, gx, gy, 9 * gs.s, 4 * gs.s, gs.c < 0.4 ? 'rgba(190,120,60,.5)' : (gs.c < 0.75 ? 'rgba(160,90,50,.45)' : 'rgba(210,160,80,.4)'), gs.rot);
      if (g % 5 === 0) line(ctx, gx - 7 * gs.s, gy, gx + 7 * gs.s, gy, 'rgba(90,50,30,.35)', 1.2);
    }
    // Petites plumes claires au sol
    ell(ctx, W * 0.26, H * 0.94, 9, 3.4, 'rgba(240,230,220,.55)', 0.3);
    line(ctx, W * 0.26 - 8, H * 0.94 - 1, W * 0.26 + 8, H * 0.94 + 2, 'rgba(120,100,90,.4)', 1.2);
    ell(ctx, W * 0.72, H * 0.93, 8, 3, 'rgba(230,220,210,.45)', -0.25);
    ctx.restore();

    // Vignette douce du crepuscule
    var vg = ctx.createLinearGradient(0, 0, 0, H);
    vg.addColorStop(0, 'rgba(20,16,40,.12)');
    vg.addColorStop(0.55, 'rgba(20,16,40,0)');
    vg.addColorStop(1, 'rgba(16,12,28,.42)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, W, H);
  }

  SC.registerScene({
    id: 'maison',
    look: 'night',
    name: 'Maison',
    tagline: "Maison de campagne et jardin enchanté au crépuscule : fenêtres chaudes, vieux pommier, cheminée qui fume et petites lumières qui dansent.",
    night: true,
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
      { x: 0.33, y: 0.61 },
      { x: 0.43, y: 0.60 },
      { x: 0.29, y: 0.69 },
      { x: 0.795, y: 0.37 }
    ],
    particles: [
      { type: 'fireflies', count: 26, seed: 1702, color: '#f7f27a', color2: '#fff6b0', size: 2.4, opacity: 0.7, speed: 0.45 },
      { type: 'embers', count: 12, seed: 1704, color: '#ffb060', color2: '#ffe0a0', size: 2.0, opacity: 0.55, speed: 0.35 },
      { type: 'leaves', count: 5, seed: 1706, color: '#b87a4a', color2: '#e8b06a', size: 4.6, opacity: 0.5, speed: 0.4 }
    ],
    animals: SC.maisonAnimals || []
  });
})(window.SC);
