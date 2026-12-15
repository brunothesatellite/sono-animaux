(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.vautour = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.8) * 1.2 * mood;
    var look = Math.sin(t * 1.2) * 0.12 * mood;
    var tawny = '#b08a5a', tawnyD = '#8a6a42', tawnyL = '#d8b482', cream = '#f2e6d0', pink = '#e8b8b0', dark = '#2f2418', beak = '#f2d08a', beakD = '#c9a45a', collar = '#fffaf0';

    ctx.save();
    ctx.translate(0, -30 + bob);
    // Queue courte
    ctx.save();
    ctx.translate(-16, 12);
    ctx.rotate(0.15);
    ell(ctx, -10, 0, 14, 7, tawnyD, 0.1);
    ell(ctx, -10, -2, 10, 4, tawny, 0.1);
    ctx.restore();
    // Corps
    ell(ctx, 0, 4, 24, 21, tawny);
    ell(ctx, 0, 8, 18, 15, tawnyL);
    ell(ctx, -2, -4, 18, 9, tawnyD, -0.1);
    // Aile repliee
    ell(ctx, -8, 4, 19, 12, tawnyD, 0.25);
    ell(ctx, -8, 2, 14, 6, tawny, 0.25);
    ctx.strokeStyle = 'rgba(70,50,30,.35)';
    ctx.lineWidth = 1.6;
    for (var i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(-18 + i * 6, 2 + i * 2);
      ctx.lineTo(-12 + i * 6, 14 + i * 1.4);
      ctx.stroke();
    }
    // Collerette de duvet blanc
    ell(ctx, 6, -14, 15, 8, collar, 0.2);
    ell(ctx, 2, -10, 12, 6, collar, 0.1);
    ctx.strokeStyle = 'rgba(190,180,160,.5)';
    ctx.lineWidth = 1.4;
    for (var f = 0; f < 5; f++) {
      ctx.beginPath();
      ctx.moveTo(-4 + f * 5, -10);
      ctx.lineTo(-6 + f * 5, -4);
      ctx.stroke();
    }
    // Tete et cou rose
    var hx = 18, hy = -24;
    ctx.strokeStyle = pink;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(8, -14);
    ctx.quadraticCurveTo(14, -20, 18, -24);
    ctx.stroke();
    ctx.save();
    ctx.translate(hx, hy);
    ctx.rotate(look);
    ell(ctx, 0, 0, 11, 10, pink);
    ell(ctx, -2, -3, 7, 5, 'rgba(255,230,220,.5)', -0.2);
    // Oeil perçant
    ell(ctx, 4, -2, 3.2, 3.4, '#f7f4ec');
    ell(ctx, 4.6, -2, 1.8, 2, dark);
    ell(ctx, 4, -3, 0.7, 0.7, '#fff');
    // Grand bec crochu jaune
    ctx.fillStyle = beak;
    ctx.beginPath();
    ctx.moveTo(8, -3);
    ctx.quadraticCurveTo(20, -4, 22, 4);
    ctx.quadraticCurveTo(18, 3, 16, 8);
    ctx.quadraticCurveTo(14, 4, 8, 4);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = beakD;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(10, 2);
    ctx.quadraticCurveTo(16, 2, 20, 3.4);
    ctx.stroke();
    ell(ctx, 13, -1, 4, 1.2, 'rgba(255,240,200,.5)', -0.2);
    ctx.restore();
    // Pattes puissantes
    ctx.strokeStyle = '#8a7a6a';
    ctx.lineWidth = 3.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-5, 24);
    ctx.lineTo(-5, 32);
    ctx.lineTo(-12, 34);
    ctx.moveTo(-5, 32);
    ctx.lineTo(2, 34);
    ctx.moveTo(7, 24);
    ctx.lineTo(7, 32);
    ctx.lineTo(0, 34);
    ctx.moveTo(7, 32);
    ctx.lineTo(14, 34);
    ctx.stroke();
    ctx.restore();
  };

  SC.draw.gypaete = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.8) * 1.2 * mood;
    var look = Math.sin(t * 1.3) * 0.12 * mood;
    var rusty = '#c97a4a', rustyD = '#9a5a32', rustyL = '#e8a46a', cream = '#f2e8d8', white = '#f7f4ec', black = '#2f2e38', grey = '#4f4e5c', yellow = '#f2c84a', red = '#d95a4a', dark = '#1f1c20';

    ctx.save();
    ctx.translate(0, -34 + bob);
    // Longue queue en coin noire
    ctx.save();
    ctx.translate(-14, 14);
    ctx.rotate(0.2);
    ctx.fillStyle = black;
    ctx.beginPath();
    ctx.moveTo(4, -4);
    ctx.quadraticCurveTo(-18, -6, -34, 2);
    ctx.quadraticCurveTo(-20, 10, -4, 6);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -14, 4, 12, 2.4, grey, 0.1);
    ctx.restore();
    // Corps roux
    ell(ctx, 0, 4, 25, 20, rusty);
    ell(ctx, 2, 8, 19, 14, rustyL);
    ell(ctx, -4, -4, 17, 8, rustyD, -0.15);
    // Ailes noires repliees (l'engine ajoute les ailes en vol)
    ell(ctx, -8, 6, 22, 12, black, 0.22);
    ell(ctx, -8, 4, 16, 6, grey, 0.22);
    ell(ctx, 10, 10, 14, 8, '#3f3e4a', 0.2);
    // Cou et tete blanches
    var hx = 19, hy = -25;
    ctx.strokeStyle = cream;
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(8, -15);
    ctx.quadraticCurveTo(14, -21, 19, -25);
    ctx.stroke();
    ctx.save();
    ctx.translate(hx, hy);
    ctx.rotate(look);
    ell(ctx, 0, 0, 11, 10, white);
    ell(ctx, -2, -3, 7, 5, '#fffdf8', -0.2);
    // Oeil jaune cerne de rouge
    ell(ctx, 3, -2, 3.6, 3.8, red);
    ell(ctx, 3.4, -2, 2.4, 2.6, yellow);
    ell(ctx, 3.6, -2, 1.3, 1.5, dark);
    ell(ctx, 3, -2.8, 0.6, 0.6, '#fff');
    // Bec crochu gris
    ctx.fillStyle = '#8a8a94';
    ctx.beginPath();
    ctx.moveTo(8, -3);
    ctx.quadraticCurveTo(19, -3, 21, 5);
    ctx.quadraticCurveTo(17, 3, 15, 8);
    ctx.quadraticCurveTo(13, 4, 8, 4);
    ctx.closePath();
    ctx.fill();
    // Favoris noirs (barbe de gypaete)
    ctx.fillStyle = black;
    ctx.beginPath();
    ctx.moveTo(8, 4);
    ctx.quadraticCurveTo(12, 12, 8, 19);
    ctx.quadraticCurveTo(5, 12, 4, 6);
    ctx.closePath();
    ctx.fill();
    ell(ctx, 12, -1, 4, 1.2, 'rgba(220,220,230,.5)', -0.2);
    ctx.restore();
    // Pattes grises
    ctx.strokeStyle = '#7a7a84';
    ctx.lineWidth = 3.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-5, 22);
    ctx.lineTo(-5, 30);
    ctx.lineTo(-12, 32);
    ctx.moveTo(-5, 30);
    ctx.lineTo(2, 32);
    ctx.moveTo(7, 22);
    ctx.lineTo(7, 30);
    ctx.lineTo(0, 32);
    ctx.moveTo(7, 30);
    ctx.lineTo(14, 32);
    ctx.stroke();
    ctx.restore();
  };

  SC.draw.aigle = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.0) * 1.0 * mood;
    var look = Math.sin(t * 1.4) * 0.14 * mood;
    var brown = '#6a5038', brownD = '#4f3a28', brownL = '#9a7a52', gold = '#d9a84a', goldL = '#f2c86a', cream = '#f2e8d0', yellow = '#f2c83a', yellowD = '#c9a02a', dark = '#1f1812', white = '#f7f4ec';

    ctx.save();
    ctx.translate(0, -32 + bob);
    // Queue blanche a bout sombre
    ctx.save();
    ctx.translate(-14, 12);
    ctx.rotate(0.18);
    ctx.fillStyle = cream;
    ctx.beginPath();
    ctx.moveTo(4, -5);
    ctx.quadraticCurveTo(-18, -6, -32, 0);
    ctx.quadraticCurveTo(-18, 9, -4, 6);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -30, 0, 6, 3.4, brownD, 0.1);
    ctx.restore();
    // Corps brun dore
    ell(ctx, 0, 4, 24, 20, brown);
    ell(ctx, 0, 8, 18, 14, brownL);
    ell(ctx, -2, -4, 17, 8, brownD, -0.1);
    // Aile repliee
    ell(ctx, -8, 4, 19, 12, brownD, 0.25);
    ell(ctx, -8, 2, 14, 6, brown, 0.25);
    ctx.strokeStyle = 'rgba(200,170,120,.35)';
    ctx.lineWidth = 1.6;
    for (var i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(-17 + i * 5.4, 2 + i * 2);
      ctx.lineTo(-12 + i * 5.4, 14 + i * 1.4);
      ctx.stroke();
    }
    // Nuque doree
    ell(ctx, 6, -14, 12, 7, goldL, 0.3);
    ell(ctx, 2, -12, 9, 5, gold, 0.2);
    // Tete
    var hx = 18, hy = -24;
    ctx.save();
    ctx.translate(hx, hy);
    ctx.rotate(look);
    ell(ctx, 0, 0, 13, 11, brownL);
    ell(ctx, -3, -4, 8, 5, goldL, -0.25);
    ell(ctx, 3, 2, 8, 6, cream);
    // Oeil dore perçant
    ell(ctx, 4, -2, 3.8, 4, '#f7f4ec');
    ell(ctx, 4.8, -2, 2.2, 2.4, yellow);
    ell(ctx, 5, -2, 1.3, 1.5, dark);
    ell(ctx, 4, -3.2, 0.7, 0.7, '#fff');
    // Sourcil charge
    ctx.strokeStyle = brownD;
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-1, -7);
    ctx.quadraticCurveTo(4, -9, 9, -6);
    ctx.stroke();
    // Bec crochu jaune vif
    ctx.fillStyle = yellow;
    ctx.beginPath();
    ctx.moveTo(9, -3);
    ctx.quadraticCurveTo(21, -4, 24, 4);
    ctx.quadraticCurveTo(19, 3, 16, 8);
    ctx.quadraticCurveTo(14, 4, 9, 4);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = yellowD;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(11, 2);
    ctx.quadraticCurveTo(17, 2, 21, 3.4);
    ctx.stroke();
    ell(ctx, 14, -1, 4.4, 1.2, 'rgba(255,250,210,.55)', -0.2);
    ctx.restore();
    // Serres jaunes
    ctx.strokeStyle = yellowD;
    ctx.lineWidth = 3.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-5, 23);
    ctx.lineTo(-5, 31);
    ctx.lineTo(-12, 33);
    ctx.moveTo(-5, 31);
    ctx.lineTo(2, 33);
    ctx.moveTo(7, 23);
    ctx.lineTo(7, 31);
    ctx.lineTo(0, 33);
    ctx.moveTo(7, 31);
    ctx.lineTo(14, 33);
    ctx.stroke();
    ell(ctx, -12, 33, 2.6, 1.6, dark);
    ell(ctx, 2, 33, 2.6, 1.6, dark);
    ctx.restore();
  };
})(window.SC);
