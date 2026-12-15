(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.camel = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.3) * 1.2 * mood;
    var nod = Math.sin(t * 0.8 + 0.4) * 1.6 * mood;
    var tail = Math.sin(t * 1.7) * 0.16 * mood;
    var sand = '#d9a55c', sandD = '#bf8744', sandL = '#e8bd7a';

    // Queue
    ctx.save();
    ctx.translate(-38, -72 + bob);
    ctx.rotate(-0.2 + tail);
    ctx.strokeStyle = sandD;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-10, 6, -12, 20);
    ctx.stroke();
    ell(ctx, -12, 23, 4, 6, '#8a5a30', 0.2);
    ctx.restore();

    // Longues pattes
    var leg = function (x, topY, bendX, col, w) {
      line(ctx, x, topY + bob, bendX, -24 + bob, col, w);
      line(ctx, bendX, -24 + bob, bendX, -8 + bob, col, w * 0.8);
      ell(ctx, bendX, -24 + bob, w * 0.7, w * 0.55, col);
      ell(ctx, bendX, -2, w * 0.95, 3.4, '#6f5538');
      ell(ctx, bendX - 2, -2, w * 0.7, 1.8, '#c9a36a');
    };
    leg(-24, -58, -27, sandD, 8);
    leg(-12, -56, -10, sand, 8);
    leg(16, -58, 19, sand, 8);
    leg(28, -58, 33, sandD, 8);

    // Corps et bosse
    ell(ctx, -4, -78 + bob, 41, 25, sand);
    ell(ctx, -4, -74 + bob, 34, 18, sandL);
    ell(ctx, -10, -102 + bob, 24, 21, sandD);
    ell(ctx, -12, -106 + bob, 18, 16, sand);
    ell(ctx, -10, -114 + bob, 10, 5, 'rgba(255,236,190,.35)', -0.15);
    // Couverture de selle coloree
    ctx.fillStyle = '#c95a3a';
    ctx.beginPath();
    ctx.moveTo(-28, -92 + bob);
    ctx.quadraticCurveTo(-10, -102 + bob, 10, -94 + bob);
    ctx.lineTo(12, -70 + bob);
    ctx.quadraticCurveTo(-8, -64 + bob, -26, -72 + bob);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#f2c14a';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-25, -78 + bob);
    ctx.quadraticCurveTo(-8, -72 + bob, 11, -76 + bob);
    ctx.moveTo(-26, -86 + bob);
    ctx.quadraticCurveTo(-8, -80 + bob, 10, -85 + bob);
    ctx.stroke();
    for (var i = -1; i <= 1; i++) {
      ell(ctx, -6 + i * 8, -84 + bob, 2.4, 2.4, '#f2c14a');
    }
    // Franges
    ctx.strokeStyle = '#f2c14a';
    ctx.lineWidth = 2;
    for (var f = 0; f < 4; f++) {
      ctx.beginPath();
      ctx.moveTo(-22 + f * 8, -71 + bob);
      ctx.lineTo(-23 + f * 8, -65 + bob);
      ctx.stroke();
    }

    // Cou et tete
    ctx.strokeStyle = sand;
    ctx.lineWidth = 20;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(20, -94 + bob);
    ctx.quadraticCurveTo(28, -112 + bob, 34, -124 + bob + nod * 0.4);
    ctx.stroke();
    ctx.strokeStyle = sandD;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(14, -92 + bob);
    ctx.quadraticCurveTo(22, -108 + bob, 29, -122 + bob + nod * 0.4);
    ctx.stroke();

    var hx = 40, hy = -128 + bob + nod * 0.5;
    ell(ctx, hx - 10, hy - 10, 5, 4, sandD, -0.5);
    ell(ctx, hx - 10, hy - 9, 2.5, 2, '#d9b090', -0.5);
    ell(ctx, hx, hy, 16, 12, sand);
    ell(ctx, hx + 12, hy + 2, 11, 9, sandL);
    ell(ctx, hx + 21, hy, 4, 3.2, '#7a5a3a');
    ell(ctx, hx + 2, hy - 5, 7, 4, sandL, -0.2);
    eye(ctx, hx + 5, hy - 3, 2.4);
    ell(ctx, hx + 3, hy + 4, 5, 2.6, 'rgba(225,140,100,.25)');
    ctx.strokeStyle = '#8a6238';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(hx + 16, hy + 6);
    ctx.lineTo(hx + 25, hy + 5);
    ctx.stroke();
  };

  SC.draw.fennec = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.7) * 1.0 * mood;
    var ear = Math.sin(t * 2.1) * 0.06 * mood;
    var tail = Math.sin(t * 1.3) * 0.1 * mood;
    var fur = '#e8c48c', furD = '#c9a066', cream = '#f7e8cc', dark = '#4a3828';

    // Grande queue a bout noir
    ctx.save();
    ctx.translate(-18, -20 + bob);
    ctx.rotate(-0.25 + tail);
    ell(ctx, -16, -2, 19, 9, fur, 0.25);
    ell(ctx, -29, -8, 10, 6, cream, 0.35);
    ell(ctx, -35, -12, 4.6, 4, dark, 0.4);
    ctx.restore();

    // Pattes
    line(ctx, -8, -18 + bob, -9, -4 + bob, furD, 7);
    line(ctx, -9, -3 + bob, -7, -1, '#6f5a44', 4);
    line(ctx, 9, -18 + bob, 10, -4 + bob, fur, 7);
    line(ctx, 10, -3 + bob, 12, -1, '#6f5a44', 4);
    ell(ctx, -3, -3 + bob, 8, 4, furD);

    // Corps
    ell(ctx, 0, -25 + bob, 19, 16, fur);
    ell(ctx, 2, -22 + bob, 13, 10, cream);
    ell(ctx, -5, -30 + bob, 12, 9, furD);

    // Tete et immenses oreilles
    var hx = 15, hy = -42 + bob;
    ell(ctx, hx - 9, hy - 19, 8, 17, fur, -0.25 + ear);
    ell(ctx, hx - 9, hy - 19, 4.4, 12, '#f2c8b8', -0.25 + ear);
    ell(ctx, hx + 1, hy - 20, 8, 17, furD, 0.1 - ear * 0.5);
    ell(ctx, hx + 1, hy - 20, 4.4, 12, '#f2c8b8', 0.1 - ear * 0.5);
    ell(ctx, hx, hy, 14, 12, fur);
    ell(ctx, hx + 9, hy + 4, 8, 5.6, cream);
    ell(ctx, hx + 15, hy + 3, 2.4, 2, dark);
    eye(ctx, hx + 4, hy - 2, 2.6);
    ell(ctx, hx + 4.6, hy - 2.8, 0.9, 0.9, '#fff');
    ell(ctx, hx + 2, hy + 3, 4, 2.4, 'rgba(230,150,120,.25)');
    ctx.strokeStyle = 'rgba(120,90,60,.5)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(hx + 13, hy + 5);
    ctx.lineTo(hx + 24, hy + 3);
    ctx.moveTo(hx + 13, hy + 7);
    ctx.lineTo(hx + 23, hy + 9);
    ctx.stroke();
  };

  SC.draw.jerboa = function (ctx, t, mood) {
    var hop = Math.pow(Math.max(0, Math.sin(t * 2.0 + 0.4)), 4) * 5 * mood;
    var y = -hop;
    var sniff = Math.sin(t * 5) * 1.0 * mood;
    var fur = '#d9a865', furD = '#bd8a48', cream = '#f7e8cc', dark = '#4a3828';

    // Longue queue a touffe
    ctx.strokeStyle = furD;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-14, -16 + y);
    ctx.quadraticCurveTo(-34, -20 + y, -42, -8 + y + Math.sin(t * 1.8) * 3);
    ctx.stroke();
    ell(ctx, -43, -7 + y, 4.6, 6.4, '#f7e8cc', 0.4);
    ell(ctx, -44, -10 + y, 2.4, 3, dark, 0.4);

    // Grandes pattes arriere
    ell(ctx, -9, -14 + y, 13, 12, furD, 0.25);
    ell(ctx, -15, -4 + y, 15, 4.6, furD);
    ell(ctx, -21, -3 + y, 7, 3.4, fur, 0.1);
    // Corps
    ell(ctx, 0, -22 + y, 17, 14, fur);
    ell(ctx, 1, -19 + y, 12, 9, cream);
    ell(ctx, -4, -27 + y, 11, 8, furD);
    // Petites pattes avant
    line(ctx, 11, -19 + y, 14, -11 + y, furD, 3.6);
    ell(ctx, 15, -10 + y, 3.4, 2.4, fur);
    line(ctx, 6, -18 + y, 8, -12 + y, furD, 3.4);
    ell(ctx, 9, -11 + y, 3, 2.2, fur);

    // Tete avec grandes oreilles
    var hx = 14, hy = -37 + y;
    ell(ctx, hx - 8, hy - 13, 5, 12, fur, -0.25);
    ell(ctx, hx - 8, hy - 13, 2.6, 8, '#f2c8b8', -0.25);
    ell(ctx, hx + 2, hy - 14, 5, 12, furD, 0.1);
    ell(ctx, hx + 2, hy - 14, 2.6, 8, '#f2c8b8', 0.1);
    ell(ctx, hx, hy, 12, 10.5, fur);
    ell(ctx, hx + 8, hy + 3 + sniff * 0.3, 6.4, 4.6, cream);
    ell(ctx, hx + 13, hy + 2 + sniff * 0.3, 2, 1.8, dark);
    eye(ctx, hx + 5, hy - 2, 2.6);
    ell(ctx, hx + 5.6, hy - 2.8, 0.9, 0.9, '#fff');
    ell(ctx, hx + 2, hy + 2, 3.4, 2, 'rgba(230,150,120,.25)');
    ctx.strokeStyle = 'rgba(120,90,60,.5)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(hx + 11, hy + 4);
    ctx.lineTo(hx + 21, hy + 2);
    ctx.moveTo(hx + 11, hy + 6);
    ctx.lineTo(hx + 20, hy + 8);
    ctx.stroke();
  };

  SC.draw.scorpion = function (ctx, t, mood) {
    var wag = Math.sin(t * 2.2) * 0.14 * mood;
    var pinch = Math.sin(t * 3.0) * 0.12 * mood;
    var shell = '#c98a4a', shellD = '#a86a32', shellL = '#e8ad6a';

    // Pattes
    ctx.strokeStyle = shellD;
    ctx.lineWidth = 2.8;
    ctx.lineCap = 'round';
    for (var s = -1; s <= 1; s += 2) {
      for (var i = 0; i < 4; i++) {
        var bx = s * 11;
        var by = -10 + i * 3;
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + s * (10 + i * 2), by - 5 + i * 2);
        ctx.lineTo(bx + s * (16 + i * 2), by + 1 + i * 2);
        ctx.stroke();
      }
    }

    // Queue relevee en arc
    ctx.save();
    ctx.translate(10, -18);
    ctx.rotate(-0.1 + wag);
    for (var q = 0; q < 5; q++) {
      var a = q * 0.55;
      var qx = -Math.sin(a) * 16 + q * 1.5;
      var qy = -Math.cos(a) * 16 - 2;
      ell(ctx, qx, qy, 5.4 - q * 0.45, 5.0 - q * 0.4, q % 2 ? shellD : shell);
    }
    ell(ctx, 10, -26, 5.4, 6.4, '#e8ad6a', -0.5);
    ell(ctx, 13, -30, 2.6, 3.6, '#c95a3a', -0.6);
    ctx.restore();

    // Corps segmente
    ell(ctx, 0, -16, 14, 12, shell);
    ell(ctx, 0, -15, 10, 8, shellL);
    ell(ctx, 4, -18, 3, 4, shellD);
    ell(ctx, -3, -20, 3, 4, shellD);
    ell(ctx, -8, -14, 3, 3, shellD);

    // Pinces
    ctx.save();
    ctx.translate(14, -22);
    ctx.rotate(0.3 + pinch);
    ell(ctx, 8, 0, 8, 5, shellD, 0.2);
    ell(ctx, 14, -3, 6, 4, shell, 0.3);
    ell(ctx, 14, 4, 6, 4, shell, -0.2);
    ctx.restore();
    ctx.save();
    ctx.translate(-14, -22);
    ctx.rotate(Math.PI - 0.3 + pinch);
    ell(ctx, 8, 0, 8, 5, shellD, 0.2);
    ell(ctx, 14, -3, 6, 4, shell, 0.3);
    ell(ctx, 14, 4, 6, 4, shell, -0.2);
    ctx.restore();

    // Deux grands yeux mignons
    ell(ctx, -5, -22, 4.6, 4.8, '#f7f4ec');
    ell(ctx, 5, -22, 4.6, 4.8, '#f7f4ec');
    ell(ctx, -4.6, -21.6, 2.2, 2.6, '#2b2118');
    ell(ctx, 5.4, -21.6, 2.2, 2.6, '#2b2118');
    ell(ctx, -5.4, -22.8, 0.9, 0.9, '#fff');
    ell(ctx, 4.6, -22.8, 0.9, 0.9, '#fff');
    ctx.strokeStyle = '#5a3a1e';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(0, -16, 3.4, 0.25, Math.PI - 0.25);
    ctx.stroke();
  };

  SC.draw.tarantula = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.8) * 1.0 * mood;
    var wig = Math.sin(t * 2.6) * 0.12 * mood;
    var fur = '#8a6a48', furD = '#6f5236', furL = '#b08a62';

    // 8 pattes velues
    ctx.strokeStyle = furD;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    for (var side = -1; side <= 1; side += 2) {
      for (var i = 0; i < 4; i++) {
        var ang = (-0.7 + i * 0.46) + wig * (i % 2 ? 1 : -1);
        var bx = side * 12;
        var by = -14 + i * 2;
        var kx = bx + side * (12 + Math.cos(ang) * 8);
        var ky = by - 10 - Math.sin(ang) * 6;
        var ex = kx + side * (8 + i);
        var ey = ky + 12 + i * 1.2;
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.quadraticCurveTo(kx, ky, ex, ey);
        ctx.stroke();
        ell(ctx, kx, ky, 2.2, 2.2, furL);
      }
    }

    // Corps rond velu
    ell(ctx, 0, -18 + bob, 15, 14, fur);
    ell(ctx, 0, -16 + bob, 11, 10, furL);
    ell(ctx, 0, -23 + bob, 9, 7, furD);
    // Petits cheveux
    ctx.strokeStyle = furD;
    ctx.lineWidth = 1.4;
    for (var h = 0; h < 5; h++) {
      ctx.beginPath();
      ctx.moveTo(-8 + h * 4, -28 + bob);
      ctx.lineTo(-10 + h * 4, -33 + bob);
      ctx.stroke();
    }
    // Yeux et sourire
    ell(ctx, -5, -20 + bob, 4.6, 5, '#f7f4ec');
    ell(ctx, 5, -20 + bob, 4.6, 5, '#f7f4ec');
    ell(ctx, -4.6, -19.6 + bob, 2.2, 2.6, '#2b2118');
    ell(ctx, 5.4, -19.6 + bob, 2.2, 2.6, '#2b2118');
    ell(ctx, -5.4, -20.8 + bob, 0.9, 0.9, '#fff');
    ell(ctx, 4.6, -20.8 + bob, 0.9, 0.9, '#fff');
    ctx.strokeStyle = '#3f2c1a';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(0, -14 + bob, 3.4, 0.25, Math.PI - 0.25);
    ctx.stroke();
    // Petites croix orange sur le dos
    ell(ctx, -3, -26 + bob, 2.2, 1.6, '#e8933a', 0.3);
    ell(ctx, 4, -24 + bob, 2, 1.4, '#e8933a', -0.3);
  };
})(window.SC);
