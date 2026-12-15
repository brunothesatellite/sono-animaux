(function (SC) {
  'use strict';
  var ell = SC.ell, rr = SC.rr, eye = SC.eye;

  SC.draw.fbear = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.1) * 1.2 * mood;
    var sniff = Math.max(0, Math.sin(t * 0.8 + 1)) * 0.6 * mood;
    var fur = '#6f4a30';
    var furD = '#583823';
    var furL = '#8a603e';
    var snout = '#a67a52';

    var leg = function (x, col) {
      rr(ctx, x - 12, -50 + bob, 24, 50 - bob, 10, col);
      ell(ctx, x, -4 + bob, 13, 6, furD);
      ell(ctx, x - 6, -2 + bob, 3, 3, '#3b2a1c');
      ell(ctx, x + 1, -1 + bob, 3, 3, '#3b2a1c');
      ell(ctx, x + 7, -2 + bob, 3, 3, '#3b2a1c');
    };
    leg(-34, furD);
    leg(-14, furD);
    leg(16, fur);
    leg(38, fur);

    ell(ctx, 0, -82 + bob, 54, 42, fur);
    ell(ctx, 14, -106 + bob, 28, 22, fur);
    ell(ctx, 0, -64 + bob, 36, 15, 'rgba(255,220,180,.08)');
    ell(ctx, -2, -96 + bob, 28, 18, furL);

    var hx = 44, hy = -104 + bob + sniff;
    ell(ctx, hx - 16, hy - 22, 10, 11, furD, -0.3);
    ell(ctx, hx - 16, hy - 22, 5.5, 6.5, '#a67a52', -0.3);
    ell(ctx, hx + 4, hy - 25, 10, 11, fur, 0.1);
    ell(ctx, hx + 4, hy - 25, 5.5, 6.5, '#a67a52', 0.1);

    ell(ctx, hx, hy, 28, 25, fur, 0.05);
    ell(ctx, hx + 18, hy + 8 + sniff * 0.4, 14, 11, snout);
    ell(ctx, hx + 30, hy + 6 + sniff * 0.4, 4.5, 3.6, '#2e231a');

    ctx.strokeStyle = '#3b2a1c';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx + 16, hy + 15 + sniff * 0.4);
    ctx.quadraticCurveTo(hx + 24, hy + 18, hx + 30, hy + 12 + sniff * 0.3);
    ctx.stroke();

    eye(ctx, hx + 6, hy - 5, 2.8);
    ell(ctx, hx + 6, hy + 4, 5, 3.5, 'rgba(230,140,110,.2)');
    ell(ctx, hx - 18, hy + 16, 19, 13, furD, 0.3);
  };

  SC.draw.graywolf = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.5) * 1.1 * mood;
    var sw = Math.sin(t * 2.0) * 6 * mood;
    var grey = '#8a8e91';
    var greyD = '#6f7478';
    var pale = '#d9d6cc';

    ctx.strokeStyle = greyD;
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-40, -68 + bob);
    ctx.quadraticCurveTo(-58, -62 + bob, -58 + sw * 0.4, -42 + bob);
    ctx.stroke();
    ell(ctx, -58 + sw * 0.4, -38 + bob, 7, 9, '#4a4d50', 0.3);

    var leg = function (x, col) {
      rr(ctx, x - 6, -46 + bob, 12, 46 - bob, 5, col);
      ell(ctx, x + 1, -4 + bob, 8, 4, '#5a5d60');
    };
    leg(-28, greyD);
    leg(-14, grey);
    leg(16, greyD);
    leg(30, grey);

    ell(ctx, 0, -66 + bob, 38, 23, grey);
    ell(ctx, 2, -54 + bob, 27, 10, pale);
    ell(ctx, -2, -74 + bob, 26, 13, greyD);
    ell(ctx, -10, -78 + bob, 14, 8, '#5a5d60');

    ctx.save();
    ctx.translate(26, -74 + bob);
    ctx.rotate(-0.55);
    ell(ctx, 0, -18, 15, 24, grey);
    ell(ctx, 4, -12, 9, 15, pale);
    ctx.restore();

    var hx = 46, hy = -94 + bob;
    ell(ctx, hx, hy, 20, 16, grey, 0.1);
    ell(ctx, hx + 14, hy + 6, 13, 9, pale);
    ell(ctx, hx + 25, hy + 5, 3.4, 2.8, '#2e2a26');
    ctx.strokeStyle = '#4a4d50';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(hx + 12, hy + 12);
    ctx.quadraticCurveTo(hx + 18, hy + 15, hx + 24, hy + 11);
    ctx.stroke();

    ctx.fillStyle = grey;
    ctx.beginPath();
    ctx.moveTo(hx - 14, hy - 10);
    ctx.lineTo(hx - 15, hy - 30);
    ctx.lineTo(hx - 3, hy - 16);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(hx - 2, hy - 14);
    ctx.lineTo(hx + 4, hy - 32);
    ctx.lineTo(hx + 10, hy - 14);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#e8e0d2';
    ctx.beginPath();
    ctx.moveTo(hx - 12, hy - 16);
    ctx.lineTo(hx - 14, hy - 26);
    ctx.lineTo(hx - 8, hy - 19);
    ctx.closePath();
    ctx.fill();

    ell(ctx, hx + 4, hy - 3, 3, 3.2, '#e8c36a');
    ell(ctx, hx + 4, hy - 3, 1.4, 2, '#1c140e');
    ell(ctx, hx + 6, hy + 5, 5, 3, 'rgba(230,130,110,.18)');
  };
})(window.SC);
