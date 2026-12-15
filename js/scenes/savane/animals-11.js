(function (SC) {
  'use strict';
  var ell = SC.ell, eye = SC.eye;

  SC.draw.marabou = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.1) * 1.0 * mood;
    var greyL = '#e8e6de';
    var dark = '#3b3836';
    var pink = '#e0a08e';

    ctx.strokeStyle = '#6f6a62';
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-4, -62 + bob);
    ctx.lineTo(-4, -2);
    ctx.moveTo(-4, -2);
    ctx.lineTo(-13, 0);
    ctx.moveTo(-4, -2);
    ctx.lineTo(5, 0);
    ctx.moveTo(7, -62 + bob);
    ctx.lineTo(10, -2);
    ctx.moveTo(10, -2);
    ctx.lineTo(1, 0);
    ctx.moveTo(10, -2);
    ctx.lineTo(19, 0);
    ctx.stroke();

    ell(ctx, -28, -78 + bob, 15, 9, dark, -0.4);
    ell(ctx, 0, -86 + bob, 28, 22, greyL);
    ell(ctx, -2, -86 + bob, 24, 16, dark);
    ctx.strokeStyle = 'rgba(255,255,255,.15)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-16, -82 + bob);
    ctx.quadraticCurveTo(-2, -88 + bob, 14, -84 + bob);
    ctx.stroke();

    for (var i = 0; i < 5; i++) {
      var a = -0.5 + i * 0.32;
      ell(ctx, 10 + Math.cos(a) * 12, -102 + Math.sin(a) * 10 + bob, 8, 6, greyL);
    }

    ctx.strokeStyle = pink;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(14, -104 + bob);
    ctx.quadraticCurveTo(24, -112 + bob, 25, -124 + bob);
    ctx.stroke();

    var hx = 27, hy = -128 + bob;
    ell(ctx, hx, hy, 11, 9, pink);
    ctx.fillStyle = '#d9a08a';
    ctx.beginPath();
    ctx.moveTo(hx + 7, hy - 5);
    ctx.quadraticCurveTo(hx + 32, hy - 5, hx + 48, hy + 1);
    ctx.quadraticCurveTo(hx + 34, hy + 5, hx + 7, hy + 4);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#a97462';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(hx + 9, hy + 1);
    ctx.lineTo(hx + 44, hy + 1);
    ctx.stroke();
    eye(ctx, hx + 2, hy - 2, 2.1);
  };

  SC.draw.secretary = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.2) * 1.0 * mood;
    var grey = '#8a8e91';
    var greyD = '#6f7478';
    var dark = '#2e2c2a';

    ctx.strokeStyle = '#c9a89a';
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-2, -80 + bob);
    ctx.lineTo(-2, -2);
    ctx.moveTo(-2, -2);
    ctx.lineTo(-11, 0);
    ctx.moveTo(-2, -2);
    ctx.lineTo(6, 0);
    ctx.moveTo(8, -80 + bob);
    ctx.lineTo(9, -2);
    ctx.moveTo(9, -2);
    ctx.lineTo(0, 0);
    ctx.moveTo(9, -2);
    ctx.lineTo(18, 0);
    ctx.stroke();

    ell(ctx, -6, -60 + bob, 12, 15, dark);
    ell(ctx, 6, -60 + bob, 12, 15, dark);
    ell(ctx, -34, -66 + bob, 22, 8, greyD, 0.55);
    ell(ctx, -48, -56 + bob, 9, 4, '#3b3c3e', 0.55);

    ell(ctx, 0, -90 + bob, 28, 20, grey);
    ell(ctx, 0, -84 + bob, 21, 10, '#b5b8b8');
    ell(ctx, -2, -92 + bob, 24, 14, greyD);

    ell(ctx, 20, -110 + bob, 12, 14, grey);
    var hx = 28, hy = -118 + bob;
    ell(ctx, hx, hy, 13, 11, '#b5b8b8');
    ell(ctx, hx + 6, hy + 1, 8, 7, '#e8954a');
    eye(ctx, hx + 7, hy - 2, 2.2);

    ctx.fillStyle = '#8a8e91';
    ctx.beginPath();
    ctx.moveTo(hx + 11, hy - 2);
    ctx.quadraticCurveTo(hx + 24, hy - 1, hx + 26, hy + 4);
    ctx.quadraticCurveTo(hx + 22, hy + 8, hx + 17, hy + 8);
    ctx.quadraticCurveTo(hx + 19, hy + 3, hx + 11, hy + 3);
    ctx.closePath();
    ctx.fill();
    ell(ctx, hx + 24, hy + 5, 1.8, 2.2, '#3b3c3e', 0.3);

    ctx.strokeStyle = dark;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    for (var i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.moveTo(hx - 4 - i * 1.5, hy - 10 - i * 0.6);
      ctx.quadraticCurveTo(hx - 18 - i * 2, hy - 18 - i * 1.2, hx - 24 - i * 2, hy - 14 - i * 1.6);
      ctx.stroke();
    }
  };

  SC.draw.crane = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.0) * 1.1 * mood;
    var grey = '#8f9396';
    var greyD = '#777b7e';
    var white = '#f2ede2';
    var gold = '#f2c23e';
    var red = '#d94b33';

    ctx.strokeStyle = '#5f6265';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-2, -64 + bob);
    ctx.lineTo(-2, -3);
    ctx.moveTo(-2, -3);
    ctx.lineTo(-11, 0);
    ctx.moveTo(-2, -3);
    ctx.lineTo(6, 0);
    ctx.moveTo(6, -64 + bob);
    ctx.lineTo(8, -3);
    ctx.moveTo(8, -3);
    ctx.lineTo(0, 0);
    ctx.moveTo(8, -3);
    ctx.lineTo(16, 0);
    ctx.stroke();

    ell(ctx, -30, -80 + bob, 16, 10, greyD, 0.45);
    ell(ctx, -42, -70 + bob, 12, 6, '#4f5457', 0.7);
    ell(ctx, 0, -90 + bob, 26, 20, grey);
    ell(ctx, -2, -94 + bob, 22, 13, '#a9adb0');
    ell(ctx, 4, -82 + bob, 16, 8, '#d9dcda');

    ctx.strokeStyle = grey;
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(14, -100 + bob);
    ctx.bezierCurveTo(30, -110 + bob, 14, -128 + bob, 24, -140 + bob);
    ctx.stroke();

    var hx = 27, hy = -144 + bob;
    ell(ctx, hx, hy, 11, 9, grey);
    ell(ctx, hx + 4, hy + 2, 5, 4, white);
    ell(ctx, hx + 1, hy + 10, 3.6, 6, red);

    ctx.fillStyle = '#767b7e';
    ctx.beginPath();
    ctx.moveTo(hx + 8, hy - 3);
    ctx.lineTo(hx + 30, hy + 1);
    ctx.lineTo(hx + 8, hy + 3);
    ctx.closePath();
    ctx.fill();

    eye(ctx, hx + 4, hy - 2, 2);

    ctx.strokeStyle = gold;
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    for (var i = 0; i < 7; i++) {
      var a = Math.PI + 0.25 + i * 0.22;
      ctx.beginPath();
      ctx.moveTo(hx - 2, hy - 8);
      ctx.lineTo(hx - 2 + Math.cos(a) * 12, hy - 8 + Math.sin(a) * 12);
      ctx.stroke();
    }
  };
})(window.SC);
