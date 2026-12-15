(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.tamarin = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.2) * 1.2 * mood;
    var tail = Math.sin(t * 1.9) * 0.16 * mood;
    var head = Math.sin(t * 1.1) * 1.2 * mood;
    var gold = '#f2b441', goldD = '#d9942a', goldL = '#f7d070', dark = '#3a2a1c', face = '#2f2824';

    // Longue queue doree
    ctx.save();
    ctx.translate(-13, -18 + bob);
    ctx.rotate(-0.25 + tail);
    ctx.strokeStyle = goldD;
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-18, 2, -28, -14, -18, -26);
    ctx.stroke();
    ell(ctx, -16, -24, 4.4, 6, gold, 0.4);
    ctx.restore();

    // Pattes
    ell(ctx, -9, -6 + bob, 7, 5, goldD);
    ell(ctx, 9, -6 + bob, 7, 5, goldD);
    ell(ctx, -12, -4 + bob, 4, 2.6, dark);
    ell(ctx, 12, -4 + bob, 4, 2.6, dark);
    // Corps
    ell(ctx, 0, -26 + bob, 17, 18, gold);
    ell(ctx, 2, -24 + bob, 12, 13, goldL);
    ell(ctx, -4, -34 + bob, 12, 10, goldD);
    // Bras
    ctx.strokeStyle = gold;
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-13, -32 + bob);
    ctx.quadraticCurveTo(-22, -26 + bob, -18, -16 + bob);
    ctx.moveTo(13, -32 + bob);
    ctx.quadraticCurveTo(20, -26 + bob, 18, -16 + bob);
    ctx.stroke();
    ell(ctx, -18, -14 + bob, 5, 4.4, dark);
    ell(ctx, 18, -14 + bob, 5, 4.4, dark);

    // Grande criniere dorée autour du visage
    var hx = 3, hy = -48 + bob + head;
    for (var i = 0; i < 12; i++) {
      var a = i * Math.PI / 6;
      ell(ctx, hx + Math.cos(a) * 15, hy + Math.sin(a) * 14, 10, 7.4, i % 2 ? gold : goldL, a);
    }
    ell(ctx, hx - 17, hy + 1, 5, 6.4, gold, -0.2);
    ell(ctx, hx + 17, hy + 1, 5, 6.4, goldD, 0.2);
    // Visage sombre
    ell(ctx, hx, hy, 11.5, 11, face);
    ell(ctx, hx + 1, hy + 2, 8, 8, '#40342c');
    eye(ctx, hx - 4, hy - 1, 2.4);
    eye(ctx, hx + 5, hy - 1, 2.4);
    ell(ctx, hx - 4.6, hy - 1.8, 0.8, 0.8, '#fff');
    ell(ctx, hx + 4.4, hy - 1.8, 0.8, 0.8, '#fff');
    ell(ctx, hx + 1, hy + 4, 2.6, 2, '#8a5a4a');
    ctx.strokeStyle = '#d9a08a';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(hx + 1, hy + 5, 4, 0.25, Math.PI - 0.25);
    ctx.stroke();
    ell(ctx, hx - 7, hy + 4, 2.6, 1.6, 'rgba(220,140,110,.25)');
    ell(ctx, hx + 9, hy + 4, 2.6, 1.6, 'rgba(220,140,110,.25)');
  };

  SC.draw.dart = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.6) * 0.9 * mood;
    var throat = Math.sin(t * 3.2) * 1.2 * mood;
    var blue = '#2f7ad9', blueD = '#1f5fb0', blueL = '#6fb0f0', black = '#1f2430';

    // Petite feuille/rocher sous la grenouille
    ctx.save();
    ctx.translate(0, -2);
    ell(ctx, 0, 0, 22, 7, '#3f7a3a');
    ctx.fillStyle = '#4f9a44';
    ctx.beginPath();
    ctx.moveTo(0, -2);
    ctx.ellipse(0, -5, 22, 8, 0, 0.2, Math.PI * 2 - 0.2);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -7, -7, 9, 2.4, '#7fbf5f', -0.05);
    ctx.restore();

    // Pattes bleu fonce
    line(ctx, -10, -12 + bob, -19, -4, blueD, 3.2);
    ell(ctx, -21, -3, 4.4, 2.2, blueD, 0.2);
    line(ctx, 10, -12 + bob, 19, -4, blueD, 3.2);
    ell(ctx, 21, -3, 4.4, 2.2, blueD, -0.2);
    ell(ctx, -10, -5 + bob, 5, 3, blueD);
    ell(ctx, 10, -5 + bob, 5, 3, blueD);

    // Corps bleu electrique
    ell(ctx, 0, -18 + bob, 16, 12, blue);
    ell(ctx, 0, -15 + bob, 12, 7, blueL);
    ell(ctx, -4, -23 + bob, 10, 7, blueD);
    // Taches noires
    var spots = [[-8, -22], [0, -24], [7, -20], [-4, -15], [6, -13], [-10, -15], [2, -10]];
    for (var i = 0; i < spots.length; i++) {
      ell(ctx, spots[i][0], spots[i][1] + bob, 2.2, 1.8, black, 0.2);
    }

    // Tete
    var hx = 9, hy = -25 + bob;
    ell(ctx, hx, hy, 12, 10, blue);
    ell(ctx, hx + 2, hy + 3 + throat * 0.3, 8, 5, blueL);
    // Grands yeux noirs
    ell(ctx, hx - 4, hy - 6, 5, 5, blueD);
    ell(ctx, hx + 6, hy - 6, 5, 5, blueD);
    ell(ctx, hx - 4, hy - 6, 3.8, 3.8, '#141824');
    ell(ctx, hx + 6, hy - 6, 3.8, 3.8, '#141824');
    ell(ctx, hx - 5, hy - 7.4, 1.3, 1.3, '#fff');
    ell(ctx, hx + 5, hy - 7.4, 1.3, 1.3, '#fff');
    ctx.strokeStyle = '#123f7a';
    ctx.lineWidth = 1.7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(hx + 2, hy + 3, 5.4, 0.25, Math.PI - 0.25);
    ctx.stroke();
    ell(ctx, hx + 8, hy + 6, 4, 3 + throat * 0.3, '#9fd0f7');
  };

  SC.draw.peccary = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.8) * 0.9 * mood;
    var head = Math.sin(t * 1.0 + 0.3) * 1.2 * mood;
    var sniff = Math.sin(t * 4.2) * 1.0 * mood;
    var fur = '#4f4744', furD = '#3a3432', furL = '#6f6560', band = '#c9b89a', snout = '#8a6f62', dark = '#221c1a';

    // Petite queue
    ell(ctx, -36, -34 + bob, 4.4, 5.4, furD, -0.2);
    // Pattes courtes
    ell(ctx, -22, -10 + bob, 8, 11, furD);
    ell(ctx, -22, -2 + bob, 9, 3.4, dark);
    ell(ctx, -8, -10 + bob, 8, 11, fur);
    ell(ctx, -8, -2 + bob, 9, 3.4, dark);
    ell(ctx, 16, -10 + bob, 8, 11, fur);
    ell(ctx, 16, -2 + bob, 9, 3.4, dark);
    ell(ctx, 28, -10 + bob, 8, 11, furD);
    ell(ctx, 28, -2 + bob, 9, 3.4, dark);

    // Corps trapu
    ell(ctx, -2, -32 + bob, 34, 23, fur);
    ell(ctx, -4, -26 + bob, 27, 14, furD);
    ell(ctx, 0, -40 + bob, 25, 13, furL);
    // Collier clair sur les epaules
    ctx.strokeStyle = band;
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(14, -46 + bob);
    ctx.quadraticCurveTo(22, -34 + bob, 18, -20 + bob);
    ctx.stroke();
    // Criniere herissee
    ctx.strokeStyle = furD;
    ctx.lineWidth = 3;
    for (var m = 0; m < 5; m++) {
      var mx = -20 + m * 8;
      ctx.beginPath();
      ctx.moveTo(mx, -50 + bob);
      ctx.lineTo(mx - 2, -58 + bob);
      ctx.stroke();
    }

    // Tete
    var hx = 27, hy = -40 + bob + head;
    ell(ctx, hx - 11, hy - 14, 6, 7, furD, -0.3);
    ell(ctx, hx - 11, hy - 14, 3, 4, '#b08a7a', -0.3);
    ell(ctx, hx + 6, hy - 15, 6, 7, fur, 0.2);
    ell(ctx, hx + 6, hy - 15, 3, 4, '#b08a7a', 0.2);
    ell(ctx, hx, hy, 17, 15, fur);
    ell(ctx, hx + 11, hy + 4 + sniff * 0.3, 12, 9.4, snout);
    ell(ctx, hx + 21, hy + 4 + sniff * 0.3, 5.4, 4.4, '#6f564a');
    ell(ctx, hx + 21, hy + 2 + sniff * 0.3, 1.7, 1.5, dark);
    ell(ctx, hx + 21, hy + 6 + sniff * 0.3, 1.7, 1.5, dark);
    eye(ctx, hx + 5, hy - 3, 2.3);
    ell(ctx, hx + 5.6, hy - 3.8, 0.8, 0.8, '#fff');
    ell(ctx, hx + 2, hy + 3, 4, 2.4, 'rgba(210,150,130,.22)');
    ctx.strokeStyle = '#2f2522';
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx + 8, hy + 10);
    ctx.quadraticCurveTo(hx + 14, hy + 13, hx + 19, hy + 9 + sniff * 0.3);
    ctx.stroke();
  };

  SC.draw.redfoot = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.1) * 0.8 * mood;
    var peek = (0.55 + 0.45 * Math.sin(t * 0.75 + 0.4)) * mood;
    var shell = '#3a3f44', shellD = '#2a2e32', shellL = '#555c62', yellow = '#f2c14a', red = '#d9583a', skin = '#5f5a52';

    // Pattes avec taches rouges
    ell(ctx, -17, -9 + bob, 9, 12, skin);
    ell(ctx, -17, -2, 10, 4, skin);
    ell(ctx, 15, -9 + bob, 9, 12, '#6f6a60');
    ell(ctx, 15, -2, 10, 4, '#6f6a60');
    ell(ctx, -19, -10 + bob, 3.4, 3, red);
    ell(ctx, -14, -7 + bob, 2.6, 2.4, red);
    ell(ctx, 13, -10 + bob, 3.2, 2.8, red);
    ell(ctx, 18, -6 + bob, 2.4, 2.2, red);
    ell(ctx, 0, -5 + bob, 7, 5, skin);
    ell(ctx, 0, -1, 8, 3.4, skin);

    // Tete qui sort
    var hx = 22 + peek * 9, hy = -25 + bob;
    ctx.strokeStyle = '#6f6a60';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(12, -21 + bob);
    ctx.lineTo(hx - 3, hy + 1);
    ctx.stroke();
    ell(ctx, hx, hy, 9.4, 7.4, '#6f6a60');
    ell(ctx, hx + 2, hy + 2, 6.4, 4.6, '#8a8478');
    ell(ctx, hx + 6, hy + 1, 3, 2.4, red);
    ell(ctx, hx + 10, hy, 1.4, 1.2, '#2f2a24');
    eye(ctx, hx + 2, hy - 2, 1.9);
    ell(ctx, hx + 2.4, hy - 2.8, 0.7, 0.7, '#fff');

    // Carapace sombre a taches jaunes
    ctx.fillStyle = shellD;
    ctx.beginPath();
    ctx.moveTo(-31, -13 + bob);
    ctx.quadraticCurveTo(-29, -46 + bob, 0, -50 + bob);
    ctx.quadraticCurveTo(29, -46 + bob, 31, -13 + bob);
    ctx.quadraticCurveTo(0, -5 + bob, -31, -13 + bob);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = shell;
    ctx.beginPath();
    ctx.moveTo(-27, -17 + bob);
    ctx.quadraticCurveTo(-23, -42 + bob, 0, -46 + bob);
    ctx.quadraticCurveTo(23, -42 + bob, 27, -17 + bob);
    ctx.quadraticCurveTo(0, -9 + bob, -27, -17 + bob);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -6, -34 + bob, 15, 9, shellL, 0.1);
    // Ecailles et taches jaunes
    ctx.strokeStyle = 'rgba(20,24,28,.55)';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-12, -44 + bob);
    ctx.lineTo(-10, -30 + bob);
    ctx.lineTo(-20, -20 + bob);
    ctx.moveTo(0, -46 + bob);
    ctx.lineTo(2, -32 + bob);
    ctx.lineTo(14, -22 + bob);
    ctx.moveTo(12, -44 + bob);
    ctx.lineTo(12, -30 + bob);
    ctx.moveTo(-10, -30 + bob);
    ctx.lineTo(10, -30 + bob);
    ctx.stroke();
    var spots = [[-6, -38], [-4, -24], [8, -36], [18, -26], [-18, -28], [4, -43]];
    for (var i = 0; i < spots.length; i++) {
      ell(ctx, spots[i][0], spots[i][1] + bob, 3, 2.4, yellow, 0.2);
      ell(ctx, spots[i][0] - 0.6, spots[i][1] - 0.6 + bob, 1.2, 0.9, '#fff3c4', 0.2);
    }
    ell(ctx, -14, -40 + bob, 5, 2.2, 'rgba(230,240,245,.25)', -0.3);
  };

  SC.draw.harpy = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.3) * 1.1 * mood;
    var crest = Math.sin(t * 1.8 + 0.4) * 0.08 * mood;
    var head = Math.sin(t * 0.8 + 0.3) * 1.2 * mood;
    var grey = '#8a8f9a', greyD = '#5f6470', greyL = '#c9cdd4', white = '#f2f3f0', dark = '#2f333d', yellow = '#e8b13a';

    // Serres puissantes
    ctx.strokeStyle = yellow;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-8, -22 + bob);
    ctx.lineTo(-9, -8 + bob);
    ctx.lineTo(-17, -2 + bob);
    ctx.moveTo(-9, -8 + bob);
    ctx.lineTo(-2, -1 + bob);
    ctx.moveTo(-9, -8 + bob);
    ctx.lineTo(-11, -1 + bob);
    ctx.moveTo(9, -22 + bob);
    ctx.lineTo(10, -8 + bob);
    ctx.lineTo(2, -1 + bob);
    ctx.moveTo(10, -8 + bob);
    ctx.lineTo(17, -2 + bob);
    ctx.moveTo(10, -8 + bob);
    ctx.lineTo(12, -1 + bob);
    ctx.stroke();

    // Queue sombre
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(-16, -44 + bob);
    ctx.lineTo(-38, -38 + bob);
    ctx.lineTo(-28, -30 + bob);
    ctx.lineTo(-36, -24 + bob);
    ctx.lineTo(-14, -32 + bob);
    ctx.closePath();
    ctx.fill();

    // Corps gris et poitrail blanc
    ell(ctx, 0, -46 + bob, 26, 22, grey);
    ell(ctx, 4, -42 + bob, 19, 18, white);
    ell(ctx, -5, -54 + bob, 22, 16, greyD);
    // Collier sombre sur le poitrail
    ctx.strokeStyle = dark;
    ctx.lineWidth = 4.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-10, -50 + bob);
    ctx.quadraticCurveTo(4, -42 + bob, 18, -48 + bob);
    ctx.stroke();

    // Tete avec double crete
    var hx = 16, hy = -70 + bob + head;
    ctx.save();
    ctx.translate(hx, hy);
    ctx.rotate(crest);
    ell(ctx, -9, -17, 5.4, 13, greyL, -0.35);
    ell(ctx, -2, -18, 5.4, 14, white, -0.15);
    ell(ctx, 6, -17, 5, 13, greyL, 0.05);
    ell(ctx, -9, -17, 2.6, 8, greyD, -0.35);
    ell(ctx, 6, -17, 2.4, 8, greyD, 0.05);
    ell(ctx, 0, 0, 16, 14, grey);
    ell(ctx, 2, 2, 12, 11, greyL);
    ell(ctx, 5, 2, 9, 9, '#e8e9e6');
    eye(ctx, 5, -2, 2.7);
    ell(ctx, 5.6, -2.8, 0.9, 0.9, '#fff');
    // Sourcil sévère mais gentil
    ctx.strokeStyle = dark;
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, -8);
    ctx.lineTo(9, -6);
    ctx.stroke();
    // Grand bec crochu
    ctx.fillStyle = '#3a3a40';
    ctx.beginPath();
    ctx.moveTo(12, -4);
    ctx.quadraticCurveTo(27, -4, 29, 6);
    ctx.quadraticCurveTo(24, 14, 17, 12);
    ctx.quadraticCurveTo(17, 6, 12, 5);
    ctx.closePath();
    ctx.fill();
    ell(ctx, 27, 6, 3.4, 4, '#22242a');
    ctx.restore();
  };
})(window.SC);
