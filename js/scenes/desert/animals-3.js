(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.sandgrouse = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.1) * 1.0 * mood;
    var look = Math.sin(t * 0.9) * 1.2 * mood;
    var sand = '#c9a36a', sandD = '#9a7444', sandL = '#e8cf9f', dark = '#3f3228';

    // Pattes
    line(ctx, -3, -8 + bob, -4, -1, '#8a6a52', 2.4);
    line(ctx, 4, -8 + bob, 5, -1, '#8a6a52', 2.4);
    line(ctx, -4, -1, -9, 0, '#8a6a52', 1.8);
    line(ctx, 5, -1, 10, 0, '#8a6a52', 1.8);

    // Queue
    ctx.fillStyle = sandD;
    ctx.beginPath();
    ctx.moveTo(-15, -20 + bob);
    ctx.lineTo(-29, -16 + bob);
    ctx.lineTo(-26, -10 + bob);
    ctx.lineTo(-12, -14 + bob);
    ctx.closePath();
    ctx.fill();

    // Corps
    ell(ctx, 0, -20 + bob, 18, 15, sand);
    ell(ctx, 3, -17 + bob, 13, 10, sandL);
    ell(ctx, -5, -24 + bob, 12, 10, sandD);
    // Bandes et mouchetures
    ell(ctx, 4, -12 + bob, 14, 3.4, dark, 0.05);
    ell(ctx, 1, -26 + bob, 2.2, 1.6, dark, -0.2);
    ell(ctx, -4, -22 + bob, 2, 1.4, dark, 0.2);
    ell(ctx, 5, -23 + bob, 1.8, 1.3, dark, 0);
    ell(ctx, -8, -18 + bob, 1.8, 1.3, dark, 0.3);
    // Aile pliee
    ell(ctx, -7, -20 + bob, 11, 7, sandD, 0.35);

    // Tete de pigeon des sables
    var hx = 12 + look * 0.3, hy = -36 + bob;
    ell(ctx, hx, hy, 10.5, 9.5, sand);
    ell(ctx, hx + 2, hy + 3, 7, 5.4, sandL);
    ell(ctx, hx - 1, hy - 6, 6, 3.4, sandD, -0.2);
    // Bec court
    ctx.fillStyle = '#5f4a38';
    ctx.beginPath();
    ctx.moveTo(hx + 8, hy - 2);
    ctx.lineTo(hx + 17, hy + 1);
    ctx.lineTo(hx + 8, hy + 3.4);
    ctx.closePath();
    ctx.fill();
    eye(ctx, hx + 3, hy - 1, 2.2);
    ell(ctx, hx + 4, hy - 2, 0.8, 0.8, '#fff');
    ell(ctx, hx + 2, hy + 4, 3.4, 2, 'rgba(230,160,120,.3)');
  };

  SC.draw.roadrunner = function (ctx, t, mood) {
    var run = Math.sin(t * 4.4) * 0.4 * mood;
    var bob = Math.sin(t * 4.4 * 2) * 1.4 * mood;
    var crest = Math.sin(t * 2.2) * 0.05 * mood;
    var olive = '#8a7a4a', oliveD = '#6b5e36', brown = '#6f5a3a', cream = '#e8d9b0';

    // Longues pattes en course
    ctx.save();
    ctx.translate(-4, -26 + bob);
    ctx.rotate(run);
    line(ctx, 0, 0, -2, 14, '#b8864a', 4);
    line(ctx, -2, 14, 0, 26, '#b8864a', 3.6);
    line(ctx, 0, 26, 9, 26, '#8a6238', 3);
    line(ctx, 0, 26, -6, 26, '#8a6238', 3);
    ctx.restore();
    ctx.save();
    ctx.translate(4, -26 + bob);
    ctx.rotate(-run);
    line(ctx, 0, 0, 3, 13, '#b8864a', 4);
    line(ctx, 3, 13, 1, 26, '#b8864a', 3.6);
    line(ctx, 1, 26, 10, 26, '#8a6238', 3);
    line(ctx, 1, 26, -5, 26, '#8a6238', 3);
    ctx.restore();

    // Grande queue et ailes
    ctx.strokeStyle = oliveD;
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-20, -48 + bob);
    ctx.quadraticCurveTo(-40, -46 + bob, -56, -56 + bob + Math.sin(t * 3) * 2);
    ctx.stroke();
    ctx.strokeStyle = '#4a5a4a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-50, -53 + bob);
    ctx.lineTo(-58, -56 + bob);
    ctx.stroke();

    // Corps
    ell(ctx, -2, -44 + bob, 24, 14, olive);
    ell(ctx, 2, -42 + bob, 17, 8, cream);
    ell(ctx, -8, -48 + bob, 14, 8, oliveD);
    // Stries sur le dos
    ctx.strokeStyle = 'rgba(232,217,176,.45)';
    ctx.lineWidth = 2;
    for (var i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(-16 + i * 6, -54 + bob);
      ctx.quadraticCurveTo(-11 + i * 6, -46 + bob, -14 + i * 6, -40 + bob);
      ctx.stroke();
    }
    // Aile
    ell(ctx, -8, -42 + bob, 12, 7, brown, 0.28);

    // Long cou et tete
    ctx.strokeStyle = olive;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(14, -48 + bob);
    ctx.quadraticCurveTo(24, -54 + bob, 26, -64 + bob);
    ctx.stroke();
    var hx = 27, hy = -67 + bob;
    ell(ctx, hx, hy, 10.5, 9, olive);
    ell(ctx, hx + 3, hy + 2, 7, 5.4, cream);
    // Crete
    ctx.fillStyle = oliveD;
    ctx.beginPath();
    ctx.moveTo(hx - 7, hy - 7);
    ctx.lineTo(hx - 2, hy - 17 + crest * 14);
    ctx.lineTo(hx + 2, hy - 8);
    ctx.lineTo(hx + 7, hy - 14 + crest * 10);
    ctx.lineTo(hx + 7, hy - 5);
    ctx.closePath();
    ctx.fill();
    // Long bec pointu
    ctx.fillStyle = '#3f3530';
    ctx.beginPath();
    ctx.moveTo(hx + 8, hy - 3);
    ctx.lineTo(hx + 29, hy + 2);
    ctx.lineTo(hx + 8, hy + 4);
    ctx.closePath();
    ctx.fill();
    eye(ctx, hx + 3, hy - 2, 2.1);
    ell(ctx, hx + 4, hy - 3, 0.8, 0.8, '#fff');
    ell(ctx, hx + 1, hy + 4, 3.2, 2, 'rgba(230,150,110,.3)');
    // Petite houppe au-dessus du bec
    ell(ctx, hx + 1, hy + 4, 4.4, 2.4, '#d9c08a', 0.1);
  };

  SC.draw.coyote = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.4) * 1.0 * mood;
    var head = Math.sin(t * 0.8 + 0.4) * 1.4 * mood;
    var tail = Math.sin(t * 2.0) * 0.14 * mood;
    var fur = '#c9a878', furD = '#a9885a', light = '#f0e0c0', dark = '#4a3a2c';

    // Queue touffue
    ctx.save();
    ctx.translate(-30, -44 + bob);
    ctx.rotate(-0.3 + tail);
    ell(ctx, -18, -2, 22, 11, fur, 0.25);
    ell(ctx, -32, -8, 13, 8, light, 0.45);
    ell(ctx, -41, -12, 6, 5, dark, 0.45);
    ell(ctx, -8, 2, 14, 7, furD, 0.2);
    ctx.restore();

    // Pattes fines
    line(ctx, -22, -30 + bob, -25, -8 + bob, furD, 7);
    line(ctx, -25, -7 + bob, -24, -1, '#6f5a44', 4);
    line(ctx, -12, -28 + bob, -11, -7 + bob, fur, 7);
    line(ctx, -11, -6 + bob, -9, -1, '#6f5a44', 4);
    line(ctx, 12, -29 + bob, 14, -7 + bob, fur, 7);
    line(ctx, 14, -6 + bob, 16, -1, '#6f5a44', 4);
    line(ctx, 24, -30 + bob, 28, -8 + bob, furD, 7);
    line(ctx, 28, -7 + bob, 30, -1, '#6f5a44', 4);

    // Corps
    ell(ctx, -2, -44 + bob, 34, 20, fur);
    ell(ctx, -4, -39 + bob, 27, 13, furD);
    ell(ctx, 0, -50 + bob, 26, 13, light);
    ell(ctx, 12, -44 + bob, 18, 16, fur);

    // Tete
    var hx = 29, hy = -58 + bob + head;
    ell(ctx, hx - 12, hy - 13, 6, 9, fur, -0.25);
    ell(ctx, hx - 12, hy - 13, 3, 5.4, '#e8a8a0', -0.25);
    ell(ctx, hx - 12, hy - 21, 3.2, 3, dark, -0.25);
    ell(ctx, hx + 1, hy - 14, 6, 9, furD, 0.15);
    ell(ctx, hx + 1, hy - 14, 3, 5.4, '#e8a8a0', 0.15);
    ell(ctx, hx + 1, hy - 22, 3.2, 3, dark, 0.15);
    ell(ctx, hx, hy, 17, 13.5, fur);
    ell(ctx, hx + 10, hy + 4, 11, 7, light);
    ell(ctx, hx + 20, hy + 3, 3.6, 2.8, dark);
    eye(ctx, hx + 5, hy - 3, 2.4);
    ell(ctx, hx + 5.6, hy - 3.8, 0.8, 0.8, '#fff');
    ell(ctx, hx + 3, hy + 2, 4, 2.4, 'rgba(210,150,120,.25)');
    ctx.strokeStyle = '#5a4a3a';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(hx + 16, hy + 7);
    ctx.quadraticCurveTo(hx + 21, hy + 9, hx + 25, hy + 5);
    ctx.stroke();
  };

  SC.draw.falcon = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.5) * 1.1 * mood;
    var brown = '#b98a5a', brownD = '#8f6238', cream = '#f4e6c8', yellow = '#e8b13a';

    // Serres jaunes
    ctx.strokeStyle = yellow;
    ctx.lineWidth = 3.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-6, -30 + bob);
    ctx.lineTo(-7, -18 + bob);
    ctx.lineTo(-13, -14 + bob);
    ctx.moveTo(-7, -18 + bob);
    ctx.lineTo(-1, -14 + bob);
    ctx.moveTo(7, -30 + bob);
    ctx.lineTo(8, -18 + bob);
    ctx.lineTo(2, -14 + bob);
    ctx.moveTo(8, -18 + bob);
    ctx.lineTo(14, -14 + bob);
    ctx.stroke();

    // Queue
    ctx.fillStyle = brownD;
    ctx.beginPath();
    ctx.moveTo(-14, -46 + bob);
    ctx.lineTo(-36, -42 + bob);
    ctx.lineTo(-27, -36 + bob);
    ctx.lineTo(-34, -31 + bob);
    ctx.lineTo(-12, -38 + bob);
    ctx.closePath();
    ctx.fill();

    // Corps sable et poitrail creme tachete
    ell(ctx, 0, -46 + bob, 23, 18, brown);
    ell(ctx, 4, -43 + bob, 16, 14, cream);
    ell(ctx, -5, -50 + bob, 19, 13, brownD);
    // Taches du poitrail
    var dots = [[-1, -40], [5, -38], [10, -42], [2, -35], [8, -33]];
    for (var i = 0; i < dots.length; i++) {
      ell(ctx, dots[i][0], dots[i][1] + bob, 1.8, 1.4, brownD, 0.2);
    }

    // Tete
    var hx = 18, hy = -65 + bob;
    ell(ctx, hx, hy, 12.5, 11, brown);
    ell(ctx, hx + 2, hy + 3, 8, 7, cream);
    // Sourcils et bande sombre
    ell(ctx, hx - 1, hy - 1, 9, 3.4, brownD, 0.1);
    ell(ctx, hx + 1, hy - 7, 7, 3, brownD, -0.3);
    eye(ctx, hx + 4, hy - 2, 2.2);
    ell(ctx, hx + 4.6, hy - 2.9, 0.8, 0.8, '#fff');
    // Bec crochu jaune et noir
    ell(ctx, hx + 8, hy + 2, 3.4, 3, '#f2c14a');
    ctx.fillStyle = '#3a322c';
    ctx.beginPath();
    ctx.moveTo(hx + 10, hy - 1);
    ctx.quadraticCurveTo(hx + 19, hy + 1, hx + 19, hy + 5);
    ctx.quadraticCurveTo(hx + 14, hy + 8, hx + 10, hy + 6);
    ctx.closePath();
    ctx.fill();
    ell(ctx, hx + 18, hy + 4, 1.8, 2.4, '#2b2622');
    ell(ctx, hx + 2, hy + 4, 3, 1.8, 'rgba(220,150,110,.3)');
  };

  SC.draw.rattlesnake = function (ctx, t, mood) {
    var rattle = Math.sin(t * 16) * 0.25 * mood;
    var bob = Math.sin(t * 1.5) * 0.8 * mood;
    var tongue = Math.sin(t * 4.5) * 0.5 + 0.5;
    var sand = '#d9b47a', sandD = '#b08a52', sandL = '#f2d9a8';

    // Corps enroule (spirale epaisse)
    ctx.strokeStyle = sandD;
    ctx.lineWidth = 15;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.ellipse(-2, -16 + bob, 25, 15, 0, 0.2, Math.PI * 1.75);
    ctx.stroke();
    ctx.strokeStyle = sand;
    ctx.lineWidth = 11;
    ctx.beginPath();
    ctx.ellipse(-2, -16 + bob, 25, 15, 0, 0.2, Math.PI * 1.75);
    ctx.stroke();
    ctx.strokeStyle = sandL;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(-2, -16 + bob, 23, 13, 0, 0.5, Math.PI * 1.3);
    ctx.stroke();
    // Losanges sombres
    var spots = [[-18, -17], [-11, -9], [0, -7], [12, -10], [18, -19], [-8, -24], [6, -25]];
    for (var i = 0; i < spots.length; i++) {
      ctx.save();
      ctx.translate(spots[i][0], spots[i][1] + bob);
      ctx.rotate(0.78);
      ell(ctx, 0, 0, 3.6, 3.6, '#8a6238');
      ctx.restore();
    }

    // Hochet qui vibre
    ctx.save();
    ctx.translate(22, -22 + bob);
    ctx.rotate(0.55 + rattle);
    ell(ctx, 0, 0, 4.4, 5.4, sandD);
    ell(ctx, 4, -7, 4, 4.6, '#e8cf9a');
    ell(ctx, 8, -13, 3.2, 3.6, '#d9b47a');
    ell(ctx, 10.6, -17.6, 2.4, 2.8, '#a8824e');
    ctx.restore();

    // Tete triangulaire
    var hx = 20, hy = -30 + bob;
    ell(ctx, hx, hy, 13, 10, sand);
    ell(ctx, hx + 2, hy + 2, 10, 7, sandL);
    ell(ctx, hx + 11, hy + 1, 2.8, 2, '#3f3124');
    // Yeux amicaux
    ell(ctx, hx + 1, hy - 3, 4.4, 4.6, '#f2c14a');
    ell(ctx, hx + 1.6, hy - 3, 2, 2.8, '#2b2118');
    ell(ctx, hx + 0.4, hy - 4.2, 0.9, 0.9, '#fff');
    ctx.strokeStyle = '#5a4430';
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx + 4, hy + 5);
    ctx.quadraticCurveTo(hx + 10, hy + 8, hx + 15, hy + 3);
    ctx.stroke();
    if (tongue > 0.35) {
      ctx.strokeStyle = '#d9586a';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(hx + 12, hy + 2);
      ctx.lineTo(hx + 20 + tongue * 4, hy + 1);
      ctx.moveTo(hx + 19 + tongue * 3, hy + 1);
      ctx.lineTo(hx + 23 + tongue * 4, hy - 2);
      ctx.stroke();
    }
  };
})(window.SC);
