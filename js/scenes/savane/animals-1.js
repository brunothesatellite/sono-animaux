(function (SC) {
  'use strict';
  var ell = SC.ell, rr = SC.rr, rrPath = SC.rrPath, line = SC.line, eye = SC.eye;

  SC.draw.suricate = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.6) * 1.5 * mood;
    ctx.strokeStyle = '#8d6a45';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-8, -10);
    ctx.quadraticCurveTo(-22, -6 + Math.sin(t * 2) * 2, -20, 0);
    ctx.stroke();
    ell(ctx, 0, -24 + bob, 12, 22, '#c1915f');
    ell(ctx, 4, -24 + bob, 7, 17, '#e8cda6');
    ctx.strokeStyle = '#a97b4d';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(6, -32 + bob);
    ctx.lineTo(12, -26 + bob);
    ctx.moveTo(-4, -32 + bob);
    ctx.lineTo(2, -24 + bob);
    ctx.stroke();
    var hx = 2 + Math.sin(t * 1.2) * 2 * mood;
    var hy = -52 + bob;
    ell(ctx, hx, hy, 11, 10, '#c1915f');
    ell(ctx, hx + 5, hy + 2, 7, 6, '#f0dcb8');
    ell(ctx, hx - 3, hy - 1, 3.2, 3.6, '#4a3524');
    ell(ctx, hx + 4, hy - 1, 2.8, 3.2, '#4a3524');
    ell(ctx, hx - 3, hy - 1, 1.1, 1.2, '#1b130c');
    ell(ctx, hx + 4, hy - 1, 1, 1.1, '#1b130c');
    ell(ctx, hx + 10, hy + 1, 1.9, 1.5, '#3b2a1c');
    ell(ctx, hx - 8, hy - 7, 2.6, 2.6, '#8d6a45');
    ell(ctx, hx + 2, hy - 9, 2.2, 2.2, '#8d6a45');
    ell(ctx, -4, -1, 5, 2.5, '#8d6a45');
    ell(ctx, 5, -1, 5, 2.5, '#8d6a45');
  };

  SC.draw.zebre = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.3) * 1.4 * mood;
    ctx.strokeStyle = '#3a332c';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-42, -64 + bob);
    ctx.quadraticCurveTo(-55, -50 + bob, -52, -30 + bob + Math.sin(t * 2.2) * 3);
    ctx.stroke();
    ell(ctx, -52, -27 + bob, 4, 7, '#2b2622');

    var leg = function (x, col) {
      rr(ctx, x - 5, -42 + bob, 10, 42 - bob, 4, col);
      rr(ctx, x - 5, -12 + bob, 10, 8, 3, '#2f2a26');
    };
    leg(-30, '#e9e3d6');
    leg(-19, '#f7f3ea');
    leg(20, '#e9e3d6');
    leg(31, '#f7f3ea');

    ctx.save();
    ctx.beginPath();
    ctx.ellipse(0, -64 + bob, 42, 25, 0, 0, Math.PI * 2);
    ctx.clip();
    ell(ctx, 0, -64 + bob, 48, 30, '#f8f4ec');
    ctx.fillStyle = '#2d2824';
    for (var i = -4; i <= 4; i++) {
      var x = i * 11;
      ctx.beginPath();
      ctx.moveTo(x - 3, -92 + bob);
      ctx.quadraticCurveTo(x + 2, -64 + bob, x - 3, -36 + bob);
      ctx.lineTo(x + 4, -36 + bob);
      ctx.quadraticCurveTo(x + 9, -64 + bob, x + 4, -92 + bob);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    ctx.save();
    ctx.translate(32, -82 + bob);
    ctx.rotate(-0.62);
    rr(ctx, -10, -30, 22, 58, 11, '#f8f4ec');
    ctx.fillStyle = '#2d2824';
    for (var j = 0; j < 4; j++) {
      var y = -22 + j * 12;
      ctx.beginPath();
      ctx.moveTo(-12, y);
      ctx.quadraticCurveTo(0, y + 4, 12, y);
      ctx.lineTo(12, y + 5);
      ctx.quadraticCurveTo(0, y + 9, -12, y + 5);
      ctx.closePath();
      ctx.fill();
    }
    ctx.save();
    ctx.translate(2, -42);
    ctx.rotate(0.32);
    ctx.fillStyle = '#2d2824';
    for (var k = -4; k <= 4; k++) {
      var my = k * 6;
      ctx.beginPath();
      ctx.moveTo(-12, my);
      ctx.lineTo(-20, my - 3);
      ctx.lineTo(-13, my + 3);
      ctx.closePath();
      ctx.fill();
    }
    ell(ctx, 4, 0, 20, 12, '#f8f4ec');
    ell(ctx, 18, 4, 10, 8, '#3a342f');
    ell(ctx, -4, -13, 4, 8, '#f8f4ec', -0.3);
    ell(ctx, 5, -15, 4, 8, '#f8f4ec', 0.15);
    ell(ctx, -4, -14, 2, 5, '#3a342f', -0.3);
    ell(ctx, 5, -16, 2, 5, '#3a342f', 0.15);
    ctx.fillStyle = '#2d2824';
    ctx.beginPath();
    ctx.moveTo(-8, -11);
    ctx.lineTo(2, -12);
    ctx.lineTo(-2, 2);
    ctx.lineTo(-9, 2);
    ctx.closePath();
    ctx.fill();
    eye(ctx, 8, -3, 2.4);
    ell(ctx, 24, 4, 1.8, 1.3, '#1c140e');
    ctx.restore();
    ctx.restore();
  };

  SC.draw.girafe = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.1) * 1.2 * mood;
    var base = '#e9b04b';
    var dark = '#a4632b';
    var cream = '#f7e3b0';

    ctx.strokeStyle = base;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-36, -108 + bob);
    ctx.quadraticCurveTo(-50, -92 + bob, -48, -64 + bob + Math.sin(t * 2) * 4);
    ctx.stroke();
    ell(ctx, -48, -60 + bob, 4, 8, dark);

    var leg = function (x, shade) {
      rr(ctx, x - 5.5, -62, 11, 62, 5, shade ? '#d99e3f' : base);
      rr(ctx, x - 5.5, -10, 11, 10, 4, shade ? '#c68c33' : '#d99e3f');
      ell(ctx, x, -7, 5.5, 4, '#7d5a2e');
      ell(ctx, x - 1, -46, 3, 4, dark);
      ell(ctx, x + 2, -30, 2.5, 3.5, dark);
    };
    leg(-22, true);
    leg(-10, false);
    leg(16, false);
    leg(28, true);

    ctx.save();
    ctx.beginPath();
    ctx.ellipse(0, -104 + bob, 38, 27, 0, 0, Math.PI * 2);
    ctx.clip();
    ell(ctx, 0, -104 + bob, 42, 32, base);
    var patches = [
      [-26, -112, 10, 9], [-10, -98, 11, 9], [2, -118, 10, 8], [16, -102, 11, 9],
      [-20, -92, 8, 7], [24, -88, 8, 7], [-2, -88, 7, 6]
    ];
    patches.forEach(function (p) { ell(ctx, p[0], p[1] + bob, p[2], p[3], dark); });
    ctx.restore();
    ell(ctx, 4, -84 + bob, 24, 7, 'rgba(255,240,200,.35)');

    ctx.save();
    ctx.translate(28, -112 + bob);
    ctx.rotate(-0.16 + Math.sin(t * 0.9) * 0.02 * mood);
    rr(ctx, -11, -98, 22, 108, 11, base);
    ctx.save();
    rrPath(ctx, -11, -98, 22, 108, 11);
    ctx.clip();
    ell(ctx, 0, -12, 7, 8, dark);
    ell(ctx, 2, -30, 7, 8, dark);
    ell(ctx, -1, -48, 7, 8, dark);
    ell(ctx, 2, -66, 7, 8, dark);
    ell(ctx, 0, -84, 7, 8, dark);
    ctx.restore();
    for (var y = -90; y <= -8; y += 11) ell(ctx, -12, y, 4, 5, '#8a4c22');

    ctx.save();
    ctx.translate(1, -98);
    ctx.rotate(0.12);
    line(ctx, -4, -8, -6, -22, base, 4);
    ell(ctx, -6, -24, 4, 4, '#8a4c22');
    line(ctx, 4, -8, 4, -22, base, 4);
    ell(ctx, 4, -24, 4, 4, '#8a4c22');
    ell(ctx, -10, -4, 8, 4, base, -0.5);
    ell(ctx, 10, -4, 7, 4, base, 0.5);
    ell(ctx, -10, -4, 4, 2, '#c98a48', -0.5);
    ell(ctx, 2, 2, 14, 11, base);
    ell(ctx, 16, 6, 9, 7, cream);
    ell(ctx, -3, 0, 5, 4, dark, 0.3);
    ell(ctx, 24, 6, 2, 1.6, '#5e3f23');
    eye(ctx, 9, -1, 2.3);
    ctx.strokeStyle = '#8a6a45';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(15, 10);
    ctx.quadraticCurveTo(20, 12, 25, 9);
    ctx.stroke();
    ctx.restore();
    ctx.restore();
  };
})(window.SC);
