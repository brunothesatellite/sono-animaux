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

  SC.draw.hibou = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.7) * 1.2 * mood;
    var blink = Math.sin(t * 0.85) > 0.972 ? 0.12 : 1;
    var headTilt = Math.sin(t * 0.9) * 0.07 * mood;
    var glowP = 0.55 + 0.45 * Math.sin(t * 2.2);
    var brown = '#8a6242', brownD = '#5f4230', brownL = '#b98a5e', cream = '#f2e4c8', creamD = '#d8c3a0';
    var gold = '#f2c84a', goldL = '#ffe89a', orange = '#e8a83a', dark = '#2a1c14', plum = '#4a3a70', plumD = '#322650';

    ctx.save();
    ctx.translate(0, -52 + bob);
    ctx.scale(1.35, 1.35);
    SC.draw.glow(ctx, 0, -8, 66 * glowP, '#ffd98a', 0.18);

    // Queue et ailes repliees derriere le corps
    ell(ctx, -4, 26, 14, 15, brownD, -0.06);
    ell(ctx, -19, 8, 10, 22, brownD, 0.16);
    ell(ctx, -19, 6, 7, 15, brown, 0.16);
    ell(ctx, 19, 8, 10, 22, brownD, -0.16);
    ell(ctx, 19, 6, 7, 15, brown, -0.16);

    // Corps et ventre clair
    ell(ctx, 0, 6, 26, 28, brown);
    ell(ctx, 0, 10, 20, 22, cream);
    ell(ctx, -6, 0, 12, 14, brownL, -0.15);
    ctx.strokeStyle = 'rgba(160,120,80,.42)';
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    for (var f = 0; f < 4; f++) {
      var fy = 2 + f * 6.5;
      ctx.beginPath();
      ctx.moveTo(-9, fy);
      ctx.quadraticCurveTo(0, fy + 4, 9, fy);
      if (f % 1 === 0) {
        ctx.moveTo(-7, fy + 2);
        ctx.lineTo(-7, fy + 5);
        ctx.moveTo(7, fy + 2);
        ctx.lineTo(7, fy + 5);
      }
      ctx.stroke();
    }
    // Liseres des ailes
    ctx.strokeStyle = 'rgba(60,40,28,.35)';
    ctx.lineWidth = 1.4;
    for (var w = 0; w < 3; w++) {
      ctx.beginPath();
      ctx.moveTo(-24, 2 + w * 7);
      ctx.quadraticCurveTo(-16, 7 + w * 7, -12, 12 + w * 6);
      ctx.moveTo(24, 2 + w * 7);
      ctx.quadraticCurveTo(16, 7 + w * 7, 12, 12 + w * 6);
      ctx.stroke();
    }
    // Serres posees sur le perchoir
    ell(ctx, -10, 34, 7.4, 4.4, brownL);
    ell(ctx, 10, 34, 7.4, 4.4, brownL);
    ell(ctx, -10, 35, 4.6, 2.6, orange);
    ell(ctx, 10, 35, 4.6, 2.6, orange);
    line(ctx, -13, 36, -16, 39, dark, 2);
    line(ctx, -10, 37, -10, 40, dark, 2);
    line(ctx, -7, 36, -4, 39, dark, 2);
    line(ctx, 13, 36, 16, 39, dark, 2);
    line(ctx, 10, 37, 10, 40, dark, 2);
    line(ctx, 7, 36, 4, 39, dark, 2);

    // Tete et disques faciaux
    ctx.save();
    ctx.translate(0, -28);
    ctx.rotate(headTilt);
    // Aigrettes
    ctx.fillStyle = brownD;
    ctx.beginPath();
    ctx.moveTo(-18, -10);
    ctx.lineTo(-29, -28);
    ctx.lineTo(-7, -18);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(18, -10);
    ctx.lineTo(29, -28);
    ctx.lineTo(7, -18);
    ctx.closePath();
    ctx.fill();
    ell(ctx, 0, 0, 25, 22, brown);
    ell(ctx, 0, -8, 19, 10, brownL, -0.05);
    ell(ctx, -11, 1, 12.5, 13, cream);
    ell(ctx, 11, 1, 12.5, 13, cream);
    ell(ctx, -11, 1, 8.4, 8.8, '#ffd35a');
    ell(ctx, 11, 1, 8.4, 8.8, '#ffd35a');
    ell(ctx, -11, 1, 8.4, 8.8, 'rgba(255,225,150,.25)');
    ell(ctx, 11, 1, 8.4, 8.8, 'rgba(255,225,150,.25)');
    // Pupilles (clignement rare)
    ell(ctx, -11, 1, 4.8, 5.4 * blink, dark);
    ell(ctx, 11, 1, 4.8, 5.4 * blink, dark);
    ell(ctx, -12.4, -0.4, 1.7, 1.7, '#fff');
    ell(ctx, 9.6, -0.4, 1.7, 1.7, '#fff');
    // Lunettes rondes dolees
    ctx.strokeStyle = '#d9a84a';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(-11, 1, 10.2, 0, Math.PI * 2);
    ctx.moveTo(21.2, 1);
    ctx.arc(11, 1, 10.2, 0, Math.PI * 2);
    ctx.moveTo(-0.8, 1);
    ctx.quadraticCurveTo(0, -2.4, 0.8, 1);
    ctx.moveTo(-21.2, 0);
    ctx.lineTo(-27, -2);
    ctx.moveTo(21.2, 0);
    ctx.lineTo(27, -2);
    ctx.stroke();
    // Bec crochu
    ctx.fillStyle = orange;
    ctx.beginPath();
    ctx.moveTo(-4.4, 8);
    ctx.quadraticCurveTo(0, 9, 4.4, 8);
    ctx.lineTo(0, 19);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -1, 11, 1.4, 3, 'rgba(255,240,190,.55)');
    // Petit chapeau de savant
    ctx.fillStyle = plumD;
    ctx.beginPath();
    ctx.moveTo(-14, -19);
    ctx.lineTo(14, -19);
    ctx.lineTo(12, -13);
    ctx.lineTo(-12, -13);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = plum;
    ctx.beginPath();
    ctx.moveTo(-27, -20);
    ctx.quadraticCurveTo(0, -22, 27, -20);
    ctx.lineTo(0, -36);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,232,154,.45)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-20, -21);
    ctx.lineTo(0, -32);
    ctx.stroke();
    ell(ctx, 0, -28, 3, 2.4, gold);
    line(ctx, 0, -28, 20, -22, gold, 2);
    line(ctx, 20, -22, 21, -8, gold, 2);
    ell(ctx, 21, -7, 3, 4, goldL);
    ctx.restore();

    // Petites etincelles de savoir autour du hibou
    for (var s = 0; s < 5; s++) {
      var sa = s * 1.26 + t * 0.5;
      var sr = 42 + Math.sin(t * 1.6 + s) * 5;
      var tw = 0.4 + 0.6 * Math.max(0, Math.sin(t * 2.6 + s * 1.4));
      var sx = Math.cos(sa) * sr;
      var sy = -26 + Math.sin(sa) * sr * 0.5;
      SC.draw.glow(ctx, sx, sy, 10 * tw, '#ffe89a', 0.28 * tw);
      ell(ctx, sx, sy, 2 * tw, 2 * tw, 'rgba(255,240,180,' + (0.35 + 0.55 * tw).toFixed(2) + ')');
    }
    ctx.restore();
  };

})(window.SC);
