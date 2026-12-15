(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.pteranodon = function (ctx, t, mood) {
    var flap = Math.sin(t * 5) * 0.26;
    var bob = Math.sin(t * 2.0) * 1.4 * mood;
    var wing = '#b8845a', wingD = '#8a5f3e', wingL = '#d8a878', body = '#c9a074', cream = '#f2e6cc', beak = '#e8c87a', beakD = '#b8944a', crest = '#d97a4a', crestD = '#b85a32', dark = '#3a2818';

    ctx.save();
    ctx.translate(0, -46 + bob);
    // Longue crete en arriere de la tete
    ctx.fillStyle = crest;
    ctx.beginPath();
    ctx.moveTo(2, -10);
    ctx.quadraticCurveTo(-16, -26, -38, -22);
    ctx.quadraticCurveTo(-20, -12, -4, -2);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -16, -16, 14, 3.4, crestD, -0.2);
    // Ailes membraneuses
    var drawWing = function (side) {
      ctx.save();
      ctx.scale(side, 1);
      ctx.rotate(flap * 0.35);
      ctx.beginPath();
      ctx.moveTo(4, -4);
      ctx.lineTo(24, -28);
      ctx.quadraticCurveTo(54, -20, 68, -4);
      ctx.quadraticCurveTo(45, 2, 34, 10);
      ctx.quadraticCurveTo(22, 14, 8, 10);
      ctx.closePath();
      ctx.fillStyle = wing;
      ctx.fill();
      ctx.strokeStyle = wingD;
      ctx.lineWidth = 2;
      ctx.stroke();
      // Membrane claire au centre
      ell(ctx, 30, -2, 18, 8, 'rgba(232,200,160,.45)', -0.2);
      // Doigt d'aile
      ctx.strokeStyle = wingD;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(6, -2);
      ctx.lineTo(24, -28);
      ctx.lineTo(56, -10);
      ctx.moveTo(24, -28);
      ctx.lineTo(34, 8);
      ctx.stroke();
      // Griffe sur le pli
      ell(ctx, 24, -28, 3.4, 2.4, cream, -0.4);
      ctx.restore();
    };
    drawWing(-1);
    drawWing(1);

    // Corps
    ell(ctx, 0, 2, 14, 17, body);
    ell(ctx, 0, 6, 9, 11, cream);
    ell(ctx, 0, -4, 11, 8, '#d8b084', -0.05);
    // Petites jambes et pieds palmés
    ctx.strokeStyle = wingD;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-5, 16);
    ctx.lineTo(-8, 24);
    ctx.moveTo(5, 16);
    ctx.lineTo(8, 24);
    ctx.stroke();
    ell(ctx, -9, 25, 5, 2.4, wingD, 0.2);
    ell(ctx, 9, 25, 5, 2.4, wingD, -0.2);

    // Tete et longue crete
    var hx = 10, hy = -16;
    ell(ctx, hx, hy, 12, 10, body);
    ell(ctx, hx + 3, hy + 3, 8, 6, cream);
    // Long bec pointu
    ctx.fillStyle = beak;
    ctx.beginPath();
    ctx.moveTo(hx + 8, hy - 2);
    ctx.lineTo(hx + 42, hy + 2);
    ctx.lineTo(hx + 8, hy + 6);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = beakD;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(hx + 10, hy + 2);
    ctx.lineTo(hx + 38, hy + 2.4);
    ctx.stroke();
    ell(ctx, hx + 24, hy + 0.6, 10, 1.4, 'rgba(255,246,210,.5)', -0.02);
    // Oeil
    ell(ctx, hx + 3, hy - 2, 3.8, 4, '#f7f4ec');
    ell(ctx, hx + 3.8, hy - 2, 2.2, 2.4, dark);
    ell(ctx, hx + 3, hy - 3, 0.8, 0.8, '#fff');
    ctx.restore();
  };

  SC.draw.dimorphodon = function (ctx, t, mood) {
    var flap = Math.sin(t * 8) * 0.28;
    var bob = Math.sin(t * 2.4) * 1.2 * mood;
    var wing = '#7a9a8a', wingD = '#5a7a6a', wingL = '#a8c8b4', body = '#8a9a78', cream = '#e8e4cc', beak = '#e8c87a', dark = '#2f3a2e', red = '#d97a5a';

    ctx.save();
    ctx.translate(0, -34 + bob);
    // Ailes courtes et arrondies
    var drawWing = function (side) {
      ctx.save();
      ctx.scale(side, 1);
      ctx.rotate(flap * 0.4);
      ctx.beginPath();
      ctx.moveTo(4, -4);
      ctx.lineTo(18, -22);
      ctx.quadraticCurveTo(40, -16, 48, -2);
      ctx.quadraticCurveTo(34, 4, 24, 12);
      ctx.quadraticCurveTo(14, 12, 6, 8);
      ctx.closePath();
      ctx.fillStyle = wing;
      ctx.fill();
      ctx.strokeStyle = wingD;
      ctx.lineWidth = 2;
      ctx.stroke();
      ell(ctx, 22, -2, 12, 6, 'rgba(200,228,210,.4)', -0.2);
      ctx.strokeStyle = wingD;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(6, 0);
      ctx.lineTo(18, -22);
      ctx.lineTo(40, -8);
      ctx.moveTo(18, -22);
      ctx.lineTo(24, 10);
      ctx.stroke();
      ctx.restore();
    };
    drawWing(-1);
    drawWing(1);

    // Corps dodu
    ell(ctx, 0, 4, 15, 16, body);
    ell(ctx, 0, 8, 10, 10, cream);
    // Petites pattes
    ctx.strokeStyle = wingD;
    ctx.lineWidth = 3.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-5, 18);
    ctx.lineTo(-8, 25);
    ctx.moveTo(5, 18);
    ctx.lineTo(8, 25);
    ctx.stroke();
    ell(ctx, -9, 26, 5, 2.4, wingD);
    ell(ctx, 9, 26, 5, 2.4, wingD);

    // Grosse tete et grand bec parti
    var hx = 8, hy = -14;
    ell(ctx, hx, hy, 16, 14, body);
    ell(ctx, hx + 2, hy + 3, 11, 9, cream);
    ell(ctx, hx - 6, hy - 8, 8, 5, wingL, -0.3);
    // Grand oeil
    ell(ctx, hx - 1, hy - 3, 4.4, 4.8, '#f7f4ec');
    ell(ctx, hx - 0.4, hy - 3, 2.6, 2.8, dark);
    ell(ctx, hx - 1.2, hy - 4.2, 0.9, 0.9, '#fff');
    // Bec profond avec grandes dents avant et petites dents arriere
    ctx.fillStyle = beak;
    ctx.beginPath();
    ctx.moveTo(hx + 8, hy - 4);
    ctx.quadraticCurveTo(hx + 26, hy - 6, hx + 34, hy + 2);
    ctx.quadraticCurveTo(hx + 24, hy + 10, hx + 8, hy + 8);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#b8944a';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(hx + 10, hy + 2);
    ctx.quadraticCurveTo(hx + 22, hy + 3, hx + 31, hy + 2);
    ctx.stroke();
    for (var d = 0; d < 3; d++) {
      ell(ctx, hx + 20 + d * 4, hy + 3, 1.2, 2.2, '#fffdf4');
      ell(ctx, hx + 10 + d * 2.4, hy + 1, 1, 1.5, '#fffdf4');
    }
    // Petite crete rougeatre
    ell(ctx, hx - 7, hy - 10, 5, 2.6, red, -0.4);
    ctx.restore();
  };

  SC.draw.rhamphorhynchus = function (ctx, t, mood) {
    var flap = Math.sin(t * 9) * 0.3;
    var bob = Math.sin(t * 2.2) * 1.2 * mood;
    var wing = '#c98a6a', wingD = '#9a6248', wingL = '#e8b494', body = '#b88468', cream = '#f2e6d0', beak = '#f2d488', beakD = '#c9a45a', red = '#d96a5a', dark = '#3a2418';

    ctx.save();
    ctx.translate(0, -32 + bob);
    // Longue queue avec voile en losange
    ctx.save();
    ctx.translate(-14, 4);
    ctx.rotate(0.08 + Math.sin(t * 2.4) * 0.06);
    ctx.strokeStyle = wingD;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-46, 4);
    ctx.stroke();
    ctx.fillStyle = red;
    ctx.beginPath();
    ctx.moveTo(-38, 3);
    ctx.lineTo(-48, -8);
    ctx.lineTo(-54, 4);
    ctx.lineTo(-46, 14);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -47, 3, 5, 2, 'rgba(255,220,190,.4)', 0.2);
    ctx.restore();
    // Ailes
    var drawWing = function (side) {
      ctx.save();
      ctx.scale(side, 1);
      ctx.rotate(flap * 0.4);
      ctx.beginPath();
      ctx.moveTo(4, -4);
      ctx.lineTo(18, -20);
      ctx.quadraticCurveTo(42, -16, 54, -2);
      ctx.quadraticCurveTo(36, 4, 24, 12);
      ctx.quadraticCurveTo(14, 12, 6, 8);
      ctx.closePath();
      ctx.fillStyle = wing;
      ctx.fill();
      ctx.strokeStyle = wingD;
      ctx.lineWidth = 2;
      ctx.stroke();
      ell(ctx, 24, -2, 14, 6, 'rgba(255,220,190,.4)', -0.2);
      ctx.strokeStyle = wingD;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(6, 0);
      ctx.lineTo(18, -20);
      ctx.lineTo(46, -8);
      ctx.moveTo(18, -20);
      ctx.lineTo(24, 10);
      ctx.stroke();
      ctx.restore();
    };
    drawWing(-1);
    drawWing(1);
    // Corps fin
    ell(ctx, 0, 2, 13, 14, body);
    ell(ctx, 0, 6, 9, 9, cream);
    // Petites pattes
    ctx.strokeStyle = wingD;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-4, 14);
    ctx.lineTo(-7, 22);
    ctx.moveTo(4, 14);
    ctx.lineTo(7, 22);
    ctx.stroke();
    ell(ctx, -8, 23, 4.4, 2.2, wingD);
    ell(ctx, 8, 23, 4.4, 2.2, wingD);
    // Tete et long bec a dents
    var hx = 8, hy = -12;
    ell(ctx, hx, hy, 13, 11, body);
    ell(ctx, hx + 3, hy + 3, 9, 7, cream);
    ell(ctx, hx + 2, hy - 2, 4.2, 4.6, '#f7f4ec');
    ell(ctx, hx + 2.8, hy - 2, 2.4, 2.6, dark);
    ell(ctx, hx + 2, hy - 3.2, 0.8, 0.8, '#fff');
    // Long bec
    ctx.fillStyle = beak;
    ctx.beginPath();
    ctx.moveTo(hx + 8, hy - 3);
    ctx.lineTo(hx + 34, hy + 2);
    ctx.lineTo(hx + 8, hy + 7);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = beakD;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(hx + 10, hy + 2);
    ctx.lineTo(hx + 30, hy + 2.4);
    ctx.stroke();
    for (var d = 0; d < 4; d++) {
      ell(ctx, hx + 16 + d * 4, hy + 2, 1, 2, '#fffdf4', 0.1);
    }
    ctx.restore();
  };

  SC.draw.meganeura = function (ctx, t, mood) {
    var wing = Math.sin(t * 22) * 0.1;
    var bob = Math.sin(t * 2.8) * 1.4 * mood;
    var teal = '#3f9a9a', tealD = '#2f7478', tealL = '#a8e8e0', amber = '#f2c86a', dark = '#1f3438', blue = '#5ab8d8', red = '#d95a4a';

    ctx.save();
    ctx.translate(0, -38 + bob);
    // Quatre grandes ailes de libellule geante
    var wingDef = function (x, y, rx, ry, ang) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(ang);
      ell(ctx, 0, 0, rx, ry, 'rgba(242,220,170,.55)');
      ctx.strokeStyle = 'rgba(190,140,70,.55)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();
      // Reseau de nervures
      ctx.strokeStyle = 'rgba(150,100,50,.4)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-rx * 0.86, 0);
      ctx.lineTo(rx * 0.86, 0);
      for (var v = -2; v <= 2; v++) {
        ctx.moveTo(v * rx * 0.26, -ry * 0.8);
        ctx.lineTo(v * rx * 0.26, ry * 0.8);
      }
      ctx.stroke();
      ell(ctx, rx * 0.52, -ry * 0.2, rx * 0.2, ry * 0.3, 'rgba(255,240,200,.35)', -0.2);
      ctx.restore();
    };
    wingDef(-12, -6, 36, 9, -0.24 + wing);
    wingDef(12, -6, 36, 9, 0.24 - wing);
    wingDef(-10, 4, 31, 7.4, 0.12 + wing * 0.6);
    wingDef(10, 4, 31, 7.4, -0.12 - wing * 0.6);
    // Long abdomen segmente
    ell(ctx, 0, 26, 6.4, 32, dark);
    ell(ctx, 0, 26, 5.4, 29, teal);
    ell(ctx, 0, 24, 3, 21, blue);
    ctx.strokeStyle = dark;
    ctx.lineWidth = 3;
    for (var i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.moveTo(-5, 6 + i * 9);
      ctx.quadraticCurveTo(0, 8 + i * 9, 5, 6 + i * 9);
      ctx.stroke();
    }
    ell(ctx, 0, 57, 3, 4.4, tealD);
    // Thorax
    ell(ctx, 0, -8, 9, 12, teal);
    ell(ctx, 0, -10, 6, 8, tealL);
    // Tete et yeux immenses
    var hx = 0, hy = -24;
    ell(ctx, hx, hy, 12, 10, teal);
    ell(ctx, hx - 7, hy - 2, 6.4, 7, '#f7f4ec');
    ell(ctx, hx + 7, hy - 2, 6.4, 7, '#f7f4ec');
    ell(ctx, hx - 6.4, hy - 2, 3.6, 4, tealD);
    ell(ctx, hx + 7.6, hy - 2, 3.6, 4, tealD);
    ell(ctx, hx - 7, hy - 3.6, 1.2, 1.2, '#fff');
    ell(ctx, hx + 7, hy - 3.6, 1.2, 1.2, '#fff');
    ell(ctx, hx, hy + 5, 3.4, 2, 'rgba(230,170,180,.4)');
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(hx, hy + 3, 4, 0.25, Math.PI - 0.25);
    ctx.stroke();
    // Antennes
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-3, hy - 9);
    ctx.quadraticCurveTo(-12, hy - 18, -16 + Math.sin(t * 4) * 2, hy - 22);
    ctx.moveTo(3, hy - 9);
    ctx.quadraticCurveTo(12, hy - 18, 16 - Math.sin(t * 4) * 2, hy - 22);
    ctx.stroke();
    ctx.restore();
  };

  SC.draw.ichthyosaur = function (ctx, t, mood) {
    var wag = Math.sin(t * 3.2 + 0.3) * 0.2 * mood;
    var fin = Math.sin(t * 2.6) * 0.12 * mood;
    var blue = '#6a9ab8', blueD = '#4a7a98', blueL = '#a8d0e0', cream = '#e8f0f0', dark = '#1f3348', eyeC = '#f2ead8';

    ctx.save();
    ctx.translate(0, -28);
    // Queue en croissant
    ctx.save();
    ctx.translate(-50, -4);
    ctx.rotate(wag);
    ctx.fillStyle = blueD;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-20, -28, -38, -26);
    ctx.quadraticCurveTo(-24, -8, -28, 0);
    ctx.quadraticCurveTo(-18, 16, -34, 26);
    ctx.quadraticCurveTo(-16, 16, 0, 0);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -14, -4, 12, 3.4, blue, 0.45);
    ctx.restore();
    // Corpulence de dauphin
    ctx.beginPath();
    ctx.moveTo(-50, -4);
    ctx.bezierCurveTo(-34, -28, 18, -32, 46, -8);
    ctx.quadraticCurveTo(58, 0, 46, 6);
    ctx.bezierCurveTo(18, 22, -28, 18, -50, 4);
    ctx.closePath();
    ctx.fillStyle = blue;
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-42, 2);
    ctx.bezierCurveTo(-26, 14, 16, 18, 42, 6);
    ctx.quadraticCurveTo(20, 14, -8, 12);
    ctx.quadraticCurveTo(-28, 10, -42, 2);
    ctx.closePath();
    ctx.fillStyle = cream;
    ctx.fill();
    ell(ctx, -10, -16, 30, 7, blueL, -0.05);
    // Grand aileron dorsal
    ctx.fillStyle = blueD;
    ctx.beginPath();
    ctx.moveTo(-2, -26);
    ctx.quadraticCurveTo(6, -48, 22, -24);
    ctx.closePath();
    ctx.fill();
    ell(ctx, 4, -32, 7, 3, blueL, -0.2);
    // Nageoires pectorales
    ell(ctx, 16, 12, 18, 7, blueD, 0.45 + fin);
    ell(ctx, 18, 11, 12, 4, blue, 0.45 + fin);
    // Tete et long museau
    var hx = 46, hy = -6;
    ell(ctx, hx, hy, 23, 17, blue);
    ell(ctx, hx + 4, hy + 4, 16, 11, cream);
    // Long rostre fin
    ctx.fillStyle = blue;
    ctx.beginPath();
    ctx.moveTo(hx + 14, hy - 10);
    ctx.lineTo(hx + 50, hy - 2);
    ctx.quadraticCurveTo(hx + 46, hy + 6, hx + 14, hy + 8);
    ctx.closePath();
    ctx.fill();
    ell(ctx, hx + 30, hy - 1, 12, 2, 'rgba(232,244,250,.4)', -0.05);
    for (var d = 0; d < 5; d++) {
      ell(ctx, hx + 24 + d * 4.4, hy + 4.4, 1.3, 2.2, '#fffdf4', 0.05);
    }
    // Immense oeil cercle d'os
    ell(ctx, hx + 4, hy - 4, 9, 9.4, '#e8e4d4');
    ell(ctx, hx + 4, hy - 4, 7, 7.4, eyeC);
    ell(ctx, hx + 5, hy - 4, 4.4, 4.8, dark);
    ell(ctx, hx + 3.4, hy - 6, 1.6, 1.6, '#fff');
    ell(ctx, hx + 12, hy + 8, 5, 2.8, 'rgba(230,160,160,.35)');
    // Petites bulles
    for (var b = 0; b < 3; b++) {
      ell(ctx, hx + 48 + b * 7, hy - 12 - b * 6, 3 - b * 0.5, 3 - b * 0.5, 'rgba(220,240,250,.5)');
    }
    ctx.restore();
  };

  SC.draw.archelon = function (ctx, t, mood) {
    var flipper = Math.sin(t * 2.4) * 0.18 * mood;
    var bob = Math.sin(t * 1.8) * 1.0 * mood;
    var shell = '#6f8a6a', shellD = '#4f6a4a', shellL = '#98b48a', skin = '#8a9a7a', skinD = '#6a7a5a', cream = '#e8e0c8', dark = '#2f3a2a', beak = '#d9c07a';
    ctx.save();
    ctx.translate(0, -30 + bob);
    // Grandes nageoires avant
    ell(ctx, 26, 12, 30, 9, skinD, 0.5 + flipper);
    ell(ctx, 28, 10, 22, 5, skin, 0.5 + flipper);
    ell(ctx, -20, 14, 22, 8, skinD, -0.5 - flipper);
    ell(ctx, -18, 12, 16, 4.4, skin, -0.5 - flipper);
    // Petite queue
    ell(ctx, -44, 4, 10, 5, skinD, 0.1);
    // Carapace en cuir
    ctx.beginPath();
    ctx.ellipse(0, 0, 46, 28, 0, 0, Math.PI * 2);
    ctx.fillStyle = shellD;
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(0, -2, 42, 24, 0, 0, Math.PI * 2);
    ctx.fillStyle = shell;
    ctx.fill();
    ell(ctx, -10, -12, 24, 9, shellL, -0.15);
    // Crêtes longitudinales de la carapace
    ctx.strokeStyle = 'rgba(40,60,40,.4)';
    ctx.lineWidth = 2.4;
    for (var r = -1; r <= 1; r++) {
      ctx.beginPath();
      ctx.moveTo(-36, r * 9);
      ctx.quadraticCurveTo(0, r * 12 - 4, 36, r * 9);
      ctx.stroke();
    }
    ell(ctx, 4, 10, 26, 8, skinD, 0);
    // Tete massive
    var hx = 48, hy = 2;
    ell(ctx, hx, hy, 19, 15, skin);
    ell(ctx, hx + 3, hy + 3, 14, 10, cream);
    // Bec corne
    ctx.fillStyle = beak;
    ctx.beginPath();
    ctx.moveTo(hx + 12, hy - 4);
    ctx.quadraticCurveTo(hx + 26, hy, hx + 22, hy + 9);
    ctx.quadraticCurveTo(hx + 16, hy + 6, hx + 10, hy + 6);
    ctx.closePath();
    ctx.fill();
    // Oeil doux
    ell(ctx, hx + 2, hy - 4, 4.4, 4.8, '#f7f4ec');
    ell(ctx, hx + 2.8, hy - 4, 2.6, 2.8, dark);
    ell(ctx, hx + 2, hy - 5.2, 0.9, 0.9, '#fff');
    ell(ctx, hx + 6, hy + 5, 4, 2.2, 'rgba(230,160,150,.35)');
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(hx + 8, hy + 6, 3, 0.25, Math.PI - 0.25);
    ctx.stroke();
    // Motifs d'ecailles sur les nageoires
    ell(ctx, 36, 17, 8, 2.6, 'rgba(220,230,200,.35)', 0.5);
    ell(ctx, -28, 18, 6, 2.2, 'rgba(220,230,200,.3)', -0.5);
    // Bulles
    for (var b = 0; b < 3; b++) {
      ell(ctx, hx + 24 + b * 6, hy - 14 - b * 6, 3 - b * 0.5, 3 - b * 0.5, 'rgba(220,240,250,.45)');
    }
    ctx.restore();
  };
})(window.SC);
