(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.papillonlune = function (ctx, t, mood) {
    var flap = Math.sin(t * 9) * 0.32;
    var bob = Math.sin(t * 2.2) * 1.6 * mood;
    var haze = 0.7 + 0.3 * Math.sin(t * 2.0);
    var pale = '#cfe0ff', paleD = '#9ab8ee', lavender = '#e8d4ff', gold = '#ffe9a0', dark = '#3a3f6a', star = '#fff6c8';

    ctx.save();
    ctx.translate(0, -36 + bob);
    SC.draw.glow(ctx, 0, 0, 44 * haze, '#b8d4ff', 0.28);
    var drawWing = function (side, sc) {
      ctx.save();
      ctx.scale(side, 1);
      ctx.rotate(flap * 0.28);
      ctx.scale(sc, sc);
      // Aile superieure en croissant
      ctx.beginPath();
      ctx.moveTo(0, -4);
      ctx.bezierCurveTo(12, -36, 44, -34, 48, -12);
      ctx.bezierCurveTo(44, 2, 22, 6, 0, 2);
      ctx.closePath();
      ctx.fillStyle = pale;
      ctx.fill();
      ctx.strokeStyle = paleD;
      ctx.lineWidth = 2;
      ctx.stroke();
      // Croissant de lune
      ctx.fillStyle = 'rgba(255,246,200,.85)';
      ctx.beginPath();
      ctx.arc(28, -14, 9, 0.3, Math.PI * 2 - 0.3);
      ctx.arc(31, -16, 7, Math.PI * 2 - 0.2, 0.2, true);
      ctx.closePath();
      ctx.fill();
      ell(ctx, 18, -22, 3.4, 2.4, lavender, -0.4);
      ell(ctx, 36, -4, 2.6, 2, star);
      // Aile inferieure
      ctx.beginPath();
      ctx.moveTo(0, 2);
      ctx.bezierCurveTo(16, 8, 34, 16, 30, 30);
      ctx.bezierCurveTo(22, 40, 8, 28, 0, 10);
      ctx.closePath();
      ctx.fillStyle = lavender;
      ctx.fill();
      ctx.strokeStyle = paleD;
      ctx.lineWidth = 1.8;
      ctx.stroke();
      ell(ctx, 18, 22, 4, 4, 'rgba(255,246,200,.8)');
      ell(ctx, 18, 22, 2, 2, gold);
      // Veines argentes
      ctx.strokeStyle = 'rgba(255,255,255,.55)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(2, 0);
      ctx.quadraticCurveTo(22, -16, 42, -16);
      ctx.moveTo(2, 4);
      ctx.quadraticCurveTo(14, 16, 24, 26);
      ctx.stroke();
      ctx.restore();
    };
    drawWing(-1, 0.88 + Math.abs(flap) * 0.16);
    drawWing(1, 0.88 + Math.abs(flap) * 0.16);
    // Corps
    ell(ctx, 0, 4, 6, 17, paleD);
    ell(ctx, 0, 0, 4.4, 10, pale);
    ell(ctx, 0, -12, 6.4, 6.8, lavender);
    // Yeux et antennes
    ell(ctx, -2.6, -13, 2, 2.2, '#f7f4ec');
    ell(ctx, 2.6, -13, 2, 2.2, '#f7f4ec');
    ell(ctx, -2.2, -13, 1, 1.2, dark);
    ell(ctx, 3, -13, 1, 1.2, dark);
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-2, -18);
    ctx.quadraticCurveTo(-9, -28, -15 + Math.sin(t * 3) * 2, -32);
    ctx.moveTo(2, -18);
    ctx.quadraticCurveTo(9, -28, 15 - Math.sin(t * 3) * 2, -32);
    ctx.stroke();
    ell(ctx, -15 + Math.sin(t * 3) * 2, -32, 2.2, 2.2, star);
    ell(ctx, 15 - Math.sin(t * 3) * 2, -32, 2.2, 2.2, star);
    // Petites etincelles
    for (var s = 0; s < 4; s++) {
      var a = t * 0.8 + s * 1.6;
      ell(ctx, Math.cos(a) * 42, Math.sin(a) * 26, 2, 2, 'rgba(255,246,200,.65)');
    }
    ctx.restore();
  };

  SC.draw.escargotcristal = function (ctx, t, mood) {
    var stretch = Math.sin(t * 1.2) * 1.4 * mood;
    var ant = Math.sin(t * 2.0) * 2 * mood;
    var glint = 0.55 + 0.45 * Math.sin(t * 2.6);
    var crystal = '#b8e8f7', crystalL = '#e8fbff', crystalD = '#7fc4e0', violet = '#c9a8f0', body = '#e8e4f7', bodyD = '#c4bce0', dark = '#3a3560';

    ctx.save();
    ctx.translate(0, -6);
    SC.draw.glow(ctx, -4, -20, 46 * glint, '#a8e4ff', 0.25);
    // Trace scintillante
    for (var i = 0; i < 4; i++) {
      var k = ((t * 0.5 + i * 0.25) % 1);
      ell(ctx, -30 - k * 14, 6 - k * 2, 2.4 * (1 - k * 0.4), 2.4 * (1 - k * 0.4), 'rgba(200,240,255,' + (0.6 * (1 - k)).toFixed(2) + ')');
    }
    // Corps translucent
    ctx.beginPath();
    ctx.moveTo(-30, 6);
    ctx.quadraticCurveTo(-28, -4, -12, -6);
    ctx.quadraticCurveTo(10, -8, 26 + stretch, -2);
    ctx.quadraticCurveTo(36 + stretch, 0, 34 + stretch, 8);
    ctx.quadraticCurveTo(10, 10, -30, 6);
    ctx.closePath();
    ctx.fillStyle = 'rgba(232,228,247,.85)';
    ctx.fill();
    ell(ctx, 8, 1, 18, 4.4, bodyD);
    ell(ctx, 22 + stretch, -2, 6, 3, 'rgba(255,255,255,.6)', 0.1);
    // Coquille en cristal facette
    ctx.save();
    ctx.translate(-6, -20);
    var drawFacet = function (pts, col, alpha) {
      ctx.globalAlpha = alpha;
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (var p = 1; p < pts.length; p++) ctx.lineTo(pts[p][0], pts[p][1]);
      ctx.closePath();
      ctx.fillStyle = col;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.5)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.globalAlpha = 1;
    };
    drawFacet([[-16, -10], [0, -18], [16, -10], [14, 8], [-14, 8]], crystal, 0.72);
    drawFacet([[-16, -10], [0, -18], [0, -4], [-14, 0]], crystalL, 0.7);
    drawFacet([[0, -18], [16, -10], [12, 2], [0, -4]], crystalD, 0.6);
    drawFacet([[-14, 0], [0, -4], [0, 10], [-12, 8]], violet, 0.5);
    drawFacet([[0, -4], [12, 2], [14, 8], [0, 10]], crystal, 0.55);
    // Spirale en facettes
    ctx.strokeStyle = 'rgba(255,255,255,.75)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (var s = 0; s <= 18; s++) {
      var a = s * 0.5;
      var r = 12 * (1 - s / 24);
      var sx = Math.cos(a) * r;
      var sy = Math.sin(a) * r * 0.9;
      if (s === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
    }
    ctx.stroke();
    // Reflet etoile
    ctx.fillStyle = 'rgba(255,255,255,' + (0.5 + glint * 0.5).toFixed(2) + ')';
    ctx.beginPath();
    for (var k2 = 0; k2 < 8; k2++) {
      var a2 = k2 * Math.PI / 4;
      var rr2 = k2 % 2 ? 2.2 : 6.4;
      ctx.lineTo(-6 + Math.cos(a2) * rr2, -10 + Math.sin(a2) * rr2);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    // Tete et tentacules en cristal
    var hx = 28 + stretch, hy = -4;
    ell(ctx, hx, hy, 8.4, 8, body);
    ell(ctx, hx + 2, hy + 2, 4.4, 2.6, 'rgba(240,180,220,.45)');
    ctx.strokeStyle = bodyD;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(hx + 2, hy - 6);
    ctx.quadraticCurveTo(hx + 8, hy - 14, hx + 12 + ant, hy - 18);
    ctx.moveTo(hx - 2, hy - 6);
    ctx.quadraticCurveTo(hx + 2, hy - 15, hx + 2 + ant * 0.6, hy - 21);
    ctx.stroke();
    ell(ctx, hx + 12 + ant, hy - 18, 2.8, 2.8, crystalL);
    ell(ctx, hx + 2 + ant * 0.6, hy - 21, 2.8, 2.8, crystalL);
    ell(ctx, hx + 12 + ant, hy - 18, 1.4, 1.4, dark);
    ell(ctx, hx + 2 + ant * 0.6, hy - 21, 1.4, 1.4, dark);
    ell(ctx, hx + 3, hy - 1, 2, 1.4, dark);
    ell(ctx, hx + 3.4, hy - 1.4, 0.7, 0.7, '#fff');
    ctx.strokeStyle = '#8a80b0';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(hx + 4, hy + 3, 2.6, 0.2, Math.PI - 0.2);
    ctx.stroke();
    ctx.restore();
  };

  SC.draw.chatnuage = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.4) * 1.8 * mood;
    var tail = Math.sin(t * 1.8) * 0.14 * mood;
    var white = '#f7f4ff', whiteD = '#dcd4f2', whiteL = '#ffffff', lavender = '#c4b4ec', pink = '#f2b8d4', dark = '#4a4070';

    ctx.save();
    ctx.translate(0, -32 + bob);
    SC.draw.glow(ctx, 0, 4, 54, '#d8ccff', 0.22);
    // Queue de nuage en volute
    ctx.save();
    ctx.translate(-22, 4);
    ctx.rotate(-0.2 + tail);
    ctx.strokeStyle = whiteD;
    ctx.lineWidth = 13;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-14, -4, -18, -22, -4, -26);
    ctx.stroke();
    ctx.strokeStyle = white;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(0, -1);
    ctx.bezierCurveTo(-13, -5, -17, -21, -4, -25);
    ctx.stroke();
    ctx.restore();

    // Corps en boule de nuage
    var puffs = [
      [-20, 8, 14, 12], [20, 8, 14, 12], [-8, 12, 14, 10], [10, 12, 14, 10],
      [0, 4, 20, 15], [-14, -4, 12, 10], [14, -4, 12, 10], [0, 14, 16, 10]
    ];
    for (var i = 0; i < puffs.length; i++) {
      var p = puffs[i];
      ell(ctx, p[0], p[1], p[2], p[3], i % 2 ? white : whiteD);
    }
    ell(ctx, -4, 6, 14, 10, whiteL, -0.1);
    ell(ctx, 10, 8, 10, 7, lavender, 0.2);

    // Tete de chat
    var hx = 0, hy = -16;
    ell(ctx, hx, hy, 17, 15, white);
    ell(ctx, hx - 4, hy - 6, 9, 6, whiteL, -0.2);
    ell(ctx, hx + 6, hy + 4, 9, 7, whiteD, 0.1);
    // Oreilles pointues de nuage
    ctx.fillStyle = whiteD;
    ctx.beginPath();
    ctx.moveTo(hx - 14, hy - 8);
    ctx.lineTo(hx - 12, hy - 25);
    ctx.lineTo(hx - 2, hy - 14);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(hx + 4, hy - 14);
    ctx.lineTo(hx + 13, hy - 25);
    ctx.lineTo(hx + 14, hy - 8);
    ctx.closePath();
    ctx.fill();
    ell(ctx, hx - 10, hy - 13, 3, 4.4, pink, -0.2);
    ell(ctx, hx + 10, hy - 13, 3, 4.4, pink, 0.2);
    // Grands yeux etoiles
    ell(ctx, hx - 6, hy, 4.6, 5, '#f7f4ec');
    ell(ctx, hx + 6, hy, 4.6, 5, '#f7f4ec');
    ell(ctx, hx - 5.4, hy, 2.6, 3, dark);
    ell(ctx, hx + 6.6, hy, 2.6, 3, dark);
    ell(ctx, hx - 6.2, hy - 1.2, 1, 1, '#fff');
    ell(ctx, hx + 5.8, hy - 1.2, 1, 1, '#fff');
    // Joues et sourire
    ell(ctx, hx - 11, hy + 5, 3.6, 2.2, 'rgba(242,184,212,.6)');
    ell(ctx, hx + 11, hy + 5, 3.6, 2.2, 'rgba(242,184,212,.6)');
    ell(ctx, hx, hy + 5, 2.6, 2, pink);
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(hx, hy + 7);
    ctx.quadraticCurveTo(hx - 4, hy + 10, hx - 6, hy + 8);
    ctx.moveTo(hx, hy + 7);
    ctx.quadraticCurveTo(hx + 4, hy + 10, hx + 6, hy + 8);
    ctx.stroke();
    // Petites pattes de nuage
    ell(ctx, -10, 22, 6, 4, whiteD);
    ell(ctx, 10, 22, 6, 4, whiteD);
    // Petite etoile posee sur la tete
    ctx.save();
    ctx.translate(0, -34 + Math.sin(t * 2.4) * 1.2);
    ctx.rotate(t * 0.5);
    ctx.fillStyle = 'rgba(255,246,200,.9)';
    ctx.beginPath();
    for (var s = 0; s < 8; s++) {
      var a = s * Math.PI / 4;
      var r = s % 2 ? 2.4 : 6;
      ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    ctx.restore();
  };

  SC.draw.champignon = function (ctx, t, mood) {
    var bob = Math.abs(Math.sin(t * 3.0)) * 1.2 * mood;
    var glint = 0.55 + 0.45 * Math.sin(t * 2.2);
    var cap = '#b87ae0', capD = '#8f5ac0', capL = '#e0b4f7', stem = '#f7f0e0', stemD = '#d9cdb4', spot = '#fff6c8', dark = '#2f2440', pink = '#f2b0c8';

    ctx.save();
    ctx.translate(0, -6 - bob);
    SC.draw.glow(ctx, 0, -26, 34 * glint, '#e0b4ff', 0.25);
    // Petits pieds
    ell(ctx, -8, 6, 7, 4, stemD);
    ell(ctx, 8, 6, 7, 4, stemD);

    // Pied dodu
    ctx.beginPath();
    ctx.moveTo(-12, 4);
    ctx.quadraticCurveTo(-14, -16, -10, -28);
    ctx.lineTo(10, -28);
    ctx.quadraticCurveTo(14, -16, 12, 4);
    ctx.quadraticCurveTo(0, 8, -12, 4);
    ctx.closePath();
    ctx.fillStyle = stem;
    ctx.fill();
    ell(ctx, -5, -8, 4, 12, 'rgba(255,255,255,.5)');
    ell(ctx, 7, -4, 4, 8, stemD, 0.1);
    // Petits bras potelés
    ell(ctx, -15, -10, 5, 3.4, stem, -0.4);
    ell(ctx, 15, -12, 5, 3.4, stemD, 0.4);
    // Chapeau arrondi lumineux
    ctx.beginPath();
    ctx.moveTo(-26, -26);
    ctx.bezierCurveTo(-24, -54, 24, -54, 26, -26);
    ctx.quadraticCurveTo(0, -20, -26, -26);
    ctx.closePath();
    ctx.fillStyle = cap;
    ctx.fill();
    ctx.strokeStyle = capD;
    ctx.lineWidth = 2;
    ctx.stroke();
    ell(ctx, -8, -40, 12, 7, 'rgba(240,200,255,.45)', -0.3);
    // Lamelles sous le chapeau
    ctx.fillStyle = '#f2d8ff';
    ctx.beginPath();
    ctx.moveTo(-20, -26);
    ctx.quadraticCurveTo(0, -18, 20, -26);
    ctx.quadraticCurveTo(0, -30, -20, -26);
    ctx.closePath();
    ctx.fill();
    // Taches lumineuses
    var spots = [[-14, -36, 1.0], [4, -42, 0.9], [14, -32, 0.8], [-4, -30, 0.7]];
    for (var i = 0; i < spots.length; i++) {
      var sp = spots[i];
      var tw = 0.6 + 0.4 * Math.sin(t * 2.6 + i * 1.3);
      SC.draw.glow(ctx, sp[0], sp[1], 10 * sp[2] * tw, '#fff0a8', 0.3 * tw);
      ell(ctx, sp[0], sp[1], 3.4 * sp[2], 2.8 * sp[2], spot);
    }
    // Grands yeux doux
    ell(ctx, -5, -14, 3.8, 4.2, '#f7f4ec');
    ell(ctx, 5, -14, 3.8, 4.2, '#f7f4ec');
    ell(ctx, -4.4, -14, 2.2, 2.6, dark);
    ell(ctx, 5.6, -14, 2.2, 2.6, dark);
    ell(ctx, -5.2, -15.2, 0.8, 0.8, '#fff');
    ell(ctx, 4.8, -15.2, 0.8, 0.8, '#fff');
    ell(ctx, -10, -10, 3, 1.8, 'rgba(242,176,200,.55)');
    ell(ctx, 10, -10, 3, 1.8, 'rgba(242,176,200,.55)');
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0.5, -10, 3.2, 0.25, Math.PI - 0.25);
    ctx.stroke();
    ctx.restore();
  };

  SC.draw.poissonbulle = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.8) * 1.8 * mood;
    var wag = Math.sin(t * 3.4) * 0.2 * mood;
    var fin = Math.sin(t * 2.8) * 0.16 * mood;
    var haze = 0.65 + 0.35 * Math.sin(t * 1.8);
    var bubble = '#bfe8ff', bubbleL = '#e8faff', bubbleD = '#7fc4ee', pink = '#f2a8c8', violet = '#c9a8f0', dark = '#2f3a5a';

    ctx.save();
    ctx.translate(0, -38 + bob);
    SC.draw.glow(ctx, 0, 0, 48 * haze, '#b8e0ff', 0.3);
    // Petites bulles autour
    for (var b = 0; b < 4; b++) {
      var k = ((t * 0.22 + b * 0.25) % 1);
      ell(ctx, 26 + Math.sin(k * 5 + b) * 8, -8 - k * 34, 4 * (1 - k * 0.4), 4 * (1 - k * 0.4), 'rgba(200,240,255,' + (0.55 * (1 - k)).toFixed(2) + ')');
      ell(ctx, 26 + Math.sin(k * 5 + b) * 8 - 1, -8 - k * 34 - 1, 1.4, 1.4, 'rgba(255,255,255,' + (0.6 * (1 - k)).toFixed(2) + ')');
    }
    // Queue fluide
    ctx.save();
    ctx.translate(-22, 0);
    ctx.rotate(wag);
    ctx.beginPath();
    ctx.moveTo(0, -3);
    ctx.quadraticCurveTo(-12, -16, -24, -10 + fin * 20);
    ctx.quadraticCurveTo(-14, 0, -22, 12 + fin * 20);
    ctx.quadraticCurveTo(-10, 8, 0, 4);
    ctx.closePath();
    ctx.fillStyle = 'rgba(191,232,255,.75)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.6)';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.restore();
    // Corps bulle
    ctx.beginPath();
    ctx.ellipse(0, 0, 27, 21, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(191,232,255,.55)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.75)';
    ctx.lineWidth = 2.4;
    ctx.stroke();
    // Reflets
    ctx.beginPath();
    ctx.arc(0, 0, 18, Math.PI * 1.05, Math.PI * 1.55);
    ctx.strokeStyle = 'rgba(255,255,255,.8)';
    ctx.lineWidth = 3.4;
    ctx.lineCap = 'round';
    ctx.stroke();
    ell(ctx, -13, -11, 6, 3.4, 'rgba(255,255,255,.7)', -0.5);
    ell(ctx, 12, 10, 5, 3, 'rgba(242,168,200,.45)', 0.4);
    ell(ctx, -6, 8, 5, 3, 'rgba(201,168,240,.35)', -0.2);
    // Nageoires translucides
    ell(ctx, -4, 18, 10, 5, 'rgba(242,168,200,.5)', 0.4 + fin);
    ell(ctx, -2, -20, 9, 4.4, 'rgba(201,168,240,.45)', -0.3 - fin);
    // Grands yeux
    ell(ctx, 9, -4, 6, 6.4, '#f7fbff');
    ell(ctx, 10, -4, 3.4, 3.8, dark);
    ell(ctx, 9, -5.4, 1.2, 1.2, '#fff');
    // Petite bouche ronde
    ell(ctx, 20, 2, 3, 2.4, 'rgba(242,168,200,.8)');
    ell(ctx, 9, 6, 4, 2.2, 'rgba(242,168,200,.5)');
    ctx.restore();
  };

  SC.draw.herissonetoile = function (ctx, t, mood) {
    var waddle = Math.sin(t * 4.6) * 0.05 * mood;
    var twinkle = Math.sin(t * 2.4);
    var purple = '#8a78b8', purpleD = '#6a588f', purpleL = '#b0a0d8', cream = '#f7f0e6', gold = '#ffe08a', dark = '#2f2848', pink = '#f2b0d0';

    ctx.save();
    ctx.translate(0, -8);
    ctx.rotate(waddle);
    SC.draw.glow(ctx, 0, -18, 42, '#ffe0a0', 0.16 + 0.08 * twinkle);
    // Petites pattes
    ctx.strokeStyle = purpleD;
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    var step = Math.sin(t * 6) * 2;
    ctx.beginPath();
    ctx.moveTo(-18, 8);
    ctx.lineTo(-20 + step, 16);
    ctx.moveTo(-4, 10);
    ctx.lineTo(-2 - step, 17);
    ctx.moveTo(10, 9);
    ctx.lineTo(12 + step, 16);
    ctx.stroke();
    ell(ctx, -20 + step, 17, 4, 2.6, dark);
    ell(ctx, -2 - step, 18, 4, 2.6, dark);
    ell(ctx, 12 + step, 17, 4, 2.6, dark);

    // Dôme de piquants etoiles
    ell(ctx, -2, -10, 32, 21, purpleD);
    ell(ctx, -2, -12, 28, 17, purple);
    for (var r = 0; r < 3; r++) {
      var rad = 25 - r * 8;
      var n = 11 - r * 3;
      for (var i = 0; i < n; i++) {
        var a = Math.PI + (i + 0.5) / n * Math.PI;
        var bx = -2 + Math.cos(a) * rad;
        var by = -12 + Math.sin(a) * rad * 0.7;
        var ex = bx + Math.cos(a) * 9;
        var ey = by + Math.sin(a) * 7;
        line(ctx, bx, by, ex, ey, r % 2 ? purpleL : purpleD, 2.4);
        if ((i + r) % 3 === 0) {
          var tw = 0.5 + 0.5 * Math.sin(t * 2.8 + i * 1.2 + r);
          SC.draw.glow(ctx, ex, ey, 8 * tw, '#ffe9a8', 0.35 * tw);
          ell(ctx, ex, ey, 2.6, 2.6, 'rgba(255,232,154,' + (0.5 + 0.5 * tw).toFixed(2) + ')');
        }
      }
    }
    // Ventre clair et visage
    ell(ctx, 16, 2, 16, 11, cream);
    ell(ctx, 27, -2, 13, 11, cream);
    ell(ctx, 38, 0, 6, 4.4, cream);
    ell(ctx, 42, 1, 3, 2.8, pink, 0.2);
    // Oeil
    ell(ctx, 32, -4, 4, 4.4, '#f7f4ec');
    ell(ctx, 32.6, -4, 2.2, 2.6, dark);
    ell(ctx, 31.8, -5, 0.8, 0.8, '#fff');
    ell(ctx, 34, 4, 4.4, 2.6, 'rgba(242,176,208,.5)');
    // Oreilles
    ell(ctx, 22, -9, 5.4, 5.8, purpleD);
    ell(ctx, 22, -9, 3, 3.4, pink);
    ell(ctx, 12, -14, 5, 5.4, purpleD);
    ell(ctx, 12, -14, 2.8, 3.2, pink);
    // Petite etoile doree posee sur le dos
    ctx.save();
    ctx.translate(-4, -24 + Math.sin(t * 2.6) * 1.2);
    ctx.rotate(Math.sin(t * 1.2) * 0.2);
    ctx.fillStyle = 'rgba(255,232,154,.95)';
    ctx.beginPath();
    for (var s = 0; s < 10; s++) {
      var sa = s * Math.PI / 5 - Math.PI / 2;
      var sr = s % 2 ? 3.4 : 7.4;
      ctx.lineTo(Math.cos(sa) * sr, Math.sin(sa) * sr);
    }
    ctx.closePath();
    ctx.fill();
    ell(ctx, -1, -1, 2, 2, '#fffbe0');
    ctx.restore();
    ctx.restore();
  };
})(window.SC);
