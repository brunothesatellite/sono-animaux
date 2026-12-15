(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.polarcub = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.0) * 1.0 * mood;
    var wave = Math.sin(t * 2.8 + 0.4) * 0.2 * mood;
    var head = Math.sin(t * 1.1) * 1.2 * mood;
    var white = '#f2f6fa', shade = '#d3deea', light = '#ffffff', dark = '#2f333a';

    // Pattes
    ell(ctx, -12, -5 + bob, 8, 6, shade);
    ell(ctx, 12, -5 + bob, 8, 6, shade);
    ell(ctx, -13, -1, 7, 3, shade);
    ell(ctx, 13, -1, 7, 3, shade);
    // Corps dodu
    ell(ctx, 0, -26 + bob, 22, 19, white);
    ell(ctx, 0, -21 + bob, 16, 12, shade);
    ell(ctx, -3, -33 + bob, 15, 11, light);
    // Patte qui salue
    ctx.save();
    ctx.translate(17, -32 + bob);
    ctx.rotate(-0.6 + wave);
    ell(ctx, 4, -8, 7, 5, white, 0.2);
    ell(ctx, 6, -12, 4, 2.6, shade, -0.2);
    ctx.restore();

    // Tete ronde
    var hx = 4, hy = -50 + bob + head;
    ell(ctx, hx - 16, hy - 13, 7.4, 7.4, white);
    ell(ctx, hx - 16, hy - 13, 3.8, 3.8, shade);
    ell(ctx, hx + 14, hy - 14, 7.4, 7.4, white);
    ell(ctx, hx + 14, hy - 14, 3.8, 3.8, shade);
    ell(ctx, hx, hy, 21, 18, white);
    ell(ctx, hx + 3, hy + 2, 16, 14, light);
    ell(ctx, hx + 12, hy + 6, 12, 9, light);
    ell(ctx, hx + 23, hy + 4, 4, 3.2, dark);
    eye(ctx, hx + 4, hy - 3, 2.8);
    eye(ctx, hx - 9, hy - 3, 2.6);
    ell(ctx, hx + 4.6, hy - 3.8, 0.9, 0.9, '#fff');
    ell(ctx, hx - 8.4, hy - 3.8, 0.9, 0.9, '#fff');
    ell(ctx, hx + 1, hy + 7, 5, 3, 'rgba(225,160,170,.22)');
    ctx.strokeStyle = '#4a4540';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx + 12, hy + 12);
    ctx.quadraticCurveTo(hx + 19, hy + 15, hx + 24, hy + 10);
    ctx.stroke();
  };

  SC.draw.leopardseal = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.5) * 1.0 * mood;
    var head = Math.sin(t * 0.85 + 0.3) * 1.4 * mood;
    var grey = '#8f9eac', greyD = '#6f7e8c', light = '#eef3f6', dark = '#3a444e', spot = '#4f5a66';

    // Long corps flottant
    ell(ctx, -8, -26 + bob, 46, 21, grey);
    ell(ctx, -6, -20 + bob, 37, 12, light);
    ell(ctx, -14, -34 + bob, 28, 11, greyD);
    // Taches de leopard
    var spots = [[-34, -32], [-22, -24], [-8, -34], [4, -24], [-18, -16], [16, -28], [-28, -16], [-2, -14], [26, -22], [-40, -22]];
    for (var i = 0; i < spots.length; i++) {
      ell(ctx, spots[i][0], spots[i][1] + bob, 3.2, 2.4, spot, 0.2);
    }
    // Nageoire arriere
    ell(ctx, -48, -12 + bob, 12, 5, greyD, 0.3);

    // Tete arrondie
    var hx = 34, hy = -36 + bob + head;
    ell(ctx, hx, hy, 21, 18, grey);
    ell(ctx, hx + 2, hy + 2, 16, 14, light);
    ell(ctx, hx + 11, hy + 8, 13, 9.4, light);
    ell(ctx, hx + 20, hy + 6, 4.8, 3.8, dark);
    // Taches sur la tete
    ell(ctx, hx - 8, hy - 12, 3, 2.4, spot, 0.3);
    ell(ctx, hx + 4, hy - 14, 3.4, 2.4, spot, -0.2);
    ell(ctx, hx - 12, hy - 4, 2.4, 2, spot, 0.4);
    eye(ctx, hx + 5, hy - 3, 3.4);
    ell(ctx, hx + 5.6, hy - 3.8, 1, 1, '#fff');
    eye(ctx, hx - 8, hy - 2, 2.6);
    ell(ctx, hx - 7.6, hy - 2.8, 0.8, 0.8, '#fff');
    ell(ctx, hx + 4, hy + 6, 4.4, 2.6, 'rgba(220,170,180,.25)');
    // Grand sourire
    ctx.strokeStyle = '#4a5a68';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx + 8, hy + 11);
    ctx.quadraticCurveTo(hx + 16, hy + 15, hx + 24, hy + 9);
    ctx.stroke();
    // Moustaches
    ctx.strokeStyle = 'rgba(80,95,110,.5)';
    ctx.lineWidth = 1.2;
    for (var w = 0; w < 3; w++) {
      ctx.beginPath();
      ctx.moveTo(hx + 18, hy + 7 + w * 1.6);
      ctx.lineTo(hx + 32, hy + 3 + w * 3.4);
      ctx.stroke();
    }
    // Rides d'eau
    ctx.strokeStyle = 'rgba(235,248,255,.45)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-62, 0);
    ctx.quadraticCurveTo(-46, 3, -30, 0);
    ctx.moveTo(8, 1);
    ctx.quadraticCurveTo(24, 4, 40, 0);
    ctx.stroke();
  };

  SC.draw.polarbear = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.3) * 1.1 * mood;
    var head = Math.sin(t * 0.85 + 0.4) * 1.4 * mood;
    var wave = Math.sin(t * 2.2) * 0.16 * mood;
    var white = '#f2f6fa', shade = '#d3deea', light = '#ffffff', dark = '#2f333a';

    // Pattes
    ell(ctx, -40, -16 + bob, 15, 18, shade);
    ell(ctx, -40, -3 + bob, 18, 6, '#c2cedc');
    ell(ctx, -18, -15 + bob, 14, 17, white);
    ell(ctx, -18, -3 + bob, 17, 6, shade);
    ell(ctx, 24, -15 + bob, 14, 17, white);
    ell(ctx, 24, -3 + bob, 17, 6, shade);
    // Corps massif
    ell(ctx, -4, -58 + bob, 55, 37, white);
    ell(ctx, -6, -50 + bob, 44, 26, shade);
    ell(ctx, -14, -80 + bob, 30, 22, light);
    ell(ctx, 14, -62 + bob, 28, 25, white);
    ell(ctx, -20, -40 + bob, 26, 13, light);
    // Touffes de fourrure
    ctx.strokeStyle = 'rgba(165,180,200,.4)';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    for (var i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(-42 + i * 8, -56 + bob);
      ctx.quadraticCurveTo(-46 + i * 8, -46 + bob, -42 + i * 8, -36 + bob);
      ctx.stroke();
    }
    // Tete
    var hx = 38, hy = -80 + bob + head;
    ell(ctx, hx - 16, hy - 19, 8, 8, white);
    ell(ctx, hx - 16, hy - 19, 4, 4, shade);
    ell(ctx, hx + 14, hy - 19, 8, 8, white);
    ell(ctx, hx + 14, hy - 19, 4, 4, shade);
    ell(ctx, hx, hy, 25, 21, white);
    ell(ctx, hx + 4, hy + 2, 19, 16, light);
    ell(ctx, hx + 20, hy + 7, 15, 11, light);
    ell(ctx, hx + 33, hy + 5, 4.6, 3.6, dark);
    ell(ctx, hx + 18, hy + 12, 6, 3.4, shade);
    eye(ctx, hx + 8, hy - 4, 2.7);
    eye(ctx, hx - 4, hy - 4, 2.5);
    ell(ctx, hx + 8.6, hy - 4.8, 0.9, 0.9, '#fff');
    ell(ctx, hx - 3.6, hy - 4.8, 0.8, 0.8, '#fff');
    ell(ctx, hx + 2, hy + 6, 5, 3, 'rgba(225,160,170,.2)');
    ctx.strokeStyle = '#4a4540';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(hx + 22, hy + 14);
    ctx.quadraticCurveTo(hx + 28, hy + 17, hx + 33, hy + 12);
    ctx.stroke();
    // Patte levee
    ctx.save();
    ctx.translate(34, -50 + bob);
    ctx.rotate(-0.55 + wave);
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

  SC.draw.narwhal = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.4) * 1.2 * mood;
    var head = Math.sin(t * 0.9 + 0.3) * 1.2 * mood;
    var shine = 0.6 + 0.4 * Math.sin(t * 2.4);
    var grey = '#8a9aa8', greyD = '#6f7f8e', light = '#e8eff4', dark = '#3a4652', spot = '#5f6f7e';

    // Corps gris tachete qui emerge
    ell(ctx, -18, -26 + bob, 44, 22, grey);
    ell(ctx, -16, -21 + bob, 35, 13, light);
    ell(ctx, -22, -35 + bob, 28, 11, greyD);
    // Taches
    var spots = [[-46, -30], [-34, -22], [-20, -33], [-8, -23], [-28, -16], [0, -28], [-40, -18], [-12, -36]];
    for (var i = 0; i < spots.length; i++) {
      ell(ctx, spots[i][0], spots[i][1] + bob, 3.2, 2.4, spot, 0.2);
    }
    // Nageoire
    ell(ctx, 6, -6 + bob, 13, 5.4, greyD, 0.5);

    // Tete arrondie
    var hx = 26, hy = -36 + bob + head;
    ell(ctx, hx, hy, 20, 18, grey);
    ell(ctx, hx - 2, hy - 6, 15, 11, '#a8b6c2');
    ell(ctx, hx + 2, hy + 3, 15, 12, '#c9d4de');
    // Oeil et sourire
    eye(ctx, hx + 2, hy - 1, 3);
    ell(ctx, hx + 2.6, hy - 1.8, 0.9, 0.9, '#fff');
    ell(ctx, hx + 3, hy + 3, 4.4, 2.6, 'rgba(220,170,190,.22)');
    ctx.strokeStyle = '#4a5a68';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx + 8, hy + 7);
    ctx.quadraticCurveTo(hx + 14, hy + 10, hx + 18, hy + 5);
    ctx.stroke();

    // Longue corne spiralée
    var tx = hx + 12, ty = hy - 6;
    var ex = tx + 74, ey = ty - 20;
    ctx.save();
    ctx.strokeStyle = '#f2ead8';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(tx, ty);
    ctx.lineTo(ex, ey);
    ctx.stroke();
    ctx.strokeStyle = '#c9bda2';
    ctx.lineWidth = 2;
    for (var s = 1; s <= 7; s++) {
      var k = s / 8;
      var px = tx + (ex - tx) * k;
      var py = ty + (ey - ty) * k;
      ctx.beginPath();
      ctx.moveTo(px - 3, py + 3);
      ctx.lineTo(px + 3, py - 3);
      ctx.stroke();
    }
    // Reflet anime sur la corne
    var kx = tx + (ex - tx) * (0.3 + 0.4 * ((t * 0.25) % 1));
    var ky = ty + (ey - ty) * (0.3 + 0.4 * ((t * 0.25) % 1));
    ell(ctx, kx, ky - 1, 4, 2, 'rgba(255,255,255,' + (0.35 + 0.45 * shine).toFixed(2) + ')', -0.25);
    ctx.restore();
    // Rides d'eau
    ctx.strokeStyle = 'rgba(235,248,255,.5)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-60, 0);
    ctx.quadraticCurveTo(-44, 3, -28, 0);
    ctx.moveTo(2, 1);
    ctx.quadraticCurveTo(18, 4, 34, 0);
    ctx.stroke();
  };

  SC.draw.orca = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.4) * 1.4 * mood;
    var flap = Math.sin(t * 2.0) * 0.06 * mood;
    var tail = Math.sin(t * 1.8 + 0.3) * 0.12 * mood;
    var black = '#1f2630', blackL = '#323c4a', blackD = '#151a22', white = '#f7f9fb';

    ctx.save();
    ctx.translate(0, -4 + bob);
    // Queue et fanons
    ctx.save();
    ctx.translate(-56, -34);
    ctx.rotate(tail);
    ctx.fillStyle = blackD;
    ctx.beginPath();
    ctx.moveTo(6, -2);
    ctx.quadraticCurveTo(-12, -18, -28, -22);
    ctx.quadraticCurveTo(-20, -8, -18, 0);
    ctx.quadraticCurveTo(-20, 8, -28, 22);
    ctx.quadraticCurveTo(-12, 18, 6, 2);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = black;
    ctx.beginPath();
    ctx.moveTo(8, -6);
    ctx.quadraticCurveTo(-8, -14, -20, -17);
    ctx.quadraticCurveTo(-12, -6, -8, -2);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    // Corps fuselé
    ell(ctx, -4, -34, 56, 25, black);
    ell(ctx, -2, -38, 46, 12, blackL, -0.02);
    // Ventre blanc
    ctx.fillStyle = white;
    ctx.beginPath();
    ctx.moveTo(-48, -26);
    ctx.quadraticCurveTo(-20, -14, 20, -16);
    ctx.quadraticCurveTo(40, -18, 52, -28);
    ctx.quadraticCurveTo(30, -8, 0, -9);
    ctx.quadraticCurveTo(-26, -10, -48, -26);
    ctx.closePath();
    ctx.fill();
    // Grand aileron dorsal recourbé
    ctx.fillStyle = blackD;
    ctx.beginPath();
    ctx.moveTo(-12, -54);
    ctx.quadraticCurveTo(2, -92, 22, -56);
    ctx.quadraticCurveTo(4, -64, -12, -54);
    ctx.closePath();
    ctx.fill();
    ell(ctx, 6, -70, 6, 12, blackL, 0.3);
    // Nageoire pectorale
    ctx.fillStyle = blackD;
    ctx.beginPath();
    ctx.moveTo(2, -24);
    ctx.quadraticCurveTo(18, -14, 28, -2);
    ctx.quadraticCurveTo(12, -8, -4, -18);
    ctx.closePath();
    ctx.fill();
    ell(ctx, 8, -16, 10, 4.4, black, 0.65 + flap);
    // Tête arrondie
    ell(ctx, 40, -34, 26, 21, black);
    ell(ctx, 48, -30, 18, 14, '#252d38');
    // Tache blanche de l'œil (signature de l'orque)
    ell(ctx, 38, -44, 14, 7, white, -0.3);
    ell(ctx, 41, -42, 8, 4, '#ffffff', -0.3);
    // Œil
    ell(ctx, 50, -35, 3, 3.2, '#f7f9fb');
    ell(ctx, 50.6, -35, 1.6, 1.9, '#10151c');
    ell(ctx, 50, -36, 0.7, 0.7, '#fff');
    // Menton blanc et bouche
    ell(ctx, 54, -23, 14, 6, white, 0.05);
    ctx.strokeStyle = '#0f1318';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(50, -24);
    ctx.quadraticCurveTo(58, -20, 64, -25);
    ctx.stroke();
    // Reflet sur le dos
    ell(ctx, 2, -48, 26, 5, 'rgba(150,180,210,.25)', -0.05);
    ctx.restore();
  };
})(window.SC);
