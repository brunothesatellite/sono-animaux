(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.spermwhale = function (ctx, t, mood) {
    var bob = Math.sin(t * 0.9) * 1.6 * mood;
    var fluke = Math.sin(t * 1.4) * 0.14 * mood;
    var flipper = Math.sin(t * 1.6 + 0.4) * 0.1 * mood;
    var grey = '#6f6a78', greyD = '#514c5c', greyL = '#928c9c', belly = '#b8b2bc', dark = '#1f1a26';

    // Grande queue en eventail
    ctx.save();
    ctx.translate(-72, -44 + bob);
    ctx.rotate(fluke);
    ctx.fillStyle = greyD;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-20, -28, -40, -30);
    ctx.quadraticCurveTo(-26, -6, -32, 2);
    ctx.quadraticCurveTo(-18, 24, -38, 30);
    ctx.quadraticCurveTo(-14, 16, 0, 0);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -16, -4, 14, 4, grey, 0.45);
    ctx.restore();

    // Bosse dorsale
    ctx.fillStyle = greyD;
    ctx.beginPath();
    ctx.moveTo(-34, -68 + bob);
    ctx.quadraticCurveTo(-22, -80 + bob, -10, -68 + bob);
    ctx.closePath();
    ctx.fill();

    // Corps massif qui s'affine vers la queue
    ell(ctx, -8, -46 + bob, 72, 34, grey);
    ell(ctx, -8, -38 + bob, 60, 20, belly);
    ell(ctx, -14, -58 + bob, 54, 18, greyL);
    // Plis de peau sur le dos
    ctx.strokeStyle = 'rgba(50,44,62,.4)';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    for (var i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(-10 + i * 12, -58 + bob);
      ctx.quadraticCurveTo(-4 + i * 12, -46 + bob, -10 + i * 12, -32 + bob);
      ctx.stroke();
    }

    // Grande nageoire pectorale
    ctx.save();
    ctx.translate(18, -30 + bob);
    ctx.rotate(0.32 + flipper);
    ell(ctx, 24, 0, 30, 8, greyD, 0.1);
    ell(ctx, 28, 2, 22, 4.4, grey, 0.1);
    ctx.restore();

    // Grosse tete carree
    var hx = 48, hy = -48 + bob;
    ell(ctx, hx, hy, 42, 34, grey);
    ell(ctx, hx + 4, hy + 4, 34, 27, greyL);
    ell(ctx, hx + 8, hy - 8, 30, 21, '#a09aa8');
    // Front carre
    ctx.fillStyle = greyL;
    ctx.beginPath();
    ctx.moveTo(hx + 22, hy - 32);
    ctx.quadraticCurveTo(hx + 44, hy - 26, hx + 44, hy + 2);
    ctx.quadraticCurveTo(hx + 42, hy + 18, hx + 22, hy + 24);
    ctx.quadraticCurveTo(hx + 30, hy - 4, hx + 22, hy - 32);
    ctx.closePath();
    ctx.fill();
    // Ride du front
    ctx.strokeStyle = 'rgba(60,54,74,.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(hx + 16, hy - 26);
    ctx.quadraticCurveTo(hx + 28, hy - 10, hx + 28, hy + 8);
    ctx.stroke();

    // Petite machoire inferieure et dents
    ctx.fillStyle = greyD;
    ctx.beginPath();
    ctx.moveTo(hx + 4, hy + 22);
    ctx.quadraticCurveTo(hx + 34, hy + 24, hx + 46, hy + 16);
    ctx.quadraticCurveTo(hx + 30, hy + 30, hx + 2, hy + 28);
    ctx.closePath();
    ctx.fill();
    for (var d = 0; d < 6; d++) {
      ell(ctx, hx + 14 + d * 5, hy + 24 + (d % 2) * 1.5, 2.2, 3.2, '#f2ead8', 0.05);
    }
    // Event
    ell(ctx, hx + 4, hy - 33, 7, 3, greyD);
    // Oeil minuscule mais expressif
    ell(ctx, hx + 24, hy + 2, 4.6, 4.8, '#f2ead8');
    ell(ctx, hx + 24.6, hy + 2, 2.4, 2.8, dark);
    ell(ctx, hx + 23.6, hy + 0.8, 0.9, 0.9, '#fff');
    ell(ctx, hx + 28, hy + 12, 5, 2.6, 'rgba(220,160,180,.25)');
    // Sourire doux
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(hx + 26, hy + 15);
    ctx.quadraticCurveTo(hx + 34, hy + 19, hx + 41, hy + 12);
    ctx.stroke();
    // Cicatrices claires (souvenirs de calmars)
    ell(ctx, hx - 8, hy - 14, 5, 1.2, 'rgba(220,215,230,.35)', 0.4);
    ell(ctx, hx - 2, hy - 18, 4, 1, 'rgba(220,215,230,.3)', 0.5);
    ell(ctx, hx - 14, hy - 6, 3.4, 1, 'rgba(220,215,230,.25)', 0.3);
    // Reflet
    ell(ctx, hx - 10, hy - 26, 18, 3, 'rgba(220,230,245,.2)', -0.05);
  };
})(window.SC);
