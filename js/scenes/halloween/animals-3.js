(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.mummy = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.6) * 1.0 * mood;
    var wave = Math.sin(t * 2.6) * 0.22 * mood;
    var sway = Math.sin(t * 1.6) * 0.035 * mood;
    var band = '#f2ead8', bandD = '#d6cbb4', bandS = '#b8ab92';

    ctx.save();
    ctx.rotate(sway);

    // Pieds bandelettes
    ell(ctx, -10, -4 + bob, 11, 5, band);
    ell(ctx, 10, -4 + bob, 11, 5, band);
    ctx.strokeStyle = bandS;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-18, -4 + bob);
    ctx.lineTo(-4, -3 + bob);
    ctx.moveTo(4, -3 + bob);
    ctx.lineTo(18, -4 + bob);
    ctx.stroke();

    // Corps momie
    ell(ctx, 0, -38 + bob, 23, 32, band);
    ell(ctx, 2, -38 + bob, 17, 26, '#fbf4e4');
    // Bandelettes diagonales
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(0, -38 + bob, 23, 32, 0, 0, Math.PI * 2);
    ctx.clip();
    ctx.strokeStyle = bandD;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    for (var i = -4; i <= 4; i++) {
      ctx.beginPath();
      ctx.moveTo(-26, -10 + i * 13 + bob);
      ctx.quadraticCurveTo(0, -4 + i * 13 + bob, 26, -14 + i * 13 + bob);
      ctx.stroke();
      ctx.strokeStyle = i % 2 ? bandS : bandD;
    }
    ctx.restore();
    // Petite bande qui se detache
    ctx.strokeStyle = bandD;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-18, -20 + bob);
    ctx.quadraticCurveTo(-32, -16 + bob + Math.sin(t * 2) * 3, -27, -8 + bob);
    ctx.stroke();

    // Bras gauche
    ctx.strokeStyle = band;
    ctx.lineWidth = 11;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-18, -52 + bob);
    ctx.quadraticCurveTo(-28, -44 + bob, -24, -34 + bob);
    ctx.stroke();
    ell(ctx, -24, -32 + bob, 6, 6, band);
    // Bras droit qui salue
    ctx.save();
    ctx.translate(18, -54 + bob);
    ctx.rotate(-0.25 + wave);
    ctx.strokeStyle = band;
    ctx.lineWidth = 11;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(12, -6, 16, -22);
    ctx.stroke();
    ell(ctx, 17, -25, 6.4, 6.4, band);
    // Bandelette qui pend de la main
    ctx.strokeStyle = bandD;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(20, -27);
    ctx.quadraticCurveTo(30, -18, 24, -8 + Math.sin(t * 2.4) * 3);
    ctx.stroke();
    ctx.restore();

    // Tete bandee
    var hx = 0, hy = -76 + bob;
    ell(ctx, hx, hy, 17, 15.5, band);
    ell(ctx, hx + 1, hy + 1, 14, 12.5, '#fbf4e4');
    ctx.strokeStyle = bandD;
    ctx.lineWidth = 3.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx - 17, hy - 8);
    ctx.quadraticCurveTo(hx, hy - 14, hx + 17, hy - 9);
    ctx.moveTo(hx - 16, hy + 8);
    ctx.quadraticCurveTo(hx, hy + 4, hx + 16, hy + 9);
    ctx.moveTo(hx - 14, hy - 2);
    ctx.lineTo(hx - 13, hy - 1);
    ctx.stroke();
    // Bande sur le front
    ctx.fillStyle = bandD;
    ctx.beginPath();
    ctx.moveTo(hx - 16, hy - 9);
    ctx.quadraticCurveTo(hx, hy - 17, hx + 16, hy - 9);
    ctx.quadraticCurveTo(hx, hy - 12, hx - 16, hy - 9);
    ctx.closePath();
    ctx.fill();
    // Visage : yeux et sourire
    ell(ctx, hx - 6, hy - 2, 4.6, 5.2, '#f7f4ec');
    ell(ctx, hx + 6, hy - 2, 4.6, 5.2, '#f7f4ec');
    ell(ctx, hx - 5.4, hy - 1.6, 2.2, 2.7, '#2b2140');
    ell(ctx, hx + 6.6, hy - 1.6, 2.2, 2.7, '#2b2140');
    ell(ctx, hx - 6.4, hy - 2.8, 0.9, 0.9, '#fff');
    ell(ctx, hx + 5.6, hy - 2.8, 0.9, 0.9, '#fff');
    ctx.strokeStyle = '#5a4a3a';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(hx, hy + 5, 4.4, 0.25, Math.PI - 0.25);
    ctx.stroke();
    ell(ctx, hx - 11, hy + 4, 2.6, 1.8, 'rgba(220,150,150,.3)');
    ell(ctx, hx + 11, hy + 4, 2.6, 1.8, 'rgba(220,150,150,.3)');
    ctx.restore();
  };

  SC.draw.skeleton = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.6) * 1.4 * mood;
    var sway = Math.sin(t * 2.6) * 0.08 * mood;
    var kickL = Math.sin(t * 2.6) * 0.25 * mood;
    var kickR = Math.sin(t * 2.6 + Math.PI) * 0.25 * mood;
    var armL = Math.sin(t * 2.6 + 0.6) * 0.35 * mood;
    var armR = Math.sin(t * 2.6 + Math.PI + 0.6) * 0.35 * mood;
    var bone = '#f4f0e5', boneD = '#d4cdbc';

    ctx.save();
    ctx.rotate(sway);
    ctx.translate(0, bob * 0.4);

    // Jambes qui dansent
    var drawLeg = function (side, kick) {
      ctx.save();
      ctx.translate(side * 8, -38);
      ctx.rotate(side * kick);
      line(ctx, 0, 0, side * 2, 12, bone, 6);
      ell(ctx, side * 2, 12, 4, 3.4, boneD);
      line(ctx, side * 2, 12, side * 5, 26, bone, 5.4);
      ell(ctx, side * 5, 26, 3.6, 3, boneD);
      ell(ctx, side * 8, 29, 8, 4, '#6f4a9a');
      ctx.restore();
    };
    drawLeg(-1, kickL);
    drawLeg(1, kickR);

    // Bassin
    ell(ctx, 0, -40, 10, 7, bone);
    ell(ctx, -5, -41, 4, 3, boneD);
    ell(ctx, 5, -41, 4, 3, boneD);

    // Colonne vertebrale
    line(ctx, 0, -44, 0, -68, bone, 5);
    for (var v = 0; v < 4; v++) ell(ctx, 0, -47 - v * 5, 3, 2.2, boneD);

    // Cage thoracique
    for (var r = 0; r < 4; r++) {
      var ry = -56 - r * 4.4;
      ctx.strokeStyle = r % 2 ? bone : boneD;
      ctx.lineWidth = 3.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-10, ry);
      ctx.quadraticCurveTo(-2, ry - 3, 0, ry);
      ctx.quadraticCurveTo(2, ry - 3, 10, ry);
      ctx.stroke();
    }
    // Petite cravate orange rigolote
    line(ctx, 0, -68, 0, -60, '#f2a03a', 3);
    ell(ctx, 0, -59, 3.4, 4.4, '#f2a03a');

    // Epaules et bras qui saluent/dansent
    line(ctx, -10, -67, 10, -67, bone, 4.4);
    var drawArm = function (side, swing) {
      ctx.save();
      ctx.translate(side * 11, -67);
      ctx.rotate(side * (0.4 + swing));
      line(ctx, 0, 0, side * 3, 15, bone, 5);
      ell(ctx, side * 3, 15, 3.4, 3, boneD);
      line(ctx, side * 3, 15, side * 1, 30, bone, 4.6);
      ell(ctx, side * 1, 31, 4.4, 4, bone);
      line(ctx, side * 1 - 4, 33, side * 1 - 6, 38, bone, 2.6);
      line(ctx, side * 1, 34, side * 1, 40, bone, 2.6);
      line(ctx, side * 1 + 4, 33, side * 1 + 6, 38, bone, 2.6);
      ctx.restore();
    };
    drawArm(-1, armL);
    drawArm(1, armR);

    // Cou et crane
    line(ctx, 0, -68, 0, -73, bone, 5);
    var hx = 0, hy = -88;
    ell(ctx, hx, hy, 17, 16, bone);
    ell(ctx, hx + 1, hy + 2, 13, 12, '#fbf8f0');
    ell(ctx, hx, hy + 13, 9, 5.4, bone);
    // Grands yeux
    ell(ctx, hx - 6.4, hy - 2, 5, 5.6, '#2b2140');
    ell(ctx, hx + 6.4, hy - 2, 5, 5.6, '#2b2140');
    ell(ctx, hx - 7, hy - 3, 1.6, 1.8, '#fff');
    ell(ctx, hx + 5.8, hy - 3, 1.6, 1.8, '#fff');
    ell(ctx, hx - 6, hy - 1, 1, 1, '#8fd0ff');
    ell(ctx, hx + 7, hy - 1, 1, 1, '#8fd0ff');
    // Nez
    ctx.fillStyle = '#2b2140';
    ctx.beginPath();
    ctx.moveTo(hx, hy + 3);
    ctx.lineTo(hx - 2.6, hy + 8);
    ctx.lineTo(hx + 2.6, hy + 8);
    ctx.closePath();
    ctx.fill();
    // Grand sourire
    ctx.strokeStyle = '#5a4a3a';
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx - 7, hy + 11);
    ctx.quadraticCurveTo(hx, hy + 15, hx + 7, hy + 11);
    ctx.stroke();
    for (var tt = -2; tt <= 2; tt++) {
      line(ctx, hx + tt * 3, hy + 11.6, hx + tt * 3, hy + 14, '#5a4a3a', 1.2);
    }
    ctx.restore();
  };

  SC.draw.werewolf = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.8) * 1.1 * mood;
    var tail = Math.sin(t * 3.4) * 0.3 * mood;
    var head = Math.sin(t * 1.0 + 0.4) * 0.05 * mood;
    var fur = '#7f8aa8', furD = '#65708e', furL = '#b7c0d6', light = '#d9dfec';

    // Queue touffue qui remue
    ctx.save();
    ctx.translate(-28, -38 + bob);
    ctx.rotate(-0.35 + tail);
    ell(ctx, -18, -4, 22, 13, fur, 0.25);
    ell(ctx, -32, -10, 13, 10, furL, 0.45);
    ell(ctx, -40, -15, 7, 6, light, 0.45);
    ell(ctx, -8, 2, 13, 8, furD, 0.2);
    ctx.restore();

    // Pattes
    line(ctx, -22, -26 + bob, -25, -6 + bob, furD, 11);
    ell(ctx, -27, -3 + bob, 12, 5.4, furD);
    ell(ctx, -31, -1 + bob, 3, 2.2, '#e8dcc8');
    ell(ctx, -27, -1 + bob, 3, 2.2, '#e8dcc8');
    line(ctx, 14, -26 + bob, 17, -6 + bob, fur, 11);
    ell(ctx, 19, -3 + bob, 12, 5.4, fur);
    ell(ctx, 15, -1 + bob, 3, 2.2, '#e8dcc8');
    ell(ctx, 19, -1 + bob, 3, 2.2, '#e8dcc8');

    // Corps tout doux
    ell(ctx, -2, -46 + bob, 34, 28, fur);
    ell(ctx, -2, -40 + bob, 27, 18, furL);
    ell(ctx, -10, -58 + bob, 22, 16, furD);
    ell(ctx, 8, -42 + bob, 15, 15, light);
    // Petite culotte violette rapiecee
    ell(ctx, -2, -24 + bob, 23, 9, '#6f4a9a');
    ell(ctx, 10, -24 + bob, 5, 5, '#f2a03a');
    ctx.strokeStyle = '#4f3a7a';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(5, -28 + bob);
    ctx.lineTo(6, -20 + bob);
    ctx.moveTo(7, -27 + bob);
    ctx.lineTo(13, -25 + bob);
    ctx.stroke();

    // Bras avant
    ctx.strokeStyle = fur;
    ctx.lineWidth = 13;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(16, -52 + bob);
    ctx.quadraticCurveTo(28, -46 + bob, 31, -34 + bob);
    ctx.stroke();
    ell(ctx, 32, -31 + bob, 8, 7, furL);
    ell(ctx, 36, -34 + bob, 2.6, 2.2, light);

    // Tete
    ctx.save();
    ctx.translate(22, -74 + bob);
    ctx.rotate(head);
    // Oreilles tombantes
    ell(ctx, -19, -8, 8, 15, furD, 0.4);
    ell(ctx, -19, -4, 4.4, 9, '#d9a8b8', 0.4);
    ell(ctx, 13, -16, 8, 14, furD, -0.25);
    ell(ctx, 13, -14, 4.4, 8, '#d9a8b8', -0.25);
    ell(ctx, 0, 0, 23, 20, fur);
    ell(ctx, 2, -2, 17, 14, furL);
    // Museau
    ell(ctx, 14, 8, 16, 12, light);
    ell(ctx, 15, 4, 13, 9, '#e9eef4');
    ell(ctx, 27, 5, 4.8, 3.8, '#2f3340');
    // Yeux immenses tout doux
    ell(ctx, -5, -4, 5.2, 5.8, '#fff8e8');
    ell(ctx, 7, -4, 5.6, 6.2, '#fff8e8');
    ell(ctx, -4.4, -3.6, 2.7, 3.2, '#3f6a9a');
    ell(ctx, 8, -3.6, 2.9, 3.4, '#3f6a9a');
    ell(ctx, -5.2, -5, 1, 1, '#fff');
    ell(ctx, 7.2, -5, 1, 1, '#fff');
    // Sourcils doux
    ctx.strokeStyle = furD;
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-10, -11);
    ctx.quadraticCurveTo(-5, -13, 0, -11);
    ctx.moveTo(4, -12);
    ctx.quadraticCurveTo(9, -14, 13, -10);
    ctx.stroke();
    // Grand sourire et langue
    ctx.strokeStyle = '#4a3f52';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(6, 13);
    ctx.quadraticCurveTo(16, 20, 27, 12);
    ctx.stroke();
    ell(ctx, 16, 16, 5, 4.4, '#e88a9a');
    ell(ctx, 16, 14.5, 3, 2.2, '#f29aa8');
    ell(ctx, 8, 20, 2, 2.4, '#fff');
    ell(ctx, 22, 20, 2, 2.4, '#fff');
    ell(ctx, 0, 10, 4, 2.6, 'rgba(220,150,160,.3)');
    ctx.restore();
  };

  SC.draw.vampire = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.7) * 1.0 * mood;
    var cape = Math.sin(t * 1.2) * 0.06 * mood;
    var wave = Math.sin(t * 2.6) * 0.16 * mood;
    var capeCol = '#3f2f6a', capeL = '#5a488c', lining = '#b8495a';

    // Cape derriere
    ctx.save();
    ctx.translate(-4, -56 + bob);
    ctx.rotate(cape);
    ctx.fillStyle = capeCol;
    ctx.beginPath();
    ctx.moveTo(-18, 0);
    ctx.quadraticCurveTo(-34, 20, -28, 54);
    ctx.quadraticCurveTo(-12, 48, 0, 52);
    ctx.quadraticCurveTo(14, 48, 26, 54);
    ctx.quadraticCurveTo(32, 22, 18, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = lining;
    ctx.beginPath();
    ctx.moveTo(-17, 0);
    ctx.quadraticCurveTo(-28, 22, -23, 48);
    ctx.quadraticCurveTo(-10, 43, 0, 47);
    ctx.quadraticCurveTo(12, 43, 22, 48);
    ctx.quadraticCurveTo(26, 22, 17, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Jambes et chaussures
    line(ctx, -7, -18 + bob, -8, -4 + bob, '#2f2a48', 7);
    line(ctx, 7, -18 + bob, 8, -4 + bob, '#2f2a48', 7);
    ell(ctx, -9, -2, 9, 4, '#2f2a48');
    ell(ctx, 9, -2, 9, 4, '#2f2a48');

    // Costume
    ell(ctx, 0, -38 + bob, 17, 22, '#2f2a48');
    ell(ctx, 0, -36 + bob, 12, 17, '#f4f0ff');
    ell(ctx, 0, -37 + bob, 3.4, 15, '#2f2a48');
    // Noeud papillon rouge
    ell(ctx, -4, -50 + bob, 5, 3.4, '#d9485a', 0.4);
    ell(ctx, 4, -50 + bob, 5, 3.4, '#d9485a', -0.4);
    ell(ctx, 0, -50 + bob, 2.4, 2.4, '#a83a4a');
    // Petits boutons
    ell(ctx, 0, -34 + bob, 1.8, 1.8, '#f2b441');
    ell(ctx, 0, -28 + bob, 1.8, 1.8, '#f2b441');

    // Bras qui salue poliment
    ctx.save();
    ctx.translate(14, -46 + bob);
    ctx.rotate(-0.3 + wave);
    ctx.strokeStyle = capeCol;
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(12, -2, 16, -16);
    ctx.stroke();
    ell(ctx, 17, -19, 5, 5, '#f2e2e8');
    ctx.restore();

    // Col releve
    ctx.fillStyle = capeCol;
    ctx.beginPath();
    ctx.moveTo(-16, -56 + bob);
    ctx.lineTo(-24, -72 + bob);
    ctx.lineTo(-6, -58 + bob);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(16, -56 + bob);
    ctx.lineTo(24, -72 + bob);
    ctx.lineTo(6, -58 + bob);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -19, -64 + bob, 3, 4, lining, -0.5);
    ell(ctx, 19, -64 + bob, 3, 4, lining, 0.5);

    // Tete
    var hx = 0, hy = -70 + bob;
    ell(ctx, hx, hy, 16, 15, '#f2e2e8');
    ell(ctx, hx + 1, hy + 2, 12, 11, '#fbf2f5');
    // Cheveux noirs avec pointe
    ctx.fillStyle = '#2b2638';
    ctx.beginPath();
    ctx.moveTo(-16, hy - 4);
    ctx.quadraticCurveTo(-15, hy - 21, 0, hy - 19);
    ctx.quadraticCurveTo(15, hy - 21, 16, hy - 4);
    ctx.quadraticCurveTo(9, hy - 10, 3, hy - 7);
    ctx.lineTo(0, hy - 3);
    ctx.lineTo(-3, hy - 7);
    ctx.quadraticCurveTo(-9, hy - 10, -16, hy - 4);
    ctx.closePath();
    ctx.fill();
    // Yeux
    ell(ctx, hx - 6, hy + 1, 4.4, 5, '#f7f4ec');
    ell(ctx, hx + 6, hy + 1, 4.4, 5, '#f7f4ec');
    ell(ctx, hx - 5.6, hy + 1.4, 2.2, 2.8, '#8a3a5a');
    ell(ctx, hx + 6.4, hy + 1.4, 2.2, 2.8, '#8a3a5a');
    ell(ctx, hx - 6.4, hy + 0.4, 0.9, 0.9, '#fff');
    ell(ctx, hx + 5.6, hy + 0.4, 0.9, 0.9, '#fff');
    // Sourcils
    ctx.strokeStyle = '#2b2638';
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx - 10, hy - 6);
    ctx.quadraticCurveTo(hx - 6, hy - 8, hx - 2, hy - 6);
    ctx.moveTo(hx + 2, hy - 6);
    ctx.quadraticCurveTo(hx + 6, hy - 8, hx + 10, hy - 6);
    ctx.stroke();
    // Sourire avec deux minuscules quenottes
    ctx.strokeStyle = '#8a4a5a';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(hx, hy + 8, 5, 0.25, Math.PI - 0.25);
    ctx.stroke();
    ell(ctx, hx - 3.4, hy + 11.4, 1.6, 2.6, '#fff');
    ell(ctx, hx + 3.4, hy + 11.4, 1.6, 2.6, '#fff');
    ell(ctx, hx - 11, hy + 6, 2.8, 1.8, 'rgba(235,150,170,.35)');
    ell(ctx, hx + 11, hy + 6, 2.8, 1.8, 'rgba(235,150,170,.35)');
  };

  SC.draw.scarecrow = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.5) * 1.1 * mood;
    var wave = Math.sin(t * 2.2) * 0.18 * mood;
    var tilt = Math.sin(t * 0.9 + 0.4) * 0.06 * mood;
    var straw = '#e8c15a', strawD = '#c9a03a';
    var shirt = '#b85a3a', patch = '#6f4a9a';

    // Jambes en pantalon rapiece
    line(ctx, -9, -24 + bob, -10, -6 + bob, '#5a4a6a', 11);
    line(ctx, 9, -24 + bob, 10, -6 + bob, '#5a4a6a', 11);
    ell(ctx, -11, -4 + bob, 11, 5, '#5a4a6a');
    ell(ctx, 11, -4 + bob, 11, 5, '#5a4a6a');
    // Rapiéçage
    ell(ctx, -10, -14 + bob, 5, 5, patch);
    ell(ctx, 10, -16 + bob, 4.4, 4.4, '#f2a03a');
    // Brins de paille aux chevilles
    ctx.strokeStyle = straw;
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    for (var s = -1; s <= 1; s += 2) {
      ctx.beginPath();
      ctx.moveTo(s * 11, -5 + bob);
      ctx.lineTo(s * 16, -1 + bob);
      ctx.moveTo(s * 11, -5 + bob);
      ctx.lineTo(s * 14, -8 + bob);
      ctx.stroke();
    }

    // Chemise
    ell(ctx, 0, -40 + bob, 20, 21, shirt);
    ell(ctx, 0, -38 + bob, 15, 17, '#d97a52');
    // Carreaux
    ctx.strokeStyle = 'rgba(120,55,40,.35)';
    ctx.lineWidth = 1.4;
    for (var gx = -12; gx <= 12; gx += 8) {
      ctx.beginPath();
      ctx.moveTo(gx, -56 + bob);
      ctx.lineTo(gx, -22 + bob);
      ctx.stroke();
    }
    for (var gy = -52; gy <= -30; gy += 8) {
      ctx.beginPath();
      ctx.moveTo(-17, gy + bob);
      ctx.lineTo(17, gy + bob);
      ctx.stroke();
    }
    ell(ctx, -8, -44 + bob, 5, 5, patch);
    ell(ctx, 9, -34 + bob, 4, 4, '#f2c14a');

    // Bras en croix avec manches
    var drawArm = function (side, swing) {
      ctx.save();
      ctx.translate(side * 17, -50 + bob);
      ctx.rotate(side * (-0.12 - swing));
      ctx.strokeStyle = shirt;
      ctx.lineWidth = 13;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(side * 26, -2);
      ctx.stroke();
      ctx.strokeStyle = '#f2a03a';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(side * 26, -2);
      ctx.lineTo(side * 27, -2);
      ctx.stroke();
      // Main en paille
      ctx.strokeStyle = straw;
      ctx.lineWidth = 2.8;
      for (var h = -1; h <= 1; h++) {
        ctx.beginPath();
        ctx.moveTo(side * 26, -2 + h * 2);
        ctx.lineTo(side * 38, -2 + h * 6);
        ctx.stroke();
      }
      ctx.restore();
    };
    drawArm(-1, -wave);
    drawArm(1, wave);

    // Brins de paille au col
    ctx.strokeStyle = straw;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-8, -55 + bob);
    ctx.lineTo(-11, -48 + bob);
    ctx.moveTo(0, -55 + bob);
    ctx.lineTo(0, -47 + bob);
    ctx.moveTo(8, -55 + bob);
    ctx.lineTo(11, -48 + bob);
    ctx.stroke();

    // Tete en toile de jute
    ctx.save();
    ctx.translate(0, -68 + bob);
    ctx.rotate(tilt);
    ell(ctx, 0, 0, 17, 16, '#d9b98a');
    ell(ctx, 2, 2, 13, 12, '#e8cba0');
    // Yeux boutons
    ell(ctx, -6, -2, 5, 5, '#f2a03a');
    ell(ctx, 6, -2, 5, 5, '#7a5a9f');
    ell(ctx, -6, -2, 2, 2, '#2b2118');
    ell(ctx, 6, -2, 2, 2, '#2b2118');
    ell(ctx, -7, -3, 1, 1, '#fff');
    ell(ctx, 5, -3, 1, 1, '#fff');
    // Nez triangle
    ctx.fillStyle = '#b86a3a';
    ctx.beginPath();
    ctx.moveTo(0, 1);
    ctx.lineTo(-3.4, 7);
    ctx.lineTo(3.4, 7);
    ctx.closePath();
    ctx.fill();
    // Sourire cousu
    ctx.strokeStyle = '#5a3f2a';
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 8, 6.4, 0.25, Math.PI - 0.25);
    ctx.stroke();
    for (var st = -2; st <= 2; st++) {
      var sx = st * 3;
      var sy = 8 + Math.sqrt(Math.max(0, 40 - sx * sx)) * 0.75;
      line(ctx, sx - 1.4, sy, sx + 1.4, sy, '#5a3f2a', 1.2);
    }
    // Joues
    ell(ctx, -11, 5, 3, 2, 'rgba(230,140,110,.4)');
    ell(ctx, 11, 5, 3, 2, 'rgba(230,140,110,.4)');
    // Chapeau de paille tout mou
    ctx.fillStyle = '#b8863a';
    ctx.beginPath();
    ctx.moveTo(-13, -13);
    ctx.quadraticCurveTo(-5, -36, 16, -28);
    ctx.quadraticCurveTo(9, -20, 16, -11);
    ctx.closePath();
    ctx.fill();
    ell(ctx, 0, -12, 24, 6, '#c9964a');
    ell(ctx, 0, -13, 22, 4, '#d9a85a');
    ctx.strokeStyle = patch;
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.moveTo(-13, -15);
    ctx.quadraticCurveTo(0, -20, 14, -14);
    ctx.stroke();
    ell(ctx, 4, -24, 2.2, 2.2, '#f2c14a');
    ctx.restore();
  };
})(window.SC);
