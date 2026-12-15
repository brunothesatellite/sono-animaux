(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.macaw2 = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.8) * 1.0 * mood;
    var head = Math.sin(t * 0.85 + 0.4) * 1.3 * mood;
    var blue = '#2f6fc9', blueD = '#1f55a0', blueL = '#5f9ae0', yellow = '#f2c14a', yellowL = '#f7d977', green = '#4fae5f', white = '#f7f3e8', dark = '#2f2b2c';

    // Pattes grises
    line(ctx, -3, -9 + bob, -4, -1, '#5f5a5a', 2.8);
    line(ctx, 4, -9 + bob, 5, -1, '#5f5a5a', 2.8);
    line(ctx, -4, -1, -9, 0, '#5f5a5a', 2.2);
    line(ctx, 5, -1, 10, 0, '#5f5a5a', 2.2);

    // Longue queue bleue
    ctx.fillStyle = blueD;
    ctx.beginPath();
    ctx.moveTo(-12, -22 + bob);
    ctx.lineTo(-20, -4 + bob);
    ctx.lineTo(-12, 2 + bob);
    ctx.lineTo(-6, -4 + bob);
    ctx.lineTo(-8, -22 + bob);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -11, -15 + bob, 4.4, 7, blue, 0.2);
    ell(ctx, -16, -4 + bob, 4, 5, blueL, 0.3);

    // Corps bleu et ventre jaune
    ell(ctx, 0, -26 + bob, 17, 17, blue);
    ell(ctx, 4, -24 + bob, 12, 13, yellow);
    ell(ctx, 5, -22 + bob, 9, 9, yellowL);
    ell(ctx, -6, -32 + bob, 12, 10, blueD);
    // Aile bleue et jaune
    ell(ctx, -8, -25 + bob, 10, 9, blueD, 0.35);
    ell(ctx, -10, -21 + bob, 7, 5, yellow, 0.45);

    // Tete
    var hx = 10, hy = -43 + bob + head * 0.4;
    ell(ctx, hx, hy, 13, 12, blue);
    ell(ctx, hx + 2, hy - 5, 10, 5, green, -0.1);
    // Face blanche avec lignes noires
    ell(ctx, hx + 3, hy + 1, 9, 8.4, white);
    ctx.strokeStyle = '#3a3030';
    ctx.lineWidth = 1.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx + 5, hy - 4);
    ctx.lineTo(hx + 9, hy - 1);
    ctx.moveTo(hx + 4, hy - 1);
    ctx.lineTo(hx + 9, hy + 2);
    ctx.moveTo(hx + 3, hy + 2);
    ctx.lineTo(hx + 8, hy + 4);
    ctx.stroke();
    eye(ctx, hx + 4, hy - 1, 2.1);
    ell(ctx, hx + 4.6, hy - 1.8, 0.8, 0.8, '#fff');
    // Grand bec noir
    ctx.fillStyle = '#2f2b2c';
    ctx.beginPath();
    ctx.moveTo(hx + 8, hy - 5);
    ctx.quadraticCurveTo(hx + 20, hy - 8, hx + 23, hy + 1);
    ctx.quadraticCurveTo(hx + 20, hy + 7, hx + 12, hy + 6);
    ctx.lineTo(hx + 8, hy + 2);
    ctx.closePath();
    ctx.fill();
    ell(ctx, hx + 15, hy - 4, 5, 1.4, 'rgba(255,255,255,.18)', 0.2);
  };

  SC.draw.anaconda = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.4) * 1.6 * mood;
    var head = Math.sin(t * 0.85 + 0.4) * 1.6 * mood;
    var tongue = Math.sin(t * 4.0) * 0.5 + 0.5;
    var green = '#5f8f4a', greenD = '#42703a', greenL = '#9fbf6a', belly = '#e8d98a', dark = '#2f4228';

    // Grands anneaux qui emergent de l'eau
    var loop = function (cx, cy, rx, ry, col, w) {
      ctx.strokeStyle = col;
      ctx.lineWidth = w;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0.15, Math.PI * 1.85);
      ctx.stroke();
    };
    loop(-48, -16 + bob, 22, 15, greenD, 16);
    loop(-46, -16 + bob, 22, 15, green, 10);
    loop(-18, -24 + bob, 24, 18, greenD, 17);
    loop(-16, -24 + bob, 24, 18, green, 11);
    // Reflet clair sur les anneaux
    ctx.strokeStyle = 'rgba(225,240,190,.35)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(-18, -26 + bob, 15, 11, 0, Math.PI * 0.9, Math.PI * 1.5);
    ctx.stroke();

    // Grand corps qui mene a la tete
    ctx.strokeStyle = greenD;
    ctx.lineWidth = 25;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-38, -16 + bob);
    ctx.bezierCurveTo(-10, -34 + bob, 18, -8 + bob, 42, -24 + bob);
    ctx.stroke();
    ctx.strokeStyle = green;
    ctx.lineWidth = 18;
    ctx.beginPath();
    ctx.moveTo(-38, -17 + bob);
    ctx.bezierCurveTo(-10, -35 + bob, 18, -9 + bob, 42, -25 + bob);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(225,240,190,.35)';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-28, -24 + bob);
    ctx.bezierCurveTo(-6, -34 + bob, 16, -16 + bob, 36, -28 + bob);
    ctx.stroke();
    // Taches sombres
    var spots = [[-46, -26], [-24, -37], [-6, -26], [12, -18], [28, -30], [-32, -22], [2, -20], [20, -24]];
    for (var i = 0; i < spots.length; i++) {
      ell(ctx, spots[i][0], spots[i][1] + bob, 4.4, 3.4, dark, 0.2);
    }
    // Ventre clair
    ell(ctx, -18, -6 + bob, 32, 4.4, 'rgba(240,230,160,.35)');

    // Tete large et amicale
    var hx = 46, hy = -27 + bob + head;
    ell(ctx, hx, hy, 20, 15, green);
    ell(ctx, hx + 2, hy + 3, 15, 10, greenL);
    ell(ctx, hx + 10, hy + 4, 10, 7, belly);
    ell(ctx, hx + 18, hy + 2, 2.6, 2, '#2f4a24');
    // Yeux dores
    ell(ctx, hx - 2, hy - 6, 4.6, 4.8, '#f2c14a');
    ell(ctx, hx - 1.4, hy - 6, 2.2, 3, '#2b2118');
    ell(ctx, hx - 2.8, hy - 7.6, 0.9, 0.9, '#fff');
    // Sourcils doux
    ctx.strokeStyle = greenD;
    ctx.lineWidth = 2.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx - 8, hy - 12);
    ctx.quadraticCurveTo(hx - 2, hy - 14, hx + 4, hy - 11);
    ctx.stroke();
    // Sourire
    ctx.strokeStyle = '#2f4a24';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(hx + 4, hy + 5);
    ctx.quadraticCurveTo(hx + 12, hy + 10, hx + 21, hy + 3);
    ctx.stroke();
    if (tongue > 0.4) {
      ctx.strokeStyle = '#d9586a';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(hx + 19, hy + 3);
      ctx.lineTo(hx + 30 + tongue * 4, hy + 3);
      ctx.moveTo(hx + 29 + tongue * 3, hy + 3);
      ctx.lineTo(hx + 34 + tongue * 4, hy);
      ctx.stroke();
    }
    // Petites rides d'eau
    ctx.strokeStyle = 'rgba(225,245,240,.4)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-72, 0);
    ctx.quadraticCurveTo(-60, 3, -48, 0);
    ctx.moveTo(-34, 1);
    ctx.quadraticCurveTo(-18, 4, -2, 1);
    ctx.moveTo(14, 0);
    ctx.quadraticCurveTo(28, 3, 44, 0);
    ctx.stroke();
  };

  SC.draw.okapi = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.4) * 1.1 * mood;
    var head = Math.sin(t * 0.85 + 0.4) * 1.6 * mood;
    var ear = Math.sin(t * 2.2) * 0.08 * mood;
    var tail = Math.sin(t * 1.8) * 0.14 * mood;
    var fur = '#5a3a2a', furD = '#422a1e', furL = '#7a5238', stripe = '#e8e2d4', dark = '#2a1c14', tongue = '#8a6ac9';

    // Queue
    ctx.save();
    ctx.translate(-33, -58 + bob);
    ctx.rotate(-0.25 + tail);
    ctx.strokeStyle = furD;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-10, 6, -10, 18);
    ctx.stroke();
    ell(ctx, -10, 21, 3.8, 5.4, dark, 0.2);
    ctx.restore();

    // Pattes fines avec rayures
    var leg = function (x, topY, col) {
      line(ctx, x, topY + bob, x + 1, -18 + bob, col, 8);
      line(ctx, x + 1, -18 + bob, x, -2, col, 7);
      ell(ctx, x, -1, 6, 3, dark);
      // Rayures blanches sur le haut de la patte
      for (var s = 0; s < 3; s++) {
        var sy = topY + 8 + s * 10 + bob;
        ell(ctx, x - 2, sy, 3.4, 2.2, stripe, 0.1);
        ell(ctx, x + 3, sy + 4, 3, 2, stripe, -0.1);
      }
    };
    leg(-24, -44, furD);
    leg(-12, -42, fur);
    leg(16, -44, fur);
    leg(26, -45, furD);

    // Corps chocolat
    ell(ctx, -2, -62 + bob, 37, 21, fur);
    ell(ctx, -4, -57 + bob, 30, 13, furL);
    ell(ctx, 0, -68 + bob, 27, 12, furD);
    // Rayures zebrees sur l'arriere-train
    for (var i = 0; i < 4; i++) {
      var sx = -30 + i * 8;
      ctx.strokeStyle = stripe;
      ctx.lineWidth = 3.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(sx, -78 + bob);
      ctx.quadraticCurveTo(sx - 5, -62 + bob, sx + 1, -44 + bob);
      ctx.stroke();
    }
    // Rayures sur la cuisse
    line(ctx, -20, -44 + bob, -10, -34 + bob, stripe, 3.4);
    line(ctx, -22, -34 + bob, -8, -26 + bob, stripe, 3.4);

    // Long cou
    ctx.strokeStyle = fur;
    ctx.lineWidth = 17;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(22, -72 + bob);
    ctx.quadraticCurveTo(36, -86 + bob, 36, -98 + bob + head * 0.3);
    ctx.stroke();
    ctx.strokeStyle = furL;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(18, -74 + bob);
    ctx.quadraticCurveTo(30, -86 + bob, 30, -96 + bob + head * 0.3);
    ctx.stroke();

    // Tete et grandes oreilles
    var hx = 39, hy = -102 + bob + head * 0.4;
    ell(ctx, hx - 16, hy - 8, 6.4, 11, furD, -0.45 + ear);
    ell(ctx, hx - 16, hy - 8, 3.4, 7, '#d9a8a8', -0.45 + ear);
    ell(ctx, hx + 10, hy - 11, 6.4, 11, fur, 0.3 - ear * 0.5);
    ell(ctx, hx + 10, hy - 11, 3.4, 7, '#d9a8a8', 0.3 - ear * 0.5);
    ell(ctx, hx, hy, 16, 13, fur);
    ell(ctx, hx + 10, hy + 3, 10, 8, furL);
    ell(ctx, hx + 18, hy + 2, 3.4, 2.6, dark);
    eye(ctx, hx + 5, hy - 3, 2.5);
    ell(ctx, hx + 5.6, hy - 3.8, 0.9, 0.9, '#fff');
    ell(ctx, hx + 2, hy + 3, 4, 2.4, 'rgba(220,150,120,.25)');
    // Langue bleutee qui depasse
    ctx.strokeStyle = tongue;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx + 15, hy + 6);
    ctx.quadraticCurveTo(hx + 24, hy + 7, hx + 27, hy + 13 + Math.sin(t * 2) * 2);
    ctx.stroke();
    ell(ctx, hx + 27, hy + 14, 2.8, 2.8, tongue);
  };

  SC.draw.jaguar = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.4) * 1.0 * mood;
    var head = Math.sin(t * 0.8 + 0.4) * 1.4 * mood;
    var tail = Math.sin(t * 1.9) * 0.12 * mood;
    var fur = '#d9a23a', furD = '#b9822a', light = '#f7e9c8', dark = '#2a2118', ring = '#33281c';

    // Queue
    ctx.save();
    ctx.translate(-33, -46 + bob);
    ctx.rotate(-0.45 + tail);
    ctx.strokeStyle = fur;
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-18, -4, -18, -26);
    ctx.stroke();
    for (var r = 0; r < 4; r++) {
      ell(ctx, -9 - r * 3.4, -8 - r * 6, 4.8, 4, ring, 0.4);
    }
    ell(ctx, -18, -29, 4.8, 4.8, dark);
    ctx.restore();

    // Pattes puissantes
    var leg = function (x, col) {
      line(ctx, x, -32 + bob, x + 3, -10 + bob, col, 12);
      line(ctx, x + 3, -9 + bob, x + 1, -2, col, 9);
      ell(ctx, x + 1, -1, 9, 4, col);
    };
    leg(-25, furD);
    leg(-11, fur);
    leg(13, fur);
    leg(27, furD);

    // Corps puissant
    ell(ctx, -3, -50 + bob, 41, 25, fur);
    ell(ctx, -4, -43 + bob, 33, 16, light);
    ell(ctx, -1, -58 + bob, 31, 15, furD);
    ell(ctx, 14, -49 + bob, 22, 19, fur);

    // Rosaces du jaguar
    var rosettes = [[-24, -56], [-12, -48], [0, -58], [10, -42], [-18, -38], [3, -46], [22, -54], [-28, -44], [-2, -34]];
    for (var i = 0; i < rosettes.length; i++) {
      var rx = rosettes[i][0], ry = rosettes[i][1] + bob;
      ell(ctx, rx, ry, 4.6, 3.6, ring, 0.2);
      ell(ctx, rx, ry, 2.8, 2, fur, 0.2);
      ell(ctx, rx - 4.4, ry - 2.4, 1.8, 1.2, dark, 0.4);
      ell(ctx, rx + 4.4, ry + 2.2, 1.8, 1.2, dark, 0.4);
      ell(ctx, rx - 3, ry + 2.8, 1.4, 1, dark, -0.3);
    }

    // Tete
    var hx = 36, hy = -66 + bob + head;
    ell(ctx, hx - 13, hy - 16, 7.4, 8.4, furD, -0.25);
    ell(ctx, hx - 13, hy - 16, 3.8, 4.6, '#e8b0a0', -0.25);
    ell(ctx, hx + 3, hy - 17, 7.4, 8.4, fur, 0.15);
    ell(ctx, hx + 3, hy - 17, 3.8, 4.6, '#e8b0a0', 0.15);
    ell(ctx, hx, hy, 21, 17, fur);
    ell(ctx, hx + 12, hy + 5, 14, 10, light);
    ell(ctx, hx + 25, hy + 3, 4.4, 3.4, dark);
    eye(ctx, hx + 6, hy - 4, 3);
    ell(ctx, hx + 6.6, hy - 4.8, 0.9, 0.9, '#fff');
    ctx.strokeStyle = dark;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx + 1, hy - 10);
    ctx.quadraticCurveTo(hx + 6, hy - 13, hx + 11, hy - 9);
    ctx.stroke();
    ctx.strokeStyle = '#4a3a28';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(hx + 19, hy + 8);
    ctx.quadraticCurveTo(hx + 25, hy + 11, hx + 30, hy + 6);
    ctx.stroke();
    ell(ctx, hx + 3, hy + 3, 4.6, 2.6, 'rgba(220,150,110,.28)');
    // Petites taches sur la tete
    ell(ctx, hx - 4, hy - 10, 2.2, 1.6, dark, 0.2);
    ell(ctx, hx + 9, hy - 10, 2.2, 1.6, dark, -0.2);
    ell(ctx, hx + 2, hy - 13, 1.8, 1.4, dark, 0);
  };
})(window.SC);
