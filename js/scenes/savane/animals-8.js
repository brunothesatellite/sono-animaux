(function (SC) {
  'use strict';
  var ell = SC.ell, rr = SC.rr, line = SC.line, eye = SC.eye;

  SC.draw.weaver = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.6) * 1.1 * mood;
    var hop = Math.abs(Math.sin(t * 1.4)) * 2.5 * mood;
    var dark = '#2b2118';
    var yellow = '#f2c23e';
    var yellowL = '#f8dc7a';
    var y = -hop;

    line(ctx, -3, -14 + bob + y, -3, -1 + y, '#b98545', 2.6);
    line(ctx, 4, -14 + bob + y, 4, -1 + y, '#b98545', 2.6);
    line(ctx, -3, -1 + y, -8, 0 + y, '#b98545', 2.2);
    line(ctx, -3, -1 + y, 2, 0 + y, '#b98545', 2.2);
    line(ctx, 4, -1 + y, 9, 0 + y, '#b98545', 2.2);

    ell(ctx, -19, -25 + bob + y, 9, 4, '#c9992c', -0.45);
    ell(ctx, 0, -24 + bob + y, 16, 13, yellow);
    ell(ctx, 2, -21 + bob + y, 10, 8, yellowL);
    ell(ctx, -2, -24 + bob + y, 10, 7, '#c9992c');

    var hx = 12, hy = -36 + bob + y;
    ell(ctx, hx, hy, 8.5, 8, yellow);
    ell(ctx, hx + 2, hy - 1, 4.8, 4.2, dark);
    ell(ctx, hx + 3, hy - 2, 1.2, 1.2, '#fff');

    ctx.fillStyle = '#3a2e22';
    ctx.beginPath();
    ctx.moveTo(hx + 6, hy - 2);
    ctx.lineTo(hx + 15, hy);
    ctx.lineTo(hx + 6, hy + 2.4);
    ctx.closePath();
    ctx.fill();
  };

  SC.draw.flamingo = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.0) * 1.2 * mood;
    var pink = '#f28ba5';
    var pinkL = '#f9b3c4';
    var pinkD = '#d96a88';
    var dark = '#2b2118';

    ctx.strokeStyle = '#e57f93';
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(2, -42 + bob);
    ctx.lineTo(2, -4);
    ctx.moveTo(2, -3);
    ctx.lineTo(12, -1);
    ctx.moveTo(2, -3);
    ctx.lineTo(-5, -1);
    ctx.moveTo(-6, -42 + bob);
    ctx.lineTo(-10, -26 + bob);
    ctx.lineTo(-2, -18 + bob);
    ctx.stroke();

    ell(ctx, -2, -58 + bob, 26, 19, pink);
    ell(ctx, -4, -58 + bob, 20, 12, pinkL);
    ell(ctx, -24, -54 + bob, 8, 5, pinkD, -0.4);

    ctx.strokeStyle = pink;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(14, -66 + bob);
    ctx.bezierCurveTo(34, -76 + bob, 8, -98 + bob, 22, -116 + bob);
    ctx.stroke();

    var hx = 26, hy = -120 + bob;
    ell(ctx, hx, hy, 10, 8, pink);
    ctx.strokeStyle = '#f2e6d8';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(hx + 8, hy + 1);
    ctx.quadraticCurveTo(hx + 20, hy + 2, hx + 22, hy + 12);
    ctx.stroke();
    ctx.strokeStyle = dark;
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(hx + 16, hy + 7);
    ctx.quadraticCurveTo(hx + 21, hy + 10, hx + 21, hy + 17);
    ctx.stroke();
    eye(ctx, hx + 3, hy - 2, 2);
  };

  SC.draw.hornbill = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.6) * 1.1 * mood;
    var black = '#2e2a28';
    var white = '#f2ede2';

    line(ctx, -3, -20 + bob, -3, -2, '#d9a83a', 3.4);
    line(ctx, 5, -20 + bob, 5, -2, '#d9a83a', 3.4);
    line(ctx, -3, -2, -9, -1, '#d9a83a', 2.8);
    line(ctx, -3, -2, 3, -1, '#d9a83a', 2.8);
    line(ctx, 5, -2, 11, -1, '#d9a83a', 2.8);

    ell(ctx, -30, -24 + bob, 16, 6, black, -0.35);
    ell(ctx, -42, -19 + bob, 5, 3, white, -0.35);

    ell(ctx, 0, -44 + bob, 20, 18, black);
    ell(ctx, 4, -38 + bob, 12, 11, white);
    ell(ctx, -4, -46 + bob, 15, 11, '#3b3532');
    ell(ctx, 12, -62 + bob, 12, 11, black);

    ctx.fillStyle = '#e8b23a';
    ctx.beginPath();
    ctx.moveTo(16, -70 + bob);
    ctx.quadraticCurveTo(34, -72 + bob, 46, -62 + bob);
    ctx.quadraticCurveTo(32, -64 + bob, 18, -64 + bob);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#d94b33';
    ctx.beginPath();
    ctx.moveTo(20, -63 + bob);
    ctx.quadraticCurveTo(42, -64 + bob, 54, -52 + bob);
    ctx.quadraticCurveTo(48, -46 + bob, 40, -50 + bob);
    ctx.quadraticCurveTo(30, -54 + bob, 20, -54 + bob);
    ctx.closePath();
    ctx.fill();
    ell(ctx, 52, -51 + bob, 3, 2, '#8a2f22', 0.5);

    ell(ctx, 14, -64 + bob, 4, 4, white);
    eye(ctx, 15, -64 + bob, 2);
  };
})(window.SC);
