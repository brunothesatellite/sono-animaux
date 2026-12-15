(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.coccinelle = function (ctx, t, mood) {
    var flap = Math.sin(t * 26) * 0.25;
    var bob = Math.sin(t * 3) * 1.0 * mood;
    var red = '#d9483a', redD = '#b8372c', black = '#2b2626', cream = '#f7f0e0';

    ctx.save();
    ctx.translate(0, -14 + bob);
    // Petites ailes transparentes qui battent
    ell(ctx, -8, -11, 13, 4.4, 'rgba(230,248,255,.45)', -0.4 + flap);
    ell(ctx, 8, -11, 13, 4.4, 'rgba(230,248,255,.45)', 0.4 - flap);

    // Petites pattes
    ctx.strokeStyle = black;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-8, 3);
    ctx.lineTo(-12, 8);
    ctx.moveTo(0, 4);
    ctx.lineTo(0, 9);
    ctx.moveTo(8, 3);
    ctx.lineTo(12, 8);
    ctx.stroke();

    // Elytres rouges ouverts
    ctx.save();
    ctx.rotate(-0.25 + flap * 0.5);
    ell(ctx, -9, -2, 12, 14, red, -0.25);
    ell(ctx, -10, -4, 8, 10, '#e86a5a', -0.25);
    ell(ctx, -9, -6, 2.8, 2.8, black);
    ell(ctx, -12, 2, 2.4, 2.4, black);
    ctx.restore();
    ctx.save();
    ctx.rotate(0.25 - flap * 0.5);
    ell(ctx, 9, -2, 12, 14, redD, 0.25);
    ell(ctx, 10, -4, 8, 10, red, 0.25);
    ell(ctx, 9, -7, 2.6, 2.6, black);
    ell(ctx, 13, 1, 2.4, 2.4, black);
    ell(ctx, 8, 5, 2, 2, black);
    ctx.restore();

    // Corps sombre central
    ell(ctx, 0, -1, 5, 13, black);
    ell(ctx, 0, -1, 3, 8, '#4a4040');

    // Tete avec grands yeux et antennes
    var hx = 0, hy = -15;
    ell(ctx, hx, hy, 8.4, 7.4, black);
    ell(ctx, hx - 3, hy - 1, 2.6, 2.8, cream);
    ell(ctx, hx + 3, hy - 1, 2.6, 2.8, cream);
    ell(ctx, hx - 3, hy - 1, 1.2, 1.4, black);
    ell(ctx, hx + 3, hy - 1, 1.2, 1.4, black);
    ell(ctx, hx, hy + 3, 2, 1.4, '#d9584a');
    ctx.strokeStyle = black;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-4, -21);
    ctx.quadraticCurveTo(-10, -28, -13, -24 + Math.sin(t * 5) * 1.5);
    ctx.moveTo(4, -21);
    ctx.quadraticCurveTo(10, -28, 13, -24 - Math.sin(t * 5) * 1.5);
    ctx.stroke();
    ell(ctx, -13, -24 + Math.sin(t * 5) * 1.5, 1.8, 1.8, black);
    ell(ctx, 13, -24 - Math.sin(t * 5) * 1.5, 1.8, 1.8, black);
    ctx.restore();
  };

  SC.draw.fourmi = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.4) * 0.7 * mood;
    var step = Math.sin(t * 8) * 0.14 * mood;
    var ant = Math.sin(t * 3.2) * 0.2 * mood;
    var brown = '#6f4a32', brownD = '#4f3222', brownL = '#9a6a4a', dark = '#241a14';

    ctx.save();
    ctx.translate(0, -6 + bob);
    // 6 pattes
    ctx.strokeStyle = brownD;
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    for (var i = 0; i < 3; i++) {
      var bx = -8 + i * 8;
      var s1 = i % 2 ? step : -step;
      ctx.beginPath();
      ctx.moveTo(bx, -4);
      ctx.lineTo(bx - 4 + s1 * 12, 3);
      ctx.lineTo(bx - 6 + s1 * 18, 8);
      ctx.moveTo(bx, -5);
      ctx.lineTo(bx + 4 + s1 * 12, 2);
      ctx.lineTo(bx + 7 + s1 * 18, 7);
      ctx.stroke();
    }
    // Abdomen arrondi
    ell(ctx, -18, -10, 12, 9, brownD, 0.15);
    ell(ctx, -18, -12, 9, 6.4, brown, 0.15);
    ell(ctx, -22, -8, 5, 3, 'rgba(240,200,160,.25)', 0.2);
    // Thorax
    ell(ctx, -2, -10, 8, 6.4, brown);
    ell(ctx, -2, -12, 6, 4, brownL);
    // Tete
    var hx = 10, hy = -12;
    ell(ctx, hx, hy, 8.4, 7.4, brown);
    ell(ctx, hx + 1, hy, 5.4, 4.8, brownL);
    ell(ctx, hx + 3, hy - 2, 3, 3.2, '#f2ead8');
    ell(ctx, hx + 3.6, hy - 2, 1.5, 1.7, dark);
    ell(ctx, hx + 3, hy - 2.8, 0.6, 0.6, '#fff');
    // Mandibules
    ctx.strokeStyle = dark;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(hx + 7, hy + 2);
    ctx.quadraticCurveTo(hx + 12, hy + 2, hx + 12, hy + 6);
    ctx.moveTo(hx + 6, hy + 4);
    ctx.quadraticCurveTo(hx + 10, hy + 6, hx + 9, hy + 9);
    ctx.stroke();
    // Antennes
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(hx + 1, hy - 7);
    ctx.quadraticCurveTo(hx + 2, hy - 16, hx + 10 + ant * 8, hy - 18);
    ctx.moveTo(hx - 2, hy - 7);
    ctx.quadraticCurveTo(hx - 8, hy - 15, hx - 4 - ant * 8, hy - 19);
    ctx.stroke();
    ell(ctx, hx + 10 + ant * 8, hy - 18, 1.8, 1.8, brownD);
    ell(ctx, hx - 4 - ant * 8, hy - 19, 1.8, 1.8, brownD);
    // Petite feuille portee ? Non : reflet
    ell(ctx, -20, -14, 4, 1.4, 'rgba(255,235,210,.3)', -0.1);
    ctx.restore();
  };

  SC.draw.abeille = function (ctx, t, mood) {
    var bob = Math.sin(t * 3.6) * 1.3 * mood;
    var wing = Math.sin(t * 34);
    var yellow = '#f2c14a', yellowD = '#d9a02e', black = '#2f2824', white = '#f7f4ec';

    ctx.save();
    ctx.translate(0, -26 + bob);
    // Ailes transparentes
    ell(ctx, -8, -8, 17, 8, 'rgba(225,245,255,.45)', -0.45 + wing * 0.2);
    ell(ctx, 5, -10, 16, 7, 'rgba(225,245,255,.4)', -0.1 - wing * 0.2);
    ell(ctx, -6, -4, 12, 5, 'rgba(225,245,255,.3)', -0.2 + wing * 0.15);

    // Dard mignon
    ctx.fillStyle = black;
    ctx.beginPath();
    ctx.moveTo(-27, -4);
    ctx.lineTo(-33, -4);
    ctx.lineTo(-27, -1);
    ctx.closePath();
    ctx.fill();

    // Corps oval rayé
    ell(ctx, -2, -4, 25, 14, yellow);
    ell(ctx, -2, -1, 21, 8, '#f7d977');
    // Bandes noires
    ell(ctx, -9, -4, 4.4, 13.4, black, 0.05);
    ell(ctx, 0, -4, 4.4, 14, black, 0.02);
    ell(ctx, 9, -4, 4, 12.4, black, -0.02);
    // Pelage du thorax
    ctx.strokeStyle = '#b8872a';
    ctx.lineWidth = 1.4;
    for (var i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.moveTo(-9 + i * 4.4, -16);
      ctx.lineTo(-10 + i * 4.4, -13);
      ctx.stroke();
    }

    // Tete
    var hx = 21, hy = -5;
    ell(ctx, hx, hy, 11, 10, black);
    ell(ctx, hx + 2, hy + 1, 8, 7, '#403632');
    // Grands yeux
    ell(ctx, hx + 3, hy - 2, 4.4, 4.8, '#f7f4ec');
    ell(ctx, hx + 4, hy - 2, 2.2, 2.6, '#1f1814');
    ell(ctx, hx + 3.2, hy - 3.2, 0.9, 0.9, '#fff');
    ell(ctx, hx + 2, hy + 4, 3.4, 2, 'rgba(230,160,120,.3)');
    ctx.strokeStyle = black;
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx + 2, hy - 9);
    ctx.quadraticCurveTo(hx + 8, hy - 18, hx + 16 + Math.sin(t * 4) * 2, hy - 17);
    ctx.moveTo(hx - 1, hy - 9);
    ctx.quadraticCurveTo(hx - 6, hy - 17, hx - 2 + Math.sin(t * 4 + 1) * 2, hy - 19);
    ctx.stroke();
    ell(ctx, hx + 16 + Math.sin(t * 4) * 2, hy - 17, 1.8, 1.8, black);
    ell(ctx, hx - 2 + Math.sin(t * 4 + 1) * 2, hy - 19, 1.8, 1.8, black);

    // Corbeille de pollen sur la patte arriere
    ell(ctx, -12, 4, 5, 4.4, '#f28a2e');
    ell(ctx, -13, 3, 2.4, 2, '#f7c14a');
    // Petites pattes
    ctx.strokeStyle = black;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-6, 8);
    ctx.lineTo(-9, 14);
    ctx.moveTo(4, 8);
    ctx.lineTo(4, 15);
    ctx.moveTo(13, 7);
    ctx.lineTo(16, 13);
    ctx.stroke();
    ctx.restore();
  };

  SC.draw.chenille = function (ctx, t, mood) {
    var crawl = Math.sin(t * 2.4) * 0.06 * mood;
    var green = '#7fc04a', greenD = '#5f9a36', greenL = '#b8e07a', dark = '#2f4222';

    ctx.save();
    ctx.translate(0, -6);
    // Petites pattes sous chaque segment
    ctx.strokeStyle = greenD;
    ctx.lineWidth = 3.4;
    ctx.lineCap = 'round';
    var segs = [[-30, -8, 0], [-21, -11, 1], [-12, -10, 0], [-3, -8, 1], [6, -7, 0], [15, -8, 1]];
    for (var p = 0; p < segs.length; p++) {
      var px = segs[p][0];
      var py = segs[p][1];
      ctx.beginPath();
      ctx.moveTo(px, py + 2);
      ctx.lineTo(px + (p % 2 ? 2 : -2) + crawl * 10, 0);
      ctx.stroke();
    }
    // Corps segmente en arc
    for (var i = 0; i < segs.length; i++) {
      var k = i / (segs.length - 1);
      var sx = segs[i][0];
      var sy = segs[i][1] + Math.sin(t * 3.2 - i * 0.8) * 1.4 * mood;
      var r = 9.4 - Math.abs(k - 0.5) * 2.4;
      ell(ctx, sx, sy, r, r * 0.92, i % 2 ? green : greenD);
      ell(ctx, sx - 1, sy - 2.4, r * 0.55, r * 0.4, greenL, -0.2);
      // Petit point sombre sur le dos
      if (i % 2 === 0) ell(ctx, sx, sy - 4, 1.8, 1.4, greenD);
    }
    // Tete
    var hx = 24, hy = -10 + Math.sin(t * 2.4) * 1.2;
    ell(ctx, hx, hy, 11, 10, green);
    ell(ctx, hx + 2, hy + 1, 8, 7, greenL);
    // Grands yeux
    ell(ctx, hx - 2, hy - 2, 3.4, 3.8, '#f7f4ec');
    ell(ctx, hx + 6, hy - 1, 3.4, 3.8, '#f7f4ec');
    ell(ctx, hx - 1.4, hy - 1.6, 1.8, 2.2, dark);
    ell(ctx, hx + 6.4, hy - 0.6, 1.8, 2.2, dark);
    ell(ctx, hx - 2, hy - 2.4, 0.7, 0.7, '#fff');
    ell(ctx, hx + 6, hy - 1.4, 0.7, 0.7, '#fff');
    ell(ctx, hx + 3, hy + 5, 3.4, 2, 'rgba(230,150,120,.3)');
    ctx.strokeStyle = '#3f5a2a';
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(hx + 3, hy + 3, 4, 0.25, Math.PI - 0.25);
    ctx.stroke();
    // Petites antennes
    ctx.strokeStyle = greenD;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(hx, hy - 9);
    ctx.quadraticCurveTo(hx - 2, hy - 17, hx - 6, hy - 19 + Math.sin(t * 3) * 2);
    ctx.moveTo(hx + 5, hy - 9);
    ctx.quadraticCurveTo(hx + 9, hy - 16, hx + 13, hy - 17 - Math.sin(t * 3) * 2);
    ctx.stroke();
    ell(ctx, hx - 6, hy - 19 + Math.sin(t * 3) * 2, 1.8, 1.8, greenD);
    ell(ctx, hx + 13, hy - 17 - Math.sin(t * 3) * 2, 1.8, 1.8, greenD);
    // Petit pompon fleuri sur la tete ? Une petite feuille
    ell(ctx, hx - 1, hy - 11, 4.4, 2.4, '#9fd05a', -0.4);
    ctx.restore();
  };
})(window.SC);
