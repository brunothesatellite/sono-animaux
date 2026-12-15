(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.sawshark = function (ctx, t, mood) {
    var wag = Math.sin(t * 3.6 + 0.3) * 0.18 * mood;
    var fin = Math.sin(t * 2.6) * 0.08 * mood;
    var grey = '#9aa6b0', greyD = '#7a8792', greyL = '#c9d4dc', belly = '#f2f4f0', dark = '#2f3a46';

    // Queue
    ctx.save();
    ctx.translate(-32, -27);
    ctx.rotate(wag);
    ctx.fillStyle = greyD;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-16, -20, -30, -18);
    ctx.quadraticCurveTo(-20, -4, -24, 2);
    ctx.quadraticCurveTo(-14, 16, -28, 20);
    ctx.quadraticCurveTo(-12, 12, 0, 0);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -12, -2, 10, 3.4, grey, 0.5);
    ctx.restore();

    // Ailerons
    ctx.fillStyle = greyD;
    ctx.beginPath();
    ctx.moveTo(-8, -42);
    ctx.quadraticCurveTo(0, -64 + fin * 18, 12, -42);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -2, -42, 12, 4.4, greyD, -0.4 + fin);
    ell(ctx, 6, -12, 13, 4.4, grey, 0.4 - fin);

    // Corps
    ell(ctx, -2, -27, 35, 16, grey);
    ell(ctx, -2, -22, 29, 9, belly);
    ell(ctx, -4, -33, 25, 9, greyL);
    // Branchies
    ctx.strokeStyle = 'rgba(60,80,96,.5)';
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    for (var i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(4 + i * 4, -33);
      ctx.quadraticCurveTo(6 + i * 4, -27, 4 + i * 4, -21);
      ctx.stroke();
    }

    // Tete et longue scie
    var hx = 30, hy = -27;
    ell(ctx, hx, hy, 13, 12, grey);
    ell(ctx, hx + 2, hy + 2, 9, 8, greyL);
    ell(ctx, hx + 9, hy + 1, 9, 5, grey);
    // Longue scie plate
    ctx.fillStyle = greyL;
    ctx.beginPath();
    ctx.moveTo(hx + 8, hy - 6);
    ctx.lineTo(hx + 62, hy - 5);
    ctx.lineTo(hx + 68, hy);
    ctx.lineTo(hx + 62, hy + 5);
    ctx.lineTo(hx + 8, hy + 6);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = greyD;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(hx + 10, hy);
    ctx.lineTo(hx + 64, hy);
    ctx.stroke();
    // Dents de la scie
    ctx.fillStyle = '#f2f4f0';
    for (var d = 0; d < 8; d++) {
      var dx = hx + 14 + d * 6;
      ell(ctx, dx, hy - 7, 2, 2.6, '#f2f4f0', -0.3);
      ell(ctx, dx, hy + 7, 2, 2.6, '#f2f4f0', 0.3);
    }
    // Barbillons
    ctx.strokeStyle = greyD;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(hx + 10, hy + 8);
    ctx.quadraticCurveTo(hx + 14, hy + 16, hx + 20, hy + 18);
    ctx.moveTo(hx + 4, hy + 9);
    ctx.quadraticCurveTo(hx + 6, hy + 16, hx + 10, hy + 17);
    ctx.stroke();
    // Yeux
    eye(ctx, hx + 4, hy - 7, 3.2);
    ell(ctx, hx + 4.8, hy - 8, 1, 1, '#fff');
    ell(ctx, hx + 2, hy + 4, 4, 2.4, 'rgba(210,160,170,.25)');
    ctx.strokeStyle = '#4a5a68';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(hx + 8, hy + 6);
    ctx.quadraticCurveTo(hx + 12, hy + 9, hx + 16, hy + 5);
    ctx.stroke();
  };

  SC.draw.greatwhite = function (ctx, t, mood) {
    var wag = Math.sin(t * 3.0 + 0.2) * 0.16 * mood;
    var fin = Math.sin(t * 2.2) * 0.07 * mood;
    var grey = '#7f8f9e', greyD = '#5f6f7e', greyL = '#b0bec8', belly = '#f2f5f5', dark = '#2f3a46';

    // Grande queue
    ctx.save();
    ctx.translate(-44, -34);
    ctx.rotate(wag);
    ctx.fillStyle = greyD;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-22, -30, -42, -28);
    ctx.quadraticCurveTo(-28, -6, -32, 4);
    ctx.quadraticCurveTo(-18, 26, -38, 30);
    ctx.quadraticCurveTo(-16, 18, 0, 0);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -16, -4, 14, 4, grey, 0.5);
    ctx.restore();

    // Grand aileron dorsal
    ctx.fillStyle = greyD;
    ctx.beginPath();
    ctx.moveTo(-12, -54);
    ctx.quadraticCurveTo(2, -94 + fin * 20, 24, -56);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = grey;
    ctx.beginPath();
    ctx.moveTo(-4, -58);
    ctx.quadraticCurveTo(4, -80 + fin * 16, 16, -60);
    ctx.closePath();
    ctx.fill();
    // Nageoires pectorales
    ell(ctx, 2, -16, 24, 7, greyD, 0.42 + fin);
    ell(ctx, -10, -20, 16, 5, grey, 0.32 + fin);
    // Petite deuxieme dorsale
    ell(ctx, -28, -48, 8, 5, greyD, -0.4);

    // Corps puissant
    ell(ctx, -2, -36, 52, 24, grey);
    ell(ctx, -2, -29, 44, 14, belly);
    ell(ctx, -6, -46, 38, 13, greyL);
    // Ligne de separation gris/blanc
    ctx.strokeStyle = 'rgba(70,90,106,.4)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-40, -28);
    ctx.quadraticCurveTo(0, -20, 38, -24);
    ctx.stroke();
    // Branchies
    ctx.strokeStyle = 'rgba(50,70,86,.55)';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    for (var g = 0; g < 4; g++) {
      ctx.beginPath();
      ctx.moveTo(8 + g * 5, -46);
      ctx.quadraticCurveTo(12 + g * 5, -36, 8 + g * 5, -26);
      ctx.stroke();
    }

    // Tete et museau
    var hx = 42, hy = -36;
    ell(ctx, hx, hy, 17, 15, grey);
    ell(ctx, hx + 4, hy + 4, 12, 10, belly);
    ell(ctx, hx + 15, hy + 2, 10, 7, grey);
    ell(ctx, hx + 24, hy, 5, 3.6, '#4a5a66');
    // Oeil
    eye(ctx, hx + 6, hy - 6, 3.8);
    ell(ctx, hx + 6.8, hy - 7, 1.1, 1.1, '#fff');
    // Grand sourire avec dents
    ctx.fillStyle = '#5a2f3a';
    ctx.beginPath();
    ctx.moveTo(hx + 8, hy + 6);
    ctx.quadraticCurveTo(hx + 18, hy + 9, hx + 28, hy + 3);
    ctx.quadraticCurveTo(hx + 18, hy + 14, hx + 8, hy + 10);
    ctx.closePath();
    ctx.fill();
    for (var d = 0; d < 5; d++) {
      ell(ctx, hx + 11 + d * 3.4, hy + 9, 1.6, 2.2, '#fff');
    }
    ell(ctx, hx + 2, hy + 5, 4.4, 2.6, 'rgba(210,160,170,.25)');
    // Reflet
    ell(ctx, -8, -50, 20, 3, 'rgba(240,250,255,.25)', -0.05);
  };

  SC.draw.manta = function (ctx, t, mood) {
    var flap = Math.sin(t * 1.3) * 8 * mood;
    var tail = Math.sin(t * 1.8) * 0.18 * mood;
    var top = '#3f5a78', topD = '#2f4662', topL = '#5f7fa0', light = '#eef4f8';

    ctx.save();
    ctx.translate(0, -12);
    ctx.scale(1.25, 1.25);
    // Longue queue fouet
    ctx.save();
    ctx.translate(-26, -38);
    ctx.rotate(-0.18 + tail);
    ctx.strokeStyle = topD;
    ctx.lineWidth = 3.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-28, 2, -52, 14);
    ctx.stroke();
    ctx.restore();
    // Ailes larges en losange (vue de dessus)
    var wingTop = -88 - flap;
    var wingBot = 8 + flap;
    ctx.fillStyle = top;
    ctx.beginPath();
    ctx.moveTo(22, -38);
    ctx.quadraticCurveTo(10, -58, -10, wingTop);
    ctx.quadraticCurveTo(-32, -56, -27, -38);
    ctx.quadraticCurveTo(-32, -20, -10, wingBot);
    ctx.quadraticCurveTo(10, -18, 22, -38);
    ctx.closePath();
    ctx.fill();
    // Panneaux d'ailes plus clairs
    ctx.fillStyle = topL;
    ctx.beginPath();
    ctx.moveTo(10, -40);
    ctx.quadraticCurveTo(4, -52, -8, wingTop + 14);
    ctx.quadraticCurveTo(-21, -52, -18, -39);
    ctx.quadraticCurveTo(-21, -26, -8, wingBot - 12);
    ctx.quadraticCurveTo(4, -26, 10, -40);
    ctx.closePath();
    ctx.fill();
    // Bords sombres des ailes
    ctx.fillStyle = topD;
    ctx.beginPath();
    ctx.moveTo(-8, wingTop + 14);
    ctx.quadraticCurveTo(5, -52, 13, -39);
    ctx.quadraticCurveTo(4, -44, -8, wingTop + 14);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-8, wingBot - 12);
    ctx.quadraticCurveTo(5, -26, 13, -39);
    ctx.quadraticCurveTo(4, -34, -8, wingBot - 12);
    ctx.closePath();
    ctx.fill();
    // Corps central
    ell(ctx, 0, -38, 19, 29, top);
    ell(ctx, 3, -38, 11, 21, topL);
    // Marques claires allongées sur le dos (signature manta)
    ell(ctx, -15, -58, 9, 3.4, light, 0.95);
    ell(ctx, -15, -18, 9, 3.4, light, -0.95);
    ell(ctx, 0, -48, 5.4, 2.6, light, 0.5);
    ell(ctx, 0, -28, 5.4, 2.6, light, -0.5);
    // Tête large à l'avant et cornes céphaliques
    ell(ctx, 17, -38, 12, 9.4, topD);
    ell(ctx, 19, -38, 8, 5.6, top);
    ctx.fillStyle = topD;
    ctx.beginPath();
    ctx.moveTo(23, -43);
    ctx.quadraticCurveTo(37, -46, 44, -40 + Math.sin(t * 1.4) * 1.6);
    ctx.quadraticCurveTo(36, -41, 23, -40);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(23, -33);
    ctx.quadraticCurveTo(37, -30, 44, -36 + Math.sin(t * 1.4 + 1) * 1.6);
    ctx.quadraticCurveTo(36, -35, 23, -36);
    ctx.closePath();
    ctx.fill();
    // Petits yeux sombres sur les côtés de la tête
    ell(ctx, 26, -42, 1.8, 2, '#f2f4f0');
    ell(ctx, 26.4, -42, 1, 1.2, '#2b3440');
    ell(ctx, 26, -34, 1.8, 2, '#f2f4f0');
    ell(ctx, 26.4, -34, 1, 1.2, '#2b3440');
    // Branchies
    ctx.strokeStyle = 'rgba(220,235,245,.3)';
    ctx.lineWidth = 1.4;
    for (var g = 0; g < 3; g++) {
      ctx.beginPath();
      ctx.moveTo(9 + g * 3, -40);
      ctx.lineTo(7 + g * 3, -36);
      ctx.stroke();
    }
    // Petits poissons pilotes
    ell(ctx, 52, -60 + Math.sin(t * 2) * 3, 7, 2.6, 'rgba(120,150,180,.55)', 0.1);
    ell(ctx, -44, -18 + Math.sin(t * 1.8 + 1) * 3, 6, 2.2, 'rgba(120,150,180,.5)', -0.1);
    ctx.restore();
  };
  SC.draw.dolphin = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.0) * 2.4 * mood;
    var fin = Math.sin(t * 2.8) * 0.08 * mood;
    var flex = Math.sin(t * 2.2 + 0.6) * 0.05 * mood;
    var blue = '#5f8fb8', blueD = '#3f6f98', blueL = '#9fc4de', belly = '#f2f6f8', bellyD = '#cfdde8', dark = '#2f3a48';

    ctx.save();
    ctx.translate(0, bob - 4);
    ctx.rotate(-0.04 + Math.sin(t * 1.6) * 0.02 * mood);

    // Queue en fanons horizontaux (croissant discret vu de côté)
    ctx.save();
    ctx.translate(-64, -34);
    ctx.rotate(flex * 2 + Math.sin(t * 2.6) * 0.12);
    ctx.fillStyle = blueD;
    ctx.beginPath();
    ctx.moveTo(4, 0);
    ctx.quadraticCurveTo(-14, -13, -36, -12);
    ctx.quadraticCurveTo(-27, -4, -24, 0);
    ctx.quadraticCurveTo(-27, 4, -36, 12);
    ctx.quadraticCurveTo(-14, 13, 4, 2);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = blueL;
    ctx.beginPath();
    ctx.moveTo(-2, -1);
    ctx.quadraticCurveTo(-16, -8, -30, -9);
    ctx.quadraticCurveTo(-20, -3, -12, -1);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Aileron dorsal courbé vers l'arrière
    ctx.fillStyle = blueD;
    ctx.beginPath();
    ctx.moveTo(-16, -62);
    ctx.quadraticCurveTo(-2, -88 + fin * 10, 16, -68);
    ctx.quadraticCurveTo(2, -72, -8, -60);
    ctx.closePath();
    ctx.fill();

    // Nageoire pectorale
    ctx.save();
    ctx.translate(16, -30);
    ctx.rotate(0.55 + fin);
    ctx.fillStyle = blueD;
    ctx.beginPath();
    ctx.moveTo(0, -6);
    ctx.quadraticCurveTo(24, 4, 34, 24);
    ctx.quadraticCurveTo(16, 20, -2, 8);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.15)';
    ctx.beginPath();
    ctx.moveTo(4, -2);
    ctx.quadraticCurveTo(20, 8, 28, 21);
    ctx.quadraticCurveTo(14, 14, 2, 4);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Corps fuselé et arqué
    ctx.fillStyle = blue;
    ctx.beginPath();
    ctx.moveTo(-66, -34);
    ctx.quadraticCurveTo(-46, -54, -12, -62);
    ctx.quadraticCurveTo(26, -70, 52, -58);
    ctx.quadraticCurveTo(72, -50, 78, -40);
    ctx.quadraticCurveTo(72, -26, 48, -20);
    ctx.quadraticCurveTo(16, -12, -18, -16);
    ctx.quadraticCurveTo(-48, -20, -66, -34);
    ctx.closePath();
    ctx.fill();

    // Reflet clair sur le dos
    ctx.fillStyle = blueL;
    ctx.beginPath();
    ctx.moveTo(-46, -46);
    ctx.quadraticCurveTo(-14, -62, 26, -62);
    ctx.quadraticCurveTo(48, -58, 62, -50);
    ctx.quadraticCurveTo(32, -56, -8, -52);
    ctx.quadraticCurveTo(-30, -48, -46, -46);
    ctx.closePath();
    ctx.fill();

    // Ventre clair
    ctx.fillStyle = belly;
    ctx.beginPath();
    ctx.moveTo(-60, -32);
    ctx.quadraticCurveTo(-34, -20, 6, -16);
    ctx.quadraticCurveTo(40, -16, 72, -32);
    ctx.quadraticCurveTo(66, -22, 44, -18);
    ctx.quadraticCurveTo(14, -10, -18, -15);
    ctx.quadraticCurveTo(-42, -19, -60, -32);
    ctx.closePath();
    ctx.fill();

    // Tête arrondie (melon) + bec court
    ctx.fillStyle = blue;
    ctx.beginPath();
    ctx.moveTo(48, -58);
    ctx.quadraticCurveTo(68, -56, 78, -44);
    ctx.quadraticCurveTo(80, -36, 74, -30);
    ctx.quadraticCurveTo(64, -40, 48, -42);
    ctx.closePath();
    ctx.fill();
    // Bec court et arrondi (nez de dauphin)
    ctx.fillStyle = blueD;
    ctx.beginPath();
    ctx.moveTo(72, -42);
    ctx.quadraticCurveTo(86, -41, 90, -36);
    ctx.quadraticCurveTo(86, -31, 72, -33);
    ctx.closePath();
    ctx.fill();
    // Museau clair
    ctx.fillStyle = belly;
    ctx.beginPath();
    ctx.moveTo(52, -34);
    ctx.quadraticCurveTo(72, -30, 88, -34);
    ctx.quadraticCurveTo(74, -22, 50, -24);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = bellyD;
    ctx.beginPath();
    ctx.moveTo(77, -33.5);
    ctx.quadraticCurveTo(86, -33.5, 89, -35);
    ctx.quadraticCurveTo(84, -31.5, 76, -31);
    ctx.closePath();
    ctx.fill();
    // Ligne de bouche souriante
    ctx.strokeStyle = dark;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(89, -35);
    ctx.quadraticCurveTo(81, -29, 68, -32);
    ctx.stroke();
    // Commissure du sourire
    ctx.beginPath();
    ctx.moveTo(68, -32);
    ctx.quadraticCurveTo(65, -31, 63, -33);
    ctx.stroke();
    // Oeil
    ctx.fillStyle = '#f7f4ec';
    ctx.beginPath();
    ctx.ellipse(65, -45, 3.2, 3.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.ellipse(65.8, -45, 1.8, 2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.ellipse(65.2, -46, 0.7, 0.7, 0, 0, Math.PI * 2);
    ctx.fill();
    // Joue rose
    ctx.fillStyle = 'rgba(220,150,170,.25)';
    ctx.beginPath();
    ctx.ellipse(61, -38, 4.2, 2.4, 0, 0, Math.PI * 2);
    ctx.fill();
    // Event
    ctx.fillStyle = blueD;
    ctx.beginPath();
    ctx.ellipse(56, -59, 3.4, 1.4, -0.1, 0, Math.PI * 2);
    ctx.fill();
    // Reflet et gouttes d'eau
    ctx.fillStyle = 'rgba(255,255,255,.22)';
    ctx.beginPath();
    ctx.ellipse(-4, -50, 26, 3, -0.05, 0, Math.PI * 2);
    ctx.fill();
    var spout = (t * 0.4) % 1;
    for (var s = 0; s < 4; s++) {
      var k = ((spout + s * 0.22) % 1);
      var bx = 56 + Math.sin(s * 1.7 + t) * 7 * k;
      var by = -64 - k * 28;
      var br = 2.2 - k * 0.8;
      ctx.fillStyle = 'rgba(225,248,255,' + (0.55 * (1 - k)).toFixed(2) + ')';
      ctx.beginPath();
      ctx.ellipse(bx, by, br, br, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  };

  SC.draw.manatee = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.3) * 1.2 * mood;
    var head = Math.sin(t * 0.8 + 0.4) * 1.4 * mood;
    var flipper = Math.sin(t * 1.6) * 0.12 * mood;
    var grey = '#8a8f98', greyD = '#6f747e', greyL = '#b8bdc4', belly = '#d9dee4', dark = '#2f3a44';

    // Grande queue en paddle
    ell(ctx, -46, -26 + bob, 22, 13, greyD, 0.15);
    ell(ctx, -50, -24 + bob, 14, 8, grey, 0.15);

    // Corps dodu
    ell(ctx, -4, -30 + bob, 46, 25, grey);
    ell(ctx, -4, -24 + bob, 38, 15, belly);
    ell(ctx, -8, -40 + bob, 33, 13, greyL);
    // Plis de peau
    ctx.strokeStyle = 'rgba(70,75,85,.3)';
    ctx.lineWidth = 2;
    for (var i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(-28 + i * 10, -44 + bob);
      ctx.quadraticCurveTo(-22 + i * 10, -34 + bob, -28 + i * 10, -24 + bob);
      ctx.stroke();
    }

    // Nageoires avant
    ctx.save();
    ctx.translate(14, -20 + bob);
    ctx.rotate(0.4 + flipper);
    ell(ctx, 12, 0, 17, 7, greyD, 0.2);
    ell(ctx, 16, 0, 9, 4, grey, 0.2);
    ctx.restore();

    // Tete et museau rond
    var hx = 34, hy = -32 + bob + head;
    ell(ctx, hx, hy, 22, 18, grey);
    ell(ctx, hx + 4, hy + 3, 17, 14, greyL);
    ell(ctx, hx + 16, hy + 6, 13, 10, greyL);
    ell(ctx, hx + 24, hy + 5, 5.4, 4.4, greyD);
    // Narines
    ell(ctx, hx + 27, hy + 2, 1.8, 1.4, '#4a4f58');
    ell(ctx, hx + 23, hy + 1, 1.2, 1, '#4a4f58');
    // Petit oeil
    ell(ctx, hx + 6, hy - 3, 3, 3, '#f2f4f0');
    ell(ctx, hx + 6.4, hy - 3, 1.6, 1.8, dark);
    ell(ctx, hx + 5.6, hy - 3.8, 0.7, 0.7, '#fff');
    // Moustaches
    ctx.strokeStyle = 'rgba(230,235,240,.5)';
    ctx.lineWidth = 1.2;
    for (var w = 0; w < 3; w++) {
      ctx.beginPath();
      ctx.moveTo(hx + 20, hy + 9 + w * 2);
      ctx.lineTo(hx + 31, hy + 8 + w * 3);
      ctx.stroke();
    }
    // Sourire doux
    ctx.strokeStyle = '#4f545e';
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(hx + 12, hy + 9, 5, 0.25, Math.PI - 0.25);
    ctx.stroke();
    // Petite touffe d'herbe marine
    ctx.strokeStyle = '#4f9a6a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(hx + 28, hy + 8);
    ctx.quadraticCurveTo(hx + 36, hy + 4, hx + 40, hy + 10);
    ctx.stroke();
    ell(ctx, hx + 40, hy + 10, 4, 2.4, '#6fbf8a', 0.4);
  };
})(window.SC);
