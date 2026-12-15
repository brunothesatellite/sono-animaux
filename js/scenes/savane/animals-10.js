(function (SC) {
  'use strict';
  var ell = SC.ell, rr = SC.rr, eye = SC.eye;

  SC.draw.chimp = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.4) * 1.1 * mood;
    var fur = '#3b302a';
    var furL = '#52433a';
    var face = '#c9a58e';
    var faceD = '#a8836c';

    var arm = function (x, col) {
      rr(ctx, x - 6.5, -58 + bob, 13, 52 - bob, 6, col);
      ell(ctx, x + 2, -4 + bob, 9, 4.5, '#2a221d');
    };
    arm(16, fur);
    arm(29, furL);

    var leg = function (x, col) {
      rr(ctx, x - 7, -32 + bob, 14, 32 - bob, 6, col);
      ell(ctx, x - 1, -4 + bob, 9, 4.5, '#2a221d');
    };
    leg(-22, '#322923');
    leg(-6, fur);

    ell(ctx, 0, -54 + bob, 30, 26, fur);
    ell(ctx, 10, -70 + bob, 22, 18, fur);
    ell(ctx, 4, -44 + bob, 18, 12, furL);

    var hx = 36, hy = -82 + bob;
    for (var i = 0; i < 7; i++) {
      var a = -0.9 + i * 0.3;
      ell(ctx, hx - 4 + Math.cos(a) * 17, hy - 2 + Math.sin(a) * 17, 9, 9, i % 2 ? fur : furL);
    }
    ell(ctx, hx, hy, 21, 21, fur);
    ell(ctx, hx - 15, hy + 1, 8, 9, fur);
    ell(ctx, hx - 15, hy + 1, 4.5, 5.5, face);
    ell(ctx, hx + 5, hy + 2, 13, 15, face);
    ell(ctx, hx + 12, hy + 9, 11, 9, faceD);
    ell(ctx, hx + 16, hy + 7, 2.3, 1.8, '#3b2a22');
    ell(ctx, hx + 10, hy + 8, 1.9, 1.5, '#3b2a22');

    ctx.strokeStyle = '#5b463c';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx + 1, hy - 4);
    ctx.quadraticCurveTo(hx + 8, hy - 8, hx + 15, hy - 4);
    ctx.stroke();

    eye(ctx, hx + 5, hy - 1, 2.3);
    eye(ctx, hx + 13, hy - 1, 2.1);

    ell(ctx, hx + 19, hy + 12, 6, 5, faceD);
    ctx.strokeStyle = '#6f5a4a';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(hx + 8, hy + 15);
    ctx.quadraticCurveTo(hx + 14, hy + 19, hx + 22, hy + 15);
    ctx.stroke();

    ell(ctx, hx - 2, hy - 21, 7, 5, fur, -0.3);
  };

  SC.draw.pangolin = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.3) * 0.9 * mood;
    var base = '#a98757';
    var scale1 = '#b89663';
    var scale2 = '#8e6f45';
    var dark = '#5b432a';

    ctx.fillStyle = base;
    ctx.beginPath();
    ctx.moveTo(-24, -28 + bob);
    ctx.quadraticCurveTo(-52, -34 + bob, -74, -14 + bob + Math.sin(t * 1.8) * 2);
    ctx.quadraticCurveTo(-66, -6 + bob, -56, -8 + bob);
    ctx.quadraticCurveTo(-40, -12 + bob, -24, -12 + bob);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = dark;
    ctx.lineWidth = 2;
    for (var ti = 0; ti < 5; ti++) {
      var tx = -36 - ti * 8;
      ctx.beginPath();
      ctx.arc(tx, -20 + bob - ti * 0.6, 4.5, 0.2, 2.4);
      ctx.stroke();
    }

    var leg = function (x, col) {
      rr(ctx, x - 4.5, -18 + bob, 9, 18 - bob, 4, col);
      ell(ctx, x, -2 + bob, 5.5, 2.5, dark);
    };
    leg(-18, '#75573f');
    leg(-6, base);
    leg(14, '#75573f');
    leg(24, base);

    ctx.save();
    ctx.beginPath();
    ctx.ellipse(0, -28 + bob, 33, 19, 0, 0, Math.PI * 2);
    ctx.clip();
    ell(ctx, 0, -28 + bob, 37, 23, base);
    for (var r = 0; r < 4; r++) {
      for (var c = -4; c <= 4; c++) {
        var sx = c * 9 + (r % 2 ? 4 : 0);
        var sy = -16 - r * 8 + bob;
        ell(ctx, sx, sy, 5.8, 4.8, (r + c) % 2 ? scale1 : scale2);
        ctx.strokeStyle = 'rgba(70,50,28,.35)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(sx, sy + 1, 5.2, 0.15 * Math.PI, 0.85 * Math.PI);
        ctx.stroke();
      }
    }
    ctx.restore();

    var hx = 36, hy = -24 + bob;
    ell(ctx, hx, hy, 12, 9, scale1);
    ell(ctx, hx + 11, hy + 3, 8, 5, '#c9ad82');
    ell(ctx, hx + 17, hy + 2, 2, 1.6, dark);
    ell(ctx, hx - 4, hy - 7, 3.5, 4, scale2, -0.3);
    eye(ctx, hx + 3, hy - 2, 1.9);

    ctx.strokeStyle = '#e8dcc2';
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(30, -6 + bob);
    ctx.quadraticCurveTo(38, -5 + bob, 42, -10 + bob);
    ctx.stroke();
  };

  SC.draw.eagle = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.1) * 1.0 * mood;
    var brown = '#6f4a2f';
    var brownD = '#5a3f2a';
    var white = '#f4efe4';
    var yellow = '#e8b13a';

    ctx.strokeStyle = yellow;
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-6, -18 + bob);
    ctx.lineTo(-6, -4);
    ctx.lineTo(-13, -1);
    ctx.moveTo(-6, -4);
    ctx.lineTo(1, -1);
    ctx.moveTo(8, -18 + bob);
    ctx.lineTo(8, -4);
    ctx.lineTo(2, -1);
    ctx.moveTo(8, -4);
    ctx.lineTo(15, -1);
    ctx.stroke();

    ell(ctx, -22, -34 + bob, 17, 7, brownD, 0.35);
    ell(ctx, -32, -29 + bob, 6, 4, white, 0.35);

    ell(ctx, 0, -48 + bob, 24, 24, brown);
    ell(ctx, 6, -44 + bob, 14, 17, white);
    ell(ctx, -2, -50 + bob, 20, 16, brownD);

    ctx.strokeStyle = 'rgba(40,28,18,.4)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-14, -46 + bob);
    ctx.quadraticCurveTo(-2, -52 + bob, 10, -48 + bob);
    ctx.moveTo(-12, -38 + bob);
    ctx.quadraticCurveTo(0, -44 + bob, 12, -40 + bob);
    ctx.stroke();

    var hx = 20, hy = -76 + bob;
    ell(ctx, hx, hy, 13, 12, white);
    ctx.fillStyle = yellow;
    ctx.beginPath();
    ctx.moveTo(hx + 9, hy - 4);
    ctx.quadraticCurveTo(hx + 24, hy - 2, hx + 26, hy + 5);
    ctx.quadraticCurveTo(hx + 26, hy + 12, hx + 20, hy + 13);
    ctx.quadraticCurveTo(hx + 21, hy + 6, hx + 9, hy + 3);
    ctx.closePath();
    ctx.fill();
    ell(ctx, hx + 24, hy + 7, 1.6, 2.2, '#b98526', 0.3);
    eye(ctx, hx + 3, hy - 2, 2.2);
    ctx.strokeStyle = brownD;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(hx - 2, hy - 6);
    ctx.lineTo(hx + 8, hy - 5);
    ctx.stroke();
  };
})(window.SC);
