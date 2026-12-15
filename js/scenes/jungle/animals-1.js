(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.monkey = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.2) * 1.2 * mood;
    var tail = Math.sin(t * 1.8) * 0.12 * mood;
    var head = Math.sin(t * 1.1 + 0.3) * 1.2 * mood;
    var brown = '#8a5a36', brownD = '#6f4528', cream = '#e8c89a', dark = '#3a2a1c';

    // Queue enroulee
    ctx.save();
    ctx.translate(-14, -22 + bob);
    ctx.rotate(-0.2 + tail);
    ctx.strokeStyle = brownD;
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-18, 2, -26, -16, -16, -28);
    ctx.bezierCurveTo(-8, -36, -2, -26, -9, -20);
    ctx.stroke();
    ctx.restore();

    // Pattes
    ell(ctx, -10, -6 + bob, 8, 5, brownD);
    ell(ctx, 10, -6 + bob, 8, 5, brownD);
    ell(ctx, -13, -4 + bob, 4, 2.6, dark);
    ell(ctx, 13, -4 + bob, 4, 2.6, dark);
    // Corps
    ell(ctx, 0, -28 + bob, 18, 20, brown);
    ell(ctx, 2, -25 + bob, 12, 14, cream);
    ell(ctx, -4, -35 + bob, 12, 10, brownD);
    // Bras
    ctx.strokeStyle = brown;
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-13, -36 + bob);
    ctx.quadraticCurveTo(-22, -28 + bob, -18, -18 + bob);
    ctx.moveTo(13, -36 + bob);
    ctx.quadraticCurveTo(20, -30 + bob, 18, -20 + bob);
    ctx.stroke();
    ell(ctx, -18, -16 + bob, 5, 4.4, cream);
    ell(ctx, 18, -18 + bob, 5, 4.4, cream);

    // Tete de capucin
    var hx = 4, hy = -54 + bob + head;
    ell(ctx, hx - 14, hy + 2, 5.4, 6.4, brown, -0.2);
    ell(ctx, hx - 14, hy + 2, 2.8, 3.6, '#e8b09a', -0.2);
    ell(ctx, hx + 14, hy + 2, 5.4, 6.4, brown, 0.2);
    ell(ctx, hx + 14, hy + 2, 2.8, 3.6, '#e8b09a', 0.2);
    ell(ctx, hx, hy, 15, 14, brown);
    ell(ctx, hx, hy - 6, 12.5, 6.4, dark, 0);
    ell(ctx, hx + 1, hy + 3, 10.5, 9.4, cream);
    ell(ctx, hx + 4, hy + 6, 6.4, 4.6, '#f2dcb8');
    eye(ctx, hx - 3, hy + 1, 2.7);
    eye(ctx, hx + 6, hy + 1, 2.7);
    ell(ctx, hx - 3.7, hy + 0.2, 0.9, 0.9, '#fff');
    ell(ctx, hx + 5.3, hy + 0.2, 0.9, 0.9, '#fff');
    ell(ctx, hx + 2, hy + 5, 1.6, 1.2, '#6f4528');
    ctx.strokeStyle = '#6f4528';
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(hx + 2, hy + 7, 3.4, 0.25, Math.PI - 0.25);
    ctx.stroke();
    ell(ctx, hx - 6, hy + 5, 2.6, 1.6, 'rgba(230,140,120,.3)');
    ell(ctx, hx + 10, hy + 5, 2.6, 1.6, 'rgba(230,140,120,.3)');
  };

  SC.draw.frog = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.0) * 1.0 * mood;
    var throat = Math.sin(t * 3.4) * 1.4 * mood;
    var green = '#5fb84a', greenD = '#3f8f34', greenL = '#9fd86a';

    // Grande feuille sous la grenouille
    ctx.save();
    ctx.translate(0, -2);
    ell(ctx, 0, 0, 27, 8, '#3f7a3a');
    ctx.fillStyle = '#4f9a44';
    ctx.beginPath();
    ctx.moveTo(0, -2);
    ctx.ellipse(0, -6, 27, 10, 0, 0.2, Math.PI * 2 - 0.2);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -9, -8, 11, 3, '#7fbf5f', -0.05);
    ctx.strokeStyle = 'rgba(40,90,35,.35)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-23, -5);
    ctx.lineTo(22, -8);
    ctx.moveTo(-10, -5);
    ctx.lineTo(-16, -11);
    ctx.moveTo(2, -7);
    ctx.lineTo(6, -13);
    ctx.stroke();
    ctx.restore();

    // Pattes orange
    line(ctx, -12, -14 + bob, -24, -8, '#e8933a', 3.4);
    ell(ctx, -25, -7, 5, 2.4, '#f2a03a', 0.2);
    line(ctx, 13, -13 + bob, 25, -8, '#e8933a', 3.4);
    ell(ctx, 26, -7, 5, 2.4, '#f2a03a', -0.2);
    line(ctx, 10, -10 + bob, 17, -3, '#e8933a', 3.2);
    ell(ctx, 19, -2, 4.4, 2.2, '#f2a03a');
    line(ctx, -8, -9 + bob, -13, -3, '#e8933a', 3.2);
    ell(ctx, -15, -2, 4.4, 2.2, '#f2a03a');

    // Corps vert vif
    ell(ctx, 0, -22 + bob, 19, 14, green);
    ell(ctx, 0, -18 + bob, 14, 8, '#f2e8c4');
    ell(ctx, -5, -28 + bob, 12, 8, greenD);
    // Bandes bleues et jaunes sur les flancs
    ctx.strokeStyle = '#3f86c9';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-15, -23 + bob);
    ctx.quadraticCurveTo(-8, -18 + bob, -4, -12 + bob);
    ctx.stroke();
    ell(ctx, -10, -15 + bob, 2.2, 1.4, '#f2c14a', 0.4);
    ell(ctx, 6, -14 + bob, 2.2, 1.4, '#f2c14a', -0.4);

    // Tete plate et yeux rouges
    var hx = 12, hy = -28 + bob;
    ell(ctx, hx, hy, 15, 11, green);
    ell(ctx, hx + 1, hy + 4 + throat * 0.2, 11, 6, greenL);
    ell(ctx, hx + 2, hy + 8 + throat * 0.5, 8, 3.6, '#f2e8c4');
    // Gros yeux rouges sur le dessus
    ell(ctx, hx - 5, hy - 10, 6.4, 6.4, greenD);
    ell(ctx, hx + 9, hy - 10, 6.4, 6.4, greenD);
    ell(ctx, hx - 5, hy - 11, 5.2, 5.2, '#e04a5a');
    ell(ctx, hx + 9, hy - 11, 5.2, 5.2, '#e04a5a');
    ell(ctx, hx - 5, hy - 11, 2.2, 4.4, '#f7f0e8');
    ell(ctx, hx + 9, hy - 11, 2.2, 4.4, '#f7f0e8');
    ell(ctx, hx - 5, hy - 11, 1.2, 2.8, '#2b2118');
    ell(ctx, hx + 9, hy - 11, 1.2, 2.8, '#2b2118');
    // Sourire
    ctx.strokeStyle = '#2f6a28';
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx + 4, hy + 5);
    ctx.quadraticCurveTo(hx + 13, hy + 9, hx + 20, hy + 3);
    ctx.stroke();
    ell(ctx, hx + 21, hy - 1, 1.4, 1.2, '#2f6a28');
  };

  SC.draw.toucan = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.9) * 1.0 * mood;
    var head = Math.sin(t * 0.8 + 0.4) * 1.4 * mood;
    var dark = '#26262e', darkL = '#3a3a48', white = '#f7f3e8', yellow = '#f2c14a';

    // Pattes bleutees
    line(ctx, -3, -8 + bob, -4, -1, '#4f86b8', 2.6);
    line(ctx, 4, -8 + bob, 5, -1, '#4f86b8', 2.6);
    line(ctx, -4, -1, -9, 0, '#4f86b8', 2);
    line(ctx, 5, -1, 10, 0, '#4f86b8', 2);

    // Queue noire
    ctx.fillStyle = '#1f1f26';
    ctx.beginPath();
    ctx.moveTo(-15, -20 + bob);
    ctx.lineTo(-32, -16 + bob);
    ctx.lineTo(-29, -9 + bob);
    ctx.lineTo(-12, -14 + bob);
    ctx.closePath();
    ctx.fill();

    // Corps noir et plastron blanc/jaune
    ell(ctx, 0, -25 + bob, 17, 17, dark);
    ell(ctx, 4, -22 + bob, 11, 13, white);
    ell(ctx, 5, -20 + bob, 9, 8, yellow);
    ell(ctx, -5, -31 + bob, 12, 10, darkL);
    ell(ctx, -6, -25 + bob, 10, 8, '#1f1f26', 0.35);
    // Reflet bleute
    ell(ctx, -8, -32 + bob, 5, 2, 'rgba(110,140,200,.35)', -0.4);

    // Tete et grande gorge
    var hx = 11, hy = -42 + bob + head * 0.4;
    ell(ctx, hx, hy, 12.5, 11, dark);
    ell(ctx, hx + 2, hy + 3, 8, 7, white);
    ell(ctx, hx + 1, hy + 8, 7, 4.4, yellow);
    // Zone bleue autour de l'oeil
    ell(ctx, hx + 2, hy - 2, 5.4, 5.4, '#4f9cd4');
    eye(ctx, hx + 2.4, hy - 2, 2.3);
    ell(ctx, hx + 3, hy - 2.8, 0.8, 0.8, '#fff');

    // Grand bec colore
    ctx.fillStyle = '#f2a03a';
    ctx.beginPath();
    ctx.moveTo(hx + 7, hy - 6);
    ctx.quadraticCurveTo(hx + 28, hy - 10, hx + 44, hy + 1);
    ctx.quadraticCurveTo(hx + 32, hy + 11, hx + 8, hy + 5);
    ctx.closePath();
    ctx.fill();
    ell(ctx, hx + 35, hy - 1, 7, 4.4, '#f2c14a', 0.3);
    ell(ctx, hx + 41, hy + 1, 4.2, 3, '#3f9a5a');
    ctx.fillStyle = '#2f2f36';
    ctx.beginPath();
    ctx.moveTo(hx + 7, hy - 1);
    ctx.lineTo(hx + 42, hy + 1.5);
    ctx.lineTo(hx + 8, hy + 5);
    ctx.closePath();
    ctx.fill();
    ell(ctx, hx + 17, hy - 4.4, 5, 1.4, 'rgba(255,245,210,.45)', 0.2);
  };

  SC.draw.capybara = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.5) * 1.0 * mood;
    var head = Math.sin(t * 0.9 + 0.4) * 1.4 * mood;
    var ear = Math.sin(t * 1.8) * 0.08 * mood;
    var fur = '#8a6a48', furD = '#6f5236', furL = '#a8835c', dark = '#3a2c20';

    // Corps flottant
    ell(ctx, -6, -26 + bob, 38, 21, fur);
    ell(ctx, -4, -21 + bob, 31, 13, furD);
    ell(ctx, -10, -34 + bob, 24, 11, furL);
    // Petite queue
    ell(ctx, -43, -26 + bob, 6, 4, furD, 0.2);
    // Pattes repliees
    ell(ctx, 14, -13 + bob, 8, 4.4, furD);
    // Reflet humide
    ell(ctx, -10, -39 + bob, 18, 3, 'rgba(240,225,195,.25)', -0.05);

    // Tete carree et museau
    var hx = 29, hy = -40 + bob + head;
    ell(ctx, hx - 9, hy - 12, 4.4, 4.4, furD, -0.2 + ear);
    ell(ctx, hx + 2, hy - 12, 4.4, 4.4, furD, 0.1 - ear);
    ell(ctx, hx, hy, 20, 16, fur);
    ell(ctx, hx + 3, hy + 2, 16, 13, '#9a7650');
    ell(ctx, hx + 13, hy + 4, 16, 11, '#9a7650');
    ell(ctx, hx + 24, hy + 2, 6.4, 5, '#5a4430');
    ell(ctx, hx + 25, hy + 4, 2, 1.6, '#241810');
    eye(ctx, hx + 8, hy - 4, 2.6);
    ell(ctx, hx + 8.6, hy - 4.8, 0.9, 0.9, '#fff');
    ell(ctx, hx + 5, hy + 5, 5, 2.8, 'rgba(210,140,110,.25)');
    ctx.strokeStyle = '#4a3828';
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx + 14, hy + 7);
    ctx.quadraticCurveTo(hx + 21, hy + 9, hx + 27, hy + 6);
    ctx.stroke();
  };

  SC.draw.hummingbird = function (ctx, t, mood) {
    var bob = Math.sin(t * 3.2) * 1.4 * mood;
    var wing = Math.sin(t * 38);
    var teal = '#3f9a8a', tealD = '#2f7a6e', ruby = '#d9485a', green = '#6fb85a';

    ctx.save();
    ctx.translate(0, -28 + bob);

    // Ailes floues qui battent tres vite
    ctx.save();
    ctx.rotate(-0.45 + wing * 0.35);
    ell(ctx, -12, -8, 16, 4.4, 'rgba(210,245,230,.4)', -0.2);
    ell(ctx, -6, -12, 13, 3.4, 'rgba(235,255,245,.35)', -0.25);
    ctx.restore();
    ctx.save();
    ctx.rotate(0.35 - wing * 0.35);
    ell(ctx, 8, -12, 15, 4, 'rgba(210,245,230,.35)', 0.3);
    ctx.restore();

    // Queue
    ctx.fillStyle = tealD;
    ctx.beginPath();
    ctx.moveTo(-8, 2);
    ctx.lineTo(-26, 8);
    ctx.lineTo(-22, 13);
    ctx.lineTo(-7, 7);
    ctx.closePath();
    ctx.fill();

    // Corps irise
    ell(ctx, 0, 2, 13, 9.5, teal);
    ell(ctx, -1, 3, 9, 6, '#8fd8c0');
    ell(ctx, 5, -1, 8, 7, green);
    // Gorge rouge rubis
    ell(ctx, 10, 1, 6.4, 6.4, ruby);
    ell(ctx, 11, 0, 4, 4, '#f06a7a');
    // Tete
    var hx = 13, hy = -6;
    ell(ctx, hx, hy, 8, 7.4, teal);
    ell(ctx, hx - 1, hy + 4, 5.4, 3.4, ruby);
    eye(ctx, hx + 3, hy - 1, 1.9);
    ell(ctx, hx + 3.4, hy - 1.6, 0.7, 0.7, '#fff');
    // Long bec fin
    ctx.strokeStyle = '#2f2b2a';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx + 6, hy - 1);
    ctx.lineTo(hx + 29, hy - 3);
    ctx.stroke();
    ell(ctx, hx + 29, hy - 3, 1.4, 1.4, '#2f2b2a');
    // Petites plumes de la gorge
    ctx.strokeStyle = '#f2d44a';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(9, 7);
    ctx.lineTo(12, 11);
    ctx.moveTo(5, 6);
    ctx.lineTo(7, 10);
    ctx.stroke();
    ctx.restore();

    // Petites etincelles de nectar autour
    ell(ctx, 24, -42 + bob, 1.8, 1.8, 'rgba(255,244,190,.8)');
    ell(ctx, -12, -48 + bob, 1.4, 1.4, 'rgba(255,244,190,.65)');
    ell(ctx, 34, -33 + bob, 1.2, 1.2, 'rgba(255,244,190,.6)');
  };
})(window.SC);
