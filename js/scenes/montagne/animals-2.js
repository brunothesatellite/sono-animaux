(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.hermine = function (ctx, t, mood) {
    var bob = Math.sin(t * 3.4) * 1.0 * mood;
    var tail = Math.sin(t * 2.6) * 0.16 * mood;
    var white = '#f7f4ec', whiteD = '#d8d4ca', cream = '#fffdf6', dark = '#2f2a2a', pink = '#e8b0b8', black = '#2f2a2a';

    ctx.save();
    ctx.translate(0, -6);
    // Longue queue a bout noir
    ctx.save();
    ctx.translate(-24, -12);
    ctx.rotate(0.2 + tail);
    ctx.strokeStyle = whiteD;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-16, -8, -28, 2, -40, -6);
    ctx.stroke();
    ctx.strokeStyle = white;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(0, -1);
    ctx.bezierCurveTo(-16, -9, -28, 1, -38, -7);
    ctx.stroke();
    ell(ctx, -42, -7, 5.4, 4.4, black);
    ctx.restore();

    // Corps souple
    ell(ctx, -4, -12 + bob, 25, 11, white);
    ell(ctx, -4, -8 + bob, 19, 6, whiteD);
    ell(ctx, -8, -18 + bob, 16, 5, cream, -0.1);
    // Petites pattes
    ell(ctx, -18, 2 + bob, 6, 4, whiteD);
    ell(ctx, -4, 4 + bob, 5, 3.4, whiteD);
    ell(ctx, 10, 2 + bob, 5, 3.4, whiteD);
    // Tete fine
    var hx = 20, hy = -18 + bob;
    ell(ctx, hx, hy, 12, 10, white);
    ell(ctx, hx + 4, hy + 2, 8, 6.4, cream);
    ell(ctx, hx + 12, hy + 2, 3.4, 2.8, cream);
    ell(ctx, hx + 14, hy + 1, 2.2, 1.8, pink);
    // Petites oreilles rondes
    ell(ctx, hx - 6, hy - 8, 4, 4.4, whiteD);
    ell(ctx, hx - 6, hy - 8, 2.2, 2.6, pink);
    ell(ctx, hx + 3, hy - 8, 4, 4.4, whiteD);
    ell(ctx, hx + 3, hy - 8, 2.2, 2.6, pink);
    // Yeux noirs brillants
    ell(ctx, hx + 4, hy - 3, 3.6, 3.8, '#f7f4ec');
    ell(ctx, hx + 4.6, hy - 3, 2.2, 2.4, dark);
    ell(ctx, hx + 3.8, hy - 4, 0.8, 0.8, '#fff');
    ell(ctx, hx + 7, hy + 4, 2.6, 1.6, 'rgba(240,170,180,.4)');
    // Moustaches
    ctx.strokeStyle = 'rgba(180,170,160,.6)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(hx + 11, hy + 2);
    ctx.lineTo(hx + 20, hy);
    ctx.moveTo(hx + 11, hy + 4);
    ctx.lineTo(hx + 19, hy + 7);
    ctx.stroke();
    // Petite touche rousse d'ete sur le dos ? Non, hermine d'hiver toute blanche
    ctx.restore();
  };

  SC.draw.lievre = function (ctx, t, mood) {
    var hop = Math.abs(Math.sin(t * 3.6)) * 1.2 * mood;
    var ear = Math.sin(t * 2.4) * 0.1 * mood;
    var white = '#e8e6de', whiteD = '#c4c0b6', cream = '#f7f4ec', dark = '#2f2a24', pink = '#e0b0b0', tip = '#3a3632';

    ctx.save();
    ctx.translate(0, -8 - hop);
    // Corps allonge en bond
    ell(ctx, -4, -12, 27, 15, white, -0.08);
    ell(ctx, -4, -6, 22, 9, cream);
    ell(ctx, -8, -21, 19, 7, whiteD, -0.12);
    // Petite queue blanche
    ell(ctx, -30, -14, 6, 5, cream);
    // Longues pattes arriere
    ell(ctx, -22, 2, 14, 6, whiteD, -0.1);
    ell(ctx, -14, 4, 12, 5, white, 0.05);
    ell(ctx, -6, 8, 9, 3.4, whiteD);
    // Pattes avant
    ell(ctx, 14, 3, 5, 8, white, 0.1);
    ell(ctx, 20, 4, 5, 7, cream, -0.05);
    ell(ctx, 14, 10, 5, 2.4, whiteD);
    ell(ctx, 21, 10, 5, 2.4, whiteD);

    // Tete
    var hx = 19, hy = -20;
    ell(ctx, hx, hy, 14, 12, white);
    ell(ctx, hx + 4, hy + 3, 9, 8, cream);
    ell(ctx, hx + 10, hy - 1, 8, 7, whiteD, 0.1);
    // Oreilles tres longues
    ctx.save();
    ctx.translate(hx - 6, hy - 8);
    ctx.rotate(-0.28 + ear);
    ell(ctx, -10, -10, 6, 17, white);
    ell(ctx, -10, -10, 3.2, 13, pink);
    ell(ctx, -16, -22, 4.4, 4.4, tip);
    ctx.restore();
    ctx.save();
    ctx.translate(hx + 4, hy - 9);
    ctx.rotate(0.12 - ear);
    ell(ctx, -8, -11, 6, 17, white);
    ell(ctx, -8, -11, 3.2, 13, pink);
    ell(ctx, -14, -23, 4.4, 4.4, tip);
    ctx.restore();
    // Grand oeil
    ell(ctx, hx + 5, hy - 2, 4.4, 4.6, '#f7f4ec');
    ell(ctx, hx + 5.8, hy - 2, 2.6, 2.8, dark);
    ell(ctx, hx + 5, hy - 3.2, 0.9, 0.9, '#fff');
    ell(ctx, hx + 8, hy + 5, 3, 1.8, 'rgba(230,160,160,.35)');
    ell(ctx, hx + 13, hy + 3, 2.2, 1.8, pink);
    // Moustaches
    ctx.strokeStyle = 'rgba(150,140,130,.65)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(hx + 13, hy + 4);
    ctx.lineTo(hx + 24, hy + 1);
    ctx.moveTo(hx + 13, hy + 6);
    ctx.lineTo(hx + 23, hy + 9);
    ctx.stroke();
    ctx.restore();
  };

  SC.draw.bergeronnette = function (ctx, t, mood) {
    var bob = Math.sin(t * 3.4) * 1.0 * mood;
    var pump = Math.sin(t * 6.0) * 0.22; // hochement de queue
    var look = Math.sin(t * 1.8) * 0.12 * mood;
    var grey = '#8a94a8', greyD = '#6a7488', greyL = '#c0c8d8', white = '#f7f4ec', yellow = '#f2d84a', black = '#2f2f3a', dark = '#1f2028';

    ctx.save();
    ctx.translate(0, -22 + bob);
    // Longue queue qui se balance
    ctx.save();
    ctx.translate(-14, 8);
    ctx.rotate(0.15 + pump);
    ell(ctx, -14, 0, 16, 4.4, greyD, 0.1);
    ell(ctx, -15, -1.4, 12, 2.4, grey, 0.1);
    ell(ctx, -26, 0, 5, 3.4, white);
    ctx.restore();
    // Corps
    ell(ctx, -2, 4, 20, 15, grey);
    ell(ctx, -2, 8, 16, 10, white);
    ell(ctx, -2, 12, 12, 6, yellow);
    // Aile repliee
    ell(ctx, -8, 2, 15, 9, greyD, 0.25);
    ell(ctx, -8, 0, 11, 5, greyL, 0.25);
    ell(ctx, -8, 6, 10, 4, 'rgba(240,244,250,.5)', 0.25);
    // Tete
    ctx.save();
    ctx.translate(15, -12);
    ctx.rotate(look);
    ell(ctx, 0, 0, 12, 11, grey);
    ell(ctx, -2, -4, 9, 5, black, -0.2);
    ell(ctx, 4, 3, 8, 6, white);
    // Oeil
    ell(ctx, 5, -2, 3.4, 3.8, '#f7f4ec');
    ell(ctx, 5.8, -2, 2, 2.2, dark);
    ell(ctx, 5, -3, 0.8, 0.8, '#fff');
    // Bec fin
    ctx.fillStyle = black;
    ctx.beginPath();
    ctx.moveTo(10, -1);
    ctx.lineTo(20, 2);
    ctx.lineTo(10, 4);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    // Pattes fines
    ctx.strokeStyle = dark;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-2, 18);
    ctx.lineTo(-2, 24);
    ctx.lineTo(-7, 26);
    ctx.moveTo(-2, 24);
    ctx.lineTo(2, 26);
    ctx.moveTo(6, 18);
    ctx.lineTo(6, 24);
    ctx.lineTo(1, 26);
    ctx.moveTo(6, 24);
    ctx.lineTo(10, 26);
    ctx.stroke();
    ctx.restore();
  };

  SC.draw.bouquetin = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.0) * 0.8 * mood;
    var ear = Math.sin(t * 2.4) * 0.08 * mood;
    var brown = '#a88a64', brownD = '#7f6846', brownL = '#d0b48a', cream = '#f2e8cc', dark = '#2f2618', horn = '#6a5a44', hornD = '#4f4232', ring = '#8a7860';

    ctx.save();
    ctx.translate(0, -6);
    // Pattes solides
    ctx.strokeStyle = brownD;
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-22, -2);
    ctx.lineTo(-24, 14);
    ctx.moveTo(-10, 0);
    ctx.lineTo(-8, 14);
    ctx.moveTo(12, 0);
    ctx.lineTo(14, 14);
    ctx.moveTo(22, -2);
    ctx.lineTo(24, 14);
    ctx.stroke();
    ell(ctx, -24, 15, 6, 3.4, dark);
    ell(ctx, -8, 15, 6, 3.4, dark);
    ell(ctx, 14, 15, 6, 3.4, dark);
    ell(ctx, 24, 15, 6, 3.4, dark);
    // Corps massif
    ell(ctx, 0, -14 + bob, 34, 17, brown, 0.04);
    ell(ctx, 0, -6 + bob, 27, 10, cream);
    ell(ctx, -4, -24 + bob, 25, 9, brownL, 0.04);
    // Petite queue
    ell(ctx, -34, -20 + bob, 7, 4.4, brownD);
    // Cou robuste
    ctx.strokeStyle = brown;
    ctx.lineWidth = 20;
    ctx.beginPath();
    ctx.moveTo(20, -18 + bob);
    ctx.quadraticCurveTo(28, -34 + bob, 28, -46 + bob);
    ctx.stroke();
    ctx.strokeStyle = brownL;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(15, -18 + bob);
    ctx.quadraticCurveTo(22, -34 + bob, 22, -46 + bob);
    ctx.stroke();
    // Tete
    var hx = 28, hy = -52 + bob;
    ell(ctx, hx, hy, 15, 13, brown);
    ell(ctx, hx + 4, hy + 4, 10, 8, cream);
    ell(ctx, hx + 17, hy + 3, 4.4, 3.6, brownD);
    // Oreille
    ctx.save();
    ctx.translate(hx - 9, hy - 5);
    ctx.rotate(-0.5 + ear);
    ell(ctx, -9, 0, 10, 4.6, brownD);
    ell(ctx, -9, 0, 6, 2.6, cream);
    ctx.restore();
    // Grandes cornes recourbees en sabre
    ctx.save();
    ctx.translate(hx - 6, hy - 10);
    ctx.strokeStyle = hornD;
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-18, -22, -4, -56, -30, -68);
    ctx.stroke();
    ctx.strokeStyle = horn;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(0, -1);
    ctx.bezierCurveTo(-18, -23, -4, -57, -30, -69);
    ctx.stroke();
    // Ridures des cornes
    ctx.strokeStyle = ring;
    ctx.lineWidth = 2;
    for (var r = 0; r < 6; r++) {
      var k = r / 6;
      var rx = -1 - k * k * 14 - k * 6;
      var ry = -6 - k * 54;
      ctx.beginPath();
      ctx.moveTo(rx - 5, ry + 2);
      ctx.lineTo(rx + 5, ry - 2);
      ctx.stroke();
    }
    ctx.restore();
    ctx.save();
    ctx.translate(hx + 2, hy - 11);
    ctx.strokeStyle = hornD;
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(12, -20, 0, -48, 20, -58);
    ctx.stroke();
    ctx.strokeStyle = horn;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(0, -1);
    ctx.bezierCurveTo(12, -21, 0, -49, 20, -59);
    ctx.stroke();
    ctx.restore();
    // Oeil
    ell(ctx, hx + 5, hy - 3, 4, 4.2, '#f7f4ec');
    ell(ctx, hx + 5.6, hy - 3, 2.2, 2.6, dark);
    ell(ctx, hx + 5, hy - 4, 0.8, 0.8, '#fff');
    // Barbe
    ctx.fillStyle = brownD;
    ctx.beginPath();
    ctx.moveTo(hx + 12, hy + 10);
    ctx.quadraticCurveTo(hx + 16, hy + 22, hx + 8, hy + 24);
    ctx.quadraticCurveTo(hx + 9, hy + 16, hx + 7, hy + 10);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(hx + 10, hy + 5, 2.4, 0.25, Math.PI - 0.25);
    ctx.stroke();
    ctx.restore();
  };

  SC.draw.tetras = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.4) * 1.0 * mood;
    var look = Math.sin(t * 1.4) * 0.12 * mood;
    var sway = Math.sin(t * 1.6) * 0.05 * mood;
    var black = '#2f303a', blackD = '#1f2028', blackL = '#4f5464', sheen = '#4a6a7a', white = '#f2efe6', red = '#d9483a', dark = '#101018', beak = '#2f2a2a';

    ctx.save();
    ctx.translate(0, -4 + bob);
    // Grande queue en lyre (deux plumes recourbées vers le haut)
    ctx.save();
    ctx.translate(-18, -20);
    ctx.rotate(-0.08 + sway);
    ctx.strokeStyle = blackD;
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-18, -12, -34, -28, -30, -46);
    ctx.bezierCurveTo(-28, -54, -40, -58, -46, -50);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(2, 2);
    ctx.bezierCurveTo(-14, 2, -32, -8, -38, -22);
    ctx.bezierCurveTo(-40, -30, -50, -30, -52, -22);
    ctx.stroke();
    ctx.strokeStyle = black;
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.moveTo(-30, -46);
    ctx.quadraticCurveTo(-38, -40, -42, -32);
    ctx.moveTo(-38, -22);
    ctx.quadraticCurveTo(-44, -16, -48, -8);
    ctx.stroke();
    ctx.restore();
    // Queue secondaire en éventail
    ctx.fillStyle = blackD;
    for (var f = 0; f < 4; f++) {
      var a = 2.2 + f * 0.24;
      ell(ctx, -20 + Math.cos(a) * 16, -24 + Math.sin(a) * 16, 14, 4.2, f % 2 ? blackD : black, a + 1.57);
    }
    // Corps rond
    ell(ctx, 0, -28, 24, 18, black);
    ell(ctx, -2, -24, 18, 12, blackL);
    ell(ctx, -6, -38, 15, 7, sheen, -0.2);
    // Aile repliée avec bande blanche
    ell(ctx, -6, -26, 18, 10, blackD, 0.25);
    ell(ctx, -9, -25, 12, 3.2, white, 0.25);
    // Tête
    ctx.save();
    ctx.translate(19, -44);
    ctx.rotate(look);
    ell(ctx, 0, 0, 13, 11, black);
    ell(ctx, -2, -4, 9, 4.4, sheen, -0.2);
    // Œil
    ell(ctx, 5, -2, 4, 4.2, '#f7f4ec');
    ell(ctx, 5.8, -2, 2.2, 2.4, dark);
    ell(ctx, 5, -3.2, 0.8, 0.8, '#fff');
    // Sourcil rouge vif
    ell(ctx, 5, -8, 6, 2.2, red, 0.18);
    ell(ctx, 1.4, -7, 3.8, 1.8, red, 0.32);
    // Bec court
    ctx.fillStyle = beak;
    ctx.beginPath();
    ctx.moveTo(10, -1);
    ctx.lineTo(19, 1);
    ctx.lineTo(10, 4.5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    // Pattes emplumées
    ctx.strokeStyle = '#4a4040';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-5, -12);
    ctx.lineTo(-5, -2);
    ctx.moveTo(7, -12);
    ctx.lineTo(7, -2);
    ctx.stroke();
    ell(ctx, -5, -1, 5.4, 2.4, '#2f2a2a');
    ell(ctx, 7, -1, 5.4, 2.4, '#2f2a2a');
    ctx.restore();
  };
  SC.draw.mouflon = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.2) * 0.8 * mood;
    var ear = Math.sin(t * 2.2) * 0.08 * mood;
    var brown = '#9a7a54', brownD = '#755a3a', brownL = '#c8a678', cream = '#f2e8d2', dark = '#2f2418', horn = '#b89a6a', hornD = '#8a7048', ring = '#6a5436';

    ctx.save();
    ctx.translate(0, -6);
    // Pattes fines
    ctx.strokeStyle = brownD;
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-20, -2);
    ctx.lineTo(-22, 14);
    ctx.moveTo(-10, 0);
    ctx.lineTo(-8, 14);
    ctx.moveTo(10, 0);
    ctx.lineTo(12, 14);
    ctx.moveTo(18, -2);
    ctx.lineTo(20, 14);
    ctx.stroke();
    ell(ctx, -22, 15, 5, 3, dark);
    ell(ctx, -8, 15, 5, 3, dark);
    ell(ctx, 12, 15, 5, 3, dark);
    ell(ctx, 20, 15, 5, 3, dark);
    // Corps
    ell(ctx, 0, -14 + bob, 30, 15, brown, 0.04);
    ell(ctx, 0, -8 + bob, 24, 9, cream);
    ell(ctx, -2, -22 + bob, 22, 7, brownL, 0.04);
    // Grande tache blanche de selle
    ell(ctx, -4, -18 + bob, 14, 7, cream, 0.1);
    // Petite queue
    ell(ctx, -30, -18 + bob, 6, 4, brownD);
    // Tete
    var hx = 26, hy = -24 + bob;
    ell(ctx, hx, hy, 15, 13, brown);
    ell(ctx, hx + 4, hy + 4, 10, 8, cream);
    ell(ctx, hx + 15, hy + 3, 4, 3.4, brownD);
    // Oreille
    ctx.save();
    ctx.translate(hx - 8, hy - 4);
    ctx.rotate(-0.5 + ear);
    ell(ctx, -8, 0, 8, 4, brownD);
    ell(ctx, -8, 0, 4.6, 2.2, cream);
    ctx.restore();
    // Grandes cornes en spirale
    ctx.save();
    ctx.translate(hx - 4, hy - 8);
    ctx.strokeStyle = hornD;
    ctx.lineWidth = 11;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-16, -20, 4, -38, -10, -46);
    ctx.bezierCurveTo(-22, -46, -22, -30, -12, -28);
    ctx.stroke();
    ctx.strokeStyle = horn;
    ctx.lineWidth = 7.4;
    ctx.beginPath();
    ctx.moveTo(0, -1);
    ctx.bezierCurveTo(-16, -21, 4, -39, -10, -47);
    ctx.bezierCurveTo(-22, -47, -22, -31, -12, -29);
    ctx.stroke();
    ctx.strokeStyle = ring;
    ctx.lineWidth = 2;
    for (var r = 0; r < 5; r++) {
      var ry = -8 - r * 8;
      ctx.beginPath();
      ctx.moveTo(-7 - (r % 2) * 3, ry);
      ctx.lineTo(1 - (r % 2) * 3, ry - 4);
      ctx.stroke();
    }
    ctx.restore();
    ctx.save();
    ctx.translate(hx + 4, hy - 9);
    ctx.strokeStyle = hornD;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(12, -18, -4, -34, 8, -40);
    ctx.bezierCurveTo(18, -40, 18, -26, 9, -24);
    ctx.stroke();
    ctx.strokeStyle = horn;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(0, -1);
    ctx.bezierCurveTo(12, -19, -4, -35, 8, -41);
    ctx.bezierCurveTo(18, -41, 18, -27, 9, -25);
    ctx.stroke();
    ctx.restore();
    // Oeil
    ell(ctx, hx + 5, hy - 2, 3.8, 4, '#f7f4ec');
    ell(ctx, hx + 5.6, hy - 2, 2.2, 2.4, dark);
    ell(ctx, hx + 5, hy - 3, 0.8, 0.8, '#fff');
    ell(ctx, hx + 9, hy + 5, 3, 1.8, 'rgba(230,160,140,.35)');
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(hx + 9, hy + 6, 2.4, 0.25, Math.PI - 0.25);
    ctx.stroke();
    ctx.restore();
  };
})(window.SC);
