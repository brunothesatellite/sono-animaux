(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.escargot = function (ctx, t, mood) {
    var stretch = Math.sin(t * 1.2) * 1.4 * mood;
    var ant = Math.sin(t * 2.0) * 2 * mood;
    var shell = '#c98a4a', shellD = '#9a6434', shellL = '#e8b06a', body = '#e8d8b8', bodyD = '#c9b492', dark = '#3a2c22';

    ctx.save();
    ctx.translate(0, -6);
    // Bave scintillante
    ctx.strokeStyle = 'rgba(210,240,250,.5)';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-34, 6);
    ctx.quadraticCurveTo(-16, 9, 2, 6);
    ctx.stroke();

    // Corps mou
    ctx.beginPath();
    ctx.moveTo(-30, 6);
    ctx.quadraticCurveTo(-28, -4, -12, -6);
    ctx.quadraticCurveTo(10, -8, 26 + stretch, -2);
    ctx.quadraticCurveTo(36 + stretch, 0, 34 + stretch, 8);
    ctx.quadraticCurveTo(10, 10, -30, 6);
    ctx.closePath();
    ctx.fillStyle = body;
    ctx.fill();
    ell(ctx, 8, 1, 18, 4.4, bodyD);
    ell(ctx, 22 + stretch, -2, 6, 3, 'rgba(255,250,240,.5)', 0.1);

    // Coquille en spirale
    ctx.save();
    ctx.translate(-6, -20);
    ell(ctx, 0, 1, 22, 20, shellD);
    ell(ctx, -1, -2, 20, 18, shell);
    ell(ctx, -6, -8, 12, 9, shellL, -0.3);
    ctx.strokeStyle = shellD;
    ctx.lineWidth = 3.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (var i = 0; i <= 26; i++) {
      var a = i * 0.42;
      var r = 16 * (1 - i / 34);
      var sx = Math.cos(a) * r;
      var sy = Math.sin(a) * r * 0.92;
      if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
    }
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,225,180,.45)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(-4, -4, 13, Math.PI * 1.1, Math.PI * 1.6);
    ctx.stroke();
    // Petite fleur ou feuille sur la coquille ? Non, reflet
    ell(ctx, 10, 6, 4, 2, 'rgba(120,70,30,.35)', 0.4);
    ctx.restore();

    // Tete et tentacules
    var hx = 28 + stretch, hy = -4;
    ell(ctx, hx, hy, 8.4, 8, body);
    ell(ctx, hx + 2, hy + 2, 4.4, 2.6, 'rgba(230,170,160,.4)');
    ctx.strokeStyle = bodyD;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(hx + 2, hy - 6);
    ctx.quadraticCurveTo(hx + 8, hy - 14, hx + 12 + ant, hy - 18);
    ctx.moveTo(hx - 2, hy - 6);
    ctx.quadraticCurveTo(hx + 2, hy - 15, hx + 2 + ant * 0.6, hy - 21);
    ctx.stroke();
    ell(ctx, hx + 12 + ant, hy - 18, 2.6, 2.6, body);
    ell(ctx, hx + 12 + ant, hy - 18, 1.4, 1.4, dark);
    ell(ctx, hx + 2 + ant * 0.6, hy - 21, 2.6, 2.6, body);
    ell(ctx, hx + 2 + ant * 0.6, hy - 21, 1.4, 1.4, dark);
    // Petits yeux baisses
    ell(ctx, hx + 3, hy - 1, 2, 1.4, dark);
    ell(ctx, hx + 3.4, hy - 1.4, 0.7, 0.7, '#fff');
    ctx.strokeStyle = '#8a7060';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(hx + 4, hy + 3, 2.6, 0.2, Math.PI - 0.2);
    ctx.stroke();
    ctx.restore();
  };

  SC.draw.cloporte = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.8) * 0.7 * mood;
    var step = Math.sin(t * 7) * 0.2 * mood;
    var ant = Math.sin(t * 2.8) * 2 * mood;
    var grey = '#8a8c98', greyD = '#6a6c78', greyL = '#b8bcc8', dark = '#2f3038';

    ctx.save();
    ctx.translate(0, -4 + bob);
    // Antennes
    ctx.strokeStyle = greyD;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(24, -8);
    ctx.quadraticCurveTo(36, -14, 42, -10 + ant);
    ctx.moveTo(22, -4);
    ctx.quadraticCurveTo(34, 0, 40, 6 - ant);
    ctx.stroke();
    ell(ctx, 42, -10 + ant, 1.8, 1.8, greyL);
    ell(ctx, 40, 6 - ant, 1.8, 1.8, greyL);

    // Petites pattes
    ctx.strokeStyle = greyD;
    ctx.lineWidth = 2.6;
    for (var i = 0; i < 6; i++) {
      var lx = -20 + i * 7;
      var sw = step * (i % 2 ? 1 : -1);
      ctx.beginPath();
      ctx.moveTo(lx, -2);
      ctx.lineTo(lx + 1 + sw * 4, 4);
      ctx.lineTo(lx - 2 + sw * 5, 8);
      ctx.stroke();
      ell(ctx, lx - 2 + sw * 5, 8, 2.2, 1.4, greyD);
    }

    // Plaques dorsales en arc
    ell(ctx, -2, -14, 28, 14, greyD);
    ell(ctx, -2, -15, 25, 12, grey);
    ell(ctx, -4, -20, 18, 6, greyL);
    ctx.strokeStyle = 'rgba(60,62,74,.5)';
    ctx.lineWidth = 2;
    for (var s = -3; s <= 2; s++) {
      ctx.beginPath();
      ctx.moveTo(s * 8 - 2, -26);
      ctx.quadraticCurveTo(s * 8 + 1, -14, s * 8 - 2, -3);
      ctx.stroke();
    }
    // Tete et yeux
    var hx = 25, hy = -9;
    ell(ctx, hx, hy, 9, 8, greyD);
    ell(ctx, hx + 2, hy, 6.4, 6, grey);
    ell(ctx, hx + 2, hy - 2, 2.6, 2.8, '#f7f4ec');
    ell(ctx, hx + 7, hy - 1, 2.2, 2.4, '#f7f4ec');
    ell(ctx, hx + 2.4, hy - 2, 1.3, 1.5, dark);
    ell(ctx, hx + 7.2, hy - 1, 1.2, 1.4, dark);
    ell(ctx, hx + 2, hy - 2.8, 0.5, 0.5, '#fff');
    ell(ctx, hx + 7, hy - 1.8, 0.5, 0.5, '#fff');
    ell(ctx, hx + 4, hy + 3.4, 3, 1.6, 'rgba(230,170,190,.3)');
    // Eventail de queue
    ell(ctx, -33, -12, 7, 5, greyD, 0.2);
    ell(ctx, -36, -9, 5, 3.6, grey, 0.4);
    ctx.restore();
  };

  SC.draw.sauterelle = function (ctx, t, mood) {
    var bob = Math.abs(Math.sin(t * 3.2)) * 1.4 * mood;
    var leg = Math.sin(t * 3.2) * 0.12 * mood;
    var green = '#7fc04a', greenD = '#5a9a34', greenL = '#b8e07a', dark = '#2f4222', yellow = '#e8d96a';

    ctx.save();
    ctx.translate(0, -6 - bob);
    // Longues pattes arriere de saut
    ctx.strokeStyle = greenD;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-8, -4);
    ctx.lineTo(-20, -18 + leg * 10);
    ctx.lineTo(-8, 8);
    ctx.moveTo(-4, -4);
    ctx.lineTo(-15, -17 - leg * 10);
    ctx.lineTo(-2, 8);
    ctx.stroke();
    // Petites pattes avant
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(8, -4);
    ctx.lineTo(12, 3);
    ctx.lineTo(16, 6);
    ctx.moveTo(14, -4);
    ctx.lineTo(19, 2);
    ctx.lineTo(23, 5);
    ctx.stroke();

    // Abdomen allonge releve
    ctx.fillStyle = greenD;
    ctx.beginPath();
    ctx.moveTo(-38, -18);
    ctx.quadraticCurveTo(-22, -28, -6, -14);
    ctx.quadraticCurveTo(-18, -8, -34, -8);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -20, -17, 14, 6.4, green, -0.2);
    ctx.strokeStyle = 'rgba(70,120,40,.4)';
    ctx.lineWidth = 1.4;
    for (var i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(-26 + i * 5, -22 + i * 1.6);
      ctx.lineTo(-28 + i * 5, -14 + i * 1.4);
      ctx.stroke();
    }
    // Ailes legeres
    ell(ctx, -8, -16, 16, 5, 'rgba(210,235,160,.45)', -0.5);
    ell(ctx, -10, -12, 13, 4, 'rgba(230,245,190,.35)', -0.3);

    // Thorax et tete
    ell(ctx, 6, -10, 10, 8, green);
    ell(ctx, 6, -12, 7, 5, greenL);
    var hx = 19, hy = -14;
    ell(ctx, hx, hy, 9.4, 8.4, green);
    ell(ctx, hx + 2, hy + 1, 6.4, 5.4, greenL);
    // Grand oeil
    ell(ctx, hx + 3, hy - 1, 3.8, 4.2, '#f7f4ec');
    ell(ctx, hx + 3.6, hy - 1, 2, 2.4, dark);
    ell(ctx, hx + 2.8, hy - 2.2, 0.8, 0.8, '#fff');
    ell(ctx, hx + 4, hy + 4, 3, 1.8, 'rgba(230,170,120,.35)');
    ctx.strokeStyle = '#3f5a2a';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(hx + 4, hy + 2, 3.4, 0.25, Math.PI - 0.25);
    ctx.stroke();
    // Antennes longues
    ctx.strokeStyle = greenD;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(hx - 1, hy - 8);
    ctx.quadraticCurveTo(hx - 4, hy - 22, hx + 6 + Math.sin(t * 3) * 2, hy - 26);
    ctx.moveTo(hx + 4, hy - 8);
    ctx.quadraticCurveTo(hx + 10, hy - 20, hx + 20 + Math.sin(t * 3 + 1) * 2, hy - 22);
    ctx.stroke();
    // Petite feuille verte tenue ? Non
    ctx.restore();
  };

  SC.draw.luciole = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.2) * 1.4 * mood;
    var wing = Math.sin(t * 30);
    var flash = 0.5 + 0.5 * Math.sin(t * 2.6);
    var dark = '#3a4034', darkD = '#252a22', yellow = '#f7e86a', green = '#c8f77a';

    ctx.save();
    ctx.translate(0, -28 + bob);
    // Ailes translucides
    ell(ctx, -8, -6, 13, 5.4, 'rgba(230,248,255,.35)', -0.5 + wing * 0.2);
    ell(ctx, 8, -6, 13, 5.4, 'rgba(230,248,255,.35)', 0.5 - wing * 0.2);

    // Corps sombre
    ell(ctx, 0, -2, 15, 8, dark);
    ell(ctx, 0, -4, 12, 5, darkD);
    // Lanterne lumineuse au bout de l'abdomen
    SC.draw.glow(ctx, -14, -1, 22 + flash * 10, '#f7f27a', 0.55 + flash * 0.3);
    ell(ctx, -14, -1, 8, 6.4, '#f7f27a');
    ell(ctx, -16, -3, 4.4, 3.4, '#fffbe0');
    ell(ctx, -11, 1, 2.4, 2, green);
    // Segments de l'abdomen
    ctx.strokeStyle = 'rgba(120,140,70,.5)';
    ctx.lineWidth = 1.4;
    for (var i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(-20 + i * 6, -6);
      ctx.quadraticCurveTo(-18 + i * 6, -1, -20 + i * 6, 4);
      ctx.stroke();
    }
    // Tete et grands yeux
    var hx = 12, hy = -4;
    ell(ctx, hx, hy, 8.4, 7.4, dark);
    ell(ctx, hx + 2, hy, 5.4, 5, '#4a5244');
    ell(ctx, hx + 3, hy - 2, 3.4, 3.6, '#f7f4ec');
    ell(ctx, hx + 3.6, hy - 2, 1.8, 2, dark);
    ell(ctx, hx + 3, hy - 2.8, 0.7, 0.7, '#fff');
    ell(ctx, hx + 3, hy + 3, 2.6, 1.4, 'rgba(230,170,150,.3)');
    // Antennes
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx + 1, hy - 7);
    ctx.quadraticCurveTo(hx + 4, hy - 15, hx + 12 + Math.sin(t * 3) * 2, hy - 16);
    ctx.moveTo(hx - 2, hy - 7);
    ctx.quadraticCurveTo(hx - 6, hy - 14, hx - 2 + Math.sin(t * 3 + 1) * 2, hy - 17);
    ctx.stroke();
    ctx.restore();
  };

  SC.draw.mante = function (ctx, t, mood) {
    var sway = Math.sin(t * 1.4) * 0.05 * mood;
    var head = Math.sin(t * 1.8) * 0.1 * mood;
    var green = '#7fc04a', greenD = '#5a9a34', greenL = '#b8e07a', dark = '#2f4222', pink = '#e8a8a8';

    ctx.save();
    ctx.translate(0, -8);
    ctx.rotate(sway);
    // Longues pattes arriere fines
    ctx.strokeStyle = greenD;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-8, 10);
    ctx.lineTo(-18, 22);
    ctx.lineTo(-12, 32);
    ctx.moveTo(0, 10);
    ctx.lineTo(4, 24);
    ctx.lineTo(12, 30);
    ctx.moveTo(10, 8);
    ctx.lineTo(20, 20);
    ctx.lineTo(28, 24);
    ctx.stroke();

    // Ailes repliees
    ell(ctx, -16, 0, 20, 8, greenD, -0.25);
    ell(ctx, -18, -2, 16, 5, greenL, -0.25);
    ell(ctx, -12, 6, 16, 6, 'rgba(240,170,190,.35)', -0.1);

    // Long abdomen
    ell(ctx, -22, 4, 22, 7, green);
    ell(ctx, -24, 1, 16, 4, greenL);
    ctx.strokeStyle = 'rgba(70,120,40,.5)';
    ctx.lineWidth = 1.4;
    for (var i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(-34 + i * 8, -2 + i * 1.2);
      ctx.lineTo(-36 + i * 8, 8 + i * 0.6);
      ctx.stroke();
    }

    // Thorax dresse
    ell(ctx, 2, -8, 8, 16, green, 0.12);
    ell(ctx, 1, -10, 5, 11, greenL, 0.12);

    // Pattes ravisseuses repliees
    var drawArm = function (side, k) {
      ctx.save();
      ctx.translate(side * 4 + 8, -14);
      ctx.rotate(side * (-0.25 - k * 0.2));
      // Femur
      ctx.strokeStyle = greenD;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(side * 14, -10);
      ctx.stroke();
      // Tibia avec rangee d'epines
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(side * 14, -10);
      ctx.lineTo(side * 22, 4);
      ctx.stroke();
      // Petites epines
      ctx.strokeStyle = green;
      ctx.lineWidth = 2;
      for (var s = 0; s < 4; s++) {
        ctx.beginPath();
        ctx.moveTo(side * (15 + s * 2.2), -8 + s * 2.4);
        ctx.lineTo(side * (12 + s * 2.2), -4 + s * 2.4);
        ctx.stroke();
      }
      ell(ctx, side * 22, 5, 2.4, 3, greenD, side * 0.4);
      ctx.restore();
    };
    drawArm(-1, Math.sin(t * 2.2));
    drawArm(1, Math.sin(t * 2.2 + 0.5));

    // Tete triangulaire mobile
    ctx.save();
    ctx.translate(6, -26);
    ctx.rotate(head);
    ell(ctx, 0, 0, 11, 9, green);
    ell(ctx, 2, 1, 8, 6.4, greenL);
    // Grands yeux composes
    ell(ctx, -6, -2, 4.4, 4.8, '#f7f4ec');
    ell(ctx, 7, -2, 4.4, 4.8, '#f7f4ec');
    ell(ctx, -5.4, -2, 2.4, 2.8, dark);
    ell(ctx, 7.4, -2, 2.4, 2.8, dark);
    ell(ctx, -6, -3, 0.9, 0.9, '#fff');
    ell(ctx, 6.8, -3, 0.9, 0.9, '#fff');
    // Petites mandibules et sourire
    ell(ctx, 2, 5, 3, 2, pink);
    ctx.strokeStyle = '#3f5a2a';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-1, 4);
    ctx.quadraticCurveTo(2, 6.4, 5, 4);
    ctx.stroke();
    // Antennes fines
    ctx.strokeStyle = greenD;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-2, -8);
    ctx.quadraticCurveTo(-8, -20, -4 + Math.sin(t * 2.6) * 2, -26);
    ctx.moveTo(3, -8);
    ctx.quadraticCurveTo(10, -19, 12 + Math.sin(t * 2.6 + 1) * 2, -24);
    ctx.stroke();
    ctx.restore();
    ctx.restore();
  };
})(window.SC);
