(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.sloth = function (ctx, t, mood) {
    var sway = Math.sin(t * 0.8) * 0.06 * mood;
    var blink = Math.max(0, Math.sin(t * 0.4 + 1.2) - 0.92) / 0.08;
    var fur = '#8a7358', furD = '#6f5a44', furL = '#b09a7a', mask = '#e8d9bc', dark = '#3a2e22';

    ctx.save();
    ctx.translate(0, -102);
    ctx.rotate(sway);

    // Griffes accrochees a la branche
    ctx.strokeStyle = '#d9c8a8';
    ctx.lineWidth = 3.4;
    ctx.lineCap = 'round';
    for (var c = 0; c < 3; c++) {
      ctx.beginPath();
      ctx.moveTo(-17 + c * 3.4, 10);
      ctx.quadraticCurveTo(-17 + c * 3.4, 2, -15 + c * 3.4, -2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(11 + c * 3.4, 10);
      ctx.quadraticCurveTo(11 + c * 3.4, 2, 13 + c * 3.4, -2);
      ctx.stroke();
    }

    // Bras qui pendent depuis la branche
    ctx.strokeStyle = furD;
    ctx.lineWidth = 13;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-14, 4);
    ctx.quadraticCurveTo(-24, 22, -18, 38);
    ctx.moveTo(15, 4);
    ctx.quadraticCurveTo(26, 22, 20, 38);
    ctx.stroke();
    ctx.strokeStyle = fur;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(-14, 4);
    ctx.quadraticCurveTo(-22, 22, -17, 38);
    ctx.moveTo(15, 4);
    ctx.quadraticCurveTo(24, 22, 19, 38);
    ctx.stroke();

    // Corps arrondi suspendu
    ell(ctx, 0, 52, 31, 27, fur);
    ell(ctx, 0, 54, 22, 19, furL);
    ell(ctx, -8, 42, 18, 13, furD);
    // Touffes de poils
    ctx.strokeStyle = 'rgba(70,55,40,.35)';
    ctx.lineWidth = 1.8;
    for (var f = 0; f < 5; f++) {
      ctx.beginPath();
      ctx.moveTo(-16 + f * 8, 74);
      ctx.lineTo(-15 + f * 8, 82);
      ctx.stroke();
    }
    // Pattes arriere qui pendent
    ell(ctx, -14, 82, 10, 14, fur, 0.2);
    ell(ctx, 12, 84, 10, 14, furD, -0.2);
    ell(ctx, -12, 96, 6, 8, '#d9c8a8', 0.2);
    ell(ctx, 14, 98, 6, 8, '#d9c8a8', -0.2);

    // Tete avec masque clair
    var hx = 18, hy = 36;
    ell(ctx, hx, hy, 17, 15, fur);
    ell(ctx, hx + 3, hy + 2, 13, 12, mask);
    // Masque sombre autour des yeux
    ell(ctx, hx - 1, hy, 5.4, 7.4, dark, 0.15);
    ell(ctx, hx + 10, hy, 5.4, 7.4, dark, -0.15);
    // Yeux doux
    var eyeH = 1 - blink * 0.85;
    ell(ctx, hx + 1, hy, 2.4, 2.6 * eyeH, '#f2c14a');
    ell(ctx, hx + 8, hy, 2.4, 2.6 * eyeH, '#f2c14a');
    ell(ctx, hx + 1.4, hy, 1.2, 1.4 * eyeH, '#2b2118');
    ell(ctx, hx + 8.4, hy, 1.2, 1.4 * eyeH, '#2b2118');
    // Nez et sourire
    ell(ctx, hx + 5, hy + 7, 3.2, 2.6, dark);
    ctx.strokeStyle = '#5a4632';
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(hx + 5, hy + 8, 5, 0.25, Math.PI - 0.25);
    ctx.stroke();
    ell(ctx, hx - 5, hy + 6, 3, 1.8, 'rgba(220,150,120,.3)');
    ell(ctx, hx + 15, hy + 6, 3, 1.8, 'rgba(220,150,120,.3)');
    // Petite touffe sur la tete
    ell(ctx, hx - 2, hy - 15, 5, 4, furD, -0.4);
    ctx.restore();
  };

  SC.draw.gorilla = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.2) * 1.4 * mood;
    var head = Math.sin(t * 0.8 + 0.4) * 1.6 * mood;
    var chest = Math.sin(t * 1.2) * 1.6 * mood;
    var dark = '#3a3a42', darkD = '#2a2a30', silver = '#7a7a82', face = '#8a8078', faceD = '#5a544e';

    // Bras longs et pattes
    ell(ctx, -32, -50 + bob, 15, 26, darkD, 0.15);
    ell(ctx, -32, -18 + bob, 13, 18, darkD);
    ell(ctx, -30, -2 + bob, 15, 7, faceD);
    ell(ctx, 30, -50 + bob, 15, 26, dark, -0.15);
    ell(ctx, 30, -18 + bob, 13, 18, dark);
    ell(ctx, 30, -2 + bob, 15, 7, faceD);
    // Jambes et pieds
    ell(ctx, -17, -12 + bob, 13, 13, darkD);
    ell(ctx, -17, -2 + bob, 17, 7, faceD);
    ell(ctx, 17, -12 + bob, 13, 13, dark);
    ell(ctx, 17, -2 + bob, 17, 7, faceD);

    // Grand corps
    ell(ctx, 0, -58 + bob, 39, 35, dark);
    ell(ctx, 0, -54 + bob, 31, 27, darkD);
    ell(ctx, 4, -42 + bob + chest * 0.3, 24, 15, faceD);
    ell(ctx, 4, -41 + bob + chest * 0.3, 18, 10, face);
    // Dos argente
    ell(ctx, -4, -68 + bob, 32, 22, silver);
    ell(ctx, -4, -70 + bob, 25, 16, '#8f8f98');

    // Tete massive
    var hx = 8, hy = -94 + bob + head * 0.5;
    ell(ctx, hx - 23, hy - 4, 8, 10, darkD, -0.2);
    ell(ctx, hx + 23, hy - 4, 8, 10, darkD, 0.2);
    // Crete sur la tete
    ell(ctx, hx, hy - 22, 16, 8, darkD);
    ell(ctx, hx, hy, 25, 22, dark);
    ell(ctx, hx + 2, hy + 5, 19, 17, face);
    // Sourcils et yeux
    ell(ctx, hx - 8, hy - 4, 6, 3.4, faceD, -0.15);
    ell(ctx, hx + 11, hy - 4, 6, 3.4, faceD, 0.15);
    eye(ctx, hx - 6, hy, 2.6);
    eye(ctx, hx + 10, hy, 2.6);
    ell(ctx, hx - 6.6, hy - 0.8, 0.8, 0.8, '#fff');
    ell(ctx, hx + 9.4, hy - 0.8, 0.8, 0.8, '#fff');
    // Nez large
    ell(ctx, hx + 2, hy + 9, 10, 7.4, faceD);
    ell(ctx, hx + 2, hy + 8, 7.4, 4.6, '#7a6f66');
    ell(ctx, hx - 2, hy + 11, 1.8, 1.2, darkD);
    ell(ctx, hx + 6, hy + 11, 1.8, 1.2, darkD);
    // Sourire doux
    ctx.strokeStyle = '#3a302c';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx - 6, hy + 15);
    ctx.quadraticCurveTo(hx + 2, hy + 19, hx + 10, hy + 14);
    ctx.stroke();
    // Petite feuille sur l'epaule
    ell(ctx, -22, -74 + bob, 9, 4.4, '#5f9a4a', -0.5);
    ell(ctx, -24, -75 + bob, 5, 2.4, '#7fbf5f', -0.5);
  };

  SC.draw.iguana = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.4) * 0.9 * mood;
    var head = Math.sin(t * 0.9 + 0.4) * 1.2 * mood;
    var tongue = Math.sin(t * 3.5) * 0.5 + 0.5;
    var green = '#5f9a4a', greenD = '#3f7a34', greenL = '#9fc96a', orange = '#e8933a', blue = '#4f86c9';

    // Branche sous l'iguane
    ctx.strokeStyle = '#6f563a';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-36, 2);
    ctx.quadraticCurveTo(0, -3, 34, 0);
    ctx.stroke();
    ctx.strokeStyle = '#8a6f4a';
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.moveTo(-32, -1);
    ctx.quadraticCurveTo(0, -6, 30, -3);
    ctx.stroke();

    // Longue queue rayeen arriere
    ctx.strokeStyle = greenD;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(-18, -22 + bob);
    ctx.bezierCurveTo(-42, -24 + bob, -48, -8 + bob, -62, -14 + bob);
    ctx.stroke();
    ctx.strokeStyle = green;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(-18, -23 + bob);
    ctx.bezierCurveTo(-42, -25 + bob, -48, -9 + bob, -60, -15 + bob);
    ctx.stroke();
    for (var b = 0; b < 4; b++) {
      ell(ctx, -30 - b * 8, -22 - Math.sin(b * 0.9) * 4 + b * 1.6 + bob, 2.4, 4, greenD, 0.3);
    }

    // Pattes qui agrippent
    line(ctx, -12, -20 + bob, -16, -2 + bob, greenD, 5);
    line(ctx, -16, -2 + bob, -21, 0 + bob, greenD, 3.4);
    line(ctx, -16, -2 + bob, -12, 0 + bob, greenD, 3.4);
    line(ctx, 11, -20 + bob, 15, -2 + bob, greenD, 5);
    line(ctx, 15, -2 + bob, 10, 0 + bob, greenD, 3.4);
    line(ctx, 15, -2 + bob, 20, 0 + bob, greenD, 3.4);

    // Corps
    ell(ctx, 0, -25 + bob, 25, 13, green);
    ell(ctx, 0, -21 + bob, 20, 8, greenL);
    ell(ctx, -4, -31 + bob, 18, 8, greenD);
    // Crete dorsale
    for (var i = -3; i <= 3; i++) {
      ell(ctx, i * 6, -36 + bob - Math.abs(i) * 0.7, 2.8, 7 - Math.abs(i) * 0.7, i % 2 ? '#3f7a34' : '#2f5f2a', i * 0.08);
    }
    // Bandes bleues
    ctx.strokeStyle = 'rgba(79,134,201,.55)';
    ctx.lineWidth = 2.4;
    for (var s = -1; s <= 1; s++) {
      ctx.beginPath();
      ctx.moveTo(-10 + s * 8, -34 + bob);
      ctx.lineTo(-8 + s * 8, -15 + bob);
      ctx.stroke();
    }
    ell(ctx, 2, -26 + bob, 2.4, 2.4, orange);
    ell(ctx, -8, -22 + bob, 2, 2, orange);

    // Tete et fanon gorge
    var hx = 23, hy = -29 + bob + head;
    ell(ctx, hx + 2, hy + 11, 9, 10, '#c9c96a', 0.1);
    ell(ctx, hx + 2, hy + 13, 5.4, 6.4, orange, 0.1);
    ell(ctx, hx, hy, 15, 11, green);
    ell(ctx, hx + 6, hy + 3, 10, 7, greenL);
    // Grande ecaille sous la joue
    ell(ctx, hx - 2, hy + 8, 6, 5, '#d9d98a');
    ell(ctx, hx + 12, hy + 1, 2.2, 1.8, '#2f4a24');
    eye(ctx, hx + 4, hy - 3, 2.6);
    ell(ctx, hx + 4.6, hy - 3.8, 0.9, 0.9, '#fff');
    ctx.strokeStyle = '#2f5a28';
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx + 4, hy + 6);
    ctx.quadraticCurveTo(hx + 10, hy + 9, hx + 15, hy + 4);
    ctx.stroke();
    if (tongue > 0.4) {
      ctx.strokeStyle = '#d9586a';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(hx + 13, hy + 3);
      ctx.lineTo(hx + 22 + tongue * 4, hy + 3);
      ctx.moveTo(hx + 21 + tongue * 3, hy + 3);
      ctx.lineTo(hx + 25 + tongue * 4, hy);
      ctx.stroke();
    }
  };

  SC.draw.coati = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.8) * 1.0 * mood;
    var tail = Math.sin(t * 1.4 + 0.4) * 0.12 * mood;
    var sniff = Math.sin(t * 3.6) * 1.0 * mood;
    var fur = '#a8643a', furD = '#8a4e2a', furL = '#c98858', cream = '#f0dfc4', dark = '#3a2a1e';

    // Grande queue annolee dressee
    ctx.save();
    ctx.translate(-16, -24 + bob);
    ctx.rotate(-0.15 + tail);
    ctx.strokeStyle = furD;
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-14, -18, -6, -42);
    ctx.stroke();
    for (var i = 0; i < 6; i++) {
      var k = i / 6;
      var tx = -4 - Math.sin(k * 2.2) * 10;
      var ty = -6 - k * 38;
      ell(ctx, tx, ty, 6, 4.4, i % 2 ? fur : furD, -0.3 + k * 0.6);
    }
    ell(ctx, -6, -48, 5.4, 6, furD, 0.2);
    ctx.restore();

    // Pattes
    line(ctx, -11, -18 + bob, -12, -4 + bob, furD, 7);
    line(ctx, -12, -3 + bob, -10, 0, dark, 4);
    line(ctx, 10, -18 + bob, 12, -4 + bob, fur, 7);
    line(ctx, 12, -3 + bob, 14, 0, dark, 4);
    ell(ctx, -12, 0, 6, 2.6, dark);
    ell(ctx, 14, 0, 6, 2.6, dark);

    // Corps
    ell(ctx, 0, -28 + bob, 21, 16, fur);
    ell(ctx, 2, -24 + bob, 15, 10, cream);
    ell(ctx, -5, -36 + bob, 15, 10, furD);

    // Tete et long museau retrouse
    var hx = 17, hy = -44 + bob + sniff * 0.4;
    ell(ctx, hx - 10, hy - 9, 5, 6.4, furD, -0.3);
    ell(ctx, hx - 10, hy - 9, 2.6, 3.6, '#e8b0a0', -0.3);
    ell(ctx, hx + 3, hy - 10, 5, 6.4, fur, 0.2);
    ell(ctx, hx + 3, hy - 10, 2.6, 3.6, '#e8b0a0', 0.2);
    ell(ctx, hx, hy, 15, 13, fur);
    ell(ctx, hx + 2, hy + 2, 11, 10, cream);
    // Masque sombre autour des yeux
    ell(ctx, hx - 3, hy - 1, 5.4, 5, '#6f5238', -0.1);
    ell(ctx, hx + 7, hy - 1, 5.4, 5, '#6f5238', 0.1);
    eye(ctx, hx - 2, hy - 1, 2.1);
    eye(ctx, hx + 7, hy - 1, 2.1);
    ell(ctx, hx - 2.6, hy - 1.7, 0.7, 0.7, '#fff');
    ell(ctx, hx + 6.4, hy - 1.7, 0.7, 0.7, '#fff');
    // Long museau clair
    ell(ctx, hx + 13, hy + 4 + sniff * 0.4, 9, 6.4, cream, 0.15);
    ell(ctx, hx + 20, hy + 2 + sniff * 0.4, 2.8, 2.4, dark);
    ell(ctx, hx + 6, hy + 8, 3.4, 2, 'rgba(220,150,120,.28)');
  };

  SC.draw.ocelot = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.5) * 1.0 * mood;
    var head = Math.sin(t * 0.8 + 0.3) * 1.4 * mood;
    var tail = Math.sin(t * 1.8) * 0.12 * mood;
    var fur = '#d9a25a', furD = '#b98344', light = '#f2e2c4', dark = '#2f251c', ring = '#3a2e22';

    // Longue queue annolee
    ctx.save();
    ctx.translate(-28, -40 + bob);
    ctx.rotate(-0.4 + tail);
    ctx.strokeStyle = fur;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-16, -4, -16, -22);
    ctx.stroke();
    for (var r = 0; r < 4; r++) {
      ell(ctx, -8 - r * 3.4, -8 - r * 5, 4.2, 3.6, ring, 0.4);
    }
    ell(ctx, -16, -24, 4.4, 4.4, dark);
    ctx.restore();

    // Pattes
    line(ctx, -20, -30 + bob, -22, -8 + bob, furD, 8);
    line(ctx, -22, -7 + bob, -21, -1, furD, 5.4);
    ell(ctx, -19, -1, 7, 3.4, furD);
    line(ctx, -9, -28 + bob, -8, -7 + bob, fur, 8);
    line(ctx, -8, -6 + bob, -6, -1, fur, 5.4);
    ell(ctx, -4, -1, 7, 3.4, light);
    line(ctx, 12, -29 + bob, 14, -7 + bob, fur, 8);
    line(ctx, 14, -6 + bob, 16, -1, fur, 5.4);
    ell(ctx, 18, -1, 7, 3.4, light);
    line(ctx, 23, -30 + bob, 27, -8 + bob, furD, 8);
    line(ctx, 27, -7 + bob, 29, -1, furD, 5.4);
    ell(ctx, 31, -1, 7, 3.4, furD);

    // Corps
    ell(ctx, -2, -42 + bob, 33, 20, fur);
    ell(ctx, -4, -37 + bob, 26, 13, light);
    ell(ctx, 0, -48 + bob, 25, 12, furD);
    ell(ctx, 12, -42 + bob, 18, 16, fur);

    // Rosaces et taches
    var rosettes = [[-18, -46], [-8, -40], [2, -48], [10, -36], [-12, -32], [4, -38], [18, -46], [-22, -38]];
    for (var i = 0; i < rosettes.length; i++) {
      var rx = rosettes[i][0], ry = rosettes[i][1] + bob;
      ell(ctx, rx, ry, 3.6, 2.8, ring, 0.2);
      ell(ctx, rx, ry, 2.1, 1.5, fur, 0.2);
      ell(ctx, rx - 3.4, ry - 1.8, 1.4, 1, dark, 0.4);
      ell(ctx, rx + 3.4, ry + 1.6, 1.4, 1, dark, 0.4);
    }

    // Tete
    var hx = 29, hy = -56 + bob + head;
    ell(ctx, hx - 11, hy - 14, 6.4, 7.4, fur, -0.2);
    ell(ctx, hx - 11, hy - 14, 3.2, 4, '#e8b0a0', -0.2);
    ell(ctx, hx + 2, hy - 15, 6.4, 7.4, furD, 0.15);
    ell(ctx, hx + 2, hy - 15, 3.2, 4, '#e8b0a0', 0.15);
    ell(ctx, hx, hy, 17, 14, fur);
    ell(ctx, hx + 10, hy + 4, 11, 7.6, light);
    ell(ctx, hx + 20, hy + 3, 3.6, 2.8, dark);
    eye(ctx, hx + 5, hy - 3, 2.7);
    ell(ctx, hx + 5.6, hy - 3.8, 0.9, 0.9, '#fff');
    // Lignes de sourcils
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx + 1, hy - 9);
    ctx.quadraticCurveTo(hx + 5, hy - 11, hx + 9, hy - 8);
    ctx.stroke();
    ctx.strokeStyle = '#5a4432';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(hx + 16, hy + 7);
    ctx.quadraticCurveTo(hx + 21, hy + 9, hx + 25, hy + 5);
    ctx.stroke();
    ell(ctx, hx + 3, hy + 2, 4, 2.4, 'rgba(220,150,110,.25)');
    // Taches sur la tete
    ell(ctx, hx - 4, hy - 8, 2, 1.4, dark, 0.2);
    ell(ctx, hx + 7, hy - 8, 2, 1.4, dark, -0.2);
  };
})(window.SC);
