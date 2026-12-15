(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.xfox = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.6) * 1.0 * mood;
    var head = Math.sin(t * 0.9 + 0.4) * 1.4 * mood;
    var tail = Math.sin(t * 1.2 + 0.7) * 0.08 * mood;
    var white = '#eef1f4', shade = '#c9d3e0', light = '#f9fbfc';

    // Grande queue touffue
    ctx.save();
    ctx.translate(-28, -36 + bob);
    ctx.rotate(tail);
    ell(ctx, -18, -6, 23, 15, white, 0.25);
    ell(ctx, -32, -15, 15, 12, light, 0.5);
    ell(ctx, -38, -22, 9, 8, shade, 0.5);
    ell(ctx, -10, 0, 14, 9, shade, 0.2);
    ctx.restore();

    // Pattes
    line(ctx, -21, -24 + bob, -23, -4 + bob, shade, 7);
    line(ctx, -23, -3 + bob, -21, -1, '#3b3f4a', 4.5);
    line(ctx, -10, -22 + bob, -10, -3 + bob, white, 7);
    line(ctx, -10, -2 + bob, -8, 0, '#3b3f4a', 4.5);
    line(ctx, 12, -23 + bob, 14, -4 + bob, white, 7);
    line(ctx, 14, -3 + bob, 16, -1, '#3b3f4a', 4.5);
    line(ctx, 23, -24 + bob, 26, -4 + bob, shade, 7);
    line(ctx, 26, -3 + bob, 28, -1, '#3b3f4a', 4.5);

    // Corps
    ell(ctx, -2, -38 + bob, 34, 21, white);
    ell(ctx, -4, -32 + bob, 28, 13, shade);
    ell(ctx, 0, -44 + bob, 26, 13, light);
    ell(ctx, 12, -36 + bob, 17, 15, light);

    // Tete
    var hx = 28, hy = -54 + bob + head;
    ell(ctx, hx - 12, hy - 12, 6, 8, white, -0.3);
    ell(ctx, hx - 12, hy - 12, 3, 4.6, '#d9a8b0', -0.3);
    ell(ctx, hx - 12, hy - 19, 3.4, 3.2, '#8a95a8', -0.3);
    ell(ctx, hx + 2, hy - 13, 6, 8, shade, 0.2);
    ell(ctx, hx + 2, hy - 13, 3, 4.6, '#d9a8b0', 0.2);
    ell(ctx, hx + 2, hy - 20, 3.4, 3.2, '#8a95a8', 0.2);
    ell(ctx, hx, hy, 17, 14, white);
    ell(ctx, hx + 10, hy + 4, 11, 7.5, light);
    ell(ctx, hx + 20, hy + 3, 3.4, 2.8, '#2f333d');
    eye(ctx, hx + 5, hy - 3, 2.3);
    ell(ctx, hx + 5, hy - 3.8, 0.8, 0.8, '#fff');
    ell(ctx, hx + 3, hy + 2, 4, 2.4, 'rgba(190,160,190,.2)');
    // Moustaches
    ctx.strokeStyle = 'rgba(140,155,175,.5)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(hx + 16, hy + 5);
    ctx.lineTo(hx + 28, hy + 3);
    ctx.moveTo(hx + 16, hy + 7);
    ctx.lineTo(hx + 27, hy + 9);
    ctx.stroke();
  };

  SC.draw.xermine = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.1) * 0.9 * mood;
    var sniff = Math.sin(t * 5.5) * 1.1 * mood;
    var tailWag = Math.sin(t * 1.6 + 0.5) * 0.1 * mood;
    var white = '#f4f6f8', shade = '#d3dae4';

    // Longue queue fine a bout noir
    ctx.save();
    ctx.translate(-24, -15 + bob);
    ctx.rotate(-0.25 + tailWag);
    ctx.strokeStyle = white;
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-14, -6, -22, -18);
    ctx.stroke();
    ctx.strokeStyle = '#2f3138';
    ell(ctx, -23, -19, 3.6, 4, '#2f3138', -0.5);
    ctx.restore();

    // Pattes courtes
    ell(ctx, -14, -4 + bob, 6, 4, white);
    ell(ctx, 4, -4 + bob, 6, 4, white);
    ell(ctx, 16, -4 + bob, 6, 4, shade);
    ell(ctx, -18, -3 + bob, 4, 2.4, '#3b3f4a');
    ell(ctx, 0, -3 + bob, 4, 2.4, '#3b3f4a');
    ell(ctx, 13, -3 + bob, 4, 2.4, '#3b3f4a');

    // Corps allonge
    ell(ctx, -2, -15 + bob, 29, 11.5, white);
    ell(ctx, -2, -11 + bob, 25, 6, shade);
    ell(ctx, 4, -18 + bob, 20, 7, '#ffffff');

    // Tete
    var hx = 24, hy = -24 + bob + sniff * 0.3;
    ell(ctx, hx - 9, hy - 8, 4, 5, shade, -0.2);
    ell(ctx, hx - 3, hy - 9, 4, 5, white, 0.15);
    ell(ctx, hx, hy, 12, 10, white);
    ell(ctx, hx + 8, hy + 3 + sniff * 0.4, 6, 4.5, '#ffffff');
    ell(ctx, hx + 13, hy + 2 + sniff * 0.4, 2.2, 1.8, '#c98f9a');
    eye(ctx, hx + 4, hy - 2, 2.1);
    ell(ctx, hx + 4, hy - 2.6, 0.7, 0.7, '#fff');
    ell(ctx, hx + 2, hy + 2, 3.4, 2.2, 'rgba(220,170,180,.22)');
  };

  SC.draw.xpenguin = function (ctx, t, mood) {
    var waddle = Math.sin(t * 2.2) * 0.06 * mood;
    var bob = Math.sin(t * 2.2 + 0.5) * 1.2 * mood;
    var flap = Math.sin(t * 2.2 + 1) * 0.18 * mood;

    ctx.save();
    ctx.rotate(waddle);

    // Pieds oranges
    ell(ctx, -9, -2, 9, 3.4, '#e8943a');
    ell(ctx, 10, -2, 9, 3.4, '#e8943a');
    ell(ctx, -9, -1, 6, 1.6, '#f6b04c');
    ell(ctx, 10, -1, 6, 1.6, '#f6b04c');

    // Corps noir
    ell(ctx, 0, -38 + bob, 23, 32, '#2b303b');
    ell(ctx, 2, -34 + bob, 16, 25, '#f5f7fa');
    ell(ctx, 0, -26 + bob, 13, 16, '#ffffff');
    // Tete
    ell(ctx, 4, -74 + bob, 16, 15, '#2b303b');
    ell(ctx, 1, -68 + bob, 11, 10, '#f5f7fa');
    ell(ctx, 2, -82 + bob, 2.6, 2.6, '#3f4756');
    // Bec orange
    ctx.fillStyle = '#e8943a';
    ctx.beginPath();
    ctx.moveTo(17, -72 + bob);
    ctx.lineTo(30, -69 + bob);
    ctx.lineTo(17, -66 + bob);
    ctx.closePath();
    ctx.fill();
    eye(ctx, 12, -76 + bob, 2.3);
    ell(ctx, 12.5, -76.8 + bob, 0.8, 0.8, '#fff');
    ell(ctx, 8, -64 + bob, 4, 2.4, 'rgba(230,140,110,.2)');

    // Ailerons
    ell(ctx, -24, -40 + bob, 8, 18, '#232833', -0.35 + flap);
    ell(ctx, 25, -40 + bob, 8, 18, '#232833', 0.35 - flap);

    // Petit noeud papillon rouge
    ell(ctx, 4, -55 + bob, 4, 2.6, '#d9483a', 0.5);
    ell(ctx, 4, -55 + bob, 4, 2.6, '#d9483a', -0.5);
    ell(ctx, 4, -55 + bob, 2, 2, '#b83a2e');
    ctx.restore();
  };

  SC.draw.puppy = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.0) * 0.9 * mood;
    var wag = Math.sin(t * 6.5) * 0.45 * mood;
    var tilt = Math.sin(t * 1.1) * 0.05 * mood;
    var fur = '#c9975a', furD = '#a87840', cream = '#f2dfc2';

    // Queue qui remue
    ctx.save();
    ctx.translate(-19, -30 + bob);
    ctx.rotate(-0.5 + wag);
    ctx.strokeStyle = fur;
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-10, -10, -8, -22);
    ctx.stroke();
    ell(ctx, -8, -24 + wag * 4, 4, 5, cream, -0.1);
    ctx.restore();

    // Pattes
    line(ctx, -11, -20 + bob, -12, -3 + bob, furD, 8);
    line(ctx, -12, -2 + bob, -7, -1, fur, 6);
    line(ctx, 15, -20 + bob, 17, -3 + bob, fur, 8);
    line(ctx, 17, -2 + bob, 22, -1, fur, 6);
    ell(ctx, -12, -3 + bob, 5, 4, cream);
    ell(ctx, 17, -3 + bob, 5, 4, cream);

    // Corps
    ell(ctx, 0, -26 + bob, 23, 16, fur);
    ell(ctx, 2, -22 + bob, 17, 10, cream);
    ell(ctx, -5, -33 + bob, 16, 10, furD);

    // Collier rouge
    ctx.strokeStyle = '#d9483a';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(11, -38 + bob);
    ctx.quadraticCurveTo(16, -34 + bob, 17, -28 + bob);
    ctx.stroke();
    ell(ctx, 15, -32 + bob, 3, 3, '#f2c14a');

    // Tete
    ctx.save();
    ctx.translate(17, -47 + bob);
    ctx.rotate(tilt);
    ell(ctx, -13, -4, 7, 11, furD, 0.3);
    ell(ctx, -13, 1, 5, 6, '#8a5f30', 0.3);
    ell(ctx, 12, -3, 7, 11, furD, -0.3);
    ell(ctx, 12, 2, 5, 6, '#8a5f30', -0.3);
    ell(ctx, 0, 0, 15, 13, fur);
    ell(ctx, 0, 6, 8, 6, cream);
    ell(ctx, 2, 12, 3.6, 2.8, '#2f251e');
    ell(ctx, 2, 5, 4.4, 3.6, '#e2c9a8');
    ell(ctx, 0, 11, 6, 3.2, '#f7efe2');
    eye(ctx, -5, -2, 2.4);
    eye(ctx, 6, -2, 2.4);
    ell(ctx, -5.5, -2.8, 0.8, 0.8, '#fff');
    ell(ctx, 5.5, -2.8, 0.8, 0.8, '#fff');
    ell(ctx, -8, 4, 4, 2.4, 'rgba(230,130,120,.25)');
    ell(ctx, 7, 4, 4, 2.4, 'rgba(230,130,120,.25)');
    ctx.restore();
  };

  SC.draw.gingerman = function (ctx, t, mood) {
    var bounce = Math.abs(Math.sin(t * 1.8 + 0.3)) * 4 * mood;
    var sway = Math.sin(t * 1.8) * 0.07 * mood;
    var y = -bounce;
    var cookie = '#c98a4a', cookieD = '#a86931', icing = '#fff8ee';

    ctx.save();
    ctx.translate(0, y);
    ctx.rotate(sway);

    // Jambes
    ell(ctx, -9, -6, 7, 9, cookieD, 0.15);
    ell(ctx, 9, -6, 7, 9, cookie, -0.15);
    ell(ctx, -9, -1, 8, 4, cookieD);
    ell(ctx, 9, -1, 8, 4, cookie);
    // Lignes de glaçage sur les jambes
    line(ctx, -9, -10, -9, -4, icing, 2.2);
    line(ctx, 9, -10, 9, -4, icing, 2.2);

    // Bras
    ell(ctx, -21, -26, 10, 6, cookieD, 0.55 + Math.sin(t * 3) * 0.08);
    ell(ctx, 21, -26, 10, 6, cookie, -0.55 - Math.sin(t * 3) * 0.08);
    ell(ctx, -26, -22, 4.5, 4.5, cookieD);
    ell(ctx, 26, -22, 4.5, 4.5, cookie);

    // Corps
    ell(ctx, 0, -28, 16, 18, cookie);
    ell(ctx, 0, -28, 12, 14, '#d99a58');
    // Glaçage en zigzag
    ctx.strokeStyle = icing;
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-8, -36);
    ctx.lineTo(-4, -39);
    ctx.lineTo(0, -36);
    ctx.lineTo(4, -39);
    ctx.lineTo(8, -36);
    ctx.stroke();
    line(ctx, -8, -20, -6, -16, icing, 2.4);
    line(ctx, 8, -20, 6, -16, icing, 2.4);
    // Boutons bonbons
    ell(ctx, 0, -31, 2.8, 2.8, '#e04a5a');
    ell(ctx, 0, -23, 2.8, 2.8, '#4fae5f');
    ell(ctx, 0, -15, 2.8, 2.8, '#f2c14a');

    // Tete
    ell(ctx, 0, -51, 15, 14, cookie);
    ell(ctx, -1, -52, 11, 10, '#d99a58');
    // Yeux et sourire en glaçage
    ell(ctx, -5, -54, 2.2, 2.6, icing);
    ell(ctx, 5, -54, 2.2, 2.6, icing);
    ell(ctx, -5, -53.6, 1.2, 1.5, '#3a2414');
    ell(ctx, 5, -53.6, 1.2, 1.5, '#3a2414');
    ctx.strokeStyle = icing;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.arc(0, -49, 6, 0.35, Math.PI - 0.35);
    ctx.stroke();
    ell(ctx, -9, -47, 2.6, 1.8, 'rgba(235,120,110,.35)');
    ell(ctx, 9, -47, 2.6, 1.8, 'rgba(235,120,110,.35)');
    // Jolis points de sucre
    ell(ctx, -8, -59, 1.4, 1.4, '#fff');
    ell(ctx, 6, -61, 1.3, 1.3, '#fff');
    ell(ctx, 10, -57, 1.2, 1.2, '#fff');
    ctx.restore();
  };
})(window.SC);
