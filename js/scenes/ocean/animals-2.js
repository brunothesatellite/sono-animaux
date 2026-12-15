(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.angel = function (ctx, t, mood) {
    var sway = Math.sin(t * 2.4) * 0.08 * mood;
    var fin = Math.sin(t * 2.4 + 0.6) * 0.12 * mood;
    var white = '#f7f4ec', yellow = '#f2c14a', dark = '#2f3440', blue = '#5f8fd0', orange = '#e8933a';

    // Voile arriere
    ell(ctx, -18, -42 + sway * 8, 11, 15, orange, 0.4 + sway);
    ell(ctx, -17, -8 + sway * 8, 10, 13, orange, -0.4 + sway);
    // Longues nageoires voiles
    ell(ctx, -6, -48, 22, 9, yellow, -0.15 + fin);
    ell(ctx, -6, -48, 14, 5, white, -0.15 + fin);
    ell(ctx, -6, -5, 20, 8, yellow, 0.25 - fin);
    ell(ctx, -6, -5, 13, 4.4, white, 0.25 - fin);
    // Queue
    ell(ctx, -27, -26, 9, 10, yellow, 0.1);

    // Corps haut et plat
    ell(ctx, 0, -27, 26, 25, white);
    ell(ctx, 2, -27, 21, 20, '#eef2f0');
    // Bandes verticales jaunes et bleues
    ctx.fillStyle = yellow;
    ctx.beginPath();
    ctx.moveTo(-10, -49);
    ctx.quadraticCurveTo(-15, -27, -10, -5);
    ctx.lineTo(-4, -7);
    ctx.quadraticCurveTo(-8, -27, -4, -48);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = blue;
    ctx.beginPath();
    ctx.moveTo(-1, -51);
    ctx.quadraticCurveTo(-4, -27, -1, -3);
    ctx.lineTo(4, -5);
    ctx.quadraticCurveTo(2, -27, 4, -50);
    ctx.closePath();
    ctx.fill();
    // Bande noire sur l'oeil
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(11, -48);
    ctx.quadraticCurveTo(15, -27, 11, -7);
    ctx.lineTo(16, -9);
    ctx.quadraticCurveTo(20, -27, 16, -46);
    ctx.closePath();
    ctx.fill();

    // Tete et bouche
    ell(ctx, 19, -27, 13, 12, white);
    ell(ctx, 23, -26, 9, 8, yellow);
    ell(ctx, 31, -25, 5, 3.4, yellow, 0.2);
    eye(ctx, 24, -29, 2.4);
    ell(ctx, 24.6, -29.8, 0.8, 0.8, '#fff');
    ctx.strokeStyle = '#8a6a2a';
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(31, -24);
    ctx.quadraticCurveTo(32, -22, 30, -21);
    ctx.stroke();
    ell(ctx, 4, -42, 10, 2.4, 'rgba(255,255,255,.4)', -0.1);
  };

  SC.draw.starfish = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.2) * 0.6 * mood;
    var arm = Math.sin(t * 1.4) * 0.05 * mood;
    var body = '#f08a4a', bodyD = '#d96a32', bodyL = '#f7a86a', dark = '#3a2418';

    ctx.save();
    ctx.translate(0, -14 + bob);
    ell(ctx, 0, 13, 26, 4.4, 'rgba(20,60,60,.2)');
    // Cinq bras arrondis
    for (var i = 0; i < 5; i++) {
      var a = -Math.PI / 2 + i * Math.PI * 2 / 5 + arm * (i % 2 ? 1 : -1);
      var len = 24 + (i % 2) * 2;
      var rx = Math.cos(a) * len * 0.62;
      var ry = Math.sin(a) * len * 0.62 + 2;
      ell(ctx, rx, ry, 20, 8.4, i % 2 ? body : bodyD, a);
      ell(ctx, rx * 0.85, ry * 0.85, 12, 4.4, bodyL, a);
      // Petites ventouses
      for (var d = 0; d < 3; d++) {
        var k = 0.25 + d * 0.2;
        ell(ctx, Math.cos(a) * len * k * 1.1, Math.sin(a) * len * k * 1.1 + 2, 1.8, 1.6, 'rgba(255,225,190,.55)');
      }
    }
    // Centre
    ell(ctx, 0, 1, 15, 13, body);
    ell(ctx, 0, -1, 10, 8, bodyL);
    // Petit visage souriant
    eye(ctx, -4, 0, 2.2);
    eye(ctx, 5, 0, 2.2);
    ell(ctx, -3.4, -0.6, 0.8, 0.8, '#fff');
    ell(ctx, 5.6, -0.6, 0.8, 0.8, '#fff');
    ctx.strokeStyle = '#7a3a1e';
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(1, 4, 4, 0.25, Math.PI - 0.25);
    ctx.stroke();
    ell(ctx, -10, 3, 2.6, 1.6, 'rgba(240,150,130,.35)');
    ell(ctx, 11, 3, 2.6, 1.6, 'rgba(240,150,130,.35)');
    ctx.restore();
  };

  SC.draw.parrot = function (ctx, t, mood) {
    var wag = Math.sin(t * 4.4 + 0.4) * 0.24 * mood;
    var fin = Math.sin(t * 3.4) * 0.12 * mood;
    var green = '#3fa86a', greenD = '#2f8a54', greenL = '#8fd07a', teal = '#3f9ab0', pink = '#e87a9a', yellow = '#f2c14a', beak = '#f2a03a';

    // Queue
    ctx.save();
    ctx.translate(-24, -24);
    ctx.rotate(wag);
    ell(ctx, -11, 0, 13, 9, teal, 0.15);
    ell(ctx, -16, 0, 8, 5, pink, 0.15);
    ctx.restore();

    // Nageoires
    ell(ctx, 0, -42, 11, 6, teal, -0.2 + fin);
    ell(ctx, -1, -8, 10, 5, teal, 0.35 - fin);
    ell(ctx, 0, -24, 9, 5, pink, 0.55 + fin);

    // Corps vert-bleu
    ell(ctx, 0, -24, 27, 17, green);
    ell(ctx, 0, -20, 22, 10, greenL);
    ell(ctx, -4, -30, 20, 10, greenD);
    ell(ctx, -8, -26, 12, 10, teal, 0.3);
    // Ecailles
    ctx.strokeStyle = 'rgba(30,95,60,.4)';
    ctx.lineWidth = 1.4;
    for (var i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.arc(-16 + i * 7, -23, 4, 0.2, Math.PI - 0.2);
      ctx.stroke();
    }
    // Tache rose sur le dos
    ell(ctx, -2, -28, 5, 3, pink, 0.4);

    // Tete et bec de perroquet
    ell(ctx, 20, -25, 12, 11, green);
    ell(ctx, 23, -22, 8, 7, teal);
    ell(ctx, 27, -23, 5, 4.4, greenL);
    eye(ctx, 23, -27, 2.5);
    ell(ctx, 23.6, -27.8, 0.8, 0.8, '#fff');
    // Bec clair
    ctx.fillStyle = beak;
    ctx.beginPath();
    ctx.moveTo(29, -29);
    ctx.quadraticCurveTo(38, -27, 37, -20);
    ctx.quadraticCurveTo(32, -19, 29, -22);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#d97d2e';
    ctx.beginPath();
    ctx.moveTo(30, -22);
    ctx.quadraticCurveTo(34, -19, 31, -16);
    ctx.quadraticCurveTo(28, -18, 28, -21);
    ctx.closePath();
    ctx.fill();
    ell(ctx, 31, -26, 2.4, 1.4, '#fff3c4', 0.3);
    ell(ctx, -8, -35, 14, 2.4, 'rgba(230,255,220,.3)', -0.1);
  };

  SC.draw.seahorse = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.8) * 1.4 * mood;
    var fin = Math.sin(t * 7) * 0.35;
    var yellow = '#f2b441', orange = '#e8933a', yellowL = '#f7d977', dark = '#3a2c1c', pink = '#e87a9a';

    ctx.save();
    ctx.translate(0, -4 + bob);
    // Petite algue a laquelle il s'accroche
    ctx.strokeStyle = '#3f8a5a';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-6, 4);
    ctx.quadraticCurveTo(-12, -16, -6, -36);
    ctx.moveTo(8, 4);
    ctx.quadraticCurveTo(13, -18, 8, -40);
    ctx.stroke();

    // Queue en spirale
    ctx.strokeStyle = orange;
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-1, -12);
    ctx.bezierCurveTo(-15, -6, -10, 8, 2, 3);
    ctx.bezierCurveTo(10, -1, 5, -11, 0, -8);
    ctx.stroke();
    ctx.strokeStyle = yellow;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-1, -12);
    ctx.bezierCurveTo(-13, -6, -9, 6, 1, 2);
    ctx.stroke();

    // Corps en S
    ctx.strokeStyle = yellow;
    ctx.lineWidth = 15;
    ctx.beginPath();
    ctx.moveTo(0, -14);
    ctx.bezierCurveTo(8, -24, -4, -36, 1, -46);
    ctx.stroke();
    ctx.strokeStyle = yellowL;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-2, -15);
    ctx.bezierCurveTo(4, -24, -6, -35, -2, -44);
    ctx.stroke();
    // Anneaux du corps
    ctx.strokeStyle = 'rgba(180,110,40,.45)';
    ctx.lineWidth = 2;
    for (var i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(-6, -20 - i * 6);
      ctx.lineTo(5, -22 - i * 6);
      ctx.stroke();
    }
    // Petite nageoire dorsale qui vibre
    ctx.save();
    ctx.translate(-7, -34);
    ctx.rotate(-0.3 + fin);
    ell(ctx, -5, 0, 8, 3.2, '#f7d977', -0.2);
    ctx.restore();
    // Nageoires pectorales
    ell(ctx, 8, -34, 7, 3.4, yellowL, 0.5 + fin * 0.3);

    // Tete de cheval
    var hx = 2, hy = -52;
    ell(ctx, hx, hy, 12, 10, yellow);
    ell(ctx, hx + 2, hy + 2, 8, 7, yellowL);
    // Couronne
    ell(ctx, hx - 6, hy - 12, 3.4, 5, orange, -0.4);
    ell(ctx, hx, hy - 14, 3.6, 5.6, yellow, 0.1);
    ell(ctx, hx + 6, hy - 11, 3, 4.6, orange, 0.4);
    // Long museau tube
    ctx.strokeStyle = yellow;
    ctx.lineWidth = 6.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx + 9, hy + 1);
    ctx.lineTo(hx + 23, hy + 5);
    ctx.stroke();
    ell(ctx, hx + 24, hy + 5, 3, 2.6, orange);
    eye(ctx, hx + 5, hy - 2, 2.4);
    ell(ctx, hx + 5.6, hy - 2.8, 0.8, 0.8, '#fff');
    ell(ctx, hx + 3, hy + 3, 3.4, 2, pink);
    ctx.restore();
  };

  function mixColor(a, b, k) {
    var pa = a.match(/\w\w/g).map(function (h) { return parseInt(h, 16); });
    var pb = b.match(/\w\w/g).map(function (h) { return parseInt(h, 16); });
    var out = pa.map(function (v, i) { return Math.round(v + (pb[i] - v) * k); });
    return 'rgb(' + out[0] + ',' + out[1] + ',' + out[2] + ')';
  }

  SC.draw.octopus = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.5) * 1.2 * mood;
    var k = 0.5 + 0.5 * Math.sin(t * 0.6);
    var main = mixColor('c95a7a', '7a5ac9', k);
    var dark = mixColor('9a3f5a', '5a3f9a', k);
    var light = mixColor('f29ab0', 'b09ae8', k);
    var curl = Math.sin(t * 2.2) * 0.18 * mood;
    var head = Math.sin(t * 1.0 + 0.4) * 1.2 * mood;

    ctx.save();
    ctx.translate(0, -8 + bob);
    // 8 tentacules
    for (var side = -1; side <= 1; side += 2) {
      for (var i = 0; i < 4; i++) {
        var bx = side * (8 + i * 4);
        var by = -12;
        var len = 30 + i * 6;
        var sway = Math.sin(t * 2.4 + i * 1.2 + side) * 7 + curl * 10 * (i % 2 ? 1 : -1);
        ctx.strokeStyle = i % 2 ? main : dark;
        ctx.lineWidth = 9 - i * 1.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.bezierCurveTo(side * (20 + i * 8) + sway * 0.4, by + len * 0.4, side * (8 + i * 10) - sway, by + len * 0.75, side * (18 + i * 8) + sway, by + len);
        ctx.stroke();
        // Ventouses
        ell(ctx, side * (16 + i * 7) + sway * 0.4, by + len * 0.86, 1.8, 1.8, light);
        ell(ctx, side * (13 + i * 6) + sway * 0.2, by + len * 0.62, 1.6, 1.6, light);
      }
    }

    // Grande tete / mante
    ell(ctx, 0, -34 + head, 27, 26, main);
    ell(ctx, 2, -36 + head, 20, 19, light);
    ell(ctx, -4, -42 + head, 13, 9, 'rgba(255,240,245,.25)', -0.2);
    // Taches de couleur qui changent
    ell(ctx, -12, -28 + head, 4, 3, dark, 0.3);
    ell(ctx, 13, -44 + head, 3.6, 2.8, dark, -0.3);
    ell(ctx, 8, -24 + head, 3, 2.4, dark, 0.2);
    // Yeux immenses et amicaux
    ell(ctx, -10, -32 + head, 8, 8.4, '#f7f4ec');
    ell(ctx, 10, -32 + head, 8, 8.4, '#f7f4ec');
    ell(ctx, -9, -31 + head, 4.4, 5, '#2b2140');
    ell(ctx, 11, -31 + head, 4.4, 5, '#2b2140');
    ell(ctx, -10.4, -33 + head, 1.5, 1.5, '#fff');
    ell(ctx, 9.6, -33 + head, 1.5, 1.5, '#fff');
    ell(ctx, -16, -24 + head, 3.4, 2, 'rgba(255,190,210,.4)');
    ell(ctx, 16, -24 + head, 3.4, 2, 'rgba(255,190,210,.4)');
    // Petit sourire
    ctx.strokeStyle = '#4a2a4a';
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, -24 + head, 5, 0.25, Math.PI - 0.25);
    ctx.stroke();
    ctx.restore();
  };
})(window.SC);
