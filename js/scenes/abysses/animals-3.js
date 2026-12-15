(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.isopod = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.6) * 0.8 * mood;
    var ant = Math.sin(t * 2.4) * 2.4 * mood;
    var leg = Math.sin(t * 4.0) * 0.6 * mood;
    var shell = '#a89ab0', shellD = '#7f728a', shellL = '#d0c4d8', dark = '#2f2838';

    ctx.save();
    ctx.translate(0, -4 + bob);
    // Longues antennes
    ctx.strokeStyle = shellD;
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(24, -10);
    ctx.quadraticCurveTo(38, -18, 44, -8 + ant);
    ctx.moveTo(22, -8);
    ctx.quadraticCurveTo(36, -4, 42, 4 - ant);
    ctx.stroke();
    ell(ctx, 44, -8 + ant, 2.4, 2.4, shellL);
    ell(ctx, 42, 4 - ant, 2.2, 2.2, shellL);

    // Petites pattes
    ctx.strokeStyle = shellD;
    ctx.lineWidth = 3.2;
    for (var i = 0; i < 6; i++) {
      var lx = -20 + i * 7;
      var sw = leg * (i % 2 ? 1 : -1);
      ctx.beginPath();
      ctx.moveTo(lx, -4);
      ctx.lineTo(lx + 2 + sw, 4);
      ctx.lineTo(lx - 2 + sw, 8);
      ctx.stroke();
      ell(ctx, lx - 2 + sw, 8, 2.6, 1.6, shellD);
    }

    // Corps segmente ovale
    ell(ctx, -2, -16, 28, 14, shellD);
    ell(ctx, -2, -17, 25, 12, shell);
    ell(ctx, -4, -21, 18, 6, shellL);
    // Plaques de segments
    ctx.strokeStyle = 'rgba(70,55,85,.55)';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    for (var s = -3; s <= 2; s++) {
      ctx.beginPath();
      ctx.moveTo(s * 8 - 2, -29);
      ctx.quadraticCurveTo(s * 8 + 1, -17, s * 8 - 2, -5);
      ctx.stroke();
    }
    // Eventail de queue
    ell(ctx, -34, -14, 8, 6, shellD, 0.2);
    ell(ctx, -38, -10, 6, 4, shell, 0.4);
    ell(ctx, -37, -18, 6, 4, shellL, -0.2);

    // Tete avec grands yeux noirs
    var hx = 25, hy = -12;
    ell(ctx, hx, hy, 11, 9, shellD);
    ell(ctx, hx + 2, hy, 8, 7, shell);
    eye(ctx, hx + 2, hy - 3, 2.8);
    eye(ctx, hx + 8, hy - 1, 2.4);
    ell(ctx, hx + 2.8, hy - 3.8, 0.8, 0.8, '#fff');
    ell(ctx, hx + 8.4, hy - 1.8, 0.7, 0.7, '#fff');
    ell(ctx, hx + 5, hy + 3, 3.4, 1.8, 'rgba(230,170,200,.35)');
    ctx.strokeStyle = '#3f344a';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(hx + 5, hy + 4, 3.4, 0.25, Math.PI - 0.25);
    ctx.stroke();
    ctx.restore();
  };

  SC.draw.seapig = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.8) * 1.0 * mood;
    var legs = Math.sin(t * 3.2) * 1.4 * mood;
    var pink = '#f2a8b8', pinkD = '#d9809a', pinkL = '#fbd0da', glowP = 0.5 + 0.5 * Math.sin(t * 2.2);

    ctx.save();
    ctx.translate(0, -6 + bob);
    // Petits pieds tubes
    ctx.strokeStyle = pinkD;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    for (var i = -3; i <= 3; i++) {
      var lx = i * 7.5;
      var sw = legs * (i % 2 ? 1 : -1) * 0.6;
      ctx.beginPath();
      ctx.moveTo(lx, 0);
      ctx.lineTo(lx + sw, 9);
      ctx.stroke();
      ell(ctx, lx + sw, 10, 3, 2.2, pinkL);
    }
    // Corps translucide ovale
    ell(ctx, 0, -10, 26, 16, 'rgba(242,168,184,.8)');
    ell(ctx, 0, -9, 20, 12, 'rgba(251,208,218,.8)');
    ell(ctx, -6, -18, 14, 7, 'rgba(255,240,245,.35)', -0.1);
    // Organes internes doux visibles
    ell(ctx, -6, -8, 9, 5, 'rgba(255,190,170,.4)');
    ell(ctx, 6, -7, 7, 4, 'rgba(200,140,210,.3)');
    // Petits tubercules roses sur le dos
    ell(ctx, -12, -21, 3.4, 4.4, pinkD, -0.2);
    ell(ctx, 0, -24, 3.2, 4.4, pinkD, 0);
    ell(ctx, 11, -21, 3, 4, pinkD, 0.2);

    // Longues antennes en forme de nez
    ctx.strokeStyle = pinkD;
    ctx.lineWidth = 4.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(20, -12);
    ctx.quadraticCurveTo(32, -18, 34, -6 + Math.sin(t * 2.4) * 2);
    ctx.moveTo(18, -8);
    ctx.quadraticCurveTo(30, -4, 32, 3 + Math.sin(t * 2.4 + 1) * 2);
    ctx.stroke();
    ell(ctx, 34, -6 + Math.sin(t * 2.4) * 2, 3.4, 2.6, pinkL);
    ell(ctx, 32, 3 + Math.sin(t * 2.4 + 1) * 2, 3, 2.4, pinkL);

    // Petits yeux et sourire
    ell(ctx, 12, -18, 3.8, 4, '#f7f4ec');
    ell(ctx, 18, -16, 3.4, 3.6, '#f7f4ec');
    ell(ctx, 12.4, -17.6, 2, 2.2, '#2b2140');
    ell(ctx, 18.4, -15.6, 1.8, 2, '#2b2140');
    ell(ctx, 11.6, -18.6, 0.7, 0.7, '#fff');
    ell(ctx, 17.6, -16.6, 0.7, 0.7, '#fff');
    ell(ctx, 20, -11, 3.4, 2, 'rgba(255,180,200,.5)');
    // Lueur douce
    ell(ctx, -2, -2, 22, 4, 'rgba(255,190,210,' + (0.15 + glowP * 0.15).toFixed(2) + ')');
    ctx.restore();
  };

  SC.draw.barreleye = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.8) * 1.0 * mood;
    var wag = Math.sin(t * 4.0 + 0.3) * 0.2 * mood;
    var look = Math.sin(t * 1.4) * 1.4 * mood;
    var dark = '#2f3a4a', darkD = '#1f2834', darkL = '#4f5f72', green = '#8fd86a';

    // Queue
    ctx.save();
    ctx.translate(-22, -23);
    ctx.rotate(wag);
    ell(ctx, -8, 0, 9, 7, darkD, 0.1);
    ctx.restore();
    // Nageoires
    ell(ctx, 0, -38 + bob, 9, 5, darkD, -0.2);
    ell(ctx, 4, -11 + bob, 8, 4.4, darkD, 0.35);

    // Corps sombre
    ell(ctx, -2, -24 + bob, 22, 14, dark);
    ell(ctx, -2, -21 + bob, 17, 9, darkL);
    ell(ctx, -6, -31 + bob, 15, 8, darkD);
    // Ecailles
    ctx.strokeStyle = 'rgba(25,35,50,.5)';
    ctx.lineWidth = 1.4;
    for (var i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.arc(-12 + i * 6, -23 + bob, 3.4, 0.2, Math.PI - 0.2);
      ctx.stroke();
    }

    // Tete vitree transparente
    var hx = 16, hy = -28 + bob;
    ell(ctx, hx, hy, 15, 14, 'rgba(180,225,235,.35)');
    ell(ctx, hx - 1, hy - 4, 10, 8, 'rgba(230,250,255,.3)');
    ctx.strokeStyle = 'rgba(200,245,255,.55)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(hx, hy, 14, Math.PI * 1.1, Math.PI * 1.7);
    ctx.stroke();
    // Yeux tubulaires verts a l'interieur
    ell(ctx, hx - 5, hy - 2, 6.4, 7.4, '#3f6a3a');
    ell(ctx, hx + 5, hy - 2, 6.4, 7.4, '#3f6a3a');
    ell(ctx, hx - 5 + look * 0.4, hy - 3, 4.4, 5.4, green);
    ell(ctx, hx + 5 + look * 0.4, hy - 3, 4.4, 5.4, green);
    ell(ctx, hx - 5 + look * 0.4, hy - 3, 2.2, 2.8, '#1c2a18');
    ell(ctx, hx + 5 + look * 0.4, hy - 3, 2.2, 2.8, '#1c2a18');
    ell(ctx, hx - 5.8 + look * 0.4, hy - 4.6, 0.9, 0.9, '#fff');
    ell(ctx, hx + 4.2 + look * 0.4, hy - 4.6, 0.9, 0.9, '#fff');
    // Petite bouche
    ctx.strokeStyle = '#9fb8c0';
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx + 5, hy + 8);
    ctx.quadraticCurveTo(hx + 10, hy + 10, hx + 14, hy + 5);
    ctx.stroke();
    // Museau sombre sous la bulle
    ell(ctx, hx + 8, hy + 7, 6, 4.4, dark);
    ell(ctx, hx + 13, hy + 5, 2.4, 2, '#e8c0d0');
    // Reflet de la bulle
    ell(ctx, hx - 7, hy - 9, 5, 2.4, 'rgba(255,255,255,.55)', -0.4);
    ctx.restore();
  };

  SC.draw.yeticrab = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.8) * 0.9 * mood;
    var wave = Math.sin(t * 2.2 + 0.4) * 0.18 * mood;
    var cream = '#f2ece0', creamD = '#d3c9b8', creamL = '#fffdf6', dark = '#3a2e28', pink = '#e8a8a8';

    ctx.save();
    ctx.translate(0, -4 + bob);
    // Pattes
    ctx.strokeStyle = creamD;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    for (var s = -1; s <= 1; s += 2) {
      for (var i = 0; i < 3; i++) {
        var bx = s * 12;
        var by = -8 + i * 3;
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.quadraticCurveTo(bx + s * (10 + i * 2), by - 4, bx + s * (14 + i * 2), by + 4);
        ctx.lineTo(bx + s * (16 + i * 2), 2);
        ctx.stroke();
        ell(ctx, bx + s * (16 + i * 2), 2, 2.6, 1.8, creamD);
      }
    }
    // Corps duveteux
    ell(ctx, 0, -16, 19, 13, cream);
    ell(ctx, 0, -19, 15, 8, creamL);
    ell(ctx, 0, -11, 13, 6, creamD);
    // Petits poils du corps
    ctx.strokeStyle = creamL;
    ctx.lineWidth = 2;
    for (var h = 0; h < 6; h++) {
      ctx.beginPath();
      ctx.moveTo(-14 + h * 5.6, -24);
      ctx.lineTo(-15 + h * 5.6, -29);
      ctx.stroke();
    }
    // Grandes pinces poilues
    var drawClaw = function (side, ang) {
      ctx.save();
      ctx.translate(side * 20, -18);
      ctx.rotate(side * (-0.4 - ang));
      // Bras
      ctx.strokeStyle = creamD;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(side * 10, -10);
      ctx.stroke();
      // Pince velue
      ell(ctx, side * 15, -15, 9, 7, cream, side * 0.3);
      ell(ctx, side * 18, -18, 6, 4, creamL, side * 0.4);
      ctx.fillStyle = creamD;
      ctx.beginPath();
      ctx.moveTo(side * 20, -16);
      ctx.lineTo(side * 28, -18);
      ctx.lineTo(side * 22, -10);
      ctx.closePath();
      ctx.fill();
      // Poils soyeux
      ctx.strokeStyle = creamL;
      ctx.lineWidth = 1.8;
      for (var p = 0; p < 4; p++) {
        ctx.beginPath();
        ctx.moveTo(side * (10 + p * 2.4), -18 - p * 1.2);
        ctx.lineTo(side * (6 + p * 2.4), -24 - p * 1.2);
        ctx.stroke();
      }
      ctx.restore();
    };
    drawClaw(-1, wave);
    drawClaw(1, -wave);

    // Yeux sur petites tiges
    line(ctx, -5, -24, -6, -31, creamD, 2.4);
    line(ctx, 5, -24, 6, -31, creamD, 2.4);
    ell(ctx, -6, -33, 3.6, 3.8, '#f7f4ec');
    ell(ctx, 6, -33, 3.6, 3.8, '#f7f4ec');
    ell(ctx, -5.6, -32.6, 1.8, 2, dark);
    ell(ctx, 6.4, -32.6, 1.8, 2, dark);
    ell(ctx, -6.2, -33.4, 0.7, 0.7, '#fff');
    ell(ctx, 5.8, -33.4, 0.7, 0.7, '#fff');
    ell(ctx, -10, -14, 3, 2, pink);
    ell(ctx, 10, -14, 3, 2, pink);
    ctx.strokeStyle = '#5a4a40';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, -13, 4.4, 0.25, Math.PI - 0.25);
    ctx.stroke();
    ctx.restore();
  };

  SC.draw.blobfish = function (ctx, t, mood) {
    var jiggle = Math.sin(t * 2.2) * 1.6 * mood;
    var blob = '#e8a8b0', blobD = '#c98692', blobL = '#f7c8ce', pink = '#f29ab0', dark = '#3a2c30';

    ctx.save();
    ctx.translate(0, -4);
    // Corps flasque qui tremblote
    ctx.beginPath();
    ctx.moveTo(-30, -8);
    ctx.bezierCurveTo(-34, -30, -18 - jiggle, -48, 2, -44);
    ctx.bezierCurveTo(20, -42, 30, -30, 28, -12);
    ctx.bezierCurveTo(30, -2, 18 + jiggle, 0, 6, -2);
    ctx.bezierCurveTo(-8, 1, -26, 2, -30, -8);
    ctx.closePath();
    ctx.fillStyle = blob;
    ctx.fill();
    ell(ctx, -2, -24, 20, 15, blobL);
    ell(ctx, -10, -32, 12, 8, 'rgba(255,240,242,.4)', -0.2);
    // Pli du ventre
    ell(ctx, 2, -12, 18, 7 + jiggle * 0.4, blobD);
    // Petites nageoires
    ell(ctx, -32, -16, 7, 4.4, blobD, -0.3);
    ell(ctx, 25, -8, 6, 3.8, blobD, 0.3);

    // Gros nez tombant
    ell(ctx, 8, -22, 9, 10, pink, 0.1);
    ell(ctx, 10, -18 + jiggle * 0.3, 7, 5, '#f7b8c8');
    ell(ctx, 12, -13, 2.4, 1.6, blobD);

    // Yeux espaces et mignons
    ell(ctx, -10, -28, 4.8, 5, '#f7f4ec');
    ell(ctx, 20, -28, 4.4, 4.8, '#f7f4ec');
    ell(ctx, -9.4, -27.6, 2.4, 2.6, dark);
    ell(ctx, 19.4, -27.6, 2.2, 2.4, dark);
    ell(ctx, -10.2, -28.8, 0.8, 0.8, '#fff');
    ell(ctx, 18.6, -28.8, 0.8, 0.8, '#fff');
    // Sourcils tristounets mais craquants
    ctx.strokeStyle = blobD;
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-14, -35);
    ctx.quadraticCurveTo(-10, -37, -6, -34);
    ctx.moveTo(16, -34);
    ctx.quadraticCurveTo(20, -37, 24, -35);
    ctx.stroke();
    // Grande bouche tombante
    ctx.strokeStyle = '#8a4a54';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-8, -12);
    ctx.quadraticCurveTo(4, -4, 20, -10);
    ctx.stroke();
    ell(ctx, -14, -20, 4.4, 2.6, 'rgba(255,180,190,.45)');
    ell(ctx, 24, -18, 3.4, 2.2, 'rgba(255,180,190,.45)');
    // Petites taches
    ell(ctx, -18, -34, 2.2, 1.8, blobD, 0.3);
    ell(ctx, 4, -40, 2.4, 1.8, blobD, -0.2);
    ctx.restore();
  };
})(window.SC);
