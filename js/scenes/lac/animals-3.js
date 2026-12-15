(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.perch = function (ctx, t, mood) {
    var wag = Math.sin(t * 4.5 + 0.4) * 0.28 * mood;
    var fin = Math.sin(t * 3.1) * 0.08 * mood;

    // Queue fourchue
    ctx.save();
    ctx.translate(-21, -22);
    ctx.rotate(wag);
    ctx.fillStyle = '#c97a3a';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-18, -12);
    ctx.quadraticCurveTo(-11, 0, -18, 12);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -9, -1, 8, 3.2, '#e09a54', 0.15);
    ell(ctx, -9, 1, 8, 3.2, '#e09a54', -0.15);
    ctx.restore();

    // Nageoire dorsale epineuse
    ctx.fillStyle = '#6f8a3a';
    ctx.beginPath();
    ctx.moveTo(-12, -34);
    ctx.lineTo(-6, -45);
    ctx.lineTo(-1, -37);
    ctx.lineTo(4, -44);
    ctx.lineTo(8, -36);
    ctx.lineTo(13, -41);
    ctx.lineTo(16, -32);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -3, -42, 2, 2.4, '#e8933a', -0.2);

    // Corps vert olive raye
    ell(ctx, 0, -22, 25, 13.5, '#8fa34a');
    ell(ctx, -1, -18, 21, 9, '#e8d98a');
    ell(ctx, 1, -27, 19, 7, '#6f8638');
    ctx.strokeStyle = 'rgba(45,62,28,.65)';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    for (var i = 0; i < 5; i++) {
      var bx = -12 + i * 6;
      ctx.beginPath();
      ctx.moveTo(bx, -31);
      ctx.quadraticCurveTo(bx - 3, -22, bx - 1, -12);
      ctx.stroke();
    }
    // Nageoires orange
    ell(ctx, -8, -16, 7, 3.8, '#e8933a', 0.55);
    ell(ctx, 2, -12, 7, 3.4, '#d97d32', 0.65);
    ell(ctx, -16, -13, 5, 2.8, '#e8933a', -0.4);

    // Tete et opercule
    ell(ctx, 18, -23, 12, 11, '#8fa34a');
    ell(ctx, 20, -20, 8, 6, '#d9c978');
    ctx.strokeStyle = '#5f7432';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(14, -23, 7, -1.1, 1.1);
    ctx.stroke();
    ell(ctx, 28, -21, 3, 2.2, '#3a2a1c', 0.1);
    eye(ctx, 23, -26, 2.2);
    // Petits reflets
    ell(ctx, 2, -29, 10, 2, 'rgba(240,250,200,.25)', -0.1);
  };

  SC.draw.trout = function (ctx, t, mood) {
    var wag = Math.sin(t * 5.2 + 0.8) * 0.32 * mood;
    var fin = Math.sin(t * 3.6) * 0.12 * mood;

    // Queue
    ctx.save();
    ctx.translate(-25, -22);
    ctx.rotate(wag);
    ctx.fillStyle = '#7a7444';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-18, -11);
    ctx.quadraticCurveTo(-12, 0, -18, 11);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Nageoire dorsale et adipose
    ctx.fillStyle = '#6b6238';
    ctx.beginPath();
    ctx.moveTo(-8, -31);
    ctx.lineTo(-2, -40);
    ctx.lineTo(4, -37);
    ctx.lineTo(8, -31);
    ctx.closePath();
    ctx.fill();
    ell(ctx, 14, -32, 4, 2.4, '#6b6238', -0.3);
    ell(ctx, -4, -12, 6, 3, '#9b8c54', 0.55);

    // Corps allonge
    ell(ctx, 0, -22, 29, 11.5, '#8a7f4a');
    ell(ctx, 0, -18, 25, 8, '#e9dcae');
    ell(ctx, 0, -27, 23, 5.5, '#5f5c36');
    // Bande laterale rose
    ell(ctx, 0, -22, 24, 3.2, '#e89aa2');
    ell(ctx, 2, -23, 18, 1.4, '#f4b8bc', -0.05);
    // Points sombres
    var spots = [[-16, -27], [-8, -29], [0, -28], [8, -27], [15, -26], [-12, -24], [-2, -25], [6, -23], [-20, -23], [12, -21], [-6, -20], [2, -20]];
    for (var i = 0; i < spots.length; i++) {
      ell(ctx, spots[i][0], spots[i][1], 1.6, 1.3, '#3f3a24');
    }
    ell(ctx, -22, -22, 2.4, 2, '#d9584a');

    // Tete
    ell(ctx, 22, -22, 12, 9.5, '#8a7f4a');
    ell(ctx, 22, -19, 10, 5, '#e4d4a2');
    ell(ctx, 32, -20, 3.4, 2.2, '#3a3420', 0.12);
    ctx.strokeStyle = '#5a5230';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(26, -18);
    ctx.quadraticCurveTo(30, -17, 32, -19);
    ctx.stroke();
    eye(ctx, 26, -24, 2.2);
    ell(ctx, -2, -30, 15, 2, 'rgba(245,250,215,.28)', -0.05);
  };

  SC.draw.stork = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.4) * 1.1 * mood;
    var flap = Math.sin(t * 0.9) * 0.04 * mood;

    // Longues pattes rouges tendues en arriere
    ctx.strokeStyle = '#d9583a';
    ctx.lineWidth = 3.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-12, -48 + bob);
    ctx.quadraticCurveTo(-30, -40 + bob, -48, -30 + bob + flap * 20);
    ctx.moveTo(-8, -44 + bob);
    ctx.quadraticCurveTo(-24, -33 + bob, -42, -22 + bob - flap * 20);
    ctx.stroke();
    line(ctx, -48, -30 + bob, -58, -33 + bob, '#d9583a', 2.4);
    line(ctx, -48, -30 + bob, -57, -27 + bob, '#d9583a', 2.4);
    line(ctx, -42, -22 + bob, -52, -24 + bob, '#d9583a', 2.4);
    line(ctx, -42, -22 + bob, -50, -19 + bob, '#d9583a', 2.4);

    // Queue noire
    ctx.fillStyle = '#2f2f2f';
    ctx.beginPath();
    ctx.moveTo(-20, -56 + bob);
    ctx.lineTo(-40, -54 + bob);
    ctx.lineTo(-28, -48 + bob);
    ctx.lineTo(-38, -44 + bob);
    ctx.lineTo(-16, -46 + bob);
    ctx.closePath();
    ctx.fill();

    // Corps blanc
    ell(ctx, 0, -56 + bob, 30, 19, '#f4f1ea');
    ell(ctx, 2, -60 + bob, 23, 13, '#ffffff');
    ell(ctx, -4, -48 + bob, 20, 8, '#dcd9d0');
    ell(ctx, 4, -66 + bob, 14, 8, '#f4f1ea');

    // Cou et tete
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(18, -66 + bob);
    ctx.quadraticCurveTo(28, -76 + bob, 28, -86 + bob);
    ctx.stroke();
    var hx = 29, hy = -90 + bob;
    ell(ctx, hx, hy, 11, 9.5, '#ffffff');
    ell(ctx, hx - 2, hy - 6, 5, 3, '#f4f1ea');
    eye(ctx, hx + 3, hy - 2, 2.1);
    // Long bec rouge
    ctx.fillStyle = '#e0553a';
    ctx.beginPath();
    ctx.moveTo(hx + 8, hy - 4);
    ctx.lineTo(hx + 36, hy + 2);
    ctx.lineTo(hx + 8, hy + 4);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(150,45,25,.5)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(hx + 10, hy);
    ctx.lineTo(hx + 33, hy + 1.5);
    ctx.stroke();
  };

  SC.draw.swan = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.35) * 0.9 * mood;
    var neck = Math.sin(t * 0.75 + 0.4) * 1.4 * mood;

    // Corps blanc et aile relevee
    ell(ctx, -4, -22 + bob, 38, 21, '#f7f5ee');
    ell(ctx, 4, -18 + bob, 28, 14, '#e8e4da');
    ell(ctx, -10, -20 + bob, 22, 13, '#ffffff');
    ell(ctx, -20, -38 + bob, 20, 15, '#f4f1ea', -0.32);
    ell(ctx, -14, -42 + bob, 16, 11, '#ffffff', -0.28);
    ell(ctx, -24, -44 + bob, 7, 12, '#e0dcd2', -0.45);
    ell(ctx, -14, -44 + bob, 6, 10, '#e8e4da', -0.4);
    // Queue
    ctx.fillStyle = '#f4f1ea';
    ctx.beginPath();
    ctx.moveTo(-38, -26 + bob);
    ctx.lineTo(-50, -32 + bob);
    ctx.lineTo(-40, -20 + bob);
    ctx.closePath();
    ctx.fill();

    // Long cou en S
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 12;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(20, -34 + bob);
    ctx.bezierCurveTo(36, -46 + bob, 16, -66 + bob + neck, 28, -84 + bob + neck);
    ctx.stroke();
    ctx.strokeStyle = '#e8e4da';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(17, -36 + bob);
    ctx.bezierCurveTo(30, -47 + bob, 14, -66 + bob + neck, 25, -82 + bob + neck);
    ctx.stroke();

    var hx = 31, hy = -89 + bob + neck;
    ell(ctx, hx, hy, 10.5, 8.8, '#ffffff');
    ell(ctx, hx + 4, hy + 2, 5, 4, '#f4f1ea');
    // Masque noir autour de l'oeil
    ell(ctx, hx + 3, hy - 2, 4.2, 3.2, '#2b2b2b', 0.25);
    eye(ctx, hx + 3, hy - 2, 1.8);
    // Bec orange et bosse noire
    ctx.fillStyle = '#e8913a';
    ctx.beginPath();
    ctx.moveTo(hx + 8, hy - 2);
    ctx.quadraticCurveTo(hx + 21, hy, hx + 22, hy + 4);
    ctx.quadraticCurveTo(hx + 17, hy + 7, hx + 8, hy + 4);
    ctx.closePath();
    ctx.fill();
    ell(ctx, hx + 10, hy - 1, 4, 3.2, '#2b2b2b', -0.2);
    ell(ctx, hx + 21, hy + 3, 1.4, 1, '#a86520');
  };

  SC.draw.otter = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.9) * 1.1 * mood;
    var roll = Math.sin(t * 0.95) * 0.035 * mood;
    var head = Math.sin(t * 1.15 + 0.3) * 1.2 * mood;

    ctx.save();
    ctx.rotate(roll);

    // Longue queue effilee
    ctx.strokeStyle = '#6f4f32';
    ctx.lineWidth = 11;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-30, -22 + bob);
    ctx.quadraticCurveTo(-52, -22 + bob, -68, -8 + bob);
    ctx.stroke();
    ctx.strokeStyle = '#8a6542';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(-30, -22 + bob);
    ctx.quadraticCurveTo(-51, -21 + bob, -66, -8 + bob);
    ctx.stroke();

    // Corps lisse
    ell(ctx, -2, -23 + bob, 38, 16.5, '#7a5a3a');
    ell(ctx, 0, -18 + bob, 32, 9, '#a17c52');
    ell(ctx, -6, -29 + bob, 27, 9, '#65482e');
    // Pattes avant
    ell(ctx, 14, -12 + bob, 8, 4.5, '#65482e', 0.25);

    // Tete
    var hx = 33, hy = -35 + bob + head;
    ell(ctx, hx - 9, hy - 9, 3.8, 4.6, '#65482e', -0.3);
    ell(ctx, hx, hy, 17, 14, '#7a5a3a');
    ell(ctx, hx + 7, hy + 5, 11, 8.5, '#e6d2b2');
    ell(ctx, hx + 17, hy + 4, 4, 3.2, '#2f2118');
    ell(ctx, hx + 2, hy + 6, 6, 4, '#d9c09c');
    eye(ctx, hx + 6, hy - 3, 2.3);
    ell(ctx, hx + 4, hy + 1, 4, 2.5, 'rgba(230,140,110,.25)');
    // Moustaches
    ctx.strokeStyle = 'rgba(240,228,205,.6)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(hx + 14, hy + 5);
    ctx.lineTo(hx + 28, hy + 2);
    ctx.moveTo(hx + 14, hy + 7);
    ctx.lineTo(hx + 27, hy + 9);
    ctx.stroke();
    // Reflet humide
    ell(ctx, -4, -31 + bob, 16, 3, 'rgba(220,200,160,.2)', -0.1);
    ctx.restore();
  };
})(window.SC);
