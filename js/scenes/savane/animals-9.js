(function (SC) {
  'use strict';
  var ell = SC.ell, rr = SC.rr, eye = SC.eye;

  SC.draw.porcupine = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.7) * 1.0 * mood;
    var fur = '#8a6a4a';
    var furL = '#b59472';
    var quill = '#3b2d20';
    var quillL = '#e8dcc2';

    var leg = function (x, col) {
      rr(ctx, x - 4.5, -20 + bob, 9, 20 - bob, 4, col);
      rr(ctx, x - 4.5, -5 + bob, 9, 5, 2, '#2e2318');
    };
    leg(-24, '#75573f');
    leg(-12, fur);
    leg(14, '#75573f');
    leg(26, fur);

    ctx.strokeStyle = quill;
    ctx.lineWidth = 3.4;
    ctx.lineCap = 'round';
    var quills = [
      [-26, -52, -38, -70], [-16, -56, -24, -78], [-6, -58, -8, -82], [4, -58, 10, -80],
      [14, -56, 24, -76], [-22, -44, -40, -56], [-8, -50, -18, -70], [8, -50, 2, -72], [18, -46, 30, -62]
    ];
    for (var i = 0; i < quills.length; i++) {
      var q = quills[i];
      ctx.beginPath();
      ctx.moveTo(q[0], q[1] + bob);
      ctx.lineTo(q[2], q[3] + bob);
      ctx.stroke();
      ell(ctx, q[2], q[3] + bob, 2.2, 2.2, quillL);
    }

    ell(ctx, 0, -36 + bob, 32, 20, fur);
    ell(ctx, 2, -28 + bob, 24, 10, furL);
    ell(ctx, -22, -56 + bob, 12, 10, fur, 0.2);

    var hx = 30, hy = -35 + bob;
    ell(ctx, hx, hy, 13, 11, '#a98a66');
    ell(ctx, hx + 11, hy + 4, 7, 5.5, '#d9c2a0');
    ell(ctx, hx + 16, hy + 3, 2, 1.7, '#3b2a1c');
    ell(ctx, hx - 6, hy - 10, 4.5, 5, '#75573f', -0.3);
    eye(ctx, hx + 5, hy - 2, 2.2);
  };

  SC.draw.tortoise = function (ctx, t, mood) {
    var bob = Math.sin(t * 0.9) * 0.8 * mood;
    var shell = '#d9a94f';
    var shellD = '#b9862e';
    var skin = '#c9b27a';
    var dark = '#3b2a1c';

    ell(ctx, -26, -6 + bob, 9, 7, skin);
    ell(ctx, 20, -6 + bob, 9, 7, skin);
    ell(ctx, -30, -3 + bob, 7, 5, '#a9945f');

    var hx = 52, hy = -26 + bob;
    ell(ctx, hx - 12, hy + 6, 16, 8, skin);
    ell(ctx, hx, hy, 13, 9.5, skin);
    ell(ctx, hx + 8, hy + 2, 6, 4.5, '#ddc79a');
    ell(ctx, hx + 12, hy + 1, 1.9, 1.5, dark);
    ell(ctx, hx - 4, hy - 7, 5, 4, skin, -0.2);
    eye(ctx, hx + 3, hy - 2, 2.1);
    ctx.strokeStyle = '#8a6a45';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(hx + 11, hy + 6);
    ctx.quadraticCurveTo(hx + 6, hy + 8, hx + 2, hy + 7);
    ctx.stroke();

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(-38, -8 + bob);
    ctx.bezierCurveTo(-40, -46 + bob, -20, -62 + bob, 0, -62 + bob);
    ctx.bezierCurveTo(22, -62 + bob, 40, -46 + bob, 38, -8 + bob);
    ctx.closePath();
    ctx.fillStyle = shell;
    ctx.fill();
    ctx.clip();
    var spots = [
      [-20, -30, 10, 8], [-4, -44, 11, 9], [14, -34, 10, 8], [0, -26, 8, 7],
      [-16, -15, 7, 5], [18, -17, 7, 5], [-28, -16, 6, 5], [28, -20, 6, 5]
    ];
    for (var i = 0; i < spots.length; i++) {
      var s = spots[i];
      ell(ctx, s[0], s[1] + bob, s[2], s[3], dark);
      ell(ctx, s[0], s[1] + bob, s[2] * 0.55, s[3] * 0.55, '#a9742e');
    }
    ctx.restore();

    ell(ctx, 0, -10 + bob, 40, 7, shellD);
    ell(ctx, 0, -13 + bob, 36, 4, 'rgba(255,240,200,.22)');
  };

  SC.draw.bandedmongoose = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.9) * 1.0 * mood;
    var fur = '#b58e58';
    var furD = '#8f6f46';
    var belly = '#e2cfa8';

    ctx.strokeStyle = furD;
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-32, -42 + bob);
    ctx.quadraticCurveTo(-54, -46 + bob, -62, -66 + bob + Math.sin(t * 2.6) * 4);
    ctx.stroke();
    ell(ctx, -62, -68 + bob + Math.sin(t * 2.6) * 4, 3.5, 4.5, '#3b2d20');

    var leg = function (x, col) {
      rr(ctx, x - 2.8, -26 + bob, 5.6, 26 - bob, 2.8, col);
      ell(ctx, x, -2 + bob, 4, 2, '#3b2d20');
    };
    leg(-24, '#75573f');
    leg(-13, furD);
    leg(14, '#75573f');
    leg(25, furD);

    ell(ctx, 0, -44 + bob, 32, 15, fur);
    ell(ctx, 0, -36 + bob, 24, 7, belly);

    ctx.strokeStyle = 'rgba(74,55,34,.5)';
    ctx.lineWidth = 2.6;
    for (var i = 0; i < 5; i++) {
      var bx = -22 + i * 10;
      ctx.beginPath();
      ctx.moveTo(bx, -57 + bob);
      ctx.quadraticCurveTo(bx + 3, -44 + bob, bx, -34 + bob);
      ctx.stroke();
    }

    var hx = 33, hy = -50 + bob;
    ell(ctx, hx - 3, hy - 10, 4, 4.5, furD, -0.3);
    ell(ctx, hx, hy, 14, 11, '#c19a63');
    ell(ctx, hx + 13, hy + 4, 10, 6, '#d9c19a');
    ell(ctx, hx + 21, hy + 3, 2.4, 1.9, '#2e2318');
    eye(ctx, hx + 5, hy - 3, 2.3);
    ell(ctx, hx + 1, hy + 2, 4, 2.5, 'rgba(200,120,100,.18)');
  };
})(window.SC);
