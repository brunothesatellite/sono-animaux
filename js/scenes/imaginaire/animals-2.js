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
    var look = Math.sin(t * 1.4) * 0.12 * mood;
    var tail = Math.sin(t * 2.2) * 0.16 * mood;
    var gold = '#e8c06a', goldD = '#b8943e', goldL = '#f7dfa0', cream = '#f7ecd0', brown = '#a87a44', brownD = '#7f5a30', dark = '#3a2c18', beak = '#f2c84a', eyeC = '#ffe06a';

    ctx.save();
    ctx.translate(0, -32 + bob);
    // Queue de lion touffue
    ctx.save();
    ctx.translate(-26, 8);
    ctx.rotate(-0.1 + tail);
    ctx.strokeStyle = brownD;
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-16, -6, -28, -22);
    ctx.stroke();
    ell(ctx, -30, -24, 9, 7, gold, 0.3);
    ell(ctx, -30, -26, 6, 4.4, goldL, 0.3);
    ctx.restore();
    // Corps de lion
    ell(ctx, -4, 8, 26, 17, brown);
    ell(ctx, -4, 12, 20, 12, gold, 0);
    ell(ctx, -8, 4, 18, 8, goldL, -0.1);
    // Pattes
    ctx.strokeStyle = brownD;
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-18, 18);
    ctx.lineTo(-20, 28);
    ctx.moveTo(-6, 20);
    ctx.lineTo(-4, 29);
    ctx.moveTo(8, 20);
    ctx.lineTo(10, 29);
    ctx.moveTo(16, 18);
    ctx.lineTo(20, 27);
    ctx.stroke();
    ell(ctx, -20, 29, 6, 3.4, gold);
    ell(ctx, -4, 30, 6, 3.4, gold);
    ell(ctx, 10, 30, 6, 3.4, gold);
    ell(ctx, 20, 28, 6, 3.4, gold);
    // Aile repliee (l'engine ajoute les ailes en vol)
    ell(ctx, -12, 2, 22, 13, brownD, 0.3);
    ell(ctx, -12, 0, 17, 8, brown, 0.3);
    ctx.strokeStyle = 'rgba(247,223,160,.5)';
    ctx.lineWidth = 1.8;
    for (var i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(-22 + i * 5, -2 + i * 1.6);
      ctx.lineTo(-16 + i * 5, 12 + i * 1.2);
      ctx.stroke();
    }
    // Poitrail plumeux
    ell(ctx, 10, 2, 16, 15, cream);
    for (var f = 0; f < 4; f++) {
      ell(ctx, 4 + f * 4, 8 + (f % 2) * 3, 5, 3, goldL, 0.3);
    }
    // Tete d'aigle
    ctx.save();
    ctx.translate(20, -16);
    ctx.rotate(look);
    ell(ctx, 0, 0, 14, 12, gold);
    ell(ctx, -3, -4, 9, 6, goldL, -0.2);
    ell(ctx, 3, 3, 9, 7, cream);
    // Plumet dorsal
    for (var c = 0; c < 3; c++) {
      ell(ctx, -10 - c * 2, -6 - c * 5, 7, 3.4, c % 2 ? brownD : brown, -0.7 - c * 0.2);
    }
    // Oeil perçant
    ell(ctx, 5, -3, 4, 4.2, '#fff8e0');
    ell(ctx, 5.8, -3, 2.4, 2.6, eyeC);
    ell(ctx, 6.2, -3, 1.4, 1.6, dark);
    ell(ctx, 5, -4.2, 0.8, 0.8, '#fff');
    // Bec d'aigle crochu
    ctx.fillStyle = beak;
    ctx.beginPath();
    ctx.moveTo(10, -3);
    ctx.quadraticCurveTo(23, -4, 26, 4);
    ctx.quadraticCurveTo(21, 3, 18, 8);
    ctx.quadraticCurveTo(15, 4, 10, 4);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = goldD;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(12, 2);
    ctx.quadraticCurveTo(19, 2, 23, 3.4);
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
    var white = '#f7f4ff', whiteD = '#d8d0f0', lavender = '#c4b0f0', gold = '#ffe08a', red = '#e87a9a', dark = '#3a3360', pink = '#f2b0d0';

    ctx.save();
    ctx.translate(0, -8);
    SC.draw.glow(ctx, -10, -10, 54 * glowP, '#ffe0a0', 0.2);
    // Trois queues lumineuses en eventail
    var drawTail = function (ang, len, col, tipCol) {
      ctx.save();
      ctx.translate(-24, -8 + bob);
      ctx.rotate(ang + flutter * 0.4);
      ctx.strokeStyle = col;
      ctx.lineWidth = 12;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-len * 0.4, -len * 0.3, -len * 0.8, -len * 0.1, -len, -len * 0.34);
      ctx.stroke();
      ctx.strokeStyle = white;
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(0, -1);
      ctx.bezierCurveTo(-len * 0.4, -len * 0.31, -len * 0.8, -len * 0.11, -len, -len * 0.35);
      ctx.stroke();
      SC.draw.glow(ctx, -len, -len * 0.34, 18, tipCol, 0.4);
      ell(ctx, -len, -len * 0.34, 7, 6, tipCol);
      ell(ctx, -len + 1, -len * 0.34 - 1, 3.4, 3, '#fffbe0');
      ctx.restore();
    };
    drawTail(0.55, 40, lavender, gold);
    drawTail(0.2, 48, whiteD, gold);
    drawTail(-0.2, 44, whiteD, '#ffe9a0');

    // Corps de renard
    ell(ctx, -8, -6 + bob, 24, 15, white);
    ell(ctx, -8, -2 + bob, 18, 9, whiteD);
    ell(ctx, -10, -12 + bob, 16, 6, lavender, -0.1);
    // Pattes fines
    ctx.strokeStyle = whiteD;
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-18, 4);
    ctx.lineTo(-20, 14);
    ctx.moveTo(-8, 6);
    ctx.lineTo(-8, 15);
    ctx.moveTo(6, 6);
    ctx.lineTo(8, 15);
    ctx.moveTo(14, 4);
    ctx.lineTo(18, 14);
    ctx.stroke();
    ell(ctx, -20, 15, 4.4, 2.6, dark);
    ell(ctx, -8, 16, 4.4, 2.6, dark);
    ell(ctx, 8, 16, 4.4, 2.6, dark);
    ell(ctx, 18, 15, 4.4, 2.6, dark);

    // Tete de renard
    var hx = 20, hy = -16 + bob;
    // Oreilles pointues
    ctx.fillStyle = white;
    ctx.beginPath();
    ctx.moveTo(hx - 12, hy - 6);
    ctx.lineTo(hx - 12, hy - 24);
    ctx.lineTo(hx - 1, hy - 12);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(hx + 4, hy - 12);
    ctx.lineTo(hx + 13, hy - 23);
    ctx.lineTo(hx + 14, hy - 6);
    ctx.closePath();
    ctx.fill();
    ell(ctx, hx - 9, hy - 15, 3.4, 5, red, -0.2);
    ell(ctx, hx + 10, hy - 14, 3, 4.4, red, 0.2);
    // Tete
    ell(ctx, hx, hy, 15, 12, white);
    ell(ctx, hx + 5, hy + 3, 10, 8, whiteD);
    ell(ctx, hx + 14, hy + 4, 4.4, 3.4, whiteD);
    ell(ctx, hx + 17, hy + 4, 2.6, 2, dark);
    // Marques rouges de kitsune
    ell(ctx, hx - 2, hy - 8, 5, 1.6, red, -0.2);
    ell(ctx, hx + 6, hy - 9, 4.4, 1.4, red, 0.1);
    // Yeux dores
    ell(ctx, hx + 1, hy - 2, 4, 4.2, '#fff8e0');
    ell(ctx, hx + 9, hy - 2, 3.8, 4, '#fff8e0');
    ell(ctx, hx + 1.6, hy - 2, 2.2, 2.6, gold);
    ell(ctx, hx + 9.4, hy - 2, 2.2, 2.6, gold);
    ell(ctx, hx + 2, hy - 2, 1.2, 1.4, dark);
    ell(ctx, hx + 9.8, hy - 2, 1.2, 1.4, dark);
    ell(ctx, hx + 0.4, hy - 3.2, 0.7, 0.7, '#fff');
    ell(ctx, hx + 8.4, hy - 3.2, 0.7, 0.7, '#fff');
    ell(ctx, hx + 4, hy + 5, 3, 1.8, 'rgba(242,176,208,.55)');
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(hx + 5, hy + 5, 3, 0.25, Math.PI - 0.25);
    ctx.stroke();
    // Petite flamme-feu follet au-dessus de la tete
    var fx = hx + 2, fy = hy - 26 + Math.sin(t * 3) * 1.6;
    ctx.fillStyle = 'rgba(255,233,160,.85)';
    ctx.beginPath();
    ctx.moveTo(fx - 4, fy + 2);
    ctx.quadraticCurveTo(fx, fy - 10, fx + 4, fy + 2);
    ctx.closePath();
    ctx.fill();
    ell(ctx, fx, fy, 2, 2.4, '#fffbe0');
    ctx.restore();
  };
})(window.SC);
