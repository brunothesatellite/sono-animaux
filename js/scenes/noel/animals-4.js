(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.xowl = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.5) * 1.2 * mood;
    var head = Math.sin(t * 0.7 + 0.5) * 0.06 * mood;
    var white = '#f7f5ef', shade = '#d8d4c8', dark = '#b8b3a6';

    // Plumes des pattes
    ell(ctx, -7, -8 + bob, 6, 9, white);
    ell(ctx, 8, -8 + bob, 6, 9, white);
    ell(ctx, -7, -1 + bob, 5, 2.4, '#3f3a32');
    ell(ctx, 8, -1 + bob, 5, 2.4, '#3f3a32');

    // Corps et queue
    ell(ctx, -12, -30 + bob, 15, 22, white, 0.25);
    ell(ctx, 0, -42 + bob, 25, 29, white);
    ell(ctx, 5, -36 + bob, 19, 23, '#fbfaf6');
    ell(ctx, -8, -44 + bob, 17, 23, shade);
    // Motifs gris du plumage
    var marks = [[-7, -24], [5, -21], [-1, -32], [9, -32], [3, -14], [-9, -38], [11, -44], [-3, -48]];
    for (var i = 0; i < marks.length; i++) {
      ell(ctx, marks[i][0], marks[i][1] + bob, 2.4, 1.6, dark, 0.4);
    }

    // Tete ronde
    ctx.save();
    ctx.translate(2, -67 + bob);
    ctx.rotate(head);
    ell(ctx, -9, -15, 7, 5, white, -0.45);
    ell(ctx, 10, -15, 7, 5, white, 0.45);
    ell(ctx, 0, 0, 22, 20, white);
    ell(ctx, 2, 2, 17, 15, '#fbfaf6');
    // Disques faciaux discrets
    ell(ctx, -8, 0, 9, 10, '#f1efe8');
    ell(ctx, 8, 0, 9, 10, '#f1efe8');
    // Yeux jaunes
    ell(ctx, -7, -1, 4.6, 4.8, '#f2c14a');
    ell(ctx, 7, -1, 4.6, 4.8, '#f2c14a');
    ell(ctx, -7, -1, 2.4, 2.6, '#1c1812');
    ell(ctx, 7, -1, 2.4, 2.6, '#1c1812');
    ell(ctx, -8, -2, 1.1, 1.1, '#fff');
    ell(ctx, 6, -2, 1.1, 1.1, '#fff');
    // Bec noir
    ctx.fillStyle = '#2f2b27';
    ctx.beginPath();
    ctx.moveTo(-4, 4);
    ctx.lineTo(0, 13);
    ctx.lineTo(4, 4);
    ctx.closePath();
    ctx.fill();
    // Plumetis gris sur la tete
    ell(ctx, -12, -12, 2, 1.6, dark, -0.4);
    ell(ctx, 11, -13, 2, 1.6, dark, 0.4);
    ell(ctx, 0, -17, 2.4, 1.6, dark, 0);
    ctx.restore();
  };

  function drawPalmateAntler(ctx, x, y, dir, col, colD) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(dir, 1);
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(8, -14, 22, -18);
    ctx.quadraticCurveTo(34, -24, 44, -20);
    ctx.quadraticCurveTo(48, -12, 40, -8);
    ctx.quadraticCurveTo(30, -4, 20, -6);
    ctx.quadraticCurveTo(10, -2, 4, 6);
    ctx.closePath();
    ctx.fill();
    // Dents du bois
    var tines = [[20, -17, 22, -29], [30, -20, 35, -31], [39, -19, 45, -27], [12, -12, 10, -23]];
    ctx.fillStyle = col;
    for (var i = 0; i < tines.length; i++) {
      var t = tines[i];
      ell(ctx, t[2], t[3] + 4, 4.2, 8.5, i % 2 ? colD : col, 0.25 - i * 0.12);
    }
    ctx.strokeStyle = colD;
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(3, 1);
    ctx.quadraticCurveTo(14, -12, 26, -15);
    ctx.stroke();
    ctx.restore();
  }

  SC.draw.xmoose = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.2) * 1.1 * mood;
    var head = Math.sin(t * 0.85 + 0.4) * 1.4 * mood;
    var chew = Math.sin(t * 3.4) * 0.6 * mood;
    var fur = '#5f4630', furD = '#4a3524', furL = '#755a40';

    // Longues pattes fines
    line(ctx, -34, -52 + bob, -37, -7 + bob, furD, 9);
    line(ctx, -37, -6 + bob, -36, -1, furD, 7);
    ell(ctx, -36, -1, 7, 3, '#2f2319');
    line(ctx, -18, -50 + bob, -16, -6 + bob, fur, 9);
    line(ctx, -16, -5 + bob, -15, -1, fur, 7);
    ell(ctx, -15, -1, 7, 3, '#2f2319');
    line(ctx, 20, -52 + bob, 23, -7 + bob, fur, 9);
    line(ctx, 23, -6 + bob, 24, -1, fur, 7);
    ell(ctx, 24, -1, 7, 3, '#2f2319');
    line(ctx, 35, -54 + bob, 39, -8 + bob, furD, 9);
    line(ctx, 39, -7 + bob, 40, -1, furD, 7);
    ell(ctx, 40, -1, 7, 3, '#2f2319');

    // Corps massif et bosse
    ell(ctx, -4, -74 + bob, 49, 28, fur);
    ell(ctx, -8, -68 + bob, 40, 20, furL);
    ell(ctx, -20, -98 + bob, 27, 19, furD);
    ell(ctx, 10, -84 + bob, 26, 20, fur);
    ell(ctx, -40, -78 + bob, 13, 12, furD);
    // Neige sur le dos
    ell(ctx, -22, -108 + bob, 17, 4, 'rgba(245,248,252,.85)', -0.1);
    ell(ctx, 0, -94 + bob, 18, 3.4, 'rgba(245,248,252,.6)', 0.15);

    // Bois palmes
    drawPalmateAntler(ctx, 32, -118 + bob + head * 0.4, -1, '#d9c3a0', '#bfa680');
    drawPalmateAntler(ctx, 46, -118 + bob + head * 0.4, 1, '#d9c3a0', '#bfa680');

    // Oreilles
    ell(ctx, 30, -124 + bob + head * 0.4, 8, 13, furD, -0.5);
    ell(ctx, 30, -124 + bob + head * 0.4, 4, 8, '#a07e5c', -0.5);
    ell(ctx, 56, -125 + bob + head * 0.4, 8, 13, furD, 0.45);
    ell(ctx, 56, -125 + bob + head * 0.4, 4, 8, '#a07e5c', 0.45);

    // Tete et long museau
    var hx = 44, hy = -108 + bob + head;
    ell(ctx, hx, hy, 24, 19, fur);
    ell(ctx, hx + 2, hy - 4, 18, 12, furL);
    ell(ctx, hx + 22, hy + 9 + chew * 0.2, 19, 15, fur);
    ell(ctx, hx + 32, hy + 11 + chew * 0.2, 10, 9, '#755a40');
    ell(ctx, hx + 37, hy + 9, 3.6, 2.8, '#261a12');
    ell(ctx, hx + 24, hy + 21, 5, 4, '#4a3524');
    eye(ctx, hx + 9, hy - 4, 2.6);
    ell(ctx, hx + 8, hy - 4.8, 0.9, 0.9, '#fff');
    // Fanon
    ell(ctx, hx + 18, hy + 28, 8, 16, furD, 0.15);
    ell(ctx, hx + 19, hy + 31, 4, 10, fur, 0.15);
    // Neige sur le museau
    ell(ctx, hx + 34, hy + 5, 4, 2, 'rgba(255,255,255,.8)', 0.2);
  };

  SC.draw.xpolarbear = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.3) * 1.2 * mood;
    var head = Math.sin(t * 0.8 + 0.5) * 1.5 * mood;
    var wave = Math.sin(t * 2.4) * 0.18 * mood;
    var white = '#f2f5f8', shade = '#d3dce6', light = '#ffffff';

    // Patte arriere et pattes d'appui
    ell(ctx, -42, -18 + bob, 15, 18, shade);
    ell(ctx, -42, -3 + bob, 17, 6, '#c2ccd8');
    ell(ctx, -20, -16 + bob, 14, 17, white);
    ell(ctx, -20, -3 + bob, 16, 6, shade);
    ell(ctx, 24, -16 + bob, 14, 17, white);
    ell(ctx, 24, -3 + bob, 17, 6, shade);

    // Grand corps
    ell(ctx, -6, -60 + bob, 55, 38, white);
    ell(ctx, -8, -52 + bob, 44, 27, shade);
    ell(ctx, -16, -82 + bob, 30, 23, light);
    ell(ctx, 14, -64 + bob, 28, 26, white);
    ell(ctx, -22, -42 + bob, 26, 14, light);
    // Petites touffes de fourrure
    ctx.strokeStyle = 'rgba(170,185,205,.45)';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    for (var i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(-44 + i * 8, -58 + bob);
      ctx.quadraticCurveTo(-48 + i * 8, -48 + bob, -44 + i * 8, -38 + bob);
      ctx.stroke();
    }

    // Echarpe verte
    ctx.strokeStyle = '#3f8a5a';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(12, -88 + bob);
    ctx.quadraticCurveTo(26, -78 + bob, 34, -70 + bob);
    ctx.stroke();
    ctx.strokeStyle = '#58a874';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(20, -84 + bob);
    ctx.quadraticCurveTo(30, -76 + bob, 34, -68 + bob);
    ctx.stroke();
    // Pan de l'echarpe qui flotte
    ctx.strokeStyle = '#3f8a5a';
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(30, -74 + bob);
    ctx.quadraticCurveTo(40, -66 + bob, 38, -52 + bob + Math.sin(t * 1.5) * 3);
    ctx.stroke();
    ctx.strokeStyle = '#58a874';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(41, -57 + bob);
    ctx.lineTo(41, -48 + bob);
    ctx.stroke();

    // Tete
    var hx = 38, hy = -82 + bob + head;
    ell(ctx, hx - 16, hy - 19, 8, 8, white);
    ell(ctx, hx - 16, hy - 19, 4, 4, shade);
    ell(ctx, hx + 14, hy - 19, 8, 8, white);
    ell(ctx, hx + 14, hy - 19, 4, 4, shade);
    ell(ctx, hx, hy, 25, 21, white);
    ell(ctx, hx + 4, hy + 2, 19, 16, light);
    ell(ctx, hx + 20, hy + 7, 15, 11, light);
    ell(ctx, hx + 33, hy + 5, 4.6, 3.6, '#2b2622');
    ell(ctx, hx + 18, hy + 12, 6, 3.4, shade);
    eye(ctx, hx + 8, hy - 4, 2.7);
    ell(ctx, hx + 7, hy - 4.8, 0.9, 0.9, '#fff');
    eye(ctx, hx - 4, hy - 4, 2.5);
    ell(ctx, hx - 5, hy - 4.8, 0.8, 0.8, '#fff');
    ell(ctx, hx + 2, hy + 6, 5, 3, 'rgba(225,150,140,.18)');
    ctx.strokeStyle = '#4a3f38';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(hx + 22, hy + 14);
    ctx.quadraticCurveTo(hx + 28, hy + 16, hx + 33, hy + 12);
    ctx.stroke();

    // Patte avant qui salue
    ctx.save();
    ctx.translate(34, -52 + bob);
    ctx.rotate(-0.7 + wave);
    ctx.strokeStyle = white;
    ctx.lineWidth = 20;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 2);
    ctx.quadraticCurveTo(-2, -16, -8, -28);
    ctx.stroke();
    ell(ctx, -9, -31, 12, 10, white, -0.25);
    ell(ctx, -13, -35, 6, 4, shade, -0.25);
    ctx.restore();
  };

  SC.draw.xwolf = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.4) * 1.0 * mood;
    var head = Math.sin(t * 0.8 + 0.3) * 1.4 * mood;
    var tail = Math.sin(t * 2.0) * 0.12 * mood;
    var white = '#eef2f6', shade = '#c8d2df', light = '#fbfcfe';

    // Queue touffue
    ctx.save();
    ctx.translate(-30, -38 + bob);
    ctx.rotate(-0.25 + tail);
    ell(ctx, -18, -2, 24, 14, white, 0.3);
    ell(ctx, -34, -8, 14, 10, light, 0.45);
    ell(ctx, -42, -12, 7, 6, shade, 0.45);
    ell(ctx, -8, 4, 14, 8, shade, 0.2);
    ctx.restore();

    // Pattes
    line(ctx, -24, -28 + bob, -26, -5 + bob, shade, 8);
    line(ctx, -26, -4 + bob, -24, -1, '#3b404a', 5);
    line(ctx, -12, -26 + bob, -11, -4 + bob, white, 8);
    line(ctx, -11, -3 + bob, -9, -1, '#3b404a', 5);
    line(ctx, 12, -27 + bob, 14, -5 + bob, white, 8);
    line(ctx, 14, -4 + bob, 16, -1, '#3b404a', 5);
    line(ctx, 24, -28 + bob, 28, -5 + bob, shade, 8);
    line(ctx, 28, -4 + bob, 30, -1, '#3b404a', 5);

    // Corps
    ell(ctx, -2, -42 + bob, 35, 21, white);
    ell(ctx, -4, -36 + bob, 28, 13, shade);
    ell(ctx, 0, -48 + bob, 27, 13, light);
    ell(ctx, 12, -44 + bob, 19, 17, light);
    // Criniere suggeree
    ctx.strokeStyle = 'rgba(170,185,205,.4)';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    for (var i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(-8 + i * 7, -56 + bob);
      ctx.quadraticCurveTo(-12 + i * 7, -46 + bob, -6 + i * 7, -36 + bob);
      ctx.stroke();
    }

    // Tete
    var hx = 28, hy = -58 + bob + head;
    ell(ctx, hx - 13, hy - 14, 6, 9, white, -0.3);
    ell(ctx, hx - 13, hy - 14, 3, 5.4, '#d9b8c0', -0.3);
    ell(ctx, hx - 13, hy - 22, 3.2, 3, '#7f8fa4', -0.3);
    ell(ctx, hx + 1, hy - 15, 6, 9, shade, 0.15);
    ell(ctx, hx + 1, hy - 15, 3, 5.4, '#d9b8c0', 0.15);
    ell(ctx, hx + 1, hy - 23, 3.2, 3, '#7f8fa4', 0.15);
    ell(ctx, hx, hy, 18, 15, white);
    ell(ctx, hx + 10, hy + 5, 12, 8, light);
    ell(ctx, hx + 20, hy + 2, 4.2, 3.2, '#2c3038');
    eye(ctx, hx + 5, hy - 3, 2.4);
    ell(ctx, hx + 5, hy - 3.8, 0.8, 0.8, '#fff');
    ell(ctx, hx + 3, hy + 2, 4, 2.4, 'rgba(180,160,190,.18)');
    // Langue joyeuse
    ctx.fillStyle = '#e88a8a';
    ctx.beginPath();
    ctx.moveTo(hx + 17, hy + 10);
    ctx.quadraticCurveTo(hx + 21, hy + 16, hx + 16, hy + 16);
    ctx.quadraticCurveTo(hx + 13, hy + 14, hx + 14, hy + 10);
    ctx.closePath();
    ctx.fill();
  };
})(window.SC);
