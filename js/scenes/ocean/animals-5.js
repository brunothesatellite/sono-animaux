(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.swordfish = function (ctx, t, mood) {
    var wag = Math.sin(t * 5.0 + 0.3) * 0.22 * mood;
    var fin = Math.sin(t * 3.4) * 0.08 * mood;
    var blue = '#3f6fa8', blueD = '#2f5688', blueL = '#7fa8d0', belly = '#e8eef4', dark = '#1f2f48';

    // Grande queue en croissant
    ctx.save();
    ctx.translate(-38, -30);
    ctx.rotate(wag);
    ctx.fillStyle = blueD;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-16, -24, -34, -22);
    ctx.quadraticCurveTo(-20, -4, -24, 2);
    ctx.quadraticCurveTo(-14, 18, -32, 22);
    ctx.quadraticCurveTo(-14, 14, 0, 0);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -14, -3, 12, 3.6, blue, 0.5);
    ctx.restore();

    // Voile dorsale
    ctx.fillStyle = blueD;
    ctx.beginPath();
    ctx.moveTo(-14, -46);
    ctx.quadraticCurveTo(2, -82 + fin * 22, 24, -46);
    ctx.quadraticCurveTo(6, -50, -14, -46);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = blue;
    ctx.beginPath();
    ctx.moveTo(-8, -48);
    ctx.quadraticCurveTo(4, -68 + fin * 16, 16, -48);
    ctx.closePath();
    ctx.fill();
    // Nageoires pectorales
    ell(ctx, 4, -20, 18, 5, blueD, 0.45 + fin);
    ell(ctx, -8, -22, 12, 4, blue, 0.35 + fin);

    // Corps allonge
    ell(ctx, -2, -32, 42, 18, blue);
    ell(ctx, -2, -26, 35, 10, belly);
    ell(ctx, -6, -40, 30, 9, blueL);
    // Reflet argente
    ell(ctx, -6, -40, 22, 2.4, 'rgba(240,250,255,.45)', -0.04);

    // Tete et long rostre plat
    var hx = 36, hy = -32;
    ell(ctx, hx, hy, 15, 13, blue);
    ell(ctx, hx + 3, hy + 3, 10, 9, blueL);
    // Longue epee
    ctx.fillStyle = '#3f4a5a';
    ctx.beginPath();
    ctx.moveTo(hx + 12, hy - 4);
    ctx.lineTo(hx + 62, hy - 1);
    ctx.lineTo(hx + 62, hy + 1);
    ctx.lineTo(hx + 12, hy + 4);
    ctx.closePath();
    ctx.fill();
    ell(ctx, hx + 44, hy, 14, 1.2, 'rgba(200,225,245,.5)', 0.02);
    // Oeil
    eye(ctx, hx + 5, hy - 5, 3.4);
    ell(ctx, hx + 5.8, hy - 6, 1, 1, '#fff');
    ctx.strokeStyle = '#1f3f68';
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx + 7, hy + 7);
    ctx.quadraticCurveTo(hx + 12, hy + 9, hx + 15, hy + 5);
    ctx.stroke();
    ell(ctx, hx + 2, hy + 4, 4, 2.4, 'rgba(210,150,160,.2)');
  };

  SC.draw.whaleshark = function (ctx, t, mood) {
    var wag = Math.sin(t * 2.4 + 0.3) * 0.14 * mood;
    var fin = Math.sin(t * 1.8) * 0.06 * mood;
    var grey = '#4f7a9a', greyD = '#3f6280', greyL = '#7fa6c0', belly = '#e8eff4', dark = '#2f4a62';
    var tw = 0.5 + 0.5 * Math.sin(t * 1.8);

    // Grande queue
    ctx.save();
    ctx.translate(-52, -40);
    ctx.rotate(wag);
    ctx.fillStyle = greyD;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-22, -32, -44, -30);
    ctx.quadraticCurveTo(-28, -6, -34, 4);
    ctx.quadraticCurveTo(-20, 26, -40, 32);
    ctx.quadraticCurveTo(-16, 18, 0, 0);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -18, -4, 15, 4.4, grey, 0.45);
    ctx.restore();

    // Ailerons
    ctx.fillStyle = greyD;
    ctx.beginPath();
    ctx.moveTo(-8, -64);
    ctx.quadraticCurveTo(8, -108 + fin * 18, 34, -66);
    ctx.closePath();
    ctx.fill();
    ell(ctx, 8, -32, 28, 8, greyD, 0.42 + fin);
    ell(ctx, -8, -36, 18, 5, grey, 0.32 + fin);
    ell(ctx, -36, -58, 9, 5, greyD, -0.4);

    // Corps massif
    ell(ctx, -2, -44, 62, 29, grey);
    ell(ctx, -2, -36, 52, 17, belly);
    ell(ctx, -8, -56, 46, 16, greyL);
    // Lignes blanches laterales
    ctx.strokeStyle = 'rgba(240,248,252,.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-46, -36);
    ctx.quadraticCurveTo(0, -28, 44, -34);
    ctx.stroke();

    // Tete large et plate
    var hx = 52, hy = -44;
    ell(ctx, hx, hy, 24, 19, grey);
    ell(ctx, hx + 4, hy + 5, 18, 12, belly);
    ell(ctx, hx + 20, hy + 1, 13, 10, greyD);
    ell(ctx, hx + 30, hy, 3.6, 2.8, '#2f4a62');
    // Large bouche
    ctx.strokeStyle = '#264058';
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx + 2, hy + 10);
    ctx.quadraticCurveTo(hx + 20, hy + 15, hx + 34, hy + 6);
    ctx.stroke();
    // Oeils doux
    ell(ctx, hx + 8, hy - 6, 4.8, 5, '#f2f4f0');
    ell(ctx, hx + 8.6, hy - 6, 2.4, 2.8, dark);
    ell(ctx, hx + 7.6, hy - 7.4, 0.9, 0.9, '#fff');
    // Branchies
    ctx.strokeStyle = 'rgba(40,70,94,.45)';
    ctx.lineWidth = 2.2;
    for (var g = 0; g < 5; g++) {
      ctx.beginPath();
      ctx.moveTo(18 + g * 5, -54);
      ctx.quadraticCurveTo(22 + g * 5, -44, 18 + g * 5, -32);
      ctx.stroke();
    }

    // Taches blanches du requin-baleine
    var spots = [[-40, -50], [-26, -58], [-12, -48], [2, -60], [14, -46], [-30, -34], [-6, -34], [10, -36], [-18, -66], [6, -70], [26, -58], [-44, -38], [22, -48], [-2, -72], [34, -52]];
    for (var i = 0; i < spots.length; i++) {
      var pulse = 0.6 + 0.4 * Math.sin(t * 2.0 + i * 0.8);
      ell(ctx, spots[i][0], spots[i][1], 2.8, 2.4, 'rgba(240,248,252,' + (0.55 + 0.4 * tw * pulse * 0.4).toFixed(2) + ')');
      ell(ctx, spots[i][0] - 0.6, spots[i][1] - 0.6, 1, 0.9, '#fff');
    }
    // Lignes claires sur le dos
    for (var l = 0; l < 3; l++) {
      ell(ctx, -24 + l * 20, -62 - l * 2, 14, 1.6, 'rgba(230,245,255,.25)', -0.1);
    }
  };

  SC.draw.whale = function (ctx, t, mood) {
    var wag = Math.sin(t * 1.4 + 0.2) * 0.10 * mood;
    var fin = Math.sin(t * 1.8) * 0.08 * mood;
    var spout = (t * 0.45) % 1;
    var blue = '#3f5f82', blueD = '#2f4a6a', blueL = '#7f9fbe', belly = '#d9e4ec', bellyD = '#b9cbd8', groove = '#8fa6b8', dark = '#1f3048';

    // Nageoire caudale (fanons) derrière le pédoncule
    ctx.save();
    ctx.translate(-62, -42);
    ctx.rotate(wag);
    ctx.fillStyle = blueD;
    ctx.beginPath();
    ctx.moveTo(4, 2);
    ctx.quadraticCurveTo(-14, -26, -40, -34);
    ctx.quadraticCurveTo(-34, -16, -50, -10);
    ctx.quadraticCurveTo(-28, -4, -16, 0);
    ctx.quadraticCurveTo(-28, 4, -50, 10);
    ctx.quadraticCurveTo(-34, 16, -40, 34);
    ctx.quadraticCurveTo(-14, 26, 4, 2);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.10)';
    ctx.beginPath();
    ctx.moveTo(-2, 0);
    ctx.quadraticCurveTo(-20, -18, -38, -28);
    ctx.quadraticCurveTo(-24, -10, -18, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Petite dorsale recourbée
    ctx.fillStyle = blueD;
    ctx.beginPath();
    ctx.moveTo(-22, -70);
    ctx.quadraticCurveTo(-12, -88 + fin * 8, -2, -74);
    ctx.quadraticCurveTo(-12, -78, -22, -70);
    ctx.closePath();
    ctx.fill();

    // Silhouette allongée : pédoncule fin à gauche, tête massive à droite
    var bodyGrad = ctx.createLinearGradient(0, -88, 0, -10);
    bodyGrad.addColorStop(0, blueL);
    bodyGrad.addColorStop(0.42, blue);
    bodyGrad.addColorStop(1, blueD);
    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.moveTo(-70, -42);
    ctx.quadraticCurveTo(-46, -64, -6, -76);
    ctx.quadraticCurveTo(34, -86, 66, -72);
    ctx.quadraticCurveTo(90, -60, 92, -42);
    ctx.quadraticCurveTo(92, -24, 70, -18);
    ctx.quadraticCurveTo(42, -10, 18, -18);
    ctx.quadraticCurveTo(-18, -24, -42, -26);
    ctx.quadraticCurveTo(-58, -28, -70, -42);
    ctx.closePath();
    ctx.fill();

    // Ventre clair
    ctx.fillStyle = belly;
    ctx.beginPath();
    ctx.moveTo(-66, -40);
    ctx.quadraticCurveTo(-30, -26, 20, -18);
    ctx.quadraticCurveTo(50, -12, 78, -24);
    ctx.quadraticCurveTo(88, -34, 86, -42);
    ctx.quadraticCurveTo(60, -34, 30, -32);
    ctx.quadraticCurveTo(-10, -34, -44, -38);
    ctx.closePath();
    ctx.fill();

    // Plis de gorge (sillons ventraux)
    ctx.strokeStyle = 'rgba(110,135,155,.55)';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    for (var g = 0; g < 5; g++) {
      ctx.beginPath();
      ctx.moveTo(26 + g * 9, -27);
      ctx.quadraticCurveTo(32 + g * 9, -23, 27 + g * 9, -17 + g * 1.2);
      ctx.stroke();
    }

    // Grande nageoire pectorale blanche, caractéristique de la baleine à bosse
    ctx.save();
    ctx.translate(18, -34);
    ctx.rotate(-0.35 + fin);
    ctx.fillStyle = belly;
    ctx.beginPath();
    ctx.moveTo(0, -7);
    ctx.quadraticCurveTo(-22, 0, -46, 16);
    ctx.quadraticCurveTo(-34, 24, -8, 12);
    ctx.quadraticCurveTo(4, 4, 0, -7);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = bellyD;
    ctx.beginPath();
    ctx.moveTo(-6, -2);
    ctx.quadraticCurveTo(-24, 4, -42, 16);
    ctx.quadraticCurveTo(-28, 20, -10, 10);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = groove;
    ctx.lineWidth = 1.8;
    for (var p = 0; p < 3; p++) {
      ctx.beginPath();
      ctx.moveTo(-14 - p * 8, 8 + p * 1.5);
      ctx.lineTo(-22 - p * 8, 13 + p * 1.5);
      ctx.stroke();
    }
    ctx.restore();

    // Tubercules sur le dessus du museau
    var bumps = [[62, -62], [70, -56], [76, -49], [80, -41], [54, -66]];
    for (var b = 0; b < bumps.length; b++) {
      ell(ctx, bumps[b][0], bumps[b][1], 2.2, 1.8, 'rgba(230,240,250,.45)');
    }
    // Oeil près de la commissure
    ell(ctx, 58, -48, 3.4, 3.4, '#f7f4ec');
    ell(ctx, 59, -48, 1.9, 2.1, dark);
    ell(ctx, 58.5, -49, 0.7, 0.7, '#fff');
    // Ligne de bouche discrète
    ctx.strokeStyle = dark;
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(88, -36);
    ctx.quadraticCurveTo(74, -30, 52, -34);
    ctx.stroke();
    ell(ctx, 56, -40, 4, 2.2, 'rgba(220,150,170,.25)');

    // Event et souffle
    ell(ctx, 42, -77, 6.5, 2.6, blueD);
    for (var s = 0; s < 6; s++) {
      var k = ((spout + s * 0.16) % 1);
      var bx = 42 + Math.sin(s * 1.7 + t) * 10 * k;
      var by = -80 - k * 46;
      var br = 3.4 - k * 1.2;
      ell(ctx, bx, by, br, br, 'rgba(225,248,255,' + (0.65 * (1 - k)).toFixed(2) + ')');
    }
    ell(ctx, -6, -68, 36, 4, 'rgba(230,244,255,.22)', -0.08);
  };

  SC.draw.stingray = function (ctx, t, mood) {
    var flap = Math.sin(t * 1.8 + 0.4) * 0.18 * mood;
    var tail = Math.sin(t * 2.0) * 0.22 * mood;
    var sand = '#b89a62', sandD = '#967a48', sandL = '#e0c88a', light = '#f2e4c0';

    // Longue queue fouet
    ctx.save();
    ctx.translate(-16, -18);
    ctx.rotate(-0.12 + tail);
    ctx.strokeStyle = sandD;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-26, 2, -52, -6);
    ctx.stroke();
    ell(ctx, -52, -6, 3.4, 2.4, sandD);
    ctx.restore();

    // Disque plat avec bords qui ondulent
    ctx.save();
    ctx.translate(0, -18);
    ctx.fillStyle = sandD;
    ctx.beginPath();
    ctx.moveTo(-28, 4);
    ctx.quadraticCurveTo(-36, -10 - flap * 10, -18, -16);
    ctx.quadraticCurveTo(0, -24, 18, -16);
    ctx.quadraticCurveTo(36, -10 + flap * 10, 28, 4);
    ctx.quadraticCurveTo(12, 12, 0, 10);
    ctx.quadraticCurveTo(-12, 12, -28, 4);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = sand;
    ctx.beginPath();
    ctx.moveTo(-23, 2);
    ctx.quadraticCurveTo(-30, -9 - flap * 9, -15, -14);
    ctx.quadraticCurveTo(0, -20, 15, -14);
    ctx.quadraticCurveTo(30, -9 + flap * 9, 23, 2);
    ctx.quadraticCurveTo(10, 8, 0, 7);
    ctx.quadraticCurveTo(-10, 8, -23, 2);
    ctx.closePath();
    ctx.fill();
    ell(ctx, 0, -6, 14, 8, sandL);
    // Taches claires
    ell(ctx, -10, -8, 3.6, 2.8, light, 0.2);
    ell(ctx, 8, -10, 3.4, 2.6, light, -0.2);
    ell(ctx, 2, -14, 2.8, 2, light, 0);
    ell(ctx, -16, -4, 2.6, 2, light, 0.3);
    ell(ctx, 15, -4, 2.8, 2.2, light, -0.3);
    // Yeux sur le dessus
    ell(ctx, -5, -18, 3.4, 3.6, '#f2f4f0');
    ell(ctx, 5, -18, 3.4, 3.6, '#f2f4f0');
    ell(ctx, -4.6, -17.6, 1.8, 2, '#2f2a24');
    ell(ctx, 5.4, -17.6, 1.8, 2, '#2f2a24');
    ell(ctx, -5.2, -18.6, 0.7, 0.7, '#fff');
    ell(ctx, 4.8, -18.6, 0.7, 0.7, '#fff');
    ctx.restore();

    // Rides de sable
    ell(ctx, 0, 0, 26, 3.4, 'rgba(60,70,50,.18)');
  };

  SC.draw.shrimp = function (ctx, t, mood) {
    var sway = Math.sin(t * 2.4) * 0.08 * mood;
    var ant = Math.sin(t * 2.8) * 0.15 * mood;
    var pink = '#f08a9a', pinkD = '#d95a72', pinkL = '#f7b8c4', white = '#f7f4ec', orange = '#f2a03a', dark = '#2f2430';

    ctx.save();
    ctx.translate(0, -6);
    ctx.rotate(sway);

    // Longue queue recourbee
    var tailPts = [[-4, -10], [-14, -4], [-22, 4], [-28, 10], [-34, 8]];
    for (var i = 0; i < tailPts.length; i++) {
      ell(ctx, tailPts[i][0], tailPts[i][1], 8 - i * 1.1, 6.4 - i * 0.8, i % 2 ? pinkD : pink, -0.4);
      if (i < 3) ell(ctx, tailPts[i][0] - 2, tailPts[i][1] - 1, 2, 3, white, -0.4);
    }
    // Eventail de queue
    ell(ctx, -37, 7, 7, 4.4, pinkL, 0.4);
    ell(ctx, -38, 12, 6, 3.8, orange, 0.8);
    ell(ctx, -34, 2, 5, 3.4, pink, -0.1);

    // Petites pattes
    ctx.strokeStyle = pinkD;
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    for (var l = 0; l < 3; l++) {
      ctx.beginPath();
      ctx.moveTo(2 + l * 4, -2 + l * 2);
      ctx.lineTo(6 + l * 4, 5 + l * 2);
      ctx.stroke();
      ell(ctx, 7 + l * 4, 6 + l * 2, 2.4, 1.6, pinkL);
    }

    // Corps en arc
    ell(ctx, 2, -18, 13, 15, pink);
    ell(ctx, 2, -20, 8, 11, pinkL);
    ell(ctx, 4, -22, 3, 8, white, 0.1);
    ell(ctx, -1, -12, 5, 4, orange);
    // Petites pinces
    ctx.save();
    ctx.translate(12, -20);
    ctx.rotate(0.25 + Math.sin(t * 3.2) * 0.1);
    ell(ctx, 6, -4, 7, 4, pinkD, -0.3);
    ell(ctx, 11, -7, 4.4, 2.8, pinkL, -0.4);
    ctx.restore();
    ctx.save();
    ctx.translate(4, -10);
    ctx.rotate(0.6);
    ell(ctx, 6, 0, 6, 3.6, pink, 0.1);
    ell(ctx, 10, -3, 3.8, 2.4, pinkL, -0.2);
    ctx.restore();

    // Longues antennes blanches
    ctx.strokeStyle = 'rgba(247,244,236,.85)';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(8, -30);
    ctx.bezierCurveTo(22, -44, 34, -30 + ant * 30, 40, -44 + ant * 40);
    ctx.moveTo(4, -31);
    ctx.bezierCurveTo(12, -46, 20, -42 - ant * 20, 24, -52 - ant * 30);
    ctx.stroke();

    // Tete et grands yeux
    ell(ctx, 8, -29, 9, 8, pinkD);
    ell(ctx, 11, -28, 5.4, 5, pink);
    eye(ctx, 11, -31, 2.8);
    ell(ctx, 11.6, -31.8, 0.9, 0.9, '#fff');
    ell(ctx, 5, -27, 2.8, 1.8, 'rgba(255,180,190,.4)');
    // Bandes blanches sur le dos
    ctx.strokeStyle = 'rgba(255,248,250,.7)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-4, -25);
    ctx.lineTo(6, -22);
    ctx.moveTo(-7, -16);
    ctx.lineTo(4, -12);
    ctx.stroke();
    ctx.restore();
  };
})(window.SC);
