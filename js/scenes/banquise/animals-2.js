(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.puffin = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.9) * 1.0 * mood;
    var head = Math.sin(t * 0.9 + 0.3) * 1.2 * mood;
    var black = '#262b34', blackL = '#3a414e', white = '#f7f7f2', orange = '#f28a2e', yellow = '#f2c14a', blue = '#6f9ac9';

    // Pattes orange
    line(ctx, -4, -8 + bob, -5, -1, orange, 3.2);
    line(ctx, 5, -8 + bob, 6, -1, orange, 3.2);
    ell(ctx, -5, -1, 7, 2.6, orange);
    ell(ctx, 6, -1, 7, 2.6, orange);

    // Corps noir et ventre blanc
    ell(ctx, 0, -28 + bob, 17, 20, black);
    ell(ctx, 3, -26 + bob, 11, 16, white);
    ell(ctx, -6, -34 + bob, 11, 12, blackL);
    // Aile noire pliee
    ell(ctx, -10, -27 + bob, 9, 12, '#1f242c', 0.2);

    // Collier noir
    ctx.strokeStyle = black;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(-8, -41 + bob);
    ctx.quadraticCurveTo(2, -44 + bob, 10, -39 + bob);
    ctx.stroke();

    // Tete
    var hx = 6, hy = -49 + bob + head * 0.4;
    ell(ctx, hx, hy, 13, 12.5, black);
    ell(ctx, hx - 2, hy - 6, 11, 6, blackL, -0.1);
    ell(ctx, hx + 2, hy + 2, 9, 7, white);
    // Joue blanche
    ell(ctx, hx + 2, hy + 2, 8, 7.4, white);
    eye(ctx, hx + 3, hy - 2, 2.3);
    ell(ctx, hx + 3, hy - 4.4, 3.4, 2.4, '#e85a4a', 0.2);
    ell(ctx, hx + 4.2, hy - 2, 0.8, 0.8, '#fff');

    // Grand bec colore
    ctx.fillStyle = orange;
    ctx.beginPath();
    ctx.moveTo(hx + 8, hy - 5);
    ctx.lineTo(hx + 26, hy - 1);
    ctx.lineTo(hx + 9, hy + 4);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = blue;
    ctx.beginPath();
    ctx.moveTo(hx + 8, hy - 4);
    ctx.lineTo(hx + 14, hy - 4.4);
    ctx.lineTo(hx + 13, hy + 0.4);
    ctx.lineTo(hx + 8, hy + 0.4);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = yellow;
    ctx.beginPath();
    ctx.moveTo(hx + 13, hy - 1);
    ctx.lineTo(hx + 25, hy - 1);
    ctx.lineTo(hx + 14, hy + 3);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#d9682a';
    ctx.beginPath();
    ctx.moveTo(hx + 10, hy + 1);
    ctx.lineTo(hx + 24, hy + 0.2);
    ctx.lineTo(hx + 10, hy + 4);
    ctx.closePath();
    ctx.fill();
    ell(ctx, hx + 25, hy - 0.6, 1.8, 1.4, '#f2b441');
  };

  SC.draw.tern = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.8) * 1.0 * mood;
    var white = '#f7f9fb', grey = '#c9d4de', dark = '#2f343c', red = '#d94a3a';

    // Pattes rouges
    line(ctx, -3, -8 + bob, -4, -1, red, 2.2);
    line(ctx, 4, -8 + bob, 5, -1, red, 2.2);
    ell(ctx, -4, -1, 5, 1.8, red);
    ell(ctx, 5, -1, 5, 1.8, red);

    // Queue fourchue
    ctx.fillStyle = grey;
    ctx.beginPath();
    ctx.moveTo(-13, -22 + bob);
    ctx.lineTo(-30, -18 + bob);
    ctx.lineTo(-22, -14 + bob);
    ctx.lineTo(-28, -9 + bob);
    ctx.lineTo(-11, -15 + bob);
    ctx.closePath();
    ctx.fill();

    // Corps blanc, dos gris clair
    ell(ctx, 0, -24 + bob, 18, 14, white);
    ell(ctx, -3, -28 + bob, 14, 10, grey);
    ell(ctx, 5, -21 + bob, 11, 8, '#ffffff');

    // Tete et calotte noire
    var hx = 15, hy = -36 + bob;
    ell(ctx, hx, hy, 11, 10, white);
    ell(ctx, hx - 1, hy - 5, 10, 5.4, dark, -0.1);
    ell(ctx, hx - 4, hy + 2, 4, 3, dark, 0.3);
    eye(ctx, hx + 3, hy - 1, 2.0);
    ell(ctx, hx + 3.5, hy - 1.7, 0.7, 0.7, '#fff');
    // Bec rouge pointu
    ctx.fillStyle = red;
    ctx.beginPath();
    ctx.moveTo(hx + 8, hy - 2);
    ctx.lineTo(hx + 25, hy + 1);
    ctx.lineTo(hx + 8, hy + 3);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#2f2b2a';
    ctx.beginPath();
    ctx.lineTo(hx + 23, hy - 1);
    ctx.lineTo(hx + 26, hy + 1);
    ctx.lineTo(hx + 8, hy - 1);
    ctx.closePath();
    ctx.fill();
    ell(ctx, hx - 2, hy + 5, 3, 1.8, 'rgba(230,150,120,.25)');
  };

  SC.draw.walrus = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.3) * 1.1 * mood;
    var head = Math.sin(t * 0.8 + 0.3) * 1.4 * mood;
    var fur = '#8a6a5a', furD = '#6f5244', furL = '#a88774', light = '#c9aa92', white = '#f7f2e6', dark = '#2f241e';

    // Grand corps dodu
    ell(ctx, -10, -46 + bob, 52, 34, fur);
    ell(ctx, -8, -40 + bob, 43, 24, furD);
    ell(ctx, -14, -58 + bob, 36, 20, furL);
    // Pli de graisse
    ctx.strokeStyle = 'rgba(70,50,40,.35)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-36, -42 + bob);
    ctx.quadraticCurveTo(-10, -32 + bob, 12, -42 + bob);
    ctx.stroke();
    // Nageoires avant
    ell(ctx, 16, -18 + bob, 16, 8, furD, 0.3);
    ell(ctx, 32, -8 + bob, 12, 5, furL, 0.2);
    ell(ctx, -16, -14 + bob, 16, 8, furD, -0.2);
    ell(ctx, -30, -6 + bob, 12, 5, furL, -0.15);

    // Tete massive
    var hx = 32, hy = -58 + bob + head;
    ell(ctx, hx, hy, 26, 23, fur);
    ell(ctx, hx + 4, hy + 2, 21, 18, furL);
    ell(ctx, hx + 12, hy + 6, 16, 12, light);
    // Museau avec coussinets
    ell(ctx, hx + 14, hy + 10, 17, 11, light);
    // Yeux tout petits et mignons
    ell(ctx, hx - 4, hy - 6, 4.6, 4.8, '#f7f2e6');
    ell(ctx, hx + 16, hy - 5, 4.2, 4.4, '#f7f2e6');
    ell(ctx, hx - 4, hy - 6, 2.4, 2.6, dark);
    ell(ctx, hx + 16, hy - 5, 2.2, 2.4, dark);
    ell(ctx, hx - 5, hy - 7, 0.8, 0.8, '#fff');
    ell(ctx, hx + 15, hy - 6, 0.8, 0.8, '#fff');
    // Nez
    ell(ctx, hx + 22, hy + 2, 5, 3.6, '#3f3028');
    // Longues defenses blanches
    ctx.strokeStyle = white;
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx + 10, hy + 13);
    ctx.quadraticCurveTo(hx + 11, hy + 34, hx + 8, hy + 48);
    ctx.moveTo(hx + 22, hy + 13);
    ctx.quadraticCurveTo(hx + 24, hy + 34, hx + 21, hy + 48);
    ctx.stroke();
    ctx.strokeStyle = '#d9d0bc';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(hx + 8, hy + 14);
    ctx.quadraticCurveTo(hx + 9, hy + 34, hx + 7, hy + 46);
    ctx.moveTo(hx + 20, hy + 14);
    ctx.quadraticCurveTo(hx + 22, hy + 34, hx + 20, hy + 46);
    ctx.stroke();
    // Moustaches drues
    ctx.strokeStyle = 'rgba(245,235,220,.55)';
    ctx.lineWidth = 1.4;
    for (var w = 0; w < 6; w++) {
      var wy = hy + 8 + (w % 3) * 3;
      var sx = hx + 16 + w * 2;
      ctx.beginPath();
      ctx.moveTo(sx, wy);
      ctx.lineTo(sx + 8, wy + 4 - (w % 2) * 7);
      ctx.stroke();
    }
    ctx.strokeStyle = '#5a4236';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(hx + 26, hy + 8);
    ctx.quadraticCurveTo(hx + 28, hy + 11, hx + 32, hy + 7);
    ctx.stroke();
  };

  SC.draw.muskox = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.3) * 1.0 * mood;
    var head = Math.sin(t * 0.75 + 0.4) * 1.2 * mood;
    var chew = Math.sin(t * 2.8) * 0.6 * mood;
    var fur = '#4f4038', furD = '#3a2f2a', furL = '#6f5a4a', horn = '#c9b89a', hornD = '#8f7f66', dark = '#221c18';

    // Pattes courtes
    ell(ctx, -26, -10 + bob, 9, 12, furD);
    ell(ctx, -26, -2 + bob, 10, 3.6, dark);
    ell(ctx, -10, -10 + bob, 9, 12, fur);
    ell(ctx, -10, -2 + bob, 10, 3.6, dark);
    ell(ctx, 18, -10 + bob, 9, 12, fur);
    ell(ctx, 18, -2 + bob, 10, 3.6, dark);
    ell(ctx, 30, -10 + bob, 9, 12, furD);
    ell(ctx, 30, -2 + bob, 10, 3.6, dark);

    // Corps massif et longue toison
    ell(ctx, -2, -44 + bob, 42, 28, fur);
    ell(ctx, -2, -38 + bob, 34, 20, furL);
    ell(ctx, -6, -56 + bob, 32, 18, furD);
    // Longue fourrure qui pend
    ctx.strokeStyle = furD;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    for (var f = 0; f < 8; f++) {
      var fx = -30 + f * 8;
      ctx.beginPath();
      ctx.moveTo(fx, -26 + bob);
      ctx.lineTo(fx - 2, -12 + bob + Math.sin(t * 2 + f) * 1.5);
      ctx.stroke();
    }
    // Bosse d'epaule
    ell(ctx, 6, -64 + bob, 22, 14, furD);

    // Tete
    var hx = 30, hy = -52 + bob + head;
    ell(ctx, hx, hy, 19, 16, fur);
    ell(ctx, hx + 2, hy + 2, 15, 12, furL);
    ell(ctx, hx + 10, hy + 8 + chew * 0.3, 11, 8, '#8a7260');
    ell(ctx, hx + 16, hy + 8 + chew * 0.3, 5.4, 4, dark);
    ell(ctx, hx + 18, hy + 7, 1.6, 1.4, '#5a4a3e');
    ell(ctx, hx + 6, hy + 14, 6, 3, furD);
    // Cornes courbees vers le bas puis l'avant
    ctx.strokeStyle = horn;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx - 12, hy - 10);
    ctx.quadraticCurveTo(hx - 24, hy - 4, hx - 26, hy + 12);
    ctx.quadraticCurveTo(hx - 26, hy + 12, hx - 18, hy + 8);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(hx + 8, hy - 12);
    ctx.quadraticCurveTo(hx + 24, hy - 8, hx + 28, hy + 8);
    ctx.quadraticCurveTo(hx + 28, hy + 8, hx + 20, hy + 6);
    ctx.stroke();
    ctx.strokeStyle = hornD;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(hx - 14, hy - 11);
    ctx.quadraticCurveTo(hx - 22, hy - 5, hx - 24, hy + 8);
    ctx.moveTo(hx + 10, hy - 13);
    ctx.quadraticCurveTo(hx + 22, hy - 9, hx + 26, hy + 4);
    ctx.stroke();
    // Toupet sur le front
    ell(ctx, hx + 1, hy - 14, 10, 6, furD);
    eye(ctx, hx + 6, hy - 1, 2.4);
    ell(ctx, hx + 6.6, hy - 1.8, 0.8, 0.8, '#fff');
    ell(ctx, hx + 3, hy + 4, 4, 2.4, 'rgba(220,150,120,.22)');
  };

  SC.draw.beluga = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.5) * 1.2 * mood;
    var head = Math.sin(t * 0.9 + 0.3) * 1.4 * mood;
    var white = '#f2f6f8', shade = '#d3dfe8', light = '#ffffff', dark = '#2f3a44';

    // Grand corps blanc qui emerge
    ell(ctx, -10, -26 + bob, 42, 24, white);
    ell(ctx, -12, -20 + bob, 34, 15, shade);
    ell(ctx, -6, -36 + bob, 30, 14, light);
    // Petit aileron dorsal
    ctx.fillStyle = shade;
    ctx.beginPath();
    ctx.moveTo(-12, -48 + bob);
    ctx.quadraticCurveTo(-4, -62 + bob, 8, -50 + bob);
    ctx.closePath();
    ctx.fill();
    // Nageoire pectorale
    ell(ctx, 8, -8 + bob, 14, 6, shade, 0.45);

    // Tete arrondie (le melon)
    var hx = 30, hy = -34 + bob + head;
    ell(ctx, hx, hy, 21, 19, white);
    ell(ctx, hx - 2, hy - 7, 17, 13, light);
    ell(ctx, hx + 2, hy + 4, 15, 11, '#fbfdff');
    // Sourire permanent
    ctx.strokeStyle = '#5a6a76';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx + 7, hy + 9);
    ctx.quadraticCurveTo(hx + 15, hy + 14, hx + 21, hy + 6);
    ctx.stroke();
    // Oeil
    ell(ctx, hx + 5, hy - 2, 3.4, 3.8, dark);
    ell(ctx, hx + 5.6, hy - 2.8, 1, 1, '#fff');
    ell(ctx, hx + 2, hy + 2, 4.4, 2.6, 'rgba(230,170,180,.2)');
    // Souffle/rides d'eau
    ctx.strokeStyle = 'rgba(235,248,255,.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-52, 0);
    ctx.quadraticCurveTo(-36, 3, -18, 0);
    ctx.moveTo(0, 1);
    ctx.quadraticCurveTo(20, 4, 40, 0);
    ctx.moveTo(46, -1);
    ctx.quadraticCurveTo(56, 1, 68, -2);
    ctx.stroke();
    // Petites gouttes
    ell(ctx, hx + 22, hy - 10, 2.4, 3.6, 'rgba(235,248,255,.7)', 0.4);
    ell(ctx, hx + 26, hy - 16, 1.8, 2.8, 'rgba(235,248,255,.55)', 0.4);
  };
})(window.SC);
