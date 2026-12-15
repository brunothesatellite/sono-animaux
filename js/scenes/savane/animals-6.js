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
    var skin = '#5e7f4b', skinD = '#47633a', skinL = '#7a9a62', belly = '#aeb57c', dark = '#2f4427';
    var jaw = Math.max(0, Math.sin(t * 0.48 + 1.8) - 0.86) / 0.14;
    var twitch = Math.sin(t * 2.0) * 3 * mood;

    ctx.save();
    ctx.translate(0, bob);
    // Longue queue recourbée
    ctx.fillStyle = skinD;
    ctx.beginPath();
    ctx.moveTo(-38, -30);
    ctx.bezierCurveTo(-64, -30, -78, -44, -92, -32 + twitch * 0.4);
    ctx.bezierCurveTo(-82, -24, -70, -16, -58, -10);
    ctx.bezierCurveTo(-48, -8, -40, -8, -30, -10);
    ctx.closePath();
    ctx.fill();
    // Crêtes de la queue
    ctx.fillStyle = skin;
    for (var i = 0; i < 5; i++) {
      var tx = -48 - i * 8;
      var ty = -27 - i * 1.8;
      ctx.beginPath();
      ctx.moveTo(tx - 4, ty + 2);
      ctx.lineTo(tx - 2, ty - 7);
      ctx.lineTo(tx + 5, ty + 1);
      ctx.closePath();
      ctx.fill();
    }
    // Pattes courtes et écartées
    var leg = function (x, dir, sw) {
      ctx.strokeStyle = skinD;
      ctx.lineWidth = 12;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x, -18);
      ctx.quadraticCurveTo(x + dir * 7, -8, x + dir * (12 + sw), -2);
      ctx.stroke();
      ell(ctx, x + dir * (14 + sw), -1, 11, 4, skinD, 0.1);
    };
    var sw = Math.sin(t * 3 + 1) * 1.2 * mood;
    leg(-32, -1, sw);
    leg(26, 1, -sw);
    // Corps massif et ventre clair
    ell(ctx, -2, -28, 50, 22, skin);
    ell(ctx, -2, -20, 42, 12, belly);
    ell(ctx, -8, -40, 38, 10, skinL, -0.05);
    // Écailles dorsales
    ctx.fillStyle = skinD;
    for (var s = 0; s < 8; s++) {
      var sx = -42 + s * 11;
      var sy = -46 - Math.sin(s / 7 * Math.PI) * 3;
      ctx.beginPath();
      ctx.moveTo(sx - 5, sy + 6);
      ctx.lineTo(sx, sy - 5);
      ctx.lineTo(sx + 5, sy + 6);
      ctx.closePath();
      ctx.fill();
    }
    // Pattes avant
    leg(20, 1, sw * 0.7);
    leg(40, 1, -sw * 0.5);
    // Cou relevé
    ell(ctx, 46, -34, 22, 16, skin);
    ell(ctx, 50, -24, 18, 10, belly);
    // Oeil en relief
    ell(ctx, 47, -46, 8, 7, skinD);
    ell(ctx, 48, -46, 5.4, 5, '#f2d36a');
    ell(ctx, 49, -46, 1.2, 3.4, '#1c140e');
    ell(ctx, 46.5, -48.5, 1.4, 1.4, '#fff');
    // Mâchoire inférieure articulée
    ctx.save();
    ctx.translate(58, -27);
    ctx.rotate(0.04 + jaw * 0.22);
    ctx.fillStyle = belly;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(24, 2, 48, 0);
    ctx.quadraticCurveTo(38, 8, 6, 8);
    ctx.quadraticCurveTo(-2, 6, 0, 0);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = skinD;
    ctx.lineWidth = 2.4;
    ctx.stroke();
    if (jaw > 0.02) {
      ctx.fillStyle = 'rgba(58,36,48,.85)';
      ctx.beginPath();
      ctx.moveTo(4, -1);
      ctx.quadraticCurveTo(24, -2, 42, -1);
      ctx.quadraticCurveTo(24, -9, 6, -8);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    // Long museau et mâchoire supérieure
    ctx.fillStyle = skin;
    ctx.beginPath();
    ctx.moveTo(56, -40);
    ctx.quadraticCurveTo(82, -38, 104, -31);
    ctx.quadraticCurveTo(110, -28, 106, -24);
    ctx.quadraticCurveTo(84, -25, 58, -27);
    ctx.closePath();
    ctx.fill();
    // Narine en bout de museau
    ell(ctx, 103, -31, 2.2, 1.6, dark, -0.2);
    // Dents de la mâchoire supérieure
    ctx.fillStyle = '#f5f0e2';
    for (var k = 0; k < 7; k++) {
      var zx = 66 + k * 5.2;
      ctx.beginPath();
      ctx.moveTo(zx, -26);
      ctx.lineTo(zx + 2.2, -20.5);
      ctx.lineTo(zx + 4.4, -26);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  };
})(window.SC);
