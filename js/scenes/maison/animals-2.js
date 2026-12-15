(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.chauvesouris = function (ctx, t, mood) {
    var flap = Math.sin(t * 12) * 0.3;
    var bob = Math.sin(t * 2.4) * 1.4 * mood;
    var purple = '#5a4a78', purpleD = '#3f3358', purpleL = '#8a78a8', pink = '#e8a8b8', dark = '#1f1828', cream = '#f7f4ec';

    ctx.save();
    ctx.translate(0, -30 + bob);
    // Ailes membraneuses
    var drawWing = function (side) {
      ctx.save();
      ctx.scale(side, 1);
      ctx.rotate(flap * 0.4);
      ctx.beginPath();
      ctx.moveTo(4, -4);
      ctx.quadraticCurveTo(18, -26, 38, -20);
      ctx.quadraticCurveTo(32, -10, 42, -4);
      ctx.quadraticCurveTo(34, 2, 40, 12);
      ctx.quadraticCurveTo(26, 10, 18, 22);
      ctx.quadraticCurveTo(12, 10, 4, 8);
      ctx.closePath();
      ctx.fillStyle = purpleD;
      ctx.fill();
      ctx.strokeStyle = purple;
      ctx.lineWidth = 2;
      ctx.stroke();
      // Membranes plus claires
      ell(ctx, 22, -4, 12, 8, 'rgba(138,120,168,.45)', -0.2);
      ell(ctx, 22, 8, 9, 6, 'rgba(138,120,168,.35)', 0.3);
      // Doigts d'aile
      ctx.strokeStyle = 'rgba(200,180,230,.35)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(6, -2);
      ctx.lineTo(36, -18);
      ctx.moveTo(6, 2);
      ctx.lineTo(40, -4);
      ctx.moveTo(6, 4);
      ctx.lineTo(36, 11);
      ctx.stroke();
      ctx.restore();
    };
    drawWing(-1);
    drawWing(1);

    // Corps duveteux
    ell(ctx, 0, 4, 13, 16, purple);
    ell(ctx, 0, 6, 9, 12, purpleL);
    // Petites pattes
    ell(ctx, -5, 18, 3, 4, purpleD);
    ell(ctx, 5, 18, 3, 4, purpleD);

    // Tete et grandes oreilles
    ell(ctx, 0, -12, 14, 12, purple);
    ell(ctx, -12, -24, 6, 10, purpleD, -0.35);
    ell(ctx, 12, -24, 6, 10, purpleD, 0.35);
    ell(ctx, -12, -24, 3.4, 6, pink, -0.35);
    ell(ctx, 12, -24, 3.4, 6, pink, 0.35);
    // Yeux ronds brillants
    ell(ctx, -5.4, -13, 4.4, 4.8, cream);
    ell(ctx, 5.4, -13, 4.4, 4.8, cream);
    ell(ctx, -4.8, -13, 2.4, 2.8, dark);
    ell(ctx, 6, -13, 2.4, 2.8, dark);
    ell(ctx, -5.6, -14.2, 0.9, 0.9, '#fff');
    ell(ctx, 5.2, -14.2, 0.9, 0.9, '#fff');
    // Petit nez et sourire avec deux petits crocs
    ell(ctx, 0, -9, 2.6, 2, pink);
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(0, -7, 4.6, 0.2, Math.PI - 0.2);
    ctx.stroke();
    ell(ctx, -2.6, -4.4, 1.2, 2, cream);
    ell(ctx, 2.6, -4.4, 1.2, 2, cream);
    ell(ctx, -8, -8, 3.4, 2, 'rgba(240,160,190,.4)');
    ell(ctx, 8, -8, 3.4, 2, 'rgba(240,160,190,.4)');
    ctx.restore();
  };

  SC.draw.chatnoir = function (ctx, t, mood) {
    var step = Math.sin(t * 3.2) * 0.08 * mood;
    var tail = Math.sin(t * 2.0) * 0.16 * mood;
    var black = '#2f2a38', blackD = '#1f1b28', blackL = '#4f4a5c', green = '#8fd86a', dark = '#12101a', pink = '#e8a8b8';

    ctx.save();
    ctx.translate(0, -6);
    // Queue relevee en point d'interrogation
    ctx.save();
    ctx.translate(-24, -14);
    ctx.rotate(0.1 + tail);
    ctx.strokeStyle = blackD;
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-16, -6, -20, -28, -6, -36);
    ctx.stroke();
    ctx.strokeStyle = black;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(0, -1);
    ctx.bezierCurveTo(-16, -7, -19, -27, -6, -35);
    ctx.stroke();
    ctx.restore();

    // Corps allonge qui se promene
    ell(ctx, -4, -12, 26, 14, black, 0.05);
    ell(ctx, -4, -18, 20, 8, blackL, -0.05);
    // Pattes
    ctx.strokeStyle = blackD;
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    var sw1 = step * 14;
    var sw2 = -step * 14;
    ctx.beginPath();
    ctx.moveTo(-18, -4);
    ctx.lineTo(-20 + sw1, 10);
    ctx.moveTo(-8, -2);
    ctx.lineTo(-8 + sw2, 10);
    ctx.moveTo(8, -2);
    ctx.lineTo(8 + sw1, 10);
    ctx.moveTo(16, -4);
    ctx.lineTo(18 + sw2, 10);
    ctx.stroke();
    ell(ctx, -20 + sw1, 11, 5, 2.8, blackD);
    ell(ctx, -8 + sw2, 11, 5, 2.8, blackD);
    ell(ctx, 8 + sw1, 11, 5, 2.8, blackD);
    ell(ctx, 18 + sw2, 11, 5, 2.8, blackD);

    // Tete ronde avec oreilles pointues
    var hx = 22, hy = -22 + Math.sin(t * 3.2) * 1.2;
    ctx.fillStyle = black;
    ctx.beginPath();
    ctx.moveTo(hx - 13, hy - 6);
    ctx.lineTo(hx - 14, hy - 24);
    ctx.lineTo(hx - 2, hy - 14);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(hx + 4, hy - 14);
    ctx.lineTo(hx + 15, hy - 24);
    ctx.lineTo(hx + 14, hy - 6);
    ctx.closePath();
    ctx.fill();
    ell(ctx, hx, hy, 17, 15, black);
    ell(ctx, hx - 4, hy - 9, 8, 5, blackL, -0.2);
    ell(ctx, hx - 11, hy - 6, 3.4, 5.4, pink, -0.2);
    ell(ctx, hx + 11, hy - 6, 3.4, 5.4, pink, 0.2);
    // Grands yeux verts
    ell(ctx, hx - 6, hy - 1, 5, 5.4, '#f7f4ec');
    ell(ctx, hx + 6, hy - 1, 5, 5.4, '#f7f4ec');
    ell(ctx, hx - 5.4, hy - 1, 3, 3.4, green);
    ell(ctx, hx + 6.6, hy - 1, 3, 3.4, green);
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.ellipse(hx - 5.4, hy - 1, 1.3, 3.2, 0, 0, Math.PI * 2);
    ctx.ellipse(hx + 6.6, hy - 1, 1.3, 3.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ell(ctx, hx - 6.4, hy - 2.2, 0.9, 0.9, '#fff');
    ell(ctx, hx + 5.6, hy - 2.2, 0.9, 0.9, '#fff');
    // Museau, nez et sourire
    ell(ctx, hx, hy + 7, 7, 5, '#3f3a4a');
    ell(ctx, hx, hy + 4, 2.4, 1.8, pink);
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(hx, hy + 6);
    ctx.quadraticCurveTo(hx - 4, hy + 10, hx - 7, hy + 7);
    ctx.moveTo(hx, hy + 6);
    ctx.quadraticCurveTo(hx + 4, hy + 10, hx + 7, hy + 7);
    ctx.stroke();
    // Moustaches
    ctx.strokeStyle = 'rgba(220,220,235,.5)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(hx - 7, hy + 6);
    ctx.lineTo(hx - 24, hy + 2);
    ctx.moveTo(hx - 7, hy + 8);
    ctx.lineTo(hx - 23, hy + 11);
    ctx.moveTo(hx + 7, hy + 6);
    ctx.lineTo(hx + 24, hy + 2);
    ctx.moveTo(hx + 7, hy + 8);
    ctx.lineTo(hx + 23, hy + 11);
    ctx.stroke();
    ctx.restore();
  };

  SC.draw.corbeau = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.0) * 1.0 * mood;
    var look = Math.sin(t * 1.4) * 0.12 * mood;
    var black = '#2f3344', blackD = '#1f2230', blackL = '#4f5670', sheen = '#6f7ab0', beak = '#3a3a44', dark = '#101018';

    ctx.save();
    ctx.translate(0, -34 + bob);
    // Queue
    ctx.save();
    ctx.translate(-16, 8);
    ctx.rotate(0.3);
    ell(ctx, -12, 0, 14, 5.4, blackD, 0.1);
    ell(ctx, -14, -2, 10, 3, black, 0.1);
    ctx.restore();
    // Corps
    ell(ctx, -2, 4, 24, 20, black);
    ell(ctx, -4, 8, 19, 14, blackL);
    ell(ctx, -10, -2, 15, 8, sheen, -0.2);
    // Aile repliee
    ell(ctx, -8, 6, 17, 11, blackD, 0.25);
    ell(ctx, -8, 4, 13, 6, black, 0.25);
    ctx.strokeStyle = 'rgba(110,120,160,.35)';
    ctx.lineWidth = 1.4;
    for (var i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(-16 + i * 5, 0 + i * 2);
      ctx.lineTo(-12 + i * 5, 12 + i * 1.4);
      ctx.stroke();
    }
    // Tete
    ctx.save();
    ctx.translate(18, -14);
    ctx.rotate(look);
    ell(ctx, 0, 0, 17, 15, black);
    ell(ctx, -4, -6, 10, 6, blackL, -0.2);
    ell(ctx, -2, -8, 7, 3.4, sheen, -0.2);
    // Grand oeil vif
    ell(ctx, 6, -3, 4.6, 4.8, '#f2ead8');
    ell(ctx, 7, -3, 2.8, 3, dark);
    ell(ctx, 6, -4.2, 0.9, 0.9, '#fff');
    // Bec pointu
    ctx.fillStyle = beak;
    ctx.beginPath();
    ctx.moveTo(14, -1);
    ctx.lineTo(30, 3);
    ctx.lineTo(14, 7);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#1f1f28';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(15, 3);
    ctx.lineTo(27, 3.2);
    ctx.stroke();
    ell(ctx, 11, 4, 3.4, 2, 'rgba(140,150,200,.3)');
    ctx.restore();
    // Pattes fines
    ctx.strokeStyle = '#3a3a44';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-2, 22);
    ctx.lineTo(-2, 30);
    ctx.lineTo(-9, 32);
    ctx.moveTo(-2, 30);
    ctx.lineTo(4, 32);
    ctx.moveTo(8, 22);
    ctx.lineTo(8, 30);
    ctx.lineTo(2, 32);
    ctx.moveTo(8, 30);
    ctx.lineTo(14, 32);
    ctx.stroke();
    ctx.restore();
  };

  SC.draw.salamandre = function (ctx, t, mood) {
    var wig = Math.sin(t * 2.6) * 0.1 * mood;
    var glowP = 0.55 + 0.45 * Math.sin(t * 2.4);
    var coal = '#3a2f38', coalD = '#27202a', coalL = '#5a4a56', fire = '#f28a3a', gold = '#f7c84a', dark = '#1f1820';

    ctx.save();
    ctx.translate(0, -6);
    // Longue queue ondulee avec braises
    ctx.save();
    ctx.translate(-22, -8);
    ctx.rotate(wig);
    ctx.strokeStyle = coalD;
    ctx.lineWidth = 11;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-16, 6, -30, -8, -46, 2);
    ctx.stroke();
    ctx.strokeStyle = coal;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(0, -1);
    ctx.bezierCurveTo(-16, 5, -30, -9, -45, 1);
    ctx.stroke();
    // Braises sur la queue
    ell(ctx, -18, 2, 3, 3, fire);
    ell(ctx, -30, -5, 2.6, 2.6, gold);
    ell(ctx, -42, 1, 2.4, 2.4, fire);
    ctx.restore();

    // Corps allonge
    ell(ctx, -6, -10, 26, 10, coal, 0.05);
    ell(ctx, -8, -13, 20, 5, coalL, 0.05);
    // Petites pattes
    ctx.strokeStyle = coalD;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-16, -2);
    ctx.lineTo(-20, 6);
    ctx.moveTo(-2, 0);
    ctx.lineTo(-2, 7);
    ctx.moveTo(12, -2);
    ctx.lineTo(16, 6);
    ctx.moveTo(20, -4);
    ctx.lineTo(25, 4);
    ctx.stroke();
    // Tete
    var hx = 22, hy = -12;
    ell(ctx, hx, hy, 13, 10, coal);
    ell(ctx, hx + 3, hy + 2, 8, 6, coalL);
    // Yeux dores lumineux
    ell(ctx, hx + 2, hy - 4, 3.2, 3.4, gold);
    ell(ctx, hx + 10, hy - 2, 3, 3.2, gold);
    ell(ctx, hx + 2.4, hy - 4, 1.6, 2, dark);
    ell(ctx, hx + 10.4, hy - 2, 1.5, 1.8, dark);
    ell(ctx, hx + 1.6, hy - 5, 0.7, 0.7, '#fff');
    ell(ctx, hx + 9.6, hy - 3, 0.7, 0.7, '#fff');
    ctx.strokeStyle = '#1f1820';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(hx + 6, hy + 4, 4, 0.25, Math.PI - 0.25);
    ctx.stroke();
    // Taches de feu sur le corps
    var spots = [[-22, -12], [-10, -16], [2, -12], [10, -16], [-14, -6], [-4, -4]];
    for (var i = 0; i < spots.length; i++) {
      var p = 0.5 + 0.5 * Math.sin(t * 2.6 + i * 1.2);
      SC.draw.glow(ctx, spots[i][0], spots[i][1], 11 * (0.6 + 0.4 * p), '#ff9a4a', 0.3 * p);
      ell(ctx, spots[i][0], spots[i][1], 3.6, 3.2, i % 2 ? fire : gold, 0.2);
      ell(ctx, spots[i][0] - 0.8, spots[i][1] - 0.8, 1.4, 1.2, '#fff0c0');
    }
    // Petites flammes au-dessus du dos
    for (var f = 0; f < 3; f++) {
      var fx = -18 + f * 13;
      var fk = 0.6 + 0.4 * Math.sin(t * 3.2 + f * 1.7);
      ctx.fillStyle = 'rgba(247,200,74,' + (0.45 * fk).toFixed(2) + ')';
      ctx.beginPath();
      ctx.moveTo(fx - 4, -16);
      ctx.quadraticCurveTo(fx, -28 * fk, fx + 4, -16);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  };

  SC.draw.feufollet = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.8) * 1.6 * mood;
    var flick = Math.sin(t * 4.6);
    var flick2 = Math.cos(t * 3.8 + 0.6);
    var glowP = 0.65 + 0.35 * Math.sin(t * 2.2);
    var core = '#e8ffe8', mid = '#8ff7c8', outer = '#3fc8a8', blue = '#a8e0ff';

    ctx.save();
    ctx.translate(0, -38 + bob);
    // Halo
    SC.draw.glow(ctx, 0, 0, 58 * glowP, outer, 0.45);
    SC.draw.glow(ctx, 0, -2, 34 * glowP, mid, 0.4);
    // Trainee de queue en volute
    ctx.strokeStyle = 'rgba(143,247,200,.5)';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-6, 10);
    ctx.bezierCurveTo(-14, 24, 8 + flick * 4, 26, 2 - flick2 * 4, 36);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(168,224,255,.35)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-2, 14);
    ctx.bezierCurveTo(-8, 26, 12 + flick2 * 4, 30, 6 - flick * 4, 42);
    ctx.stroke();
    ell(ctx, 2 - flick2 * 4, 38, 3, 3, 'rgba(232,255,232,.7)');
    // Corps-colonne lumineuse
    ctx.beginPath();
    ctx.moveTo(0, -30 - flick * 2);
    ctx.bezierCurveTo(16, -22, 17, -6, 10, 4);
    ctx.quadraticCurveTo(16, 14, 4, 22);
    ctx.quadraticCurveTo(-6, 28, -8, 16);
    ctx.quadraticCurveTo(-18, 8, -12, -4);
    ctx.bezierCurveTo(-17, -16, -12, -26, 0, -30 - flick * 2);
    ctx.closePath();
    ctx.fillStyle = 'rgba(143,247,200,.8)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(232,255,232,.7)';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ell(ctx, 0, -10, 9, 12, 'rgba(232,255,232,.75)', 0.05);
    ell(ctx, -4, -4, 4, 7, 'rgba(255,255,255,.6)');
    // Petites flammes laterales
    ctx.fillStyle = 'rgba(168,224,255,.55)';
    ctx.beginPath();
    ctx.moveTo(-12, -12);
    ctx.quadraticCurveTo(-24 + flick * 2, -20, -16, -26 + flick2 * 2);
    ctx.quadraticCurveTo(-12, -20, -12, -12);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(12, -8);
    ctx.quadraticCurveTo(24 + flick2 * 2, -16, 16, -22 - flick * 2);
    ctx.quadraticCurveTo(12, -16, 12, -8);
    ctx.fill();
    // Petits yeux malicieux et sourire
    ell(ctx, -4, -8, 2.8, 3.2, '#f7fffa');
    ell(ctx, 5, -8, 2.8, 3.2, '#f7fffa');
    ell(ctx, -3.6, -8, 1.5, 1.8, '#1f5a4a');
    ell(ctx, 5.4, -8, 1.5, 1.8, '#1f5a4a');
    ell(ctx, -4.2, -9, 0.6, 0.6, '#fff');
    ell(ctx, 4.8, -9, 0.6, 0.6, '#fff');
    ctx.strokeStyle = '#2f7a5a';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(0.5, -3, 3.6, 0.25, Math.PI - 0.25);
    ctx.stroke();
    ell(ctx, -8, -4, 2.6, 1.6, 'rgba(168,224,255,.5)');
    ell(ctx, 9, -4, 2.6, 1.6, 'rgba(168,224,255,.5)');
    // Petites etincelles autour
    ell(ctx, -18, -22 + flick * 2, 2, 2, 'rgba(232,255,232,.75)');
    ell(ctx, 18, 8 - flick2 * 2, 1.8, 1.8, 'rgba(232,255,232,.65)');
    ell(ctx, 12, -26 + flick2 * 2, 1.6, 1.6, 'rgba(168,224,255,.65)');
    ctx.restore();
  };
})(window.SC);
