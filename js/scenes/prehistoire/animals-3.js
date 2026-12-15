(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.archaeopteryx = function (ctx, t, mood) {
    var flap = Math.sin(t * 14) * 0.32;
    var bob = Math.sin(t * 2.6) * 1.2 * mood;
    var brown = '#a8784a', brownD = '#7a5432', brownL = '#d8b084', cream = '#f2ead0', feather = '#c9985a', tip = '#3a2c1e', dark = '#2f2014';

    ctx.save();
    ctx.translate(0, -26 + bob);
    // Longue queue osseuse a plumes symetriques
    ctx.save();
    ctx.translate(-16, 4);
    ctx.rotate(0.08 + Math.sin(t * 2.2) * 0.05);
    ctx.strokeStyle = brownD;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-44, 6);
    ctx.stroke();
    var tailFeathers = [[-44, 6, 0.12, 22], [-40, 2, -0.3, 20], [-40, 10, 0.5, 20]];
    for (var tf = 0; tf < tailFeathers.length; tf++) {
      var ft = tailFeathers[tf];
      ctx.save();
      ctx.translate(ft[0], ft[1]);
      ctx.rotate(ft[2]);
      ell(ctx, -ft[3] * 0.5, 0, ft[3] * 0.5, 5, tf === 1 ? feather : brown, 0);
      ell(ctx, -ft[3] * 0.9, 0, 4.4, 4, tf === 1 ? tip : brownD, 0);
      line(ctx, 0, 0, -ft[3], 0, dark, 1.2);
      ctx.restore();
    }
    ctx.restore();
    // Ailes a plumes
    var drawWing = function (side) {
      ctx.save();
      ctx.scale(side, 1);
      ctx.rotate(flap * 0.4);
      for (var f = 0; f < 5; f++) {
        var a = -0.8 + f * 0.28;
        ctx.save();
        ctx.translate(4, -2);
        ctx.rotate(a);
        ell(ctx, 22, 0, 24, 6, f % 2 ? brown : feather, 0);
        ell(ctx, 34, 0, 10, 3.4, 'rgba(255,236,200,.35)', 0);
        ell(ctx, 44, 0, 4.4, 3.4, f === 4 ? tip : brownD, 0);
        line(ctx, 0, 0, 40, 0, dark, 1.2);
        ctx.restore();
      }
      ctx.restore();
    };
    drawWing(-1);
    drawWing(1);
    // Corps
    ell(ctx, 0, -2, 16, 12, brown);
    ell(ctx, 0, 3, 11, 7, cream);
    ell(ctx, -2, -9, 11, 5, brownL, -0.1);
    // Pattes et griffes
    ctx.strokeStyle = brownD;
    ctx.lineWidth = 3.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-4, 10);
    ctx.lineTo(-6, 20);
    ctx.lineTo(-11, 23);
    ctx.moveTo(-6, 20);
    ctx.lineTo(-2, 23);
    ctx.moveTo(6, 10);
    ctx.lineTo(8, 20);
    ctx.lineTo(3, 23);
    ctx.moveTo(8, 20);
    ctx.lineTo(13, 23);
    ctx.stroke();
    // Tete
    var hx = 14, hy = -8;
    ell(ctx, hx, hy, 12, 9, brown);
    ell(ctx, hx + 4, hy + 2, 8, 6, brownL);
    ell(ctx, hx + 13, hy + 1, 4.4, 3.2, brownD);
    ell(ctx, hx + 3, hy - 2, 3.4, 3.6, '#f7f4ec');
    ell(ctx, hx + 3.6, hy - 2, 2, 2.2, dark);
    ell(ctx, hx + 3, hy - 2.8, 0.7, 0.7, '#fff');
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(hx + 6, hy + 4);
    ctx.quadraticCurveTo(hx + 10, hy + 6, hx + 14, hy + 3);
    ctx.stroke();
    // Petites dents
    for (var d = 0; d < 3; d++) ell(ctx, hx + 9 + d * 2.4, hy + 5, 1, 1.6, '#fffdf4');
    ctx.restore();
  };

  SC.draw.triceratops = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.6) * 0.8 * mood;
    var step = Math.sin(t * 3.4) * 0.1 * mood;
    var green = '#8a9a6a', greenD = '#6a7a4e', greenL = '#b4c494', cream = '#f2e8cc', frill = '#c97a5a', frillD = '#a85a42', frillL = '#e89a7a', horn = '#f2ead8', hornS = '#c9bc9a', dark = '#2f2a1e';

    ctx.save();
    ctx.translate(0, -8);
    // Pattes massives
    ctx.strokeStyle = greenD;
    ctx.lineWidth = 16;
    ctx.lineCap = 'round';
    var sw = step * 12;
    ctx.beginPath();
    ctx.moveTo(-26, 2);
    ctx.lineTo(-28 + sw, 18);
    ctx.moveTo(-12, 4);
    ctx.lineTo(-10 - sw, 19);
    ctx.moveTo(16, 4);
    ctx.lineTo(18 + sw, 19);
    ctx.moveTo(30, 2);
    ctx.lineTo(32 - sw, 18);
    ctx.stroke();
    ell(ctx, -28 + sw, 19, 9, 4.4, dark);
    ell(ctx, -10 - sw, 20, 9, 4.4, dark);
    ell(ctx, 18 + sw, 20, 9, 4.4, dark);
    ell(ctx, 32 - sw, 19, 9, 4.4, dark);
    // Corps massif
    ell(ctx, 0, -12 + bob, 46, 24, green, 0.03);
    ell(ctx, 0, -4 + bob, 38, 14, cream);
    ell(ctx, -6, -26 + bob, 34, 11, greenL, 0.03);
    // Queue
    ell(ctx, -46, -14 + bob, 12, 7, greenD, 0.2);
    // Grande collerette osseuse DERRIÈRE la tête
    var hx = 40, hy = -18 + bob;
    ctx.save();
    ctx.translate(hx - 14, hy - 8);
    ctx.rotate(-0.22);
    ell(ctx, 0, 0, 25, 27, frillD);
    ell(ctx, 1, 0, 21, 23, frill);
    ell(ctx, 1, -3, 15, 17, frillL, -0.2);
    // Bord festonné de la collerette
    for (var b = 0; b < 7; b++) {
      var ba = -1.25 + b * 0.42;
      ell(ctx, Math.cos(ba) * 25, Math.sin(ba) * 27, 4, 4, frillD);
    }
    ell(ctx, -4, -10, 4.4, 4.4, frillL, 0.2);
    ell(ctx, -6, 8, 3.6, 3.6, frillL, -0.2);
    ctx.restore();
    // Tête (joue + face)
    ell(ctx, hx, hy, 25, 20, green);
    ell(ctx, hx + 7, hy + 6, 18, 13, cream);
    // Cornes sourcilières
    ctx.fillStyle = hornS;
    ctx.beginPath();
    ctx.moveTo(hx - 2, hy - 12);
    ctx.quadraticCurveTo(hx + 6, hy - 38, hx + 22, hy - 38);
    ctx.quadraticCurveTo(hx + 12, hy - 24, hx + 10, hy - 8);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(hx + 12, hy - 10);
    ctx.quadraticCurveTo(hx + 28, hy - 34, hx + 42, hy - 28);
    ctx.quadraticCurveTo(hx + 28, hy - 20, hx + 24, hy - 4);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = horn;
    ctx.beginPath();
    ctx.moveTo(hx, hy - 13);
    ctx.quadraticCurveTo(hx + 8, hy - 35, hx + 21, hy - 36);
    ctx.quadraticCurveTo(hx + 12, hy - 23, hx + 9, hy - 10);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(hx + 14, hy - 11);
    ctx.quadraticCurveTo(hx + 28, hy - 31, hx + 40, hy - 27);
    ctx.quadraticCurveTo(hx + 27, hy - 20, hx + 22, hy - 6);
    ctx.closePath();
    ctx.fill();
    // Corne nasale plus courte
    ctx.fillStyle = hornS;
    ctx.beginPath();
    ctx.moveTo(hx + 19, hy - 1);
    ctx.quadraticCurveTo(hx + 29, hy - 15, hx + 36, hy - 11);
    ctx.quadraticCurveTo(hx + 30, hy - 4, hx + 25, hy + 5);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = horn;
    ctx.beginPath();
    ctx.moveTo(hx + 21, hy - 1);
    ctx.quadraticCurveTo(hx + 29, hy - 12, hx + 34, hy - 10);
    ctx.quadraticCurveTo(hx + 29, hy - 4, hx + 24, hy + 3);
    ctx.closePath();
    ctx.fill();
    // Bec
    ctx.fillStyle = '#6f5a3e';
    ctx.beginPath();
    ctx.moveTo(hx + 20, hy + 4);
    ctx.quadraticCurveTo(hx + 38, hy + 5, hx + 35, hy + 16);
    ctx.quadraticCurveTo(hx + 27, hy + 16, hx + 18, hy + 12);
    ctx.closePath();
    ctx.fill();
    ell(ctx, hx + 27, hy + 6, 1.8, 1.3, dark, 0.3);
    // Oeil
    ell(ctx, hx + 6, hy - 3, 5, 5.2, '#f7f4ec');
    ell(ctx, hx + 7, hy - 3, 2.8, 3, dark);
    ell(ctx, hx + 6, hy - 4.4, 1, 1, '#fff');
    ell(ctx, hx + 9, hy + 6, 4.4, 2.4, 'rgba(230,160,140,.4)');
    // Reflets
    ell(ctx, -10, -24 + bob, 14, 3, 'rgba(230,244,200,.35)', -0.05);
    ctx.restore();
  };
  SC.draw.stegosaurus = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.4) * 0.8 * mood;
    var step = Math.sin(t * 3.0) * 0.08 * mood;
    var olive = '#7a9a6a', oliveD = '#5a7a4e', oliveL = '#a8c494', cream = '#f2e8cc', plate = '#e89a4a', plateD = '#c97a32', plateL = '#f7c47a', dark = '#2f2a1e', spike = '#f2ead8';

    ctx.save();
    ctx.translate(0, -8);
    // Quatre pattes
    ctx.strokeStyle = oliveD;
    ctx.lineWidth = 13;
    ctx.lineCap = 'round';
    var sw = step * 10;
    ctx.beginPath();
    ctx.moveTo(-28, 4);
    ctx.lineTo(-30 + sw, 20);
    ctx.moveTo(-14, 6);
    ctx.lineTo(-12 - sw, 21);
    ctx.moveTo(14, 6);
    ctx.lineTo(16 + sw, 21);
    ctx.moveTo(28, 4);
    ctx.lineTo(30 - sw, 20);
    ctx.stroke();
    ell(ctx, -30 + sw, 21, 8, 4, dark);
    ell(ctx, -12 - sw, 22, 8, 4, dark);
    ell(ctx, 16 + sw, 22, 8, 4, dark);
    ell(ctx, 30 - sw, 21, 8, 4, dark);
    // Corps en dos voûte
    ell(ctx, 0, -10 + bob, 44, 24, olive, 0.02);
    ell(ctx, 0, -2 + bob, 36, 14, cream);
    ell(ctx, -4, -24 + bob, 32, 11, oliveL);
    // Grande plaque dorsale en rangee
    var plates = [[-36, 0.7], [-26, 0.9], [-14, 1.1], [-2, 1.2], [10, 1.0], [22, 0.8]];
    for (var p = 0; p < plates.length; p++) {
      var pl = plates[p];
      var px = pl[0];
      var ph = 24 * pl[1];
      ctx.fillStyle = (p % 2) ? plateD : plate;
      ctx.beginPath();
      ctx.moveTo(px - 10, -24 + bob);
      ctx.quadraticCurveTo(px - 10, -24 - ph + bob, px + 2, -26 - ph + bob);
      ctx.quadraticCurveTo(px + 10, -24 - ph * 0.5 + bob, px + 12, -24 + bob);
      ctx.closePath();
      ctx.fill();
      ell(ctx, px, -24 - ph * 0.5 + bob, 4.4, ph * 0.3, 'rgba(255,230,180,.45)', 0.3);
    }
    // Queue a pointes (thagomizer)
    ctx.strokeStyle = oliveD;
    ctx.lineWidth = 16;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-38, -14 + bob);
    ctx.quadraticCurveTo(-54, -18 + bob, -68, -10 + bob);
    ctx.stroke();
    ctx.strokeStyle = olive;
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(-38, -15 + bob);
    ctx.quadraticCurveTo(-54, -19 + bob, -67, -11 + bob);
    ctx.stroke();
    for (var s = 0; s < 4; s++) {
      var side = s % 2 ? 1 : -1;
      var sx = -54 - Math.floor(s / 2) * 10;
      ctx.strokeStyle = spike;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(sx, -14 + bob);
      ctx.lineTo(sx - 8, -14 + bob + side * 16);
      ctx.stroke();
      ell(ctx, sx - 8, -14 + bob + side * 16, 3, 2.4, spike);
    }
    // Petite tete basse
    ctx.strokeStyle = olive;
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.moveTo(36, -10 + bob);
    ctx.quadraticCurveTo(48, -6 + bob, 52, -2 + bob);
    ctx.stroke();
    var hx = 56, hy = -4 + bob;
    ell(ctx, hx, hy, 15, 10, olive);
    ell(ctx, hx + 5, hy + 2, 10, 7, cream);
    ell(ctx, hx + 14, hy + 2, 5, 3.6, oliveD);
    // Oeil
    ell(ctx, hx + 4, hy - 2, 3.6, 3.8, '#f7f4ec');
    ell(ctx, hx + 4.8, hy - 2, 2.2, 2.4, dark);
    ell(ctx, hx + 4, hy - 3, 0.8, 0.8, '#fff');
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(hx + 8, hy + 4);
    ctx.quadraticCurveTo(hx + 12, hy + 6, hx + 16, hy + 3);
    ctx.stroke();
    ctx.restore();
  };

  SC.draw.parasaurolophus = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.6) * 0.8 * mood;
    var step = Math.sin(t * 4.0) * 0.12 * mood;
    var green = '#6f9a8a', greenD = '#4f7a6a', greenL = '#a8ccb8', cream = '#f2ecd4', crest = '#d97a4a', crestD = '#b85a32', dark = '#2f3a34';

    ctx.save();
    ctx.translate(0, -10);
    // Longue queue
    ctx.strokeStyle = greenD;
    ctx.lineWidth = 15;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-22, -18 + bob);
    ctx.quadraticCurveTo(-44, -14 + bob, -66, -2 + bob);
    ctx.stroke();
    ctx.strokeStyle = green;
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(-22, -19 + bob);
    ctx.quadraticCurveTo(-44, -15 + bob, -65, -3 + bob);
    ctx.stroke();
    // Pattes arriere puissantes
    ctx.strokeStyle = greenD;
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.moveTo(-10, -4 + bob);
    ctx.lineTo(-16, 12);
    ctx.lineTo(-8 + step * 18, 26);
    ctx.moveTo(0, -4 + bob);
    ctx.lineTo(6, 12);
    ctx.lineTo(12 - step * 18, 26);
    ctx.stroke();
    ell(ctx, -8 + step * 18, 27, 10, 4.4, dark);
    ell(ctx, 12 - step * 18, 27, 10, 4.4, dark);
    // Petits bras
    ctx.strokeStyle = green;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(16, -22 + bob);
    ctx.lineTo(24, -14 + bob);
    ctx.lineTo(27, -8 + bob);
    ctx.stroke();
    // Corps
    ell(ctx, -4, -18 + bob, 30, 18, green, -0.08);
    ell(ctx, -4, -12 + bob, 24, 11, cream);
    ell(ctx, -8, -29 + bob, 22, 8, greenL, -0.12);
    // Haute voile sur le dos (creux)
    ctx.strokeStyle = greenD;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(-18, -32 + bob);
    ctx.quadraticCurveTo(-2, -46 + bob, 10, -30 + bob);
    ctx.stroke();
    // Cou et tete
    ctx.strokeStyle = green;
    ctx.lineWidth = 13;
    ctx.beginPath();
    ctx.moveTo(18, -28 + bob);
    ctx.quadraticCurveTo(30, -42 + bob, 34, -52 + bob);
    ctx.stroke();
    ctx.strokeStyle = cream;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(22, -27 + bob);
    ctx.quadraticCurveTo(33, -41 + bob, 36, -51 + bob);
    ctx.stroke();
    var hx = 38, hy = -56 + bob;
    ell(ctx, hx, hy, 17, 12, green);
    ell(ctx, hx + 6, hy + 3, 12, 8, greenL);
    // Longue crete recourbee vers l'arriere
    ctx.fillStyle = crest;
    ctx.beginPath();
    ctx.moveTo(hx - 2, hy - 10);
    ctx.quadraticCurveTo(hx - 30, hy - 52, hx - 52, hy - 34);
    ctx.quadraticCurveTo(hx - 32, hy - 38, hx - 14, hy - 6);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = crestD;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(hx - 8, hy - 14);
    ctx.quadraticCurveTo(hx - 28, hy - 42, hx - 46, hy - 34);
    ctx.stroke();
    ell(ctx, hx - 22, hy - 28, 8, 2.4, 'rgba(255,200,150,.4)', 0.5);
    // Bec de canard
    ctx.fillStyle = greenD;
    ctx.beginPath();
    ctx.moveTo(hx + 10, hy - 2);
    ctx.quadraticCurveTo(hx + 30, hy + 2, hx + 28, hy + 10);
    ctx.quadraticCurveTo(hx + 18, hy + 9, hx + 9, hy + 6);
    ctx.closePath();
    ctx.fill();
    // Oeil
    ell(ctx, hx + 4, hy - 3, 4, 4.2, '#f7f4ec');
    ell(ctx, hx + 4.8, hy - 3, 2.2, 2.4, dark);
    ell(ctx, hx + 4, hy - 4, 0.8, 0.8, '#fff');
    ell(ctx, hx + 8, hy + 5, 3.4, 2, 'rgba(230,160,140,.4)');
    ctx.restore();
  };

  SC.draw.ankylosaurus = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.8) * 0.7 * mood;
    var step = Math.sin(t * 3.4) * 0.08 * mood;
    var brown = '#8a7a5a', brownD = '#6a5a3e', brownL = '#b8a47a', cream = '#f2e8cc', armor = '#5a4a32', armorL = '#8a7652', spike = '#f2ead8', dark = '#2f2618';

    ctx.save();
    ctx.translate(0, -6);
    // Pattes courtes et solides
    ctx.strokeStyle = brownD;
    ctx.lineWidth = 13;
    ctx.lineCap = 'round';
    var sw = step * 8;
    ctx.beginPath();
    ctx.moveTo(-26, 4);
    ctx.lineTo(-28 + sw, 18);
    ctx.moveTo(-12, 6);
    ctx.lineTo(-10 - sw, 19);
    ctx.moveTo(16, 6);
    ctx.lineTo(18 + sw, 19);
    ctx.moveTo(28, 4);
    ctx.lineTo(30 - sw, 18);
    ctx.stroke();
    ell(ctx, -28 + sw, 19, 8, 4, dark);
    ell(ctx, -10 - sw, 20, 8, 4, dark);
    ell(ctx, 18 + sw, 20, 8, 4, dark);
    ell(ctx, 30 - sw, 19, 8, 4, dark);
    // Corps bas et large blinde
    ell(ctx, 0, -8 + bob, 46, 20, brown, 0.02);
    ell(ctx, 0, -2 + bob, 38, 11, cream);
    // Plaques osseuses sur le dos
    ell(ctx, -4, -20 + bob, 38, 13, armor);
    var plates = [[-30, -18], [-18, -24], [-4, -26], [10, -24], [22, -20], [-24, -12], [0, -16], [20, -12]];
    for (var p = 0; p < plates.length; p++) {
      ell(ctx, plates[p][0], plates[p][1] + bob, 7, 5.4, p % 2 ? armorL : armor, p % 2 ? 0.3 : -0.2);
      ell(ctx, plates[p][0] - 2, plates[p][1] - 2 + bob, 3, 2, 'rgba(230,220,190,.35)');
    }
    // Pointes laterales
    for (var s = 0; s < 4; s++) {
      var sx = -28 + s * 16;
      line(ctx, sx, -14 + bob, sx - 6, -4 + bob, spike, 4);
      ell(ctx, sx - 6, -4 + bob, 3.4, 2.6, spike);
    }
    // Queue en massue osseuse
    ctx.strokeStyle = brownD;
    ctx.lineWidth = 16;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-42, -12 + bob);
    ctx.quadraticCurveTo(-56, -16 + bob, -66, -22 + bob);
    ctx.stroke();
    ctx.strokeStyle = brown;
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(-42, -13 + bob);
    ctx.quadraticCurveTo(-56, -17 + bob, -65, -23 + bob);
    ctx.stroke();
    ell(ctx, -70, -25 + bob, 15, 12, armor);
    ell(ctx, -72, -28 + bob, 9, 6, armorL, -0.3);
    // Pointes de la massue
    var clubSpikes = [[-62, -34], [-74, -40], [-82, -26], [-64, -16], [-80, -14]];
    for (var k = 0; k < clubSpikes.length; k++) {
      ell(ctx, clubSpikes[k][0], clubSpikes[k][1] + bob, 4, 3, spike, k * 0.5);
    }
    // Petite tete large
    var hx = 48, hy = -6 + bob;
    ell(ctx, hx, hy, 18, 13, brown);
    ell(ctx, hx + 4, hy + 4, 12, 8, cream);
    ell(ctx, hx + 15, hy + 3, 5, 3.6, brownD);
    // Petites cornes aux joues
    ctx.fillStyle = spike;
    ctx.beginPath();
    ctx.moveTo(hx - 6, hy + 2);
    ctx.lineTo(hx - 20, hy + 6);
    ctx.lineTo(hx - 6, hy + 8);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(hx + 2, hy - 10);
    ctx.lineTo(hx - 8, hy - 20);
    ctx.lineTo(hx + 8, hy - 12);
    ctx.closePath();
    ctx.fill();
    // Oeil
    ell(ctx, hx + 4, hy - 2, 3.8, 4, '#f7f4ec');
    ell(ctx, hx + 4.8, hy - 2, 2.2, 2.4, dark);
    ell(ctx, hx + 4, hy - 3, 0.8, 0.8, '#fff');
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(hx + 9, hy + 5);
    ctx.quadraticCurveTo(hx + 14, hy + 7, hx + 18, hy + 4);
    ctx.stroke();
    ctx.restore();
  };

  SC.draw.plesiosaurus = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.8) * 1.0 * mood;
    var neck = Math.sin(t * 1.4) * 0.1 * mood;
    var flipper = Math.sin(t * 2.2) * 0.16 * mood;
    var teal = '#5a9a9a', tealD = '#3f7a7a', tealL = '#98d0cc', cream = '#e8f2e8', dark = '#1f3a3a', spot = '#3f6a6a';

    ctx.save();
    ctx.translate(0, -26 + bob);
    // Corps arrondi
    ell(ctx, -6, 0, 36, 20, teal);
    ell(ctx, -6, 6, 28, 11, cream);
    ell(ctx, -10, -10, 24, 8, tealL, -0.1);
    // Taches
    ell(ctx, -18, -4, 4, 3, spot, 0.2);
    ell(ctx, -6, -10, 3.4, 2.6, spot, -0.1);
    ell(ctx, 4, 2, 3, 2.4, spot, 0.3);
    // Queue courte
    ctx.strokeStyle = tealD;
    ctx.lineWidth = 12;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-38, 2);
    ctx.quadraticCurveTo(-52, 4, -60, -4);
    ctx.stroke();
    // Grandes nageoires
    ell(ctx, -12, 14, 22, 8, tealD, 0.4 + flipper);
    ell(ctx, -10, 12, 16, 4.4, teal, 0.4 + flipper);
    ell(ctx, 12, 14, 20, 7.4, tealD, -0.35 - flipper);
    ell(ctx, 13, 12, 14, 4, teal, -0.35 - flipper);
    // Petit cou et longue tete
    ctx.strokeStyle = teal;
    ctx.lineWidth = 13;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(22, -6);
    ctx.bezierCurveTo(38, -22 + neck * 8, 42, -44, 58, -46);
    ctx.stroke();
    ctx.strokeStyle = cream;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(24, -5);
    ctx.bezierCurveTo(40, -21 + neck * 8, 44, -42, 59, -44);
    ctx.stroke();
    var hx = 64, hy = -48;
    ell(ctx, hx, hy, 17, 12, teal);
    ell(ctx, hx + 5, hy + 3, 12, 8, cream);
    ell(ctx, hx + 15, hy + 2, 5, 3.6, tealD);
    // Oeil
    ell(ctx, hx + 4, hy - 3, 4, 4.2, '#f7f4ec');
    ell(ctx, hx + 4.8, hy - 3, 2.2, 2.4, dark);
    ell(ctx, hx + 4, hy - 4, 0.8, 0.8, '#fff');
    // Petites dents
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(hx + 8, hy + 4);
    ctx.quadraticCurveTo(hx + 13, hy + 6, hx + 17, hy + 3);
    ctx.stroke();
    for (var d = 0; d < 3; d++) ell(ctx, hx + 11 + d * 2.2, hy + 5, 1, 1.6, '#fffdf4');
    // Gouttes d'eau
    ell(ctx, hx - 8, hy - 12, 2.4, 3.4, 'rgba(220,244,250,.55)');
    ell(ctx, hx - 16, hy - 8, 1.8, 2.6, 'rgba(220,244,250,.45)');
    ctx.restore();
  };
})(window.SC);
