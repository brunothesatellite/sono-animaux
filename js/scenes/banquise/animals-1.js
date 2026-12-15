(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.penguin = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.6) * 1.1 * mood;
    var waddle = Math.sin(t * 1.6) * 0.04 * mood;
    var flap = Math.sin(t * 1.6 + 0.8) * 0.14 * mood;
    var black = '#252b36', blackL = '#3a4352', white = '#f7f8f4', yellow = '#f2c14a', orange = '#e8933a';

    ctx.save();
    ctx.rotate(waddle);
    // Pieds
    ell(ctx, -10, -2, 10, 3.8, '#3a3a40');
    ell(ctx, 11, -2, 10, 3.8, '#3a3a40');

    // Corps haut et ventre blanc
    ell(ctx, 0, -46 + bob, 23, 42, black);
    ell(ctx, 3, -42 + bob, 17, 33, white);
    ell(ctx, 4, -30 + bob, 14, 21, '#fbfcf8');
    // Tache jaune du cou qui descend
    ell(ctx, -9, -66 + bob, 7, 16, yellow, 0.25);
    ell(ctx, 12, -66 + bob, 7, 15, '#f7d977', -0.25);
    ell(ctx, 2, -56 + bob, 13, 8, '#f7e6a8');

    // Tete noire
    ell(ctx, 0, -88 + bob, 17, 16, black);
    ell(ctx, 3, -88 + bob, 13, 13, blackL);
    // Joues jaunes/orange
    ell(ctx, -12, -84 + bob, 5.4, 8, orange, 0.2);
    ell(ctx, 12, -84 + bob, 5.4, 8, '#f2a03a', -0.2);
    ell(ctx, 2, -80 + bob, 10, 5, yellow);
    // Bec long orange et rose
    ctx.fillStyle = '#2f323a';
    ctx.beginPath();
    ctx.moveTo(10, -92 + bob);
    ctx.lineTo(30, -86 + bob);
    ctx.lineTo(11, -82 + bob);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = orange;
    ctx.beginPath();
    ctx.moveTo(12, -90 + bob);
    ctx.lineTo(28, -86 + bob);
    ctx.lineTo(12, -84 + bob);
    ctx.closePath();
    ctx.fill();
    ell(ctx, 18, -86 + bob, 4, 1.4, '#e88a9a', 0.1);
    eye(ctx, 5, -91 + bob, 2.2);
    ell(ctx, 5.6, -91.8 + bob, 0.8, 0.8, '#fff');

    // Ailerons
    ell(ctx, -25, -48 + bob, 7.4, 22, black, 0.14 + flap);
    ell(ctx, 25, -48 + bob, 7.4, 22, black, -0.14 - flap);
    ell(ctx, -25, -40 + bob, 3, 8, '#4a5464', 0.14 + flap);
    // Reflet sur le ventre
    ell(ctx, 8, -52 + bob, 3, 14, 'rgba(255,255,255,.55)', 0.1);
    ctx.restore();
  };

  SC.draw.adelie = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.2) * 0.8 * mood;
    var flip = Math.sin(t * 2.8) * 0.12 * mood;
    var black = '#252b36', white = '#f7f8f4', orange = '#e8933a';

    // Pose sur le ventre, en glissade
    ctx.save();
    ctx.translate(0, -12 + bob);
    // Corps allonge
    ell(ctx, -2, -8, 27, 14, black);
    ell(ctx, 0, -4, 23, 10, white);
    ell(ctx, -4, -12, 21, 8, '#323a48');
    // Tete relevee
    var hx = 22, hy = -18;
    ell(ctx, hx, hy, 12.5, 11.5, black);
    ell(ctx, hx + 2, hy + 2, 9, 8, white);
    ell(ctx, hx - 2, hy - 5, 4.4, 3.2, black);
    // Oeil entoure de blanc
    ell(ctx, hx + 3, hy - 2, 4.4, 4.6, white);
    ell(ctx, hx + 3.4, hy - 2, 2.2, 2.5, '#1f2228');
    ell(ctx, hx + 2.6, hy - 3, 0.8, 0.8, '#fff');
    // Petit bec
    ctx.fillStyle = '#2f3238';
    ctx.beginPath();
    ctx.moveTo(hx + 9, hy - 2);
    ctx.lineTo(hx + 21, hy);
    ctx.lineTo(hx + 9, hy + 3);
    ctx.closePath();
    ctx.fill();
    ell(ctx, hx + 13, hy + 0.4, 3.4, 1.2, orange, 0.1);
    // Ailerons etendus
    ell(ctx, -18, -8, 14, 5, black, 0.35 + flip);
    ell(ctx, 4, -2, 13, 4.6, black, -0.2 - flip);
    // Pattes orange relevees derriere
    line(ctx, -24, -4, -34, -8, orange, 3.4);
    line(ctx, -34, -8, -37, -3, orange, 2.6);
    line(ctx, -34, -8, -38, -12, orange, 2.6);
    line(ctx, -20, -8, -29, -15, orange, 3.2);
    line(ctx, -29, -15, -34, -12, orange, 2.6);
    line(ctx, -29, -15, -30, -20, orange, 2.6);
    // Brins de neige
    ell(ctx, -10, 0, 16, 2.6, 'rgba(240,248,255,.6)');
    ctx.restore();
  };

  SC.draw.harpseal = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.6) * 1.0 * mood;
    var head = Math.sin(t * 0.9 + 0.4) * 1.2 * mood;
    var grey = '#9aa6b2', greyD = '#7a8794', light = '#f2eee4', dark = '#2f343c';

    // Corps flottant
    ell(ctx, -6, -25 + bob, 38, 20, grey);
    ell(ctx, -4, -20 + bob, 31, 12, light);
    ell(ctx, -10, -32 + bob, 25, 11, greyD);
    // Marque en harpe sombre sur le dos
    ctx.strokeStyle = '#4a5664';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-24, -34 + bob);
    ctx.quadraticCurveTo(-8, -44 + bob, 6, -30 + bob);
    ctx.quadraticCurveTo(-10, -20 + bob, -28, -14 + bob);
    ctx.stroke();
    ell(ctx, -30, -13 + bob, 13, 5, greyD, 0.3);
    // Petites rides
    ctx.strokeStyle = 'rgba(235,248,255,.5)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-46, -2);
    ctx.quadraticCurveTo(-30, 2, -14, -1);
    ctx.moveTo(2, 0);
    ctx.quadraticCurveTo(20, 3, 38, -1);
    ctx.stroke();

    // Tete claire
    var hx = 28, hy = -36 + bob + head;
    ell(ctx, hx, hy, 18, 15, '#b8c2cc');
    ell(ctx, hx + 2, hy + 2, 14, 11, light);
    ell(ctx, hx + 11, hy + 4, 9, 7, '#fbf8f2');
    ell(ctx, hx + 18, hy + 3, 3.6, 3, dark);
    eye(ctx, hx + 5, hy - 3, 3);
    ell(ctx, hx + 5.6, hy - 3.8, 0.9, 0.9, '#fff');
    ell(ctx, hx + 3, hy + 5, 4, 2.4, 'rgba(220,170,170,.25)');
    // Moustaches
    ctx.strokeStyle = 'rgba(80,95,110,.55)';
    ctx.lineWidth = 1.2;
    for (var w = 0; w < 4; w++) {
      var wy = hy + 4 + w * 2;
      ctx.beginPath();
      ctx.moveTo(hx + 15, wy);
      ctx.lineTo(hx + 29, wy - 4 + w * 2.6);
      ctx.stroke();
    }
    ctx.strokeStyle = '#34506a';
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx + 7, hy + 8);
    ctx.quadraticCurveTo(hx + 12, hy + 11, hx + 17, hy + 7);
    ctx.stroke();
  };

  SC.draw.sealpup = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.0) * 0.9 * mood;
    var head = Math.sin(t * 1.1 + 0.3) * 1.2 * mood;
    var white = '#f7f9fb', shade = '#dce6f0', dark = '#2f343c';

    // Corps dodu
    ell(ctx, -4, -18 + bob, 24, 17, white);
    ell(ctx, -4, -13 + bob, 19, 10, shade);
    ell(ctx, -22, -8 + bob, 9, 5, shade, -0.3);
    // Petites nageoires
    ell(ctx, -16, -6 + bob, 9, 4.4, shade, 0.25);
    ell(ctx, 12, -5 + bob, 8, 4, white, -0.2);
    // Tete ronde
    var hx = 18, hy = -30 + bob + head;
    ell(ctx, hx, hy, 16, 14, white);
    ell(ctx, hx + 3, hy + 2, 12, 10, '#fbfdff');
    ell(ctx, hx + 12, hy + 4, 7, 5.4, shade);
    ell(ctx, hx + 17, hy + 3, 3, 2.6, dark);
    ell(ctx, hx + 18, hy + 2.4, 1, 0.8, 'rgba(255,255,255,.6)');
    // Gros yeux noirs
    ell(ctx, hx + 2, hy - 3, 4.4, 4.8, dark);
    ell(ctx, hx + 2.6, hy - 3.8, 1.5, 1.5, '#fff');
    ell(ctx, hx - 7, hy - 3, 3.4, 3.8, dark);
    ell(ctx, hx - 6.5, hy - 3.8, 1.1, 1.1, '#fff');
    ell(ctx, hx + 2, hy + 6, 3.4, 2, 'rgba(230,160,170,.25)');
    // Moustaches
    ctx.strokeStyle = 'rgba(120,140,160,.5)';
    ctx.lineWidth = 1;
    for (var w = 0; w < 3; w++) {
      ctx.beginPath();
      ctx.moveTo(hx + 13, hy + 5 + w * 1.4);
      ctx.lineTo(hx + 25, hy + 2 + w * 3);
      ctx.stroke();
    }
    ctx.strokeStyle = '#5a6a7a';
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(hx + 8, hy + 7, 3.4, 0.3, Math.PI - 0.3);
    ctx.stroke();
  };

  SC.draw.lemming = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.4) * 0.8 * mood;
    var sniff = Math.sin(t * 5) * 0.9 * mood;
    var fur = '#9a7a52', furD = '#7a5c3a', light = '#e8d4b0', dark = '#2f251c';

    // Petite queue
    ell(ctx, -14, -10 + bob, 4, 2.4, furD, 0.2);
    // Pattes minuscules
    ell(ctx, -8, -3 + bob, 5, 3, furD);
    ell(ctx, 7, -3 + bob, 5, 3, fur);
    ell(ctx, -9, -1, 4, 1.8, dark);
    ell(ctx, 8, -1, 4, 1.8, dark);

    // Corps tout rond
    ell(ctx, 0, -15 + bob, 16, 13, fur);
    ell(ctx, 0, -12 + bob, 12, 8, light);
    ell(ctx, -4, -21 + bob, 11, 8, furD);
    // Tete ronde
    var hx = 11, hy = -22 + bob + sniff * 0.3;
    ell(ctx, hx - 8, hy - 8, 3.6, 4.4, furD, -0.2);
    ell(ctx, hx - 8, hy - 8, 1.8, 2.6, '#e8b0a0', -0.2);
    ell(ctx, hx + 1, hy - 10, 3.6, 4.4, fur, 0.15);
    ell(ctx, hx + 1, hy - 10, 1.8, 2.6, '#e8b0a0', 0.15);
    ell(ctx, hx, hy, 11, 10, fur);
    ell(ctx, hx + 7, hy + 3 + sniff * 0.3, 6, 4.4, light);
    ell(ctx, hx + 12, hy + 2 + sniff * 0.3, 2.2, 1.8, dark);
    eye(ctx, hx + 3, hy - 2, 2.1);
    ell(ctx, hx + 3.5, hy - 2.7, 0.7, 0.7, '#fff');
    ell(ctx, hx + 3, hy + 2, 2.6, 1.6, 'rgba(230,150,120,.3)');
    // Moustaches
    ctx.strokeStyle = 'rgba(90,70,50,.5)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(hx + 10, hy + 4);
    ctx.lineTo(hx + 19, hy + 3);
    ctx.moveTo(hx + 10, hy + 5);
    ctx.lineTo(hx + 18, hy + 8);
    ctx.stroke();
  };
})(window.SC);
