(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.gila = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.3) * 0.8 * mood;
    var tongue = Math.sin(t * 3.8) * 0.5 + 0.5;
    var dark = '#3a3440', darkL = '#55505e', orange = '#f08a4a', pink = '#e8a0a8';

    // Pattes courtes
    ell(ctx, -17, -6 + bob, 9, 5, darkL, -0.2);
    ell(ctx, -19, -1, 8, 3, dark);
    ell(ctx, 14, -6 + bob, 9, 5, darkL, 0.2);
    ell(ctx, 16, -1, 8, 3, dark);

    // Queue epaisse
    ell(ctx, -28, -15 + bob, 17, 11, dark, 0.22);
    ell(ctx, -34, -13 + bob, 11, 8, darkL, 0.25);
    // Perles oranges sur la queue
    ell(ctx, -24, -20 + bob, 3.2, 2.8, orange);
    ell(ctx, -31, -17 + bob, 2.8, 2.4, pink);
    ell(ctx, -36, -13 + bob, 2.4, 2.2, orange);
    ell(ctx, -18, -10 + bob, 2.8, 2.4, pink);

    // Corps trapu
    ell(ctx, 0, -16 + bob, 26, 14, dark);
    ell(ctx, 2, -13 + bob, 20, 9, darkL);
    // Motif perle
    var beads = [[-10, -22, orange], [-2, -24, pink], [7, -22, orange], [13, -16, pink], [-8, -10, pink], [0, -11, orange], [8, -10, pink], [-16, -17, orange], [6, -27, orange], [-4, -17, pink]];
    for (var i = 0; i < beads.length; i++) {
      var b = beads[i];
      ell(ctx, b[0], b[1] + bob, 2.8, 2.4, b[2]);
      ell(ctx, b[0] - 0.7, b[1] - 0.7 + bob, 1, 0.8, 'rgba(255,235,200,.55)');
    }

    // Tete arrondie
    var hx = 24, hy = -16 + bob;
    ell(ctx, hx, hy, 13, 10, dark);
    ell(ctx, hx + 3, hy + 2, 9, 6, darkL);
    ell(ctx, hx + 12, hy + 1, 2.4, 2, '#241c20');
    // Yeux dores
    ell(ctx, hx + 2, hy - 3, 4.4, 4.6, '#f2c14a');
    ell(ctx, hx + 2.6, hy - 3, 2, 2.8, '#2b2118');
    ell(ctx, hx + 1.4, hy - 4.2, 0.9, 0.9, '#fff');
    ctx.strokeStyle = '#20181c';
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx + 5, hy + 5);
    ctx.quadraticCurveTo(hx + 10, hy + 7, hx + 14, hy + 3);
    ctx.stroke();
    if (tongue > 0.35) {
      ctx.strokeStyle = '#e0708a';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(hx + 12, hy + 1);
      ctx.lineTo(hx + 21 + tongue * 4, hy + 1);
      ctx.moveTo(hx + 20 + tongue * 3, hy + 1);
      ctx.lineTo(hx + 24 + tongue * 4, hy - 2);
      ctx.stroke();
    }
  };

  SC.draw.hedgehog = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.8) * 1.0 * mood;
    var sniff = Math.max(0, Math.sin(t * 2.4)) * 0.9 * mood;
    var ear = Math.sin(t * 2.8) * 0.08 * mood;
    var spike = '#6f5a44', spikeD = '#544232', face = '#d9b890', faceL = '#efcfae';

    // Piquants
    var q = [
      [-20, -34, -28, -48], [-14, -40, -17, -57], [-5, -44, -6, -61],
      [4, -45, 6, -62], [12, -42, 18, -57], [18, -36, 28, -48],
      [-18, -26, -33, -34], [-8, -34, -13, -50], [7, -36, 12, -52]
    ];
    ctx.strokeStyle = spikeD;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    for (var i = 0; i < q.length; i++) {
      var s = q[i];
      ctx.beginPath();
      ctx.moveTo(s[0], s[1] + bob);
      ctx.lineTo(s[2], s[3] + bob);
      ctx.stroke();
      ell(ctx, s[2], s[3] + bob, 1.8, 1.8, '#e8cf9a');
    }
    // Corps et ventre
    ell(ctx, -2, -22 + bob, 25, 17, spike);
    ell(ctx, 2, -17 + bob, 18, 10, faceL);
    for (var k = 0; k < 10; k++) {
      var a = Math.PI * 1.02 + k * 0.19;
      ell(ctx, Math.cos(a) * 21, -24 + Math.sin(a) * 15 + bob, 4.6, 7.4, k % 2 ? spike : spikeD, a + Math.PI / 2);
    }

    // Grandes oreilles
    ell(ctx, 8, -42 + bob, 6, 9, face, -0.3 + ear);
    ell(ctx, 8, -42 + bob, 3.4, 6.4, '#e8b8a8', -0.3 + ear);
    ell(ctx, 20, -42 + bob, 6, 9, faceL, 0.2 - ear * 0.5);
    ell(ctx, 20, -42 + bob, 3.4, 6.4, '#e8b8a8', 0.2 - ear * 0.5);

    // Long museau
    var hx = 21, hy = -20 + bob + sniff;
    ell(ctx, hx, hy, 14, 11, face);
    ell(ctx, hx + 9, hy + 3 + sniff * 0.5, 8, 5.6, faceL);
    ell(ctx, hx + 16, hy + 2 + sniff * 0.5, 2.6, 2.2, '#33251a');
    eye(ctx, hx + 3, hy - 3, 2.1);
    ell(ctx, hx + 3.6, hy - 3.8, 0.7, 0.7, '#fff');
    ell(ctx, hx + 1, hy + 3, 3.4, 2.2, 'rgba(230,150,120,.3)');
    ctx.strokeStyle = 'rgba(100,75,50,.5)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(hx + 14, hy + 5);
    ctx.lineTo(hx + 25, hy + 3);
    ctx.moveTo(hx + 14, hy + 7);
    ctx.lineTo(hx + 24, hy + 9);
    ctx.stroke();
    // Petites pattes
    ell(ctx, -10, -4 + bob, 6, 4, face);
    ell(ctx, 6, -4 + bob, 6, 4, faceL);
    ell(ctx, -12, -3 + bob, 3.4, 2.2, '#5a4430');
    ell(ctx, 4, -3 + bob, 3.4, 2.2, '#5a4430');
  };

  SC.draw.caracal = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.4) * 1.0 * mood;
    var head = Math.sin(t * 0.8 + 0.3) * 1.3 * mood;
    var tail = Math.sin(t * 1.8) * 0.12 * mood;
    var tuft = Math.sin(t * 2.2) * 0.08 * mood;
    var fur = '#c98a52', furD = '#a86a3a', light = '#f0d9b0', dark = '#3a2c22';

    // Queue a pointe noire
    ctx.save();
    ctx.translate(-30, -50 + bob);
    ctx.rotate(-0.65 + tail);
    ctx.strokeStyle = furD;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-14, -8, -10, -26);
    ctx.stroke();
    ell(ctx, -9, -31, 5.6, 8, dark, -0.2);
    ctx.restore();

    // Longues pattes
    line(ctx, -22, -34 + bob, -24, -9 + bob, furD, 8);
    line(ctx, -24, -8 + bob, -22, -1, furD, 5.4);
    ell(ctx, -20, -1, 7, 3.4, furD);
    line(ctx, -10, -32 + bob, -9, -8 + bob, fur, 8);
    line(ctx, -9, -7 + bob, -7, -1, fur, 5.4);
    ell(ctx, -5, -1, 7, 3.4, light);
    line(ctx, 12, -33 + bob, 14, -8 + bob, fur, 8);
    line(ctx, 14, -7 + bob, 16, -1, fur, 5.4);
    ell(ctx, 18, -1, 7, 3.4, light);
    line(ctx, 23, -34 + bob, 27, -9 + bob, furD, 8);
    line(ctx, 27, -8 + bob, 29, -1, furD, 5.4);
    ell(ctx, 31, -1, 7, 3.4, furD);

    // Corps elegant
    ell(ctx, -2, -48 + bob, 34, 20, fur);
    ell(ctx, -4, -43 + bob, 27, 13, furD);
    ell(ctx, 0, -54 + bob, 26, 12, light);
    ell(ctx, 12, -48 + bob, 18, 16, fur);

    // Tete et grandes oreilles a pinceaux
    var hx = 29, hy = -62 + bob + head;
    ctx.save();
    ctx.translate(hx - 11, hy - 10);
    ctx.rotate(-0.25 + tuft);
    ell(ctx, 0, -7, 6.4, 11, fur);
    ell(ctx, 0, -7, 3.4, 6.6, '#e8b8a8');
    ell(ctx, 0, -17, 3.2, 7, dark);
    ctx.restore();
    ctx.save();
    ctx.translate(hx + 3, hy - 11);
    ctx.rotate(0.15 - tuft);
    ell(ctx, 0, -7, 6.4, 11, furD);
    ell(ctx, 0, -7, 3.4, 6.6, '#e8b8a8');
    ell(ctx, 0, -17, 3.2, 7, dark);
    ctx.restore();
    ell(ctx, hx, hy, 17, 14, fur);
    ell(ctx, hx + 10, hy + 4, 10, 7.4, light);
    ell(ctx, hx + 20, hy + 3, 3.4, 2.8, dark);
    eye(ctx, hx + 5, hy - 3, 2.6);
    ell(ctx, hx + 5.6, hy - 3.8, 0.9, 0.9, '#fff');
    ell(ctx, hx + 3, hy + 2, 4, 2.4, 'rgba(220,150,110,.25)');
    // Lignes noires du visage
    ctx.strokeStyle = 'rgba(60,40,28,.5)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(hx + 3, hy - 8);
    ctx.lineTo(hx + 7, hy - 5);
    ctx.moveTo(hx + 4, hy + 6);
    ctx.lineTo(hx + 9, hy + 4);
    ctx.moveTo(hx + 14, hy + 7);
    ctx.lineTo(hx + 24, hy + 5);
    ctx.stroke();
  };

  SC.draw.oryx = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.2) * 1.0 * mood;
    var head = Math.sin(t * 0.7 + 0.4) * 1.2 * mood;
    var tail = Math.sin(t * 2.0) * 0.16 * mood;
    var white = '#f2ece0', shade = '#d6cbb8', red = '#b8543a', redD = '#963f2e', dark = '#3a2e28';

    // Queue a touffe noire
    ctx.save();
    ctx.translate(-34, -66 + bob);
    ctx.rotate(-0.2 + tail);
    ctx.strokeStyle = shade;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-8, 8, -8, 20);
    ctx.stroke();
    ell(ctx, -8, 24, 4.4, 7, dark, 0.2);
    ctx.restore();

    // Longues pattes fines
    var leg = function (x, col, w) {
      line(ctx, x, -42 + bob, x + 2, -22 + bob, col, w);
      ell(ctx, x + 2, -22 + bob, w * 0.7, w * 0.6, col);
      line(ctx, x + 2, -22 + bob, x, -1, col, w * 0.78);
      ell(ctx, x, -1, 6, 2.6, '#4a3a2c');
    };
    leg(-22, shade, 7);
    leg(-12, white, 7);
    leg(16, white, 7);
    leg(26, shade, 7);

    // Corps blanc et poitrail roux
    ell(ctx, 0, -68 + bob, 37, 20, white);
    ell(ctx, -2, -63 + bob, 30, 12, shade);
    ell(ctx, 4, -74 + bob, 28, 12, '#fbf8f2');
    ell(ctx, 18, -70 + bob, 20, 17, red);
    ell(ctx, 20, -64 + bob, 15, 11, redD);
    // Fine ligne sombre sur le flanc
    line(ctx, -24, -66 + bob, 2, -62 + bob, '#b8543a', 2.4);

    // Long cou et tete
    ctx.strokeStyle = red;
    ctx.lineWidth = 15;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(24, -76 + bob);
    ctx.quadraticCurveTo(34, -88 + bob, 36, -100 + bob + head * 0.3);
    ctx.stroke();
    ctx.strokeStyle = white;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(21, -78 + bob);
    ctx.quadraticCurveTo(29, -88 + bob, 31, -99 + bob + head * 0.3);
    ctx.stroke();

    // Cornes longues recourbees en arriere
    var horn = function (x, y, dir) {
      ctx.strokeStyle = '#5a4a3c';
      ctx.lineWidth = 4.6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + dir * 2, y - 26, x - dir * 14, y - 50);
      ctx.stroke();
      ctx.strokeStyle = '#8a7660';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, y - 2);
      ctx.quadraticCurveTo(x + dir * 1, y - 26, x - dir * 13, y - 48);
      ctx.stroke();
      // Anneaux
      ctx.strokeStyle = 'rgba(245,235,215,.55)';
      ctx.lineWidth = 1.4;
      for (var i = 1; i <= 5; i++) {
        var k = i / 6;
        var hx = x + dir * 2 * (1 - k) * k * 2 - dir * 14 * k * k;
        var hy = y - 26 * k * 1.4 - 24 * k * k;
        ctx.beginPath();
        ctx.moveTo(hx - 2, hy);
        ctx.lineTo(hx + 2, hy);
        ctx.stroke();
      }
    };
    horn(36, -110 + bob + head * 0.4, -1);
    horn(40, -110 + bob + head * 0.4, 1);

    var hx = 42 + head * 0.3, hy = -104 + bob + head * 0.4;
    ell(ctx, hx - 10, hy - 8, 5, 4, red, -0.5);
    ell(ctx, hx + 8, hy - 9, 5, 4, redD, 0.4);
    ell(ctx, hx, hy, 15, 11.5, white);
    ell(ctx, hx + 3, hy + 2, 11, 8, '#fbf8f2');
    // Masque facial sombre
    ell(ctx, hx + 1, hy - 1, 8, 5, dark, 0.1);
    ell(ctx, hx + 11, hy + 4, 8, 6, '#e8dfd0');
    ell(ctx, hx + 18, hy + 4, 2.8, 2.2, '#2b211a');
    eye(ctx, hx + 5, hy - 3, 2.2);
    ell(ctx, hx + 5.6, hy - 3.8, 0.8, 0.8, '#fff');
    ell(ctx, hx + 2, hy + 6, 4, 2.4, 'rgba(225,150,120,.25)');
  };

  SC.draw.eagleowl = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.3) * 1.0 * mood;
    var tilt = Math.sin(t * 0.65 + 0.4) * 0.06 * mood;
    var blink = Math.max(0, Math.sin(t * 0.45 + 1.3) - 0.92) / 0.08;
    var sand = '#b98a5a', sandD = '#8f6238', cream = '#f0d9b0', dark = '#3a2c20';

    // Serres emplumees
    ell(ctx, -7, -8 + bob, 7, 10, cream);
    ell(ctx, 8, -8 + bob, 7, 10, cream);
    ell(ctx, -7, -1 + bob, 5.6, 2.6, dark);
    ell(ctx, 8, -1 + bob, 5.6, 2.6, dark);

    // Queue
    ell(ctx, -10, -28 + bob, 13, 21, sandD, 0.25);
    // Corps
    ell(ctx, 0, -40 + bob, 24, 27, sand);
    ell(ctx, 5, -36 + bob, 18, 23, cream);
    ell(ctx, -8, -42 + bob, 17, 22, sandD);
    // Motifs du plumage
    var marks = [[-5, -25], [6, -22], [0, -32], [10, -31], [4, -14], [-8, -36], [11, -41], [-2, -45]];
    for (var i = 0; i < marks.length; i++) {
      ell(ctx, marks[i][0], marks[i][1] + bob, 2.4, 1.6, '#7a5230', 0.4);
    }
    // Aile pliee
    ell(ctx, -15, -40 + bob, 10, 21, sandD, 0.1);

    // Tete avec aigrettes
    ctx.save();
    ctx.translate(0, -64 + bob);
    ctx.rotate(tilt);
    ell(ctx, -14, -17, 5.4, 11, sandD, -0.4);
    ell(ctx, 14, -17, 5.4, 11, sandD, 0.4);
    ell(ctx, -14, -18, 2.8, 7, sand, -0.4);
    ell(ctx, 14, -18, 2.8, 7, sand, 0.4);
    ell(ctx, 0, 0, 21, 19, sand);
    ell(ctx, 2, 2, 16, 14, cream);
    ell(ctx, -8, 0, 9, 10, '#f2e2c4');
    ell(ctx, 8, 0, 9, 10, '#f2e2c4');
    // Grands yeux orange
    var eyeH = 1 - blink * 0.82;
    ell(ctx, -7, -1, 5, 5.2 * eyeH, '#f29a3a');
    ell(ctx, 7, -1, 5, 5.2 * eyeH, '#f29a3a');
    ell(ctx, -7, -1, 2.8, 3 * eyeH, '#2b1f14');
    ell(ctx, 7, -1, 2.8, 3 * eyeH, '#2b1f14');
    ell(ctx, -8, -2.2 * eyeH, 1.1, 1.1 * eyeH, '#fff');
    ell(ctx, 6, -2.2 * eyeH, 1.1, 1.1 * eyeH, '#fff');
    // Sourcils
    ctx.strokeStyle = sandD;
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-13, -8);
    ctx.quadraticCurveTo(-7, -11, -2, -8);
    ctx.moveTo(2, -8);
    ctx.quadraticCurveTo(7, -11, 13, -8);
    ctx.stroke();
    // Bec noir
    ctx.fillStyle = '#2f2820';
    ctx.beginPath();
    ctx.moveTo(-3.6, 4);
    ctx.lineTo(0, 12);
    ctx.lineTo(3.6, 4);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };
})(window.SC);
