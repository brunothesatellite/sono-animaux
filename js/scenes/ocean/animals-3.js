(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.puffer = function (ctx, t, mood) {
    var puff = 1 + 0.05 * Math.sin(t * 1.6) * mood;
    var wag = Math.sin(t * 3.6) * 0.2 * mood;
    var tan = '#c9a06a', tanD = '#a87f4a', light = '#f2e2c0', dark = '#4a3828', orange = '#e8933a';

    // Queue et nageoires
    ctx.save();
    ctx.translate(-24, -24);
    ctx.rotate(wag);
    ell(ctx, -8, 0, 9, 7, tanD, 0.1);
    ctx.restore();
    ell(ctx, 4, -40, 8, 4.4, tanD, -0.2);
    ell(ctx, 5, -8, 7, 4, tanD, 0.4);
    ell(ctx, 2, -22, 8, 4.4, orange, 0.6);

    // Corps gonfle
    ctx.save();
    ctx.scale(puff, puff);
    ell(ctx, 0, -24, 27, 23, tan);
    ell(ctx, 0, -20, 22, 16, light);
    ell(ctx, -2, -32, 19, 11, tanD);
    // Petits pics rayonnant autour du corps
    ctx.strokeStyle = tanD;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    for (var i = 0; i < 14; i++) {
      var a = i * Math.PI * 2 / 14 + 0.15;
      var ca = Math.cos(a), sa = Math.sin(a);
      var bx = ca * 27 * 0.84;
      var by = -24 + sa * 23 * 0.84;
      var ext = i % 2 ? 1.16 : 1.11;
      var tx = ca * 27 * ext;
      var ty = -24 + sa * 23 * ext;
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(tx, ty);
      ctx.stroke();
      ell(ctx, tx, ty, 1.7, 1.7, tanD);
    }
    // Taches
    ell(ctx, -10, -32, 3.4, 2.6, tanD, 0.2);
    ell(ctx, -2, -36, 2.8, 2.2, tanD, 0);
    ell(ctx, 8, -33, 3, 2.2, tanD, -0.2);
    ell(ctx, -14, -22, 2.8, 2.2, tanD, 0.4);
    ell(ctx, 4, -12, 2.6, 2, tanD, 0.1);
    ctx.restore();

    // Grands yeux
    eye(ctx, 17, -29, 3.6);
    ell(ctx, 17.8, -30, 1.1, 1.1, '#fff');
    ell(ctx, 14, -22, 4.4, 2.8, 'rgba(230,150,120,.3)');
    // Petite bouche ronde
    ctx.strokeStyle = dark;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(23, -23, 2.8, 0, Math.PI * 2);
    ctx.stroke();
    ell(ctx, 23, -23, 1.4, 1.4, '#e88a9a');
    ell(ctx, 0, -42, 12, 2.4, 'rgba(255,245,220,.3)', -0.1);
  };

  SC.draw.hermit = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.8) * 0.9 * mood;
    var peek = Math.sin(t * 1.4 + 0.5) * 1.2 * mood;
    var shell = '#c9884a', shellD = '#a0642e', shellL = '#e8b87a', body = '#e05a3a', bodyL = '#f28a66', dark = '#2f1c16';

    // Coquille spiralée
    ell(ctx, -4, -22 + bob, 25, 22, shellD);
    ell(ctx, -2, -24 + bob, 21, 18, shell);
    // Spirale
    ctx.strokeStyle = shellD;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (var i = 0; i < 26; i++) {
      var a = i * 0.48;
      var rr = 2 + i * 0.62;
      var px = -8 + Math.cos(a) * rr;
      var py = -28 + Math.sin(a) * rr * 0.9 + bob;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();
    // Reflet de la coquille
    ell(ctx, -14, -36 + bob, 8, 4.4, 'rgba(255,235,200,.35)', -0.4);
    ell(ctx, -2, -20 + bob, 15, 4, shellL, 0.3);

    // Petites pattes
    ctx.strokeStyle = body;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    for (var l = 0; l < 3; l++) {
      ctx.beginPath();
      ctx.moveTo(6 + l * 4, -8 + bob);
      ctx.lineTo(10 + l * 4, -2 + bob);
      ctx.stroke();
      ell(ctx, 11 + l * 4, -1 + bob, 3, 1.8, body);
    }

    // Corps et tete qui sortent
    ell(ctx, 14, -18 + bob, 12, 9, body);
    ell(ctx, 22 + peek, -24 + bob, 12, 10, body);
    ell(ctx, 25 + peek, -22 + bob, 8, 6.4, bodyL);
    // Yeux sur tiges
    line(ctx, 25 + peek, -31 + bob, 26 + peek, -40 + bob, body, 2.8);
    line(ctx, 32 + peek, -30 + bob, 35 + peek, -39 + bob, body, 2.8);
    ell(ctx, 26 + peek, -42 + bob, 4.4, 4.6, '#f7f4ec');
    ell(ctx, 35 + peek, -41 + bob, 4.4, 4.6, '#f7f4ec');
    ell(ctx, 26.4 + peek, -41.6 + bob, 2.2, 2.4, dark);
    ell(ctx, 35.4 + peek, -40.6 + bob, 2.2, 2.4, dark);
    ell(ctx, 25.8 + peek, -42.6 + bob, 0.8, 0.8, '#fff');
    ell(ctx, 34.8 + peek, -41.6 + bob, 0.8, 0.8, '#fff');
    // Pince
    ctx.save();
    ctx.translate(26 + peek, -16 + bob);
    ctx.rotate(-0.2 + Math.sin(t * 2.4) * 0.15);
    ell(ctx, 6, 0, 8, 5.4, body, 0.2);
    ell(ctx, 12, -3, 6, 3.6, bodyL, 0.3);
    ctx.restore();
    // Sourire
    ctx.strokeStyle = '#7a2f20';
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(28 + peek, -19 + bob, 4, 0.25, Math.PI - 0.25);
    ctx.stroke();
  };

  SC.draw.jelly = function (ctx, t, mood) {
    var pulse = Math.sin(t * 2.2) * 0.08 * mood;
    var bell = '#d9a8e8', bellL = '#f2c9f7', bellD = '#a87ac9', glowCol = 'rgba(242,201,247,';
    var sway = Math.sin(t * 1.5) * 4 * mood;

    ctx.save();
    ctx.translate(0, -6);
    // Tentacules ondulants
    ctx.lineCap = 'round';
    for (var i = 0; i < 6; i++) {
      var tx = -16 + i * 6.4;
      var sw = Math.sin(t * 2.2 + i * 0.9) * 6;
      var len = 30 + (i % 3) * 8;
      ctx.strokeStyle = i % 2 ? 'rgba(217,168,232,.85)' : 'rgba(242,201,247,.75)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(tx, -24);
      ctx.bezierCurveTo(tx + sw, -8, tx - sw, 4, tx + sw * 0.6, len);
      ctx.stroke();
    }
    // Bras plus courts
    for (var b = -1; b <= 1; b += 2) {
      ctx.strokeStyle = 'rgba(242,201,247,.7)';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(b * 10, -26);
      ctx.quadraticCurveTo(b * (18 + sway * 0.4), -10, b * 12 + sway, 10);
      ctx.stroke();
    }

    // Cloche translucide
    ctx.save();
    ctx.scale(1 + pulse, 1 - pulse * 0.5);
    ctx.beginPath();
    ctx.moveTo(-27, -30);
    ctx.quadraticCurveTo(-27, -60, 0, -62);
    ctx.quadraticCurveTo(27, -60, 27, -30);
    ctx.quadraticCurveTo(18, -24, 9, -29);
    ctx.quadraticCurveTo(0, -23, -9, -29);
    ctx.quadraticCurveTo(-18, -24, -27, -30);
    ctx.closePath();
    ctx.fillStyle = glowCol + '0.55)';
    ctx.fill();
    ctx.strokeStyle = bell;
    ctx.lineWidth = 2;
    ctx.stroke();
    ell(ctx, -10, -50, 9, 6, 'rgba(255,255,255,.45)', -0.4);
    ell(ctx, 4, -40, 14, 8, 'rgba(255,255,255,.15)', 0.2);
    // Interieur doux
    ell(ctx, 0, -40, 17, 12, 'rgba(217,168,232,.35)');
    ctx.restore();

    // Petit visage mignon
    eye(ctx, -7, -40, 2.6);
    eye(ctx, 7, -40, 2.6);
    ell(ctx, -6.4, -40.8, 0.8, 0.8, '#fff');
    ell(ctx, 7.6, -40.8, 0.8, 0.8, '#fff');
    ell(ctx, -12, -35, 3, 1.8, 'rgba(240,150,190,.4)');
    ell(ctx, 12, -35, 3, 1.8, 'rgba(240,150,190,.4)');
    ctx.strokeStyle = '#6f4a8a';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, -36, 3.4, 0.25, Math.PI - 0.25);
    ctx.stroke();
    ell(ctx, 0, -46, 20, 10, 'rgba(242,201,247,.12)');
    ctx.restore();
  };

  SC.draw.moray = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.6) * 1.0 * mood;
    var sway = Math.sin(t * 1.2 + 0.4) * 0.08 * mood;
    var mouth = Math.max(0, Math.sin(t * 1.7)) * 0.5 * mood;
    var green = '#6f9a5a', greenD = '#4f7a44', greenL = '#a8c97a', belly = '#e8dfa8', dark = '#2f4228';

    ctx.save();
    ctx.translate(0, bob);

    // Corps serpentin qui sort du recif
    ctx.strokeStyle = greenD;
    ctx.lineWidth = 22;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-30, 2);
    ctx.bezierCurveTo(-34, -26, -4, -30, 2, -10);
    ctx.bezierCurveTo(8, 6, 24, 4, 28, -14);
    ctx.stroke();
    ctx.strokeStyle = green;
    ctx.lineWidth = 15;
    ctx.beginPath();
    ctx.moveTo(-30, 2);
    ctx.bezierCurveTo(-34, -26, -4, -30, 2, -10);
    ctx.bezierCurveTo(8, 6, 24, 4, 28, -14);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(210,230,160,.35)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-28, -4);
    ctx.bezierCurveTo(-30, -24, -6, -27, 0, -12);
    ctx.stroke();

    // Taches sombres sur le corps
    var spots = [[-24, -14], [-16, -22], [-6, -20], [2, -12], [10, -2], [20, -2], [24, -10]];
    for (var i = 0; i < spots.length; i++) {
      ell(ctx, spots[i][0], spots[i][1], 3.4, 2.8, greenD, 0.2);
      ell(ctx, spots[i][0] - 0.8, spots[i][1] - 0.8, 1.2, 1, 'rgba(230,245,180,.5)');
    }

    // Tete qui se redresse
    ctx.save();
    ctx.translate(28, -18);
    ctx.rotate(-0.25 + sway);
    ell(ctx, 0, 0, 17, 13, green);
    ell(ctx, 2, 3, 13, 8, greenL);
    ell(ctx, 10, 6, 11, 7, belly);
    // Bouche qui s'ouvre un peu
    ctx.fillStyle = '#5a2f3a';
    ctx.beginPath();
    ctx.moveTo(4, 5);
    ctx.quadraticCurveTo(14, 2 + mouth * 3, 23, 6);
    ctx.quadraticCurveTo(14, 12 + mouth * 5, 4, 9);
    ctx.closePath();
    ctx.fill();
    // Petites dents
    for (var d = 0; d < 4; d++) {
      ell(ctx, 9 + d * 3.4, 6 + mouth * 1.4, 1.4, 1.8, '#fff');
    }
    // Grand oeil dore
    ell(ctx, 2, -4, 4.8, 5, '#f2c14a');
    ell(ctx, 2.6, -4, 2.2, 3.2, '#2b2118');
    ell(ctx, 1.4, -5.6, 0.9, 0.9, '#fff');
    // Sourcil
    ctx.strokeStyle = greenD;
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-5, -10);
    ctx.quadraticCurveTo(2, -13, 8, -10);
    ctx.stroke();
    // Narine
    ell(ctx, 18, 1, 1.6, 1.2, '#3f5a34');
    ell(ctx, 5, 2, 4, 2.2, 'rgba(230,170,140,.25)');
    ctx.restore();

    // Recif autour de la base
    ell(ctx, -30, 2, 18, 8, '#3f6a7a');
    ell(ctx, -22, -2, 10, 6, '#5f8a92', -0.2);
    ctx.restore();
  };

  SC.draw.hammer = function (ctx, t, mood) {
    var wag = Math.sin(t * 3.4 + 0.3) * 0.18 * mood;
    var fin = Math.sin(t * 2.4) * 0.08 * mood;
    var grey = '#7f8f9e', greyD = '#5f6f7e', greyL = '#b8c6d0', belly = '#e8eef2', dark = '#2f3a46';

    ctx.save();
    ctx.translate(0, -2);
    // Grande queue en croissant
    ctx.save();
    ctx.translate(-48, -30);
    ctx.rotate(wag);
    ctx.fillStyle = greyD;
    ctx.beginPath();
    ctx.moveTo(4, 0);
    ctx.quadraticCurveTo(-14, -26, -34, -30);
    ctx.quadraticCurveTo(-24, -12, -26, -2);
    ctx.quadraticCurveTo(-24, 8, -34, 26);
    ctx.quadraticCurveTo(-14, 22, 4, 4);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = grey;
    ctx.beginPath();
    ctx.moveTo(-4, -2);
    ctx.quadraticCurveTo(-18, -16, -28, -24);
    ctx.quadraticCurveTo(-20, -10, -14, -2);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    // Aileron dorsal
    ctx.fillStyle = greyD;
    ctx.beginPath();
    ctx.moveTo(-12, -46);
    ctx.quadraticCurveTo(-2, -80 + fin * 12, 18, -48);
    ctx.quadraticCurveTo(2, -54, -12, -46);
    ctx.closePath();
    ctx.fill();
    ell(ctx, 0, -60, 4, 10, greyL, 0.35);
    // Corps fuselé
    ell(ctx, -8, -32, 44, 19, grey);
    ell(ctx, -8, -26, 36, 10, belly);
    ell(ctx, -14, -40, 30, 10, greyL, -0.03);
    // Nageoire pectorale
    ell(ctx, -2, -16, 18, 5.4, greyD, 0.42 + fin);
    ell(ctx, -4, -17, 12, 3.2, grey, 0.42);
    ell(ctx, -20, -12, 9, 3, greyD, 0.3);
    // Branchies
    ctx.strokeStyle = 'rgba(60,80,96,.5)';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    for (var i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(10 + i * 4, -40);
      ctx.quadraticCurveTo(13 + i * 4, -32, 10 + i * 4, -24);
      ctx.stroke();
    }
    // Cou rétréci vers la tête
    ell(ctx, 32, -32, 14, 11, grey);
    ell(ctx, 32, -27, 12, 6, belly);
    // Tête en marteau : large travers vertical
    var hx = 48, hy = -32;
    ell(ctx, hx, hy - 27, 9, 8, greyD, 0.1);
    ell(ctx, hx, hy + 27, 9, 8, greyD, -0.1);
    SC.rr(ctx, hx - 8, hy - 29, 18, 58, 9, grey);
    SC.rr(ctx, hx + 1, hy - 28, 9, 56, 4.5, greyD);
    SC.rr(ctx, hx - 4, hy - 25, 5, 50, 2.5, '#9eafbd');
    // Yeux aux extrémités du marteau
    ell(ctx, hx + 4, hy - 27, 3.8, 4.2, '#f2d44a');
    ell(ctx, hx + 4.6, hy - 27, 1.8, 2.4, dark);
    ell(ctx, hx + 4, hy - 28.4, 0.8, 0.8, '#fff');
    ell(ctx, hx + 4, hy + 27, 3.8, 4.2, '#f2d44a');
    ell(ctx, hx + 4.6, hy + 27, 1.8, 2.4, dark);
    ell(ctx, hx + 4, hy + 25.6, 0.8, 0.8, '#fff');
    // Narines sur le bord avant
    ell(ctx, hx + 9, hy - 12, 1.6, 1.3, dark);
    ell(ctx, hx + 9, hy + 12, 1.6, 1.3, dark);
    // Bouche discrète
    ctx.strokeStyle = '#4a5a68';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(hx - 2, hy + 12);
    ctx.quadraticCurveTo(hx + 4, hy + 14, hx + 8, hy + 11);
    ctx.stroke();
    // Rides d'eau
    ctx.strokeStyle = 'rgba(220,248,255,.22)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-62, -12);
    ctx.quadraticCurveTo(-48, -8, -34, -12);
    ctx.stroke();
    ctx.restore();
  };
})(window.SC);
