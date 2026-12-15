(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.petitfantome = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.8) * 1.6 * mood;
    var sway = Math.sin(t * 2.4) * 0.08 * mood;
    var glowP = 0.7 + 0.3 * Math.sin(t * 2.0);
    var white = '#f7f4ff', whiteD = '#d8d0ec', dark = '#3a3348', pink = '#f2b0c8';

    ctx.save();
    ctx.translate(0, -38 + bob);
    ctx.rotate(sway);
    SC.draw.glow(ctx, 0, 0, 46 * glowP, '#d8d0ff', 0.32);
    // Petits bras qui saluent
    ell(ctx, -17, 2 + Math.sin(t * 3) * 2, 8, 5, whiteD, -0.5);
    ell(ctx, 17, 2 - Math.sin(t * 3) * 2, 8, 5, white, 0.5);
    // Corps drap qui flotte
    ctx.beginPath();
    ctx.moveTo(0, -28);
    ctx.bezierCurveTo(18, -28, 23, -12, 21, 8);
    ctx.quadraticCurveTo(22, 20, 14, 26);
    ctx.quadraticCurveTo(8, 20, 2, 27);
    ctx.quadraticCurveTo(-4, 20, -10, 27);
    ctx.quadraticCurveTo(-18, 21, -20, 8);
    ctx.bezierCurveTo(-23, -12, -18, -28, 0, -28);
    ctx.closePath();
    ctx.fillStyle = 'rgba(247,244,255,.92)';
    ctx.fill();
    ctx.strokeStyle = whiteD;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ell(ctx, -7, -12, 10, 12, 'rgba(255,255,255,.55)', -0.2);
    ell(ctx, 9, 6, 8, 10, 'rgba(216,208,236,.45)', 0.2);
    // Petits plis du drap
    ctx.strokeStyle = 'rgba(200,192,224,.5)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-12, 14);
    ctx.quadraticCurveTo(-10, 20, -10, 26);
    ctx.moveTo(10, 14);
    ctx.quadraticCurveTo(12, 20, 14, 25);
    ctx.stroke();
    // Grands yeux doux
    ell(ctx, -7, -4, 4.8, 5.4, dark);
    ell(ctx, 7, -4, 4.8, 5.4, dark);
    ell(ctx, -8, -5.6, 1.7, 1.9, '#fff');
    ell(ctx, 6, -5.6, 1.7, 1.9, '#fff');
    ell(ctx, -5.4, -2.4, 0.9, 0.9, 'rgba(255,255,255,.65)');
    ell(ctx, 8.6, -2.4, 0.9, 0.9, 'rgba(255,255,255,.65)');
    // Joues roses et petit sourire
    ell(ctx, -12, 2, 3.4, 2, pink);
    ell(ctx, 12, 2, 3.4, 2, pink);
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 2, 4.4, 0.25, Math.PI - 0.25);
    ctx.stroke();
    // Petite etoile au-dessus de la tete
    ctx.save();
    ctx.translate(0, -36 + Math.sin(t * 3) * 1.4);
    ctx.rotate(t * 0.6);
    ctx.fillStyle = 'rgba(255,245,170,.9)';
    ctx.beginPath();
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4;
      var r = i % 2 ? 2.6 : 6.4;
      ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    ctx.restore();
  };

  SC.draw.dragoncheminee = function (ctx, t, mood) {
    var flap = Math.sin(t * 9) * 0.32;
    var bob = Math.sin(t * 2.2) * 1.4 * mood;
    var ember = 0.6 + 0.4 * Math.sin(t * 3.2);
    var orange = '#e87a3a', orangeD = '#b8562a', orangeL = '#f7b06a', belly = '#f7dc9a', dark = '#2f1f18', horn = '#f2ead8', red = '#d9483a';

    ctx.save();
    ctx.translate(0, -34 + bob);
    // Petites ailes de dragon
    var drawWing = function (side) {
      ctx.save();
      ctx.scale(side, 1);
      ctx.rotate(flap * 0.35);
      ctx.beginPath();
      ctx.moveTo(4, -6);
      ctx.quadraticCurveTo(18, -34, 40, -28);
      ctx.quadraticCurveTo(32, -16, 42, -8);
      ctx.quadraticCurveTo(30, -4, 34, 8);
      ctx.quadraticCurveTo(20, 4, 8, 12);
      ctx.closePath();
      ctx.fillStyle = 'rgba(232,122,58,.85)';
      ctx.fill();
      ctx.strokeStyle = orangeD;
      ctx.lineWidth = 2;
      ctx.stroke();
      ell(ctx, 22, -10, 10, 6, 'rgba(247,176,106,.5)', -0.25);
      ctx.strokeStyle = 'rgba(255,220,160,.4)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(6, -2);
      ctx.lineTo(36, -24);
      ctx.moveTo(6, 2);
      ctx.lineTo(38, -7);
      ctx.moveTo(6, 5);
      ctx.lineTo(30, 5);
      ctx.stroke();
      ctx.restore();
    };
    drawWing(-1);
    drawWing(1);

    // Queue avec flamme au bout
    ctx.strokeStyle = orangeD;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-12, 12);
    ctx.bezierCurveTo(-28, 20, -34, 4 + Math.sin(t * 2.4) * 4, -44, 12);
    ctx.stroke();
    ctx.strokeStyle = orange;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-12, 11);
    ctx.bezierCurveTo(-28, 19, -34, 3 + Math.sin(t * 2.4) * 4, -43, 11);
    ctx.stroke();
    SC.draw.glow(ctx, -45, 10, 16 * ember, '#ffb84a', 0.5);
    ctx.fillStyle = '#f7c84a';
    ctx.beginPath();
    ctx.moveTo(-51, 12);
    ctx.quadraticCurveTo(-44, -2, -38, 10);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -45, 13, 3, 3, '#fff0b0');

    // Corps rond
    ell(ctx, 0, 4, 20, 18, orange);
    ell(ctx, 0, 8, 14, 11, belly);
    ell(ctx, -3, -6, 14, 8, orangeL, -0.15);
    // Petites pattes
    ell(ctx, -9, 18, 5, 4, orangeD);
    ell(ctx, 9, 18, 5, 4, orangeD);
    ell(ctx, -11, 20, 3, 2, horn);
    ell(ctx, 7, 20, 3, 2, horn);

    // Tete
    var hx = 4, hy = -20;
    ell(ctx, hx, hy, 17, 15, orange);
    ell(ctx, hx + 3, hy + 4, 11, 9, orangeL);
    // Museau
    ell(ctx, hx + 9, hy + 6, 10, 7, orangeL);
    ell(ctx, hx + 16, hy + 5, 2, 1.6, dark);
    // Cornes
    ctx.fillStyle = horn;
    ctx.beginPath();
    ctx.moveTo(hx - 8, hy - 11);
    ctx.quadraticCurveTo(hx - 16, hy - 24, hx - 6, hy - 26);
    ctx.quadraticCurveTo(hx - 4, hy - 18, hx - 2, hy - 12);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(hx + 6, hy - 12);
    ctx.quadraticCurveTo(hx + 10, hy - 25, hx + 18, hy - 22);
    ctx.quadraticCurveTo(hx + 12, hy - 17, hx + 10, hy - 11);
    ctx.closePath();
    ctx.fill();
    // Petites cornes/bosses colorees
    ell(ctx, hx - 2, hy - 14, 3.4, 3, red);
    ell(ctx, hx + 8, hy - 13, 3, 2.6, red);
    // Grands yeux dores
    ell(ctx, hx - 6, hy - 2, 5.4, 5.8, '#fff8e0');
    ell(ctx, hx + 6, hy - 2, 5.4, 5.8, '#fff8e0');
    ell(ctx, hx - 5.4, hy - 2, 3, 3.4, '#1f1812');
    ell(ctx, hx + 6.6, hy - 2, 3, 3.4, '#1f1812');
    ell(ctx, hx - 6.4, hy - 3.4, 1, 1, '#fff');
    ell(ctx, hx + 5.6, hy - 3.4, 1, 1, '#fff');
    // Souffle de braise
    ctx.fillStyle = 'rgba(247,200,106,.4)';
    ctx.beginPath();
    ctx.moveTo(hx + 16, hy + 4);
    ctx.quadraticCurveTo(hx + 28, hy - 2 + Math.sin(t * 4) * 2, hx + 34, hy + 4);
    ctx.quadraticCurveTo(hx + 26, hy + 8, hx + 16, hy + 8);
    ctx.closePath();
    ctx.fill();
    ell(ctx, hx + 26, hy + 4, 2.4, 2.4, 'rgba(255,180,90,' + (0.4 + ember * 0.4).toFixed(2) + ')');
    ell(ctx, hx + 30, hy + 1, 1.8, 1.8, 'rgba(255,220,140,' + (0.3 + ember * 0.4).toFixed(2) + ')');
    // Petites ecailles
    ell(ctx, -8, -2, 2.6, 2, orangeD, 0.2);
    ell(ctx, 8, 2, 2.4, 1.8, orangeD, -0.2);
    ell(ctx, -2, 18, 2, 1.4, orangeD);
    ctx.restore();
  };

  SC.draw.lapinmagicien = function (ctx, t, mood) {
    var ear = Math.sin(t * 2.2) * 0.08 * mood;
    var spark = 0.5 + 0.5 * Math.sin(t * 3.6);
    var white = '#f7f4ec', whiteD = '#d8cec0', pink = '#f2b0c0', dark = '#2f2620', purple = '#5a3a78', purpleD = '#3f2858', gold = '#f2c84a';

    ctx.save();
    ctx.translate(0, -6);
    // Chapeau de magicien
    ell(ctx, 0, -2, 28, 6, purpleD);
    ell(ctx, 0, -4, 24, 4, purple);
    ctx.beginPath();
    ctx.moveTo(-16, -4);
    ctx.lineTo(-10, -30);
    ctx.quadraticCurveTo(-4, -38, 2, -32);
    ctx.lineTo(16, -4);
    ctx.closePath();
    ctx.fillStyle = purple;
    ctx.fill();
    ctx.strokeStyle = purpleD;
    ctx.lineWidth = 2;
    ctx.stroke();
    // Ruban dore autour du chapeau
    ctx.fillStyle = gold;
    ctx.beginPath();
    ctx.moveTo(-16, -8);
    ctx.quadraticCurveTo(0, -5, 16, -8);
    ctx.lineTo(16, -12);
    ctx.quadraticCurveTo(0, -9, -16, -12);
    ctx.closePath();
    ctx.fill();
    ell(ctx, 4, -10, 2.6, 2.6, '#fff2b0');
    // Petites etoiles sur le chapeau
    ell(ctx, -4, -20, 2.4, 2.4, 'rgba(255,242,176,.8)');
    ell(ctx, 6, -26, 1.8, 1.8, 'rgba(255,242,176,.7)');

    // Lapin qui sort du chapeau
    var bob = Math.sin(t * 2.4) * 1.2;
    // Oreilles
    ctx.save();
    ctx.translate(-8, -44 + bob);
    ctx.rotate(-0.16 + ear);
    ell(ctx, 0, -14, 6.4, 16, white);
    ell(ctx, 0, -14, 3.4, 12, pink);
    ctx.restore();
    ctx.save();
    ctx.translate(8, -44 + bob);
    ctx.rotate(0.16 - ear);
    ell(ctx, 0, -14, 6.4, 16, white);
    ell(ctx, 0, -14, 3.4, 12, pink);
    ctx.restore();
    // Tete ronde
    var hx = 0, hy = -44 + bob;
    ell(ctx, hx, hy, 17, 15, white);
    ell(ctx, hx, hy + 4, 12, 9, whiteD, 0);
    ell(ctx, hx - 4, hy - 6, 8, 5, '#fffdf8', -0.2);
    // Yeux
    ell(ctx, hx - 7, hy - 2, 4.2, 4.6, '#f7f4ec');
    ell(ctx, hx + 7, hy - 2, 4.2, 4.6, '#f7f4ec');
    ell(ctx, hx - 6.4, hy - 2, 2.4, 2.8, dark);
    ell(ctx, hx + 7.4, hy - 2, 2.4, 2.8, dark);
    ell(ctx, hx - 7.2, hy - 3.2, 0.9, 0.9, '#fff');
    ell(ctx, hx + 6.6, hy - 3.2, 0.9, 0.9, '#fff');
    // Joues et nez
    ell(ctx, hx - 11, hy + 3, 3.4, 2, 'rgba(240,160,180,.55)');
    ell(ctx, hx + 11, hy + 3, 3.4, 2, 'rgba(240,160,180,.55)');
    ell(ctx, hx, hy + 3, 2.6, 2, pink);
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx, hy + 5);
    ctx.quadraticCurveTo(hx - 4, hy + 9, hx - 7, hy + 6);
    ctx.moveTo(hx, hy + 5);
    ctx.quadraticCurveTo(hx + 4, hy + 9, hx + 7, hy + 6);
    ctx.stroke();
    // Petites dents de lapin
    ell(ctx, hx - 1.8, hy + 8, 1.8, 2.6, '#fffdf8');
    ell(ctx, hx + 1.8, hy + 8, 1.8, 2.6, '#fffdf8');
    // Moustaches
    ctx.strokeStyle = 'rgba(180,170,160,.6)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(hx - 8, hy + 4);
    ctx.lineTo(hx - 20, hy + 2);
    ctx.moveTo(hx - 8, hy + 6);
    ctx.lineTo(hx - 19, hy + 9);
    ctx.moveTo(hx + 8, hy + 4);
    ctx.lineTo(hx + 20, hy + 2);
    ctx.moveTo(hx + 8, hy + 6);
    ctx.lineTo(hx + 19, hy + 9);
    ctx.stroke();
    // Petites pattes sur le bord du chapeau
    ell(ctx, -14, -12 + bob * 0.4, 6, 4.4, white);
    ell(ctx, 14, -12 + bob * 0.4, 6, 4.4, white);
    ell(ctx, -14, -11 + bob * 0.4, 3, 2, pink);
    ell(ctx, 14, -11 + bob * 0.4, 3, 2, pink);
    // Etoiles et etincelles autour du chapeau
    var stars = [[-30, -36, 1.0], [28, -42, 0.8], [-24, -18, 0.7], [32, -18, 0.9], [0, -66, 0.8]];
    for (var i = 0; i < stars.length; i++) {
      var st = stars[i];
      var tw = 0.55 + 0.45 * Math.sin(t * 3.4 + i * 1.3);
      SC.draw.glow(ctx, st[0], st[1], 14 * st[2] * tw, '#ffe98a', 0.4 * tw);
      ctx.save();
      ctx.translate(st[0], st[1]);
      ctx.rotate(t * 0.8 + i);
      ctx.fillStyle = 'rgba(255,242,176,' + (0.5 + tw * 0.5).toFixed(2) + ')';
      ctx.beginPath();
      for (var k = 0; k < 8; k++) {
        var a = k * Math.PI / 4;
        var r = k % 2 ? 2.2 * st[2] : 6.4 * st[2];
        ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  };

  SC.draw.phenix = function (ctx, t, mood) {
    var flap = Math.sin(t * 3.2) * 0.22;
    var soar = Math.sin(t * 1.2) * 4 * mood;
    var ember = 0.6 + 0.4 * Math.sin(t * 3.0);
    var gold = '#f7c84a', goldL = '#ffe89a', orange = '#e86a3a', red = '#c93a32', redD = '#8f2a2a', cream = '#fff6d8', dark = '#3a2218';

    ctx.save();
    ctx.translate(0, -64 + soar);
    // Grande trainee lumineuse
    ctx.strokeStyle = 'rgba(247,200,74,.45)';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-16, 22);
    ctx.bezierCurveTo(-44, 44, -62, 28 + Math.sin(t * 2) * 6, -82, 48);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(232,106,58,.4)';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-10, 26);
    ctx.bezierCurveTo(-36, 52, -56, 42 + Math.sin(t * 2.2) * 5, -74, 62);
    ctx.stroke();
    for (var e = 0; e < 7; e++) {
      var k = ((t * 0.35 + e * 0.15) % 1);
      var ex = -20 - k * 66;
      var ey = 28 + k * 26 + Math.sin(t * 2 + e * 1.4) * 6;
      ell(ctx, ex, ey, 4 * (1 - k * 0.5), 4 * (1 - k * 0.5), e % 2 ? 'rgba(255,232,154,' + (0.7 * (1 - k)).toFixed(2) + ')' : 'rgba(232,106,58,' + (0.6 * (1 - k)).toFixed(2) + ')');
    }

    // Longues plumes de queue en eventail
    var drawTail = function (ang, len, col1, col2) {
      ctx.save();
      ctx.translate(-10, 16);
      ctx.rotate(ang);
      ctx.strokeStyle = col1;
      ctx.lineWidth = 5.4;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(-len * 0.4, -8 + Math.sin(t * 1.8) * 5, -len, 4 + Math.sin(t * 1.8) * 8);
      ctx.stroke();
      ell(ctx, -len, 4 + Math.sin(t * 1.8) * 8, 7, 4.4, col2);
      ell(ctx, -len * 0.76, 2 + Math.sin(t * 1.8) * 6, 4.4, 3, col1);
      ctx.restore();
    };
    drawTail(0.5, 52, red, gold);
    drawTail(0.22, 62, orange, goldL);
    drawTail(-0.05, 68, gold, cream);
    drawTail(-0.34, 58, orange, gold);
    drawTail(-0.6, 46, red, gold);

    // Grandes ailes en eventail
    var drawWing = function (side) {
      ctx.save();
      ctx.scale(side, 1);
      ctx.rotate(flap);
      // Rangee de plumes
      var plumes = [
        { a: -1.0, l: 50, c: goldL }, { a: -0.78, l: 60, c: gold }, { a: -0.54, l: 64, c: orange },
        { a: -0.3, l: 58, c: gold }, { a: -0.06, l: 46, c: red }
      ];
      for (var i = 0; i < plumes.length; i++) {
        var p = plumes[i];
        ctx.save();
        ctx.translate(8, -6);
        ctx.rotate(p.a);
        ell(ctx, p.l * 0.5, 0, p.l * 0.5, 8, p.c, 0);
        ell(ctx, p.l * 0.48, -1.6, p.l * 0.36, 3.4, 'rgba(255,246,216,.45)', 0);
        ell(ctx, p.l * 0.9, 0, 8, 5.4, p.c);
        ctx.restore();
      }
      // Couverture de plumes
      ell(ctx, 22, -10, 24, 12, orange, 0.15);
      ell(ctx, 20, -14, 17, 7, gold, 0.15);
      ell(ctx, 34, -8, 12, 6, red, 0.25);
      ell(ctx, 30, -11, 8, 4, goldL, 0.25);
      ctx.restore();
    };
    drawWing(-1);
    drawWing(1);

    // Corps d'oiseau de feu
    ell(ctx, 0, 12, 18, 24, orange);
    ell(ctx, 0, 14, 12, 18, gold);
    ell(ctx, 0, 18, 7, 10, cream);
    ell(ctx, -4, 2, 11, 8, goldL, -0.2);
    // Pattes fines
    ctx.strokeStyle = dark;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-5, 34);
    ctx.lineTo(-7, 44);
    ctx.lineTo(-13, 47);
    ctx.moveTo(-7, 44);
    ctx.lineTo(-2, 47);
    ctx.moveTo(5, 34);
    ctx.lineTo(7, 44);
    ctx.lineTo(2, 47);
    ctx.moveTo(7, 44);
    ctx.lineTo(13, 47);
    ctx.stroke();

    // Cou et tete
    ctx.strokeStyle = gold;
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.moveTo(0, -4);
    ctx.quadraticCurveTo(-2, -22, 4, -30);
    ctx.stroke();
    ctx.strokeStyle = orange;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-4, -4);
    ctx.quadraticCurveTo(-6, -20, 0, -30);
    ctx.stroke();
    var hx = 6, hy = -34;
    ell(ctx, hx, hy, 13, 11, gold);
    ell(ctx, hx + 3, hy + 1, 9, 7, goldL);
    // Bec dore
    ctx.fillStyle = orange;
    ctx.beginPath();
    ctx.moveTo(hx + 11, hy - 1);
    ctx.lineTo(hx + 26, hy + 3);
    ctx.lineTo(hx + 11, hy + 6);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = redD;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(hx + 12, hy + 3);
    ctx.lineTo(hx + 23, hy + 3.4);
    ctx.stroke();
    // Oeil vif
    ell(ctx, hx + 4, hy - 3, 3.8, 4, '#fff8e0');
    ell(ctx, hx + 4.8, hy - 3, 2.2, 2.4, dark);
    ell(ctx, hx + 4, hy - 4, 0.8, 0.8, '#fff');
    // Grande crete de flammes
    for (var c = 0; c < 4; c++) {
      var ca = -2.4 + c * 0.34;
      var cl = 16 + (c % 2) * 6 + Math.sin(t * 4 + c) * 2;
      ctx.save();
      ctx.translate(hx - 4, hy - 8);
      ctx.rotate(ca);
      ctx.fillStyle = c % 2 ? gold : orange;
      ctx.beginPath();
      ctx.moveTo(-4, 0);
      ctx.quadraticCurveTo(0, -cl, 5, 0);
      ctx.closePath();
      ctx.fill();
      ell(ctx, 1, -cl * 0.9, 2.2, 3, goldL);
      ctx.restore();
    }
    // Halo dore
    SC.draw.glow(ctx, 0, 0, 72 * ember, '#ffcf6a', 0.28);
    // Etincelles autour du phenix
    for (var s = 0; s < 8; s++) {
      var sa = s * 0.8 + t * 0.4;
      var sr = 46 + Math.sin(t * 2 + s) * 8;
      var tw = 0.4 + 0.6 * Math.max(0, Math.sin(t * 3 + s * 1.4));
      ell(ctx, Math.cos(sa) * sr, Math.sin(sa) * sr * 0.6, 2.4, 2.4, 'rgba(255,232,154,' + (tw * 0.8).toFixed(2) + ')');
    }
    ctx.restore();
  };
})(window.SC);
