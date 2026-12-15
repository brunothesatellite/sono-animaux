(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.chick = function (ctx, t, mood) {
    var bob = Math.sin(t * 3) * 1.0 * mood;
    var hop = Math.abs(Math.sin(t * 1.6)) * 2 * mood;
    var y = -hop;
    line(ctx, -4, -12 + bob + y, -4, -1 + y, '#e8953a', 2.6);
    line(ctx, 4, -12 + bob + y, 4, -1 + y, '#e8953a', 2.6);
    line(ctx, -4, -1 + y, -9, 0 + y, '#e8953a', 2.2);
    line(ctx, -4, -1 + y, 1, 0 + y, '#e8953a', 2.2);
    line(ctx, 4, -1 + y, 9, 0 + y, '#e8953a', 2.2);

    ell(ctx, -13, -20 + bob + y, 6, 4.5, '#eec33c', -0.4);
    ell(ctx, 0, -17 + bob + y, 14, 11, '#f6d34a');
    ell(ctx, 2, -14 + bob + y, 9, 7, '#fbe58a');
    ell(ctx, -2, -18 + bob + y, 8, 6, '#edc53e');

    var hx = 10, hy = -29 + bob + y;
    ell(ctx, hx, hy, 8.5, 8, '#f7d858');
    ell(ctx, hx - 2, hy - 8, 2, 4, '#f0cb42', -0.2);
    ell(ctx, hx + 1, hy - 9, 2, 4, '#f7d858', 0.1);
    ell(ctx, hx + 5, hy - 1, 3, 2, 'rgba(240,140,110,.25)');
    ctx.fillStyle = '#e8953a';
    ctx.beginPath();
    ctx.moveTo(hx + 7, hy - 1);
    ctx.lineTo(hx + 16, hy + 1);
    ctx.lineTo(hx + 7, hy + 3);
    ctx.closePath();
    ctx.fill();
    eye(ctx, hx + 2, hy - 1, 2);
  };

  SC.draw.hen = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.4) * 1.0 * mood;
    var peck = Math.max(0, Math.sin(t * 0.85 + 0.5) - 0.72) / 0.28 * mood;

    line(ctx, -4, -18 + bob, -4, -2, '#e8b13a', 3.2);
    line(ctx, 7, -18 + bob, 7, -2, '#e8b13a', 3.2);
    line(ctx, -4, -2, -10, -1, '#e8b13a', 2.6);
    line(ctx, -4, -2, 2, -1, '#e8b13a', 2.6);
    line(ctx, 7, -2, 1, -1, '#e8b13a', 2.6);
    line(ctx, 7, -2, 13, -1, '#e8b13a', 2.6);

    ell(ctx, -22, -36 + bob, 11, 7, '#8f5a38', -0.5);
    ell(ctx, -24, -30 + bob, 10, 6, '#a86a42', -0.35);
    ell(ctx, 0, -28 + bob, 22, 17, '#c98e58');
    ell(ctx, 3, -24 + bob, 14, 10, '#e2b98a');
    ell(ctx, -3, -29 + bob, 15, 10, '#b17a48');

    var hx = 13 + peck * 8, hy = -45 + bob + peck * 14;
    ctx.strokeStyle = '#c98e58';
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(10, -38 + bob);
    ctx.lineTo(hx, hy + 4);
    ctx.stroke();
    ell(ctx, hx, hy, 8.5, 8, '#cf9560');
    ell(ctx, hx - 2, hy - 8, 3, 3, '#d94b33');
    ell(ctx, hx + 1, hy - 9.5, 3.2, 3.2, '#e0553d');
    ell(ctx, hx + 3, hy - 7.5, 2.6, 2.8, '#d94b33');
    ell(ctx, hx + 4, hy + 7, 2.4, 3.4, '#d94b33');
    ctx.fillStyle = '#e8b13a';
    ctx.beginPath();
    ctx.moveTo(hx + 6, hy - 1);
    ctx.lineTo(hx + 15, hy + 1);
    ctx.lineTo(hx + 6, hy + 3);
    ctx.closePath();
    ctx.fill();
    eye(ctx, hx + 2, hy - 1, 1.9);
  };

  SC.draw.rooster = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.0) * 1.2 * mood;
    var crow = Math.max(0, Math.sin(t * 0.4 + 1.4) - 0.86) / 0.14;

    line(ctx, -4, -24 + bob, -4, -2, '#e8a93a', 3.6);
    line(ctx, 8, -24 + bob, 8, -2, '#e8a93a', 3.6);
    line(ctx, -4, -2, -11, -1, '#e8a93a', 2.8);
    line(ctx, -4, -2, 2, -1, '#e8a93a', 2.8);
    line(ctx, 8, -2, 1, -1, '#e8a93a', 2.8);
    line(ctx, 8, -2, 14, -1, '#e8a93a', 2.8);

    ctx.strokeStyle = '#2f4a3a';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-14, -44 + bob);
    ctx.quadraticCurveTo(-40, -52 + bob, -42, -78 + bob + Math.sin(t * 1.6) * 2);
    ctx.stroke();
    ctx.strokeStyle = '#3f6a4e';
    ctx.beginPath();
    ctx.moveTo(-14, -42 + bob);
    ctx.quadraticCurveTo(-34, -44 + bob, -34, -66 + bob);
    ctx.stroke();
    ctx.strokeStyle = '#264237';
    ctx.beginPath();
    ctx.moveTo(-14, -46 + bob);
    ctx.quadraticCurveTo(-46, -62 + bob, -48, -88 + bob + Math.sin(t * 1.6 + 1) * 2);
    ctx.stroke();

    ell(ctx, 0, -42 + bob, 22, 20, '#8a4a2e');
    ell(ctx, 12, -50 + bob, 14, 16, '#d98a3a');
    ell(ctx, 4, -34 + bob, 13, 9, '#a85a35');
    ell(ctx, -2, -42 + bob, 14, 11, '#b5652f');

    var hx = 17, hy = -66 + bob + crow * 3;
    ell(ctx, hx - 2, hy, 9, 9, '#d98a3a');
    ell(ctx, hx, hy - 6, 5, 5, '#d94b33');
    ell(ctx, hx - 3, hy - 11, 4, 4.5, '#e0553d');
    ell(ctx, hx + 3, hy - 10, 3.6, 4.2, '#d94b33');
    ell(ctx, hx + 3, hy + 8, 2.8, 4.5, '#d94b33');
    ctx.fillStyle = '#e8b13a';
    ctx.beginPath();
    ctx.moveTo(hx + 7, hy - 2 - crow * 2);
    ctx.lineTo(hx + 18, hy + 1 - crow * 4);
    ctx.lineTo(hx + 7, hy + 3);
    ctx.closePath();
    ctx.fill();
    eye(ctx, hx + 3, hy - 2, 2.1);
  };

  SC.draw.fduck = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.8) * 1.1 * mood;
    line(ctx, -3, -16 + bob, -3, -2, '#e8953a', 3);
    line(ctx, 5, -16 + bob, 5, -2, '#e8953a', 3);
    line(ctx, -3, -2, -9, 0, '#e8953a', 2.4);
    line(ctx, 5, -2, 11, 0, '#e8953a', 2.4);

    ell(ctx, -21, -36 + bob, 9, 4.5, '#e6dfd0', -0.5);
    ell(ctx, 0, -30 + bob, 22, 15, '#f2ede0');
    ell(ctx, 1, -28 + bob, 16, 10, '#dcd5c2');
    ell(ctx, -3, -32 + bob, 14, 9, '#e6dfd0');
    ell(ctx, 6, -30 + bob, 10, 6, '#f7f4ec');

    var hx = 17, hy = -48 + bob;
    ctx.strokeStyle = '#f2ede0';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(12, -38 + bob);
    ctx.lineTo(hx, hy + 4);
    ctx.stroke();
    ell(ctx, hx, hy, 9, 8.5, '#f7f4ec');
    ctx.fillStyle = '#e8953a';
    ctx.beginPath();
    ctx.moveTo(hx + 6, hy - 3);
    ctx.quadraticCurveTo(hx + 20, hy - 1, hx + 22, hy + 2);
    ctx.quadraticCurveTo(hx + 18, hy + 5, hx + 6, hy + 4);
    ctx.closePath();
    ctx.fill();
    ell(ctx, hx + 20, hy + 2, 1.4, 1, '#b06a20');
    eye(ctx, hx + 2, hy - 2, 2);
  };

  SC.draw.goose = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.5) * 1.2 * mood;
    var honk = Math.max(0, Math.sin(t * 0.55 + 2.2) - 0.82) / 0.18;

    line(ctx, -4, -22 + bob, -4, -2, '#e8953a', 3.8);
    line(ctx, 8, -22 + bob, 8, -2, '#e8953a', 3.8);
    line(ctx, -4, -2, -10, 0, '#e8953a', 2.8);
    line(ctx, 8, -2, 14, 0, '#e8953a', 2.8);

    ell(ctx, -23, -44 + bob, 11, 6, '#e6e1d2', -0.5);
    ell(ctx, 0, -36 + bob, 25, 18, '#f4f1e8');
    ell(ctx, -2, -38 + bob, 17, 11, '#dfdacb');
    ell(ctx, 4, -34 + bob, 14, 10, '#f7f5ee');

    var hx = 24, hy = -76 + bob + honk * 2;
    ctx.strokeStyle = '#f4f1e8';
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(13, -48 + bob);
    ctx.quadraticCurveTo(22, -58 + bob, 22, hy + 6);
    ctx.stroke();
    ell(ctx, hx, hy, 9, 8.5, '#f7f4ec');
    ell(ctx, hx, hy - 8, 4, 3.2, '#e8953a');
    ctx.fillStyle = '#e8953a';
    ctx.beginPath();
    ctx.moveTo(hx + 6, hy - 3 - honk * 2);
    ctx.lineTo(hx + 21, hy - 1 - honk * 2);
    ctx.lineTo(hx + 7, hy + 2);
    ctx.closePath();
    ctx.fill();
    eye(ctx, hx + 2, hy - 2, 2);
  };
})(window.SC);
