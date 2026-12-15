(function (SC) {
  'use strict';
  var ell = SC.ell, rr = SC.rr, eye = SC.eye;

  SC.draw.phacochere = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.6) * 1.1 * mood;
    var fur = '#8b6b52';
    var furD = '#75573f';
    var furL = '#a98a70';

    ctx.strokeStyle = furD;
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-34, -54 + bob);
    ctx.quadraticCurveTo(-48, -58 + bob, -46, -76 + bob + Math.sin(t * 4) * 3);
    ctx.stroke();
    ell(ctx, -46, -79 + bob, 3.5, 5, '#5b4532');

    var leg = function (x, col) {
      rr(ctx, x - 4.5, -34 + bob, 9, 34 - bob, 4, col);
      rr(ctx, x - 4.8, -6 + bob, 9.6, 6, 2, '#2e2318');
    };
    leg(-24, furD);
    leg(-12, fur);
    leg(14, furD);
    leg(26, fur);

    ell(ctx, 0, -54 + bob, 34, 22, fur);
    ell(ctx, 0, -44 + bob, 24, 9, furL);

    ctx.strokeStyle = '#4a382a';
    ctx.lineWidth = 3;
    for (var i = 0; i < 7; i++) {
      var mx = -20 + i * 7;
      ctx.beginPath();
      ctx.moveTo(mx, -74 + bob);
      ctx.lineTo(mx - 2, -84 + bob);
      ctx.stroke();
    }

    var hx = 38, hy = -58 + bob;
    ell(ctx, hx, hy, 24, 19, fur, -0.08);
    ell(ctx, hx + 21, hy + 6, 12, 10, furL);
    ell(ctx, hx + 24, hy + 3, 2.4, 2, '#4a3524');
    ell(ctx, hx + 17, hy + 4, 2, 1.7, '#4a3524');

    ctx.strokeStyle = '#f3ead6';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(hx + 22, hy + 12);
    ctx.quadraticCurveTo(hx + 32, hy + 10, hx + 33, hy - 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(hx + 12, hy + 14);
    ctx.quadraticCurveTo(hx + 18, hy + 12, hx + 18, hy + 5);
    ctx.stroke();

    ell(ctx, hx + 2, hy - 6, 4, 3, furL);
    ell(ctx, hx + 10, hy + 2, 3.5, 3, furL);
    ell(ctx, hx - 12, hy - 16, 6, 9, furD, -0.4);
    ell(ctx, hx + 2, hy - 18, 6, 9, fur, 0.15);
    eye(ctx, hx + 6, hy - 5, 2.2);

    ctx.strokeStyle = '#4a3524';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(hx + 14, hy + 15);
    ctx.quadraticCurveTo(hx + 22, hy + 16, hx + 30, hy + 11);
    ctx.stroke();
  };

  SC.draw.babouin = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.4) * 1.1 * mood;
    var fur = '#8a795b';
    var furD = '#6f6046';
    var furL = '#a5946f';
    var face = '#b9a79a';
    var faceD = '#9c8a7e';

    ctx.strokeStyle = furD;
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-28, -56 + bob);
    ctx.bezierCurveTo(-52, -60 + bob, -52, -96 + bob, -34, -98 + bob + Math.sin(t * 1.7) * 3);
    ctx.stroke();

    var leg = function (x, col, flip) {
      rr(ctx, x - 6, -46 + bob, 12, 46 - bob, 5, col);
      ell(ctx, x + (flip ? 3 : -2), -3 + bob, 8, 4, '#4a3d2c');
    };
    leg(-22, furD, false);
    leg(-8, furD, false);
    leg(14, fur, true);
    leg(28, fur, true);

    ell(ctx, 0, -58 + bob, 29, 27, fur);
    ell(ctx, 4, -48 + bob, 18, 13, furL);

    for (var i = 0; i < 7; i++) {
      var a = -0.2 + i * 0.28;
      ell(ctx, 17 + Math.cos(a) * 13, -74 + Math.sin(a) * 13 + bob, 7, 7, i % 2 ? fur : furL);
    }

    var hx = 30, hy = -88 + bob;
    for (var j = 0; j < 9; j++) {
      var b = j / 9 * Math.PI * 2;
      ell(ctx, hx - 2 + Math.cos(b) * 17, hy + 2 + Math.sin(b) * 18, 9, 9, j % 2 ? fur : furD);
    }
    ell(ctx, hx, hy, 19, 20, fur);
    ell(ctx, hx + 5, hy + 2, 12, 15, face);
    ell(ctx, hx + 12, hy + 9, 10, 8, faceD);
    ell(ctx, hx + 15, hy + 7, 2.2, 1.6, '#4a3a30');
    ell(ctx, hx + 10, hy + 7, 1.8, 1.4, '#4a3a30');

    ctx.strokeStyle = '#6f6046';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(hx - 2, hy - 4);
    ctx.lineTo(hx + 14, hy - 3);
    ctx.stroke();

    eye(ctx, hx + 3, hy - 1, 2.2);
    eye(ctx, hx + 12, hy - 1, 2.0);
    ell(ctx, hx - 16, hy, 5, 7, furD, -0.2);
    ell(ctx, hx + 18, hy + 12, 6, 5, faceD);

    ctx.strokeStyle = '#6f5a4a';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(hx + 10, hy + 15);
    ctx.quadraticCurveTo(hx + 15, hy + 18, hx + 20, hy + 15);
    ctx.stroke();
  };
})(window.SC);
