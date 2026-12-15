(function (SC) {
  'use strict';
  var ell = SC.ell, rr = SC.rr, eye = SC.eye;

  SC.draw.fsquirrel = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.0) * 1.0 * mood;
    var sw = Math.sin(t * 2.4) * 0.08 * mood;
    var fur = '#c96f2f';
    var furD = '#a85622';
    var cream = '#f6e6c8';

    ctx.save();
    ctx.translate(-24, -40 + bob);
    ctx.rotate(-0.15 + sw);
    ell(ctx, -14, 4, 18, 12, furD);
    ell(ctx, -24, -14, 15, 22, furD, 0.35);
    ell(ctx, -26, -30, 11, 14, fur, 0.2);
    ell(ctx, -36, -36, 8, 9, '#d98848', -0.3);
    ctx.restore();

    var leg = function (x, col) {
      rr(ctx, x - 7, -32 + bob, 14, 32 - bob, 7, col);
      ell(ctx, x + 3, -3 + bob, 10, 5, furD);
    };
    leg(-14, furD);
    leg(16, fur);

    ell(ctx, 0, -42 + bob, 22, 24, fur);
    ell(ctx, 3, -38 + bob, 14, 17, cream);
    ell(ctx, -2, -46 + bob, 14, 12, furD);

    var hx = 14, hy = -64 + bob;
    ell(ctx, hx, hy, 14, 12, fur, 0.1);
    ell(ctx, hx + 9, hy + 4, 8, 6, cream);
    ell(ctx, hx + 16, hy + 3, 2.2, 1.8, '#3b2a1c');
    ell(ctx, hx - 9, hy - 11, 4.5, 8, furD, -0.3);
    ell(ctx, hx + 3, hy - 12, 4.5, 8, fur, 0.15);
    eye(ctx, hx + 4, hy - 2, 2.4);

    ell(ctx, 20, -44 + bob, 5, 4, furD);
    ell(ctx, 26, -48 + bob, 6, 5, '#a6783d');
    ell(ctx, 25, -53 + bob, 3.5, 2.5, '#7a5a2c');
    ctx.strokeStyle = '#6f4a24';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(26, -53 + bob);
    ctx.lineTo(28, -57 + bob);
    ctx.stroke();
  };

  SC.draw.mole = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.4) * 0.8 * mood;
    var sniff = Math.sin(t * 6) * 1.0 * mood;
    var fur = '#4a4038';
    var furL = '#5f5348';

    ell(ctx, -26, -8 + bob, 10, 5, '#c9968a', -0.2);
    ell(ctx, 0, -20 + bob, 30, 19, fur);
    ell(ctx, 0, -14 + bob, 22, 10, furL);
    ell(ctx, -6, -30 + bob, 18, 10, '#3b332d');

    var fx = -24, fy = -12 + bob;
    ell(ctx, fx, fy, 12, 8, '#e0a89a', -0.4);
    ctx.strokeStyle = '#c98a7c';
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    for (var i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.moveTo(fx + i * 5, fy);
      ctx.lineTo(fx - 8 + i * 4, fy + i * 5);
      ctx.stroke();
    }

    var hx = 30, hy = -22 + bob;
    ell(ctx, hx, hy, 15, 11, fur, 0.2);
    ell(ctx, hx + 11, hy + 3, 11, 6.5, '#e0a89a');
    ell(ctx, hx + 21, hy + 2 + sniff * 0.3, 3, 2.6, '#f0b8b0');
    ctx.strokeStyle = '#f0b8b0';
    ctx.lineWidth = 1.8;
    for (var k = -2; k <= 2; k++) {
      ctx.beginPath();
      ctx.moveTo(hx + 20, hy + 2 + sniff * 0.3);
      ctx.lineTo(hx + 31, hy + 2 + k * 3 + sniff * 0.3);
      ctx.stroke();
    }
    ctx.strokeStyle = '#1f1916';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(hx + 3, hy - 2, 3, 0.2, Math.PI - 0.2);
    ctx.stroke();

    var px = 24, py = -4 + bob;
    ell(ctx, px, py, 11, 6, '#e0a89a', -0.15);
    ctx.strokeStyle = '#c98a7c';
    ctx.lineWidth = 2;
    for (var c = 0; c < 3; c++) {
      ctx.beginPath();
      ctx.moveTo(px + 5 - c * 5, py);
      ctx.lineTo(px + 8 - c * 5, py + 5);
      ctx.stroke();
    }
  };
})(window.SC);
