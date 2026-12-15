(function (SC) {
  'use strict';
  var ell = SC.ell, rr = SC.rr, eye = SC.eye;

  SC.draw.heron = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.2) * 1.0 * mood;
    var white = '#e8eef0';
    var grey = '#b9c6cc';
    var greyD = '#8fa1aa';

    var leg = function (x, phase) {
      var k = Math.sin(t * 1 + phase) * 2 * mood;
      ctx.strokeStyle = '#c9a86a';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x, -58 + bob);
      ctx.lineTo(x - 3 + k, -28 + bob);
      ctx.lineTo(x + k, -2);
      ctx.stroke();
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(x + k, -2);
      ctx.lineTo(x + k + 9, 0);
      ctx.moveTo(x + k, -2);
      ctx.lineTo(x + k - 7, 0);
      ctx.stroke();
    };
    leg(-6, 0);
    leg(8, 1.4);

    ell(ctx, -26, -76 + bob, 16, 8, grey, -0.5);
    ell(ctx, -30, -68 + bob, 12, 6, greyD, -0.4);
    ell(ctx, 0, -84 + bob, 26, 20, white);
    ell(ctx, 2, -82 + bob, 22, 15, grey);

    ctx.strokeStyle = greyD;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-12, -82 + bob);
    ctx.quadraticCurveTo(4, -78 + bob, 18, -84 + bob);
    ctx.stroke();

    ctx.strokeStyle = white;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(16, -98 + bob);
    ctx.bezierCurveTo(34, -112 + bob, 10, -128 + bob, 24, -146 + bob);
    ctx.stroke();

    var hx = 28, hy = -150 + bob;
    ell(ctx, hx, hy, 11, 9, white);
    ell(ctx, hx - 10, hy - 4, 7, 3, '#2e363b', -0.4);

    ctx.fillStyle = '#e8b44a';
    ctx.beginPath();
    ctx.moveTo(hx + 8, hy - 4);
    ctx.lineTo(hx + 40, hy + 2);
    ctx.lineTo(hx + 8, hy + 4);
    ctx.closePath();
    ctx.fill();
    ell(ctx, hx + 39, hy + 2, 2, 1.4, '#b98526');

    ell(ctx, hx + 3, hy - 1, 4, 4, '#fbf6ee');
    eye(ctx, hx + 4, hy - 1, 2, false);
    ell(ctx, hx - 8, hy - 9, 2.5, 6, white, -0.5);
  };

  SC.draw.leopard = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.5) * 1.0 * mood;
    var fur = '#e3ad52';
    var furL = '#f5e2b6';
    var dark = '#4a331d';
    var tw = Math.sin(t * 2.1) * 5 * mood;

    ctx.strokeStyle = fur;
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-38, -60 + bob);
    ctx.quadraticCurveTo(-60, -62 + bob, -66, -42 + bob);
    ctx.quadraticCurveTo(-70, -26 + bob, -82, -34 + bob + tw);
    ctx.stroke();
    ell(ctx, -83, -35 + bob + tw, 5, 5, dark);

    var leg = function (x, col) {
      rr(ctx, x - 6.5, -44 + bob, 13, 44 - bob, 6, col);
      ell(ctx, x, -3 + bob, 9, 4, '#d0963d');
    };
    leg(-30, '#cf9a41');
    leg(-18, fur);
    leg(18, '#cf9a41');
    leg(30, fur);

    ctx.save();
    ctx.beginPath();
    ctx.ellipse(0, -58 + bob, 43, 22, 0, 0, Math.PI * 2);
    ctx.clip();
    ell(ctx, 0, -58 + bob, 48, 26, fur);
    ell(ctx, 4, -47 + bob, 32, 9, furL);
    var rosettes = [
      [-34, -64], [-22, -54], [-14, -68], [-4, -52], [6, -66], [16, -52],
      [26, -64], [-28, -46], [-8, -60], [10, -58], [30, -56], [-38, -54], [20, -44]
    ];
    for (var i = 0; i < rosettes.length; i++) {
      var p = rosettes[i];
      ell(ctx, p[0], p[1] + bob, 4.2, 3.8, dark);
      ell(ctx, p[0], p[1] + bob, 2.1, 1.9, '#d89a3c');
    }
    ctx.restore();

    ell(ctx, 34, -70 + bob, 16, 15, fur);
    var hx = 48, hy = -82 + bob;
    ell(ctx, hx, hy, 19, 17, fur);

    ell(ctx, hx - 11, hy - 14, 6, 7, fur, -0.3);
    ell(ctx, hx - 10, hy - 14, 3.2, 4, '#3b2a1c', -0.3);
    ell(ctx, hx + 4, hy - 16, 6, 7, fur, 0.2);
    ell(ctx, hx + 4, hy - 16, 3.2, 4, '#3b2a1c', 0.2);

    ell(ctx, hx - 4, hy - 8, 2.4, 2.4, dark);
    ell(ctx, hx + 3, hy - 9, 2.2, 2.2, dark);
    ell(ctx, hx + 8, hy - 5, 2, 2, dark);

    ell(ctx, hx + 10, hy + 6, 11, 8, furL);
    ell(ctx, hx + 17, hy + 3, 3.6, 3, '#5b3a2a');

    ctx.strokeStyle = '#6b4a2e';
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx + 17, hy + 6);
    ctx.quadraticCurveTo(hx + 13, hy + 12, hx + 7, hy + 10);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(90,60,40,.5)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(hx + 13, hy + 9);
    ctx.lineTo(hx + 28, hy + 7);
    ctx.moveTo(hx + 13, hy + 11);
    ctx.lineTo(hx + 27, hy + 13);
    ctx.stroke();

    eye(ctx, hx + 2, hy - 3, 2.6);
    eye(ctx, hx + 11, hy - 4, 2.4);
  };

  SC.draw.vautour = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.0) * 1.0 * mood;
    var dark = '#463c34';
    var darkD = '#332b25';
    var darkL = '#5c5045';

    ctx.strokeStyle = '#d9b45a';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-8, -16 + bob);
    ctx.lineTo(-8, -3);
    ctx.moveTo(-8, -3);
    ctx.lineTo(-16, -1);
    ctx.moveTo(-8, -3);
    ctx.lineTo(0, -1);
    ctx.moveTo(10, -16 + bob);
    ctx.lineTo(10, -3);
    ctx.moveTo(10, -3);
    ctx.lineTo(2, -1);
    ctx.moveTo(10, -3);
    ctx.lineTo(18, -1);
    ctx.stroke();

    ell(ctx, -22, -46 + bob, 18, 9, darkD, 0.35);
    ell(ctx, 0, -52 + bob, 30, 26, dark, 0.15);
    ell(ctx, -4, -50 + bob, 25, 19, darkL, 0.15);

    ctx.strokeStyle = darkD;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-16, -38 + bob);
    ctx.quadraticCurveTo(-4, -44 + bob, 10, -40 + bob);
    ctx.moveTo(-12, -46 + bob);
    ctx.quadraticCurveTo(0, -52 + bob, 12, -48 + bob);
    ctx.stroke();

    for (var i = 0; i < 5; i++) {
      var a = -0.4 + i * 0.35;
      ell(ctx, 20 + Math.cos(a) * 9, -68 + Math.sin(a) * 9 + bob, 7, 5.5, '#efe6d8');
    }

    ctx.strokeStyle = '#d9a08d';
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(26, -70 + bob);
    ctx.quadraticCurveTo(38, -76 + bob, 38, -88 + bob);
    ctx.stroke();

    var hx = 38, hy = -92 + bob;
    ell(ctx, 28, -72 + bob, 7, 8, '#d9a08d');
    ell(ctx, hx, hy, 11, 9, '#e0a894');

    ctx.fillStyle = '#e8c36a';
    ctx.beginPath();
    ctx.moveTo(hx + 8, hy - 5);
    ctx.quadraticCurveTo(hx + 22, hy - 4, hx + 24, hy + 2);
    ctx.quadraticCurveTo(hx + 24, hy + 8, hx + 18, hy + 9);
    ctx.quadraticCurveTo(hx + 19, hy + 3, hx + 8, hy + 3);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#8a6a2a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(hx + 22, hy + 3);
    ctx.quadraticCurveTo(hx + 22, hy + 7, hx + 18, hy + 9);
    ctx.stroke();

    ell(ctx, hx + 2, hy - 2, 3, 3, '#f1e6d8');
    eye(ctx, hx + 3, hy - 2, 1.8, false);

    ctx.strokeStyle = '#8a5a4a';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(hx - 2, hy - 5);
    ctx.lineTo(hx + 6, hy - 4);
    ctx.stroke();
  };
})(window.SC);
