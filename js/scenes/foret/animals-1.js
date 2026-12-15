(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.robin = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.6) * 1.0 * mood;
    var flick = Math.sin(t * 4) * 2 * mood;
    line(ctx, -3, -14 + bob, -3, -1, '#7a5a3a', 2.4);
    line(ctx, 4, -14 + bob, 4, -1, '#7a5a3a', 2.2);
    line(ctx, -3, -1, -8, 0, '#7a5a3a', 2);
    line(ctx, 4, -1, 9, 0, '#7a5a3a', 2);

    ell(ctx, -15, -24 + bob, 8, 4, '#6b6042', -0.5 + flick * 0.04);
    ell(ctx, 0, -24 + bob, 14, 12, '#9a8a5a');
    ell(ctx, 3, -22 + bob, 10, 9, '#ec7a3c');
    ell(ctx, 5, -24 + bob, 7, 6, '#f59a52');
    ell(ctx, -3, -25 + bob, 9, 7, '#857748');

    var hx = 10, hy = -37 + bob;
    ell(ctx, hx, hy, 8, 8, '#9a8a5a');
    ell(ctx, hx + 3, hy + 4, 4.5, 3.5, '#ec7a3c');
    ctx.fillStyle = '#3b342a';
    ctx.beginPath();
    ctx.moveTo(hx + 6, hy - 2);
    ctx.lineTo(hx + 15, hy);
    ctx.lineTo(hx + 6, hy + 2.4);
    ctx.closePath();
    ctx.fill();
    eye(ctx, hx + 2, hy - 2, 1.9);
  };

  SC.draw.woodmouse = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.2) * 1.0 * mood;
    var sniff = Math.sin(t * 9) * 1.2 * mood;
    ctx.strokeStyle = '#c9a07a';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-17, -16 + bob);
    ctx.bezierCurveTo(-34, -12 + bob, -36, -30 + bob, -44, -22 + bob + Math.sin(t * 2) * 2);
    ctx.stroke();

    ell(ctx, -10, -4 + bob, 7, 4, '#b59066');
    ell(ctx, 10, -4 + bob, 7, 4, '#b59066');
    ell(ctx, 0, -18 + bob, 18, 12, '#a9855c');
    ell(ctx, 2, -14 + bob, 13, 7, '#e8d6b8');

    var hx = 16, hy = -24 + bob + sniff * 0.2;
    ell(ctx, hx - 6, hy - 10, 5, 6, '#c9a480', -0.3);
    ell(ctx, hx - 6, hy - 10, 2.8, 3.6, '#f0b8b0', -0.3);
    ell(ctx, hx + 3, hy - 11, 5, 6, '#c9a480', 0.2);
    ell(ctx, hx + 3, hy - 11, 2.8, 3.6, '#f0b8b0', 0.2);
    ell(ctx, hx, hy, 12, 10, '#b59066');
    ell(ctx, hx + 10, hy + 4 + sniff * 0.3, 7, 5, '#e0c8a6');
    ell(ctx, hx + 15, hy + 3 + sniff * 0.3, 2.2, 1.8, '#e88a8a');
    eye(ctx, hx + 3, hy - 2, 2.1);
    ctx.strokeStyle = 'rgba(90,70,50,.5)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(hx + 12, hy + 5);
    ctx.lineTo(hx + 25, hy + 2);
    ctx.moveTo(hx + 12, hy + 7);
    ctx.lineTo(hx + 24, hy + 9);
    ctx.stroke();
  };

  SC.draw.snail = function (ctx, t, mood) {
    var bob = Math.sin(t * 0.9) * 0.8 * mood;
    ctx.strokeStyle = '#c9a882';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-24, -5);
    ctx.quadraticCurveTo(0, -3, 18, -8 + bob);
    ctx.quadraticCurveTo(28, -12 + bob, 26, -20 + bob);
    ctx.stroke();
    ell(ctx, -8, -2, 20, 4, 'rgba(70,50,30,.15)');

    ctx.strokeStyle = '#c9a882';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(26, -22 + bob);
    ctx.lineTo(34, -34 + bob + Math.sin(t * 1.6) * 2);
    ctx.moveTo(22, -23 + bob);
    ctx.lineTo(26, -36 + bob + Math.sin(t * 1.6 + 1) * 2);
    ctx.stroke();
    ell(ctx, 34, -35 + bob + Math.sin(t * 1.6) * 2, 2, 2, '#3b2a1c');
    ell(ctx, 26, -37 + bob + Math.sin(t * 1.6 + 1) * 2, 2, 2, '#3b2a1c');

    var sx = -4, sy = -26 + bob;
    ell(ctx, sx, sy, 21, 19, '#b5763a');
    ell(ctx, sx, sy, 18, 16, '#d9a05a');
    ctx.strokeStyle = '#8a5526';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (var i = 0; i < 22; i++) {
      var a = i * 0.5;
      var r = 2 + i * 0.68;
      var px = sx + Math.cos(a) * r;
      var py = sy + Math.sin(a) * r * 0.92;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ell(ctx, sx - 8, sy - 9, 6, 4, 'rgba(255,240,200,.3)', -0.5);
  };

  SC.draw.fhedgehog = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.8) * 1.0 * mood;
    var sniff = Math.max(0, Math.sin(t * 2.2)) * 0.8 * mood;
    var q = [
      [-26, -34, -34, -48], [-20, -40, -24, -58], [-10, -44, -12, -62],
      [0, -46, 2, -64], [10, -44, 16, -60], [18, -38, 28, -52],
      [-24, -26, -40, -34], [-12, -34, -18, -50], [6, -36, 10, -54]
    ];
    ctx.strokeStyle = '#4a3524';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    for (var i = 0; i < q.length; i++) {
      var s = q[i];
      ctx.beginPath();
      ctx.moveTo(s[0], s[1] + bob);
      ctx.lineTo(s[2], s[3] + bob);
      ctx.stroke();
      ell(ctx, s[2], s[3] + bob, 1.8, 1.8, '#c9a77a');
    }

    ell(ctx, -12, -4 + bob, 6, 4, '#6f5238');
    ell(ctx, 10, -4 + bob, 6, 4, '#6f5238');
    ell(ctx, 0, -22 + bob, 28, 19, '#8a6a4a');
    ell(ctx, 4, -18 + bob, 20, 11, '#a8835c');
    for (var k = 0; k < 12; k++) {
      var a = Math.PI * 1.05 + k * 0.17;
      ell(ctx, Math.cos(a) * 23, -24 + Math.sin(a) * 16 + bob, 5, 8, k % 2 ? '#5b4330' : '#6f5238', a + Math.PI / 2);
    }

    var hx = 24, hy = -18 + bob + sniff;
    ell(ctx, hx, hy, 14, 11, '#d9b890');
    ell(ctx, hx + 11, hy + 3 + sniff * 0.6, 8, 5.5, '#e8cfae');
    ell(ctx, hx + 17, hy + 2 + sniff * 0.6, 2.4, 2, '#3b2a1c');
    ell(ctx, hx - 10, hy - 10, 4.5, 5, '#8a6a4a', -0.3);
    eye(ctx, hx + 4, hy - 3, 2.1);
    ell(ctx, hx + 2, hy + 3, 4, 2.6, 'rgba(230,140,110,.25)');
  };

  SC.draw.fpic = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.2) * 1.0 * mood;
    var peck = Math.max(0, Math.sin(t * 1.1) - 0.55) / 0.45 * mood;

    line(ctx, -4, -20 + bob, -4, -3, '#6f6a62', 3.2);
    line(ctx, 5, -20 + bob, 5, -3, '#6f6a62', 3.2);
    line(ctx, -4, -3, -10, -1, '#6f6a62', 2.6);
    line(ctx, -4, -3, 2, -1, '#6f6a62', 2.6);
    line(ctx, 5, -3, 11, -1, '#6f6a62', 2.6);

    ell(ctx, -15, -32 + bob, 15, 7, '#2e2a28', -0.7);
    ell(ctx, -26, -22 + bob, 8, 4, '#d94b33', -0.7);

    ell(ctx, 0, -42 + bob, 20, 20, '#f2ede2');
    ell(ctx, 2, -42 + bob, 15, 17, '#f8f4ec');
    ell(ctx, -5, -44 + bob, 15, 16, '#2e2a28');
    ell(ctx, -3, -46 + bob, 10, 10, '#3b3532');
    ell(ctx, 4, -36 + bob, 8, 6, '#d94b33');
    ell(ctx, -2, -50 + bob, 5, 5, '#f2ede2');
    ell(ctx, 6, -30 + bob, 5, 4, '#d94b33');

    var hx = 14 + peck * 8, hy = -62 + bob + peck * 12;
    ell(ctx, hx, hy, 11, 11, '#2e2a28');
    ell(ctx, hx - 5, hy - 7, 5, 6, '#d94b33');
    ell(ctx, hx + 2, hy - 1, 6, 5, '#f2ede2');
    eye(ctx, hx + 3, hy - 3, 2.1);
    ctx.fillStyle = '#6f6a62';
    ctx.beginPath();
    ctx.moveTo(hx + 8, hy - 3);
    ctx.lineTo(hx + 26, hy + 1);
    ctx.lineTo(hx + 8, hy + 3);
    ctx.closePath();
    ctx.fill();
  };
})(window.SC);
