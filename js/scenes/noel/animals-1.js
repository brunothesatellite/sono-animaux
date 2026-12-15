(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  function drawAntler(ctx, x, y, dir, col) {
    ctx.strokeStyle = col;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 4.2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + dir * 8, y - 16, x + dir * 16, y - 30);
    ctx.stroke();
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(x + dir * 5, y - 12);
    ctx.lineTo(x + dir * 17, y - 19);
    ctx.moveTo(x + dir * 10, y - 21);
    ctx.lineTo(x + dir * 3, y - 36);
    ctx.moveTo(x + dir * 14, y - 27);
    ctx.lineTo(x + dir * 25, y - 35);
    ctx.stroke();
    ell(ctx, x + dir * 16, y - 31, 2.4, 2.4, col);
    ell(ctx, x + dir * 3, y - 36, 2.2, 2.2, col);
    ell(ctx, x + dir * 25, y - 35, 2.2, 2.2, col);
  }

  SC.draw.xreindeer = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.4) * 1.2 * mood;
    var nod = Math.sin(t * 0.9 + 0.4) * 1.4 * mood;
    var brown = '#8a5c3c', brownD = '#6f472c', cream = '#d9b48a';

    // Pattes et sabots
    line(ctx, -24, -44 + bob, -27, -16 + bob, brownD, 7);
    line(ctx, -27, -16 + bob, -28, -2, brownD, 5);
    ell(ctx, -28, -1, 6, 2.6, '#3f2a1c');
    line(ctx, -12, -44 + bob, -11, -14 + bob, brown, 7);
    line(ctx, -11, -14 + bob, -12, -2, brown, 5);
    ell(ctx, -12, -1, 6, 2.6, '#3f2a1c');
    line(ctx, 16, -46 + bob, 18, -15 + bob, brown, 7);
    line(ctx, 18, -15 + bob, 17, -2, brown, 5);
    ell(ctx, 17, -1, 6, 2.6, '#3f2a1c');
    line(ctx, 28, -48 + bob, 32, -18 + bob, brownD, 7);
    line(ctx, 32, -18 + bob, 33, -2, brownD, 5);
    ell(ctx, 33, -1, 6, 2.6, '#3f2a1c');

    // Queue
    ell(ctx, -42, -64 + bob, 8, 6, cream, -0.3);

    // Corps
    ell(ctx, -4, -64 + bob, 39, 25, brown);
    ell(ctx, -2, -59 + bob, 33, 17, '#a06d48');
    ell(ctx, -8, -76 + bob, 27, 14, brownD);
    ell(ctx, 0, -54 + bob, 24, 8, cream);

    // Cou et tete
    ctx.strokeStyle = brown;
    ctx.lineWidth = 20;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(20, -76 + bob);
    ctx.quadraticCurveTo(28, -92 + bob, 34, -104 + bob + nod * 0.4);
    ctx.stroke();
    // Collier de Noel et clochette
    ctx.strokeStyle = '#c9483a';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(20, -82 + bob);
    ctx.quadraticCurveTo(29, -85 + bob, 37, -81 + bob);
    ctx.stroke();
    ell(ctx, 29, -77 + bob + Math.sin(t * 3.2) * 0.8, 4.4, 4.4, '#f2c14a');
    ell(ctx, 29, -75.5 + bob, 1.4, 1.4, '#a87520');

    // Antlers
    drawAntler(ctx, 31, -112 + bob + nod * 0.4, -1, '#d9c3a0');
    drawAntler(ctx, 42, -112 + bob + nod * 0.4, 1, '#c9b08a');

    var hx = 38, hy = -105 + bob + nod * 0.5;
    ell(ctx, hx - 14, hy - 9, 6, 4, brown, -0.5);
    ell(ctx, hx - 14, hy - 8, 3, 2, '#c98f8f', -0.5);
    ell(ctx, hx + 9, hy - 10, 6, 4, brownD, 0.5);
    ell(ctx, hx, hy, 16, 13, brown);
    ell(ctx, hx + 12, hy + 5, 10, 8, cream);
    ell(ctx, hx + 21, hy + 3, 3.8, 3.2, '#c9483a');
    ell(ctx, hx + 20, hy + 1.5, 1.4, 1.2, 'rgba(255,255,255,.65)');
    eye(ctx, hx + 5, hy - 2, 2.3);
    ell(ctx, hx + 3, hy + 4, 4, 2.5, 'rgba(230,140,110,.22)');
    // Harnais argente
    line(ctx, -6, -64 + bob, 20, -66 + bob, '#c9483a', 3);
    ell(ctx, 6, -66 + bob, 3, 3, '#f2c14a');
  };

  SC.draw.xrobin = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.3) * 1.0 * mood;
    var puff = 0.92 + 0.08 * Math.sin(t * 1.1 + 0.3) * mood;

    line(ctx, -3, -8 + bob, -4, -1, '#4a3a2a', 2.2);
    line(ctx, 4, -8 + bob, 5, -1, '#4a3a2a', 2.2);
    line(ctx, -4, -1, -9, 0, '#4a3a2a', 1.8);
    line(ctx, 5, -1, 10, 0, '#4a3a2a', 1.8);

    // Queue
    ell(ctx, -17, -19 + bob, 10, 4.5, '#6f5a42', -0.35);

    // Corps rond et gorge orange
    ell(ctx, 0, -20 + bob, 17 * puff, 15.5 * puff, '#8a7358');
    ell(ctx, 5, -19 + bob, 11, 12.5, '#e8703e');
    ell(ctx, 6, -17 + bob, 8, 9, '#f59a52');
    ell(ctx, -4, -24 + bob, 11, 9, '#7a654c');
    ell(ctx, -8, -19 + bob, 8, 8, '#6f5a42', 0.3);

    // Tete
    var hx = 9, hy = -37 + bob;
    ell(ctx, hx, hy, 10.5, 9.5, '#8a7358');
    ell(ctx, hx + 3, hy + 3, 6, 5, '#e8703e');
    ell(ctx, hx - 2, hy - 6, 5, 3, '#9a8468', -0.3);
    ctx.fillStyle = '#3b3026';
    ctx.beginPath();
    ctx.moveTo(hx + 8, hy - 2);
    ctx.lineTo(hx + 17, hy);
    ctx.lineTo(hx + 8, hy + 2.4);
    ctx.closePath();
    ctx.fill();
    eye(ctx, hx + 3, hy - 2, 2.0);
    ell(ctx, hx + 3, hy - 2.8, 0.8, 0.8, '#fff');
    // Flocons sur le dos
    ell(ctx, -5, -30 + bob, 1.6, 1.6, 'rgba(255,255,255,.85)');
    ell(ctx, -1, -27 + bob, 1.2, 1.2, 'rgba(255,255,255,.75)');
    ell(ctx, 2, -32 + bob, 1.1, 1.1, 'rgba(255,255,255,.7)');
  };

  SC.draw.bullfinch = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.9) * 1.0 * mood;
    var look = Math.sin(t * 0.8) * 1.2 * mood;

    line(ctx, -3, -9 + bob, -4, -1, '#3b3330', 2.2);
    line(ctx, 4, -9 + bob, 5, -1, '#3b3330', 2.2);
    line(ctx, -4, -1, -9, 0, '#3b3330', 1.8);
    line(ctx, 5, -1, 10, 0, '#3b3330', 1.8);

    // Queue noire
    ctx.fillStyle = '#2c2a2e';
    ctx.beginPath();
    ctx.moveTo(-15, -22 + bob);
    ctx.lineTo(-28, -19 + bob);
    ctx.lineTo(-26, -13 + bob);
    ctx.lineTo(-13, -16 + bob);
    ctx.closePath();
    ctx.fill();

    // Corps gris et poitrail rouge
    ell(ctx, 0, -22 + bob, 17, 15.5, '#8a8f99');
    ell(ctx, 5, -20 + bob, 12, 13, '#e0566a');
    ell(ctx, 6, -18 + bob, 9, 10, '#ef7f8f');
    ell(ctx, -5, -25 + bob, 11, 9, '#7a808a');
    ell(ctx, -9, -20 + bob, 8, 8, '#6f7580', 0.35);

    // Tete et calotte noire
    var hx = 9 + look * 0.3, hy = -39 + bob;
    ell(ctx, hx, hy, 11, 10, '#2c2a2e');
    ell(ctx, hx - 2, hy - 5, 8, 5, '#2c2a2e');
    ell(ctx, hx + 2, hy + 4, 7, 5, '#e0566a');
    ell(ctx, hx - 1, hy + 2, 5, 3.4, '#f2c8c8');
    // Bec noir epais
    ctx.fillStyle = '#262428';
    ctx.beginPath();
    ctx.moveTo(hx + 8, hy - 3);
    ctx.quadraticCurveTo(hx + 16, hy - 1, hx + 17, hy + 2);
    ctx.quadraticCurveTo(hx + 13, hy + 5, hx + 8, hy + 4);
    ctx.closePath();
    ctx.fill();
    eye(ctx, hx + 3, hy - 2, 1.9);
    ell(ctx, hx + 3, hy - 2.7, 0.7, 0.7, '#fff');
  };

  SC.draw.bluetit = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.7) * 1.0 * mood;
    var hop = Math.pow(Math.max(0, Math.sin(t * 1.8 + 0.4)), 5) * 3 * mood;

    line(ctx, -2, -8 + bob, -3, -1 + hop, '#4a4038', 1.8);
    line(ctx, 3, -8 + bob, 4, -1 + hop, '#4a4038', 1.8);

    // Queue bleu-gris
    ell(ctx, -14, -16 + bob, 9, 3.6, '#5f7890', -0.35);

    // Corps jaune et dos bleu
    ell(ctx, 0, -18 + bob, 13, 12.5, '#f2d44a');
    ell(ctx, 3, -16 + bob, 9, 9, '#f7e27a');
    ell(ctx, -4, -22 + bob, 10, 10, '#3f86c4');
    ell(ctx, -8, -17 + bob, 7, 6, '#3a78b0', 0.3);
    // Aile bleue
    ell(ctx, -5, -19 + bob, 7, 5, '#2f6f9f', 0.25);

    // Tete bleu fonce, joue blanche, calotte bleue
    var hx = 7, hy = -32 + bob;
    ell(ctx, hx, hy, 9, 8.5, '#2f3a4a');
    ell(ctx, hx + 2, hy + 2.5, 5.4, 4.4, '#f7f7f2');
    ell(ctx, hx - 1, hy - 5, 7.4, 4, '#4a9ad4', -0.15);
    ctx.fillStyle = '#2b2b30';
    ctx.beginPath();
    ctx.moveTo(hx + 7, hy - 1);
    ctx.lineTo(hx + 14, hy + 0.5);
    ctx.lineTo(hx + 7, hy + 2.2);
    ctx.closePath();
    ctx.fill();
    eye(ctx, hx + 3, hy - 1, 1.7);
    ell(ctx, hx + 3, hy - 1.6, 0.6, 0.6, '#fff');
  };

  SC.draw.xhare = function (ctx, t, mood) {
    var hop = Math.pow(Math.max(0, Math.sin(t * 1.5 + 0.6)), 4) * 6 * mood;
    var y = -hop;
    var ear = Math.sin(t * 2.2) * 0.1 * mood;
    var white = '#eef1f4', shade = '#cfd7e2';

    // Patte arriere puissante
    ell(ctx, -17, -10 + y, 14, 10, white, -0.25);
    ell(ctx, -24, -2 + y, 12, 4, shade, 0);
    ell(ctx, 13, -3 + y, 9, 4, shade);

    // Corps rond
    ell(ctx, -2, -25 + y, 25, 17, white);
    ell(ctx, -4, -20 + y, 20, 10, shade);
    ell(ctx, 2, -29 + y, 20, 12, '#f7f9fb');
    // Petite queue
    ell(ctx, -27, -27 + y, 6, 6, '#ffffff');

    // Tete
    var hx = 18, hy = -42 + y;
    ell(ctx, hx - 9, hy - 17, 6, 15, white, -0.3 + ear);
    ell(ctx, hx - 9, hy - 17, 3, 10, '#f0c8c8', -0.3 + ear);
    ell(ctx, hx - 9, hy - 30, 2.8, 3.4, '#3b3f4a', -0.3 + ear);
    ell(ctx, hx - 1, hy - 18, 6, 15, white, 0.15 - ear * 0.5);
    ell(ctx, hx - 1, hy - 18, 3, 10, '#f0c8c8', 0.15 - ear * 0.5);
    ell(ctx, hx - 1, hy - 31, 2.8, 3.4, '#3b3f4a', 0.15 - ear * 0.5);
    ell(ctx, hx, hy, 14, 12, white);
    ell(ctx, hx + 10, hy + 3, 8, 6, shade);
    ell(ctx, hx + 16, hy + 2, 2.4, 2, '#c98f9a');
    eye(ctx, hx + 4, hy - 2, 2.2);
    ell(ctx, hx + 2, hy + 3, 4, 2.4, 'rgba(230,170,180,.25)');
    // Flocons sur le dos
    ell(ctx, -12, -36 + y, 1.8, 1.8, '#ffffff');
    ell(ctx, -4, -39 + y, 1.4, 1.4, '#ffffff');
    ell(ctx, 5, -36 + y, 1.5, 1.5, '#ffffff');
  };
})(window.SC);
