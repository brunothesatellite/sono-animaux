(function (SC) {
  'use strict';
  var ell = SC.ell, rr = SC.rr, line = SC.line, eye = SC.eye;

  SC.draw.pintade = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.4) * 1.1 * mood;
    var peck = Math.max(0, Math.sin(t * 0.8 + 0.6) - 0.7) / 0.3 * mood;
    var hx = 15 + peck * 10;
    var hy = -55 + bob + peck * 12;

    line(ctx, -3, -20 + bob, -3, -2, '#c98a4a', 3);
    line(ctx, 9, -20 + bob, 9, -2, '#c98a4a', 3);
    line(ctx, -3, -2, -9, -1, '#c98a4a', 2.5);
    line(ctx, -3, -2, 3, -1, '#c98a4a', 2.5);
    line(ctx, 9, -2, 3, -1, '#c98a4a', 2.5);
    line(ctx, 9, -2, 15, -1, '#c98a4a', 2.5);

    ell(ctx, -23, -34 + bob, 10, 5, '#454b54', -0.5);
    ell(ctx, 0, -32 + bob, 23, 18, '#6a7582');
    ell(ctx, -2, -32 + bob, 16, 12, '#5a6470');

    var dots = [
      [-16, -40], [-8, -44], [0, -38], [8, -44], [-12, -30], [-2, -28], [6, -32],
      [14, -36], [-18, -24], [-6, -22], [4, -22], [-8, -34], [10, -26], [-22, -34]
    ];
    for (var i = 0; i < dots.length; i++) ell(ctx, dots[i][0], dots[i][1] + bob, 1.6, 1.6, '#eef1f3');

    ctx.strokeStyle = '#5a6a7d';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(12, -42 + bob);
    ctx.quadraticCurveTo(16 + peck * 4, -50 + bob, hx - 2, hy + 4);
    ctx.stroke();

    ell(ctx, hx, hy, 8, 7, '#7d8ea0');
    ell(ctx, hx, hy - 9, 3, 4.5, '#c9b28a');
    ell(ctx, hx + 4, hy + 1, 4, 3.4, '#c65a4a');
    ell(ctx, hx + 6, hy + 7, 2.4, 3.6, '#d04f3f');

    ctx.fillStyle = '#e8c36a';
    ctx.beginPath();
    ctx.moveTo(hx + 6, hy - 1);
    ctx.lineTo(hx + 15, hy + 1);
    ctx.lineTo(hx + 6, hy + 3);
    ctx.closePath();
    ctx.fill();
    eye(ctx, hx + 2, hy - 1, 1.6);
  };

  SC.draw.gazelle = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.7) * 1.2 * mood;
    var tan = '#d9a25a';
    var tanD = '#bf8943';
    var belly = '#f7ecd6';
    var dark = '#3a2b1c';

    ctx.strokeStyle = tanD;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-32, -68 + bob);
    ctx.quadraticCurveTo(-44, -64 + bob, -46, -52 + bob + Math.sin(t * 3) * 3);
    ctx.stroke();
    ell(ctx, -46, -49 + bob, 3.5, 5, dark);

    var leg = function (x, col) {
      rr(ctx, x - 2.8, -50 + bob, 5.6, 50 - bob, 2.8, col);
      rr(ctx, x - 3.2, -6 + bob, 6.4, 6, 2, '#2e2318');
    };
    leg(-25, tanD);
    leg(-15, tan);
    leg(15, tanD);
    leg(25, tan);

    ell(ctx, 0, -68 + bob, 34, 18, tan);
    ell(ctx, 2, -59 + bob, 26, 9, belly);

    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(-26, -64 + bob);
    ctx.quadraticCurveTo(0, -54 + bob, 27, -64 + bob);
    ctx.quadraticCurveTo(0, -60 + bob, -26, -64 + bob);
    ctx.closePath();
    ctx.fill();

    // Cou épais qui relie le corps à la tête
    ctx.strokeStyle = tan;
    ctx.lineWidth = 17;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(16, -76 + bob);
    ctx.quadraticCurveTo(30, -86 + bob, 40, -94 + bob);
    ctx.stroke();
    ctx.strokeStyle = belly;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(24, -75 + bob);
    ctx.quadraticCurveTo(34, -84 + bob, 42, -90 + bob);
    ctx.stroke();
    ctx.strokeStyle = tanD;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(12, -84 + bob);
    ctx.quadraticCurveTo(22, -92 + bob, 32, -100 + bob);
    ctx.stroke();

    var hx = 45, hy = -98 + bob;
    ell(ctx, hx, hy, 14, 10, tan, 0.04);
    ell(ctx, hx + 9, hy + 3, 7, 5.5, belly);
    ell(ctx, hx + 14, hy + 2, 2, 1.6, '#3b2a1c');

    ell(ctx, hx - 6, hy - 9, 9, 4.5, tan, -0.6);
    ell(ctx, hx - 6, hy - 9, 5, 2.4, '#e8c9a0', -0.6);
    ell(ctx, hx + 6, hy - 10, 9, 4.5, tan, 0.3);
    ell(ctx, hx + 6, hy - 10, 5, 2.4, '#e8c9a0', 0.3);

    ctx.strokeStyle = '#4a3a2a';
    ctx.lineWidth = 3.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx - 4, hy - 8);
    ctx.quadraticCurveTo(hx - 10, hy - 22, hx - 5, hy - 34);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(hx + 5, hy - 9);
    ctx.quadraticCurveTo(hx + 10, hy - 22, hx + 6, hy - 35);
    ctx.stroke();

    ctx.strokeStyle = '#2e2318';
    ctx.lineWidth = 1;
    for (var i = 0; i < 4; i++) {
      var yy = hy - 14 - i * 5;
      ctx.beginPath();
      ctx.moveTo(hx - 9, yy);
      ctx.lineTo(hx - 4, yy + 1);
      ctx.moveTo(hx + 6, yy);
      ctx.lineTo(hx + 11, yy + 1);
      ctx.stroke();
    }

    eye(ctx, hx + 3, hy - 1, 2.2);
    ctx.strokeStyle = '#8a6a45';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(hx + 12, hy + 6);
    ctx.quadraticCurveTo(hx + 8, hy + 9, hx + 4, hy + 8);
    ctx.stroke();
  };
})(window.SC);
