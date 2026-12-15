(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.pumpkin = function (ctx, t, mood) {
    var wob = Math.sin(t * 1.8) * 0.035 * mood;
    var stemSway = Math.sin(t * 2.1 + 0.5) * 0.12 * mood;

    ctx.save();
    ctx.translate(0, -2);
    ctx.rotate(wob);
    // Ombre douce
    ell(ctx, 0, 3, 30, 5, 'rgba(20,12,30,.22)');
    // Feuille
    ell(ctx, 14, -52, 13, 6, '#5f9a58', 0.45);
    ell(ctx, 12, -53, 8, 3, '#7fb86a', 0.45);
    // Tige
    ctx.strokeStyle = '#5f8a4a';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, -52);
    ctx.quadraticCurveTo(2 + stemSway * 8, -62, 7 + stemSway * 14, -66);
    ctx.stroke();
    // Quartiers
    ell(ctx, -19, -30, 18, 24, '#e67a28');
    ell(ctx, 19, -30, 18, 24, '#e67a28');
    ell(ctx, -9, -30, 19, 26, '#f08a2e');
    ell(ctx, 9, -30, 19, 26, '#f08a2e');
    ell(ctx, 0, -30, 28, 25, '#f4963a');
    ell(ctx, 0, -30, 24, 21, '#f7a348');
    ell(ctx, -8, -42, 13, 8, 'rgba(255,235,180,.28)', -0.2);
    // Visage souriant decoupe
    ctx.fillStyle = '#4a2214';
    ctx.beginPath();
    ctx.moveTo(-15, -37);
    ctx.lineTo(-7, -44);
    ctx.lineTo(-5, -35);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(15, -37);
    ctx.lineTo(7, -44);
    ctx.lineTo(5, -35);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(0, -31);
    ctx.lineTo(-4, -27);
    ctx.lineTo(4, -27);
    ctx.closePath();
    ctx.fill();
    // Grand sourire
    ctx.fillStyle = '#4a2214';
    ctx.beginPath();
    ctx.moveTo(-18, -22);
    ctx.quadraticCurveTo(-10, -12, 0, -12);
    ctx.quadraticCurveTo(10, -12, 18, -22);
    ctx.quadraticCurveTo(10, -19, 5, -19);
    ctx.lineTo(5, -15);
    ctx.lineTo(0, -15);
    ctx.lineTo(0, -19);
    ctx.lineTo(-5, -19);
    ctx.lineTo(-5, -15);
    ctx.lineTo(-10, -15);
    ctx.lineTo(-10, -19);
    ctx.quadraticCurveTo(-14, -19, -18, -22);
    ctx.closePath();
    ctx.fill();
    // Petite lueur de bougie dans les yeux
    ell(ctx, -10, -39, 1.8, 1.8, '#ffd86a');
    ell(ctx, 10, -39, 1.8, 1.8, '#ffd86a');
    ell(ctx, 0, -27, 2.6, 1.6, 'rgba(255,216,106,.5)');
    ctx.restore();
  };

  SC.draw.bat = function (ctx, t, mood) {
    var bob = Math.sin(t * 3.2) * 1.2 * mood;
    var earWiggle = Math.sin(t * 2.2) * 0.08 * mood;

    // Petites pattes
    line(ctx, -4, -10 + bob, -5, -2 + bob, '#4a3c6e', 2.4);
    line(ctx, 4, -10 + bob, 5, -2 + bob, '#4a3c6e', 2.4);
    ell(ctx, -5, -2 + bob, 2.6, 1.6, '#4a3c6e');
    ell(ctx, 5, -2 + bob, 2.6, 1.6, '#4a3c6e');

    // Corps dodu
    ell(ctx, 0, -25 + bob, 14, 16, '#5a4a86');
    ell(ctx, 0, -21 + bob, 9, 10, '#7a68aa');
    // Ailes repliees sur les flancs (en plus des ailes du moteur)
    ell(ctx, -11, -24 + bob, 6, 11, '#4a3c72', 0.5);
    ell(ctx, 11, -24 + bob, 6, 11, '#4a3c72', -0.5);

    // Tete
    var hx = 0, hy = -43 + bob;
    ell(ctx, hx - 10, hy - 10, 5, 9, '#5a4a86', -0.35 + earWiggle);
    ell(ctx, hx - 10, hy - 10, 2.4, 5, '#9a84c8', -0.35 + earWiggle);
    ell(ctx, hx + 10, hy - 10, 5, 9, '#5a4a86', 0.35 - earWiggle);
    ell(ctx, hx + 10, hy - 10, 2.4, 5, '#9a84c8', 0.35 - earWiggle);
    ell(ctx, hx, hy, 14, 12.5, '#5a4a86');
    ell(ctx, hx, hy + 3, 10, 8, '#7a68aa');
    // Grands yeux
    ell(ctx, -5, hy - 1, 4, 4.4, '#f7f4ec');
    ell(ctx, 5, hy - 1, 4, 4.4, '#f7f4ec');
    ell(ctx, -4.6, hy - 0.6, 2.2, 2.6, '#2b2140');
    ell(ctx, 5.4, hy - 0.6, 2.2, 2.6, '#2b2140');
    ell(ctx, -5.4, hy - 1.8, 1, 1, '#fff');
    ell(ctx, 4.8, hy - 1.8, 1, 1, '#fff');
    // Petit nez et sourire
    ell(ctx, 0, hy + 3, 2, 1.6, '#e88ab8');
    ctx.strokeStyle = '#2b2140';
    ctx.lineWidth = 1.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, hy + 5, 3.6, 0.3, Math.PI - 0.3);
    ctx.stroke();
    // Petites dents mignonnes
    ell(ctx, -2, hy + 8, 1.4, 1.8, '#fff');
    ell(ctx, 2, hy + 8, 1.4, 1.8, '#fff');
    ell(ctx, -8, hy + 4, 2.4, 1.6, 'rgba(240,150,190,.35)');
    ell(ctx, 8, hy + 4, 2.4, 1.6, 'rgba(240,150,190,.35)');
  };

  SC.draw.blackcat = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.8) * 0.9 * mood;
    var tail = Math.sin(t * 2.2 + 0.4) * 0.16 * mood;
    var tilt = Math.sin(t * 1.0) * 0.05 * mood;
    var dark = '#4a4560', darkL = '#625b7e';

    // Halo de lune pour détacher la silhouette sur le fond sombre
    if (SC.draw.glow) {
      SC.draw.glow(ctx, 0, -42, 64, '#ffe9b0', 0.34);
      SC.draw.glow(ctx, 0, -42, 40, '#fff4d0', 0.26);
    }

    // Queue courbe
    ctx.save();
    ctx.translate(-16, -18 + bob);
    ctx.rotate(tail);
    ctx.strokeStyle = dark;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-16, -6, -22, -24, -12, -38);
    ctx.stroke();
    ell(ctx, -10, -40, 6, 6, dark);
    ctx.restore();

    // Corps assis
    ell(ctx, 0, -27 + bob, 22, 24, dark);
    ell(ctx, 1, -24 + bob, 15, 18, darkL);
    ell(ctx, -13, -10 + bob, 9, 7, dark);
    ell(ctx, 11, -10 + bob, 9, 7, dark);
    ell(ctx, -12, -3 + bob, 7, 4, dark);
    ell(ctx, 12, -3 + bob, 7, 4, dark);
    ell(ctx, 10, -6 + bob, 3.2, 2.4, '#e08aa0');

    // Collier avec clochette orange
    ctx.strokeStyle = '#e8763a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-12, -43 + bob);
    ctx.quadraticCurveTo(0, -38 + bob, 12, -43 + bob);
    ctx.stroke();
    ell(ctx, 0, -38 + bob, 3.8, 3.8, '#f2b441');
    ell(ctx, 0, -37 + bob, 1.4, 1.4, '#a87520');

    // Tete
    ctx.save();
    ctx.translate(0, -50 + bob);
    ctx.rotate(tilt);
    // Oreilles
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(-16, -10);
    ctx.lineTo(-10, -27);
    ctx.lineTo(-2, -14);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(16, -10);
    ctx.lineTo(10, -27);
    ctx.lineTo(2, -14);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -10, -16, 3.4, 5, '#e8a8b8', -0.2);
    ell(ctx, 10, -16, 3.4, 5, '#e8a8b8', 0.2);
    ell(ctx, 0, 0, 19, 16.5, dark);
    ell(ctx, 0, 3, 13, 11, darkL);
    // Grands yeux jaunes
    ell(ctx, -7, -2, 5.6, 6.2, '#f2d44a');
    ell(ctx, 7, -2, 5.6, 6.2, '#f2d44a');
    ell(ctx, -7, -2, 2.2, 4.8, '#2b2118');
    ell(ctx, 7, -2, 2.2, 4.8, '#2b2118');
    ell(ctx, -8.4, -4, 1.4, 1.4, '#fff');
    ell(ctx, 5.6, -4, 1.4, 1.4, '#fff');
    // Nez et sourire
    ell(ctx, 0, 5, 2.8, 2.2, '#f08aa8');
    ctx.strokeStyle = '#15111c';
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 7, 4.6, 0.25, Math.PI - 0.25);
    ctx.stroke();
    // Moustaches
    ctx.strokeStyle = 'rgba(220,210,240,.55)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-12, 7);
    ctx.lineTo(-27, 4);
    ctx.moveTo(-12, 10);
    ctx.lineTo(-26, 12);
    ctx.moveTo(12, 7);
    ctx.lineTo(27, 4);
    ctx.moveTo(12, 10);
    ctx.lineTo(26, 12);
    ctx.stroke();
    ctx.restore();
  };

  SC.draw.spider = function (ctx, t, mood) {
    var bounce = Math.sin(t * 1.7) * 2 * mood;
    var legWig = Math.sin(t * 3.2) * 0.15 * mood;

    ctx.save();
    ctx.translate(0, bounce * 0.4);
    // Fil de soie au-dessus
    ctx.strokeStyle = 'rgba(240,235,255,.55)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(0, -44);
    ctx.lineTo(0, -24);
    ctx.stroke();

    // 8 pattes rigolotes
    ctx.strokeStyle = '#4a3568';
    ctx.lineWidth = 3.6;
    ctx.lineCap = 'round';
    for (var side = -1; side <= 1; side += 2) {
      for (var i = 0; i < 4; i++) {
        var ang = (-0.75 + i * 0.5) + legWig * (i % 2 ? 1 : -1) * side;
        var bx = side * 12;
        var by = -6 + i * 3;
        var kx = bx + Math.cos(Math.PI - ang * side) * 16 * side;
        var ky = by - Math.sin(ang) * 17;
        var ex = kx + side * (8 + i * 2);
        var ey = ky + 10 + i * 1.5;
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.quadraticCurveTo(kx, ky, ex, ey);
        ctx.stroke();
        ell(ctx, ex, ey, 3, 3, '#f2a03a');
      }
    }

    // Corps rond violet
    ell(ctx, 0, -8, 16, 15, '#5a3f7a');
    ell(ctx, 0, -5, 11, 10, '#7a5a9f');
    ell(ctx, -4, -11, 6, 4, 'rgba(220,200,245,.3)');
    // Tache claire sur le dos
    ell(ctx, 5, -9, 2.4, 2.4, '#f2a03a');
    ell(ctx, 0, -2, 2.2, 2.2, '#f2a03a');

    // Grands yeux et sourire
    ell(ctx, -6, -11, 5.2, 5.6, '#f7f4ec');
    ell(ctx, 6, -11, 5.2, 5.6, '#f7f4ec');
    ell(ctx, -5.4, -10.4, 2.4, 2.8, '#2b2140');
    ell(ctx, 6.6, -10.4, 2.4, 2.8, '#2b2140');
    ell(ctx, -6.4, -12, 1, 1, '#fff');
    ell(ctx, 5.6, -12, 1, 1, '#fff');
    ctx.strokeStyle = '#2b2140';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, -5, 4.4, 0.25, Math.PI - 0.25);
    ctx.stroke();
    ell(ctx, -9, -5, 2.2, 1.4, 'rgba(240,150,190,.35)');
    ell(ctx, 9, -5, 2.2, 1.4, 'rgba(240,150,190,.35)');
    ctx.restore();
  };

  SC.draw.ghost = function (ctx, t, mood) {
    var wob = Math.sin(t * 1.5) * 3 * mood;
    var arm = Math.sin(t * 2.0) * 0.18 * mood;
    var white = '#f4f0ff', shade = '#d6cdf0';

    // Corps en drape blanc
    ctx.beginPath();
    ctx.moveTo(-22, -58);
    ctx.quadraticCurveTo(-22, -92, 0, -94);
    ctx.quadraticCurveTo(22, -92, 22, -58);
    ctx.lineTo(23, -12);
    ctx.quadraticCurveTo(17 + wob, -5, 12, -12);
    ctx.quadraticCurveTo(7 - wob, -20, 2, -11);
    ctx.quadraticCurveTo(-4 + wob, -3, -10, -12);
    ctx.quadraticCurveTo(-17 - wob, -20, -23, -12);
    ctx.closePath();
    ctx.fillStyle = white;
    ctx.fill();
    // Ombre sur le cote
    ctx.fillStyle = shade;
    ctx.beginPath();
    ctx.moveTo(8, -90);
    ctx.quadraticCurveTo(22, -82, 22, -58);
    ctx.lineTo(23, -12);
    ctx.quadraticCurveTo(17 + wob, -5, 12, -12);
    ctx.quadraticCurveTo(10, -40, 8, -90);
    ctx.closePath();
    ctx.fill();
    // Reflet doux
    ell(ctx, -9, -72, 8, 12, 'rgba(255,255,255,.55)', -0.25);

    // Petits bras
    ctx.save();
    ctx.translate(-20, -50);
    ctx.rotate(0.4 + arm);
    ell(ctx, -8, 0, 10, 5.5, white, -0.2);
    ctx.restore();
    ctx.save();
    ctx.translate(20, -50);
    ctx.rotate(-0.4 - arm);
    ell(ctx, 8, 0, 10, 5.5, white, 0.2);
    ctx.restore();

    // Visage
    ell(ctx, -8, -66, 5.6, 6.6, '#2f2748');
    ell(ctx, 8, -66, 5.6, 6.6, '#2f2748');
    ell(ctx, -7, -68, 1.8, 2, '#fff');
    ell(ctx, 9, -68, 1.8, 2, '#fff');
    ell(ctx, -14, -58, 4, 2.6, 'rgba(240,150,190,.4)');
    ell(ctx, 14, -58, 4, 2.6, 'rgba(240,150,190,.4)');
    // Bouche ouverte joyeuse
    ell(ctx, 0, -55, 4.8, 3.8, '#2f2748');
    ell(ctx, 0, -53.6, 3.2, 2.2, '#e88ab8');
  };
})(window.SC);
