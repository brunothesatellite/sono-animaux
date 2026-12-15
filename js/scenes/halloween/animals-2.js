(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.witch = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.0) * 1.2 * mood;
    var stir = Math.sin(t * 2.8) * 0.15 * mood;
    var sway = Math.sin(t * 2.0) * 0.04 * mood;

    ctx.save();
    ctx.rotate(sway);

    // Jambes rayees orange et violet
    line(ctx, -8, -22 + bob, -9, -5, '#f08a2e', 7);
    line(ctx, -9, -17 + bob, -9, -13, '#7a4f9a', 7);
    line(ctx, -9, -9 + bob, -9, -5, '#7a4f9a', 7);
    line(ctx, 8, -22 + bob, 9, -5, '#f08a2e', 7);
    line(ctx, 9, -17 + bob, 9, -13, '#7a4f9a', 7);
    line(ctx, 9, -9 + bob, 9, -5, '#7a4f9a', 7);
    ell(ctx, -10, -3, 10, 4.5, '#2f2a40');
    ell(ctx, 10, -3, 10, 4.5, '#2f2a40');
    ell(ctx, -17, -5, 4, 2.6, '#2f2a40', -0.4);
    ell(ctx, 17, -5, 4, 2.6, '#2f2a40', 0.4);

    // Robe violette
    ell(ctx, 0, -38 + bob, 22, 24, '#6f4a9a');
    ctx.fillStyle = '#6f4a9a';
    ctx.beginPath();
    ctx.moveTo(-14, -52 + bob);
    ctx.lineTo(14, -52 + bob);
    ctx.lineTo(25, -18 + bob);
    ctx.quadraticCurveTo(0, -13 + bob, -25, -18 + bob);
    ctx.closePath();
    ctx.fill();
    ell(ctx, 0, -34 + bob, 14, 16, '#8560b4');
    // Ceinture et etoile
    ctx.strokeStyle = '#f2b441';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-17, -33 + bob);
    ctx.quadraticCurveTo(0, -30 + bob, 17, -33 + bob);
    ctx.stroke();
    ell(ctx, 0, -32 + bob, 4, 4, '#f2b441');
    ell(ctx, 0, -32 + bob, 2, 2, '#fff3c4');
    // Col Claudine
    ell(ctx, -7, -52 + bob, 6, 4, '#fff8ee', 0.2);
    ell(ctx, 7, -52 + bob, 6, 4, '#fff8ee', -0.2);
    // Etoiles sur la robe
    ell(ctx, -9, -45 + bob, 1.6, 1.6, '#f2b441');
    ell(ctx, 8, -42 + bob, 1.4, 1.4, '#f2b441');
    ell(ctx, 13, -26 + bob, 1.4, 1.4, '#f2b441');

    // Bras et cuillere en bois
    ctx.strokeStyle = '#6f4a9a';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-13, -47 + bob);
    ctx.quadraticCurveTo(-24, -42 + bob, -22, -32 + bob);
    ctx.stroke();
    ell(ctx, -22, -30 + bob, 4.4, 4.4, '#f6d2aa');
    ctx.save();
    ctx.translate(14, -46 + bob);
    ctx.rotate(0.35 + stir);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(11, -32);
    ctx.strokeStyle = '#a87848';
    ctx.lineWidth = 5;
    ctx.stroke();
    ell(ctx, 12, -34, 7, 5, '#a87848', 0.3);
    ell(ctx, 12, -34, 4.6, 3, '#c99a6a', 0.3);
    ctx.restore();
    ctx.strokeStyle = '#6f4a9a';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(14, -46 + bob);
    ctx.quadraticCurveTo(18, -40 + bob, 16, -36 + bob);
    ctx.stroke();
    ell(ctx, 15, -34 + bob, 4.4, 4.4, '#f6d2aa');

    // Cheveux oranges
    ell(ctx, -15, -66 + bob, 8, 10, '#e8763a', -0.25);
    ell(ctx, 15, -66 + bob, 8, 10, '#e8763a', 0.25);
    ell(ctx, -17, -54 + bob, 5, 9, '#d9682e', 0.15);
    ell(ctx, 17, -54 + bob, 5, 9, '#d9682e', -0.15);

    // Tete
    var hx = 0, hy = -68 + bob;
    ell(ctx, hx, hy, 15, 14, '#f6d2aa');
    ell(ctx, hx, hy + 2, 12, 11, '#f9dcba');
    eye(ctx, hx - 5, hy - 1, 2.5);
    eye(ctx, hx + 5, hy - 1, 2.5);
    ell(ctx, hx - 5.6, hy - 1.8, 0.8, 0.8, '#fff');
    ell(ctx, hx + 4.4, hy - 1.8, 0.8, 0.8, '#fff');
    // Taches de rousseur
    ell(ctx, hx - 9, hy + 3, 1.2, 1, '#d99a6a');
    ell(ctx, hx - 6, hy + 4.5, 1.1, 0.9, '#d99a6a');
    ell(ctx, hx + 9, hy + 3, 1.2, 1, '#d99a6a');
    ell(ctx, hx + 6, hy + 4.5, 1.1, 0.9, '#d99a6a');
    ell(ctx, hx, hy + 3, 2.2, 1.8, '#e8a88a');
    ell(ctx, hx - 10, hy + 4, 3, 2, 'rgba(235,130,120,.35)');
    ell(ctx, hx + 10, hy + 4, 3, 2, 'rgba(235,130,120,.35)');
    ctx.strokeStyle = '#8a4a3a';
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(hx, hy + 5, 4.8, 0.25, Math.PI - 0.25);
    ctx.stroke();

    // Grand chapeau pointu
    ctx.fillStyle = '#4f3a7a';
    ctx.beginPath();
    ctx.moveTo(-22, -78 + bob);
    ctx.quadraticCurveTo(-12, -112 + bob, 15, -108 + bob);
    ctx.quadraticCurveTo(4, -94 + bob, 22, -78 + bob);
    ctx.closePath();
    ctx.fill();
    ell(ctx, 12, -108 + bob, 4, 4, '#f2b441');
    ell(ctx, -2, -90 + bob, 4.4, 4.4, '#f2b441');
    ell(ctx, -2, -90 + bob, 2, 2, '#fff3c4');
    // Bord du chapeau
    ell(ctx, 0, -78 + bob, 25, 7, '#5f488f');
    ell(ctx, 0, -79 + bob, 24, 4.5, '#6f58a0');
    // Boucle
    ell(ctx, 11, -79 + bob, 5, 5, '#f2b441');
    ell(ctx, 11, -79 + bob, 2.8, 2.8, '#4f3a7a');
    ctx.restore();
  };

  SC.draw.owl = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.5) * 1.0 * mood;
    var tilt = Math.sin(t * 0.7 + 0.3) * 0.06 * mood;
    var blink = Math.max(0, Math.sin(t * 0.5 + 1.1) - 0.92) / 0.08;

    // Serres
    ctx.strokeStyle = '#e8a23a';
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-7, -7 + bob);
    ctx.lineTo(-8, -1);
    ctx.moveTo(-8, -1);
    ctx.lineTo(-13, 0);
    ctx.moveTo(-8, -1);
    ctx.lineTo(-3, 0);
    ctx.moveTo(7, -7 + bob);
    ctx.lineTo(8, -1);
    ctx.moveTo(8, -1);
    ctx.lineTo(3, 0);
    ctx.moveTo(8, -1);
    ctx.lineTo(13, 0);
    ctx.stroke();

    // Queue
    ell(ctx, -8, -8 + bob, 10, 13, '#5a4478', 0.25);

    // Corps violet-brun
    ell(ctx, 0, -31 + bob, 23, 27, '#6f5590');
    ell(ctx, -7, -30 + bob, 15, 23, '#5a4478');
    ell(ctx, 5, -27 + bob, 15, 21, '#c9b28a');
    ell(ctx, 5, -25 + bob, 11, 16, '#e2cfa8');
    // Motifs du ventre
    var marks = [[-2, -21], [6, -18], [-1, -13], [9, -12], [3, -30]];
    ctx.strokeStyle = 'rgba(130,98,62,.55)';
    ctx.lineWidth = 1.6;
    for (var i = 0; i < marks.length; i++) {
      ctx.beginPath();
      ctx.arc(marks[i][0], marks[i][1] + bob, 3, 0.2, 2.9);
      ctx.stroke();
    }
    // Aile pliee
    ell(ctx, -14, -34 + bob, 9, 21, '#5a4478', 0.12);
    ell(ctx, -16, -42 + bob, 3, 3, '#f2b441');

    // Tete
    ctx.save();
    ctx.translate(0, -60 + bob);
    ctx.rotate(tilt);
    // Plumets
    ell(ctx, -15, -14, 5, 10, '#6f5590', -0.4);
    ell(ctx, 15, -14, 5, 10, '#6f5590', 0.4);
    ell(ctx, -15, -14, 2.4, 6, '#9a7fbc', -0.4);
    ell(ctx, 15, -14, 2.4, 6, '#9a7fbc', 0.4);
    ell(ctx, 0, 0, 21, 19, '#6f5590');
    ell(ctx, 0, 2, 16, 14, '#8568a8');
    // Disques faciaux clairs
    ell(ctx, -8, 0, 9.5, 10, '#f2e8d8');
    ell(ctx, 8, 0, 9.5, 10, '#f2e8d8');
    ell(ctx, -8, 1, 7.5, 8, '#e2d2b8');
    ell(ctx, 8, 1, 7.5, 8, '#e2d2b8');
    // Grands yeux dores
    var eyeH = 1 - blink * 0.8;
    ell(ctx, -7, -1, 5, 5.2 * eyeH, '#f2c14a');
    ell(ctx, 7, -1, 5, 5.2 * eyeH, '#f2c14a');
    ell(ctx, -7, -1, 2.8, 3 * eyeH, '#2b2118');
    ell(ctx, 7, -1, 2.8, 3 * eyeH, '#2b2118');
    ell(ctx, -8, -2.2 * eyeH, 1.2, 1.2 * eyeH, '#fff');
    ell(ctx, 6, -2.2 * eyeH, 1.2, 1.2 * eyeH, '#fff');
    // Petit bec orange
    ctx.fillStyle = '#e89a3a';
    ctx.beginPath();
    ctx.moveTo(-3.4, 4);
    ctx.lineTo(0, 10.5);
    ctx.lineTo(3.4, 4);
    ctx.closePath();
    ctx.fill();
    ell(ctx, 0, 5.5, 2.4, 1.2, '#f6b85a');
    ctx.restore();
  };

  SC.draw.toad = function (ctx, t, mood) {
    var breath = Math.sin(t * 2.4) * 1.4 * mood;
    var hop = Math.pow(Math.max(0, Math.sin(t * 1.3 + 0.8)), 5) * 3 * mood;
    var y = -hop;
    var green = '#6f9a48', greenD = '#5a7f3a', belly = '#d9d29a';

    // Pattes arriere
    ell(ctx, -19, -8 + y, 15, 9, greenD, -0.3);
    ell(ctx, -26, -3 + y, 9, 4.5, '#4a6e30', -0.15);
    // Corps dodu
    ell(ctx, 0, -19 + y, 24, 16, green);
    ell(ctx, 0, -14 + y, 18, 10, belly);
    ell(ctx, -5, -25 + y, 14, 8, greenD);
    // Verrues mignonnes
    var warts = [[-11, -24], [-2, -28], [8, -25], [-14, -15], [9, -17], [0, -21]];
    for (var i = 0; i < warts.length; i++) {
      ell(ctx, warts[i][0], warts[i][1] + y, 2.4, 2, '#4f7634');
      ell(ctx, warts[i][0] - 0.6, warts[i][1] - 0.6 + y, 1, 0.8, '#8fb866');
    }
    // Patte avant
    line(ctx, 14, -12 + y, 20, -2 + y, greenD, 5);
    ell(ctx, 22, -1 + y, 6, 2.6, greenD, 0.1);
    // Tete large
    ell(ctx, 14, -26 + y, 16, 12, green);
    ell(ctx, 15, -21 + y + breath * 0.4, 12, 8, '#8fb866');
    // Gros yeux dores sur le dessus
    ell(ctx, 5, -35 + y, 8, 7.4, greenD);
    ell(ctx, 24, -35 + y, 8, 7.4, greenD);
    ell(ctx, 5, -36 + y, 6, 5.8, '#f2c14a');
    ell(ctx, 24, -36 + y, 6, 5.8, '#f2c14a');
    ell(ctx, 5, -36 + y, 2.4, 4.4, '#2b2118');
    ell(ctx, 24, -36 + y, 2.4, 4.4, '#2b2118');
    ell(ctx, 4, -38 + y, 1.2, 1.2, '#fff');
    ell(ctx, 23, -38 + y, 1.2, 1.2, '#fff');
    // Grand sourire
    ctx.strokeStyle = '#34521f';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(8, -22 + y);
    ctx.quadraticCurveTo(16, -16 + y, 27, -22 + y);
    ctx.stroke();
    ell(ctx, 28, -27 + y, 1.2, 1, '#34521f');
    ell(ctx, 11, -25 + y, 2.4, 1.4, 'rgba(230,150,130,.3)');
    // Petite feuille sur la tete
    ell(ctx, 14, -44 + y, 8, 4, '#7fb86a', -0.4);
    line(ctx, 10, -42 + y, 18, -46 + y, '#4f8a45', 1.4);
  };

  SC.draw.crow = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.8) * 1.0 * mood;
    var head = Math.sin(t * 0.8 + 0.3) * 1.2 * mood;
    var dark = '#2e2a44', darkL = '#413a60', glint = '#6a5a9a';

    // Pattes
    line(ctx, -3, -8 + bob, -4, -1, '#3f3a4e', 2.4);
    line(ctx, 4, -8 + bob, 5, -1, '#3f3a4e', 2.4);
    line(ctx, -4, -1, -9, 0, '#3f3a4e', 2);
    line(ctx, 5, -1, 10, 0, '#3f3a4e', 2);

    // Queue
    ctx.fillStyle = '#262238';
    ctx.beginPath();
    ctx.moveTo(-16, -22 + bob);
    ctx.lineTo(-31, -17 + bob);
    ctx.lineTo(-29, -10 + bob);
    ctx.lineTo(-13, -15 + bob);
    ctx.closePath();
    ctx.fill();

    // Corps
    ell(ctx, 0, -24 + bob, 18, 16, dark);
    ell(ctx, -4, -28 + bob, 13, 12, darkL);
    ell(ctx, 4, -21 + bob, 10, 9, '#4a4268');
    ell(ctx, -6, -30 + bob, 7, 3, 'rgba(140,120,190,.35)', -0.3);
    // Aile pliee avec reflets
    ell(ctx, -9, -23 + bob, 11, 8, '#262238', 0.35);
    ell(ctx, -11, -26 + bob, 5, 2.4, glint, -0.5);

    // Tete
    var hx = 11, hy = -41 + bob + head * 0.4;
    ell(ctx, hx, hy, 12.5, 11.5, dark);
    ell(ctx, hx - 2, hy - 2, 9, 8, darkL);
    ell(ctx, hx - 5, hy - 8, 5, 3, '#3a3458', -0.42);
    // Grand oeil mignon
    ell(ctx, hx + 4, hy - 2, 4.2, 4.4, '#f7f4ec');
    ell(ctx, hx + 4.5, hy - 1.8, 2.2, 2.6, '#1f1a2e');
    ell(ctx, hx + 3.6, hy - 2.8, 0.9, 0.9, '#fff');
    ell(ctx, hx + 2, hy + 3, 2.4, 1.6, 'rgba(200,150,200,.3)');
    // Bec orange
    ctx.fillStyle = '#f2a03a';
    ctx.beginPath();
    ctx.moveTo(hx + 9, hy - 3);
    ctx.lineTo(hx + 25, hy + 0.5);
    ctx.lineTo(hx + 9, hy + 4.5);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#d97d2e';
    ctx.beginPath();
    ctx.moveTo(hx + 9, hy + 1);
    ctx.lineTo(hx + 23, hy + 1.2);
    ctx.lineTo(hx + 9, hy + 4.5);
    ctx.closePath();
    ctx.fill();
    // Petit reflet bleute sur la tete
    ell(ctx, hx - 1, hy - 7, 5, 2, 'rgba(130,110,200,.4)', -0.25);
  };

  SC.draw.zombie = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.7) * 1.1 * mood;
    var wave = Math.sin(t * 3.0) * 0.28 * mood;
    var sway = Math.sin(t * 1.7) * 0.035 * mood;
    var skin = '#8fb07a', skinD = '#779666', purple = '#5f4a8a', purpleD = '#4a386e';

    ctx.save();
    ctx.rotate(sway);

    // Jambes et chaussures
    line(ctx, -9, -20 + bob, -10, -4 + bob, '#4a3f5e', 9);
    line(ctx, 9, -20 + bob, 10, -4 + bob, '#4a3f5e', 9);
    ell(ctx, -11, -2, 10, 4.5, '#6a5a4a');
    ell(ctx, 11, -2, 10, 4.5, '#6a5a4a');
    // Genouillere trouee
    ell(ctx, -10, -12 + bob, 3.4, 4, skinD);

    // Veste violette
    ell(ctx, 0, -38 + bob, 21, 22, purple);
    ell(ctx, 0, -36 + bob, 14, 17, '#8fb07a');
    ell(ctx, -12, -40 + bob, 9, 16, purpleD);
    ell(ctx, 12, -40 + bob, 9, 16, purple);
    // Revers et boutons
    ctx.fillStyle = purpleD;
    ctx.beginPath();
    ctx.moveTo(-8, -54 + bob);
    ctx.lineTo(0, -44 + bob);
    ctx.lineTo(8, -54 + bob);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -3, -40 + bob, 2, 2, '#f2b441');
    ell(ctx, 3, -34 + bob, 2, 2, '#f2b441');
    // Cravate orange
    ctx.strokeStyle = '#f2a03a';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(0, -48 + bob);
    ctx.lineTo(0, -42 + bob);
    ctx.stroke();
    ell(ctx, 0, -41 + bob, 2.6, 3.4, '#f2a03a');

    // Bras gauche tendu
    ctx.strokeStyle = purpleD;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-16, -47 + bob);
    ctx.quadraticCurveTo(-30, -42 + bob, -34, -34 + bob);
    ctx.stroke();
    ell(ctx, -36, -32 + bob, 5, 5, skin);
    ell(ctx, -39, -34 + bob, 1.8, 2.4, skinD);
    // Bras droit qui salue
    ctx.save();
    ctx.translate(16, -48 + bob);
    ctx.rotate(-0.2 + wave);
    ctx.strokeStyle = purple;
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(12, -6, 18, -20);
    ctx.stroke();
    ell(ctx, 19, -23, 5.4, 5.4, skin);
    ell(ctx, 23, -27, 2, 2.8, skinD);
    ell(ctx, 16, -28, 2, 2.6, skinD);
    ctx.restore();

    // Tete
    var hx = 0, hy = -62 + bob;
    ell(ctx, hx, hy, 16, 15, skin);
    ell(ctx, hx + 2, hy + 2, 12, 11, '#9fbe8a');
    // Cheveux en bataille
    ctx.fillStyle = '#3a304e';
    ctx.beginPath();
    ctx.moveTo(-15, hy - 8);
    ctx.quadraticCurveTo(-12, hy - 24, 0, hy - 21);
    ctx.quadraticCurveTo(12, hy - 24, 15, hy - 7);
    ctx.quadraticCurveTo(6, hy - 12, 0, hy - 8);
    ctx.quadraticCurveTo(-6, hy - 12, -15, hy - 8);
    ctx.closePath();
    ctx.fill();
    // Yeux (un plus grand que l'autre)
    ell(ctx, -6, hy - 1, 4.4, 4.8, '#f7f4ec');
    ell(ctx, 6, hy - 1, 3.6, 4, '#f7f4ec');
    ell(ctx, -5.4, hy - 0.6, 2.2, 2.6, '#2b2140');
    ell(ctx, 6.4, hy - 0.6, 1.8, 2.2, '#2b2140');
    ell(ctx, -6.4, hy - 1.8, 0.9, 0.9, '#fff');
    ell(ctx, 5.8, hy - 1.6, 0.8, 0.8, '#fff');
    // Petit pansement
    ctx.strokeStyle = '#f2e8d8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(9, hy - 10);
    ctx.lineTo(14, hy - 14);
    ctx.stroke();
    ell(ctx, 4, hy + 5, 2, 1.6, skinD);
    ell(ctx, -4, hy + 5, 2, 1.6, skinD);
    // Grand sourire
    ctx.strokeStyle = '#34521f';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, hy + 6, 6, 0.25, Math.PI - 0.25);
    ctx.stroke();
    ell(ctx, -11, hy + 5, 3, 2, 'rgba(220,130,120,.3)');
    ell(ctx, 11, hy + 5, 3, 2, 'rgba(220,130,120,.3)');
    ctx.restore();
  };
})(window.SC);
