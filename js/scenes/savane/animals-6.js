(function (SC) {
  'use strict';
  var ell = SC.ell, rr = SC.rr, eye = SC.eye;

  SC.draw.hyene = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.5) * 1.1 * mood;
    var fur = '#b8a077';
    var furD = '#97805c';
    var furL = '#d3c09a';
    var dark = '#4a3a28';

    ctx.strokeStyle = furD;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-42, -56 + bob);
    ctx.quadraticCurveTo(-52, -48 + bob, -48, -36 + bob + Math.sin(t * 3) * 3);
    ctx.stroke();
    ell(ctx, -48, -32 + bob, 5, 7, '#6f5c42');

    var leg = function (x, col) {
      rr(ctx, x - 5, -42 + bob, 10, 42 - bob, 4.5, col);
      ell(ctx, x, -3 + bob, 7, 3.5, '#6f5c42');
    };
    leg(-28, furD);
    leg(-16, fur);
    leg(18, furD);
    leg(30, fur);

    ell(ctx, -6, -58 + bob, 38, 22, fur, 0.06);
    ell(ctx, 12, -66 + bob, 24, 24, fur);
    ell(ctx, 2, -48 + bob, 26, 9, furL);

    var spots = [
      [-28, -62], [-18, -54], [-8, -66], [4, -56], [-22, -44], [10, -48],
      [-34, -52], [18, -60]
    ];
    for (var i = 0; i < spots.length; i++) ell(ctx, spots[i][0], spots[i][1] + bob, 3.2, 2.8, dark);

    var hx = 44, hy = -76 + bob;
    ell(ctx, 32, -72 + bob, 16, 18, fur);
    ell(ctx, hx, hy, 22, 20, fur);
    ell(ctx, hx + 16, hy + 8, 15, 11, '#8a7358');
    ell(ctx, hx + 27, hy + 6, 4, 3, '#2e2318');

    ctx.strokeStyle = '#3b2c1e';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(hx + 10, hy + 15);
    ctx.quadraticCurveTo(hx + 20, hy + 17, hx + 30, hy + 11);
    ctx.stroke();

    ell(ctx, hx - 10, hy - 18, 8, 10, fur, -0.3);
    ell(ctx, hx - 10, hy - 18, 4.5, 6, '#c99d96', -0.3);
    ell(ctx, hx + 6, hy - 20, 8, 10, fur, 0.15);
    ell(ctx, hx + 6, hy - 20, 4.5, 6, '#c99d96', 0.15);

    ctx.strokeStyle = furD;
    ctx.lineWidth = 3;
    for (var j = 0; j < 5; j++) {
      var mx = 14 + j * 6;
      ctx.beginPath();
      ctx.moveTo(mx, -86 + bob - j * 0.5);
      ctx.lineTo(mx - 4, -94 + bob);
      ctx.stroke();
    }

    eye(ctx, hx + 5, hy - 4, 2.4);
    ell(ctx, hx + 2, hy + 3, 5, 3, 'rgba(200,120,100,.2)');
  };

  SC.draw.gnou = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.3) * 1.1 * mood;
    var fur = '#6f665c';
    var furD = '#585048';
    var furL = '#8a8073';

    ctx.strokeStyle = furD;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-44, -74 + bob);
    ctx.quadraticCurveTo(-58, -62 + bob, -54, -44 + bob + Math.sin(t * 2.2) * 4);
    ctx.stroke();
    ell(ctx, -54, -39 + bob, 4.5, 8, '#3b342e');

    var leg = function (x, col) {
      rr(ctx, x - 5.5, -48 + bob, 11, 48 - bob, 4.5, col);
      rr(ctx, x - 5.5, -7 + bob, 11, 7, 3, '#2a241f');
    };
    leg(-30, furD);
    leg(-16, furD);
    leg(16, fur);
    leg(32, fur);

    ell(ctx, 0, -76 + bob, 46, 30, fur);
    ell(ctx, 16, -98 + bob, 24, 20, fur);
    ell(ctx, 0, -60 + bob, 34, 12, 'rgba(255,255,255,.06)');

    ctx.strokeStyle = '#3f3832';
    ctx.lineWidth = 4;
    for (var i = 0; i < 8; i++) {
      var mx = -8 + i * 8;
      ctx.beginPath();
      ctx.moveTo(mx, -102 + bob - Math.max(0, i - 2) * 1.2);
      ctx.lineTo(mx - 3, -114 + bob);
      ctx.stroke();
    }

    var hx = 54, hy = -84 + bob;
    ell(ctx, hx, hy, 23, 19, fur);
    ell(ctx, hx + 19, hy + 8, 16, 12, '#4a423a');
    ell(ctx, hx + 27, hy + 6, 2.4, 2, '#241e1a');
    ell(ctx, hx + 20, hy + 8, 2, 1.6, '#241e1a');

    ctx.strokeStyle = '#3f3832';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(hx + 6, hy + 18);
    ctx.quadraticCurveTo(hx + 10, hy + 28, hx + 18, hy + 30);
    ctx.stroke();

    ell(ctx, hx - 8, hy - 18, 8, 5, furD, -0.4);
    ell(ctx, hx + 8, hy - 20, 8, 5, furD, 0.2);
    ell(ctx, hx, hy - 18, 16, 7, furD);

    ctx.strokeStyle = '#dcd2bd';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx - 8, hy - 20);
    ctx.quadraticCurveTo(hx - 24, hy - 30, hx - 18, hy - 46);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(hx + 10, hy - 20);
    ctx.quadraticCurveTo(hx + 24, hy - 32, hx + 22, hy - 48);
    ctx.stroke();

    ctx.strokeStyle = '#2a241f';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(hx - 19, hy - 44);
    ctx.lineTo(hx - 18, hy - 48);
    ctx.moveTo(hx + 22, hy - 46);
    ctx.lineTo(hx + 22, hy - 50);
    ctx.stroke();

    eye(ctx, hx + 4, hy - 5, 2.4);
    ell(ctx, hx + 2, hy + 2, 4.5, 3, 'rgba(200,120,100,.18)');
  };

  SC.draw.crocodile = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.2) * 0.8 * mood;
    var skin = '#5e7f4b';
    var skinD = '#47633a';
    var belly = '#aeb57c';
    var dark = '#2f4427';
    var jaw = Math.max(0, Math.sin(t * 0.48 + 1.8) - 0.86) / 0.14;

    ctx.fillStyle = skin;
    ctx.beginPath();
    ctx.moveTo(-42, -30 + bob);
    ctx.quadraticCurveTo(-74, -30 + bob, -98, -14 + bob + Math.sin(t * 2) * 3 * mood);
    ctx.quadraticCurveTo(-92, -8 + bob, -84, -6 + bob);
    ctx.quadraticCurveTo(-64, -10 + bob, -42, -8 + bob);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = skinD;
    for (var i = 0; i < 5; i++) {
      var tx = -52 - i * 9;
      ctx.beginPath();
      ctx.moveTo(tx, -29 + bob);
      ctx.lineTo(tx - 3, -36 + bob);
      ctx.lineTo(tx + 4, -29 + bob);
      ctx.closePath();
      ctx.fill();
    }

    var leg = function (x, flip) {
      rr(ctx, x - 8, -10 + bob, 16, 10, 4, skinD);
      ell(ctx, x + (flip ? 8 : -8), -2 + bob, 5, 2.5, skinD);
    };
    leg(-28, false);
    leg(-14, true);
    leg(22, false);
    leg(36, true);

    ell(ctx, 0, -22 + bob, 54, 15, skin);
    ell(ctx, 0, -14 + bob, 42, 7, belly);

    ctx.fillStyle = skinD;
    for (var j = 0; j < 8; j++) {
      var rx = -40 + j * 12;
      ctx.beginPath();
      ctx.moveTo(rx, -34 + bob);
      ctx.lineTo(rx + 4, -42 + bob);
      ctx.lineTo(rx + 8, -34 + bob);
      ctx.closePath();
      ctx.fill();
    }

    ell(ctx, 54, -20 + bob, 22, 12, skin);
    rr(ctx, 62, -25 + bob, 54, 10, 5, skin);
    ell(ctx, 110, -23 + bob, 8, 6, skin);
    if (jaw > 0.02) {
      ell(ctx, 88, -13 + bob, 22, 3 + jaw * 8, '#3a2430');
      ctx.save();
      ctx.translate(64, -14 + bob);
      ctx.rotate(jaw * 0.24);
      rr(ctx, 0, 0, 46, 6, 3, belly);
      ctx.restore();
    } else {
      rr(ctx, 64, -14 + bob, 46, 6, 3, belly);
    }

    ctx.fillStyle = '#f5f0e2';
    for (var k = 0; k < 6; k++) {
      var zx = 70 + k * 7;
      ctx.beginPath();
      ctx.moveTo(zx, -15 + bob);
      ctx.lineTo(zx + 2.5, -10 + bob);
      ctx.lineTo(zx + 5, -15 + bob);
      ctx.closePath();
      ctx.fill();
    }

    ell(ctx, 44, -32 + bob, 6, 6, skin);
    ell(ctx, 58, -32 + bob, 6, 6, skin);
    ell(ctx, 44, -33 + bob, 3.4, 2.4, '#f2d36a');
    ell(ctx, 58, -33 + bob, 3.4, 2.4, '#f2d36a');
    ell(ctx, 44, -33 + bob, 1, 2, '#1c140e');
    ell(ctx, 58, -33 + bob, 1, 2, '#1c140e');

    ell(ctx, 114, -26 + bob, 1.6, 1.2, dark);
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(66, -10 + bob);
    ctx.quadraticCurveTo(88, -5 + bob, 108, -11 + bob);
    ctx.stroke();
  };
})(window.SC);
