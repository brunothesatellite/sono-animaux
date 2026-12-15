(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.elf = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.6) * 1.2 * mood;
    var sway = Math.sin(t * 2.6) * 0.05 * mood;
    var giftBob = Math.sin(t * 2.6 + 0.8) * 1.4 * mood;

    ctx.save();
    ctx.rotate(sway);

    // Jambes rayees rouge et blanc
    line(ctx, -7, -18 + bob, -8, -6, '#f2ede2', 6);
    line(ctx, -8, -15 + bob, -8, -12, '#d9483a', 6);
    line(ctx, -8, -9 + bob, -8, -6, '#d9483a', 6);
    line(ctx, 7, -18 + bob, 8, -6, '#f2ede2', 6);
    line(ctx, 8, -15 + bob, 8, -12, '#d9483a', 6);
    line(ctx, 8, -9 + bob, 8, -6, '#d9483a', 6);
    // Chaussures a pointe recourbee
    ell(ctx, -9, -3, 10, 5, '#3f7a4a');
    ell(ctx, -18, -7, 5, 4, '#f2c14a', -0.7);
    ell(ctx, 9, -3, 10, 5, '#3f7a4a');
    ell(ctx, 18, -7, 5, 4, '#f2c14a', 0.7);

    // Tuniques et col
    ell(ctx, 0, -34 + bob, 18, 19, '#4f9a58');
    ell(ctx, 0, -28 + bob, 14, 14, '#63b06a');
    ctx.fillStyle = '#3f8249';
    ctx.beginPath();
    ctx.moveTo(-17, -18 + bob);
    ctx.lineTo(0, -12 + bob);
    ctx.lineTo(17, -18 + bob);
    ctx.lineTo(14, -26 + bob);
    ctx.lineTo(-14, -26 + bob);
    ctx.closePath();
    ctx.fill();
    // Ceinture
    rr2(ctx, -17, -30 + bob, 34, 5, 2, '#8a5a32');
    ell(ctx, 0, -27.5 + bob, 4, 4, '#f2c14a');
    // Col blanc festonne
    for (var i = -2; i <= 2; i++) {
      ell(ctx, i * 6, -50 + bob, 4, 4, '#fff8ee');
    }

    // Bras et cadeau
    ctx.strokeStyle = '#4f9a58';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(12, -42 + bob);
    ctx.quadraticCurveTo(22, -36 + bob, 22, -30 + bob + giftBob);
    ctx.stroke();
    ell(ctx, 23, -29 + bob + giftBob, 4.5, 4.5, '#f0c8a0');
    // Paquet cadeau
    ctx.save();
    ctx.translate(24, -22 + bob + giftBob);
    ctx.rotate(Math.sin(t * 2.6) * 0.04);
    rr2(ctx, -10, -12, 20, 18, 3, '#d9483a');
    rr2(ctx, -2, -12, 4, 18, 1, '#f2c14a');
    rr2(ctx, -10, -4, 20, 4, 1, '#f2c14a');
    ell(ctx, -3, -13, 4, 3, '#f2c14a', -0.4);
    ell(ctx, 4, -13, 4, 3, '#f2c14a', 0.4);
    ctx.restore();

    // Tete, oreilles pointues
    var hx = 2, hy = -63 + bob;
    ell(ctx, hx - 14, hy, 5, 8, '#f0c8a0', -0.5);
    ell(ctx, hx - 15, hy, 2.4, 4.6, '#e8a89a', -0.5);
    ell(ctx, hx + 14, hy, 5, 8, '#f0c8a0', 0.5);
    ell(ctx, hx + 15, hy, 2.4, 4.6, '#e8a89a', 0.5);
    ell(ctx, hx, hy, 14, 13, '#f6d2aa');
    ell(ctx, hx + 2, hy + 2, 10, 9, '#f9dcba');
    // Yeux et sourire
    eye(ctx, hx - 4, hy - 1, 2.3);
    eye(ctx, hx + 6, hy - 1, 2.3);
    ell(ctx, hx - 4.6, hy - 1.7, 0.7, 0.7, '#fff');
    ell(ctx, hx + 5.4, hy - 1.7, 0.7, 0.7, '#fff');
    ell(ctx, hx + 1, hy + 3, 2.2, 1.8, '#e89a8a');
    ctx.strokeStyle = '#8a4a3a';
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(hx + 1, hy + 4, 5, 0.3, Math.PI - 0.3);
    ctx.stroke();
    ell(ctx, hx - 8, hy + 4, 3.4, 2.2, 'rgba(235,120,110,.35)');
    ell(ctx, hx + 10, hy + 4, 3.4, 2.2, 'rgba(235,120,110,.35)');

    // Bonnet pointu rouge
    ctx.fillStyle = '#d9483a';
    ctx.beginPath();
    ctx.moveTo(hx - 15, hy - 9);
    ctx.quadraticCurveTo(hx - 8, hy - 34, hx + 14, hy - 34);
    ctx.quadraticCurveTo(hx + 2, hy - 20, hx + 15, hy - 9);
    ctx.closePath();
    ctx.fill();
    rr2(ctx, hx - 16, hy - 13, 32, 6, 3, '#fff8ee');
    ell(ctx, hx + 17, hy - 33, 5, 5, '#fff8ee');
    ell(ctx, hx + 17, hy - 33, 2.6, 2.6, '#f2c14a');
    // Clochette au bout du bonnet
    ell(ctx, hx + 18, hy - 28, 2, 2, '#f2c14a');
    ctx.restore();
  };

  function rr2(ctx, x, y, w, h, r, fill) {
    SC.rr(ctx, x, y, w, h, r, fill);
  }

  function drawWiseMan(ctx, t, mood, o) {
    var bob = Math.sin(t * 1.5) * 1.1 * mood;
    var head = Math.sin(t * 0.8 + 0.4) * 1.2 * mood;
    var sway = Math.sin(t * 1.5) * 0.02 * mood;

    ctx.save();
    ctx.rotate(sway);

    // Cape derriere
    ctx.fillStyle = o.robeD;
    ctx.beginPath();
    ctx.moveTo(-18, -2);
    ctx.quadraticCurveTo(-32, -34, -20, -66 + bob);
    ctx.lineTo(-4, -66 + bob);
    ctx.quadraticCurveTo(-14, -32, -6, 0);
    ctx.closePath();
    ctx.fill();

    // Chaussures
    ell(ctx, -8, -2, 10, 4, '#4a3424');
    ell(ctx, 10, -2, 10, 4, '#4a3424');

    // Robe longue
    ctx.fillStyle = o.robe;
    ctx.beginPath();
    ctx.moveTo(-18, -2);
    ctx.quadraticCurveTo(-16, -40, -14, -66 + bob);
    ctx.quadraticCurveTo(0, -72 + bob, 14, -66 + bob);
    ctx.quadraticCurveTo(19, -38, 21, -2);
    ctx.quadraticCurveTo(0, 2, -18, -2);
    ctx.closePath();
    ctx.fill();
    // Pli et pan clair
    ell(ctx, 6, -34 + bob, 10, 28, o.robeD, 0.08);
    ctx.strokeStyle = o.trim;
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-16, -5);
    ctx.quadraticCurveTo(0, -1, 19, -5);
    ctx.stroke();
    // Echarpe de cote
    line(ctx, -12, -58 + bob, 12, -40 + bob, o.sash, 4);
    // Petits motifs sur la robe
    ell(ctx, -2, -24 + bob, 2.2, 2.2, o.trim);
    ell(ctx, -6, -34 + bob, 1.8, 1.8, o.trim);
    ell(ctx, 4, -52 + bob, 2, 2, o.trim);

    // Bras et present
    ctx.strokeStyle = o.robe;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(8, -58 + bob);
    ctx.quadraticCurveTo(22, -48 + bob, 22, -37 + bob);
    ctx.stroke();
    ctx.strokeStyle = o.robeD;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(16, -48 + bob);
    ctx.lineTo(22, -41 + bob);
    ctx.stroke();
    ell(ctx, 23, -35 + bob, 5, 5, o.skin);
    // Present
    ctx.save();
    ctx.translate(25, -25 + bob);
    if (o.gift === 'chest') {
      rr2(ctx, -11, -8, 22, 14, 3, o.giftCol);
      rr2(ctx, -12, -12, 24, 6, 2, o.giftCol2);
      rr2(ctx, -3, -12, 6, 18, 1, o.trim);
      ell(ctx, 0, -13, 3, 2.4, o.trim);
      ell(ctx, -5, -9, 1.6, 1.6, '#fff8ee');
      ell(ctx, 5, -9, 1.6, 1.6, '#fff8ee');
    } else {
      ell(ctx, 0, 0, 9, 11, o.giftCol);
      ell(ctx, 0, -10, 6, 3.4, o.giftCol2);
      ell(ctx, 0, -14, 2.6, 3, o.trim);
      ctx.strokeStyle = o.trim;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(0, 0, 5, -0.6, 1.8);
      ctx.stroke();
    }
    ctx.restore();

    // Tete
    var hx = 2, hy = -78 + bob + head * 0.4;
    ell(ctx, hx, hy, 13, 12, o.skin);
    ell(ctx, hx + 2, hy + 2, 9, 8, o.skin2 || o.skin);
    // Barbe bouclee
    ell(ctx, hx + 1, hy + 10, 9, 8, o.beard);
    ell(ctx, hx - 4, hy + 12, 5, 5, o.beard);
    ell(ctx, hx + 6, hy + 12, 5, 5, o.beard);
    // Yeux, sourcils, nez, sourire
    eye(ctx, hx - 4, hy - 2, 2.1);
    eye(ctx, hx + 5, hy - 2, 2.1);
    ell(ctx, hx - 4.5, hy - 2.7, 0.7, 0.7, '#fff');
    ell(ctx, hx + 4.5, hy - 2.7, 0.7, 0.7, '#fff');
    ctx.strokeStyle = o.beard;
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx - 7, hy - 6);
    ctx.lineTo(hx - 2, hy - 7);
    ctx.moveTo(hx + 3, hy - 7);
    ctx.lineTo(hx + 8, hy - 6);
    ctx.stroke();
    ell(ctx, hx + 1, hy + 2, 3.4, 2.8, o.skin2 || o.skin);
    ell(ctx, hx - 8, hy + 3, 3, 2, 'rgba(225,140,110,.3)');
    // Sourire sous la moustache
    ctx.strokeStyle = '#6f3f2a';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(hx + 1, hy + 7, 4, 0.3, Math.PI - 0.3);
    ctx.stroke();
    ell(ctx, hx - 4, hy + 4, 4, 2, o.beard, -0.15);
    ell(ctx, hx + 6, hy + 4, 4, 2, o.beard, 0.15);

    // Turban
    ell(ctx, hx, hy - 12, 15, 8.5, o.turban);
    ell(ctx, hx - 2, hy - 15, 10, 6, o.turbanD);
    ell(ctx, hx + 7, hy - 11, 8, 5, o.turban, 0.25);
    ell(ctx, hx, hy - 8, 15, 3, o.turbanD);
    ell(ctx, hx + 1, hy - 14, 3.4, 3.4, o.trim);
    ell(ctx, hx + 1, hy - 14, 1.6, 1.6, '#fff8ee');
    // Plume
    ctx.strokeStyle = o.trim;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(hx - 9, hy - 15);
    ctx.quadraticCurveTo(hx - 18, hy - 26, hx - 12, hy - 30);
    ctx.stroke();
    ell(ctx, hx - 12, hy - 30, 3.4, 2.4, o.trim, -0.5);
    ctx.restore();
  }

  SC.draw.melchior = function (ctx, t, mood) {
    drawWiseMan(ctx, t, mood, {
      robe: '#6a4a9a', robeD: '#553a80', trim: '#f2c14a', sash: '#e8b13a',
      skin: '#e8b48a', skin2: '#d99f76', beard: '#f4efe6', turban: '#7a55b0', turbanD: '#5f428f',
      gift: 'chest', giftCol: '#c98a3a', giftCol2: '#f2c14a'
    });
  };

  SC.draw.gaspard = function (ctx, t, mood) {
    drawWiseMan(ctx, t, mood, {
      robe: '#b8493a', robeD: '#963a2e', trim: '#f2d9a0', sash: '#e8b13a',
      skin: '#e8b48a', skin2: '#d99f76', beard: '#a87848', turban: '#4f8a5a', turbanD: '#3d6e49',
      gift: 'jar', giftCol: '#c9a36a', giftCol2: '#8a5a32'
    });
  };

  SC.draw.balthazar = function (ctx, t, mood) {
    drawWiseMan(ctx, t, mood, {
      robe: '#2f7a78', robeD: '#236160', trim: '#f2c14a', sash: '#d9583a',
      skin: '#8a5a3c', skin2: '#754a30', beard: '#3f2f24', turban: '#c9a23a', turbanD: '#a8842a',
      gift: 'jar', giftCol: '#6f5a8a', giftCol2: '#c9b08a'
    });
  };

  SC.draw.santa = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.7) * 1.1 * mood;
    var wave = Math.sin(t * 4.2) * 0.35 * mood;
    var red = '#d9483a', redD = '#b8382e', white = '#f7f4ec', whiteD = '#dcd6c8';

    // Sac de jouets derriere
    ell(ctx, -38, -62 + bob, 27, 31, '#a87848');
    ell(ctx, -44, -68 + bob, 20, 24, '#c08e58');
    ctx.fillStyle = '#a87848';
    ctx.beginPath();
    ctx.moveTo(-56, -86 + bob);
    ctx.quadraticCurveTo(-54, -102 + bob, -42, -96 + bob);
    ctx.quadraticCurveTo(-36, -90 + bob, -36, -82 + bob);
    ctx.closePath();
    ctx.fill();
    // Jouets qui depassent
    rr2(ctx, -64, -98 + bob, 18, 16, 3, '#4f8ac9');
    rr2(ctx, -62, -94 + bob, 14, 4, 1, '#f2c14a');
    ell(ctx, -42, -95 + bob, 10, 10, '#f2c14a');
    rr2(ctx, -55, -108 + bob, 14, 14, 3, '#d9483a');
    rr2(ctx, -51, -108 + bob, 6, 14, 1, '#fff8ee');
    ell(ctx, -49, -110 + bob, 4, 3, '#fff8ee', -0.3);
    ell(ctx, -55, -110 + bob, 4, 3, '#fff8ee', 0.3);

    // Bottes
    ell(ctx, -18, -5 + bob, 15, 7, '#2f2a2a');
    ell(ctx, 16, -5 + bob, 15, 7, '#2f2a2a');
    ell(ctx, -27, -4 + bob, 9, 5, '#2f2a2a');
    ell(ctx, 7, -4 + bob, 9, 5, '#2f2a2a');

    // Manteau rouge
    ell(ctx, 0, -46 + bob, 35, 38, red);
    ell(ctx, 0, -40 + bob, 29, 29, '#e25a48');
    ell(ctx, -8, -58 + bob, 22, 20, redD);
    // Bas blanc du manteau
    ell(ctx, 0, -10 + bob, 34, 8, white);
    ell(ctx, 0, -8 + bob, 38, 5, whiteD);
    // Ceinture et boucle
    rr2(ctx, -33, -40 + bob, 66, 11, 4, '#2f2a2a');
    rr2(ctx, -10, -42 + bob, 20, 15, 3, '#f2c14a');
    rr2(ctx, -6, -38 + bob, 12, 7, 2, '#2f2a2a');
    // Bracege blanc du bas
    ctx.strokeStyle = white;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-15, -8 + bob);
    ctx.lineTo(-14, 0 + bob);
    ctx.moveTo(4, -8 + bob);
    ctx.lineTo(5, 0 + bob);
    ctx.stroke();

    // Bras gauche (pose sur le sac)
    ctx.strokeStyle = red;
    ctx.lineWidth = 19;
    ctx.beginPath();
    ctx.moveTo(-28, -60 + bob);
    ctx.quadraticCurveTo(-44, -52 + bob, -46, -40 + bob);
    ctx.stroke();
    ell(ctx, -47, -38 + bob, 8, 7, white);
    ell(ctx, -49, -34 + bob, 7, 6, '#f0c8a0');
    // Bras droit qui salue
    ctx.save();
    ctx.translate(28, -62 + bob);
    ctx.rotate(-0.35 + wave);
    ctx.strokeStyle = red;
    ctx.lineWidth = 18;
    ctx.beginPath();
    ctx.moveTo(0, 4);
    ctx.quadraticCurveTo(16, -4, 26, -16);
    ctx.stroke();
    ell(ctx, 29, -19, 8, 8, white);
    ell(ctx, 32, -24, 8, 7, '#f0c8a0');
    ell(ctx, 36, -29, 3, 6, '#f0c8a0', 0.5);
    ell(ctx, 31, -30, 3, 6, '#f0c8a0', 0.1);
    ell(ctx, 27, -29, 3, 5, '#f0c8a0', -0.2);
    ctx.restore();

    // Barbe blanche genereuse
    ell(ctx, 4, -58 + bob, 29, 23, white);
    ell(ctx, 2, -47 + bob, 23, 19, '#ffffff');
    ell(ctx, -16, -50 + bob, 12, 12, white);
    ell(ctx, 22, -50 + bob, 12, 12, white);
    ell(ctx, 4, -34 + bob, 15, 10, whiteD);
    ctx.strokeStyle = whiteD;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-4, -42 + bob);
    ctx.quadraticCurveTo(4, -36 + bob, 12, -42 + bob);
    ctx.stroke();

    // Visage
    var hx = 4, hy = -80 + bob;
    ell(ctx, hx, hy, 22, 19, '#f6d2aa');
    ell(ctx, hx - 14, hy + 5, 6, 5, 'rgba(235,130,120,.45)');
    ell(ctx, hx + 14, hy + 5, 6, 5, 'rgba(235,130,120,.45)');
    eye(ctx, hx - 8, hy - 2, 2.8);
    eye(ctx, hx + 8, hy - 2, 2.8);
    ell(ctx, hx - 8.8, hy - 2.9, 1, 1, '#fff');
    ell(ctx, hx + 7.2, hy - 2.9, 1, 1, '#fff');
    // Sourcils blancs
    ctx.strokeStyle = '#f7f4ec';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx - 13, hy - 8);
    ctx.quadraticCurveTo(hx - 8, hy - 11, hx - 4, hy - 9);
    ctx.moveTo(hx + 4, hy - 9);
    ctx.quadraticCurveTo(hx + 8, hy - 11, hx + 13, hy - 8);
    ctx.stroke();
    // Nez
    ell(ctx, hx + 1, hy + 4, 5.5, 5, '#eab08a');
    ell(ctx, hx - 1, hy + 2.6, 2, 1.6, 'rgba(255,255,255,.35)');
    // Moustache et sourire
    ell(ctx, hx - 9, hy + 9, 10, 5.5, white, -0.2);
    ell(ctx, hx + 11, hy + 9, 10, 5.5, white, 0.2);
    ctx.strokeStyle = '#8a3f2e';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(hx + 1, hy + 11, 5, 0.25, Math.PI - 0.25);
    ctx.stroke();

    // Bonnet rouge
    ctx.fillStyle = red;
    ctx.beginPath();
    ctx.moveTo(-20, hy - 12);
    ctx.quadraticCurveTo(-16, hy - 42, 16, hy - 42);
    ctx.quadraticCurveTo(10, hy - 28, 28, hy - 14);
    ctx.closePath();
    ctx.fill();
    ell(ctx, hx + 1, hy - 34, 16, 12, redD, -0.2);
    ell(ctx, hx + 28, hy - 12, 9, 9, white);
    ell(ctx, hx + 31, hy - 15, 4, 4, whiteD);
    // Bord blanc du bonnet
    ell(ctx, hx + 2, hy - 15, 25, 9, white);
    ell(ctx, hx + 2, hy - 17, 23, 5, '#ffffff');
    ell(ctx, hx + 20, hy - 19, 3, 2, '#fff');
  };
})(window.SC);
