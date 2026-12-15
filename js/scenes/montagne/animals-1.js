(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.marmotte = function (ctx, t, mood) {
    var stood = Math.max(0, Math.sin(t * 0.9)) * 1.2 * mood;
    var chew = Math.sin(t * 5.0) * 0.8;
    var brown = '#8a6a4a', brownD = '#6a4e36', brownL = '#b08a62', cream = '#f2e6cc', dark = '#2f241c', pink = '#e8b0a8';

    ctx.save();
    ctx.translate(0, -6);
    // Corps grassouillet
    ell(ctx, -8, -12, 26, 18, brown);
    ell(ctx, -8, -6, 21, 12, cream);
    ell(ctx, -12, -22, 18, 8, brownL, -0.15);
    // Petites pattes et terrier
    ell(ctx, -24, 4, 7, 5, brownD);
    ell(ctx, -6, 7, 7, 5, brownD);
    ell(ctx, 8, 5, 6, 4.4, brownD);
    ell(ctx, -25, 6, 4, 2.6, pink);
    ell(ctx, 9, 7, 4, 2.6, pink);
    // Tete ronde levee (sentinelle)
    var hx = 16, hy = -22 - stood;
    ell(ctx, hx, hy, 15, 14, brown);
    ell(ctx, hx + 2, hy + 4, 11, 9, cream);
    // Petites oreilles rondes
    ell(ctx, hx - 8, hy - 12, 4.4, 4.8, brownD);
    ell(ctx, hx - 8, hy - 12, 2.4, 2.8, pink);
    ell(ctx, hx + 5, hy - 13, 4.4, 4.8, brownD);
    ell(ctx, hx + 5, hy - 13, 2.4, 2.8, pink);
    // Masque sombre autour des yeux
    ell(ctx, hx - 2, hy - 3, 5, 5.2, brownD);
    ell(ctx, hx + 8, hy - 3, 5, 5.2, brownD);
    ell(ctx, hx - 2, hy - 3, 3.8, 4.2, '#f7f4ec');
    ell(ctx, hx + 8, hy - 3, 3.8, 4.2, '#f7f4ec');
    ell(ctx, hx - 1.4, hy - 3, 2.2, 2.6, dark);
    ell(ctx, hx + 8.6, hy - 3, 2.2, 2.6, dark);
    ell(ctx, hx - 2.2, hy - 4.2, 0.8, 0.8, '#fff');
    ell(ctx, hx + 7.8, hy - 4.2, 0.8, 0.8, '#fff');
    // Nez et dents de rongeur
    ell(ctx, hx + 3, hy + 4, 2.8, 2.2, pink);
    ell(ctx, hx + 2, hy + 7, 1.8, 3.2, '#fffdf4');
    ell(ctx, hx + 4.6, hy + 7, 1.8, 3.2, '#fffdf4');
    ell(ctx, hx + 3, hy + 9 + chew * 0.4, 2.4, 1.8, pink);
    // Moustaches
    ctx.strokeStyle = 'rgba(255,250,240,.7)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(hx + 6, hy + 4);
    ctx.lineTo(hx + 17, hy + 1);
    ctx.moveTo(hx + 6, hy + 6);
    ctx.lineTo(hx + 16, hy + 9);
    ctx.stroke();
    // Petite touffe d'herbe tenue entre les pattes
    ctx.strokeStyle = '#7fb04a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(12, 2);
    ctx.lineTo(16, -4);
    ctx.moveTo(13, 2);
    ctx.lineTo(20, -2);
    ctx.stroke();
    ell(ctx, 16, -4, 2, 1.4, '#9fd05a', -0.4);
    ell(ctx, 20, -2, 2, 1.4, '#8fc05a', -0.2);
    ctx.restore();
  };

  SC.draw.chamois = function (ctx, t, mood) {
    var step = Math.sin(t * 2.8) * 0.08 * mood;
    var ear = Math.sin(t * 2.2) * 0.1 * mood;
    var brown = '#a87a4a', brownD = '#7a5632', brownL = '#d0a06a', cream = '#f2e6cc', dark = '#2f2418', horn = '#3a2e24';

    ctx.save();
    ctx.translate(0, -6);
    // Pattes fines
    ctx.strokeStyle = brownD;
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    var sw1 = step * 10, sw2 = -step * 10;
    ctx.beginPath();
    ctx.moveTo(-20, -4);
    ctx.lineTo(-22 + sw1, 12);
    ctx.moveTo(-10, -2);
    ctx.lineTo(-8 + sw2, 12);
    ctx.moveTo(10, -2);
    ctx.lineTo(12 + sw1, 12);
    ctx.moveTo(18, -4);
    ctx.lineTo(20 + sw2, 12);
    ctx.stroke();
    ell(ctx, -22 + sw1, 13, 5, 3, dark);
    ell(ctx, -8 + sw2, 13, 5, 3, dark);
    ell(ctx, 12 + sw1, 13, 5, 3, dark);
    ell(ctx, 20 + sw2, 13, 5, 3, dark);
    // Corps leger et musculeux
    ell(ctx, 0, -14, 30, 14, brown, 0.04);
    ell(ctx, 0, -9, 24, 8, cream);
    ell(ctx, -2, -21, 22, 7, brownL, 0.03);
    // Petite queue
    ell(ctx, -30, -18, 6, 4, brownD);
    // Cou et tete fines
    ctx.strokeStyle = brown;
    ctx.lineWidth = 15;
    ctx.beginPath();
    ctx.moveTo(18, -18);
    ctx.quadraticCurveTo(24, -32, 24, -42);
    ctx.stroke();
    ctx.strokeStyle = brownL;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(15, -18);
    ctx.quadraticCurveTo(20, -32, 20, -42);
    ctx.stroke();
    var hx = 24, hy = -46;
    ell(ctx, hx, hy, 13, 11, brown);
    ell(ctx, hx + 4, hy + 2, 9, 7, cream);
    ell(ctx, hx + 15, hy + 2, 4, 3.4, brownD);
    // Oreille
    ctx.save();
    ctx.translate(hx - 8, hy - 6);
    ctx.rotate(-0.5 + ear);
    ell(ctx, -8, 0, 9, 4.4, brownD);
    ell(ctx, -8, 0, 5.4, 2.4, cream);
    ctx.restore();
    // Cornes courtes recourbees
    ctx.strokeStyle = horn;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx - 4, hy - 9);
    ctx.quadraticCurveTo(hx - 6, hy - 20, hx - 1 + Math.sin(t * 1.6) * 0.6, hy - 23);
    ctx.moveTo(hx + 3, hy - 9);
    ctx.quadraticCurveTo(hx + 5, hy - 19, hx + 10, hy - 21);
    ctx.stroke();
    // Grand oeil
    ell(ctx, hx + 4, hy - 3, 4.2, 4.4, '#f7f4ec');
    ell(ctx, hx + 4.8, hy - 3, 2.4, 2.6, dark);
    ell(ctx, hx + 4, hy - 4, 0.9, 0.9, '#fff');
    ell(ctx, hx + 7, hy + 4, 3, 1.8, 'rgba(230,160,140,.35)');
    // Barbe courte
    ell(ctx, hx + 9, hy + 9, 3, 4.4, brownD, 0.2);
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(hx + 8, hy + 5, 2.4, 0.25, Math.PI - 0.25);
    ctx.stroke();
    ctx.restore();
  };

  SC.draw.pika = function (ctx, t, mood) {
    var hop = Math.abs(Math.sin(t * 4.0)) * 1.2 * mood;
    var ear = Math.sin(t * 4.4) * 0.1 * mood;
    var brown = '#b08a5a', brownD = '#8a6a3e', brownL = '#d8b482', cream = '#f7ecd4', dark = '#2f2418', pink = '#e8b0a8';

    ctx.save();
    ctx.translate(0, -6 - hop);
    // Corps tout rond
    ell(ctx, -4, -12, 19, 15, brown);
    ell(ctx, -4, -7, 14, 9, cream);
    ell(ctx, -6, -20, 12, 5, brownL, -0.15);
    // Petites pattes
    ell(ctx, -14, 3, 5.4, 3.6, brownD);
    ell(ctx, 2, 3, 5.4, 3.6, brownD);
    // Grosse tete ronde et oreilles rondes
    var hx = 14, hy = -18;
    ell(ctx, hx, hy, 14, 12, brown);
    ell(ctx, hx + 2, hy + 3, 9, 8, cream);
    ctx.save();
    ctx.translate(hx - 6, hy - 8);
    ctx.rotate(-0.15 + ear);
    ell(ctx, 0, -4, 6.4, 6.8, brownD);
    ell(ctx, 0, -4, 3.8, 4.2, pink);
    ctx.restore();
    ctx.save();
    ctx.translate(hx + 6, hy - 8);
    ctx.rotate(0.15 - ear);
    ell(ctx, 0, -4, 6.4, 6.8, brownD);
    ell(ctx, 0, -4, 3.8, 4.2, pink);
    ctx.restore();
    // Grands yeux ronds
    ell(ctx, hx - 1, hy - 2, 4.4, 4.8, '#f7f4ec');
    ell(ctx, hx + 8, hy - 2, 4.4, 4.8, '#f7f4ec');
    ell(ctx, hx - 0.6, hy - 2, 2.4, 2.8, dark);
    ell(ctx, hx + 8.4, hy - 2, 2.4, 2.8, dark);
    ell(ctx, hx - 1.4, hy - 3.2, 0.9, 0.9, '#fff');
    ell(ctx, hx + 7.6, hy - 3.2, 0.9, 0.9, '#fff');
    // Nez et bouche
    ell(ctx, hx + 4, hy + 3, 2.4, 2, pink);
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(hx + 4, hy + 5);
    ctx.quadraticCurveTo(hx + 1, hy + 8, hx - 2, hy + 6);
    ctx.moveTo(hx + 4, hy + 5);
    ctx.quadraticCurveTo(hx + 7, hy + 8, hx + 10, hy + 6);
    ctx.stroke();
    // Petite touffe d'herbe alpine dans la bouche
    ctx.strokeStyle = '#7fb04a';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(hx + 2, hy + 7);
    ctx.lineTo(hx - 4, hy + 11);
    ctx.moveTo(hx + 1, hy + 7);
    ctx.lineTo(hx + 4, hy + 13);
    ctx.stroke();
    ell(ctx, hx - 4, hy + 11, 2.4, 1.6, '#9fd05a', -0.4);
    ell(ctx, hx + 4, hy + 13, 2.4, 1.6, '#8fc05a', 0.5);
    // Moustaches
    ctx.strokeStyle = 'rgba(255,250,240,.65)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(hx + 7, hy + 4);
    ctx.lineTo(hx + 17, hy + 2);
    ctx.moveTo(hx + 7, hy + 6);
    ctx.lineTo(hx + 16, hy + 9);
    ctx.stroke();
    ctx.restore();
  };

  SC.draw.lagopede = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.6) * 1.0 * mood;
    var look = Math.sin(t * 1.6) * 0.14 * mood;
    var white = '#f2efe6', grey = '#b8b0a0', brown = '#8a7a64', dark = '#2f2a22', red = '#c94a3a', black = '#2f2a2a';

    ctx.save();
    ctx.translate(0, -14 + bob);
    SC.draw.montagneWings(ctx, t, {
      span: 18, rate: 14, amp: 1.0,
      color: '#8a7a64', dark: '#6f6250', tip: '#b8b0a0', x: -2, y: -10
    });
    // Queue blanche arrondie
    ell(ctx, -24, -10, 10, 7, white, 0.2);
    ell(ctx, -26, -12, 6, 4, grey, 0.2);
    // Corps dodu
    ell(ctx, -4, -8, 22, 16, white);
    ell(ctx, -4, -8, 18, 12, grey, 0);
    ell(ctx, -6, -16, 15, 6, white, -0.1);
    // Pattes emplumees
    ctx.strokeStyle = grey;
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-8, 6);
    ctx.lineTo(-8, 14);
    ctx.moveTo(6, 6);
    ctx.lineTo(6, 14);
    ctx.stroke();
    ell(ctx, -8, 15, 5, 2.4, dark);
    ell(ctx, 6, 15, 5, 2.4, dark);
    // Tete
    ctx.save();
    ctx.translate(16, -16);
    ctx.rotate(look);
    ell(ctx, 0, 0, 12, 10, white);
    ell(ctx, -3, -4, 8, 5, grey, -0.2);
    // Oeil
    ell(ctx, 4, -2, 3.2, 3.4, '#f7f4ec');
    ell(ctx, 4.6, -2, 1.8, 2, dark);
    ell(ctx, 4, -2.8, 0.7, 0.7, '#fff');
    // Bec court
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(10, -1);
    ctx.lineTo(17, 2);
    ctx.lineTo(10, 4);
    ctx.closePath();
    ctx.fill();
    // Sourcil rouge (lagopede en plumage de printemps)
    ell(ctx, 4, -7, 4, 1.6, red, 0.1);
    ctx.restore();
    // Petite ligne sombre derriere l'oeil
    ell(ctx, 10, -12, 5, 1.4, black, 0.1);
    ctx.restore();
  };

  SC.draw.choucas = function (ctx, t, mood, flying) {
    var bob = Math.sin(t * 2.2) * 1.0 * mood;
    var look = Math.sin(t * 1.5) * 0.14 * mood;
    var grey = '#6f7484', greyD = '#4f5464', greyL = '#9aa0b0', black = '#2f323e', pale = '#c8ccd4', beak = '#e8c84a', dark = '#1f2028', eyeC = '#a8c8e8';

    ctx.save();
    ctx.translate(0, -30 + bob);
    if (flying) {
      SC.draw.montagneWings(ctx, t, {
        span: 19, rate: 9.5, amp: 0.95,
        color: '#4f5464', dark: '#3f4454', tip: '#6f7484', y: -4
      });
    }
    // Queue
    ctx.save();
    ctx.translate(-14, 8);
    ctx.rotate(0.35);
    ell(ctx, -12, 0, 14, 4.4, greyD, 0.1);
    ell(ctx, -10, -1.4, 10, 2.4, grey, 0.1);
    ctx.restore();
    // Corps
    ell(ctx, -2, 4, 20, 17, grey);
    ell(ctx, -2, 8, 15, 12, greyL);
    if (!flying) {
      // Aile repliee
      ell(ctx, -6, 4, 15, 10, greyD, 0.25);
      ell(ctx, -6, 2, 11, 5, grey, 0.25);
    }
    // Nuque claire
    ell(ctx, 10, -12, 11, 8, pale, 0.3);
    // Tete
    ctx.save();
    ctx.translate(16, -16);
    ctx.rotate(look);
    ell(ctx, 0, 0, 13, 12, greyD);
    ell(ctx, -2, -5, 9, 5, black, -0.2);
    ell(ctx, 3, 3, 8, 6, grey);
    // Oeil clair
    ell(ctx, 5, -2, 3.8, 4, '#f7f4ec');
    ell(ctx, 5.8, -2, 2.2, 2.4, eyeC);
    ell(ctx, 6.2, -2, 1.2, 1.4, dark);
    ell(ctx, 5, -3.2, 0.8, 0.8, '#fff');
    // Bec jaune
    ctx.fillStyle = beak;
    ctx.beginPath();
    ctx.moveTo(11, -1);
    ctx.lineTo(24, 2);
    ctx.lineTo(11, 6);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#b89a32';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(12, 2.4);
    ctx.lineTo(21, 2.6);
    ctx.stroke();
    ctx.restore();
    // Pattes rouges
    ctx.strokeStyle = '#c9563a';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-2, 20);
    ctx.lineTo(-2, 28);
    ctx.lineTo(-8, 30);
    ctx.moveTo(-2, 28);
    ctx.lineTo(3, 30);
    ctx.moveTo(7, 20);
    ctx.lineTo(7, 28);
    ctx.lineTo(1, 30);
    ctx.moveTo(7, 28);
    ctx.lineTo(13, 30);
    ctx.stroke();
    ctx.restore();
  };

  SC.draw.crave = function (ctx, t, mood, flying) {
    var bob = Math.sin(t * 2.0) * 1.0 * mood;
    var look = Math.sin(t * 1.4) * 0.14 * mood;
    var black = '#2f303a', blackD = '#1f2028', blackL = '#4f5260', sheen = '#5a6a8a', red = '#d94a3a', redD = '#b83a2c', dark = '#0f1018';

    ctx.save();
    ctx.translate(0, -32 + bob);
    if (flying) {
      SC.draw.montagneWings(ctx, t, {
        span: 20, rate: 9, amp: 0.95,
        color: '#2f303a', dark: '#1f2028', tip: '#4f5260', y: -4
      });
    }
    // Queue
    ctx.save();
    ctx.translate(-16, 8);
    ctx.rotate(0.3);
    ell(ctx, -13, 0, 15, 5, blackD, 0.1);
    ell(ctx, -13, -2, 11, 3, black, 0.1);
    ctx.restore();
    // Corps
    ell(ctx, -2, 4, 21, 17, black);
    ell(ctx, -4, 8, 16, 12, blackL);
    ell(ctx, -10, -2, 14, 7, sheen, -0.2);
    if (!flying) {
      // Aile repliee
      ell(ctx, -6, 4, 16, 10, blackD, 0.25);
      ell(ctx, -6, 2, 12, 5, black, 0.25);
    }
    // Tete
    ctx.save();
    ctx.translate(17, -15);
    ctx.rotate(look);
    ell(ctx, 0, 0, 15, 13, black);
    ell(ctx, -3, -5, 9, 5, blackL, -0.2);
    // Grand oeil
    ell(ctx, 5, -3, 4, 4.2, '#f2ead8');
    ell(ctx, 5.8, -3, 2.4, 2.6, dark);
    ell(ctx, 5, -4, 0.8, 0.8, '#fff');
    // Bec rouge vif
    ctx.fillStyle = red;
    ctx.beginPath();
    ctx.moveTo(12, -1);
    ctx.lineTo(29, 2);
    ctx.quadraticCurveTo(22, 10, 12, 8);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = redD;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(13, 3.4);
    ctx.quadraticCurveTo(20, 4.4, 25, 3);
    ctx.stroke();
    ell(ctx, 17, 0, 4, 1, 'rgba(255,180,160,.4)', -0.2);
    ctx.restore();
    // Pattes rouges
    ctx.strokeStyle = redD;
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-2, 20);
    ctx.lineTo(-2, 28);
    ctx.lineTo(-9, 30);
    ctx.moveTo(-2, 28);
    ctx.lineTo(3, 30);
    ctx.moveTo(8, 20);
    ctx.lineTo(8, 28);
    ctx.lineTo(2, 30);
    ctx.moveTo(8, 28);
    ctx.lineTo(14, 30);
    ctx.stroke();
    ctx.restore();
  };
})(window.SC);
