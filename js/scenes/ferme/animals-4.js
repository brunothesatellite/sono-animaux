(function (SC) {
  'use strict';
  var ell = SC.ell, rr = SC.rr, eye = SC.eye;

  SC.draw.cat = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.6) * 0.9 * mood;
    var sw = Math.sin(t * 2.3) * 6 * mood;
    var orange = '#e39a4f';
    var orangeD = '#bf7a35';
    var cream = '#f8e8cc';

    ctx.strokeStyle = orangeD;
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-16, -22 + bob);
    ctx.quadraticCurveTo(-34, -18 + bob, -30 + sw, -38 + bob);
    ctx.stroke();
    ell(ctx, -30 + sw * 0.6, -42 + bob, 5, 6, orangeD, 0.4);

    ell(ctx, 0, -30 + bob, 20, 24, orange);
    ell(ctx, 3, -24 + bob, 12, 16, cream);
    ctx.strokeStyle = orangeD;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-12, -40 + bob);
    ctx.quadraticCurveTo(-8, -30 + bob, -12, -20 + bob);
    ctx.moveTo(-4, -44 + bob);
    ctx.quadraticCurveTo(0, -34 + bob, -4, -24 + bob);
    ctx.stroke();

    ell(ctx, -8, -8 + bob, 10, 6, orangeD);
    ell(ctx, 8, -8 + bob, 10, 6, orange);
    ell(ctx, 14, -3 + bob, 8, 4, cream);

    var hx = 8, hy = -58 + bob;
    ell(ctx, hx, hy, 17, 14, orange);
    ell(ctx, hx - 11, hy - 14, 7, 9, orange, -0.3);
    ell(ctx, hx - 11, hy - 14, 3.5, 5, '#f2a9a0', -0.3);
    ell(ctx, hx + 9, hy - 15, 7, 9, orange, 0.25);
    ell(ctx, hx + 9, hy - 15, 3.5, 5, '#f2a9a0', 0.25);
    ell(ctx, hx + 3, hy + 4, 8, 6, cream);
    ell(ctx, hx + 10, hy + 3, 2.2, 1.8, '#a8564a');
    eye(ctx, hx - 2, hy - 2, 2.3);
    eye(ctx, hx + 9, hy - 2, 2.3);
    ctx.strokeStyle = 'rgba(90,60,40,.5)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(hx + 8, hy + 6);
    ctx.lineTo(hx + 24, hy + 3);
    ctx.moveTo(hx + 8, hy + 8);
    ctx.lineTo(hx + 23, hy + 10);
    ctx.stroke();
  };

  SC.draw.frabbit = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.8) * 1.0 * mood;
    var hop = Math.abs(Math.sin(t * 1.3)) * 3 * mood;
    var y = -hop;
    var fur = '#c9a074';
    var furL = '#f4ead8';
    var pink = '#f2a9a0';

    ell(ctx, -20, -18 + bob + y, 7, 7, furL);
    var leg = function (x, col) {
      ell(ctx, x, -6 + bob + y, 10, 7, col);
      ell(ctx, x + 3, -2 + y, 6, 3, furL);
    };
    leg(-10, fur);
    leg(8, fur);
    ell(ctx, 0, -24 + bob + y, 22, 18, fur);
    ell(ctx, 2, -20 + bob + y, 15, 12, furL);

    var hx = 18, hy = -44 + bob + y;
    ell(ctx, hx, hy, 14, 12, fur);
    ell(ctx, hx + 8, hy + 4, 8, 6, furL);
    ell(ctx, hx + 13, hy + 3, 2, 1.6, pink);

    ctx.save();
    ctx.translate(hx - 4, hy - 10);
    ctx.rotate(-0.2 + Math.sin(t * 0.9) * 0.06 * mood);
    ell(ctx, 0, -14, 6, 17, fur);
    ell(ctx, 0, -14, 3, 11, pink);
    ctx.restore();
    ctx.save();
    ctx.translate(hx + 6, hy - 10);
    ctx.rotate(0.18 + Math.sin(t * 0.9 + 0.6) * 0.06 * mood);
    ell(ctx, 0, -14, 6, 17, fur);
    ell(ctx, 0, -14, 3, 11, pink);
    ctx.restore();

    eye(ctx, hx + 4, hy - 2, 2.2);
    ell(ctx, hx + 5, hy + 4, 4, 3, 'rgba(230,120,110,.25)');
  };

  SC.draw.turkey = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.5) * 1.1 * mood;
    var fanned = 0.75 + 0.25 * Math.sin(t * 0.8) * mood;
    var brown = '#6f4a32';
    var brownD = '#553525';
    var brownL = '#8a5f3f';

    // Hampes reliant les plumes de la queue au corps
    ctx.strokeStyle = brownD;
    ctx.lineCap = 'round';
    ctx.lineWidth = 5;
    for (var j = -4; j <= 4; j++) {
      var aj = j * 0.24 * fanned - Math.PI / 2;
      var lenj = 46 * fanned;
      var sx = -18 + Math.cos(aj) * lenj * 0.78;
      var sy = -48 + Math.sin(aj) * lenj * 0.78 + bob;
      ctx.beginPath();
      ctx.moveTo(-12, -42 + bob);
      ctx.quadraticCurveTo(-18 + Math.cos(aj) * lenj * 0.42, -46 + Math.sin(aj) * lenj * 0.42 + bob, sx, sy);
      ctx.stroke();
    }
    ell(ctx, -14, -43 + bob, 11, 9, brownD);

    for (var i = -4; i <= 4; i++) {
      var a = i * 0.24 * fanned - Math.PI / 2;
      var len = 46 * fanned;
      var tx = -18 + Math.cos(a) * len;
      var ty = -48 + Math.sin(a) * len + bob;
      ell(ctx, tx, ty, 13, 8, i % 2 ? brownL : brown, a + Math.PI / 2);
      ell(ctx, tx - Math.cos(a) * 5, ty - Math.sin(a) * 5, 6, 4, '#c9a25a', a + Math.PI / 2);
      ell(ctx, tx - Math.cos(a) * 5, ty - Math.sin(a) * 5, 3, 2, brownD, a + Math.PI / 2);
    }

    ctx.strokeStyle = '#e8b13a';
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-4, -22 + bob);
    ctx.lineTo(-4, -2);
    ctx.moveTo(-4, -2);
    ctx.lineTo(-11, 0);
    ctx.moveTo(-4, -2);
    ctx.lineTo(3, 0);
    ctx.moveTo(8, -22 + bob);
    ctx.lineTo(8, -2);
    ctx.moveTo(8, -2);
    ctx.lineTo(1, 0);
    ctx.moveTo(8, -2);
    ctx.lineTo(15, 0);
    ctx.stroke();

    ell(ctx, 0, -46 + bob, 28, 22, brown);
    ell(ctx, 2, -42 + bob, 20, 15, brownL);
    ell(ctx, -4, -52 + bob, 16, 11, brownD);
    ell(ctx, -22, -40 + bob, 10, 8, brownD, -0.4);

    var hx = 28, hy = -72 + bob;
    ell(ctx, hx - 5, hy + 10, 8, 12, '#d95a4a');
    ell(ctx, hx, hy, 10, 11, '#e8958a');
    ell(ctx, hx + 4, hy + 4, 2, 1.8, '#3a2a1c');
    ctx.fillStyle = '#e8b13a';
    ctx.beginPath();
    ctx.moveTo(hx + 7, hy - 3);
    ctx.lineTo(hx + 22, hy + 2);
    ctx.lineTo(hx + 8, hy + 4);
    ctx.closePath();
    ctx.fill();
    ell(ctx, hx + 2, hy + 12, 3, 6, '#d94b33');
    eye(ctx, hx + 3, hy - 2, 2);
  };

  SC.draw.peacock = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.3) * 1.0 * mood;
    var fan = 0.55 + 0.45 * Math.max(0, Math.sin(t * 0.45 + 0.4)) * (0.4 + 0.6 * mood);
    var blue = '#2f6fb5';
    var blueD = '#22548c';
    var green = '#2f8a6e';

    for (var i = -4; i <= 4; i++) {
      var a = i * 0.2 * fan - Math.PI / 2;
      var len = 86 * fan;
      var tx = -16 + Math.cos(a) * len;
      var ty = -48 + Math.sin(a) * len;
      ctx.strokeStyle = i % 2 ? '#3f9a6e' : '#6a9a3a';
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-16, -46 + bob);
      ctx.quadraticCurveTo(-16 + Math.cos(a) * len * 0.6, -46 + Math.sin(a) * len * 0.6 + bob, tx, ty + bob);
      ctx.stroke();
      ell(ctx, tx, ty + bob, 7.5, 6, '#2f6fb5', a + Math.PI / 2);
      ell(ctx, tx, ty + bob, 4.5, 3.5, '#e8b13a', a + Math.PI / 2);
      ell(ctx, tx, ty + bob, 2.2, 1.8, blueD, a + Math.PI / 2);
    }

    ctx.strokeStyle = '#c9a86a';
    ctx.lineWidth = 3.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-4, -22 + bob);
    ctx.lineTo(-4, -2);
    ctx.moveTo(-4, -2);
    ctx.lineTo(-10, 0);
    ctx.moveTo(-4, -2);
    ctx.lineTo(2, 0);
    ctx.moveTo(6, -22 + bob);
    ctx.lineTo(6, -2);
    ctx.moveTo(6, -2);
    ctx.lineTo(0, 0);
    ctx.moveTo(6, -2);
    ctx.lineTo(12, 0);
    ctx.stroke();

    ell(ctx, 0, -44 + bob, 20, 24, blue);
    ell(ctx, 4, -46 + bob, 13, 18, '#3f86cf');
    ell(ctx, -6, -46 + bob, 12, 16, blueD);

    ctx.strokeStyle = blue;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(10, -60 + bob);
    ctx.quadraticCurveTo(16, -76 + bob, 16, -88 + bob);
    ctx.stroke();

    var hx = 18, hy = -94 + bob;
    ell(ctx, hx, hy, 10, 9, blue);
    ell(ctx, hx + 3, hy + 1, 6, 5, '#f4f1e8');
    ell(ctx, hx + 8, hy - 4, 2.6, 2, '#e8b13a');
    ell(ctx, hx + 1, hy + 12, 8, 4, '#2f6fb5', 0.2);
    eye(ctx, hx + 4, hy - 2, 2);

    ctx.strokeStyle = blueD;
    ctx.lineWidth = 2.2;
    for (var c = -2; c <= 2; c++) {
      ctx.beginPath();
      ctx.moveTo(hx + c * 2, hy - 8);
      ctx.lineTo(hx + c * 4, hy - 22);
      ctx.stroke();
      ell(ctx, hx + c * 4, hy - 23, 3, 3, '#3f86cf');
    }
  };

  SC.draw.barnowl = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.8) * 1.0 * mood;
    var gold = '#c9a25a';
    var goldD = '#a67f40';
    var pale = '#f4ecdc';

    ctx.strokeStyle = '#d9a86a';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-6, -16 + bob);
    ctx.lineTo(-6, -4);
    ctx.moveTo(-6, -4);
    ctx.lineTo(-12, -2);
    ctx.moveTo(-6, -4);
    ctx.lineTo(0, -2);
    ctx.moveTo(6, -16 + bob);
    ctx.lineTo(6, -4);
    ctx.moveTo(6, -4);
    ctx.lineTo(0, -2);
    ctx.moveTo(6, -4);
    ctx.lineTo(12, -2);
    ctx.stroke();

    ell(ctx, 0, -46 + bob, 26, 30, pale);
    ell(ctx, 0, -44 + bob, 23, 24, gold);
    ell(ctx, 2, -38 + bob, 15, 18, pale);
    ell(ctx, -2, -46 + bob, 20, 15, goldD, 0.1);

    var hx = 2, hy = -74 + bob;
    ell(ctx, hx, hy, 19, 16, pale);
    ell(ctx, hx - 9, hy - 2, 8, 9, '#fffaf0');
    ell(ctx, hx + 9, hy - 2, 8, 9, '#fffaf0');
    ell(ctx, hx - 9, hy - 1, 4.4, 5.2, '#2e2a26');
    ell(ctx, hx + 9, hy - 1, 4.4, 5.2, '#2e2a26');
    ell(ctx, hx - 8, hy - 3, 1.3, 1.3, '#fff');
    ell(ctx, hx + 10, hy - 3, 1.3, 1.3, '#fff');
    ctx.fillStyle = '#d9b06a';
    ctx.beginPath();
    ctx.moveTo(hx - 3, hy + 6);
    ctx.lineTo(hx, hy + 15);
    ctx.lineTo(hx + 3, hy + 6);
    ctx.closePath();
    ctx.fill();
  };
})(window.SC);
