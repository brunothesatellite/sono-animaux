(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.compsognathus = function (ctx, t, mood) {
    var step = Math.sin(t * 8) * 0.14 * mood;
    var tail = Math.sin(t * 4) * 0.12 * mood;
    var green = '#8fae5a', greenD = '#6a8a3e', greenL = '#c0d88a', cream = '#f2ead0', dark = '#2f3a1e', stripe = '#5a7a34';

    ctx.save();
    ctx.translate(0, -6);
    // Longue queue fine
    ctx.save();
    ctx.translate(-22, -12);
    ctx.rotate(0.15 + tail);
    ctx.strokeStyle = greenD;
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-18, -4, -38, 2);
    ctx.stroke();
    ctx.strokeStyle = green;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, -1);
    ctx.quadraticCurveTo(-18, -5, -37, 1);
    ctx.stroke();
    ctx.restore();
    // Patte arriere
    ctx.strokeStyle = greenD;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-8, -6);
    ctx.lineTo(-14, 4);
    ctx.lineTo(-8 + step * 12, 12);
    ctx.moveTo(-2, -6);
    ctx.lineTo(2, 4);
    ctx.lineTo(8 - step * 12, 12);
    ctx.stroke();
    ell(ctx, -9 + step * 12, 13, 5, 2.4, greenD);
    ell(ctx, 7 - step * 12, 13, 5, 2.4, greenD);
    // Petits bras
    ctx.strokeStyle = greenD;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(8, -10);
    ctx.lineTo(14, -6);
    ctx.lineTo(18, -8);
    ctx.stroke();
    // Corps leger
    ell(ctx, -4, -12, 20, 12, green, -0.05);
    ell(ctx, -4, -8, 15, 6, cream);
    ell(ctx, -8, -18, 14, 6, greenL, -0.1);
    // Bandes sur le dos
    ctx.strokeStyle = stripe;
    ctx.lineWidth = 2.4;
    for (var i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(-14 + i * 7, -21);
      ctx.lineTo(-16 + i * 7, -16);
      ctx.stroke();
    }
    // Cou et tete
    ctx.strokeStyle = green;
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(10, -16);
    ctx.quadraticCurveTo(18, -24, 20, -30);
    ctx.stroke();
    var hx = 24, hy = -32;
    ell(ctx, hx, hy, 12, 9, green);
    ell(ctx, hx + 4, hy + 2, 8, 6, greenL);
    ell(ctx, hx + 12, hy + 1, 4, 3, greenD);
    // Grand oeil
    ell(ctx, hx + 2, hy - 2, 3.8, 4, '#f7f4ec');
    ell(ctx, hx + 2.8, hy - 2, 2.2, 2.4, dark);
    ell(ctx, hx + 2, hy - 3, 0.8, 0.8, '#fff');
    // Petit sourire et dent
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(hx + 5, hy + 4);
    ctx.quadraticCurveTo(hx + 9, hy + 6, hx + 13, hy + 3);
    ctx.stroke();
    ell(ctx, hx + 9, hy + 5, 1.2, 1.8, '#fffdf4');
    // Petites plumes sur la tete
    ell(ctx, hx - 6, hy - 7, 5, 2.4, greenD, -0.5);
    ctx.restore();
  };

  SC.draw.velociraptor = function (ctx, t, mood) {
    var step = Math.sin(t * 6) * 0.14 * mood;
    var tail = Math.sin(t * 3) * 0.1 * mood;
    var brown = '#b87a4a', brownD = '#8a5632', brownL = '#e0ae74', cream = '#f2e6cc', blue = '#5a8aa8', blueD = '#3f6a88', dark = '#2f1e14';

    ctx.save();
    ctx.translate(0, -8);
    // Queue rigide avec plumes
    ctx.save();
    ctx.translate(-26, -18);
    ctx.rotate(0.18 + tail);
    ctx.strokeStyle = brownD;
    ctx.lineWidth = 11;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-22, -6, -46, 2);
    ctx.stroke();
    ctx.strokeStyle = brown;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(0, -1);
    ctx.quadraticCurveTo(-22, -7, -45, 1);
    ctx.stroke();
    // Plumes bleues au bout
    ell(ctx, -50, 2, 12, 4, blue, 0.1);
    ell(ctx, -48, -2, 10, 3.4, blueD, -0.2);
    ctx.restore();
    // Pattes arriere avec griffe en faucille
    ctx.strokeStyle = brownD;
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-10, -10);
    ctx.lineTo(-18, 2);
    ctx.lineTo(-10 + step * 16, 16);
    ctx.moveTo(-2, -10);
    ctx.lineTo(4, 2);
    ctx.lineTo(12 - step * 16, 16);
    ctx.stroke();
    ell(ctx, -10 + step * 16, 17, 7, 3.4, brownD);
    ell(ctx, 12 - step * 16, 17, 7, 3.4, brownD);
    // Grande griffe en faucille
    ctx.strokeStyle = '#f2ead8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-5 + step * 16, 18);
    ctx.lineTo(-2 + step * 16, 13);
    ctx.moveTo(17 - step * 16, 18);
    ctx.lineTo(20 - step * 16, 13);
    ctx.stroke();
    // Petits bras avec plumes
    ctx.strokeStyle = brown;
    ctx.lineWidth = 4.4;
    ctx.beginPath();
    ctx.moveTo(10, -18);
    ctx.lineTo(18, -12);
    ctx.lineTo(22, -16);
    ctx.stroke();
    ell(ctx, 20, -14, 7, 3.4, blue, -0.3);
    // Corps emplume
    ell(ctx, -4, -20, 24, 14, brown, -0.05);
    ell(ctx, -4, -15, 18, 8, cream);
    ell(ctx, -8, -27, 17, 7, brownL, -0.1);
    // Plumes bleues sur le dos
    ell(ctx, -14, -26, 9, 4, blue, -0.4);
    ell(ctx, -6, -30, 8, 3.4, blueD, -0.2);
    ell(ctx, -20, -20, 8, 3.4, blueD, -0.1);
    // Cou et tete
    ctx.strokeStyle = brown;
    ctx.lineWidth = 11;
    ctx.beginPath();
    ctx.moveTo(12, -24);
    ctx.quadraticCurveTo(22, -34, 22, -42);
    ctx.stroke();
    ctx.strokeStyle = cream;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(16, -24);
    ctx.quadraticCurveTo(24, -34, 24, -41);
    ctx.stroke();
    var hx = 24, hy = -46;
    ell(ctx, hx, hy, 15, 10, brown, -0.06);
    ell(ctx, hx + 5, hy + 2, 10, 7, brownL, -0.06);
    ell(ctx, hx + 16, hy + 3, 6, 4, brownD, -0.06);
    // Oeil jaune vif
    ell(ctx, hx + 3, hy - 2, 4, 4.2, '#f7f4ec');
    ell(ctx, hx + 3.8, hy - 2, 2.4, 2.6, '#e8b02a');
    ell(ctx, hx + 4, hy - 2, 1.4, 1.6, dark);
    ell(ctx, hx + 3, hy - 3, 0.8, 0.8, '#fff');
    // Machoire et petites dents
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(hx + 6, hy + 4);
    ctx.quadraticCurveTo(hx + 12, hy + 6, hx + 17, hy + 3);
    ctx.stroke();
    for (var d = 0; d < 3; d++) {
      ell(ctx, hx + 9 + d * 2.6, hy + 5, 1.1, 1.8, '#fffdf4');
    }
    // Plumes sur la tete
    ell(ctx, hx - 8, hy - 6, 7, 3, blue, -0.5);
    ell(ctx, hx - 12, hy - 2, 6, 2.6, blueD, 0.1);
    ctx.restore();
  };

  SC.draw.microraptor = function (ctx, t, mood) {
    var flap = Math.sin(t * 10) * 0.18;
    var bob = Math.sin(t * 2.4) * 1.2 * mood;
    var dark = '#2f3a52', darkD = '#1f2838', darkL = '#5a6a8a', sheen = '#3f6a7a', cream = '#e8e4d8', gold = '#e8c06a', feather = '#4a6a8e';

    ctx.save();
    ctx.translate(4, -2 + bob);
    // Longue queue fine à fanion de plumes
    ctx.save();
    ctx.translate(-22, -38);
    ctx.rotate(0.08 + Math.sin(t * 2) * 0.05);
    ctx.strokeStyle = darkD;
    ctx.lineWidth = 4.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-18, 2, -34, -2);
    ctx.stroke();
    // Fanion de plumes en losange
    ctx.fillStyle = feather;
    ctx.beginPath();
    ctx.moveTo(-28, -3);
    ctx.lineTo(-46, -10);
    ctx.lineTo(-40, -2);
    ctx.lineTo(-47, 5);
    ctx.lineTo(-28, 2);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -37, -2, 7, 3, sheen, -0.15);
    ctx.restore();
    // Ailes à plumes
    var drawFeatherWing = function (x, y, len, ang, col) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(ang + flap * 0.5);
      ctx.fillStyle = col;
      for (var i = 0; i < 5; i++) {
        var k = i / 4;
        ell(ctx, -len * 0.1 - i * 4, -len * 0.28 + i * 7, len * 0.5, 4.4, i % 2 ? feather : darkL, -0.5 + k * 0.32);
      }
      ctx.fillStyle = dark;
      for (var j = 0; j < 4; j++) {
        ell(ctx, 4 + j * 2, -4 + j * 4, len * 0.34, 4.2, darkD, -0.25);
      }
      ctx.restore();
    };
    // Ailes avant et arrière
    drawFeatherWing(4, -40, 48, -0.55, dark);
    drawFeatherWing(-10, -38, 38, 0.35, darkD);
    drawFeatherWing(-2, -24, 30, 1.25, darkD);
    // Corps élancé
    ell(ctx, -2, -32, 21, 12, dark);
    ell(ctx, -2, -28, 15, 6.4, cream);
    ell(ctx, -6, -38, 13, 5, darkL, -0.08);
    // Cuisses et pattes griffues
    ctx.strokeStyle = darkD;
    ctx.lineWidth = 4.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-8, -25);
    ctx.lineTo(-12, -12);
    ctx.lineTo(-6, -8);
    ctx.moveTo(6, -25);
    ctx.lineTo(10, -12);
    ctx.lineTo(16, -8);
    ctx.stroke();
    ell(ctx, -5, -8, 3.2, 1.8, gold, 0.2);
    ell(ctx, 17, -8, 3.2, 1.8, gold, 0.2);
    // Cou et tête de petit raptor
    var hx = 21, hy = -42;
    ell(ctx, 13, -36, 8, 6, darkL, 0.5);
    ell(ctx, hx, hy, 11, 8.6, dark);
    ell(ctx, hx + 5, hy + 2, 7.4, 5.2, darkL);
    // Museau pointu et mâchoire
    ctx.fillStyle = darkD;
    ctx.beginPath();
    ctx.moveTo(hx + 9, hy - 3);
    ctx.lineTo(hx + 24, hy + 1);
    ctx.lineTo(hx + 10, hy + 4);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = cream;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(hx + 12, hy + 2);
    ctx.lineTo(hx + 20, hy + 1);
    ctx.stroke();
    // Petite crête de plumes
    for (var c = 0; c < 3; c++) {
      ell(ctx, hx - 5 - c * 2, hy - 6 - c * 2.6, 7, 2.4, c % 2 ? sheen : darkL, -0.75);
    }
    // Œil vif
    ell(ctx, hx + 3, hy - 2, 3.4, 3.6, '#f7f4ec');
    ell(ctx, hx + 3.8, hy - 2, 2, 2.2, gold);
    ell(ctx, hx + 4.2, hy - 2, 1.1, 1.3, darkD);
    ell(ctx, hx + 3, hy - 3, 0.7, 0.7, '#fff');
    ctx.restore();
  };
  SC.draw.protoceratops = function (ctx, t, mood) {
    var bob = Math.sin(t * 3.0) * 0.8 * mood;
    var step = Math.sin(t * 4.4) * 0.1 * mood;
    var tan = '#c8a878', tanD = '#a08052', tanL = '#e8cc9e', cream = '#f7eed8', frill = '#d97a5a', frillD = '#b85a42', frillL = '#e89a7a', dark = '#3a2a1a', beak = '#6f5a3e';

    ctx.save();
    ctx.translate(0, -6);
    // Pattes courtes
    ctx.strokeStyle = tanD;
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    var sw = step * 10;
    ctx.beginPath();
    ctx.moveTo(-18, -2);
    ctx.lineTo(-20 + sw, 10);
    ctx.moveTo(-8, 0);
    ctx.lineTo(-6 - sw, 11);
    ctx.moveTo(10, 0);
    ctx.lineTo(12 + sw, 11);
    ctx.moveTo(18, -2);
    ctx.lineTo(20 - sw, 10);
    ctx.stroke();
    ell(ctx, -20 + sw, 11, 6, 3, dark);
    ell(ctx, -6 - sw, 12, 6, 3, dark);
    ell(ctx, 12 + sw, 12, 6, 3, dark);
    ell(ctx, 20 - sw, 11, 6, 3, dark);
    // Corps rond
    ell(ctx, 0, -12 + bob, 30, 17, tan, 0.04);
    ell(ctx, 0, -6 + bob, 24, 10, cream);
    ell(ctx, -2, -22 + bob, 22, 8, tanL, 0.04);
    // Petite queue
    ell(ctx, -30, -12 + bob, 9, 5, tanD, 0.2);
    // Grande collerette osseuse derrière la tête
    var hx = 26, hy = -16 + bob;
    ctx.save();
    ctx.translate(hx - 12, hy - 5);
    ctx.rotate(-0.18);
    ell(ctx, 0, 0, 17, 19, frillD);
    ell(ctx, 1, 0, 14, 16, frill);
    ell(ctx, 1, -3, 9, 10, frillL, -0.2);
    // Petits boutons sur la collerette
    ell(ctx, -12, -10, 2.6, 2.6, frillD);
    ell(ctx, -15, 0, 2.6, 2.6, frillD);
    ell(ctx, -12, 10, 2.6, 2.6, frillD);
    ell(ctx, -5, -13, 2.6, 2.6, frillD);
    ell(ctx, -5, 13, 2.6, 2.6, frillD);
    ctx.restore();
    // Tête et face
    ell(ctx, hx, hy, 19, 15, tan);
    ell(ctx, hx + 5, hy + 4, 13, 10, cream);
    // Bec de perroquet
    ctx.fillStyle = beak;
    ctx.beginPath();
    ctx.moveTo(hx + 10, hy - 2);
    ctx.quadraticCurveTo(hx + 25, hy, hx + 23, hy + 10);
    ctx.quadraticCurveTo(hx + 16, hy + 7, hx + 8, hy + 7);
    ctx.closePath();
    ctx.fill();
    ell(ctx, hx + 17, hy + 2, 3.4, 1.2, 'rgba(255,240,210,.4)', -0.2);
    // Oeil
    ell(ctx, hx + 4, hy - 3, 4, 4.2, '#f7f4ec');
    ell(ctx, hx + 4.8, hy - 3, 2.2, 2.6, dark);
    ell(ctx, hx + 4, hy - 4, 0.8, 0.8, '#fff');
    ell(ctx, hx + 6, hy + 4, 3.4, 2, 'rgba(230,160,140,.4)');
    // Petite corne sur le nez
    ell(ctx, hx + 15, hy + 1, 2.6, 3.8, tanD, 0.3);
    ctx.restore();
  };
  SC.draw.dryosaurus = function (ctx, t, mood) {
    var step = Math.sin(t * 6) * 0.14 * mood;
    var tail = Math.sin(t * 3) * 0.1 * mood;
    var green = '#8fae6a', greenD = '#6a8a48', greenL = '#c0dc98', cream = '#f2eed4', dark = '#2f3a1e', stripe = '#6a8a4a';

    ctx.save();
    ctx.translate(0, -8);
    // Longue queue
    ctx.save();
    ctx.translate(-26, -18);
    ctx.rotate(0.12 + tail);
    ctx.strokeStyle = greenD;
    ctx.lineWidth = 13;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-22, -4, -46, 4);
    ctx.stroke();
    ctx.strokeStyle = green;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(0, -1);
    ctx.quadraticCurveTo(-22, -5, -45, 3);
    ctx.stroke();
    ctx.restore();
    // Longues pattes arriere
    ctx.strokeStyle = greenD;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-10, -8);
    ctx.lineTo(-18, 4);
    ctx.lineTo(-10 + step * 18, 16);
    ctx.moveTo(0, -8);
    ctx.lineTo(6, 4);
    ctx.lineTo(12 - step * 18, 16);
    ctx.stroke();
    ell(ctx, -10 + step * 18, 17, 8, 3.4, greenD);
    ell(ctx, 12 - step * 18, 17, 8, 3.4, greenD);
    // Petits bras
    ctx.strokeStyle = greenD;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(12, -18);
    ctx.lineTo(20, -12);
    ctx.lineTo(24, -15);
    ctx.stroke();
    // Corps
    ell(ctx, -4, -18, 26, 15, green, -0.05);
    ell(ctx, -4, -13, 20, 9, cream);
    ell(ctx, -8, -26, 18, 7, greenL, -0.1);
    // Rayures
    ctx.strokeStyle = stripe;
    ctx.lineWidth = 3;
    for (var i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(-16 + i * 8, -30);
      ctx.lineTo(-18 + i * 8, -22);
      ctx.stroke();
    }
    // Long cou et petite tete
    ctx.strokeStyle = green;
    ctx.lineWidth = 11;
    ctx.beginPath();
    ctx.moveTo(14, -24);
    ctx.quadraticCurveTo(24, -34, 24, -44);
    ctx.stroke();
    ctx.strokeStyle = cream;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(18, -24);
    ctx.quadraticCurveTo(27, -34, 27, -43);
    ctx.stroke();
    var hx = 26, hy = -48;
    ell(ctx, hx, hy, 13, 9, green);
    ell(ctx, hx + 5, hy + 2, 9, 6, greenL);
    ell(ctx, hx + 14, hy + 2, 5, 3.4, greenD);
    // Oeil doux
    ell(ctx, hx + 3, hy - 2, 3.8, 4, '#f7f4ec');
    ell(ctx, hx + 3.8, hy - 2, 2.2, 2.4, dark);
    ell(ctx, hx + 3, hy - 3, 0.8, 0.8, '#fff');
    ell(ctx, hx + 7, hy + 5, 3, 1.8, 'rgba(230,170,140,.35)');
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(hx + 8, hy + 4);
    ctx.quadraticCurveTo(hx + 12, hy + 6, hx + 15, hy + 3);
    ctx.stroke();
    ctx.restore();
  };

  SC.draw.gallimimus = function (ctx, t, mood) {
    var step = Math.sin(t * 7) * 0.16 * mood;
    var tail = Math.sin(t * 3.2) * 0.08 * mood;
    var tan = '#d0b484', tanD = '#a88c5a', tanL = '#eddaa8', cream = '#f7eed8', dark = '#3a2e1e', feather = '#e8d4a8';

    ctx.save();
    ctx.translate(0, -12);
    // Queue en panache de plumes
    ctx.save();
    ctx.translate(-24, -24);
    ctx.rotate(0.1 + tail);
    ctx.strokeStyle = tanD;
    ctx.lineWidth = 12;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-22, -6, -46, 0);
    ctx.stroke();
    ctx.strokeStyle = tan;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(0, -1);
    ctx.quadraticCurveTo(-22, -7, -45, -1);
    ctx.stroke();
    for (var f = 0; f < 3; f++) {
      ell(ctx, -48 - f * 2, -4 + f * 4, 12, 3.4, f === 1 ? tanL : feather, 0.2 - f * 0.2);
    }
    ctx.restore();
    // Longues pattes fines d'autruche
    ctx.strokeStyle = tanD;
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-8, -10);
    ctx.lineTo(-16, 6);
    ctx.lineTo(-8 + step * 22, 22);
    ctx.moveTo(0, -10);
    ctx.lineTo(8, 6);
    ctx.lineTo(14 - step * 22, 22);
    ctx.stroke();
    ell(ctx, -8 + step * 22, 23, 8, 3.4, tanD);
    ell(ctx, 14 - step * 22, 23, 8, 3.4, tanD);
    // Bras emplumes
    ctx.strokeStyle = tan;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(12, -24);
    ctx.quadraticCurveTo(22, -18, 24, -10);
    ctx.stroke();
    ell(ctx, 22, -18, 9, 3.6, feather, -0.5);
    ell(ctx, 24, -12, 8, 3.2, tanL, -0.7);
    // Corps emplume
    ell(ctx, -2, -22, 24, 16, tan, -0.08);
    ell(ctx, -2, -16, 18, 9, cream);
    ell(ctx, -6, -30, 17, 7, tanL, -0.1);
    // Plumes ebouriffees
    ell(ctx, -14, -30, 8, 3.4, feather, -0.5);
    ell(ctx, -4, -34, 8, 3.2, feather, -0.2);
    ell(ctx, -22, -24, 7, 3, tanL, -0.3);
    // Long cou S
    ctx.strokeStyle = tan;
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(12, -28);
    ctx.bezierCurveTo(24, -34, 18, -46, 26, -54);
    ctx.stroke();
    ctx.strokeStyle = cream;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(16, -28);
    ctx.bezierCurveTo(27, -34, 21, -46, 28, -53);
    ctx.stroke();
    var hx = 28, hy = -58;
    ell(ctx, hx, hy, 12, 8, tan);
    ell(ctx, hx + 5, hy + 2, 8, 5.4, tanL);
    ell(ctx, hx + 13, hy + 2, 5, 3.4, tanD);
    // Oeil
    ell(ctx, hx + 3, hy - 2, 3.4, 3.6, '#f7f4ec');
    ell(ctx, hx + 3.8, hy - 2, 2, 2.2, dark);
    ell(ctx, hx + 3, hy - 2.8, 0.7, 0.7, '#fff');
    // Bec sans dents
    ctx.fillStyle = tanD;
    ctx.beginPath();
    ctx.moveTo(hx + 10, hy - 1);
    ctx.lineTo(hx + 18, hy + 2);
    ctx.lineTo(hx + 10, hy + 5);
    ctx.closePath();
    ctx.fill();
    ell(ctx, hx + 7, hy + 4, 3, 1.8, 'rgba(230,170,140,.35)');
    // Petite crete de plumes
    ell(ctx, hx - 5, hy - 6, 6, 2.4, feather, -0.5);
    ctx.restore();
  };
})(window.SC);
