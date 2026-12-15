(function (SC) {
  'use strict';
  var ell = SC.ell, rr = SC.rr, eye = SC.eye;

  SC.draw.rhino = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.1) * 1.1 * mood;
    var skin = '#918b84';
    var skinD = '#7c7670';
    var skinL = '#a39d95';
    var scrape = Math.max(0, Math.sin(t * 0.62 + 0.5) - 0.86) / 0.14;

    ctx.strokeStyle = skinD;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-52, -74 + bob);
    ctx.quadraticCurveTo(-64, -62 + bob, -60, -44 + bob + Math.sin(t * 2.2) * 4);
    ctx.stroke();
    ell(ctx, -61, -40 + bob, 4, 6, '#57514b');

    var leg = function (x, col) {
      rr(ctx, x - 10, -46 + bob, 20, 46 - bob, 8, col);
      ell(ctx, x - 4, -4 + bob, 4, 3, '#e6dfcf');
      ell(ctx, x + 4, -4 + bob, 4, 3, '#e6dfcf');
    };
    leg(-36, skinD);
    leg(-14, skinD);
    leg(18, skin);
    leg(40, skin);

    ell(ctx, 0, -76 + bob, 54, 38, skin);
    ell(ctx, -4, -58 + bob, 40, 16, 'rgba(255,255,255,.07)');

    ctx.strokeStyle = 'rgba(70,64,58,.35)';
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-16, -104 + bob);
    ctx.quadraticCurveTo(-10, -84 + bob, -16, -64 + bob);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(10, -102 + bob);
    ctx.quadraticCurveTo(15, -82 + bob, 10, -62 + bob);
    ctx.stroke();

    ell(ctx, 56, -86 + bob, 31, 25, skin);
    ell(ctx, 78, -72 + bob, 20, 17, skin);
    ell(ctx, 44, -108 + bob, 6, 10, skin, -0.35);
    ell(ctx, 45, -108 + bob, 3, 6, '#c99d96', -0.35);
    ell(ctx, 58, -112 + bob, 6, 10, skin, 0.15);
    ell(ctx, 58, -112 + bob, 3, 6, '#c99d96', 0.15);

    ctx.fillStyle = '#f0e8d6';
    ctx.beginPath();
    ctx.moveTo(84, -84 + bob);
    ctx.quadraticCurveTo(98, -100 + bob, 92, -122 + bob);
    ctx.quadraticCurveTo(90, -100 + bob, 76, -92 + bob);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(68, -98 + bob);
    ctx.quadraticCurveTo(76, -108 + bob, 74, -118 + bob);
    ctx.quadraticCurveTo(70, -106 + bob, 62, -102 + bob);
    ctx.closePath();
    ctx.fill();

    ell(ctx, 88, -70 + bob, 2.2, 1.8, '#57514b');
    eye(ctx, 62, -92 + bob, 2.8);
    ctx.strokeStyle = '#57514b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(82, -62 + bob);
    ctx.quadraticCurveTo(74, -58 + bob, 66, -62 + bob);
    ctx.stroke();
    ell(ctx, 68, -78 + bob, 5, 3, 'rgba(230,120,100,.2)');
    ell(ctx, -10, -100 + bob, 18, 8, 'rgba(255,255,255,.05)');
    if (scrape > 0.02) {
      for (var di = 0; di < 4; di++) {
        var dxp = 14 - di * 10 - scrape * 16;
        var dyp = -5 - di * 4 - Math.abs(Math.sin(t * 8 + di)) * 5;
        ell(ctx, dxp, dyp + bob, 9 - di * 1.4, 5.5 - di * 0.7, 'rgba(196,166,116,' + (0.38 * scrape * (1 - di * 0.15)).toFixed(2) + ')');
      }
    }
  };

  SC.draw.hippopotame = function (ctx, t, mood) {
    var bob = Math.sin(t * 0.9) * 1.2 * mood;
    var skin = '#8f86a2';
    var skinD = '#7d748f';
    var skinL = '#b3a7b8';
    var yawn = Math.max(0, Math.sin(t * 0.5 + 0.6) - 0.85) / 0.15;

    ctx.strokeStyle = skinD;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-52, -58 + bob);
    ctx.quadraticCurveTo(-62, -46 + bob, -58, -34 + bob + Math.sin(t * 2.4) * 4);
    ctx.stroke();
    ell(ctx, -59, -30 + bob, 4, 5, skinD);

    var leg = function (x, col) {
      rr(ctx, x - 11, -34 + bob, 22, 34 - bob, 8, col);
      ell(ctx, x - 5, -3 + bob, 3.5, 2.5, '#d9cfe0');
      ell(ctx, x + 5, -3 + bob, 3.5, 2.5, '#d9cfe0');
    };
    leg(-36, skinD);
    leg(-12, skinD);
    leg(18, skin);
    leg(42, skin);

    ell(ctx, 0, -62 + bob, 54, 36, skin);
    ell(ctx, 0, -44 + bob, 38, 16, skinL);

    var hx = 58, hy = -64 + bob;
    ell(ctx, hx, hy, 32, 28, skin);
    ell(ctx, hx - 12, hy - 28, 6, 8, skin, -0.3);
    ell(ctx, hx + 4, hy - 30, 6, 8, skin, 0.1);
    ell(ctx, hx - 12, hy - 28, 3, 4.5, '#c8a8b5', -0.3);
    ell(ctx, hx + 4, hy - 30, 3, 4.5, '#c8a8b5', 0.1);
    ell(ctx, hx + 22, hy + 8, 25, 19, skinL);
    ell(ctx, hx + 26, hy + 2, 4.5, 3.2, '#5e5670');
    ell(ctx, hx + 15, hy + 3, 3.5, 2.6, '#5e5670');
    ell(ctx, hx - 5, hy - 18, 5, 5, skin);
    ell(ctx, hx + 10, hy - 19, 5, 5, skin);
    eye(ctx, hx - 5, hy - 18, 2.4);
    eye(ctx, hx + 10, hy - 19, 2.4);
    ctx.strokeStyle = '#5e5670';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    if (yawn > 0.02) {
      ell(ctx, hx + 22, hy + 15 + yawn * 5, 14 * yawn + 4, 10 * yawn + 2, '#4a2a3e');
      ell(ctx, hx + 22, hy + 19 + yawn * 4, 9 * yawn, 5 * yawn, '#c96a7a');
      ell(ctx, hx + 12, hy + 10 - yawn, 3.5, 3.2, '#f7f1e3');
      ell(ctx, hx + 32, hy + 10 - yawn, 3.5, 3.2, '#f7f1e3');
    } else {
      ctx.beginPath();
      ctx.moveTo(hx + 8, hy + 16);
      ctx.quadraticCurveTo(hx + 22, hy + 24, hx + 40, hy + 12);
      ctx.stroke();
      ell(ctx, hx + 14, hy + 21, 3.5, 2.5, '#f7f1e3');
      ell(ctx, hx + 30, hy + 19, 3.5, 2.5, '#f7f1e3');
    }
    ell(ctx, hx + 2, hy + 2, 5, 3.5, 'rgba(230,120,130,.25)');
  };

  SC.draw.buffle = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.1) * 1.1 * mood;
    var fur = '#4b3f36';
    var furD = '#392f28';
    var furL = '#63564a';

    ctx.strokeStyle = furD;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-50, -78 + bob);
    ctx.quadraticCurveTo(-62, -62 + bob, -58, -44 + bob + Math.sin(t * 2.1) * 4);
    ctx.stroke();
    ell(ctx, -58, -39 + bob, 4, 8, furD);

    var leg = function (x, col) {
      rr(ctx, x - 8, -46 + bob, 16, 46 - bob, 6, col);
      rr(ctx, x - 8, -8 + bob, 16, 8, 4, '#241e1a');
    };
    leg(-34, furD);
    leg(-16, furD);
    leg(16, fur);
    leg(34, fur);

    ell(ctx, 0, -78 + bob, 52, 36, fur);
    ell(ctx, 24, -104 + bob, 26, 22, fur);
    ell(ctx, -2, -62 + bob, 36, 14, 'rgba(255,255,255,.05)');

    var hx = 58, hy = -74 + bob;
    ell(ctx, hx, hy, 27, 23, fur);
    ell(ctx, hx + 19, hy + 11, 17, 13, furL);
    ell(ctx, hx - 2, hy - 20, 22, 8, furD);

    ctx.strokeStyle = '#e2d8c3';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx - 8, hy - 22);
    ctx.quadraticCurveTo(hx - 26, hy - 34, hx - 22, hy - 52);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(hx + 12, hy - 22);
    ctx.quadraticCurveTo(hx + 28, hy - 36, hx + 30, hy - 54);
    ctx.stroke();
    ctx.strokeStyle = '#3a3029';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(hx - 23, hy - 48);
    ctx.lineTo(hx - 22, hy - 53);
    ctx.moveTo(hx + 30, hy - 50);
    ctx.lineTo(hx + 30, hy - 55);
    ctx.stroke();

    ell(ctx, hx - 18, hy - 6, 8, 4, fur, 0.3);
    ell(ctx, hx + 16, hy - 8, 8, 4, fur, -0.3);
    eye(ctx, hx + 2, hy - 2, 2.4);
    ell(ctx, hx + 28, hy + 8, 2.2, 1.8, '#261f1a');
    ell(ctx, hx + 20, hy + 9, 2, 1.6, '#261f1a');
    ctx.strokeStyle = '#261f1a';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(hx + 12, hy + 18);
    ctx.quadraticCurveTo(hx + 22, hy + 20, hx + 34, hy + 15);
    ctx.stroke();
  };

  SC.draw.autruche = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.3) * 1.0 * mood;
    var bodyC = '#3a3230';
    var bodyL = '#514744';
    var neckC = '#ddb9a4';
    var beak = '#e8bd63';

    var leg = function (x, phase) {
      var k = Math.sin(t * 1.2 + phase) * 3 * mood;
      ctx.strokeStyle = '#e7a38d';
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x, -58 + bob);
      ctx.quadraticCurveTo(x - 4 + k, -30 + bob, x + k, -4);
      ctx.stroke();
      ctx.lineWidth = 5.5;
      ctx.beginPath();
      ctx.moveTo(x + k, -3);
      ctx.lineTo(x + k + 10, -1);
      ctx.moveTo(x + k, -3);
      ctx.lineTo(x + k - 7, -1);
      ctx.stroke();
    };
    leg(-4, 0);
    leg(10, 1.2);

    for (var i = 0; i < 4; i++) {
      ell(ctx, -34 - i * 3, -84 + bob + i * 7, 12, 7, i % 2 ? '#f1e7d8' : '#d9cbb8', -0.5 + i * 0.2);
    }
    ell(ctx, 0, -84 + bob, 36, 28, bodyC);

    ctx.save();
    ctx.translate(2, -82 + bob);
    ctx.rotate(0.1);
    ell(ctx, 0, 0, 25, 19, bodyL);
    for (var j = 0; j < 4; j++) ell(ctx, 10 - j * 10, 14, 8, 4, '#efe5d6', 0.3);
    ctx.restore();

    var nx = Math.sin(t * 0.9) * 4 * mood;
    ctx.strokeStyle = neckC;
    ctx.lineWidth = 12;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(22, -96 + bob);
    ctx.quadraticCurveTo(44, -118 + bob + nx, 30, -150 + bob);
    ctx.stroke();

    var hx = 30 + nx, hy = -158 + bob;
    ell(ctx, hx, hy, 12, 10, neckC);
    ctx.fillStyle = beak;
    ctx.beginPath();
    ctx.moveTo(hx + 8, hy - 4);
    ctx.quadraticCurveTo(hx + 26, hy - 2, hx + 28, hy + 2);
    ctx.quadraticCurveTo(hx + 20, hy + 5, hx + 8, hy + 4);
    ctx.closePath();
    ctx.fill();
    ell(ctx, hx + 2, hy - 3, 4, 4, '#fbf6ee');
    eye(ctx, hx + 3, hy - 3, 2.1, false);
    ctx.strokeStyle = '#3a3230';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(hx + 3, hy - 6);
    ctx.lineTo(hx + 1, hy - 10);
    ctx.moveTo(hx + 5, hy - 6);
    ctx.lineTo(hx + 6, hy - 10);
    ctx.stroke();
    ell(ctx, hx - 8, hy - 8, 3, 4, '#f1e7d8', -0.5);
    ell(ctx, hx - 4, hy - 10, 3, 4, '#f1e7d8', -0.2);
  };
})(window.SC);
