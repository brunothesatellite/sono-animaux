(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  function drawMiniStar(ctx, x, y, r, col, rot) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot || 0);
    ctx.fillStyle = col;
    ctx.beginPath();
    for (var i = 0; i < 10; i++) {
      var a = -Math.PI / 2 + i * Math.PI / 5;
      var rad = i % 2 === 0 ? r : r * 0.45;
      if (i === 0) ctx.moveTo(Math.cos(a) * rad, Math.sin(a) * rad);
      else ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  SC.draw.gargoyle = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.4) * 0.8 * mood;
    var head = Math.sin(t * 0.9 + 0.4) * 0.05 * mood;
    var wing = Math.sin(t * 1.8) * 0.08 * mood;
    var tailWag = Math.sin(t * 2.0) * 0.14 * mood;
    var stone = '#7f7896', stoneD = '#696287', stoneL = '#9a93af', moss = '#6f9a6a';

    // Queue en pierre
    ctx.save();
    ctx.translate(-18, -12);
    ctx.rotate(tailWag);
    ctx.strokeStyle = stoneD;
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-16, -6, -20, -22);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-20, -22);
    ctx.lineTo(-27, -23);
    ctx.lineTo(-22, -17);
    ctx.closePath();
    ctx.fillStyle = stoneD;
    ctx.fill();
    ctx.restore();

    // Petites ailes repliees
    ctx.save();
    ctx.translate(-14, -38 + bob);
    ctx.rotate(-0.15 + wing);
    ell(ctx, -12, 0, 16, 10, stoneD, -0.35);
    ell(ctx, -14, -6, 10, 6, stoneL, -0.35);
    ctx.restore();
    ctx.save();
    ctx.translate(14, -38 + bob);
    ctx.rotate(0.15 - wing);
    ell(ctx, 12, 0, 16, 10, stoneD, 0.35);
    ell(ctx, 14, -6, 10, 6, stoneL, 0.35);
    ctx.restore();

    // Corps accroupi
    ell(ctx, 0, -24 + bob, 22, 19, stone);
    ell(ctx, 2, -22 + bob, 16, 13, stoneL);
    // Pattes sur le socle
    ell(ctx, -13, -4 + bob, 8, 4.5, stoneD);
    ell(ctx, 13, -4 + bob, 8, 4.5, stoneD);
    ell(ctx, -16, -3 + bob, 3.4, 2.4, stoneL);
    ell(ctx, -11, -3 + bob, 3.4, 2.4, stoneL);
    ell(ctx, 10, -3 + bob, 3.4, 2.4, stoneL);
    ell(ctx, 15, -3 + bob, 3.4, 2.4, stoneL);
    // Mousse sur l'epaule
    ell(ctx, -13, -37 + bob, 7, 3.4, moss, -0.2);
    ell(ctx, -16, -33 + bob, 3.4, 2.4, moss, 0);

    // Bras
    ell(ctx, 20, -26 + bob, 6.6, 8, stoneD, 0.35);
    ell(ctx, -20, -26 + bob, 6.6, 8, stoneD, -0.35);

    // Tete
    ctx.save();
    ctx.translate(0, -48 + bob);
    ctx.rotate(head);
    // Cornes
    ell(ctx, -13, -14, 4.4, 8, stoneD, -0.4);
    ell(ctx, 13, -14, 4.4, 8, stoneD, 0.4);
    ell(ctx, -13, -15, 2.2, 4.4, stoneL, -0.4);
    ell(ctx, 13, -15, 2.2, 4.4, stoneL, 0.4);
    // Oreilles pointues
    ell(ctx, -19, 0, 5.4, 7, stoneD, -0.4);
    ell(ctx, 19, 0, 5.4, 7, stoneD, 0.4);
    ell(ctx, 0, 0, 20, 17, stone);
    ell(ctx, 2, 2, 15, 12.5, stoneL);
    // Grands yeux jaunes
    ell(ctx, -7, -2, 5.4, 5.8, '#f2d44a');
    ell(ctx, 7, -2, 5.4, 5.8, '#f2d44a');
    ell(ctx, -6.6, -1.6, 2.4, 2.8, '#2b2140');
    ell(ctx, 7.4, -1.6, 2.4, 2.8, '#2b2140');
    ell(ctx, -7.4, -2.8, 1, 1, '#fff');
    ell(ctx, 6.6, -2.8, 1, 1, '#fff');
    // Grand sourire en pierre
    ctx.strokeStyle = '#4f4868';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 5, 8.4, 0.2, Math.PI - 0.2);
    ctx.stroke();
    // Petites dents
    ell(ctx, -4, 11.4, 2, 2.4, '#e8e4f2');
    ell(ctx, 4, 11.4, 2, 2.4, '#e8e4f2');
    // Nez
    ell(ctx, 0, 3, 2.6, 2.2, stoneD);
    ell(ctx, -10, 5, 3, 2, 'rgba(200,150,190,.3)');
    ell(ctx, 10, 5, 3, 2, 'rgba(200,150,190,.3)');
    ctx.restore();
  };

  SC.draw.broomwitch = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.9) * 1.2 * mood;
    var sway = Math.sin(t * 1.4) * 0.04 * mood;
    var hatSway = Math.sin(t * 2.2) * 0.05 * mood;

    ctx.save();
    ctx.translate(0, bob);
    ctx.rotate(sway);

    // Balai : manche en bois et paille
    ctx.strokeStyle = '#8a5f3a';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-34, -22);
    ctx.lineTo(40, -28);
    ctx.stroke();
    ctx.strokeStyle = '#a87848';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-34, -24);
    ctx.lineTo(30, -29);
    ctx.stroke();
    // Paille du balai a gauche
    ctx.strokeStyle = '#e8c15a';
    ctx.lineWidth = 2.6;
    for (var i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(-22, -23);
      ctx.quadraticCurveTo(-34, -22 + i * 4, -48, -20 + i * 5);
      ctx.stroke();
    }
    ctx.strokeStyle = '#c9a03a';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-24, -24);
    ctx.lineTo(-20, -20);
    ctx.stroke();

    // Jambes de la sorciere assise sur le balai
    line(ctx, -8, -30, -20, -22, '#f08a2e', 7);
    line(ctx, -20, -22, -25, -14, '#7a4f9a', 6);
    ell(ctx, -27, -11, 8, 4, '#2f2a40');
    line(ctx, 4, -30, -10, -24, '#f08a2e', 7);
    line(ctx, -10, -24, -14, -16, '#7a4f9a', 6);
    ell(ctx, -16, -14, 8, 4, '#2f2a40');

    // Robe violette
    ell(ctx, 0, -42, 20, 22, '#6f4a9a');
    ctx.fillStyle = '#6f4a9a';
    ctx.beginPath();
    ctx.moveTo(-13, -58);
    ctx.lineTo(13, -58);
    ctx.lineTo(24, -28);
    ctx.quadraticCurveTo(0, -22, -24, -28);
    ctx.closePath();
    ctx.fill();
    ell(ctx, 0, -42, 13, 15, '#8560b4');
    // Ceinture
    ctx.strokeStyle = '#f2b441';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-15, -39);
    ctx.quadraticCurveTo(0, -36, 15, -39);
    ctx.stroke();
    ell(ctx, 0, -38, 3.6, 3.6, '#f2b441');
    // Etoiles
    drawMiniStar(ctx, -6, -48, 3.4, '#f2b441', 0.3);
    drawMiniStar(ctx, 9, -45, 2.6, '#f2b441', -0.2);
    drawMiniStar(ctx, 12, -32, 2.4, '#f2b441', 0.2);

    // Bras tenant le manche
    ctx.strokeStyle = '#6f4a9a';
    ctx.lineWidth = 7.4;
    ctx.beginPath();
    ctx.moveTo(11, -50);
    ctx.quadraticCurveTo(22, -44, 25, -32);
    ctx.stroke();
    ell(ctx, 25, -30, 4, 4, '#f6d2aa');

    // Cheveux oranges qui volent
    ctx.strokeStyle = '#e8763a';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-10, -64);
    ctx.quadraticCurveTo(-26, -64 + Math.sin(t * 2) * 3, -31, -52);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-10, -68);
    ctx.quadraticCurveTo(-28, -72 + Math.sin(t * 2 + 1) * 3, -34, -62);
    ctx.stroke();
    ell(ctx, -8, -66, 7, 8, '#e8763a', -0.2);

    // Tete
    var hx = 5, hy = -68;
    ell(ctx, hx, hy, 14, 13, '#f6d2aa');
    ell(ctx, hx + 1, hy + 1, 11, 10, '#f9dcba');
    eye(ctx, hx - 4, hy - 1, 2.2);
    eye(ctx, hx + 5, hy - 1, 2.2);
    ell(ctx, hx - 4.5, hy - 1.7, 0.7, 0.7, '#fff');
    ell(ctx, hx + 4.5, hy - 1.7, 0.7, 0.7, '#fff');
    ell(ctx, hx + 1, hy + 3, 2, 1.6, '#e8a88a');
    ell(ctx, hx - 9, hy + 3, 2.6, 1.8, 'rgba(235,130,120,.35)');
    ell(ctx, hx + 10, hy + 3, 2.6, 1.8, 'rgba(235,130,120,.35)');
    ctx.strokeStyle = '#8a4a3a';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(hx + 1, hy + 5, 4.4, 0.25, Math.PI - 0.25);
    ctx.stroke();

    // Chapeau pointu
    ctx.save();
    ctx.translate(hx, hy - 10);
    ctx.rotate(hatSway);
    ctx.fillStyle = '#4f3a7a';
    ctx.beginPath();
    ctx.moveTo(-20, 0);
    ctx.quadraticCurveTo(-12, -30, 10, -32);
    ctx.quadraticCurveTo(16, -24, 14, -8);
    ctx.quadraticCurveTo(14, -2, 20, 0);
    ctx.closePath();
    ctx.fill();
    ell(ctx, 0, 0, 23, 5, '#5f488f');
    ell(ctx, -2, -12, 4, 4, '#f2b441');
    ell(ctx, -2, -12, 1.8, 1.8, '#fff3c4');
    ctx.restore();
    ctx.restore();
  };

  SC.draw.wisp = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.0) * 1.5 * mood;
    var pulse = 0.9 + 0.1 * Math.sin(t * 3.2);

    ctx.save();
    ctx.translate(0, -26 + bob);
    // Petite trainee d'etincelles
    for (var i = 1; i <= 4; i++) {
      var k = i / 4;
      ell(ctx, -22 - k * 16 + Math.sin(t * 2.4 + i) * 3, 8 + k * 9 - Math.sin(t * 2.3 + i) * 4, 4.4 - k * 2.4, 4.4 - k * 2.4, 'rgba(255,232,150,' + (0.75 - k * 0.5).toFixed(2) + ')');
    }
    // Halo interne
    ell(ctx, 0, 0, 24 * pulse, 24 * pulse, 'rgba(255,238,160,.35)');
    ell(ctx, 0, 0, 18 * pulse, 18 * pulse, 'rgba(255,247,205,.75)');
    ell(ctx, 0, 0, 14, 14, '#fffbe0');
    ell(ctx, -4, -5, 5, 4, 'rgba(255,255,255,.65)', -0.4);
    // Petit visage joyeux
    ell(ctx, -4.4, -1, 2.4, 2.8, '#6f4a2e');
    ell(ctx, 4.4, -1, 2.4, 2.8, '#6f4a2e');
    ell(ctx, -5, -1.8, 0.8, 0.8, '#fff');
    ell(ctx, 3.8, -1.8, 0.8, 0.8, '#fff');
    ctx.strokeStyle = '#8a5f3a';
    ctx.lineWidth = 1.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, 2.6, 3.2, 0.25, Math.PI - 0.25);
    ctx.stroke();
    ell(ctx, -8, 2, 2, 1.4, 'rgba(240,160,150,.45)');
    ell(ctx, 8, 2, 2, 1.4, 'rgba(240,160,150,.45)');
    // Petites etincelles autour
    for (var s = 0; s < 4; s++) {
      var a = t * 1.2 + s * Math.PI / 2;
      ell(ctx, Math.cos(a) * 24, Math.sin(a) * 18, 1.8, 1.8, 'rgba(255,242,170,.8)');
    }
    ctx.restore();
  };

  SC.draw.bigghost = function (ctx, t, mood) {
    var wob = Math.sin(t * 1.3) * 4 * mood;
    var arm = Math.sin(t * 1.8) * 0.14 * mood;
    var white = '#f4f0ff', shade = '#d3c8ee', mint = '#e8f4ff';

    // Grande silhouette en drape
    ctx.beginPath();
    ctx.moveTo(-34, -74);
    ctx.quadraticCurveTo(-34, -126, 0, -130);
    ctx.quadraticCurveTo(34, -126, 34, -74);
    ctx.lineTo(37, -16);
    ctx.quadraticCurveTo(27 + wob, -5, 18, -16);
    ctx.quadraticCurveTo(9 - wob, -27, 0, -15);
    ctx.quadraticCurveTo(-9 + wob, -3, -18, -16);
    ctx.quadraticCurveTo(-28 - wob, -27, -37, -16);
    ctx.closePath();
    ctx.fillStyle = white;
    ctx.fill();
    ctx.fillStyle = shade;
    ctx.beginPath();
    ctx.moveTo(12, -126);
    ctx.quadraticCurveTo(34, -118, 34, -74);
    ctx.lineTo(37, -16);
    ctx.quadraticCurveTo(27 + wob, -5, 18, -16);
    ctx.quadraticCurveTo(16, -60, 12, -126);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -14, -104, 13, 18, 'rgba(255,255,255,.55)', -0.25);
    ell(ctx, 2, -62, 24, 20, 'rgba(232,244,255,.45)');

    // Grands bras ouverts
    ctx.save();
    ctx.translate(-32, -66);
    ctx.rotate(0.55 + arm);
    ell(ctx, -17, 2, 16, 8.5, white, -0.25);
    ctx.restore();
    ctx.save();
    ctx.translate(32, -66);
    ctx.rotate(-0.55 - arm);
    ell(ctx, 17, 2, 16, 8.5, white, 0.25);
    ctx.restore();

    // Noeud papillon violet
    ell(ctx, -8, -52, 9, 6, '#7a5a9f', 0.4);
    ell(ctx, 8, -52, 9, 6, '#7a5a9f', -0.4);
    ell(ctx, 0, -52, 4.4, 4.4, '#5f4085');

    // Visage doux
    ell(ctx, -12, -92, 7.4, 8.6, '#2f2748');
    ell(ctx, 12, -92, 7.4, 8.6, '#2f2748');
    ell(ctx, -10.6, -95, 2.6, 2.8, '#fff');
    ell(ctx, 13.4, -95, 2.6, 2.8, '#fff');
    ell(ctx, -20, -82, 5.4, 3.4, 'rgba(240,160,190,.4)');
    ell(ctx, 20, -82, 5.4, 3.4, 'rgba(240,160,190,.4)');
    // Grand sourire chaleureux
    ell(ctx, 0, -77, 7, 5.4, '#2f2748');
    ell(ctx, 0, -75.4, 4.8, 3.2, '#e89ab8');
    // Petites etoiles de lumiere autour
    for (var i = 0; i < 3; i++) {
      var a = t * 0.8 + i * 2.1;
      drawMiniStar(ctx, Math.cos(a) * 54, -70 + Math.sin(a) * 30, 4.4, 'rgba(255,238,176,.75)', a);
    }
  };

  SC.draw.pumpkinqueen = function (ctx, t, mood) {
    var wob = Math.sin(t * 1.5) * 0.03 * mood;
    var shine = 0.6 + 0.4 * Math.sin(t * 2.2);

    ctx.save();
    ctx.translate(0, -2);
    ctx.rotate(wob);
    ell(ctx, 0, 3, 48, 7, 'rgba(20,12,30,.26)');

    // Cape violette derriere
    ctx.fillStyle = '#5f3f8f';
    ctx.beginPath();
    ctx.moveTo(-30, -84);
    ctx.quadraticCurveTo(-58, -56, -50, -6);
    ctx.lineTo(50, -6);
    ctx.quadraticCurveTo(58, -56, 30, -84);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#7a55ab';
    ctx.beginPath();
    ctx.moveTo(-25, -82);
    ctx.quadraticCurveTo(-42, -55, -38, -8);
    ctx.lineTo(38, -8);
    ctx.quadraticCurveTo(42, -55, 25, -82);
    ctx.closePath();
    ctx.fill();

    // Bras en vigne
    ctx.strokeStyle = '#5f8a4a';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-38, -44);
    ctx.quadraticCurveTo(-54, -50 + Math.sin(t * 2) * 3, -58, -62);
    ctx.moveTo(38, -44);
    ctx.quadraticCurveTo(54, -50 - Math.sin(t * 2) * 3, 58, -62);
    ctx.stroke();
    ell(ctx, -58, -65, 8, 5.4, '#7fb86a', -0.5);
    ell(ctx, 58, -65, 8, 5.4, '#7fb86a', 0.5);

    // Grande citrouille
    ell(ctx, -29, -48, 27, 35, '#e67a28');
    ell(ctx, 29, -48, 27, 35, '#e67a28');
    ell(ctx, -14, -48, 28, 38, '#f08a2e');
    ell(ctx, 14, -48, 28, 38, '#f08a2e');
    ell(ctx, 0, -48, 42, 38, '#f79a3d');
    ell(ctx, 0, -48, 36, 32, '#faa84f');
    ell(ctx, -16, -68, 18, 10, 'rgba(255,236,185,.28)', -0.2);
    // Feuilles en collerette
    var leaves = [[-28, -82, -0.7], [-10, -86, -0.2], [10, -86, 0.2], [28, -82, 0.7]];
    for (var l = 0; l < leaves.length; l++) {
      ell(ctx, leaves[l][0], leaves[l][1], 15, 7, l % 2 ? '#5f9a58' : '#7fb86a', leaves[l][2]);
    }
    // Couronne doree
    ctx.fillStyle = '#f2c14a';
    ctx.beginPath();
    ctx.moveTo(-20, -88);
    ctx.lineTo(-24, -108);
    ctx.lineTo(-12, -98);
    ctx.lineTo(-8, -114);
    ctx.lineTo(0, -100);
    ctx.lineTo(8, -114);
    ctx.lineTo(12, -98);
    ctx.lineTo(24, -108);
    ctx.lineTo(20, -88);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#c99a2e';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-20, -88);
    ctx.lineTo(20, -88);
    ctx.stroke();
    ell(ctx, 0, -95, 4, 4, '#e04a5a');
    ell(ctx, -13, -92, 3, 3, '#6fb0e8');
    ell(ctx, 13, -92, 3, 3, '#7fd07f');
    drawMiniStar(ctx, 0, -115, 6, '#ffe08a', 0);

    // Visage lumineux
    ctx.fillStyle = '#ffe08a';
    ctx.beginPath();
    ctx.moveTo(-24, -62);
    ctx.quadraticCurveTo(-17, -72, -10, -63);
    ctx.quadraticCurveTo(-17, -58, -24, -62);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(24, -62);
    ctx.quadraticCurveTo(17, -72, 10, -63);
    ctx.quadraticCurveTo(17, -58, 24, -62);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-29, -42);
    ctx.quadraticCurveTo(-16, -23, 0, -23);
    ctx.quadraticCurveTo(16, -23, 29, -42);
    ctx.quadraticCurveTo(16, -36, 8, -36);
    ctx.lineTo(6, -29);
    ctx.lineTo(0, -29);
    ctx.lineTo(-2, -36);
    ctx.quadraticCurveTo(-16, -36, -29, -42);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -17, -65, 4.4, 3.4, 'rgba(255,255,255,' + (0.45 * shine).toFixed(2) + ')');
    // Petit nez triangle
    ctx.fillStyle = '#4a2214';
    ctx.beginPath();
    ctx.moveTo(0, -54);
    ctx.lineTo(-5, -48);
    ctx.lineTo(5, -48);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };

  SC.draw.candywizard = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.6) * 1.1 * mood;
    var wave = Math.sin(t * 2.8) * 0.2 * mood;
    var sway = Math.sin(t * 1.6) * 0.03 * mood;
    var robe = '#5f4a9a', robeD = '#4a387c', robeL = '#7a62b8';
    var gold = '#f2c14a';

    ctx.save();
    ctx.rotate(sway);

    // Chaussures orange
    ell(ctx, -11, -3 + bob, 11, 5, '#e8763a');
    ell(ctx, 11, -3 + bob, 11, 5, '#e8763a');
    ell(ctx, -18, -5 + bob, 5, 3, '#e8763a', -0.3);
    ell(ctx, 18, -5 + bob, 5, 3, '#e8763a', 0.3);

    // Longue robe etoilee
    ctx.fillStyle = robe;
    ctx.beginPath();
    ctx.moveTo(-16, -52 + bob);
    ctx.lineTo(16, -52 + bob);
    ctx.lineTo(27, -6 + bob);
    ctx.quadraticCurveTo(0, -1 + bob, -27, -6 + bob);
    ctx.closePath();
    ctx.fill();
    ell(ctx, 6, -32 + bob, 10, 22, robeD, 0.08);
    ctx.strokeStyle = gold;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-25, -8 + bob);
    ctx.quadraticCurveTo(0, -3 + bob, 25, -8 + bob);
    ctx.stroke();
    // Etoiles sur la robe
    drawMiniStar(ctx, -10, -38 + bob, 4.4, gold, 0.2);
    drawMiniStar(ctx, 8, -28 + bob, 3.6, gold, -0.2);
    drawMiniStar(ctx, -4, -18 + bob, 3.4, gold, 0.1);
    drawMiniStar(ctx, 14, -44 + bob, 3, gold, 0.3);
    // Ceinture
    rr2(ctx, -18, -34 + bob, 36, 6, 2, '#8a5a3a');
    ell(ctx, 0, -31 + bob, 4, 4, gold);

    // Barbe blanche
    ell(ctx, 0, -58 + bob, 24, 20, '#f7f4ec');
    ell(ctx, 0, -48 + bob, 17, 14, '#ffffff');
    ell(ctx, -13, -50 + bob, 9, 10, '#f7f4ec');
    ell(ctx, 13, -50 + bob, 9, 10, '#f7f4ec');

    // Bras gauche avec sucette
    ctx.strokeStyle = robeL;
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-15, -48 + bob);
    ctx.quadraticCurveTo(-27, -42 + bob, -29, -32 + bob);
    ctx.stroke();
    ell(ctx, -30, -29 + bob, 5, 5, '#f6d2aa');
    // Sucette geante
    line(ctx, -30, -29 + bob, -38, -56 + bob, '#fff8ee', 3.4);
    var lolli = -40, lolliY = -64 + bob;
    ell(ctx, lolli, lolliY, 12, 12, '#f08aa8');
    ell(ctx, lolli, lolliY, 9, 9, '#fff8ee');
    ell(ctx, lolli, lolliY, 6, 6, '#f08aa8');
    ell(ctx, lolli, lolliY, 3, 3, '#fff8ee');
    ell(ctx, lolli - 4, lolliY - 4, 2, 1.4, 'rgba(255,255,255,.6)', -0.5);

    // Bras droit avec baguette magique
    ctx.save();
    ctx.translate(15, -48 + bob);
    ctx.rotate(-0.3 + wave);
    ctx.strokeStyle = robe;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(13, -4, 19, -18);
    ctx.stroke();
    ell(ctx, 20, -21, 5, 5, '#f6d2aa');
    line(ctx, 20, -21, 30, -42, '#a87848', 3.4);
    var starX = 31, starY = -45;
    var tw = 0.75 + 0.25 * Math.sin(t * 3.5);
    SC.draw.glow(ctx, starX, starY, 22 * tw, '#ffe08a', 0.75);
    drawMiniStar(ctx, starX, starY, 8.4, '#ffe08a', Math.sin(t * 1.6) * 0.3);
    drawMiniStar(ctx, starX, starY, 4.4, '#fff8dc', Math.sin(t * 1.6) * 0.3);
    ctx.restore();

    // Tete
    var hx = 0, hy = -78 + bob;
    ell(ctx, hx, hy, 17, 15, '#f6d2aa');
    ell(ctx, hx + 1, hy + 2, 13, 12, '#f9dcba');
    // Joues et nez
    ell(ctx, hx - 10, hy + 4, 3.6, 2.4, 'rgba(235,130,120,.4)');
    ell(ctx, hx + 11, hy + 4, 3.6, 2.4, 'rgba(235,130,120,.4)');
    ell(ctx, hx + 1, hy + 3, 3.4, 2.8, '#e8a88a');
    // Lunettes rondes
    ctx.strokeStyle = '#6f4a9a';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(hx - 6, hy - 2, 6.4, 0, Math.PI * 2);
    ctx.arc(hx + 7, hy - 2, 6.4, 0, Math.PI * 2);
    ctx.stroke();
    line(ctx, hx - 0.4, hy - 2, hx + 1, hy - 2, '#6f4a9a', 2);
    eye(ctx, hx - 6, hy - 2, 2.1);
    eye(ctx, hx + 7, hy - 2, 2.1);
    ell(ctx, hx - 6.6, hy - 2.7, 0.7, 0.7, '#fff');
    ell(ctx, hx + 6.4, hy - 2.7, 0.7, 0.7, '#fff');
    // Sourcils blancs
    ctx.strokeStyle = '#f7f4ec';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(hx - 12, hy - 9);
    ctx.quadraticCurveTo(hx - 6, hy - 12, hx - 1, hy - 9);
    ctx.moveTo(hx + 2, hy - 9);
    ctx.quadraticCurveTo(hx + 7, hy - 12, hx + 13, hy - 9);
    ctx.stroke();
    // Moustache et sourire
    ell(ctx, hx - 8, hy + 8, 9, 4.4, '#f7f4ec', -0.2);
    ell(ctx, hx + 9, hy + 8, 9, 4.4, '#f7f4ec', 0.2);
    ctx.strokeStyle = '#8a4a3a';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(hx + 1, hy + 10, 4.4, 0.25, Math.PI - 0.25);
    ctx.stroke();

    // Grand chapeau pointu etoile
    ctx.fillStyle = robeD;
    ctx.beginPath();
    ctx.moveTo(-20, hy - 12);
    ctx.quadraticCurveTo(-14, hy - 46, 18, hy - 42);
    ctx.quadraticCurveTo(8, hy - 28, 24, hy - 12);
    ctx.closePath();
    ctx.fill();
    ell(ctx, hx + 8, hy - 34, 14, 10, robe, -0.2);
    // Bord du chapeau
    ell(ctx, hx + 1, hy - 12, 26, 7, robeD);
    ell(ctx, hx + 1, hy - 13, 24, 4.4, robe);
    // Bande etoilee
    for (var s = -2; s <= 2; s++) {
      drawMiniStar(ctx, hx + s * 8, hy - 14 - Math.abs(s) * 0.4, s % 2 === 0 ? 3.2 : 2.6, gold, s * 0.2);
    }
    drawMiniStar(ctx, hx + 12, hy - 30, 4.4, gold, -0.2);
    drawMiniStar(ctx, hx + 2, hy - 24, 3.2, gold, 0.3);
    ell(ctx, hx + 20, hy - 43, 4, 4, gold);
    ctx.restore();
  };

  function rr2(ctx, x, y, w, h, r, fill) {
    SC.rr(ctx, x, y, w, h, r, fill);
  }
})(window.SC);
