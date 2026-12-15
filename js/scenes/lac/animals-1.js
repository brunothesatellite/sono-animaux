(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.beaver = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.5) * 1.1 * mood;
    var slap = Math.sin(t * 1.05 + 0.5) * 0.07 * mood;

    // Grande queue plate en arriere
    ctx.save();
    ctx.translate(-24, -24 + bob);
    ctx.rotate(-0.18 + slap);
    ell(ctx, -22, 4, 26, 10, '#5a3d27');
    ell(ctx, -22, 3, 22, 7.5, '#6f4c30');
    ctx.strokeStyle = 'rgba(42,28,17,.45)';
    ctx.lineWidth = 1.4;
    for (var i = 0; i < 4; i++) {
      line(ctx, -40 + i * 10, -3, -34 + i * 10, 10, 'rgba(42,28,17,.4)', 1.3);
    }
    ctx.restore();

    // Corps
    ell(ctx, -2, -32 + bob, 31, 22, '#8a5c36');
    ell(ctx, 2, -28 + bob, 25, 16, '#a87345');
    ell(ctx, -6, -40 + bob, 21, 12, '#7d5130');
    // Patte avant
    ell(ctx, 16, -16 + bob, 8, 5, '#6b4428', 0.25);
    ell(ctx, 22, -13 + bob, 5, 3.5, '#5a381f');

    // Tete
    var sn = Math.sin(t * 2.1) * 1.0 * mood;
    var hx = 25, hy = -51 + bob + sn;
    ell(ctx, hx - 11, hy - 9, 6, 6, '#7d5130');
    ell(ctx, hx - 1, hy, 16, 14, '#8a5c36');
    ell(ctx, hx + 9, hy + 5, 10, 8, '#b98550');
    ell(ctx, hx + 18, hy + 3, 4, 3, '#33231a');
    ell(ctx, hx + 7, hy + 10, 3.4, 5.5, '#f5eee0');
    ell(ctx, hx + 13, hy + 10, 3.2, 5.2, '#f5eee0');
    eye(ctx, hx + 4, hy - 3, 2.2);
    ell(ctx, hx + 2, hy + 3, 5, 3, 'rgba(230,140,110,.22)');
    ctx.strokeStyle = 'rgba(70,48,30,.5)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(hx + 14, hy + 8);
    ctx.lineTo(hx + 27, hy + 5);
    ctx.moveTo(hx + 14, hy + 10);
    ctx.lineTo(hx + 26, hy + 12);
    ctx.stroke();
  };

  SC.draw.raccoon = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.8) * 1.0 * mood;
    var sniff = Math.sin(t * 6) * 1.0 * mood;
    var tilt = Math.sin(t * 1.1) * 0.04 * mood;

    // Queue annolee
    var tx = -18, ty = -28 + bob;
    for (var i = 0; i < 7; i++) {
      var k = i / 6;
      var qx = tx - k * 30;
      var qy = ty - k * 30 + Math.sin(t * 1.2 + i * 0.5) * 2;
      ell(ctx, qx, qy, 8.5 - k * 2.4, 8.5 - k * 2.4, i % 2 ? '#5a514a' : '#c8bda9');
    }

    // Pattes
    ell(ctx, -15, -5 + bob, 8, 5, '#4d453f');
    ell(ctx, 12, -5 + bob, 8, 5, '#4d453f');
    ell(ctx, -22, -4 + bob, 5, 3.4, '#2f2a26');
    ell(ctx, 5, -4 + bob, 5, 3.4, '#2f2a26');

    // Corps
    ell(ctx, 0, -32 + bob, 29, 21, '#8a8077');
    ell(ctx, 3, -28 + bob, 22, 15, '#a79c90');
    ell(ctx, -5, -40 + bob, 20, 12, '#6f665e');
    ell(ctx, 13, -24 + bob, 10, 8, '#91877d');

    // Tete
    ctx.save();
    ctx.translate(22, -53 + bob + sniff * 0.2);
    ctx.rotate(tilt);
    ell(ctx, -12, -10, 6, 7, '#5f5650', -0.25);
    ell(ctx, -12, -10, 3.4, 4.4, '#d9cdc0', -0.25);
    ell(ctx, 11, -9, 6, 7, '#5f5650', 0.25);
    ell(ctx, 11, -9, 3.4, 4.4, '#d9cdc0', 0.25);
    ell(ctx, 0, 0, 17, 15, '#8a8077');
    // Masque noir du raton laveur
    ell(ctx, -6, -2, 7.5, 5.2, '#2f2a26', -0.15);
    ell(ctx, 7, -2, 7.5, 5.2, '#2f2a26', 0.15);
    ell(ctx, -6, -8, 6.5, 2.6, '#ded4c6', -0.1);
    ell(ctx, 7, -8, 6.5, 2.6, '#ded4c6', 0.1);
    ell(ctx, 2, 6 + sniff * 0.3, 9, 7, '#d9cdc0');
    ell(ctx, 11, 6 + sniff * 0.3, 3.2, 2.5, '#26201b');
    eye(ctx, -5, -2, 2.1);
    eye(ctx, 6, -2, 2.1);
    ell(ctx, 2, 9, 4, 2.2, 'rgba(230,130,110,.25)');
    ctx.restore();
  };

  SC.draw.duck = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.7) * 0.9 * mood;
    var nod = Math.sin(t * 1.15) * 1.2 * mood;

    // Corps flottant
    ell(ctx, -4, -16 + bob, 27, 14, '#8a7358');
    ell(ctx, -8, -19 + bob, 21, 10, '#b7a383');
    ell(ctx, -12, -22 + bob, 12, 4, '#3f6a9a');
    ell(ctx, -18, -22 + bob, 6, 3, '#f2ede0', -0.2);
    ell(ctx, -22, -13 + bob, 15, 7, '#6f5a44');
    ell(ctx, 10, -20 + bob, 13, 10, '#8a7358');

    // Queue relevee
    ctx.strokeStyle = '#6f5a44';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-27, -20 + bob);
    ctx.quadraticCurveTo(-34, -26 + bob, -32, -32 + bob);
    ctx.stroke();

    // Cou vert irise
    ctx.strokeStyle = '#2f6b4a';
    ctx.lineWidth = 11;
    ctx.beginPath();
    ctx.moveTo(8, -24 + bob);
    ctx.quadraticCurveTo(13, -34 + bob, 15, -42 + bob);
    ctx.stroke();
    ell(ctx, 14, -24 + bob, 7, 2.6, '#f2ede0', 0.2);

    var hx = 16, hy = -47 + bob + nod;
    ell(ctx, hx, hy, 9.5, 9, '#2f7a52');
    ell(ctx, hx + 2, hy - 2, 6, 5, '#3f9464');
    ell(ctx, hx - 1, hy + 6, 4.5, 2.4, '#f2ede0');
    // Bec jaune
    ctx.fillStyle = '#e8b13a';
    ctx.beginPath();
    ctx.moveTo(hx + 7, hy - 2);
    ctx.quadraticCurveTo(hx + 21, hy, hx + 23, hy + 4);
    ctx.quadraticCurveTo(hx + 18, hy + 7, hx + 7, hy + 4);
    ctx.closePath();
    ctx.fill();
    ell(ctx, hx + 21, hy + 3, 1.5, 1, '#a87520');
    eye(ctx, hx + 3, hy - 2, 2);
  };

  SC.draw.pondfrog = function (ctx, t, mood) {
    var hop = Math.pow(Math.max(0, Math.sin(t * 1.7 + 1)), 6) * 9 * mood;
    var y = -hop;
    var breath = Math.sin(t * 3.2) * 1.2 * mood;

    // Patte arriere repliee
    ell(ctx, -15, -9 + y, 14, 9, '#4f8f3a', -0.35);
    ell(ctx, -21, -4 + y, 9, 4.5, '#3f7a2f', -0.15);
    // Corps
    ell(ctx, 0, -18 + y, 21, 14, '#5ca33f');
    ell(ctx, 1, -14 + y, 15, 9, '#cfe0a0');
    ell(ctx, -5, -22 + y, 13, 7, '#4a8f34');
    // Taches de dos
    ell(ctx, -8, -24 + y, 3.2, 2.2, '#3c7a2b');
    ell(ctx, 0, -26 + y, 2.8, 2, '#3c7a2b');
    ell(ctx, -2, -19 + y, 2.2, 1.6, '#3c7a2b');

    // Patte avant
    line(ctx, 12, -13 + y, 18, -2 + y, '#4a8f34', 4);
    ell(ctx, 20, -1 + y, 5, 2.4, '#4a8f34', 0.1);

    // Tete large et yeux saillants
    ell(ctx, 14, -26 + y, 14, 11, '#5ca33f');
    ell(ctx, 15, -22 + y + breath * 0.3, 10, 7, '#7dbd55');
    ell(ctx, 7, -35 + y, 7.5, 7, '#5ca33f');
    ell(ctx, 22, -35 + y, 7.5, 7, '#5ca33f');
    ell(ctx, 7, -36 + y, 5.4, 5.2, '#f2e9b0');
    ell(ctx, 22, -36 + y, 5.4, 5.2, '#f2e9b0');
    ell(ctx, 7, -36 + y, 2.4, 3.6, '#221a12');
    ell(ctx, 22, -36 + y, 2.4, 3.6, '#221a12');
    ell(ctx, 6, -38 + y, 1.2, 1.2, '#fff');
    ell(ctx, 21, -38 + y, 1.2, 1.2, '#fff');
    // Sourire
    ctx.strokeStyle = '#2f5f26';
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(12, -24 + y);
    ctx.quadraticCurveTo(21, -20 + y, 29, -25 + y);
    ctx.stroke();
    ell(ctx, 27, -28 + y, 1.2, 1, '#2f5f26');
  };

  SC.draw.dragonfly = function (ctx, t, mood) {
    var flap = Math.sin(t * 26);
    var drift = Math.sin(t * 0.9) * 1.2 * mood;

    ctx.save();
    ctx.translate(0, -24 + drift);
    ctx.rotate(Math.sin(t * 1.3) * 0.04);

    // Ailes translucides
    var drawWing = function (ax, ay, len, wid, ang, col) {
      ctx.save();
      ctx.translate(ax, ay);
      ctx.rotate(ang);
      ell(ctx, -len * 0.5, 0, len * 0.55, wid, col);
      ctx.strokeStyle = 'rgba(225,245,255,.65)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-len, 0);
      ctx.stroke();
      ctx.restore();
    };
    var a1 = -0.35 - flap * 0.22;
    var a2 = 0.35 + flap * 0.22;
    drawWing(2, -2, 26, 5.5, a1, 'rgba(210,238,248,.42)');
    drawWing(2, 2, 24, 5, a2, 'rgba(210,238,248,.38)');
    drawWing(-2, -2, 22, 4.8, a1 + 0.22, 'rgba(200,232,246,.32)');
    drawWing(-2, 2, 20, 4.4, a2 - 0.22, 'rgba(200,232,246,.30)');

    // Abdomen segmente
    for (var i = 0; i < 8; i++) {
      var k = i / 7;
      ell(ctx, -6 - k * 31, 2 + k * 4, 4.2 - k * 1.2, 3.4 - k * 0.9, i % 2 ? '#2f8f96' : '#49b6b0');
    }
    // Thorax
    ell(ctx, 0, 0, 8, 6, '#2f858c');
    ell(ctx, -1, -1, 5.5, 4, '#45aaa8');
    // Tete et grands yeux
    ell(ctx, 9, -1, 5.5, 5, '#3f9a96');
    ell(ctx, 11, -4, 4, 4, '#7fe0d6');
    ell(ctx, 11, -4, 2, 2.2, '#1c2a2a');
    ell(ctx, 12, 1, 3.4, 3.4, '#6fd4cb');
    ell(ctx, 12, 1, 1.7, 1.8, '#1c2a2a');
    ell(ctx, 10, -5.4, 1.1, 1.1, '#fff');
    // Pattes fines
    ctx.strokeStyle = '#2a5f5e';
    ctx.lineWidth = 1.1;
    ctx.lineCap = 'round';
    for (var l = 0; l < 3; l++) {
      ctx.beginPath();
      ctx.moveTo(-2 + l * 3, 4);
      ctx.lineTo(-6 + l * 4, 11 + (l % 2) * 2);
      ctx.stroke();
    }
    ctx.restore();
  };
})(window.SC);
