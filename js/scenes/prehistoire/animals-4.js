(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.quetzalcoatlus = function (ctx, t, mood) {
    var flap = Math.sin(t * 4) * 0.24;
    var bob = Math.sin(t * 1.8) * 1.6 * mood;
    var tan = '#c9a878', tanD = '#9a7a50', tanL = '#e8d0a4', cream = '#f7eed8', beak = '#e8c87a', beakD = '#b8944a', crest = '#d96a4a', crestD = '#b84a32', dark = '#3a2a18';

    ctx.save();
    ctx.translate(0, -64 + bob);
    // Immenses ailes membraneuses
    var drawWing = function (side) {
      ctx.save();
      ctx.scale(side, 1);
      ctx.rotate(flap * 0.35);
      ctx.beginPath();
      ctx.moveTo(4, -4);
      ctx.lineTo(30, -26);
      ctx.quadraticCurveTo(72, -16, 96, -2);
      ctx.quadraticCurveTo(60, 4, 42, 14);
      ctx.quadraticCurveTo(24, 16, 8, 10);
      ctx.closePath();
      ctx.fillStyle = tan;
      ctx.fill();
      ctx.strokeStyle = tanD;
      ctx.lineWidth = 2;
      ctx.stroke();
      ell(ctx, 42, -2, 26, 8, 'rgba(240,214,170,.4)', -0.2);
      // Doigts d'aile
      ctx.strokeStyle = tanD;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(6, -2);
      ctx.lineTo(30, -26);
      ctx.lineTo(76, -8);
      ctx.moveTo(30, -26);
      ctx.lineTo(42, 12);
      ctx.stroke();
      ell(ctx, 30, -26, 3.6, 2.6, cream, -0.4);
      // Rayures
      ctx.strokeStyle = 'rgba(140,100,60,.3)';
      ctx.lineWidth = 1.4;
      for (var r = 0; r < 3; r++) {
        ctx.beginPath();
        ctx.moveTo(48 + r * 10, -6 + r * 2);
        ctx.lineTo(56 + r * 8, 6 + r * 2);
        ctx.stroke();
      }
      ctx.restore();
    };
    drawWing(-1);
    drawWing(1);
    // Corps leger
    ell(ctx, 0, 2, 13, 16, tan);
    ell(ctx, 0, 6, 9, 10, cream);
    // Long cou
    ctx.strokeStyle = tan;
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, -10);
    ctx.quadraticCurveTo(-2, -30, 4, -42);
    ctx.stroke();
    ctx.strokeStyle = cream;
    ctx.lineWidth = 4.4;
    ctx.beginPath();
    ctx.moveTo(-2, -10);
    ctx.quadraticCurveTo(-4, -30, 2, -42);
    ctx.stroke();
    // Petites pattes repliees
    ctx.strokeStyle = tanD;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-5, 16);
    ctx.lineTo(-9, 24);
    ctx.moveTo(5, 16);
    ctx.lineTo(9, 24);
    ctx.stroke();
    // Tete et bec immense
    var hx = 6, hy = -46;
    ell(ctx, hx, hy, 13, 10, tan);
    ell(ctx, hx + 3, hy + 3, 9, 7, cream);
    // Grande crete en arriere
    ctx.fillStyle = crest;
    ctx.beginPath();
    ctx.moveTo(hx - 4, hy - 10);
    ctx.quadraticCurveTo(hx - 22, hy - 30, hx - 34, hy - 18);
    ctx.quadraticCurveTo(hx - 20, hy - 16, hx - 6, hy - 2);
    ctx.closePath();
    ctx.fill();
    ell(ctx, hx - 16, hy - 16, 8, 2.4, crestD, -0.3);
    // Long bec sans dents
    ctx.fillStyle = beak;
    ctx.beginPath();
    ctx.moveTo(hx + 8, hy - 4);
    ctx.lineTo(hx + 52, hy + 4);
    ctx.lineTo(hx + 8, hy + 9);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = beakD;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(hx + 10, hy + 3);
    ctx.lineTo(hx + 46, hy + 5);
    ctx.stroke();
    ell(ctx, hx + 28, hy + 1, 13, 1.6, 'rgba(255,246,210,.5)', 0.05);
    // Oeil
    ell(ctx, hx + 3, hy - 2, 3.8, 4, '#f7f4ec');
    ell(ctx, hx + 3.8, hy - 2, 2.2, 2.4, dark);
    ell(ctx, hx + 3, hy - 3, 0.8, 0.8, '#fff');
    ctx.restore();
  };

  SC.draw.mammouth = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.2) * 0.8 * mood;
    var step = Math.sin(t * 3.0) * 0.08 * mood;
    var trunk = Math.sin(t * 1.8) * 0.12 * mood;
    var fur = '#8a6a4a', furD = '#6a4e32', furL = '#b08a62', cream = '#e8d4b0', tusk = '#f7f0dc', tuskD = '#d9c8a0', dark = '#2f2014', pink = '#d9a89a';

    ctx.save();
    ctx.translate(0, -10);
    // Pattes colonnes
    ctx.strokeStyle = furD;
    ctx.lineWidth = 20;
    ctx.lineCap = 'round';
    var sw = step * 10;
    ctx.beginPath();
    ctx.moveTo(-30, 4);
    ctx.lineTo(-32 + sw, 22);
    ctx.moveTo(-12, 6);
    ctx.lineTo(-10 - sw, 23);
    ctx.moveTo(16, 6);
    ctx.lineTo(18 + sw, 23);
    ctx.moveTo(32, 4);
    ctx.lineTo(34 - sw, 22);
    ctx.stroke();
    ell(ctx, -32 + sw, 23, 11, 5, dark);
    ell(ctx, -10 - sw, 24, 11, 5, dark);
    ell(ctx, 18 + sw, 24, 11, 5, dark);
    ell(ctx, 34 - sw, 23, 11, 5, dark);
    // Corps massif et laineux
    ell(ctx, 0, -14 + bob, 50, 30, fur, 0.03);
    ell(ctx, 0, -6 + bob, 40, 18, cream);
    // Touffes de laine
    for (var f = 0; f < 12; f++) {
      var fx = -40 + f * 7.4;
      var fy = -36 + bob + Math.sin(f * 1.4) * 5;
      ell(ctx, fx, fy, 9, 7, f % 2 ? furL : furD, (f % 3 - 1) * 0.2);
    }
    // Grosse bosse de graisse
    ell(ctx, -14, -34 + bob, 20, 12, furL, -0.2);
    // Petite queue
    ell(ctx, -50, -16 + bob, 8, 4.4, furD, 0.2);
    // Oreille
    ell(ctx, 34, -26 + bob, 9, 11, furD, 0.2);
    ell(ctx, 34, -26 + bob, 5, 6, pink, 0.2);
    ell(ctx, 38, -28 + bob, 5, 6, fur, 0.2);
    // Tete
    var hx = 44, hy = -22 + bob;
    ell(ctx, hx, hy, 26, 24, fur);
    ell(ctx, hx + 8, hy + 6, 18, 15, furL);
    // Toupet sur la tete
    ell(ctx, hx - 2, hy - 20, 12, 6, furL, -0.1);
    ell(ctx, hx + 6, hy - 18, 9, 5, furD, 0.2);
    // Grand oeil doux
    ell(ctx, hx + 8, hy - 6, 4.4, 4.8, '#f7f4ec');
    ell(ctx, hx + 8.8, hy - 6, 2.6, 2.8, dark);
    ell(ctx, hx + 8, hy - 7.2, 0.9, 0.9, '#fff');
    ell(ctx, hx + 12, hy + 4, 5, 2.8, 'rgba(230,160,150,.35)');
    // Longues defenses recourbees
    ctx.strokeStyle = tuskD;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx + 16, hy + 14);
    ctx.quadraticCurveTo(hx + 44, hy + 22, hx + 40, hy - 4);
    ctx.stroke();
    ctx.strokeStyle = tusk;
    ctx.lineWidth = 5.4;
    ctx.beginPath();
    ctx.moveTo(hx + 17, hy + 13);
    ctx.quadraticCurveTo(hx + 42, hy + 20, hx + 39, hy - 3);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(hx + 10, hy + 16);
    ctx.quadraticCurveTo(hx + 34, hy + 26, hx + 30, hy + 4);
    ctx.stroke();
    // Trompe qui ondule
    ctx.strokeStyle = fur;
    ctx.lineWidth = 16;
    ctx.beginPath();
    ctx.moveTo(hx + 16, hy + 10);
    ctx.quadraticCurveTo(hx + 34, hy + 26 + trunk * 20, hx + 44, hy + 38 + trunk * 26);
    ctx.stroke();
    ctx.strokeStyle = furL;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(hx + 14, hy + 9);
    ctx.quadraticCurveTo(hx + 32, hy + 25 + trunk * 20, hx + 42, hy + 37 + trunk * 26);
    ctx.stroke();
    ell(ctx, hx + 44, hy + 39 + trunk * 26, 6, 4.4, furD, 0.4);
    // Anneaux de la trompe
    ctx.strokeStyle = 'rgba(60,40,22,.35)';
    ctx.lineWidth = 1.8;
    for (var r = 0; r < 4; r++) {
      var k = r / 4;
      ctx.beginPath();
      ctx.moveTo(hx + 20 + k * 18, hy + 14 + k * 20 + trunk * 18 * k);
      ctx.lineTo(hx + 28 + k * 14, hy + 12 + k * 22 + trunk * 18 * k);
      ctx.stroke();
    }
    ctx.restore();
  };

  SC.draw.trex = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.0) * 1.0 * mood;
    var jaw = Math.sin(t * 1.6) * 0.08 * mood;
    var roar = 0.5 + 0.5 * Math.sin(t * 1.2);
    var step = Math.sin(t * 3.4) * 0.1 * mood;
    var green = '#7a8a5a', greenD = '#5a6a3e', greenL = '#a8b87a', cream = '#e8e0c0', stripe = '#4f5f36', tooth = '#fffdf4', dark = '#2f2a1e', mouth = '#8a3a3a', tongue = '#d96a6a';

    ctx.save();
    ctx.translate(0, -14);
    // Grande queue
    ctx.save();
    ctx.translate(-34, -26 + bob);
    ctx.rotate(0.1 + Math.sin(t * 2) * 0.06);
    ctx.strokeStyle = greenD;
    ctx.lineWidth = 30;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-34, -8, -72, 6);
    ctx.stroke();
    ctx.strokeStyle = green;
    ctx.lineWidth = 20;
    ctx.beginPath();
    ctx.moveTo(0, -1);
    ctx.quadraticCurveTo(-34, -9, -71, 5);
    ctx.stroke();
    ctx.strokeStyle = stripe;
    ctx.lineWidth = 3;
    for (var s = 0; s < 4; s++) {
      ctx.beginPath();
      ctx.moveTo(-16 - s * 14, -14 - s);
      ctx.lineTo(-20 - s * 14, 2 - s * 0.6);
      ctx.stroke();
    }
    ctx.restore();
    // Cuisses puissantes
    ell(ctx, -14, -18 + bob, 28, 24, greenD);
    ell(ctx, -12, -20 + bob, 20, 16, green);
    // Pattes arriere et pieds a griffes
    ctx.strokeStyle = greenD;
    ctx.lineWidth = 18;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-16, 0 + bob);
    ctx.lineTo(-24, 22);
    ctx.lineTo(-12 + step * 22, 38);
    ctx.moveTo(-4, 0 + bob);
    ctx.lineTo(6, 22);
    ctx.lineTo(18 - step * 22, 38);
    ctx.stroke();
    ell(ctx, -12 + step * 22, 40, 14, 5.4, greenD);
    ell(ctx, 18 - step * 22, 40, 14, 5.4, greenD);
    ctx.strokeStyle = '#f2ead8';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-2 + step * 22, 42);
    ctx.lineTo(0 + step * 22, 37);
    ctx.moveTo(28 - step * 22, 42);
    ctx.lineTo(30 - step * 22, 37);
    ctx.stroke();
    // Corps et poitrine
    ell(ctx, -2, -32 + bob, 34, 26, green, -0.18);
    ell(ctx, 2, -26 + bob, 26, 17, cream, -0.15);
    ell(ctx, -10, -48 + bob, 26, 12, greenL, -0.15);
    // Petits bras rigolos
    ctx.strokeStyle = greenD;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(16, -30 + bob);
    ctx.lineTo(28, -24 + bob);
    ctx.lineTo(32, -30 + bob);
    ctx.stroke();
    ell(ctx, 32, -31 + bob, 4, 2.6, greenD, 0.4);
    // Cou epais
    ctx.strokeStyle = green;
    ctx.lineWidth = 26;
    ctx.beginPath();
    ctx.moveTo(8, -44 + bob);
    ctx.quadraticCurveTo(18, -60 + bob, 22, -72 + bob);
    ctx.stroke();
    ctx.strokeStyle = cream;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(16, -44 + bob);
    ctx.quadraticCurveTo(24, -60 + bob, 28, -70 + bob);
    ctx.stroke();
    // Grande tete massive
    var hx = 26, hy = -82 + bob;
    ell(ctx, hx, hy, 32, 25, green);
    ell(ctx, hx + 6, hy + 6, 24, 16, greenL);
    // Crete sourciliere
    ell(ctx, hx + 2, hy - 14, 20, 5, greenD, -0.1);
    ell(ctx, hx + 22, hy - 4, 6, 4, greenD, 0.2);
    // Oeil
    ell(ctx, hx + 10, hy - 6, 5.4, 5.8, '#f7f4ec');
    ell(ctx, hx + 11, hy - 6, 3, 3.4, '#e8b02a');
    ell(ctx, hx + 11.4, hy - 6, 1.6, 2, dark);
    ell(ctx, hx + 10, hy - 7.6, 1, 1, '#fff');
    // Grande machoire ouverte
    ctx.save();
    ctx.translate(hx + 12, hy + 10);
    ctx.rotate(0.08 + jaw + roar * 0.1);
    ctx.fillStyle = mouth;
    ctx.beginPath();
    ctx.moveTo(-4, -4);
    ctx.quadraticCurveTo(26, -2, 38, 6);
    ctx.quadraticCurveTo(24, 22, -4, 14);
    ctx.closePath();
    ctx.fill();
    ell(ctx, 12, 8, 10, 4, tongue, 0.1);
    // Dents inferieures
    for (var d = 0; d < 5; d++) {
      ell(ctx, 4 + d * 6, -2, 2.2, 4, tooth, 0.05);
    }
    ctx.restore();
    // Machoire superieure et dents
    ctx.fillStyle = green;
    ctx.beginPath();
    ctx.moveTo(hx + 8, hy + 2);
    ctx.quadraticCurveTo(hx + 38, hy + 4, hx + 58, hy + 10);
    ctx.quadraticCurveTo(hx + 42, hy + 16, hx + 8, hy + 12);
    ctx.closePath();
    ctx.fill();
    for (var d2 = 0; d2 < 6; d2++) {
      ell(ctx, hx + 16 + d2 * 6, hy + 12, 2.2, 4.4, tooth, -0.05);
    }
    // Narine
    ell(ctx, hx + 46, hy + 5, 2.4, 1.6, dark);
    // Petites plumes sur la nuque
    ell(ctx, hx - 18, hy - 14, 10, 4, greenD, -0.5);
    ell(ctx, hx - 22, hy - 8, 8, 3.4, stripe, -0.2);
    // Souffle de rugissement
    if (roar > 0.5) {
      for (var b = 0; b < 3; b++) {
        ell(ctx, hx + 62 + b * 8, hy + 12 + Math.sin(t * 3 + b) * 4, 5 - b, 3 - b * 0.4, 'rgba(240,230,200,' + (0.3 * (roar - 0.5) * 2).toFixed(2) + ')');
      }
    }
    ctx.restore();
  };

  SC.draw.brachiosaurus = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.8) * 1.0 * mood;
    var neck = Math.sin(t * 1.1) * 0.1 * mood;
    var chew = Math.sin(t * 3.0) * 1.4;
    var green = '#8a9a7a', greenD = '#6a7a5a', greenL = '#b8c8a8', cream = '#f2eed4', dark = '#2f3a2a', spot = '#6a7a5a';

    ctx.save();
    ctx.translate(0, -10);
    // Longue queue
    ctx.save();
    ctx.translate(-38, -18 + bob);
    ctx.rotate(0.08 + Math.sin(t * 1.4) * 0.05);
    ctx.strokeStyle = greenD;
    ctx.lineWidth = 20;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-36, 4, -74, -12);
    ctx.stroke();
    ctx.strokeStyle = green;
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.moveTo(0, -1);
    ctx.quadraticCurveTo(-36, 3, -73, -13);
    ctx.stroke();
    ell(ctx, -76, -13, 5, 4, greenD);
    ctx.restore();
    // Pattes colonnes
    ctx.strokeStyle = greenD;
    ctx.lineWidth = 20;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-24, 2);
    ctx.lineTo(-26, 26);
    ctx.moveTo(-8, 4);
    ctx.lineTo(-6, 27);
    ctx.moveTo(16, 4);
    ctx.lineTo(18, 27);
    ctx.moveTo(30, 2);
    ctx.lineTo(32, 26);
    ctx.stroke();
    ell(ctx, -26, 27, 11, 5, dark);
    ell(ctx, -6, 28, 11, 5, dark);
    ell(ctx, 18, 28, 11, 5, dark);
    ell(ctx, 32, 27, 11, 5, dark);
    // Corps massif
    ell(ctx, 2, -14 + bob, 42, 24, green, 0.03);
    ell(ctx, 2, -6 + bob, 33, 13, cream);
    ell(ctx, -2, -28 + bob, 30, 10, greenL, 0.03);
    // Taches
    ell(ctx, -16, -24 + bob, 5, 4, spot, 0.2);
    ell(ctx, 4, -28 + bob, 4.4, 3.4, spot, -0.1);
    ell(ctx, 18, -22 + bob, 4, 3, spot, 0.3);
    ell(ctx, -8, -14 + bob, 4, 3, spot, 0.2);
    // Très long cou qui monte vers la canopee
    ctx.strokeStyle = green;
    ctx.lineWidth = 19;
    ctx.beginPath();
    ctx.moveTo(30, -24 + bob);
    ctx.bezierCurveTo(46, -54 + bob, 42 + neck * 30, -96 + bob, 56 + neck * 30, -112 + bob);
    ctx.stroke();
    ctx.strokeStyle = cream;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(36, -24 + bob);
    ctx.bezierCurveTo(51, -54 + bob, 47 + neck * 30, -92 + bob, 60 + neck * 30, -108 + bob);
    ctx.stroke();
    // Petites feuilles sur le cou
    ell(ctx, 40, -60 + bob, 6, 3, greenD, -0.5);
    ell(ctx, 44, -82 + bob, 5, 2.6, greenD, -0.3);
    // Petite tete et long museau
    var hx = 60 + neck * 30, hy = -116 + bob;
    ell(ctx, hx, hy, 16, 11, green);
    ell(ctx, hx + 6, hy + 2, 11, 7, greenL);
    ell(ctx, hx + 14, hy + 1, 6, 4, greenD);
    // Crete nasale arrondie
    ell(ctx, hx + 4, hy - 9, 8, 4.4, greenL, -0.1);
    // Oeil
    ell(ctx, hx + 3, hy - 3, 3.6, 3.8, '#f7f4ec');
    ell(ctx, hx + 3.8, hy - 3, 2, 2.2, dark);
    ell(ctx, hx + 3, hy - 4, 0.7, 0.7, '#fff');
    // Bouche qui broute
    ell(ctx, hx + 16, hy + 4 + chew * 0.3, 3, 2, 'rgba(230,170,150,.4)');
    // Brin de feuillage
    ctx.strokeStyle = '#7fb04a';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(hx + 18, hy + 3);
    ctx.lineTo(hx + 32, hy - 2 + chew * 2);
    ctx.moveTo(hx + 18, hy + 5);
    ctx.lineTo(hx + 30, hy + 8 - chew * 2);
    ctx.stroke();
    ell(ctx, hx + 32, hy - 2 + chew * 2, 6, 3.4, '#8fc05a', -0.3);
    ell(ctx, hx + 30, hy + 8 - chew * 2, 5, 3, '#7fb04a', 0.3);
    ctx.restore();
  };

  SC.draw.spinosaurus = function (ctx, t, mood) {
    var wag = Math.sin(t * 2.6 + 0.2) * 0.14 * mood;
    var jaw = Math.sin(t * 1.8) * 0.08 * mood;
    var green = '#6a8a7a', greenD = '#4a6a5a', greenL = '#9ac0a8', cream = '#e8f0e0', sail = '#d97a5a', sailD = '#b85a42', sailL = '#f2a47a', tooth = '#fffdf4', dark = '#1f2f28', mouth = '#8a3a4a', spot = '#3f5a4e';

    ctx.save();
    ctx.translate(0, -32);
    // Longue queue de crocodile
    ctx.save();
    ctx.translate(-34, 2);
    ctx.rotate(wag);
    ctx.strokeStyle = greenD;
    ctx.lineWidth = 24;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-30, -4, -64, 6);
    ctx.stroke();
    ctx.strokeStyle = green;
    ctx.lineWidth = 15;
    ctx.beginPath();
    ctx.moveTo(0, -1);
    ctx.quadraticCurveTo(-30, -5, -63, 5);
    ctx.stroke();
    ctx.restore();
    // Grande voile dorsale
    ctx.beginPath();
    ctx.moveTo(-28, -12);
    ctx.quadraticCurveTo(-10, -62, 14, -66);
    ctx.quadraticCurveTo(28, -44, 30, -14);
    ctx.closePath();
    ctx.fillStyle = sailD;
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-22, -14);
    ctx.quadraticCurveTo(-8, -56, 12, -60);
    ctx.quadraticCurveTo(23, -42, 25, -16);
    ctx.closePath();
    ctx.fillStyle = sail;
    ctx.fill();
    // Rayons de la voile
    ctx.strokeStyle = 'rgba(255,220,190,.45)';
    ctx.lineWidth = 2;
    for (var r = 0; r < 5; r++) {
      var k = r / 4;
      ctx.beginPath();
      ctx.moveTo(-18 + k * 38, -14);
      ctx.lineTo(-10 + k * 30, -52 + Math.abs(k - 0.5) * 16);
      ctx.stroke();
    }
    ell(ctx, 0, -40, 12, 8, 'rgba(255,220,190,.3)', -0.2);

    // Corps allonge
    ell(ctx, 0, 2, 36, 21, green, -0.05);
    ell(ctx, 0, 8, 28, 12, cream);
    ell(ctx, -4, -9, 26, 8, greenL, -0.08);
    // Taches
    ell(ctx, -16, -2, 4, 3, spot, 0.2);
    ell(ctx, -4, -8, 3.6, 2.6, spot, -0.1);
    ell(ctx, 10, 0, 3.4, 2.6, spot, 0.2);
    // Pattes palmées
    ctx.strokeStyle = greenD;
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-12, 16);
    ctx.lineTo(-18, 28);
    ctx.lineTo(-8, 30);
    ctx.moveTo(14, 16);
    ctx.lineTo(20, 28);
    ctx.lineTo(12, 30);
    ctx.stroke();
    // Longue queue museau de crocodile
    var hx = 36, hy = -8;
    ell(ctx, hx, hy, 20, 13, green);
    ell(ctx, hx + 3, hy + 4, 14, 9, greenL);
    // Long museau
    ctx.fillStyle = green;
    ctx.beginPath();
    ctx.moveTo(hx + 10, hy - 6);
    ctx.quadraticCurveTo(hx + 44, hy - 4, hx + 56, hy + 2);
    ctx.quadraticCurveTo(hx + 40, hy + 8, hx + 10, hy + 8);
    ctx.closePath();
    ctx.fill();
    ell(ctx, hx + 34, hy - 1, 14, 2.4, 'rgba(232,244,230,.4)', -0.05);
    // Narine au bout du museau
    ell(ctx, hx + 50, hy, 2.4, 1.8, dark);
    // Mâchoire inférieure ouverte
    ctx.save();
    ctx.translate(hx + 12, hy + 8);
    ctx.rotate(0.04 + jaw);
    // Intérieur de la bouche
    ctx.fillStyle = mouth;
    ctx.beginPath();
    ctx.moveTo(0, -2);
    ctx.quadraticCurveTo(20, -3, 36, 1);
    ctx.quadraticCurveTo(24, 8, 0, 7);
    ctx.closePath();
    ctx.fill();
    // Mâchoire inférieure
    ctx.fillStyle = greenD;
    ctx.beginPath();
    ctx.moveTo(-2, 3);
    ctx.quadraticCurveTo(18, 4, 38, 2);
    ctx.quadraticCurveTo(24, 13, -2, 12);
    ctx.closePath();
    ctx.fill();
    // Dents de la mâchoire inférieure (relatives à la mâchoire)
    ctx.fillStyle = tooth;
    for (var d = 0; d < 6; d++) {
      var txl = 6 + d * 5.2;
      ctx.beginPath();
      ctx.moveTo(txl, 4);
      ctx.lineTo(txl + 2, 0);
      ctx.lineTo(txl + 4, 4);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    // Dents de la mâchoire supérieure, accrochées au museau
    ctx.fillStyle = tooth;
    for (var d2 = 0; d2 < 7; d2++) {
      var txu = hx + 16 + d2 * 4.8;
      var tyu = hy + 6.4 + d2 * 0.15;
      ctx.beginPath();
      ctx.moveTo(txu, tyu);
      ctx.lineTo(txu + 2.2, tyu + 5.4);
      ctx.lineTo(txu + 4.4, tyu);
      ctx.closePath();
      ctx.fill();
    }
    // Oeil
    ell(ctx, hx + 4, hy - 3, 4, 4.2, '#f7f4ec');
    ell(ctx, hx + 4.8, hy - 3, 2.2, 2.4, dark);
    ell(ctx, hx + 4, hy - 4, 0.8, 0.8, '#fff');
    // Petite crete de la tete
    ell(ctx, hx - 8, hy - 9, 8, 3.4, sail, -0.3);
    // Bulles
    for (var b = 0; b < 3; b++) {
      ell(ctx, hx + 58 + b * 6, hy - 8 - b * 6, 2.6 - b * 0.4, 2.6 - b * 0.4, 'rgba(220,240,250,.45)');
    }
    ctx.restore();
  };

  SC.draw.megalodon = function (ctx, t, mood) {
    var wag = Math.sin(t * 2.8 + 0.2) * 0.16 * mood;
    var jaw = Math.sin(t * 1.6) * 0.07 * mood;
    var grey = '#5a6a7a', greyD = '#3f4e5e', greyL = '#c0ccd4', cream = '#f2f4f2', tooth = '#fffdf4', dark = '#161f28', mouth = '#7a2a3a', gill = '#3a4858';

    ctx.save();
    ctx.translate(0, -38);
    // Grande queue en croissant
    ctx.save();
    ctx.translate(-56, -4);
    ctx.rotate(wag);
    ctx.fillStyle = greyD;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-24, -40, -44, -42);
    ctx.quadraticCurveTo(-28, -16, -32, -2);
    ctx.quadraticCurveTo(-20, 18, -36, 32);
    ctx.quadraticCurveTo(-16, 18, 0, 0);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -16, -4, 14, 4, grey, 0.5);
    ctx.restore();
    // Corps massif gris
    ctx.beginPath();
    ctx.moveTo(-56, -4);
    ctx.bezierCurveTo(-36, -34, 26, -40, 54, -10);
    ctx.quadraticCurveTo(66, 0, 52, 8);
    ctx.bezierCurveTo(22, 26, -30, 22, -56, 6);
    ctx.closePath();
    ctx.fillStyle = grey;
    ctx.fill();
    // Ventre clair
    ctx.beginPath();
    ctx.moveTo(-48, 4);
    ctx.bezierCurveTo(-28, 18, 20, 22, 48, 8);
    ctx.quadraticCurveTo(22, 18, -8, 16);
    ctx.quadraticCurveTo(-30, 14, -48, 4);
    ctx.closePath();
    ctx.fillStyle = cream;
    ctx.fill();
    ell(ctx, -8, -22, 34, 9, greyL, -0.05);
    // Grand aileron dorsal
    ctx.fillStyle = greyD;
    ctx.beginPath();
    ctx.moveTo(-4, -32);
    ctx.quadraticCurveTo(8, -68, 34, -30);
    ctx.closePath();
    ctx.fill();
    ell(ctx, 6, -44, 10, 4, 'rgba(200,212,220,.35)', -0.4);
    // Aileron caudal secondaire
    ell(ctx, -44, -18, 12, 5, greyD, -0.4);
    // Grandes nageoires pectorales
    ell(ctx, 18, 18, 26, 8, greyD, 0.45 + Math.sin(t * 2) * 0.06);
    ell(ctx, 20, 16, 18, 4.4, grey, 0.45);
    // Branchies
    ctx.strokeStyle = gill;
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    for (var g = 0; g < 5; g++) {
      ctx.beginPath();
      ctx.moveTo(4 + g * 6, -10);
      ctx.quadraticCurveTo(8 + g * 6, 0, 4 + g * 6, 10);
      ctx.stroke();
    }
    // Tete enorme
    var hx = 50, hy = -6;
    ell(ctx, hx, hy, 30, 24, grey);
    ell(ctx, hx + 4, hy + 8, 22, 14, cream);
    ell(ctx, hx + 18, hy - 2, 10, 3.4, greyL, -0.1);
    // Oeil noir
    ell(ctx, hx + 2, hy - 6, 4.6, 5, '#f2f4f2');
    ell(ctx, hx + 2.8, hy - 6, 2.8, 3.2, dark);
    ell(ctx, hx + 2, hy - 7.4, 0.9, 0.9, '#fff');
    // Narine
    ell(ctx, hx + 24, hy - 8, 2.4, 1.6, dark);
    // Grande gueule ouverte avec rangees de dents
    ctx.save();
    ctx.translate(hx + 6, hy + 10);
    ctx.rotate(0.06 + jaw);
    ctx.fillStyle = mouth;
    ctx.beginPath();
    ctx.moveTo(-4, -6);
    ctx.quadraticCurveTo(18, -4, 28, 2);
    ctx.quadraticCurveTo(16, 18, -4, 14);
    ctx.closePath();
    ctx.fill();
    for (var d = 0; d < 5; d++) {
      ctx.fillStyle = tooth;
      ctx.beginPath();
      ctx.moveTo(2 + d * 5, -4);
      ctx.lineTo(6 + d * 5, 4);
      ctx.lineTo(9 + d * 5, -3);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(2 + d * 5, 12);
      ctx.lineTo(6 + d * 5, 4);
      ctx.lineTo(9 + d * 5, 13);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    // Machoire superieure et dents
    ctx.fillStyle = grey;
    ctx.beginPath();
    ctx.moveTo(hx + 4, hy + 2);
    ctx.quadraticCurveTo(hx + 28, hy - 4, hx + 40, hy + 4);
    ctx.quadraticCurveTo(hx + 28, hy + 10, hx + 4, hy + 10);
    ctx.closePath();
    ctx.fill();
    for (var d2 = 0; d2 < 6; d2++) {
      ctx.fillStyle = tooth;
      ctx.beginPath();
      ctx.moveTo(hx + 14 + d2 * 5, hy + 8);
      ctx.lineTo(hx + 18 + d2 * 5, hy + 16);
      ctx.lineTo(hx + 22 + d2 * 5, hy + 8);
      ctx.closePath();
      ctx.fill();
    }
    // Cicatrices claires
    ell(ctx, -20, -16, 8, 1.6, 'rgba(220,230,236,.35)', 0.4);
    ell(ctx, -10, -20, 6, 1.4, 'rgba(220,230,236,.3)', 0.3);
    // Bulles
    for (var b = 0; b < 4; b++) {
      ell(ctx, hx + 36 + b * 7, hy - 16 - b * 6, 3 - b * 0.4, 3 - b * 0.4, 'rgba(220,240,250,.45)');
    }
    ctx.restore();
  };
})(window.SC);
