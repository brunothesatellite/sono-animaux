(function (SC) {
  'use strict';
  var ell = SC.ell, rr = SC.rr, eye = SC.eye;

  SC.draw.pig = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.6) * 1.1 * mood;
    var pink = '#f0a0a8';
    var pinkD = '#d67f8a';
    var pinkL = '#f7c2c7';

    ctx.strokeStyle = pinkD;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-34, -40 + bob);
    ctx.bezierCurveTo(-46, -44 + bob, -44, -56 + bob, -34, -54 + bob + Math.sin(t * 3) * 2);
    ctx.stroke();

    var leg = function (x, col) {
      rr(ctx, x - 5.5, -24 + bob, 11, 24 - bob, 4, col);
      rr(ctx, x - 5.5, -7 + bob, 11, 7, 2, '#5b3a30');
    };
    leg(-22, pinkD);
    leg(-10, pink);
    leg(16, pinkD);
    leg(28, pink);

    ell(ctx, 0, -46 + bob, 34, 23, pink);
    ell(ctx, 0, -36 + bob, 26, 10, pinkL);
    ell(ctx, -10, -52 + bob, 9, 6, 'rgba(150,100,70,.25)');
    ell(ctx, 10, -40 + bob, 7, 4, 'rgba(150,100,70,.2)');

    var hx = 34, hy = -48 + bob;
    ell(ctx, hx, hy, 17, 15, pink, -0.08);
    ell(ctx, hx + 15, hy + 4, 10, 8, pinkD);
    ell(ctx, hx + 17, hy + 4, 6, 5, '#e58f9a');
    ell(ctx, hx + 15, hy + 4, 1.8, 2.4, '#8a4a52');
    ell(ctx, hx + 20, hy + 4, 1.8, 2.4, '#8a4a52');
    ell(ctx, hx - 6, hy - 14, 7, 8, pinkD, -0.5);
    ell(ctx, hx + 2, hy - 13, 4, 5, '#f7c2c7', -0.5);
    eye(ctx, hx + 6, hy - 4, 2.2);
    ell(ctx, hx + 4, hy + 5, 4, 3, 'rgba(230,120,130,.35)');
  };

  SC.draw.sheep = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.4) * 1.0 * mood;
    var wool = '#f6f1e4';
    var woolD = '#e2dbc9';
    var skin = '#4a403a';

    var leg = function (x, col) {
      rr(ctx, x - 4, -28 + bob, 8, 28 - bob, 3, col);
      rr(ctx, x - 4, -5 + bob, 8, 5, 2, '#2f2824');
    };
    leg(-22, '#5a4e46');
    leg(-12, skin);
    leg(14, '#5a4e46');
    leg(24, skin);

    for (var i = 0; i < 10; i++) {
      var a = i / 10 * Math.PI * 2;
      ell(ctx, Math.cos(a) * 26, -52 + Math.sin(a) * 16 + bob, 13, 13, i % 2 ? wool : woolD);
    }
    ell(ctx, 0, -52 + bob, 32, 22, wool);
    ell(ctx, -4, -44 + bob, 22, 12, woolD);
    ell(ctx, 6, -60 + bob, 16, 10, '#fbf8ef');

    var hx = 34, hy = -60 + bob;
    ell(ctx, hx, hy, 13, 15, skin, 0.12);
    ell(ctx, hx - 4, hy - 17, 14, 7, wool);
    ell(ctx, hx - 10, hy - 4, 5, 9, skin, -0.5);
    ell(ctx, hx + 4, hy - 12, 5, 6, '#3a322d', -0.2);
    ell(ctx, hx + 9, hy + 3, 6, 5, '#6f625a');
    ell(ctx, hx + 12, hy + 2, 1.7, 1.4, '#2a231f');
    eye(ctx, hx + 3, hy - 3, 2.1);
    ctx.strokeStyle = '#6f625a';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(hx + 10, hy + 7);
    ctx.quadraticCurveTo(hx + 6, hy + 10, hx + 2, hy + 9);
    ctx.stroke();
  };

  SC.draw.goat = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.7) * 1.0 * mood;
    var cream = '#e6d8bd';
    var creamD = '#c9b795';
    var horn = '#8a7a62';

    ctx.strokeStyle = creamD;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-32, -52 + bob);
    ctx.quadraticCurveTo(-42, -58 + bob, -40, -68 + bob + Math.sin(t * 3.2) * 3);
    ctx.stroke();
    ell(ctx, -40, -70 + bob, 3.5, 5, '#f6f1e4');

    var leg = function (x, col) {
      rr(ctx, x - 4, -38 + bob, 8, 38 - bob, 3, col);
      rr(ctx, x - 4.4, -7 + bob, 8.8, 7, 2, '#3a3029');
    };
    leg(-22, creamD);
    leg(-11, cream);
    leg(14, creamD);
    leg(26, cream);

    ell(ctx, 0, -56 + bob, 31, 17, cream);
    ell(ctx, 0, -49 + bob, 23, 8, '#f3ead6');
    ell(ctx, -6, -62 + bob, 14, 7, creamD);

    ctx.strokeStyle = cream;
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.moveTo(22, -66 + bob);
    ctx.lineTo(38, -82 + bob);
    ctx.stroke();
    var hx = 42, hy = -86 + bob;
    ell(ctx, hx, hy, 14, 11, '#efe2c8', 0.15);
    ell(ctx, hx + 12, hy + 3, 8, 6, '#f6ecd8');
    ell(ctx, hx + 18, hy + 3, 2, 1.6, '#3a3029');

    ctx.strokeStyle = horn;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(hx - 4, hy - 9);
    ctx.quadraticCurveTo(hx - 12, hy - 20, hx - 22, hy - 22);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(hx + 4, hy - 10);
    ctx.quadraticCurveTo(hx + 2, hy - 22, hx - 8, hy - 28);
    ctx.stroke();

    ell(ctx, hx - 11, hy - 2, 7, 4.5, creamD, 0.4);
    ell(ctx, hx + 4, hy + 14, 3.5, 7, '#cfc0a4', 0.1);
    eye(ctx, hx + 4, hy - 2, 2.1);
    ctx.strokeStyle = '#8a7a62';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(hx + 14, hy + 7);
    ctx.quadraticCurveTo(hx + 10, hy + 10, hx + 5, hy + 9);
    ctx.stroke();
  };

  SC.draw.cow = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.2) * 1.1 * mood;
    var chew = Math.sin(t * 2.6) * 0.6 * mood;
    var white = '#f6f1e6';
    var black = '#3a332e';
    var pink = '#e8a0a0';

    ctx.strokeStyle = white;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-44, -64 + bob);
    ctx.quadraticCurveTo(-58, -54 + bob, -56, -40 + bob + Math.sin(t * 2.1) * 4);
    ctx.stroke();
    ell(ctx, -56, -36 + bob, 4.5, 8, black);

    var leg = function (x, col) {
      rr(ctx, x - 6.5, -44 + bob, 13, 44 - bob, 4, col);
      rr(ctx, x - 6.8, -8 + bob, 13.6, 8, 3, '#2f2824');
    };
    leg(-28, black);
    leg(-16, white);
    leg(18, black);
    leg(30, white);

    ell(ctx, 0, -66 + bob, 44, 28, white);
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(0, -66 + bob, 44, 28, 0, 0, Math.PI * 2);
    ctx.clip();
    ell(ctx, -24, -76 + bob, 16, 13, black, 0.3);
    ell(ctx, 6, -58 + bob, 13, 10, black);
    ell(ctx, 26, -78 + bob, 15, 12, black, -0.2);
    ell(ctx, -4, -88 + bob, 12, 8, black);
    ctx.restore();
    ell(ctx, 4, -64 + bob, 26, 8, 'rgba(255,255,255,.35)');
    ell(ctx, -4, -42 + bob, 12, 6, pink);

    var hx = 48, hy = -74 + bob;
    ell(ctx, hx, hy, 23, 20, white, -0.05);
    ell(ctx, hx - 8, hy - 4, 10, 10, black);
    ell(ctx, hx + 13, hy + 8, 14, 11, pink, 0.08);
    ell(ctx, hx + 16, hy + 7, 2.2, 3, '#a8626a');
    ell(ctx, hx + 10, hy + 7, 2, 2.6, '#a8626a');
    ell(ctx, hx + 15, hy + 15 + chew * 0.3, 8, 3 + chew * 0.2, '#8a4a52');
    ell(ctx, hx - 16, hy - 14, 6, 9, white, -0.4);
    ell(ctx, hx - 18, hy - 14, 3, 5, pink, -0.4);

    ctx.strokeStyle = '#c9b89a';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx - 10, hy - 18);
    ctx.quadraticCurveTo(hx - 16, hy - 30, hx - 8, hy - 34);
    ctx.moveTo(hx + 2, hy - 19);
    ctx.quadraticCurveTo(hx + 6, hy - 31, hx + 16, hy - 32);
    ctx.stroke();
    eye(ctx, hx - 2, hy - 4, 2.8);
    ell(ctx, hx + 8, hy + 2, 4, 3, 'rgba(230,120,130,.25)');
  };
})(window.SC);
