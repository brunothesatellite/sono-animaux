(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.armadillo = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.8) * 0.9 * mood;
    var sniff = Math.sin(t * 4.5) * 0.8 * mood;
    var shell = '#8a7a68', shellD = '#6f6050', shellL = '#b0a08a', pink = '#d9a890';

    // Queue annolee
    ctx.strokeStyle = shellD;
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-26, -18 + bob);
    ctx.quadraticCurveTo(-42, -12 + bob, -50, -4 + bob);
    ctx.stroke();
    for (var r = 0; r < 4; r++) {
      var k = r / 4;
      ell(ctx, -29 - k * 18, -17 + k * 10 + bob, 5.4 - k * 1.6, 4.8 - k * 1.4, r % 2 ? shell : shellD, 0.4);
    }

    // Pattes courtes
    ell(ctx, -16, -7 + bob, 7, 5, shellD);
    ell(ctx, -18, -2 + bob, 7, 3, '#4f4438');
    ell(ctx, 12, -7 + bob, 7, 5, shellD);
    ell(ctx, 15, -2 + bob, 7, 3, '#4f4438');

    // Carapace a bandes
    ell(ctx, -4, -24 + bob, 27, 16, shellD);
    ell(ctx, -2, -22 + bob, 22, 12, shell);
    // Bandes mobiles
    ctx.strokeStyle = '#5a4c3e';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    for (var i = -1; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(-14 + i * 8, -36 + bob);
      ctx.quadraticCurveTo(-10 + i * 8, -24 + bob, -13 + i * 8, -12 + bob);
      ctx.stroke();
    }
    ell(ctx, -10, -30 + bob, 10, 4, 'rgba(255,240,220,.28)', -0.2);
    // Bouclier d'epaule
    ell(ctx, 14, -22 + bob, 12, 12, shellL);
    ell(ctx, 12, -26 + bob, 7, 4, 'rgba(255,245,230,.35)', -0.2);

    // Tete pointue
    var hx = 24, hy = -16 + bob + sniff;
    ell(ctx, hx - 4, hy + 4, 11, 8, '#9a8a78');
    ell(ctx, hx + 2, hy + 2, 13, 10, '#b0a08a');
    ell(ctx, hx + 12, hy + 4, 10, 6.4, pink);
    ell(ctx, hx + 20, hy + 4, 2.6, 2.2, '#3a2c24');
    ell(ctx, hx - 6, hy - 7, 5, 8, shellD, -0.3);
    ell(ctx, hx + 1, hy - 8, 4.4, 7, shellD, 0.2);
    eye(ctx, hx + 4, hy + 1, 2.1);
    ell(ctx, hx + 4.5, hy + 0.4, 0.7, 0.7, '#fff');
    ell(ctx, hx + 6, hy + 7, 3, 1.8, 'rgba(220,150,130,.3)');
  };

  SC.draw.macaw = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.7) * 1.0 * mood;
    var head = Math.sin(t * 0.9 + 0.3) * 1.3 * mood;
    var red = '#d9483a', redD = '#b8372c', yellow = '#f2c14a', blue = '#3f86c9', white = '#f7f3e8', dark = '#2f2b2c';

    // Pattes grises
    line(ctx, -3, -9 + bob, -4, -1, '#5f5a5a', 2.8);
    line(ctx, 4, -9 + bob, 5, -1, '#5f5a5a', 2.8);
    line(ctx, -4, -1, -9, 0, '#5f5a5a', 2.2);
    line(ctx, 5, -1, 10, 0, '#5f5a5a', 2.2);

    // Longue queue rouge et bleue
    ctx.fillStyle = redD;
    ctx.beginPath();
    ctx.moveTo(-12, -22 + bob);
    ctx.lineTo(-20, -4 + bob);
    ctx.lineTo(-12, 2 + bob);
    ctx.lineTo(-6, -4 + bob);
    ctx.lineTo(-8, -22 + bob);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = blue;
    ctx.beginPath();
    ctx.moveTo(-18, -8 + bob);
    ctx.lineTo(-22, 0 + bob);
    ctx.lineTo(-16, 0 + bob);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = yellow;
    ell(ctx, -11, -14 + bob, 4, 7, yellow, 0.2);

    // Corps rouge
    ell(ctx, 0, -26 + bob, 17, 17, red);
    ell(ctx, 4, -24 + bob, 11, 12, '#e8684a');
    ell(ctx, -6, -32 + bob, 12, 10, redD);
    // Aile jaune et bleue
    ell(ctx, -8, -25 + bob, 10, 9, yellow, 0.35);
    ell(ctx, -12, -19 + bob, 7, 5, blue, 0.5);

    // Tete
    var hx = 10, hy = -43 + bob + head * 0.4;
    ell(ctx, hx, hy, 13, 12, red);
    ell(ctx, hx + 2, hy - 3, 10, 6, '#e8684a', -0.15);
    // Face blanche et lignes noires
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
    // Grand bec crochu
    ctx.fillStyle = '#e8dcd0';
    ctx.beginPath();
    ctx.moveTo(hx + 8, hy - 5);
    ctx.quadraticCurveTo(hx + 20, hy - 8, hx + 23, hy + 1);
    ctx.quadraticCurveTo(hx + 20, hy + 7, hx + 12, hy + 6);
    ctx.lineTo(hx + 8, hy + 2);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(hx + 8, hy + 1);
    ctx.quadraticCurveTo(hx + 18, hy + 2, hx + 23, hy + 1);
    ctx.quadraticCurveTo(hx + 20, hy + 7, hx + 12, hy + 6);
    ctx.lineTo(hx + 8, hy + 2);
    ctx.closePath();
    ctx.fill();
  };

  SC.draw.tapir = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.4) * 1.0 * mood;
    var snout = Math.sin(t * 1.7 + 0.4) * 2.2 * mood;
    var ear = Math.sin(t * 2.1) * 0.08 * mood;
    var fur = '#5a5250', furD = '#423b3a', furL = '#8a8078', pale = '#d9d0c0', hoof = '#2f2928', dark = '#211c1b';

    ctx.save();
    ctx.translate(0, -4);
    // Pattes courtes et robustes
    var leg = function (x, back) {
      SC.rr(ctx, x - 6, -24, 12, 24, 4, back ? furD : fur);
      SC.rr(ctx, x - 6.5, -3, 13, 5, 2.5, hoof);
    };
    leg(-30, true);
    leg(8, true);
    // Corps massif en tonneau
    ell(ctx, -8, -36 + bob, 46, 25, fur);
    ell(ctx, -6, -28 + bob, 38, 16, furD);
    ell(ctx, -10, -47 + bob, 32, 12, furL);
    // Selle claire (motif du tapir malais)
    ell(ctx, -8, -42 + bob, 26, 15, pale);
    ell(ctx, -4, -40 + bob, 17, 9, '#efe7d6');
    // Petite queue
    ell(ctx, -52, -36 + bob, 6, 7, furD, 0.35);
    // Pattes avant
    leg(-18, false);
    leg(0, false);
    // Cou et tête
    var hx = 28, hy = -50 + bob;
    ell(ctx, hx - 6, hy + 9, 16, 17, fur, 0.3);
    ell(ctx, hx, hy, 18, 16, fur);
    ell(ctx, hx + 5, hy + 3, 13, 12, furL);
    // Oreilles rondes bordées de clair
    ell(ctx, hx - 6, hy - 14, 7, 8, furD, -0.2 + ear);
    ell(ctx, hx - 6, hy - 14, 4.2, 5, pale, -0.2 + ear);
    ell(ctx, hx + 8, hy - 14, 7, 8, furD, 0.25 - ear);
    ell(ctx, hx + 8, hy - 14, 4.2, 5, pale, 0.25 - ear);
    // Trompe courte et mobile
    ctx.strokeStyle = furL;
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx + 14, hy + 5);
    ctx.quadraticCurveTo(hx + 25, hy + 6, hx + 27, hy + 16 + snout * 0.4);
    ctx.stroke();
    ell(ctx, hx + 27, hy + 18 + snout * 0.4, 5.6, 5.2, furL);
    ell(ctx, hx + 28, hy + 19 + snout * 0.4, 2.2, 2, dark);
    // Oeil et joue
    ell(ctx, hx + 7, hy - 4, 3, 3.2, '#f7f1e6');
    ell(ctx, hx + 7.8, hy - 4, 1.8, 2, dark);
    ell(ctx, hx + 7, hy - 5, 0.7, 0.7, '#fff');
    ell(ctx, hx + 5, hy + 4, 4.4, 2.4, 'rgba(220,160,140,.22)');
    // Reflet humide sur le dos
    ell(ctx, -12, -53 + bob, 18, 2.6, 'rgba(230,225,215,.24)', -0.05);
    ctx.restore();
  };
  SC.draw.cockrock = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.8) * 1.0 * mood;
    var crest = Math.sin(t * 2.0 + 0.4) * 0.06 * mood;
    var orange = '#f07a2e', orangeD = '#c95a1e', orangeL = '#f7a04a', dark = '#3a3a44', grey = '#5f5f6a';

    // Pattes grises
    line(ctx, -3, -8 + bob, -4, -1, grey, 2.8);
    line(ctx, 4, -8 + bob, 5, -1, grey, 2.8);
    line(ctx, -4, -1, -9, 0, grey, 2.2);
    line(ctx, 5, -1, 10, 0, grey, 2.2);

    // Queue sombre
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(-14, -20 + bob);
    ctx.lineTo(-30, -14 + bob);
    ctx.lineTo(-27, -7 + bob);
    ctx.lineTo(-11, -14 + bob);
    ctx.closePath();
    ctx.fill();

    // Corps orange vif
    ell(ctx, 0, -26 + bob, 17, 16, orange);
    ell(ctx, 4, -24 + bob, 11, 12, orangeL);
    ell(ctx, -5, -32 + bob, 12, 10, orangeD);
    // Aile sombre pliee
    ell(ctx, -9, -24 + bob, 10, 9, dark, 0.35);
    ell(ctx, -11, -27 + bob, 6, 3, grey, -0.4);

    // Grande coiffe en eventail
    ctx.save();
    ctx.translate(11, -40 + bob);
    ctx.rotate(crest);
    for (var i = 0; i < 7; i++) {
      var a = -1.5 + i * 0.46;
      ell(ctx, Math.cos(a) * 13, Math.sin(a) * 13, 13, 4.2, i % 2 ? orange : orangeD, a + 1.57);
    }
    // Tete au centre de l'eventail
    ell(ctx, 2, 2, 11, 9.5, orange);
    ell(ctx, 5, 4, 8, 6, orangeL);
    eye(ctx, 6, 0, 2.2);
    ell(ctx, 6.6, -0.8, 0.8, 0.8, '#fff');
    // Petit bec jaune depassant
    ctx.fillStyle = '#f2c14a';
    ctx.beginPath();
    ctx.moveTo(12, 2);
    ctx.lineTo(20, 4);
    ctx.lineTo(12, 6.4);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };

  SC.draw.treeboa = function (ctx, t, mood) {
    var tongue = Math.sin(t * 3.8) * 0.5 + 0.5;
    var sway = Math.sin(t * 1.0) * 0.03 * mood;
    var green = '#3f9a5a', greenD = '#2f7a45', greenL = '#7fc97a', yellow = '#f2d44a';

    // Branche sous le boa
    ctx.strokeStyle = '#6f563a';
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-38, 2);
    ctx.quadraticCurveTo(0, -4, 40, 1);
    ctx.stroke();
    ctx.strokeStyle = '#8a6f4a';
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.moveTo(-34, -1);
    ctx.quadraticCurveTo(0, -7, 34, -2);
    ctx.stroke();

    // Spires du corps autour de la branche
    for (var i = 0; i < 3; i++) {
      var sx = -22 + i * 15;
      ctx.strokeStyle = i % 2 ? greenD : green;
      ctx.lineWidth = 11;
      ctx.beginPath();
      ctx.ellipse(sx, -10, 11, 13, 0.15, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(240,248,190,.25)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(sx - 2, -12, 8, 9, 0.15, Math.PI * 0.9, Math.PI * 1.7);
      ctx.stroke();
    }
    // Taches jaunes et blanches
    var spots = [[-26, -18], [-16, -6], [-4, -18], [8, -8], [-2, -2]];
    for (var s = 0; s < spots.length; s++) {
      ell(ctx, spots[s][0], spots[s][1], 2.6, 2.0, s % 2 ? yellow : '#e8f2d0', 0.2);
    }

    // Cou qui monte vers la tete
    ctx.strokeStyle = green;
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.moveTo(4, -10);
    ctx.quadraticCurveTo(18, -12, 22, -24);
    ctx.stroke();
    ctx.strokeStyle = greenD;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(8, -8);
    ctx.quadraticCurveTo(18, -12, 24, -22);
    ctx.stroke();

    // Tete triangulaire douce
    ctx.save();
    ctx.translate(26, -28);
    ctx.rotate(sway);
    ell(ctx, 0, 0, 17, 12, green);
    ell(ctx, 2, 2, 13, 8, greenL);
    ell(ctx, 15, 1, 5, 4, greenD);
    // Oeil jaune
    ell(ctx, 6, -2, 3.8, 4.2, yellow);
    ell(ctx, 6.6, -2, 1.8, 3, '#2b2118');
    ell(ctx, 5.6, -3.4, 0.8, 0.8, '#fff');
    // Sourire
    ctx.strokeStyle = '#245a34';
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(4, 5);
    ctx.quadraticCurveTo(10, 9, 16, 4);
    ctx.stroke();
    // Langue fine
    if (tongue > 0.35) {
      ctx.strokeStyle = '#d9586a';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(16, 3);
      ctx.lineTo(25 + tongue * 4, 2);
      ctx.moveTo(24 + tongue * 3, 2);
      ctx.lineTo(28 + tongue * 4, -1);
      ctx.stroke();
    }
    ctx.restore();
  };
})(window.SC);
