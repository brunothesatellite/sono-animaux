(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.chameleon = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.5) * 1.2 * mood;
    var sway = Math.sin(t * 1.1) * 0.05 * mood;
    var eyeRoll = Math.sin(t * 1.3) * 2.2 * mood;
    var green = '#6fa85a', greenD = '#548a44', greenL = '#a8c96a', yellow = '#e8c15a';

    // Queue en spirale
    ctx.save();
    ctx.translate(-20, -28 + bob);
    ctx.strokeStyle = green;
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    var px = 4, py = 0;
    ctx.moveTo(px, py);
    for (var i = 1; i <= 26; i++) {
      var ang = i * 0.55;
      var rad = 18 - i * 0.62;
      px = 4 - Math.sin(ang) * rad;
      py = -Math.cos(ang) * rad * 0.9;
      ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.restore();

    // Pattes fines
    line(ctx, -14, -22 + bob, -20, -8 + bob, greenD, 4.5);
    ell(ctx, -22, -4, 6, 3, greenD, 0.2);
    ell(ctx, -26, -2, 3.4, 2.2, greenL);
    line(ctx, 12, -22 + bob, 18, -8 + bob, greenD, 4.5);
    ell(ctx, 20, -4, 6, 3, greenD, -0.2);
    ell(ctx, 24, -2, 3.4, 2.2, greenL);

    // Corps
    ctx.save();
    ctx.rotate(sway);
    ell(ctx, 0, -28 + bob, 26, 14, green);
    ell(ctx, -2, -23 + bob, 21, 8, '#b8d47a');
    ell(ctx, -6, -33 + bob, 17, 8, greenD);
    // Bandes jaunes
    ctx.strokeStyle = 'rgba(232,193,90,.65)';
    ctx.lineWidth = 3;
    for (var s = -1; s <= 1; s++) {
      ctx.beginPath();
      ctx.moveTo(-12 + s * 8, -37 + bob);
      ctx.lineTo(-8 + s * 8, -20 + bob);
      ctx.stroke();
    }
    ell(ctx, -6, -28 + bob, 2.4, 2.4, yellow);
    ell(ctx, 2, -32 + bob, 2, 2, yellow);
    ell(ctx, -12, -24 + bob, 2, 2, yellow);

    // Tete et casque
    var hx = 21, hy = -38 + bob;
    ctx.fillStyle = greenD;
    ctx.beginPath();
    ctx.moveTo(hx - 12, hy - 4);
    ctx.quadraticCurveTo(hx - 4, hy - 22, hx + 8, hy - 14);
    ctx.quadraticCurveTo(hx + 3, hy - 8, hx + 4, hy - 1);
    ctx.closePath();
    ctx.fill();
    ell(ctx, hx, hy, 14, 11, green);
    ell(ctx, hx + 8, hy + 3, 8, 6, greenL);
    ctx.strokeStyle = '#3f6a32';
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx + 2, hy + 7);
    ctx.quadraticCurveTo(hx + 9, hy + 10, hx + 16, hy + 6);
    ctx.stroke();
    ell(ctx, hx + 15, hy + 1, 1.5, 1.2, '#3f6a32');
    // Gros oeil en tourelle
    ell(ctx, hx + 1, hy - 3, 7.4, 7.4, greenD);
    ell(ctx, hx + 1, hy - 3, 5.8, 5.8, '#f2e8c0');
    ell(ctx, hx + 1 + eyeRoll * 0.8, hy - 3, 3, 3.2, '#2b2118');
    ell(ctx, hx - 0.4 + eyeRoll * 0.8, hy - 4.2, 1, 1, '#fff');
    ctx.restore();
  };

  SC.draw.scarab = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.9) * 0.9 * mood;
    var roll = t * 1.3;
    var leg = Math.sin(t * 5) * 0.15 * mood;
    var blue = '#2f5f7a', blueD = '#23485f', blueL = '#5f9ab0';

    // Boule de sable qui roule
    ctx.save();
    ctx.translate(21, -15);
    ctx.rotate(-roll * 0.6);
    ell(ctx, 0, 0, 14, 14, '#e0b46a');
    ell(ctx, -3, -4, 8, 6, 'rgba(255,235,190,.35)', -0.4);
    ctx.strokeStyle = 'rgba(150,105,50,.5)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, 9, 0.2, 2.4);
    ctx.moveTo(-3, 6);
    ctx.quadraticCurveTo(5, 2, 7, -5);
    ctx.stroke();
    ctx.restore();
    ell(ctx, 21, -1, 13, 3, 'rgba(90,55,30,.25)');

    // Pattes
    ctx.strokeStyle = blueD;
    ctx.lineWidth = 2.8;
    ctx.lineCap = 'round';
    for (var s = -1; s <= 1; s += 2) {
      for (var i = 0; i < 3; i++) {
        var bx = -14 + i * 7;
        ctx.beginPath();
        ctx.moveTo(bx, -12 + bob);
        ctx.lineTo(bx + s * 7 + leg * (i % 2 ? 3 : -3), -4 + bob);
        ctx.lineTo(bx + s * (10 + i) + leg * (i % 2 ? 3 : -3), -1);
        ctx.stroke();
        ell(ctx, bx + s * (10 + i) + leg * (i % 2 ? 3 : -3), -1, 2.4, 1.6, blueD);
      }
    }

    // Corps arrondi bleu-vert
    ell(ctx, -10, -16 + bob, 17, 13, blue);
    ell(ctx, -8, -20 + bob, 12, 8, blueL);
    ell(ctx, -12, -10 + bob, 12, 5, blueD);
    // Reflet
    ell(ctx, -13, -21 + bob, 4, 2.2, 'rgba(220,245,255,.5)', -0.3);
    ctx.strokeStyle = 'rgba(20,50,65,.5)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-10, -26 + bob);
    ctx.lineTo(-10, -8 + bob);
    ctx.stroke();

    // Tete et antennes
    ell(ctx, 4, -14 + bob, 8, 7.5, blueD);
    ell(ctx, 5, -14 + bob, 5.4, 5, blue);
    ell(ctx, 9, -16 + bob, 3.4, 3.6, '#f7f4ec');
    ell(ctx, 9.4, -16 + bob, 1.7, 1.9, '#2b2118');
    ell(ctx, 9, -17 + bob, 0.6, 0.6, '#fff');
    ctx.strokeStyle = '#23485f';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(3, -20 + bob);
    ctx.quadraticCurveTo(1, -27 + bob, -2, -28 + bob);
    ctx.moveTo(6, -20 + bob);
    ctx.quadraticCurveTo(7, -26 + bob, 10, -28 + bob);
    ctx.stroke();
    ell(ctx, -2, -28 + bob, 1.8, 1.8, '#23485f');
    ell(ctx, 10, -28 + bob, 1.8, 1.8, '#23485f');
  };

  SC.draw.uromastyx = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.4) * 0.9 * mood;
    var tail = Math.sin(t * 1.8) * 0.12 * mood;
    var olive = '#9a9a45', oliveD = '#7a7a34', oliveL = '#c9be6a', orange = '#e8a23a';

    // Queue epineuse
    ctx.save();
    ctx.translate(-26, -24 + bob);
    ctx.rotate(-0.15 + tail);
    for (var i = 0; i < 8; i++) {
      var k = i / 7;
      var tx = -i * 4.6;
      var ty = i * 1.8 - k * 4;
      ell(ctx, tx, ty, 8 - k * 5.5, 6.5 - k * 4.4, i % 2 ? oliveD : olive);
      // Epines
      ctx.strokeStyle = '#5f5a28';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(tx - 2, ty - 4 + k * 3);
      ctx.lineTo(tx - 4, ty - 8 + k * 5);
      ctx.moveTo(tx - 2, ty + 4 - k * 3);
      ctx.lineTo(tx - 4, ty + 8 - k * 5);
      ctx.stroke();
    }
    ctx.restore();

    // Pattes courtes
    ell(ctx, -17, -8 + bob, 7, 9, oliveD, -0.2);
    ell(ctx, -18, -2 + bob, 9, 3.4, '#6f6a2e');
    ell(ctx, 16, -8 + bob, 7, 9, olive, 0.2);
    ell(ctx, 18, -2 + bob, 9, 3.4, '#6f6a2e');

    // Corps dodu
    ell(ctx, 0, -25 + bob, 31, 16, olive);
    ell(ctx, 0, -20 + bob, 25, 9, oliveL);
    ell(ctx, -4, -31 + bob, 23, 10, oliveD);
    // Bandes plus sombres
    ctx.strokeStyle = 'rgba(90,85,35,.45)';
    ctx.lineWidth = 3;
    for (var b = -1; b <= 1; b++) {
      ctx.beginPath();
      ctx.moveTo(-12 + b * 9, -37 + bob);
      ctx.quadraticCurveTo(-16 + b * 9, -25 + bob, -12 + b * 9, -13 + bob);
      ctx.stroke();
    }
    ell(ctx, 2, -28 + bob, 2.2, 2.2, '#5f5a28');
    ell(ctx, -6, -25 + bob, 2, 2, '#5f5a28');

    // Tete arrondie
    var hx = 29, hy = -29 + bob;
    ell(ctx, hx, hy, 14, 11, olive);
    ell(ctx, hx + 6, hy + 3, 9, 7, oliveL);
    ell(ctx, hx + 12, hy + 3, 2, 1.5, '#4a4424');
    // Gorge orange
    ell(ctx, hx - 2, hy + 8, 9, 4, orange, 0.1);
    eye(ctx, hx + 4, hy - 2, 2.3);
    ell(ctx, hx + 2, hy + 3, 4, 2.4, 'rgba(220,140,90,.25)');
    ctx.strokeStyle = '#4f4a24';
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx + 4, hy + 7);
    ctx.quadraticCurveTo(hx + 9, hy + 9, hx + 13, hy + 5);
    ctx.stroke();
  };

  SC.draw.dtortoise = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.1) * 0.8 * mood;
    var peek = (0.6 + 0.4 * Math.sin(t * 0.7 + 0.4)) * mood;
    var shell = '#b98552', shellD = '#8f6238', shellL = '#d9a872', skin = '#8a8a5a';

    // Pattes epaisses
    ell(ctx, -18, -10 + bob, 10, 12, '#8a7a52');
    ell(ctx, -18, -2, 11, 4.6, '#6f6240');
    ell(ctx, 16, -10 + bob, 10, 12, '#8f7f56');
    ell(ctx, 16, -2, 11, 4.6, '#6f6240');
    ell(ctx, 0, -6 + bob, 8, 6, '#7f7048');
    ell(ctx, 0, -2, 9, 3.6, '#6f6240');

    // Tete qui sort
    var hx = 24 + peek * 10, hy = -27 + bob;
    ctx.strokeStyle = skin;
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(14, -23 + bob);
    ctx.lineTo(hx - 3, hy + 1);
    ctx.stroke();
    ell(ctx, hx, hy, 9.5, 7.5, skin);
    ell(ctx, hx + 6, hy + 1, 5.4, 4, '#a8a86e');
    ell(ctx, hx + 10, hy, 1.4, 1.2, '#3f3a24');
    eye(ctx, hx + 2, hy - 2, 1.9);
    // Petites ecailles sur le cou
    ell(ctx, hx - 6, hy - 3, 1.6, 1.2, '#6f7048');
    ell(ctx, hx - 8, hy + 2, 1.4, 1.1, '#6f7048');

    // Carapace haute
    ctx.fillStyle = shellD;
    ctx.beginPath();
    ctx.moveTo(-33, -14 + bob);
    ctx.quadraticCurveTo(-30, -48 + bob, 0, -52 + bob);
    ctx.quadraticCurveTo(30, -48 + bob, 33, -14 + bob);
    ctx.quadraticCurveTo(0, -6 + bob, -33, -14 + bob);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = shell;
    ctx.beginPath();
    ctx.moveTo(-29, -18 + bob);
    ctx.quadraticCurveTo(-24, -44 + bob, 0, -48 + bob);
    ctx.quadraticCurveTo(24, -44 + bob, 29, -18 + bob);
    ctx.quadraticCurveTo(0, -10 + bob, -29, -18 + bob);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -6, -36 + bob, 16, 9, shellL, 0.1);
    // Ecailles
    ctx.strokeStyle = 'rgba(100,66,35,.6)';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-12, -46 + bob);
    ctx.lineTo(-10, -32 + bob);
    ctx.lineTo(-20, -22 + bob);
    ctx.moveTo(0, -48 + bob);
    ctx.lineTo(2, -34 + bob);
    ctx.lineTo(14, -24 + bob);
    ctx.moveTo(12, -46 + bob);
    ctx.lineTo(12, -32 + bob);
    ctx.moveTo(-10, -32 + bob);
    ctx.lineTo(10, -32 + bob);
    ctx.stroke();
    // Petit cactus imaginaire? Non : reflet de soleil
    ell(ctx, -14, -40 + bob, 5, 2.4, 'rgba(255,236,190,.35)', -0.3);
  };

  SC.draw.hornedviper = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.6) * 0.8 * mood;
    var tongue = Math.sin(t * 4.2) * 0.5 + 0.5;
    var sand = '#e0bd82', sandD = '#bf955a', sandL = '#f2d9a8';

    // Corps en S sur le sable
    ctx.strokeStyle = sandD;
    ctx.lineWidth = 13;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-34, -10);
    ctx.bezierCurveTo(-24, -26, -10, -4, 2, -14);
    ctx.bezierCurveTo(12, -22, 16, -18, 22, -16 + bob);
    ctx.stroke();
    ctx.strokeStyle = sand;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(-34, -10);
    ctx.bezierCurveTo(-24, -26, -10, -4, 2, -14);
    ctx.bezierCurveTo(12, -22, 16, -18, 22, -16 + bob);
    ctx.stroke();
    // Taches en losange
    var spots = [[-25, -16], [-14, -12], [-2, -13], [8, -18]];
    for (var i = 0; i < spots.length; i++) {
      ctx.save();
      ctx.translate(spots[i][0], spots[i][1]);
      ctx.rotate(0.78);
      ell(ctx, 0, 0, 3.4, 3.4, '#9a7444');
      ctx.restore();
    }
    // Queue fine
    ctx.strokeStyle = sandD;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-34, -10);
    ctx.quadraticCurveTo(-42, -6, -44, -12);
    ctx.stroke();

    // Tete triangulaire
    var hx = 26, hy = -18 + bob;
    ell(ctx, hx, hy, 14, 10, sand);
    ell(ctx, hx + 2, hy + 2, 11, 7, sandL);
    ell(ctx, hx + 12, hy, 3, 2.2, '#3f3124');
    // Cornes
    ell(ctx, hx - 3, hy - 11, 3.4, 5.4, sandD, -0.2);
    ell(ctx, hx + 7, hy - 11, 3.4, 5.4, sandD, 0.2);
    ell(ctx, hx - 3, hy - 12, 1.8, 3, sandL, -0.2);
    ell(ctx, hx + 7, hy - 12, 1.8, 3, sandL, 0.2);
    // Yeux dores
    ell(ctx, hx + 1, hy - 3, 4.4, 4.6, '#f2c14a');
    ell(ctx, hx + 1.6, hy - 3, 2.1, 3, '#2b2118');
    ell(ctx, hx + 0.4, hy - 4.4, 0.9, 0.9, '#fff');
    // Sourire
    ctx.strokeStyle = '#5a4430';
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx + 5, hy + 5);
    ctx.quadraticCurveTo(hx + 11, hy + 8, hx + 16, hy + 3);
    ctx.stroke();
    // Langue qui sort un peu
    if (tongue > 0.35) {
      ctx.strokeStyle = '#d9586a';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(hx + 14, hy + 2);
      ctx.lineTo(hx + 22 + tongue * 4, hy + 1);
      ctx.moveTo(hx + 21 + tongue * 3, hy + 1);
      ctx.lineTo(hx + 25 + tongue * 4, hy - 2);
      ctx.stroke();
    }
  };
})(window.SC);
