(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.lapinlune = function (ctx, t, mood) {
    var hop = Math.abs(Math.sin(t * 3.0)) * 1.2 * mood;
    var ear = Math.sin(t * 2.2) * 0.1 * mood;
    var glowP = 0.6 + 0.4 * Math.sin(t * 1.8);
    var white = '#f2eeff', whiteD = '#cfc4ee', cream = '#fffdf8', pink = '#f2b0d8', lavender = '#c9b4f0', gold = '#ffe9a0', dark = '#3a3360';

    ctx.save();
    ctx.translate(0, -8 - hop);
    SC.draw.glow(ctx, 0, -22, 48 * glowP, '#e0d4ff', 0.25);
    // Corps assis
    ell(ctx, -6, -6, 24, 21, white);
    ell(ctx, -6, 0, 18, 14, whiteD);
    ell(ctx, -2, 4, 12, 8, cream);
    // Grandes pattes arriere
    ell(ctx, -20, 10, 12, 9, whiteD, 0.2);
    ell(ctx, -22, 14, 7, 3.4, lavender, 0.1);
    // Petites pattes avant
    ell(ctx, 8, 8, 5, 9, cream, 0.1);
    ell(ctx, 15, 9, 5, 8, white, 0.15);
    // Queue en pompon lumineux
    ell(ctx, -30, -2, 8, 8, cream);
    ell(ctx, -31, -4, 5, 4, lavender, -0.2);
    // Tete
    var hx = 14, hy = -20;
    ell(ctx, hx, hy, 16, 14, white);
    ell(ctx, hx + 2, hy + 4, 11, 9, cream);
    ell(ctx, hx - 4, hy - 6, 8, 5, '#fff', -0.2);
    // Oreilles tres longues
    ctx.save();
    ctx.translate(hx - 7, hy - 10);
    ctx.rotate(-0.22 + ear);
    ell(ctx, -2, -16, 6.4, 19, white);
    ell(ctx, -2, -16, 3.4, 15, pink);
    ell(ctx, -3, -33, 4, 4, gold);
    ctx.restore();
    ctx.save();
    ctx.translate(hx + 5, hy - 11);
    ctx.rotate(0.16 - ear);
    ell(ctx, 0, -16, 6.4, 19, whiteD);
    ell(ctx, 0, -16, 3.4, 15, pink);
    ell(ctx, -1, -33, 4, 4, gold);
    ctx.restore();
    // Grands yeux
    ell(ctx, hx - 3, hy - 2, 4.4, 4.8, '#f7f4ec');
    ell(ctx, hx + 7, hy - 2, 4.4, 4.8, '#f7f4ec');
    ell(ctx, hx - 2.4, hy - 2, 2.4, 2.8, dark);
    ell(ctx, hx + 7.6, hy - 2, 2.4, 2.8, dark);
    ell(ctx, hx - 3.2, hy - 3.2, 0.9, 0.9, '#fff');
    ell(ctx, hx + 6.8, hy - 3.2, 0.9, 0.9, '#fff');
    ell(ctx, hx - 10, hy + 4, 3.4, 2, 'rgba(242,176,216,.6)');
    ell(ctx, hx + 13, hy + 4, 3.2, 2, 'rgba(242,176,216,.6)');
    ell(ctx, hx + 2, hy + 4, 2.6, 2, pink);
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(hx + 2, hy + 6);
    ctx.quadraticCurveTo(hx - 2, hy + 9, hx - 4, hy + 7);
    ctx.moveTo(hx + 2, hy + 6);
    ctx.quadraticCurveTo(hx + 6, hy + 9, hx + 8, hy + 7);
    ctx.stroke();
    // Croissant de lune sur le front
    ctx.fillStyle = 'rgba(255,232,154,.95)';
    ctx.beginPath();
    ctx.arc(hx + 2, hy - 9, 4.4, 0.4, Math.PI * 2 - 0.4);
    ctx.arc(hx + 3.4, hy - 10, 3.4, Math.PI * 2 - 0.3, 0.3, true);
    ctx.closePath();
    ctx.fill();
    // Petites etoiles autour
    var stars = [[-26, -32, 0.8], [28, -38, 0.7], [-34, 8, 0.6], [30, 2, 0.9]];
    for (var s = 0; s < stars.length; s++) {
      var st = stars[s];
      var tw = 0.5 + 0.5 * Math.sin(t * 2.8 + s * 1.4);
      ell(ctx, st[0], st[1], 2.4 * st[2] * (0.7 + 0.3 * tw), 2.4 * st[2] * (0.7 + 0.3 * tw), 'rgba(255,240,180,' + (0.4 + 0.5 * tw).toFixed(2) + ')');
    }
    ctx.restore();
  };

  SC.draw.luciolefee = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.2) * 1.6 * mood;
    var wing = Math.sin(t * 24) * 0.35;
    var pulse = 0.55 + 0.45 * Math.sin(t * 2.8);
    var mint = '#a8f7d8', mintD = '#5fc9a8', mintL = '#e0fff4', gold = '#ffe9a0', pink = '#f2b0d8', dark = '#2f4a44';

    ctx.save();
    ctx.translate(0, -34 + bob);
    SC.draw.glow(ctx, 0, 4, 52 * (0.7 + 0.3 * pulse), '#a8f7d8', 0.4);
    // Ailes de fee
    var drawWing = function (side) {
      ctx.save();
      ctx.scale(side, 1);
      ctx.rotate(wing * 0.4);
      ctx.beginPath();
      ctx.moveTo(4, -2);
      ctx.bezierCurveTo(18, -28, 40, -26, 34, -6);
      ctx.bezierCurveTo(28, 4, 14, 4, 4, 2);
      ctx.closePath();
      ctx.fillStyle = 'rgba(200,250,240,.5)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.7)';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ell(ctx, 20, -14, 8, 5, 'rgba(255,255,255,.45)', -0.4);
      ctx.beginPath();
      ctx.moveTo(4, 4);
      ctx.bezierCurveTo(14, 10, 28, 18, 24, 28);
      ctx.bezierCurveTo(16, 32, 8, 20, 4, 10);
      ctx.closePath();
      ctx.fillStyle = 'rgba(242,176,216,.4)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.65)';
      ctx.stroke();
      ctx.restore();
    };
    drawWing(-1);
    drawWing(1);
    // Corps menues
    ell(ctx, 0, 2, 7, 12, mintD);
    ell(ctx, 0, 0, 5, 8, mintL);
    // Petite robe-feuille
    ctx.beginPath();
    ctx.moveTo(-8, 6);
    ctx.quadraticCurveTo(0, 14, 8, 6);
    ctx.quadraticCurveTo(14, 22, 0, 26);
    ctx.quadraticCurveTo(-14, 22, -8, 6);
    ctx.closePath();
    ctx.fillStyle = 'rgba(168,247,216,.7)';
    ctx.fill();
    ell(ctx, -4, 14, 3, 5, 'rgba(255,255,255,.45)', -0.2);
    // Lanterne lumineuse au bout
    SC.draw.glow(ctx, 0, 24, 20 * (0.6 + 0.4 * pulse), '#ffe9a0', 0.55);
    ell(ctx, 0, 24, 4.4, 4.4, gold);
    ell(ctx, -1, 23, 2, 2, '#fffbe0');
    // Tete ronde
    ell(ctx, 0, -12, 10, 9, mintL);
    ell(ctx, 0, -14, 8, 6, '#fff', -0.2);
    // Yeux
    ell(ctx, -3.4, -12, 2.4, 2.6, dark);
    ell(ctx, 3.4, -12, 2.4, 2.6, dark);
    ell(ctx, -4, -12.8, 0.8, 0.8, '#fff');
    ell(ctx, 2.8, -12.8, 0.8, 0.8, '#fff');
    ell(ctx, -6, -9, 2.4, 1.4, 'rgba(242,176,216,.65)');
    ell(ctx, 6, -9, 2.4, 1.4, 'rgba(242,176,216,.65)');
    ctx.strokeStyle = '#3a6a5a';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(0, -9, 2.4, 0.25, Math.PI - 0.25);
    ctx.stroke();
    // Petites antennes lumineuses
    ctx.strokeStyle = mintD;
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-2, -20);
    ctx.quadraticCurveTo(-6, -28, -10 + Math.sin(t * 3) * 1.6, -31);
    ctx.moveTo(2, -20);
    ctx.quadraticCurveTo(6, -28, 10 - Math.sin(t * 3) * 1.6, -31);
    ctx.stroke();
    ell(ctx, -10 + Math.sin(t * 3) * 1.6, -31, 2.4, 2.4, gold);
    ell(ctx, 10 - Math.sin(t * 3) * 1.6, -31, 2.4, 2.4, gold);
    // Poussiere d'etoiles
    for (var s = 0; s < 6; s++) {
      var a = t * 0.9 + s * 1.1;
      var r = 30 + Math.sin(t * 2 + s) * 6;
      ell(ctx, Math.cos(a) * r, 8 + Math.sin(a) * r * 0.6, 1.8, 1.8, s % 2 ? 'rgba(255,233,160,.8)' : 'rgba(200,250,240,.75)');
    }
    ctx.restore();
  };

  SC.draw.griffon = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.0) * 1.2 * mood;
    var look = Math.sin(t * 1.4) * 0.1 * mood;
    var tail = Math.sin(t * 2.2) * 0.16 * mood;
    var wing = Math.sin(t * 2.6) * 0.08 * mood;
    var gold = '#e8c06a', goldD = '#b8943e', goldL = '#f7dfa0', cream = '#f7ecd0', brown = '#a87a44', brownD = '#7f5a30', dark = '#3a2c18', beak = '#f2c84a', beakD = '#c99a2e', eyeC = '#ffe06a';

    ctx.save();
    ctx.translate(0, -10 + bob);
    // Queue de lion touffue
    ctx.save();
    ctx.translate(-26, -24);
    ctx.rotate(-0.1 + tail);
    ctx.strokeStyle = brownD;
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-18, 2, -26, -10, -28, -24);
    ctx.stroke();
    ell(ctx, -28, -28, 10, 8, brownD, 0.3);
    ell(ctx, -27, -30, 6.4, 4.6, gold, 0.3);
    ctx.restore();
    // Aile levée derrière (grande aile d'aigle)
    ctx.save();
    ctx.translate(-8, -42);
    ctx.rotate(-0.35 + wing);
    ctx.fillStyle = brownD;
    ctx.beginPath();
    ctx.moveTo(8, 6);
    ctx.quadraticCurveTo(-8, -38, -44, -56);
    ctx.quadraticCurveTo(-38, -34, -30, -18);
    ctx.quadraticCurveTo(-24, -8, -14, 0);
    ctx.closePath();
    ctx.fill();
    // Rangées de plumes
    for (var w = 0; w < 4; w++) {
      var k = w / 3;
      ell(ctx, 2 - k * 34, 0 - k * 44, 22, 6.5, w % 2 ? gold : brown, -0.75 - k * 0.12);
    }
    ctx.strokeStyle = goldL;
    ctx.lineWidth = 2;
    for (var p = 0; p < 4; p++) {
      ctx.beginPath();
      ctx.moveTo(-2 - p * 8, -4 - p * 9);
      ctx.quadraticCurveTo(-14 - p * 8, -24 - p * 7, -34 - p * 3, -46 - p * 2);
      ctx.stroke();
    }
    ctx.restore();
    // Corps de lion
    ell(ctx, -4, -26, 28, 19, brown);
    ell(ctx, -6, -22, 22, 13, gold);
    ell(ctx, -10, -34, 20, 8, goldL, -0.08);
    // Pattes de lion
    ctx.strokeStyle = brownD;
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-19, -14);
    ctx.lineTo(-22, 0);
    ctx.moveTo(-9, -12);
    ctx.lineTo(-6, 1);
    ctx.moveTo(10, -12);
    ctx.lineTo(12, 1);
    ctx.moveTo(19, -16);
    ctx.lineTo(23, 0);
    ctx.stroke();
    // Serres dorées
    ell(ctx, -23, 2, 7.4, 3.6, gold);
    ell(ctx, -6, 3, 7.4, 3.6, gold);
    ell(ctx, 12, 3, 7.4, 3.6, gold);
    ell(ctx, 24, 2, 7.4, 3.6, gold);
    for (var cl = 0; cl < 3; cl++) {
      line(ctx, -27 + cl * 4, 3, -29 + cl * 4, 7, dark, 1.6);
      line(ctx, 20 + cl * 4, 3, 18 + cl * 4, 7, dark, 1.6);
    }
    // Poitrail et cou emplumés
    ell(ctx, 16, -34, 17, 17, cream);
    ell(ctx, 22, -44, 12, 15, cream, 0.25);
    for (var f = 0; f < 4; f++) {
      ell(ctx, 10 + f * 4, -28 + (f % 2) * 4, 5.6, 3.2, goldL, 0.35);
    }
    // Tête d'aigle
    ctx.save();
    ctx.translate(34, -56);
    ctx.rotate(look);
    // Plumet derrière la tête
    for (var c = 0; c < 3; c++) {
      ell(ctx, -12 - c * 3, -3 - c * 5, 8, 4, c % 2 ? brownD : goldD, -0.55 - c * 0.22);
    }
    ell(ctx, 0, 0, 15, 13, gold);
    ell(ctx, -3, -5, 10, 6.4, goldL, -0.2);
    ell(ctx, 3, 4, 10, 7.4, cream);
    // Œil perçant
    ell(ctx, 5, -3, 4.2, 4.4, '#fff8e0');
    ell(ctx, 5.8, -3, 2.4, 2.8, eyeC);
    ell(ctx, 6.4, -3, 1.4, 1.7, dark);
    ell(ctx, 5, -4.4, 0.8, 0.8, '#fff');
    // Bec d'aigle crochu
    ctx.fillStyle = beak;
    ctx.beginPath();
    ctx.moveTo(10, -5);
    ctx.quadraticCurveTo(24, -6, 28, 2);
    ctx.quadraticCurveTo(25, 4, 22, 10);
    ctx.quadraticCurveTo(18, 5, 10, 5);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = beakD;
    ctx.beginPath();
    ctx.moveTo(22, 10);
    ctx.quadraticCurveTo(25, 4, 28, 2);
    ctx.quadraticCurveTo(24, 6, 22, 10);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = goldD;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(12, 1);
    ctx.quadraticCurveTo(19, 0, 24, 1.6);
    ctx.stroke();
    ctx.restore();
    ctx.restore();
  };
  SC.draw.pegasus = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.8) * 1.4 * mood;
    var step = Math.sin(t * 4.0) * 0.14 * mood;
    var mane = Math.sin(t * 2.6) * 4;
    var white = '#f7f4ff', whiteD = '#d4ccec', whiteL = '#ffffff', pink = '#f2b8d8', mint = '#b8f0e0', lav = '#c4b0f0', hooves = '#d8b84a', dark = '#3a3360';

    ctx.save();
    ctx.translate(0, -40 + bob);
    // Queue pastel
    ctx.save();
    ctx.translate(-34, 6);
    ctx.rotate(0.2 + Math.sin(t * 2.0) * 0.1);
    ctx.strokeStyle = lav;
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-14, 4, -24, 20, -20 + mane * 0.4, 38);
    ctx.stroke();
    ctx.strokeStyle = pink;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(0, 2);
    ctx.bezierCurveTo(-10, 8, -18, 22, -14 + mane * 0.4, 34);
    ctx.stroke();
    ctx.restore();
    // Corps
    ell(ctx, 0, 6, 32, 17, white);
    ell(ctx, 0, 10, 25, 11, whiteD);
    ell(ctx, -4, -2, 24, 8, whiteL, 0.03);
    // Pattes en galop
    ctx.strokeStyle = white;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    var sw1 = step * 14, sw2 = -step * 14;
    ctx.beginPath();
    ctx.moveTo(-22, 14);
    ctx.lineTo(-26 + sw1, 32);
    ctx.moveTo(-10, 18);
    ctx.lineTo(-8 + sw2, 34);
    ctx.moveTo(12, 18);
    ctx.lineTo(16 + sw1, 34);
    ctx.moveTo(22, 12);
    ctx.lineTo(28 + sw2, 30);
    ctx.stroke();
    ctx.strokeStyle = hooves;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-26 + sw1, 32);
    ctx.lineTo(-27 + sw1, 35);
    ctx.moveTo(-8 + sw2, 34);
    ctx.lineTo(-8 + sw2, 37);
    ctx.moveTo(16 + sw1, 34);
    ctx.lineTo(17 + sw1, 37);
    ctx.moveTo(28 + sw2, 30);
    ctx.lineTo(30 + sw2, 33);
    ctx.stroke();
    // Cou et tete
    ctx.fillStyle = white;
    ctx.beginPath();
    ctx.moveTo(18, 2);
    ctx.quadraticCurveTo(28, -14, 30, -28);
    ctx.lineTo(44, -26);
    ctx.quadraticCurveTo(40, -12, 34, 8);
    ctx.closePath();
    ctx.fill();
    ell(ctx, 26, -6, 8, 12, whiteD, 0.3);
    // Criniere pastel derriere la tete, le long de l'encolure
    for (var i = 0; i < 6; i++) {
      var k = i / 5;
      var mx = 11 + k * 15 + Math.sin(t * 2.6 + i * 0.8) * 1.5;
      var my = -2 - k * 27 + Math.sin(t * 2.6 + i * 0.8) * 2;
      ell(ctx, mx, my, 8, 4.2, i % 3 === 0 ? pink : (i % 3 === 1 ? lav : mint), -0.78 + mane * 0.02);
    }
    var hx = 38, hy = -30;
    ell(ctx, hx, hy, 16, 10, white, -0.18);
    ell(ctx, hx + 6, hy + 3, 11, 7, whiteL, -0.18);
    ell(ctx, hx + 16, hy + 5, 5, 4, whiteD, -0.1);
    ell(ctx, hx - 4, hy - 8, 4.4, 7, white, -0.3);
    ell(ctx, hx - 4, hy - 8, 2.4, 4.4, pink, -0.3);
    // Oeil
    ell(ctx, hx + 3, hy - 2, 3.8, 4, '#f7f4ec');
    ell(ctx, hx + 3.6, hy - 2, 2.4, 2.6, dark);
    ell(ctx, hx + 3, hy - 3, 0.8, 0.8, '#fff');
    ell(ctx, hx + 8, hy + 6, 3.4, 2, 'rgba(242,176,216,.55)');
    // Petite corne de lune ? Non, c'est un Pegase : petite etoile dans la criniere
    ell(ctx, 30, -42, 3.4, 3.4, 'rgba(255,240,170,.9)');
    ctx.restore();
  };

  SC.draw.kitsune = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.0) * 0.8 * mood;
    var flutter = Math.sin(t * 1.8) * 0.12 * mood;
    var glowP = 0.6 + 0.4 * Math.sin(t * 2.0);
    var white = '#f7f4ff', whiteD = '#d8d0f0', lavender = '#c4b0f0', gold = '#ffe08a', orange = '#ffc86a', red = '#e87a9a', dark = '#3a3360', pink = '#f2b0d0';

    ctx.save();
    ctx.translate(0, -6 + bob);
    SC.draw.glow(ctx, -14, -28, 58 * glowP, '#ffe0a0', 0.2);
    // Trois grandes queues touffues en éventail
    var drawTail = function (ang, len, col, tipCol) {
      ctx.save();
      ctx.translate(-24, -24);
      ctx.rotate(ang + flutter * 0.35);
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(0, -4);
      ctx.bezierCurveTo(-len * 0.35, -len * 0.32, -len * 0.78, -len * 0.28, -len, -len * 0.52);
      ctx.bezierCurveTo(-len * 0.85, -len * 0.16, -len * 0.55, 4, -6, 8);
      ctx.quadraticCurveTo(-10, 2, 0, -4);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.55)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-8, 1);
      ctx.quadraticCurveTo(-len * 0.5, -len * 0.12, -len * 0.86, -len * 0.42);
      ctx.stroke();
      SC.draw.glow(ctx, -len, -len * 0.52, 20, tipCol, 0.45);
      // Pointe de flamme dorée
      ctx.fillStyle = tipCol;
      ctx.beginPath();
      ctx.moveTo(-len * 0.86, -len * 0.36);
      ctx.quadraticCurveTo(-len * 1.03, -len * 0.5, -len * 1.04, -len * 0.64);
      ctx.quadraticCurveTo(-len * 0.88, -len * 0.62, -len * 0.8, -len * 0.48);
      ctx.closePath();
      ctx.fill();
      ell(ctx, -len, -len * 0.52, 5, 4.4, '#fffbe0');
      ctx.restore();
    };
    drawTail(0.62, 44, lavender, orange);
    drawTail(0.28, 52, whiteD, gold);
    drawTail(-0.1, 48, whiteD, '#ffe9a0');
    // Corps de renard élancé
    ell(ctx, -8, -28, 26, 14, white, -0.04);
    ell(ctx, -8, -24, 20, 8, whiteD);
    ell(ctx, -12, -34, 16, 6, lavender, -0.1);
    // Pattes fines
    ctx.strokeStyle = white;
    ctx.lineWidth = 6.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-19, -18);
    ctx.lineTo(-23, -2);
    ctx.moveTo(-9, -16);
    ctx.lineTo(-8, 0);
    ctx.moveTo(4, -16);
    ctx.lineTo(6, 0);
    ctx.moveTo(14, -19);
    ctx.lineTo(18, -2);
    ctx.stroke();
    ell(ctx, -24, 0, 5, 2.8, dark);
    ell(ctx, -8, 1, 5, 2.8, dark);
    ell(ctx, 6, 1, 5, 2.8, dark);
    ell(ctx, 19, 0, 5, 2.8, dark);
    // Poitrail touffu
    ell(ctx, 12, -30, 11, 12, white, 0.1);
    // Tête de renard
    var hx = 24, hy = -44;
    ctx.save();
    ctx.translate(hx, hy);
    // Oreilles pointues
    ctx.fillStyle = white;
    ctx.beginPath();
    ctx.moveTo(-14, -4);
    ctx.lineTo(-17, -30);
    ctx.lineTo(-2, -14);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(2, -14);
    ctx.lineTo(15, -31);
    ctx.lineTo(17, -5);
    ctx.closePath();
    ctx.fill();
    // Intérieur rose des oreilles
    ctx.fillStyle = pink;
    ctx.beginPath();
    ctx.moveTo(-12, -9);
    ctx.lineTo(-14, -24);
    ctx.lineTo(-5, -14);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(6, -14);
    ctx.lineTo(13, -25);
    ctx.lineTo(14, -10);
    ctx.closePath();
    ctx.fill();
    // Museau allongé
    ctx.fillStyle = white;
    ctx.beginPath();
    ctx.moveTo(-8, 2);
    ctx.quadraticCurveTo(12, 10, 30, 4);
    ctx.quadraticCurveTo(32, 1, 22, -6);
    ctx.quadraticCurveTo(8, -14, -6, -4);
    ctx.closePath();
    ctx.fill();
    // Tête
    ell(ctx, 0, -2, 16, 14, white);
    ell(ctx, 3, 4, 12, 8, whiteD);
    // Nez
    ell(ctx, 30, 3, 4, 3.2, dark);
    // Marques rouges de kitsune
    ell(ctx, -1, -12, 6.4, 2, red, -0.2);
    ell(ctx, 9, -12, 5.4, 1.8, red, 0.1);
    // Yeux dorés en amande
    ell(ctx, 2, -3, 4.4, 4.6, '#fff8e0');
    ell(ctx, 12, -4, 4, 4.2, '#fff8e0');
    ell(ctx, 2.8, -3, 2.4, 2.8, gold);
    ell(ctx, 12.6, -4, 2.2, 2.6, gold);
    ell(ctx, 3.2, -3, 1.2, 1.5, dark);
    ell(ctx, 13, -4, 1.2, 1.5, dark);
    ell(ctx, 1.6, -4.2, 0.7, 0.7, '#fff');
    ell(ctx, 11.4, -5.2, 0.7, 0.7, '#fff');
    // Sourire
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(24, 6);
    ctx.quadraticCurveTo(19, 9, 13, 7);
    ctx.stroke();
    // Flamme-feu follet au-dessus de la tête
    var fx = 4, fy = -30 + Math.sin(t * 3) * 1.6;
    ctx.fillStyle = 'rgba(255,233,160,.85)';
    ctx.beginPath();
    ctx.moveTo(fx - 4, fy + 2);
    ctx.quadraticCurveTo(fx, fy - 10, fx + 4, fy + 2);
    ctx.closePath();
    ctx.fill();
    ell(ctx, fx, fy, 2, 2.4, '#fffbe0');
    ctx.restore();
    ctx.restore();
  };
})(window.SC);
