(function (SC) {
  'use strict';
  var ell = SC.ell, rr = SC.rr, eye = SC.eye;

  SC.draw.elephant = function (ctx, t, mood) {
    var bob = Math.sin(t * 0.9) * 1.2 * mood;
    var skin = '#9aa3ab';
    var skinD = '#838d95';
    var skinL = '#aeb7be';

    ctx.strokeStyle = skinD;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-52, -82 + bob);
    ctx.quadraticCurveTo(-64, -66 + bob, -60, -42 + bob + Math.sin(t * 2.1) * 4);
    ctx.stroke();
    ell(ctx, -60, -38 + bob, 4, 7, '#5c646b');

    var leg = function (x, col) {
      rr(ctx, x - 10, -50 + bob, 20, 50 - bob, 8, col);
      ell(ctx, x - 5, -4 + bob, 3, 3, '#e9e2d2');
      ell(ctx, x + 1, -4 + bob, 3, 3, '#e9e2d2');
      ell(ctx, x + 6, -4 + bob, 2.5, 2.5, '#e9e2d2');
    };
    leg(-38, skinD);
    leg(-16, skinD);
    leg(16, skin);
    leg(38, skin);

    ell(ctx, 0, -84 + bob, 56, 44, skin);
    ell(ctx, -4, -64 + bob, 38, 18, 'rgba(255,255,255,.08)');
    ell(ctx, 22, -134 + bob, 22, 28, skinD, -0.25);
    ell(ctx, 50, -118 + bob, 31, 30, skin);

    ctx.save();
    ctx.translate(30, -122 + bob);
    ctx.rotate(0.22 + Math.sin(t * 1.4) * 0.03 * mood + Math.max(0, Math.sin(t * 0.7 + 2)) * 0.16 * mood);
    ell(ctx, 0, 0, 26, 32, skin);
    ell(ctx, 2, 0, 18, 24, skinL);
    ctx.restore();

    var sway = Math.sin(t * 1.5) * 8 * mood;
    ctx.strokeStyle = skin;
    ctx.lineWidth = 17;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(74, -112 + bob);
    ctx.bezierCurveTo(92, -96 + bob, 88 + sway * 0.5, -64 + bob, 82 + sway, -38 + bob);
    ctx.stroke();
    ctx.strokeStyle = skinD;
    ctx.lineWidth = 2.5;
    for (var i = 1; i <= 4; i++) {
      var p = i / 5;
      var x = 80 + sway * p * 0.6;
      var y = -106 + bob + 64 * p;
      ctx.beginPath();
      ctx.moveTo(x - 6, y);
      ctx.lineTo(x + 6, y);
      ctx.stroke();
    }

    ctx.strokeStyle = '#f3ead6';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(66, -96 + bob);
    ctx.quadraticCurveTo(76, -84 + bob, 78, -70 + bob);
    ctx.stroke();
    eye(ctx, 58, -126 + bob, 3.2);
    ell(ctx, 48, -112 + bob, 5, 3, 'rgba(240,140,120,.25)');
  };

  SC.draw.lion = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.4) * 1.2 * mood;
    var fur = '#e2a83f';
    var furL = '#f1c979';
    var mane = '#8a4e22';
    var maneD = '#6d3b18';
    var roar = Math.max(0, Math.sin(t * 0.55 + 1.1) - 0.86) / 0.14;

    ctx.strokeStyle = fur;
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-36, -54 + bob);
    ctx.quadraticCurveTo(-54, -46 + bob, -58, -28 + bob + Math.sin(t * 1.8) * 5);
    ctx.stroke();
    ell(ctx, -59, -22 + bob, 6, 9, maneD, 0.4);

    var leg = function (x, col) {
      rr(ctx, x - 7, -44 + bob, 14, 44 - bob, 6, col);
      ell(ctx, x, -3, 9, 4, '#d59a35');
    };
    leg(-26, '#d89c37');
    leg(-12, fur);
    leg(12, '#d89c37');
    leg(26, fur);

    ell(ctx, 0, -56 + bob, 38, 24, fur);
    ell(ctx, 2, -46 + bob, 26, 12, furL);

    var hx = 38, hy = -74 + bob;
    for (var i = 0; i < 12; i++) {
      var a = i / 12 * Math.PI * 2;
      ell(ctx, hx + Math.cos(a) * 25, hy + Math.sin(a) * 25, 13, 13, i % 2 ? maneD : mane);
    }
    ell(ctx, hx, hy, 26, 26, mane);
    ell(ctx, hx - 14, hy - 24, 7, 8, fur);
    ell(ctx, hx - 13, hy - 24, 4, 4.5, '#b97a4b');
    ell(ctx, hx + 4, hy - 27, 6, 7, fur);
    ell(ctx, hx + 4, hy - 27, 3, 4, '#b97a4b');
    ell(ctx, hx, hy, 21, 20, fur);
    ell(ctx, hx + 10, hy + 8, 12, 9, furL);
    ell(ctx, hx + 17, hy + 4, 4.5, 3.5, '#5b3a2a');
    ctx.strokeStyle = '#5b3a2a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(hx + 17, hy + 7);
    ctx.lineTo(hx + 17, hy + 10);
    ctx.moveTo(hx + 17, hy + 10);
    ctx.quadraticCurveTo(hx + 12, hy + 14, hx + 8, hy + 11);
    ctx.moveTo(hx + 17, hy + 10);
    ctx.quadraticCurveTo(hx + 21, hy + 14, hx + 25, hy + 10);
    ctx.stroke();
    if (roar > 0.02) {
      ell(ctx, hx + 16, hy + 12 + roar * 2, 5.5 * roar, 5 * roar, '#5b2a22');
      ell(ctx, hx + 16, hy + 13 + roar * 2, 3 * roar, 3.2 * roar, '#d9756a');
    }
    eye(ctx, hx - 2, hy - 4, 2.8);
    eye(ctx, hx + 11, hy - 4, 2.8);
    ctx.strokeStyle = 'rgba(90,60,40,.5)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(hx + 14, hy + 10);
    ctx.lineTo(hx + 30, hy + 7);
    ctx.moveTo(hx + 14, hy + 12);
    ctx.lineTo(hx + 30, hy + 14);
    ctx.stroke();
  };

  SC.draw.guepard = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.5) * 1.0 * mood;
    var fur = '#e6ba5f';
    var furL = '#f3d99a';
    var dark = '#3b2d1c';

    ctx.strokeStyle = fur;
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    var tw = Math.sin(t * 2) * 4 * mood;
    ctx.beginPath();
    ctx.moveTo(-40, -58 + bob);
    ctx.quadraticCurveTo(-58, -56 + bob, -64, -40 + bob);
    ctx.quadraticCurveTo(-68, -30 + bob, -74, -36 + bob + tw);
    ctx.stroke();
    ell(ctx, -75, -36 + bob + tw, 4, 5, dark);

    var leg = function (x, col) {
      rr(ctx, x - 4.5, -44 + bob, 9, 44 - bob, 4.5, col);
      ell(ctx, x, -2.5, 6, 3, '#d9a84a');
    };
    leg(-30, '#d4a44a');
    leg(-20, fur);
    leg(18, '#d4a44a');
    leg(29, fur);

    ctx.save();
    ctx.beginPath();
    ctx.ellipse(0, -56 + bob, 42, 20, 0, 0, Math.PI * 2);
    ctx.clip();
    ell(ctx, 0, -56 + bob, 48, 25, fur);
    ell(ctx, 4, -46 + bob, 32, 9, furL);
    var spots = [
      [-34, -62], [-24, -52], [-16, -66], [-8, -50], [0, -64], [8, -48], [16, -62],
      [24, -52], [-28, -44], [-6, -58], [12, -56], [30, -62], [-38, -52], [22, -44]
    ];
    spots.forEach(function (s) { ell(ctx, s[0], s[1] + bob, 3.4, 3.2, dark); });
    ctx.restore();

    var hx = 46, hy = -78 + bob;
    ell(ctx, 34, -68 + bob, 15, 14, fur);
    ell(ctx, hx, hy, 16, 15, fur);
    ell(ctx, 34, -72 + bob, 2.8, 2.8, dark);
    ell(ctx, 40, -64 + bob, 2.6, 2.6, dark);
    ell(ctx, hx - 10, hy - 13, 5, 6, fur);
    ell(ctx, hx - 9, hy - 13, 2.8, 3.5, '#8a5a3a');
    ell(ctx, hx + 2, hy - 15, 5, 6, fur);
    ell(ctx, hx + 2, hy - 15, 2.8, 3.5, '#8a5a3a');
    ell(ctx, hx + 9, hy + 5, 9, 7, '#f6e7c2');
    ell(ctx, hx + 16, hy + 2, 3, 2.4, '#2e2318');
    ctx.strokeStyle = dark;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(hx + 1, hy - 4);
    ctx.quadraticCurveTo(hx + 7, hy - 2, hx + 10, hy + 4);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(hx + 9, hy - 5);
    ctx.quadraticCurveTo(hx + 14, hy - 2, hx + 16, hy + 3);
    ctx.stroke();
    eye(ctx, hx + 2, hy - 6, 2.4);
    eye(ctx, hx + 10, hy - 7, 2.2);
    ctx.strokeStyle = '#6b4a2e';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(hx + 16, hy + 6);
    ctx.quadraticCurveTo(hx + 12, hy + 11, hx + 6, hy + 9);
    ctx.stroke();
  };
})(window.SC);
