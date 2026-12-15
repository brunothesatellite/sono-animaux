(function (SC) {
  'use strict';
  var ell = SC.ell, rr = SC.rr, eye = SC.eye, line = SC.line;

  SC.draw.jay = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.9) * 1.0 * mood;
    var brown = '#b98a7a';
    var brownD = '#987062';
    var blue = '#4a8ac9';

    line(ctx, -3, -20 + bob, -3, -3, '#5a4a3a', 3);
    line(ctx, 5, -20 + bob, 5, -3, '#5a4a3a', 3);

    ell(ctx, -24, -36 + bob, 17, 7, '#2e2a2a', -0.4);
    ell(ctx, 0, -42 + bob, 22, 19, brown);
    ell(ctx, 3, -38 + bob, 14, 13, '#e6d2bc');
    ell(ctx, -3, -44 + bob, 16, 12, brownD);
    ell(ctx, 1, -44 + bob, 11, 8, blue);
    for (var i = 0; i < 3; i++) {
      ell(ctx, -3 + i * 4, -47 + bob + i * 2, 5, 1.6, '#f2ede2', 0.4);
    }

    var hx = 15, hy = -62 + bob;
    ell(ctx, hx, hy, 11, 10, brown);
    ell(ctx, hx - 2, hy - 11, 3.5, 8, '#2e2a2a', -0.25);
    ell(ctx, hx + 3, hy - 12, 3.5, 8, '#2e2a2a', 0.15);
    ell(ctx, hx + 5, hy + 3, 5, 4, '#e6d2bc');
    ctx.fillStyle = '#2e2a2a';
    ctx.beginPath();
    ctx.moveTo(hx + 8, hy - 1);
    ctx.lineTo(hx + 19, hy + 1);
    ctx.lineTo(hx + 8, hy + 3);
    ctx.closePath();
    ctx.fill();
    eye(ctx, hx + 3, hy - 2, 2);
  };

  SC.draw.fawn = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.5) * 1.0 * mood;
    var tan = '#c9975c';
    var tanD = '#a97a45';
    var cream = '#f0e0c0';

    ell(ctx, -26, -46 + bob, 5, 7, tanD, -0.3);
    var leg = function (x, col) {
      rr(ctx, x - 3.6, -48 + bob, 7.2, 48 - bob, 3, col);
      rr(ctx, x - 4, -7 + bob, 8, 7, 2, '#3b2e22');
    };
    leg(-22, tanD);
    leg(-12, tan);
    leg(14, tanD);
    leg(24, tan);

    ell(ctx, 0, -58 + bob, 30, 19, tan);
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(0, -58 + bob, 30, 19, 0, 0, Math.PI * 2);
    ctx.clip();
    var spots = [[-18, -64], [-6, -70], [6, -62], [14, -68], [-14, -52], [12, -52], [0, -54]];
    for (var i = 0; i < spots.length; i++) ell(ctx, spots[i][0], spots[i][1] + bob, 4, 3.4, '#f6ead2');
    ctx.restore();
    ell(ctx, 2, -48 + bob, 22, 8, cream);

    var hx = 38, hy = -76 + bob;
    ctx.strokeStyle = tan;
    ctx.lineWidth = 12;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(20, -66 + bob);
    ctx.lineTo(hx - 8, hy + 8);
    ctx.stroke();

    ell(ctx, hx, hy, 14, 12, tan, 0.1);
    ell(ctx, hx + 9, hy + 5, 8, 6, cream);
    ell(ctx, hx + 15, hy + 4, 2.2, 1.8, '#3b2a1c');
    ell(ctx, hx - 12, hy - 10, 7, 5, tan, -0.7);
    ell(ctx, hx - 12, hy - 10, 4, 2.6, '#e8c9a0', -0.7);
    ell(ctx, hx - 2, hy - 12, 7, 5, tan, 0.1);
    ell(ctx, hx - 2, hy - 12, 4, 2.6, '#e8c9a0', 0.1);
    eye(ctx, hx + 3, hy - 2, 2.4);
    ell(ctx, hx + 3, hy + 4, 4, 3, 'rgba(230,130,110,.22)');
  };

  SC.draw.fox = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.5) * 1.1 * mood;
    var sw = Math.sin(t * 1.8) * 0.12 * mood;
    var orange = '#d9782e';
    var orangeD = '#b85e20';
    var cream = '#f7ead6';
    var dark = '#3b2a1e';

    ctx.save();
    ctx.translate(-32, -50 + bob);
    ctx.rotate(sw);
    ell(ctx, -24, 2, 26, 12, orange);
    ell(ctx, -44, 4, 12, 8, cream);
    ctx.restore();

    var leg = function (x, col) {
      rr(ctx, x - 5, -38 + bob, 10, 38 - bob, 4, col);
      rr(ctx, x - 5, -7 + bob, 10, 7, 3, dark);
    };
    leg(-22, '#5a3520');
    leg(-10, dark);
    leg(14, '#5a3520');
    leg(26, dark);

    ell(ctx, 0, -54 + bob, 34, 20, orange);
    ell(ctx, 2, -46 + bob, 24, 10, cream);
    ell(ctx, -4, -62 + bob, 20, 11, orangeD);

    var hx = 38, hy = -68 + bob;
    ctx.strokeStyle = orange;
    ctx.lineWidth = 13;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(18, -60 + bob);
    ctx.lineTo(hx - 8, hy + 6);
    ctx.stroke();
    ell(ctx, hx, hy, 16, 14, orange, 0.1);
    ell(ctx, hx + 11, hy + 6, 10, 7, cream);
    ell(ctx, hx + 17, hy + 4, 6, 7, orange);
    ell(ctx, hx + 25, hy + 4, 2.4, 2, dark);

    ctx.fillStyle = orangeD;
    ctx.beginPath();
    ctx.moveTo(hx - 12, hy - 8);
    ctx.lineTo(hx - 16, hy - 26);
    ctx.lineTo(hx - 4, hy - 14);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(hx - 14, hy - 12);
    ctx.lineTo(hx - 16, hy - 26);
    ctx.lineTo(hx - 9, hy - 19);
    ctx.closePath();
    ctx.fill();
    ell(ctx, hx - 8, hy - 14, 5, 6, orange, 0.2);

    eye(ctx, hx + 4, hy - 3, 2.4);
    ell(ctx, hx + 6, hy + 6, 4, 3, 'rgba(230,130,110,.2)');
    ctx.strokeStyle = '#6f4a2e';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(hx + 22, hy + 9);
    ctx.quadraticCurveTo(hx + 17, hy + 13, hx + 11, hy + 11);
    ctx.stroke();
  };

  SC.draw.badger = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.6) * 1.0 * mood;
    var grey = '#8a8a86';
    var greyD = '#6f6f6b';
    var white = '#f4f1e8';
    var dark = '#2e2a28';

    var leg = function (x, col) {
      rr(ctx, x - 5.5, -28 + bob, 11, 28 - bob, 4, col);
      rr(ctx, x - 5.5, -6 + bob, 11, 6, 2, '#2a2420');
    };
    leg(-24, '#3b3735');
    leg(-12, dark);
    leg(16, '#3b3735');
    leg(28, dark);

    ell(ctx, 0, -40 + bob, 38, 22, grey);
    ell(ctx, -2, -34 + bob, 30, 9, '#c9c7bd');
    ell(ctx, -6, -46 + bob, 22, 12, greyD);
    ell(ctx, -36, -34 + bob, 6, 5, '#d9d6cc');

    var hx = 34, hy = -48 + bob;
    ell(ctx, hx, hy, 20, 17, white, 0.1);
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(hx - 10, hy - 12);
    ctx.quadraticCurveTo(hx + 4, hy - 16, hx + 18, hy - 8);
    ctx.quadraticCurveTo(hx + 8, hy - 6, hx - 2, hy - 2);
    ctx.quadraticCurveTo(hx - 6, hy - 6, hx - 10, hy - 12);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(hx - 10, hy - 12);
    ctx.quadraticCurveTo(hx - 6, hy + 2, hx + 2, hy + 6);
    ctx.quadraticCurveTo(hx - 6, hy + 4, hx - 12, hy - 2);
    ctx.closePath();
    ctx.fill();

    ell(ctx, hx + 15, hy + 6, 9, 7, white);
    ell(ctx, hx + 22, hy + 5, 3.4, 2.8, dark);
    ell(ctx, hx - 10, hy - 14, 5, 6, greyD, -0.2);
    eye(ctx, hx + 8, hy - 2, 2.2);
  };

  SC.draw.boar = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.4) * 1.1 * mood;
    var grunt = Math.max(0, Math.sin(t * 0.6 + 1)) * 0.4 * mood;
    var fur = '#5a4636';
    var furD = '#463528';
    var furL = '#7a6049';

    ctx.strokeStyle = furD;
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-42, -58 + bob);
    ctx.quadraticCurveTo(-52, -52 + bob, -50, -42 + bob + Math.sin(t * 3) * 3);
    ctx.stroke();

    var leg = function (x, col) {
      rr(ctx, x - 6, -34 + bob, 12, 34 - bob, 4.5, col);
      rr(ctx, x - 6.4, -7 + bob, 12.8, 7, 3, '#2a211b');
    };
    leg(-26, furD);
    leg(-14, fur);
    leg(18, furD);
    leg(32, fur);

    ell(ctx, 0, -62 + bob, 44, 28, fur);
    ell(ctx, 12, -82 + bob, 24, 19, fur);
    ell(ctx, 2, -50 + bob, 32, 10, furL);

    ctx.strokeStyle = '#33261c';
    ctx.lineWidth = 4;
    for (var i = 0; i < 8; i++) {
      var mx = -6 + i * 7;
      ctx.beginPath();
      ctx.moveTo(mx, -86 + bob - Math.max(0, i - 2) * 1.5);
      ctx.lineTo(mx - 3, -98 + bob);
      ctx.stroke();
    }

    var hx = 46, hy = -64 + bob;
    ell(ctx, hx, hy, 24, 20, fur, 0.08);
    ell(ctx, hx + 20, hy + 7, 15, 12, '#8a6a52');
    ell(ctx, hx + 32, hy + 6 + grunt, 5, 4, '#6f4f3d');
    ell(ctx, hx + 26, hy + 5, 2.4, 2, '#2e2318');
    ell(ctx, hx + 19, hy + 6, 2.2, 1.8, '#2e2318');

    ctx.strokeStyle = '#f3ead6';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(hx + 22, hy + 14);
    ctx.quadraticCurveTo(hx + 32, hy + 12, hx + 34, hy + 1);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(hx + 12, hy + 16);
    ctx.quadraticCurveTo(hx + 18, hy + 14, hx + 19, hy + 6);
    ctx.stroke();

    ell(ctx, hx - 12, hy - 16, 7, 9, furD, -0.35);
    ell(ctx, hx + 4, hy - 19, 7, 9, fur, 0.15);
    eye(ctx, hx + 6, hy - 4, 2.2);
  };
})(window.SC);
