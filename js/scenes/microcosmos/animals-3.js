(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.lucane = function (ctx, t, mood) {
    var ant = Math.sin(t * 2.4) * 2.4 * mood;
    var jaw = Math.sin(t * 1.8) * 0.1 * mood;
    var brown = '#6f4a32', brownD = '#4f3222', brownL = '#9a6a4a', dark = '#241a14', black = '#2b2626';

    ctx.save();
    ctx.translate(0, -8);
    // Pattes
    ctx.strokeStyle = brownD;
    ctx.lineWidth = 3.4;
    ctx.lineCap = 'round';
    for (var i = 0; i < 3; i++) {
      var bx = -14 + i * 12;
      ctx.beginPath();
      ctx.moveTo(bx, 4);
      ctx.lineTo(bx - 5, 12);
      ctx.lineTo(bx - 8, 18);
      ctx.moveTo(bx, 4);
      ctx.lineTo(bx + 5, 12);
      ctx.lineTo(bx + 9, 17);
      ctx.stroke();
      ell(ctx, bx - 8, 18, 2.6, 1.6, brownD);
      ell(ctx, bx + 9, 17, 2.6, 1.6, brownD);
    }

    // Elytres brillants
    ell(ctx, -10, 0, 24, 15, brownD);
    ell(ctx, -10, -2, 22, 13, brown);
    ell(ctx, -14, -6, 14, 6, brownL, -0.15);
    ctx.strokeStyle = 'rgba(40,26,16,.5)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-4, -15);
    ctx.quadraticCurveTo(-8, 0, -4, 14);
    ctx.stroke();
    // Taches
    ell(ctx, -18, 2, 3, 2, brownD, 0.2);
    ell(ctx, -8, 6, 2.6, 1.8, brownD, -0.1);

    // Thorax
    ell(ctx, 12, -4, 11, 10, brown);
    ell(ctx, 12, -6, 8, 6, brownL);

    // Tete et grands mandibules en bois de cerf
    var hx = 27, hy = -4;
    ell(ctx, hx, hy, 10, 9, black);
    ell(ctx, hx + 2, hy, 7, 6.4, '#403632');
    // Grandes mandibules
    ctx.save();
    ctx.translate(hx + 6, hy - 2);
    ctx.rotate(-0.1 + jaw);
    ctx.strokeStyle = brown;
    ctx.lineWidth = 5.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(14, -8, 24, -2);
    ctx.stroke();
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.moveTo(12, -5);
    ctx.lineTo(18, -12);
    ctx.moveTo(18, -4);
    ctx.lineTo(24, -9);
    ctx.stroke();
    ell(ctx, 24, -2, 3, 3, brownL);
    ctx.restore();
    ctx.save();
    ctx.translate(hx + 6, hy + 4);
    ctx.rotate(0.12 - jaw);
    ctx.strokeStyle = brownD;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(13, 6, 23, 2);
    ctx.stroke();
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(11, 4);
    ctx.lineTo(17, 10);
    ctx.moveTo(17, 3);
    ctx.lineTo(22, 8);
    ctx.stroke();
    ell(ctx, 23, 2, 2.8, 2.8, brownL);
    ctx.restore();

    // Petits yeux et antennes
    ell(ctx, hx + 1, hy - 4, 2.4, 2.6, '#f7f4ec');
    ell(ctx, hx + 1.4, hy - 4, 1.2, 1.4, dark);
    ctx.strokeStyle = black;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(hx - 2, hy - 8);
    ctx.quadraticCurveTo(hx - 4, hy - 18, hx + 6 + ant * 6, hy - 22);
    ctx.moveTo(hx + 3, hy - 8);
    ctx.quadraticCurveTo(hx + 8, hy - 17, hx + 16 + ant * 6, hy - 19);
    ctx.stroke();
    ell(ctx, hx + 6 + ant * 6, hy - 22, 1.8, 1.8, brownD);
    ell(ctx, hx + 16 + ant * 6, hy - 19, 1.8, 1.8, brownD);
    ctx.restore();
  };

  SC.draw.machaon = function (ctx, t, mood) {
    var flap = Math.sin(t * 18) * 0.35;
    var bob = Math.sin(t * 2.6) * 1.6 * mood;
    var yellow = '#f7d95a', yellowD = '#e0b83a', black = '#2b2626', blue = '#5a9ae8', orange = '#e86a3a';

    ctx.save();
    ctx.translate(0, -34 + bob);
    // Ailes superieures
    var drawWingPair = function (scale, ang) {
      ctx.save();
      ctx.rotate(ang);
      ctx.scale(scale, scale);
      // Aile gauche
      ctx.beginPath();
      ctx.moveTo(0, -2);
      ctx.bezierCurveTo(-22, -34, -52, -26, -46, -2);
      ctx.bezierCurveTo(-40, 12, -18, 10, 0, 2);
      ctx.closePath();
      ctx.fillStyle = yellow;
      ctx.fill();
      ctx.strokeStyle = black;
      ctx.lineWidth = 4;
      ctx.stroke();
      // Bord noir
      ctx.beginPath();
      ctx.moveTo(-40, -14);
      ctx.quadraticCurveTo(-46, -4, -40, 4);
      ctx.bezierCurveTo(-34, -4, -30, -12, -22, -18);
      ctx.closePath();
      ctx.fillStyle = black;
      ctx.fill();
      // Taches jaunes dans le bord noir
      ell(ctx, -38, -10, 3, 2, yellow, 0.5);
      ell(ctx, -34, -2, 3, 2, yellow, 0.2);
      // Veines
      ctx.strokeStyle = 'rgba(50,40,30,.5)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-4, 0);
      ctx.quadraticCurveTo(-22, -18, -38, -16);
      ctx.moveTo(-6, 2);
      ctx.quadraticCurveTo(-22, -4, -34, 2);
      ctx.stroke();
      // Aile inferieure
      ctx.beginPath();
      ctx.moveTo(0, 2);
      ctx.bezierCurveTo(-16, 8, -38, 22, -28, 34);
      ctx.bezierCurveTo(-18, 40, -6, 24, 0, 8);
      ctx.closePath();
      ctx.fillStyle = yellowD;
      ctx.fill();
      ctx.strokeStyle = black;
      ctx.lineWidth = 3.4;
      ctx.stroke();
      // Tache bleue et orange
      ell(ctx, -22, 28, 5, 3.4, blue, 0.6);
      ell(ctx, -26, 30, 3, 2.2, orange, 0.6);
      ell(ctx, -14, 26, 2.6, 1.8, blue, 0.5);
      ctx.restore();

      // Aile droite (miroir)
      ctx.save();
      ctx.scale(-1, 1);
      ctx.rotate(ang);
      ctx.scale(scale, scale);
      ctx.beginPath();
      ctx.moveTo(0, -2);
      ctx.bezierCurveTo(-22, -34, -52, -26, -46, -2);
      ctx.bezierCurveTo(-40, 12, -18, 10, 0, 2);
      ctx.closePath();
      ctx.fillStyle = yellow;
      ctx.fill();
      ctx.strokeStyle = black;
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-40, -14);
      ctx.quadraticCurveTo(-46, -4, -40, 4);
      ctx.bezierCurveTo(-34, -4, -30, -12, -22, -18);
      ctx.closePath();
      ctx.fillStyle = black;
      ctx.fill();
      ell(ctx, -38, -10, 3, 2, yellow, -0.5);
      ell(ctx, -34, -2, 3, 2, yellow, -0.2);
      ctx.strokeStyle = 'rgba(50,40,30,.5)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-4, 0);
      ctx.quadraticCurveTo(-22, -18, -38, -16);
      ctx.moveTo(-6, 2);
      ctx.quadraticCurveTo(-22, -4, -34, 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, 2);
      ctx.bezierCurveTo(-16, 8, -38, 22, -28, 34);
      ctx.bezierCurveTo(-18, 40, -6, 24, 0, 8);
      ctx.closePath();
      ctx.fillStyle = yellowD;
      ctx.fill();
      ctx.strokeStyle = black;
      ctx.lineWidth = 3.4;
      ctx.stroke();
      ell(ctx, -22, 28, 5, 3.4, blue, -0.6);
      ell(ctx, -26, 30, 3, 2.2, orange, -0.6);
      ctx.restore();
    };
    drawWingPair(0.8 + Math.abs(flap) * 0.2, flap * 0.4);

    // Corps noir et fin
    ell(ctx, 0, 4, 4.4, 15, black);
    ell(ctx, 0, 2, 2.8, 10, '#4a4038');
    ell(ctx, 0, -11, 5.4, 5.4, black);
    // Petits yeux
    ell(ctx, -2.4, -11, 1.8, 2, '#f7f4ec');
    ell(ctx, 2.4, -11, 1.8, 2, '#f7f4ec');
    ell(ctx, -2.2, -11, 0.9, 1, black);
    ell(ctx, 2.6, -11, 0.9, 1, black);
    // Antennes en massue
    ctx.strokeStyle = black;
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-2, -15);
    ctx.quadraticCurveTo(-10, -28, -18 + Math.sin(t * 4) * 2, -32);
    ctx.moveTo(2, -15);
    ctx.quadraticCurveTo(10, -28, 18 - Math.sin(t * 4) * 2, -32);
    ctx.stroke();
    ell(ctx, -18 + Math.sin(t * 4) * 2, -32, 2.2, 2.2, black);
    ell(ctx, 18 - Math.sin(t * 4) * 2, -32, 2.2, 2.2, black);
    // Trompe en spirale
    ctx.strokeStyle = '#4a3c2a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, -7);
    ctx.quadraticCurveTo(-6, 0, -2, 8);
    ctx.stroke();
    ctx.restore();
  };

  SC.draw.libellule = function (ctx, t, mood) {
    var wing = Math.sin(t * 24) * 0.12;
    var bob = Math.sin(t * 2.8) * 1.4 * mood;
    var teal = '#3f9a9a', tealD = '#2f7478', tealL = '#8fd8d0', dark = '#1f3438', blue = '#5ab8d8';

    ctx.save();
    ctx.translate(0, -34 + bob);
    // Quatre ailes fines et translucides
    var wingDef = function (x, y, rx, ry, ang) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(ang);
      ell(ctx, 0, 0, rx, ry, 'rgba(225,248,250,.42)');
      ctx.strokeStyle = 'rgba(150,210,220,.45)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();
      // Veines
      ctx.strokeStyle = 'rgba(150,210,220,.35)';
      ctx.beginPath();
      ctx.moveTo(-rx * 0.8, 0);
      ctx.lineTo(rx * 0.8, 0);
      ctx.moveTo(0, -ry * 0.8);
      ctx.lineTo(0, ry * 0.8);
      ctx.stroke();
      ctx.restore();
    };
    wingDef(-10, -4, 28, 7.4, -0.3 + wing);
    wingDef(10, -4, 28, 7.4, 0.3 - wing);
    wingDef(-8, 4, 24, 6.2, 0.15 + wing * 0.6);
    wingDef(8, 4, 24, 6.2, -0.15 - wing * 0.6);

    // Long abdomen bleu et noir
    ell(ctx, 0, 22, 5.4, 28, dark);
    ell(ctx, 0, 22, 4.4, 25, teal);
    ell(ctx, 0, 20, 2.4, 18, blue);
    ctx.strokeStyle = dark;
    ctx.lineWidth = 2.6;
    for (var i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.moveTo(-4, 4 + i * 9);
      ctx.quadraticCurveTo(0, 6 + i * 9, 4, 4 + i * 9);
      ctx.stroke();
    }
    ell(ctx, 0, 49, 2.4, 4, tealD);
    // Thorax
    ell(ctx, 0, -8, 8, 10, teal);
    ell(ctx, 0, -10, 5.4, 7, tealL);
    // Tete et yeux immenses
    var hx = 0, hy = -22;
    ell(ctx, hx, hy, 10, 8.4, teal);
    ell(ctx, hx - 6, hy - 2, 5.4, 6, '#f7f4ec');
    ell(ctx, hx + 6, hy - 2, 5.4, 6, '#f7f4ec');
    ell(ctx, hx - 5.4, hy - 2, 3, 3.4, tealD);
    ell(ctx, hx + 6.6, hy - 2, 3, 3.4, tealD);
    ell(ctx, hx - 6, hy - 3.4, 1, 1, '#fff');
    ell(ctx, hx + 6, hy - 3.4, 1, 1, '#fff');
    ell(ctx, hx, hy + 4, 3, 1.8, 'rgba(230,170,180,.35)');
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(hx, hy + 2, 3.4, 0.25, Math.PI - 0.25);
    ctx.stroke();
    // Antennes tres fines
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-3, hy - 7);
    ctx.quadraticCurveTo(-10, hy - 15, -14 + Math.sin(t * 4) * 2, hy - 18);
    ctx.moveTo(3, hy - 7);
    ctx.quadraticCurveTo(10, hy - 15, 14 - Math.sin(t * 4) * 2, hy - 18);
    ctx.stroke();
    ctx.restore();
  };

  SC.draw.bourdon = function (ctx, t, mood) {
    var bob = Math.sin(t * 4.0) * 1.6 * mood;
    var wing = Math.sin(t * 38);
    var yellow = '#f2c14a', yellowD = '#d9a02e', black = '#2f2824', white = '#f7f4ec', orange = '#e88a3a';

    ctx.save();
    ctx.translate(0, -34 + bob);
    // Ailes plus petites et rondes
    ell(ctx, -8, -9, 14, 7.4, 'rgba(225,245,255,.42)', -0.5 + wing * 0.2);
    ell(ctx, 7, -10, 13, 6.4, 'rgba(225,245,255,.38)', -0.1 - wing * 0.2);

    // Corps rond et duveteux
    ell(ctx, -2, -2, 27, 20, black);
    ell(ctx, -3, -4, 24, 17, yellow);
    // Bandes noires douces
    ell(ctx, -12, -3, 6, 17, black, 0.05);
    ell(ctx, 3, -3, 6, 18, black, 0);
    // Touffes de poils
    ctx.strokeStyle = yellowD;
    ctx.lineWidth = 2;
    for (var i = 0; i < 9; i++) {
      ctx.beginPath();
      ctx.moveTo(-26 + i * 6, -18 - Math.sin(i) * 2);
      ctx.lineTo(-28 + i * 6, -24 - Math.sin(i) * 2);
      ctx.stroke();
    }
    // Petit dard
    ctx.fillStyle = black;
    ctx.beginPath();
    ctx.moveTo(-30, 4);
    ctx.lineTo(-37, 5);
    ctx.lineTo(-30, 8);
    ctx.closePath();
    ctx.fill();

    // Tete ronde
    var hx = 23, hy = -3;
    ell(ctx, hx, hy, 13, 12, black);
    ell(ctx, hx + 2, hy + 1, 10, 9, '#403632');
    // Grands yeux doux
    ell(ctx, hx + 3, hy - 2, 5, 5.4, '#f7f4ec');
    ell(ctx, hx + 4, hy - 2, 2.6, 3, '#1f1814');
    ell(ctx, hx + 3.2, hy - 3.4, 1, 1, '#fff');
    ell(ctx, hx + 2, hy + 5, 4, 2.4, 'rgba(230,160,120,.35)');
    ctx.strokeStyle = '#6a5a4a';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(hx + 4, hy + 3, 4, 0.25, Math.PI - 0.25);
    ctx.stroke();
    // Antennes
    ctx.strokeStyle = black;
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx, hy - 11);
    ctx.quadraticCurveTo(hx + 4, hy - 22, hx + 14 + Math.sin(t * 4) * 2, hy - 23);
    ctx.moveTo(hx - 4, hy - 10);
    ctx.quadraticCurveTo(hx - 8, hy - 20, hx - 4 + Math.sin(t * 4 + 1) * 2, hy - 24);
    ctx.stroke();
    ell(ctx, hx + 14 + Math.sin(t * 4) * 2, hy - 23, 2, 2, black);
    ell(ctx, hx - 4 + Math.sin(t * 4 + 1) * 2, hy - 24, 2, 2, black);
    // Pelotes de pollen orange sur les pattes
    ell(ctx, -10, 14, 6, 5.4, orange);
    ell(ctx, -11, 13, 3, 2.6, '#f7c14a');
    ell(ctx, 6, 15, 5, 4.4, orange);
    ell(ctx, 5, 14, 2.4, 2, '#f7c14a');
    // Petites pattes
    ctx.strokeStyle = black;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-14, 14);
    ctx.lineTo(-18, 22);
    ctx.moveTo(2, 15);
    ctx.lineTo(3, 23);
    ctx.moveTo(14, 12);
    ctx.lineTo(19, 19);
    ctx.stroke();
    ctx.restore();
  };

  SC.draw.herisson = function (ctx, t, mood) {
    var waddle = Math.sin(t * 5) * 0.05 * mood;
    var nose = Math.sin(t * 2.2) * 1.4 * mood;
    var brown = '#8a6a4a', brownD = '#6a4e36', brownL = '#b08a62', cream = '#e8d4b0', dark = '#2f241c', pink = '#e8a8a8';

    ctx.save();
    ctx.translate(0, -8);
    ctx.rotate(waddle);
    // Petites pattes qui trottinent
    ctx.strokeStyle = brownD;
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    var step = Math.sin(t * 7) * 2;
    ctx.beginPath();
    ctx.moveTo(-26, 8);
    ctx.lineTo(-28 + step, 18);
    ctx.moveTo(-10, 10);
    ctx.lineTo(-8 - step, 19);
    ctx.moveTo(10, 10);
    ctx.lineTo(12 + step, 19);
    ctx.moveTo(24, 8);
    ctx.lineTo(26 - step, 18);
    ctx.stroke();
    ell(ctx, -28 + step, 19, 4, 2.6, dark);
    ell(ctx, -8 - step, 20, 4, 2.6, dark);
    ell(ctx, 12 + step, 20, 4, 2.6, dark);
    ell(ctx, 26 - step, 19, 4, 2.6, dark);

    // Corps en dôme de piquants
    ell(ctx, -4, -8, 40, 26, brownD);
    ell(ctx, -4, -10, 36, 22, brown);
    // Piquants en arcs
    for (var r = 0; r < 3; r++) {
      var rad = 32 - r * 10;
      var n = 13 - r * 3;
      for (var i = 0; i < n; i++) {
        var a = Math.PI + (i + 0.5) / n * Math.PI;
        var bx = -4 + Math.cos(a) * rad;
        var by = -10 + Math.sin(a) * rad * 0.72;
        ctx.strokeStyle = r % 2 ? brownD : brownL;
        ctx.lineWidth = 2.6;
        ctxLine(ctx, bx, by, bx + Math.cos(a) * 10, by + Math.sin(a) * 8);
      }
    }
    // Ventre clair et visage
    ell(ctx, 20, 4, 20, 13, cream);
    ell(ctx, 34, 0, 16, 13, cream);
    // Museau pointu
    ell(ctx, 47 + nose, 3, 7, 5.4, cream);
    ell(ctx, 53 + nose, 2, 3.6, 3.2, pink, 0.2);
    ell(ctx, 54 + nose, 2.4, 1.8, 1.8, dark);
    // Oeil tendre
    ell(ctx, 39, -3, 4.4, 4.8, '#f7f4ec');
    ell(ctx, 39.6, -2.6, 2.4, 2.8, dark);
    ell(ctx, 38.8, -3.8, 0.9, 0.9, '#fff');
    ell(ctx, 42, 6, 5, 3, 'rgba(240,160,170,.45)');
    // Oreilles rondes
    ell(ctx, 28, -10, 7, 7.4, brownD);
    ell(ctx, 28, -10, 4.4, 4.8, pink);
    ell(ctx, 14, -16, 6.4, 6.8, brownD);
    ell(ctx, 14, -16, 4, 4.4, pink);
    // Petite feuille posee sur le dos
    ell(ctx, -6, -33, 12, 5.4, '#8fc04a', -0.35);
    ell(ctx, -6, -33, 8, 3.4, '#b8e07a', -0.35);
    line(ctx, -16, -30, 4, -36, '#5a8a34', 1.6);
    ctx.restore();
  };

  function ctxLine(ctx, x1, y1, x2, y2) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }

  SC.draw.rougegorge = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.2) * 1.2 * mood;
    var look = Math.sin(t * 1.4) * 0.14 * mood;
    var tail = Math.sin(t * 2.8) * 0.1 * mood;
    var olive = '#9a9a5a', oliveD = '#78783e', oliveL = '#c0c07a', orange = '#e86a3a', cream = '#f2ead8', dark = '#2f2a22', beak = '#4a3c2a';

    ctx.save();
    ctx.translate(0, -34 + bob);
    // Queue relevee
    ctx.save();
    ctx.translate(-20, 8);
    ctx.rotate(0.4 + tail);
    ell(ctx, -14, 0, 16, 5.4, oliveD, 0.1);
    ell(ctx, -14, -2, 13, 3.4, olive, 0.1);
    ctx.restore();

    // Corps rond
    ell(ctx, -2, 4, 24, 20, olive);
    ell(ctx, -2, 8, 18, 14, oliveL);
    // Poitrine rousse
    ell(ctx, 12, 2, 15, 14, orange);
    ell(ctx, 14, -2, 11, 9, '#f28a54');
    // Ventre creme
    ell(ctx, 6, 14, 14, 9, cream);

    // Aile repliee
    ell(ctx, -8, 4, 16, 10, oliveD, 0.25);
    ell(ctx, -8, 2, 13, 6, olive, 0.25);
    ctx.strokeStyle = 'rgba(60,58,30,.4)';
    ctx.lineWidth = 1.4;
    for (var i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(-16 + i * 5, -2 + i * 2);
      ctx.lineTo(-12 + i * 5, 10 + i * 1.4);
      ctx.stroke();
    }

    // Tete ronde tournee
    ctx.save();
    ctx.translate(18, -14);
    ctx.rotate(look);
    ell(ctx, 0, 0, 16, 15, olive);
    ell(ctx, 4, 3, 11, 10, orange);
    ell(ctx, -4, -5, 9, 6, oliveL, -0.2);
    // Gorge claire
    ell(ctx, 6, 7, 7, 5, cream);
    // Oeil vif
    ell(ctx, 6, -2, 4.4, 4.6, '#f7f4ec');
    ell(ctx, 7, -2, 2.6, 2.8, dark);
    ell(ctx, 6.2, -3.2, 0.9, 0.9, '#fff');
    ell(ctx, 10, 4, 4, 2.4, 'rgba(255,190,140,.5)');
    // Bec pointu
    ctx.fillStyle = beak;
    ctx.beginPath();
    ctx.moveTo(14, 1);
    ctx.lineTo(26, 4);
    ctx.lineTo(14, 7);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#2f2418';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(15, 4);
    ctx.lineTo(24, 4.4);
    ctx.stroke();
    ctx.restore();

    // Patte fine
    ctx.strokeStyle = beak;
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(2, 22);
    ctx.lineTo(2, 30);
    ctx.lineTo(-4, 32);
    ctx.moveTo(2, 30);
    ctx.lineTo(7, 32);
    ctx.stroke();
    ctx.restore();
  };
})(window.SC);
