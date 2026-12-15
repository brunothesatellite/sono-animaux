(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.damselfly = function (ctx, t, mood) {
    var quiver = Math.sin(t * 18) * 0.08;
    var sway = Math.sin(t * 0.8) * 1.1 * mood;

    ctx.save();
    ctx.translate(0, -20 + sway);
    ctx.rotate(Math.sin(t * 1.1) * 0.05);

    // Ailes fines repliees le long du corps
    var wingCol = 'rgba(205,232,248,.42)';
    ell(ctx, -10, -5, 19, 3.4, wingCol, -0.15 + quiver);
    ell(ctx, -9, 1, 17, 3, wingCol, 0.15 - quiver);
    ctx.strokeStyle = 'rgba(235,248,255,.6)';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(6, -4);
    ctx.lineTo(-27, -8);
    ctx.moveTo(6, 2);
    ctx.lineTo(-24, 5);
    ctx.stroke();

    // Long abdomen bleu
    for (var i = 0; i < 9; i++) {
      var k = i / 8;
      ell(ctx, -5 - k * 32, 1 - k * 2, 2.7 - k * 0.9, 2.5 - k * 0.8, i % 3 === 0 ? '#1f4f8a' : '#3f7fd0');
    }
    ell(ctx, -37, -1, 1.8, 1.8, '#9fd2f2');
    // Thorax et tete
    ell(ctx, 0, -1, 6.5, 5, '#2a5f9a');
    ell(ctx, -1, -2, 4.5, 3.4, '#4a86c4');
    ell(ctx, 7, -2, 4.6, 4.4, '#3a74b4');
    ell(ctx, 9, -4.5, 3.2, 3.2, '#7fc2e8');
    ell(ctx, 9, -4.5, 1.6, 1.7, '#1b2b3a');
    ell(ctx, 9.3, -5.3, 0.8, 0.8, '#fff');
    ell(ctx, 10, -0.5, 2.8, 2.8, '#6fb4de');
    ell(ctx, 10, -0.5, 1.4, 1.5, '#1b2b3a');
    // Pattes
    ctx.strokeStyle = '#22384e';
    ctx.lineWidth = 1;
    ctx.lineCap = 'round';
    for (var l = 0; l < 3; l++) {
      ctx.beginPath();
      ctx.moveTo(-2 + l * 2.5, 4);
      ctx.lineTo(-5 + l * 3, 10 + (l % 2) * 2);
      ctx.stroke();
    }
    ctx.restore();
  };

  SC.draw.kingfisher = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.9) * 1.1 * mood;
    var head = Math.sin(t * 0.8) * 1.8 * mood;

    // Petites pattes orange
    line(ctx, -3, -8 + bob, -4, -1, '#e8793a', 2.4);
    line(ctx, 4, -8 + bob, 5, -1, '#e8793a', 2.4);
    line(ctx, -4, -1, -9, 0, '#e8793a', 1.8);
    line(ctx, 5, -1, 10, 0, '#e8793a', 1.8);

    // Queue courte
    ell(ctx, -19, -22 + bob, 10, 5, '#1f6f8f', -0.25);

    // Corps bleu-turquoise et ventre orange
    ell(ctx, 0, -26 + bob, 19, 16, '#2f8fb0');
    ell(ctx, -4, -31 + bob, 15, 12, '#237a9a');
    ell(ctx, 4, -21 + bob, 12, 10, '#e8893a');
    ell(ctx, 7, -23 + bob, 8, 7, '#f4a554');
    ell(ctx, -2, -36 + bob, 10, 6, '#3aa2c2');

    // Tete
    var hx = 14, hy = -45 + bob + head * 0.4;
    ell(ctx, hx, hy, 12, 11, '#2f8fb0');
    ell(ctx, hx - 2, hy - 2, 8, 7, '#3da8c8');
    ell(ctx, hx + 1, hy + 7, 7, 4, '#f4a554');
    ell(ctx, hx + 5, hy + 1, 5, 6, '#f2ede0');
    ell(ctx, hx + 9, hy + 3, 4, 4, '#e8893a');
    eye(ctx, hx + 4, hy - 2, 2.1);
    ell(ctx, hx + 2, hy + 4 - head * 0.3, 2.2, 1.8, 'rgba(255,255,255,.35)');

    // Long bec en poignard
    ctx.fillStyle = '#2b2b2f';
    ctx.beginPath();
    ctx.moveTo(hx + 9, hy - 3);
    ctx.lineTo(hx + 36, hy + 1);
    ctx.lineTo(hx + 9, hy + 4.5);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#1c1c20';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(hx + 10, hy + 1);
    ctx.lineTo(hx + 33, hy + 1.2);
    ctx.stroke();

    // Reflet sur le dos
    ell(ctx, -7, -33 + bob, 7, 2.5, 'rgba(180,235,250,.35)', -0.35);
  };

  SC.draw.paintedturtle = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.4) * 0.8 * mood;
    var headOut = (0.55 + 0.45 * Math.sin(t * 0.9 + 0.4)) * mood;
    var stretch = 0.7 + headOut * 0.5;

    // Pattes
    ell(ctx, -19, -5, 9, 5, '#5f7a3f');
    ell(ctx, -10, -4, 8, 4.5, '#6f8a48');
    ell(ctx, 14, -5, 9, 5, '#5f7a3f');
    ell(ctx, 22, -4, 8, 4.5, '#6f8a48');
    line(ctx, -28, -12, -35, -8, '#5f7a3f', 3.2);

    // Cou et tete
    var hx = 24 + stretch * 12, hy = -23 + bob;
    ctx.strokeStyle = '#7f9a52';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(14, -18);
    ctx.lineTo(hx - 5, hy + 1);
    ctx.stroke();
    ell(ctx, hx, hy, 9, 7, '#8aa55a');
    ell(ctx, hx + 7, hy + 1, 5, 4, '#9bb468');
    ell(ctx, hx + 12, hy, 1.4, 1.2, '#3a2a1c');
    eye(ctx, hx + 2, hy - 2, 1.8);
    // Rayures jaunes sur le cou
    line(ctx, 18, -19, 20, -25, '#f2d75a', 1.4);
    line(ctx, 23, -20, 25, -25, '#e8a23a', 1.4);

    // Carapace
    ell(ctx, -2, -19, 27, 17, '#4f6b3f');
    ctx.fillStyle = '#6f8f4a';
    ctx.beginPath();
    ctx.moveTo(-27, -17);
    ctx.quadraticCurveTo(-18, -38, 0, -39);
    ctx.quadraticCurveTo(19, -38, 26, -17);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -2, -24, 19, 11, '#7f9f55');
    // Motifs et scutes
    ctx.strokeStyle = 'rgba(50,70,35,.65)';
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-10, -36);
    ctx.lineTo(-8, -25);
    ctx.lineTo(-18, -18);
    ctx.moveTo(0, -39);
    ctx.lineTo(2, -27);
    ctx.lineTo(12, -22);
    ctx.moveTo(-8, -25);
    ctx.lineTo(8, -26);
    ctx.stroke();
    // Marques rouges et jaunes du bord
    ell(ctx, -21, -18, 4, 2.4, '#d9583a', -0.4);
    ell(ctx, -10, -13, 3.2, 2, '#e8b13a', -0.1);
    ell(ctx, 4, -12, 3.2, 2, '#d9583a', 0.1);
    ell(ctx, 17, -15, 3.6, 2.2, '#e8b13a', 0.4);
    ell(ctx, -3, -31, 4, 2.6, '#e8b13a', 0.1);
  };

  SC.draw.deer = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.2) * 1.0 * mood;
    var nod = Math.sin(t * 0.7 + 0.5) * 1.5 * mood;
    var ear = Math.sin(t * 2.6) * 0.12 * mood;

    // Pattes fines
    var legCol = '#b98552';
    var legD = '#96683e';
    line(ctx, -24, -46 + bob, -27, -16 + bob, legD, 5.5);
    line(ctx, -27, -16 + bob, -27, -1, legD, 3.6);
    line(ctx, -15, -45 + bob, -13, -14 + bob, legCol, 5.5);
    line(ctx, -13, -14 + bob, -14, -1, legCol, 3.6);
    line(ctx, 15, -45 + bob, 17, -14 + bob, legCol, 5.5);
    line(ctx, 17, -14 + bob, 16, -1, legCol, 3.6);
    line(ctx, 25, -48 + bob, 28, -17 + bob, legD, 5.5);
    line(ctx, 28, -17 + bob, 29, -1, legD, 3.6);
    ell(ctx, -27, -1, 5, 2.2, '#4a3524');
    ell(ctx, -14, -1, 5, 2.2, '#4a3524');
    ell(ctx, 16, -1, 5, 2.2, '#4a3524');
    ell(ctx, 29, -1, 5, 2.2, '#4a3524');

    // Corps
    ell(ctx, -2, -56 + bob, 33, 20, '#b98552');
    ell(ctx, -2, -52 + bob, 27, 14, '#d2a370');
    ell(ctx, -10, -66 + bob, 20, 10, '#a87448');
    // Ventre clair
    ell(ctx, 2, -44 + bob, 20, 7, '#f0dfc4');
    ell(ctx, -25, -53 + bob, 10, 8, '#f5ead6');
    ell(ctx, -33, -55 + bob, 5, 7, '#f5ead6', -0.25);
    // Petites taches claires
    ell(ctx, -12, -63 + bob, 3.2, 2, '#e8cfae', -0.15);
    ell(ctx, -2, -66 + bob, 3.4, 2, '#e8cfae', 0.1);
    ell(ctx, 8, -63 + bob, 3, 1.8, '#e8cfae', 0.2);

    // Cou et tete
    ctx.strokeStyle = '#b98552';
    ctx.lineWidth = 16;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(17, -66 + bob);
    ctx.quadraticCurveTo(23, -82 + bob, 28, -92 + bob + nod * 0.3);
    ctx.stroke();
    ctx.strokeStyle = '#f0dfc4';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(24, -68 + bob);
    ctx.quadraticCurveTo(28, -80 + bob, 32, -88 + bob);
    ctx.stroke();

    var hx = 31, hy = -98 + bob + nod * 0.4;
    ell(ctx, hx - 10, hy - 10, 5, 12, '#b98552', -0.55 + ear);
    ell(ctx, hx - 10, hy - 10, 2.6, 7.5, '#f0c8b0', -0.55 + ear);
    ell(ctx, hx + 5, hy - 11, 5, 12, '#a87448', 0.35 - ear * 0.6);
    ell(ctx, hx + 5, hy - 11, 2.6, 7.5, '#f0c8b0', 0.35 - ear * 0.6);
    ell(ctx, hx, hy, 14, 11, '#b98552');
    ell(ctx, hx + 11, hy + 4, 9, 6, '#f0dfc4');
    ell(ctx, hx + 19, hy + 3, 2.8, 2.2, '#2f231a');
    eye(ctx, hx + 5, hy - 2, 2.4);
    ell(ctx, hx + 2, hy + 4, 4, 2.5, 'rgba(225,140,110,.22)');
    ctx.strokeStyle = 'rgba(80,55,35,.4)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(hx + 14, hy + 7);
    ctx.lineTo(hx + 24, hy + 6);
    ctx.stroke();
  };

  SC.draw.squirrel = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.0) * 1.0 * mood;
    var tailWag = Math.sin(t * 1.4 + 0.4) * 0.08 * mood;
    var look = Math.sin(t * 0.8) * 1.6 * mood;

    // Grande queue en panache
    ctx.save();
    ctx.translate(-10, -22 + bob);
    ctx.rotate(tailWag);
    ell(ctx, -18, -16, 16, 24, '#c96a3a', 0.35);
    ell(ctx, -8, -38, 14, 18, '#d97d46', 0.15);
    ell(ctx, 2, -56, 10, 12, '#c96a3a', -0.35);
    ell(ctx, -16, -18, 10, 16, '#e09358', 0.35);
    ell(ctx, -6, -36, 8, 11, '#ecab6c', 0.15);
    ctx.restore();

    // Patte arriere et corps
    ell(ctx, -10, -9 + bob, 12, 8, '#b1582e');
    ell(ctx, -12, -2 + bob, 8, 3, '#8f4322');
    ell(ctx, 0, -26 + bob, 17, 19, '#c96a3a');
    ell(ctx, 3, -24 + bob, 12, 14, '#f2d5a8');
    ell(ctx, -4, -30 + bob, 11, 11, '#a94f2a');

    // Patte avant
    ell(ctx, 11, -20 + bob, 6, 5, '#c96a3a', 0.3);
    ell(ctx, 15, -26 + bob, 4, 4, '#b1582e');
    ell(ctx, 16, -30 + bob, 5, 4.4, '#8f6238');
    ell(ctx, 15, -32 + bob, 4, 2, '#b98a52', -0.2);

    // Tete
    var hx = 12 + look * 0.3, hy = -49 + bob + look * 0.2;
    ell(ctx, hx - 8, hy - 9, 5, 8, '#b1582e', -0.3);
    ell(ctx, hx - 8, hy - 9, 2.4, 4.6, '#f0c8b0', -0.3);
    ell(ctx, hx + 3, hy - 10, 5, 8, '#c96a3a', 0.15);
    ell(ctx, hx + 3, hy - 10, 2.4, 4.6, '#f0c8b0', 0.15);
    ell(ctx, hx, hy, 12, 11, '#c96a3a');
    ell(ctx, hx + 8, hy + 3, 7, 5, '#f2d5a8');
    ell(ctx, hx + 14, hy + 2, 2.2, 1.8, '#3a271b');
    eye(ctx, hx + 4, hy - 2, 2.2);
    ell(ctx, hx + 2, hy + 3, 4, 2.4, 'rgba(230,140,110,.25)');
  };
})(window.SC);
