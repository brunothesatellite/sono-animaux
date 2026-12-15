(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.clown = function (ctx, t, mood) {
    var wag = Math.sin(t * 4.2 + 0.3) * 0.22 * mood;
    var fin = Math.sin(t * 3.0) * 0.12 * mood;
    var orange = '#f28a2e', orangeD = '#d96a1e', orangeL = '#f7a348', white = '#f7f4ec', dark = '#2f2824';

    // Queue arrondie
    ctx.save();
    ctx.translate(-22, -25);
    ctx.rotate(wag);
    ell(ctx, -10, 0, 12, 10, orange, 0.2);
    ell(ctx, -14, 0, 9, 6.4, orangeD);
    ctx.restore();

    // Nageoires
    ell(ctx, -2, -40, 9, 6, orangeD, -0.2 + fin);
    ell(ctx, 4, -12, 8, 5, orangeD, 0.4 - fin);
    ell(ctx, -4, -24, 8, 4.4, orangeL, 0.5 + fin);

    // Corps orange
    ell(ctx, 0, -25, 25, 15, orange);
    ell(ctx, -1, -20, 21, 9, orangeL);
    ell(ctx, 2, -30, 19, 8, orangeD);
    // Bandes blanches bordees de noir
    var bands = [-11, 3, 15];
    for (var i = 0; i < bands.length; i++) {
      var bx = bands[i];
      ctx.fillStyle = white;
      ctx.beginPath();
      ctx.moveTo(bx - 4, -39);
      ctx.quadraticCurveTo(bx + 3, -25, bx - 3, -11);
      ctx.lineTo(bx + 3, -11);
      ctx.quadraticCurveTo(bx + 9, -25, bx + 2, -39);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = dark;
      ctx.lineWidth = 1.8;
      ctx.stroke();
    }

    // Tete et yeux
    ell(ctx, 19, -25, 11, 11, orange);
    ell(ctx, 22, -22, 8, 7, orangeL);
    eye(ctx, 24, -27, 2.6);
    ell(ctx, 24.7, -27.8, 0.9, 0.9, '#fff');
    ell(ctx, 17, -22, 4, 2.4, 'rgba(230,140,110,.3)');
    ctx.strokeStyle = '#8a4a20';
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(26, -20, 3.4, 0.3, Math.PI - 0.3);
    ctx.stroke();
    // Reflet
    ell(ctx, -6, -34, 12, 2.4, 'rgba(255,245,220,.3)', -0.1);
  };

  SC.draw.tang = function (ctx, t, mood) {
    var wag = Math.sin(t * 4.6 + 0.5) * 0.24 * mood;
    var fin = Math.sin(t * 3.2) * 0.1 * mood;
    var blue = '#3f86d9', blueD = '#1f5fae', blueL = '#6fa8f0', yellow = '#f2c14a', dark = '#1f2a4a';

    // Petits compagnons du banc
    ell(ctx, -36, -36 + Math.sin(t * 1.8) * 3, 9, 4.4, 'rgba(63,134,217,.5)', -0.15);
    ctx.beginPath();
    ctx.moveTo(-45, -36 + Math.sin(t * 1.8) * 3);
    ctx.lineTo(-53, -42 + Math.sin(t * 1.8) * 3);
    ctx.lineTo(-53, -30 + Math.sin(t * 1.8) * 3);
    ctx.closePath();
    ctx.fillStyle = 'rgba(63,134,217,.5)';
    ctx.fill();
    ell(ctx, -28, -14 + Math.sin(t * 1.5 + 1) * 3, 8, 4, 'rgba(63,134,217,.4)', 0.15);

    // Queue jaune
    ctx.save();
    ctx.translate(-24, -23);
    ctx.rotate(wag);
    ctx.fillStyle = yellow;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-20, -12);
    ctx.quadraticCurveTo(-14, 0, -20, 12);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -10, -1, 8, 4, '#f7d977', 0.2);
    ctx.restore();

    // Nageoires jaunes
    ell(ctx, 4, -38, 10, 4.4, yellow, -0.15 + fin);
    ell(ctx, 2, -10, 9, 4, '#f7d977', 0.35 - fin);
    ell(ctx, 4, -20, 9, 4.4, yellow, 0.6 + fin);

    // Corps bleu ovale
    ell(ctx, 0, -24, 27, 16, blue);
    ell(ctx, 0, -19, 22, 9, blueL);
    ell(ctx, 0, -29, 21, 9, blueD);
    // Dessin noir du chirurgien
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(-6, -38);
    ctx.quadraticCurveTo(8, -36, 14, -28);
    ctx.quadraticCurveTo(4, -31, -4, -30);
    ctx.quadraticCurveTo(-2, -34, -6, -38);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -15, -20, 4.4, 2.4, '#f2c14a', 0.4);

    // Tete
    ell(ctx, 20, -24, 11, 10.4, blue);
    ell(ctx, 23, -21, 8, 6.4, blueL);
    eye(ctx, 24, -26, 2.6);
    ell(ctx, 24.7, -26.8, 0.9, 0.9, '#fff');
    ctx.strokeStyle = '#163f78';
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(26, -20, 3.2, 0.3, Math.PI - 0.3);
    ctx.stroke();
    ell(ctx, -6, -35, 13, 2.4, 'rgba(220,240,255,.3)', -0.08);
  };

  SC.draw.crab = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.0) * 0.9 * mood;
    var claw = Math.sin(t * 2.6 + 0.4) * 0.2 * mood;
    var red = '#e05a3a', redD = '#c4452a', redL = '#f28a66', dark = '#2f1c16';

    // Pattes
    ctx.strokeStyle = redD;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    for (var s = -1; s <= 1; s += 2) {
      for (var i = 0; i < 3; i++) {
        var bx = s * 13;
        var by = -10 + i * 3 + bob;
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.quadraticCurveTo(bx + s * (12 + i * 2), by - 6, bx + s * (16 + i * 2), by + 4);
        ctx.lineTo(bx + s * (18 + i * 2), 0);
        ctx.stroke();
      }
    }

    // Corps arrondi
    ell(ctx, 0, -16 + bob, 21, 13, red);
    ell(ctx, 0, -13 + bob, 16, 8, redL);
    ell(ctx, 0, -22 + bob, 15, 7, redD);
    ell(ctx, -6, -20 + bob, 6, 3, 'rgba(255,220,200,.3)', -0.2);

    // Pinces dressees
    var drawClaw = function (side, ang) {
      ctx.save();
      ctx.translate(side * 20, -20 + bob);
      ctx.rotate(side * (-0.5 - ang));
      ctx.strokeStyle = red;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(side * 8, -12);
      ctx.stroke();
      ell(ctx, side * 12, -17, 9, 7, red, side * 0.3);
      ell(ctx, side * 15, -21, 6, 3.4, redL, side * 0.5);
      ctx.fillStyle = redD;
      ctx.beginPath();
      ctx.moveTo(side * 17, -20);
      ctx.lineTo(side * 25, -22);
      ctx.lineTo(side * 19, -14);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };
    drawClaw(-1, claw);
    drawClaw(1, -claw);

    // Yeux sur tiges
    line(ctx, -6, -25 + bob, -8, -33 + bob, redD, 3);
    line(ctx, 6, -25 + bob, 8, -33 + bob, redD, 3);
    ell(ctx, -8, -36 + bob, 5, 5, '#f7f4ec');
    ell(ctx, 8, -36 + bob, 5, 5, '#f7f4ec');
    ell(ctx, -7.4, -35.6 + bob, 2.4, 2.6, dark);
    ell(ctx, 8.6, -35.6 + bob, 2.4, 2.6, dark);
    ell(ctx, -8.2, -36.8 + bob, 0.8, 0.8, '#fff');
    ell(ctx, 7.8, -36.8 + bob, 0.8, 0.8, '#fff');
    // Sourire
    ctx.strokeStyle = '#7a2f20';
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, -13 + bob, 5, 0.25, Math.PI - 0.25);
    ctx.stroke();
  };

  SC.draw.butterfly = function (ctx, t, mood) {
    var wag = Math.sin(t * 4.2) * 0.2 * mood;
    var fin = Math.sin(t * 3.0) * 0.1 * mood;
    var yellow = '#f2c94a', white = '#f7f4ec', dark = '#2f3440', orange = '#f2a03a';

    // Queue
    ctx.save();
    ctx.translate(-22, -24);
    ctx.rotate(wag);
    ell(ctx, -9, 0, 10, 9, yellow, 0.15);
    ctx.restore();

    // Nageoires haute et basse
    ell(ctx, -2, -42, 13, 9, yellow, -0.2 + fin);
    ell(ctx, 1, -43, 8, 5, '#f7d977', -0.2 + fin);
    ell(ctx, -2, -8, 10, 6, yellow, 0.35 - fin);

    // Corps clair
    ell(ctx, 0, -25, 27, 18, white);
    ell(ctx, 0, -21, 22, 10, '#eef2f0');
    ell(ctx, -2, -30, 20, 10, yellow);
    // Grande bande noire verticale sur l'oeil
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(7, -42);
    ctx.quadraticCurveTo(12, -25, 7, -8);
    ctx.lineTo(13, -9);
    ctx.quadraticCurveTo(18, -25, 13, -41);
    ctx.closePath();
    ctx.fill();
    // Bande sombre arriere
    ctx.fillStyle = 'rgba(47,52,64,.55)';
    ctx.beginPath();
    ctx.moveTo(-12, -42);
    ctx.quadraticCurveTo(-8, -25, -12, -8);
    ctx.lineTo(-8, -9);
    ctx.quadraticCurveTo(-4, -25, -8, -41);
    ctx.closePath();
    ctx.fill();
    // Points orange
    ell(ctx, 2, -32, 2.4, 2.4, orange);
    ell(ctx, 1, -24, 2, 2, orange);
    ell(ctx, 0, -16, 2.2, 2.2, orange);

    // Tete pointue
    ell(ctx, 20, -25, 12, 11, white);
    ell(ctx, 23, -27, 9, 8, yellow);
    ell(ctx, 31, -24, 6, 4, yellow, 0.15);
    eye(ctx, 24, -27, 2.4);
    ell(ctx, 24.6, -27.8, 0.8, 0.8, '#fff');
    ell(ctx, 21, -22, 3.6, 2.2, 'rgba(230,160,120,.25)');
    ell(ctx, -6, -34, 12, 2.4, 'rgba(255,255,255,.25)', -0.1);
  };

  SC.draw.turtle = function (ctx, t, mood) {
    var flap = Math.sin(t * 1.7) * 0.25 * mood;
    var head = Math.sin(t * 1.1 + 0.3) * 1.2 * mood;
    var shell = '#5f8a5a', shellD = '#3f6a44', shellL = '#8fb07a', skin = '#8aa86a', skinD = '#6f8a52';

    // Nageoires arriere
    ell(ctx, -28, -14, 12, 5, skinD, -0.4 + flap * 0.5);
    ell(ctx, -26, -32, 11, 4.6, skin, -0.5 - flap * 0.4);

    // Grande nageoire avant
    ctx.save();
    ctx.translate(14, -20);
    ctx.rotate(-0.45 + flap);
    ell(ctx, 18, 0, 22, 8, skin, 0.15);
    ell(ctx, 26, 0, 11, 4, skinD, 0.15);
    ctx.restore();
    ctx.save();
    ctx.translate(10, -38);
    ctx.rotate(0.3 - flap);
    ell(ctx, 14, 0, 16, 6, skinD, -0.15);
    ctx.restore();

    // Queue
    ell(ctx, -38, -24, 8, 4, skinD, 0.1);

    // Carapace
    ell(ctx, -6, -24, 29, 21, shellD);
    ell(ctx, -6, -24, 26, 18, shell);
    ell(ctx, -10, -28, 17, 10, shellL);
    // Ecailles
    ctx.strokeStyle = 'rgba(40,75,45,.55)';
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-18, -34);
    ctx.lineTo(-14, -24);
    ctx.lineTo(-22, -14);
    ctx.moveTo(-6, -42);
    ctx.lineTo(-4, -26);
    ctx.lineTo(6, -16);
    ctx.moveTo(8, -38);
    ctx.lineTo(8, -26);
    ctx.moveTo(-14, -24);
    ctx.lineTo(8, -26);
    ctx.stroke();
    ell(ctx, -18, -30, 6, 3, 'rgba(230,250,210,.28)', -0.3);
    // Bord de carapace
    ctx.strokeStyle = '#2f5a3a';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.ellipse(-6, -24, 27, 19, 0, 0.15, Math.PI - 0.15);
    ctx.stroke();

    // Tete
    var hx = 26, hy = -28 + head;
    ctx.strokeStyle = skin;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(17, -26);
    ctx.lineTo(hx - 4, hy + 2);
    ctx.stroke();
    ell(ctx, hx, hy, 12, 10, skin);
    ell(ctx, hx + 5, hy + 2, 8, 6.4, '#a8c088');
    ell(ctx, hx + 11, hy + 2, 2, 1.6, '#3f5a34');
    eye(ctx, hx + 3, hy - 2, 2.5);
    ell(ctx, hx + 3.6, hy - 2.8, 0.8, 0.8, '#fff');
    ell(ctx, hx + 4, hy + 5, 4, 2.4, 'rgba(220,170,130,.25)');
    // Petites rides
    ctx.strokeStyle = 'rgba(220,248,255,.28)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-44, -14);
    ctx.quadraticCurveTo(-28, -11, -12, -14);
    ctx.moveTo(18, -12);
    ctx.quadraticCurveTo(32, -9, 46, -13);
    ctx.stroke();
  };
})(window.SC);
