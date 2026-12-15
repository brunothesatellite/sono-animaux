(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.loir = function (ctx, t, mood) {
    var hop = Math.abs(Math.sin(t * 3.4)) * 1.2 * mood;
    var tail = Math.sin(t * 1.8) * 0.08 * mood;
    var grey = '#b8a89a', greyD = '#968578', greyL = '#dcd0c2', cream = '#f2ead8', dark = '#2f2620', pink = '#f2b8c0';

    ctx.save();
    ctx.translate(0, -8 - hop);
    // Grande queue touffue en panache
    ctx.save();
    ctx.translate(-28, -8);
    ctx.rotate(0.35 + tail);
    ell(ctx, -14, -4, 22, 8, greyD, -0.25);
    ell(ctx, -14, -6, 19, 6, grey, -0.25);
    ctx.strokeStyle = greyL;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    for (var i = 0; i < 5; i++) {
      var k = i / 4;
      ctx.beginPath();
      ctx.moveTo(-32 + k * 34, -8 - Math.sin(k * 2) * 4);
      ctx.lineTo(-34 + k * 34, -2 - Math.sin(k * 2) * 3);
      ctx.stroke();
    }
    ctx.restore();

    // Corps rond
    ell(ctx, -8, -8, 24, 16, grey);
    ell(ctx, -8, -2, 19, 10, cream);
    ell(ctx, -12, -14, 16, 8, greyL, -0.15);
    // Petites pattes
    ell(ctx, -18, 8, 6, 4, greyD);
    ell(ctx, 2, 8, 6, 4, greyD);
    ell(ctx, -20, 9, 4, 2.4, pink, 0.1);
    ell(ctx, 0, 9, 4, 2.4, pink, -0.1);

    // Tete mignonne
    var hx = 16, hy = -10;
    ell(ctx, hx, hy, 14, 12, grey);
    ell(ctx, hx + 2, hy + 3, 10, 8, cream);
    // Grandes oreilles rondes
    ell(ctx, hx - 7, hy - 11, 6.4, 6.8, greyD);
    ell(ctx, hx - 7, hy - 11, 3.8, 4.2, pink);
    ell(ctx, hx + 6, hy - 11, 6.4, 6.8, grey);
    ell(ctx, hx + 6, hy - 11, 3.8, 4.2, pink);
    // Masque sombre autour des yeux
    ell(ctx, hx - 2, hy - 2, 5.4, 5.6, greyD);
    ell(ctx, hx + 8, hy - 2, 5.4, 5.6, greyD);
    ell(ctx, hx - 2, hy - 2, 4.2, 4.6, '#f7f4ec');
    ell(ctx, hx + 8, hy - 2, 4.2, 4.6, '#f7f4ec');
    ell(ctx, hx - 1.4, hy - 2, 2.4, 2.8, dark);
    ell(ctx, hx + 8.6, hy - 2, 2.4, 2.8, dark);
    ell(ctx, hx - 2.2, hy - 3.2, 0.9, 0.9, '#fff');
    ell(ctx, hx + 7.8, hy - 3.2, 0.9, 0.9, '#fff');
    // Petit nez et moustaches
    ell(ctx, hx + 3, hy + 4, 2.6, 2, pink);
    ctx.strokeStyle = 'rgba(255,255,255,.6)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(hx + 5, hy + 5);
    ctx.lineTo(hx + 16, hy + 2);
    ctx.moveTo(hx + 5, hy + 6);
    ctx.lineTo(hx + 15, hy + 9);
    ctx.stroke();
    // Gros yeux
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(hx + 3, hy + 7, 2.6, 0.25, Math.PI - 0.25);
    ctx.stroke();
    ctx.restore();
  };

  SC.draw.furet = function (ctx, t, mood) {
    var bob = Math.sin(t * 3.4) * 1.2 * mood;
    var tail = Math.sin(t * 2.4) * 0.18 * mood;
    var brown = '#8a6a4a', brownD = '#664a32', brownL = '#b08a62', cream = '#f2ead8', dark = '#241a14', pink = '#e8a8a8';

    ctx.save();
    ctx.translate(0, -8);
    // Longue queue ondulante
    ctx.save();
    ctx.translate(-28, -14 + bob);
    ctx.rotate(0.2 + tail);
    ctx.strokeStyle = brownD;
    ctx.lineWidth = 11;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-16, -12, -34, 2, -48, -8);
    ctx.stroke();
    ctx.strokeStyle = brown;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(0, -1);
    ctx.bezierCurveTo(-16, -13, -34, 1, -47, -9);
    ctx.stroke();
    ell(ctx, -48, -8, 6, 5, brownD);
    ctx.restore();

    // Corps allonge et souple
    ctx.beginPath();
    ctx.moveTo(-32, -10 + bob);
    ctx.bezierCurveTo(-24, -30 + bob, 4, -32 + bob, 20, -20 + bob);
    ctx.quadraticCurveTo(28, -14 + bob, 24, -2 + bob);
    ctx.quadraticCurveTo(4, 10 + bob, -20, 4 + bob);
    ctx.quadraticCurveTo(-28, 2 + bob, -32, -10 + bob);
    ctx.closePath();
    ctx.fillStyle = brown;
    ctx.fill();
    ell(ctx, -4, -8 + bob, 20, 9, brownL, -0.05);
    ell(ctx, -6, 4 + bob, 20, 6, cream);
    // Petites pattes courtes
    ell(ctx, -20, 2 + bob, 7, 4.4, brownD);
    ell(ctx, -10, 6 + bob, 6, 3.6, brownD);
    ell(ctx, 8, 4 + bob, 6.4, 4, brownD);
    // Tete fine
    var hx = 28, hy = -16 + bob;
    ell(ctx, hx, hy, 12, 10, brown);
    ell(ctx, hx + 4, hy + 2, 8, 7, cream);
    ell(ctx, hx + 12, hy + 2, 4, 3.4, cream);
    ell(ctx, hx + 15, hy + 1, 2.4, 2, pink);
    // Oreilles arrondies
    ell(ctx, hx - 5, hy - 9, 4.4, 4.8, brownD);
    ell(ctx, hx - 5, hy - 9, 2.4, 2.8, pink);
    ell(ctx, hx + 3, hy - 9, 4.4, 4.8, brown);
    ell(ctx, hx + 3, hy - 9, 2.4, 2.8, pink);
    // Grand oeil
    ell(ctx, hx + 4, hy - 3, 4.2, 4.4, '#f7f4ec');
    ell(ctx, hx + 4.8, hy - 3, 2.4, 2.6, dark);
    ell(ctx, hx + 4, hy - 4, 0.9, 0.9, '#fff');
    ell(ctx, hx + 7, hy + 4, 3, 1.8, 'rgba(230,160,160,.35)');
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(hx + 7, hy + 5, 2.4, 0.25, Math.PI - 0.25);
    ctx.stroke();
    // Petites moustaches
    ctx.strokeStyle = 'rgba(255,250,240,.65)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(hx + 14, hy + 2);
    ctx.lineTo(hx + 24, hy - 1);
    ctx.moveTo(hx + 14, hy + 4);
    ctx.lineTo(hx + 24, hy + 7);
    ctx.stroke();
    ctx.restore();
  };

  SC.draw.crapaud = function (ctx, t, mood) {
    var puff = Math.sin(t * 2.0) * 0.6 * mood;
    var blink = Math.max(0, Math.sin(t * 0.8));
    var green = '#7a9a4a', greenD = '#5f7a36', greenL = '#a8c06a', belly = '#e8dfb8', dark = '#2f2a1e', spot = '#5a6e2e';

    ctx.save();
    ctx.translate(0, -6);
    // Gros corps dodu
    ell(ctx, -4, -12, 34, 22 + puff, green);
    ell(ctx, -4, -6, 28, 14, belly);
    ell(ctx, -10, -24, 22, 10, greenL, -0.1);
    // Verrues sur le dos
    ell(ctx, -16, -24, 4, 3, spot, 0.3);
    ell(ctx, -4, -28, 3.4, 2.6, spot, -0.2);
    ell(ctx, -22, -16, 3.4, 2.6, spot, 0.2);
    ell(ctx, 2, -20, 3, 2.2, greenL, 0.1);
    // Pattes
    ctx.strokeStyle = greenD;
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-26, -4);
    ctx.lineTo(-38, 4);
    ctx.lineTo(-42, 8);
    ctx.moveTo(-10, 2);
    ctx.lineTo(-14, 8);
    ctx.moveTo(14, 2);
    ctx.lineTo(18, 8);
    ctx.stroke();
    ell(ctx, -43, 8, 7, 3.4, greenD, 0.2);
    ell(ctx, -15, 9, 6, 3, greenD);
    ell(ctx, 19, 9, 6, 3, greenD, -0.2);

    // Tete large
    var hx = 20, hy = -18;
    ell(ctx, hx, hy, 20, 16, green);
    ell(ctx, hx + 2, hy + 4, 15, 10, greenL);
    // Yeux globuleux dores
    ell(ctx, hx - 2, hy - 9, 7.4, 7 + puff, greenD);
    ell(ctx, hx + 12, hy - 9, 7.4, 7 + puff, greenD);
    ell(ctx, hx - 2, hy - 9, 5.4, 5 + puff, '#f2c84a');
    ell(ctx, hx + 12, hy - 9, 5.4, 5 + puff, '#f2c84a');
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.ellipse(hx - 2, hy - 9, 2.6, 4.4 * blink, 0, 0, Math.PI * 2);
    ctx.ellipse(hx + 12, hy - 9, 2.6, 4.4 * blink, 0, 0, Math.PI * 2);
    ctx.fill();
    ell(ctx, hx - 3.4, hy - 11, 1, 1, '#fff');
    ell(ctx, hx + 10.6, hy - 11, 1, 1, '#fff');
    // Grande bouche et gorge qui pulse
    ell(ctx, hx + 4, hy + 8, 8, 4 + puff, 'rgba(240,230,190,.5)');
    ctx.strokeStyle = dark;
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx - 8, hy + 4);
    ctx.quadraticCurveTo(hx + 5, hy + 12, hx + 18, hy + 2);
    ctx.stroke();
    ell(ctx, hx - 8, hy + 2, 4, 2.6, 'rgba(230,150,150,.35)');
    ell(ctx, hx + 18, hy + 1, 3.4, 2.2, 'rgba(230,150,150,.3)');
    // Narines
    ell(ctx, hx + 5, hy - 2, 1.4, 1.2, dark);
    ell(ctx, hx + 10, hy - 2, 1.4, 1.2, dark);
    ctx.restore();
  };

  SC.draw.grillon = function (ctx, t, mood) {
    var hop = Math.abs(Math.sin(t * 4.2)) * 1.4 * mood;
    var ant = Math.sin(t * 3.0) * 2.4 * mood;
    var brown = '#7a5a32', brownD = '#5a3f22', brownL = '#a07a4a', dark = '#241a10', gold = '#c9a84a';

    ctx.save();
    ctx.translate(0, -6 - hop);
    // Grandes pattes arriere de saut
    ctx.strokeStyle = brownD;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-8, -4);
    ctx.lineTo(-20, -18);
    ctx.lineTo(-6, 8);
    ctx.moveTo(-2, -4);
    ctx.lineTo(-13, -17);
    ctx.lineTo(2, 8);
    ctx.stroke();
    // Petites pattes
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(8, -4);
    ctx.lineTo(12, 3);
    ctx.lineTo(17, 6);
    ctx.moveTo(14, -4);
    ctx.lineTo(20, 2);
    ctx.lineTo(25, 5);
    ctx.stroke();
    // Abdomen
    ell(ctx, -14, -12, 22, 9, brownD, 0.1);
    ell(ctx, -14, -14, 19, 6.4, brown, 0.1);
    ctx.strokeStyle = 'rgba(50,32,16,.45)';
    ctx.lineWidth = 1.4;
    for (var i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(-26 + i * 7, -20);
      ctx.lineTo(-28 + i * 7, -8);
      ctx.stroke();
    }
    // Ailes repliees
    ell(ctx, -6, -14, 18, 5, 'rgba(230,210,160,.4)', -0.4);
    ell(ctx, -8, -11, 14, 4, 'rgba(245,230,190,.3)', -0.3);
    // Thorax et tete
    ell(ctx, 8, -10, 10, 8, brown);
    ell(ctx, 8, -12, 7, 5, brownL);
    var hx = 22, hy = -14;
    ell(ctx, hx, hy, 9, 8, brown);
    ell(ctx, hx + 2, hy + 1, 6.4, 5.4, brownL);
    // Grand oeil
    ell(ctx, hx + 3, hy - 1, 3.8, 4.2, '#f7f4ec');
    ell(ctx, hx + 3.6, hy - 1, 2, 2.4, dark);
    ell(ctx, hx + 2.8, hy - 2.2, 0.8, 0.8, '#fff');
    ell(ctx, hx + 4, hy + 4, 3, 1.8, 'rgba(230,170,130,.35)');
    // Antennes tres longues
    ctx.strokeStyle = brownD;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(hx - 1, hy - 7);
    ctx.quadraticCurveTo(hx - 6, hy - 22, hx + 6 + ant, hy - 28);
    ctx.moveTo(hx + 4, hy - 7);
    ctx.quadraticCurveTo(hx + 10, hy - 20, hx + 22 + ant * 0.7, hy - 23);
    ctx.stroke();
    // Cerces dorees a l'arriere
    ctx.strokeStyle = gold;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-30, -10);
    ctx.quadraticCurveTo(-40, -14, -44, -6);
    ctx.moveTo(-28, -8);
    ctx.quadraticCurveTo(-38, -4, -40, 4);
    ctx.stroke();
    ctx.restore();
  };

  SC.draw.papillonnuit = function (ctx, t, mood) {
    var flap = Math.sin(t * 20) * 0.3;
    var bob = Math.sin(t * 2.8) * 1.4 * mood;
    var cream = '#e8dcc0', creamD = '#c9b894', brown = '#8a6a4a', dark = '#3a2e22', eyeSpot = '#f2b84a', pink = '#e8a8b8';

    ctx.save();
    ctx.translate(0, -34 + bob);
    var drawWing = function (side, sc) {
      ctx.save();
      ctx.scale(side, 1);
      ctx.rotate(flap * 0.25);
      ctx.scale(sc, sc);
      // Aile superieure
      ctx.beginPath();
      ctx.moveTo(0, -4);
      ctx.bezierCurveTo(14, -34, 42, -28, 44, -8);
      ctx.bezierCurveTo(42, 6, 20, 8, 0, 2);
      ctx.closePath();
      ctx.fillStyle = cream;
      ctx.fill();
      ctx.strokeStyle = brown;
      ctx.lineWidth = 2.4;
      ctx.stroke();
      // Aile inferieure
      ctx.beginPath();
      ctx.moveTo(0, 2);
      ctx.bezierCurveTo(16, 8, 32, 16, 30, 28);
      ctx.bezierCurveTo(22, 38, 8, 26, 0, 10);
      ctx.closePath();
      ctx.fillStyle = creamD;
      ctx.fill();
      ctx.strokeStyle = brown;
      ctx.lineWidth = 2.2;
      ctx.stroke();
      // Motifs et ocelles
      ell(ctx, 30, -10, 5.4, 5.4, brown);
      ell(ctx, 30, -10, 3.4, 3.4, eyeSpot);
      ell(ctx, 30.6, -10.4, 1.4, 1.4, dark);
      ell(ctx, 16, -16, 3.4, 2.6, pink, -0.3);
      ell(ctx, 18, 22, 3.6, 3.6, brown);
      ell(ctx, 18, 22, 2.2, 2.2, eyeSpot);
      // Veines
      ctx.strokeStyle = 'rgba(90,66,40,.4)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(2, 0);
      ctx.quadraticCurveTo(20, -14, 38, -14);
      ctx.moveTo(2, 4);
      ctx.quadraticCurveTo(14, 14, 24, 24);
      ctx.stroke();
      ctx.restore();
    };
    drawWing(-1, 0.9 + Math.abs(flap) * 0.15);
    drawWing(1, 0.9 + Math.abs(flap) * 0.15);
    // Corps duveteux
    ell(ctx, 0, 4, 6, 16, brown);
    ell(ctx, 0, 0, 4.4, 10, '#a8845c');
    ell(ctx, 0, -12, 6, 6.4, brown);
    // Antennes plumeuses
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-2, -17);
    ctx.quadraticCurveTo(-8, -28, -14 + Math.sin(t * 3) * 2, -32);
    ctx.moveTo(2, -17);
    ctx.quadraticCurveTo(8, -28, 14 - Math.sin(t * 3) * 2, -32);
    ctx.stroke();
    // Petits yeux
    ell(ctx, -2.4, -13, 1.8, 2, '#f7f4ec');
    ell(ctx, 2.4, -13, 1.8, 2, '#f7f4ec');
    ell(ctx, -2.2, -13, 0.9, 1, dark);
    ell(ctx, 2.6, -13, 0.9, 1, dark);
    ctx.restore();
  };
})(window.SC);
