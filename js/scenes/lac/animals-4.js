(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.woodpecker = function (ctx, t, mood) {
    var peck = Math.max(0, Math.sin(t * 3.2 + 0.4) - 0.35) / 0.65 * mood;
    var tilt = Math.sin(t * 1.4) * 0.025 * mood;

    ctx.save();
    ctx.rotate(tilt);

    // Queue rigide en appui
    ctx.fillStyle = '#2b2b2b';
    ctx.beginPath();
    ctx.moveTo(-5, -18);
    ctx.lineTo(-14, 2);
    ctx.lineTo(-2, -4);
    ctx.lineTo(4, 0);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -7, -2, 4, 5, '#3a3a3a', 0.2);

    // Corps blanc et dos noir
    ell(ctx, 0, -34, 15, 23, '#f2eee2');
    ell(ctx, -5, -35, 11, 21, '#2b2b2b');
    ell(ctx, 4, -33, 11, 17, '#fbf8f0');
    // Taches blanches sur l'aile noire
    ell(ctx, -8, -42, 3.2, 2.4, '#f2eee2', -0.2);
    ell(ctx, -6, -34, 3, 2.2, '#f2eee2', 0.1);
    ell(ctx, -9, -26, 2.8, 2, '#f2eee2', 0.3);
    ell(ctx, -2, -46, 2.6, 2, '#f2eee2', -0.3);
    // Bas-ventre rouge
    ell(ctx, 4, -12, 6, 4, '#d9483a');

    // Tete
    var hx = 6, hy = -62;
    ell(ctx, hx, hy, 11.5, 11, '#2b2b2b');
    ell(ctx, hx - 4, hy + 3, 6, 5, '#f2eee2');
    ell(ctx, hx + 2, hy + 5, 5, 4, '#fbf8f0');
    ell(ctx, hx - 2, hy - 10, 6.2, 4.2, '#d9483a', -0.25);
    ell(ctx, hx + 5, hy - 8, 3.6, 3, '#d9483a');
    eye(ctx, hx + 3, hy - 2, 2.1);

    // Long bec pointu
    ctx.fillStyle = '#4a4a4e';
    ctx.beginPath();
    ctx.moveTo(hx + 8, hy - 3);
    ctx.lineTo(hx + 34 + peck * 4, hy - 1 + peck * 3);
    ctx.lineTo(hx + 8, hy + 3);
    ctx.closePath();
    ctx.fill();

    // Pattes griffues sur le tronc
    ctx.strokeStyle = '#6f6a62';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(2, -16);
    ctx.lineTo(12, -11);
    ctx.moveTo(2, -12);
    ctx.lineTo(11, -6);
    ctx.moveTo(-2, -17);
    ctx.lineTo(-9, -11);
    ctx.stroke();
    ctx.restore();
  };

  SC.draw.tawnyowl = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.2) * 1.0 * mood;
    var headTilt = Math.sin(t * 0.6 + 0.5) * 0.06 * mood;
    var blink = Math.max(0, Math.sin(t * 0.45 + 1.2) - 0.92) / 0.08;

    // Serres
    ctx.strokeStyle = '#c9a25a';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-8, -6 + bob);
    ctx.lineTo(-10, -1);
    ctx.moveTo(-10, -1);
    ctx.lineTo(-16, 0);
    ctx.moveTo(-10, -1);
    ctx.lineTo(-4, 0);
    ctx.moveTo(8, -6 + bob);
    ctx.lineTo(10, -1);
    ctx.moveTo(10, -1);
    ctx.lineTo(4, 0);
    ctx.moveTo(10, -1);
    ctx.lineTo(16, 0);
    ctx.stroke();

    // Queue
    ell(ctx, -8, -8 + bob, 10, 14, '#6f5238', 0.25);

    // Corps arrondi
    ell(ctx, 0, -32 + bob, 24, 28, '#8a6a4a');
    ell(ctx, -7, -32 + bob, 15, 25, '#75583d');
    ell(ctx, 5, -28 + bob, 16, 22, '#c9ab86');
    // Plumage mouchete du ventre
    var marks = [[-4, -22], [5, -19], [-2, -14], [8, -12], [0, -30], [10, -26]];
    for (var i = 0; i < marks.length; i++) {
      ctx.strokeStyle = 'rgba(95,70,45,.5)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(marks[i][0], marks[i][1] + bob, 3, 0.2, 2.9);
      ctx.stroke();
    }
    // Aile pliee
    ell(ctx, -14, -34 + bob, 10, 21, '#6f5238', 0.12);
    ell(ctx, -16, -42 + bob, 3, 3, '#d9c2a0');

    // Tete ronde
    ctx.save();
    ctx.translate(0, -62 + bob);
    ctx.rotate(headTilt);
    ell(ctx, 0, 0, 22, 20, '#8a6a4a');
    ell(ctx, -10, -12, 9, 6, '#75583d', -0.4);
    ell(ctx, 10, -12, 9, 6, '#75583d', 0.4);
    // Disques faciaux
    ell(ctx, -8, 0, 10, 11, '#d9c2a0');
    ell(ctx, 8, 0, 10, 11, '#d9c2a0');
    ell(ctx, -8, 2, 8, 9, '#c4a882');
    ell(ctx, 8, 2, 8, 9, '#c4a882');
    // Yeux
    var eyeH = 1 - blink * 0.8;
    ell(ctx, -7, -1, 4.6, 4.6 * eyeH, '#f2b13a');
    ell(ctx, 7, -1, 4.6, 4.6 * eyeH, '#f2b13a');
    ell(ctx, -7, -1, 2.4, 2.4 * eyeH, '#1c140e');
    ell(ctx, 7, -1, 2.4, 2.4 * eyeH, '#1c140e');
    ell(ctx, -8, -2 * eyeH, 1, 1 * eyeH, '#fff');
    ell(ctx, 6, -2 * eyeH, 1, 1 * eyeH, '#fff');
    // Bec
    ctx.fillStyle = '#3b3026';
    ctx.beginPath();
    ctx.moveTo(-3.5, 4);
    ctx.lineTo(0, 12);
    ctx.lineTo(3.5, 4);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };

  SC.draw.brownbear = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.1) * 1.2 * mood;
    var swipe = Math.max(0, Math.sin(t * 1.25 + 0.6));
    var headNod = Math.sin(t * 0.8) * 1.4 * mood;
    var fishLeap = Math.max(0, Math.sin(t * 1.25 - 0.4));

    // Patte arriere et pattes d'appui
    ell(ctx, -38, -16 + bob, 13, 16, '#5a3b24');
    ell(ctx, -38, -2 + bob, 15, 6, '#4a2f1c');
    ell(ctx, -14, -15 + bob, 13, 16, '#6b472b');
    ell(ctx, -14, -2 + bob, 15, 6, '#5a3b24');
    ell(ctx, 24, -14 + bob, 13, 16, '#6b472b');
    ell(ctx, 24, -2 + bob, 15, 6, '#5a3b24');

    // Grand corps
    ell(ctx, -6, -58 + bob, 56, 38, '#6f4a2e');
    ell(ctx, -8, -52 + bob, 46, 29, '#82583a');
    ell(ctx, -18, -82 + bob, 29, 23, '#634229');
    ell(ctx, 16, -64 + bob, 28, 26, '#7a5234');
    // Eventail de poils sur les flancs
    ctx.strokeStyle = 'rgba(50,32,18,.35)';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    for (var i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.moveTo(-42 + i * 9, -66 + bob);
      ctx.quadraticCurveTo(-46 + i * 9, -52 + bob, -42 + i * 9, -38 + bob);
      ctx.stroke();
    }

    // Tete et museau
    var hx = 40, hy = -70 + bob + headNod;
    ell(ctx, hx - 15, hy - 19, 8, 8, '#634229');
    ell(ctx, hx - 13, hy - 18, 4, 4, '#a67a58');
    ell(ctx, hx + 2, hy - 21, 8, 8, '#6b472b');
    ell(ctx, hx + 2, hy - 20, 4, 4, '#a67a58');
    ell(ctx, hx, hy, 25, 21, '#6f4a2e');
    ell(ctx, hx + 3, hy + 2, 19, 16, '#7d5637');
    ell(ctx, hx + 20, hy + 8, 14, 10, '#b98a5e');
    ell(ctx, hx + 31, hy + 6, 4.5, 3.2, '#2b1c12');
    ell(ctx, hx + 5, hy + 10, 9, 6, '#c89a6c');
    eye(ctx, hx + 8, hy - 3, 2.6);
    ctx.strokeStyle = '#2b1c12';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(hx + 18, hy + 14);
    ctx.quadraticCurveTo(hx + 24, hy + 17, hx + 30, hy + 13);
    ctx.stroke();
    ell(ctx, hx + 4, hy + 3, 5, 3, 'rgba(225,150,120,.18)');

    // Patte avant qui peche
    var pawX = 58 + swipe * 12;
    var pawY = -22 - swipe * 26;
    ctx.strokeStyle = '#6b472b';
    ctx.lineWidth = 22;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(38, -46 + bob);
    ctx.quadraticCurveTo(50, -36 + bob - swipe * 10, pawX, pawY);
    ctx.stroke();
    ctx.strokeStyle = '#7a5234';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(40, -45 + bob);
    ctx.quadraticCurveTo(50, -35 + bob - swipe * 10, pawX, pawY);
    ctx.stroke();
    ell(ctx, pawX, pawY, 11, 9, '#6b472b', -0.3);
    ctx.strokeStyle = '#e8dcc4';
    ctx.lineWidth = 2.4;
    for (var c = 0; c < 3; c++) {
      ctx.beginPath();
      ctx.moveTo(pawX + 5 + c * 3, pawY - 2 + c * 2);
      ctx.lineTo(pawX + 10 + c * 3, pawY + 2 + c * 2);
      ctx.stroke();
    }

    // Petit poisson qui saute pres de la patte
    if (fishLeap > 0.15) {
      ctx.save();
      ctx.translate(78, -20 - fishLeap * 22);
      ctx.rotate(-0.7 + fishLeap * 0.5);
      ell(ctx, 0, 0, 11, 4.4, '#8fb8cf');
      ell(ctx, 0, -1, 9, 2.2, '#c9e2ee');
      ctx.fillStyle = '#6f9db8';
      ctx.beginPath();
      ctx.moveTo(-9, 0);
      ctx.lineTo(-17, -5);
      ctx.lineTo(-17, 5);
      ctx.closePath();
      ctx.fill();
      ell(ctx, 6, -1, 1.3, 1.3, '#20303a');
      ctx.restore();
      ell(ctx, 78, -18, 12, 2.4, 'rgba(225,245,250,.4)', 0.1);
    }
  };

  SC.draw.osprey = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.2) * 1.2 * mood;

    // Serres et petit poisson
    ctx.strokeStyle = '#e8b13a';
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-6, -36 + bob);
    ctx.lineTo(-8, -18 + bob);
    ctx.lineTo(-15, -13 + bob);
    ctx.moveTo(-8, -18 + bob);
    ctx.lineTo(-2, -13 + bob);
    ctx.moveTo(7, -36 + bob);
    ctx.lineTo(9, -18 + bob);
    ctx.lineTo(3, -13 + bob);
    ctx.moveTo(9, -18 + bob);
    ctx.lineTo(16, -13 + bob);
    ctx.stroke();
    // Poisson argente
    ell(ctx, 6, -8 + bob, 12, 4.6, '#9fc4d8');
    ell(ctx, 7, -9 + bob, 8, 2.2, '#d7ebf4');
    ctx.fillStyle = '#7fa9c2';
    ctx.beginPath();
    ctx.moveTo(-5, -8 + bob);
    ctx.lineTo(-13, -13 + bob);
    ctx.lineTo(-13, -3 + bob);
    ctx.closePath();
    ctx.fill();
    ell(ctx, 13, -9 + bob, 1.3, 1.3, '#20303a');

    // Queue sombre
    ctx.fillStyle = '#5a3f2a';
    ctx.beginPath();
    ctx.moveTo(-16, -52 + bob);
    ctx.lineTo(-38, -50 + bob);
    ctx.lineTo(-28, -44 + bob);
    ctx.lineTo(-36, -38 + bob);
    ctx.lineTo(-14, -44 + bob);
    ctx.closePath();
    ctx.fill();

    // Corps blanc casse
    ell(ctx, 0, -52 + bob, 25, 19, '#f2ede2');
    ell(ctx, -4, -56 + bob, 21, 15, '#5a3f2a');
    ell(ctx, 4, -48 + bob, 17, 12, '#fbf8f0');
    ell(ctx, 12, -54 + bob, 12, 11, '#f2ede2');

    // Tete blanche avec bande sombre
    var hx = 18, hy = -73 + bob;
    ell(ctx, hx, hy, 12.5, 11, '#f7f4ec');
    ell(ctx, hx - 3, hy - 7, 7, 3, '#e0d8c8', -0.3);
    ell(ctx, hx + 2, hy - 2, 7.5, 3.2, '#4a3524', 0.12);
    eye(ctx, hx + 4, hy - 3, 2.1);
    // Bec crochu
    ctx.fillStyle = '#2f2f33';
    ctx.beginPath();
    ctx.moveTo(hx + 9, hy - 2);
    ctx.quadraticCurveTo(hx + 20, hy - 1, hx + 22, hy + 4);
    ctx.quadraticCurveTo(hx + 18, hy + 9, hx + 13, hy + 8);
    ctx.quadraticCurveTo(hx + 13, hy + 3, hx + 9, hy + 3);
    ctx.closePath();
    ctx.fill();
    ell(ctx, hx + 20, hy + 4, 2.2, 2.6, '#1c1c20');
  };

  SC.draw.moose = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.15) * 1.2 * mood;
    var head = Math.sin(t * 0.85 + 0.5) * 1.6 * mood;
    var ripple = Math.sin(t * 2.2) * 0.06 * mood;

    // Grands bois palmes
    ctx.save();
    ctx.translate(30, -74 + bob + head * 0.3);
    ctx.rotate(Math.sin(t * 0.4) * 0.02);
    var antler = function (sx, dir) {
      ctx.save();
      ctx.scale(dir, 1);
      ctx.translate(sx, 0);
      ctx.strokeStyle = '#c9b08a';
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 4);
      ctx.quadraticCurveTo(14, -14, 34, -20);
      ctx.stroke();
      ctx.strokeStyle = '#d9c3a0';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(4, 0);
      ctx.quadraticCurveTo(20, -12, 40, -16);
      ctx.stroke();
      ctx.fillStyle = '#c9b08a';
      for (var i = 0; i < 5; i++) {
        var k = i / 4;
        var tx = 16 + k * 26;
        var ty = -13 - k * 6;
        ell(ctx, tx, ty - 5, 4.2, 9, '#d9c3a0', 0.25 - k * 0.3);
        ell(ctx, tx + 4, ty - 8, 3.4, 7, '#c9b08a', 0.45 - k * 0.3);
      }
      ctx.restore();
    };
    antler(0, 1);
    antler(2, -1);
    ctx.restore();

    // Corps et échine qui depasse de l'eau
    ell(ctx, -8, -24 + bob, 52, 24, '#5a422d');
    ell(ctx, -10, -34 + bob, 36, 18, '#6d5138');
    ell(ctx, -22, -46 + bob, 25, 15, '#63492f');
    ell(ctx, -42, -20 + bob, 22, 11, '#513b28');
    // Reflet clair sur le dos
    ell(ctx, -14, -47 + bob, 18, 4, 'rgba(190,160,120,.25)', -0.15);

    // Longues oreilles
    ell(ctx, 20, -80 + bob + head * 0.3, 7, 13, '#5a422d', -0.55);
    ell(ctx, 20, -80 + bob + head * 0.3, 3.4, 8, '#9a7a58', -0.55);
    ell(ctx, 42, -82 + bob + head * 0.3, 7, 13, '#5a422d', 0.45);
    ell(ctx, 42, -82 + bob + head * 0.3, 3.4, 8, '#9a7a58', 0.45);

    // Tete et long museau
    var hx = 32, hy = -66 + bob + head;
    ell(ctx, hx, hy, 23, 19, '#63492f');
    ell(ctx, hx + 18, hy + 8, 18, 14, '#6d5138');
    ell(ctx, hx + 30, hy + 12, 9, 8, '#7d5f42');
    ell(ctx, hx + 35, hy + 10, 3, 2.2, '#241810');
    ell(ctx, hx + 24, hy + 17, 5, 3.6, '#5a422d');
    eye(ctx, hx + 8, hy - 4, 2.5);
    // Fanon sous la gorge
    ell(ctx, hx + 16, hy + 25, 7, 15, '#513b28', 0.12);
    ell(ctx, hx + 17, hy + 28, 4, 10, '#5f4630', 0.12);

    // Ligne d'eau et petites rides
    ctx.strokeStyle = 'rgba(230,248,250,.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-62, -2 + ripple * 10);
    ctx.quadraticCurveTo(-20, 2 - ripple * 10, 22, -2 + ripple * 8);
    ctx.stroke();
    ell(ctx, -34, -4 + bob * 0.3, 26, 3.2, 'rgba(230,248,250,.2)');
  };
})(window.SC);
