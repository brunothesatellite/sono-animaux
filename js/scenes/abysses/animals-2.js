(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.gulper = function (ctx, t, mood) {
    var wag = Math.sin(t * 2.4) * 0.14 * mood;
    var jaw = Math.sin(t * 1.8 + 0.4) * 0.12 * mood;
    var dark = '#2f2a38', darkD = '#1f1c28', darkL = '#4f485c', purple = '#7a5a8a';

    // Longue queue fine en fouet
    ctx.strokeStyle = darkD;
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-32, -24);
    ctx.bezierCurveTo(-52, -18, -62, -34 + wag * 30, -78, -26 + wag * 40);
    ctx.stroke();
    ctx.strokeStyle = darkL;
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.moveTo(-34, -25);
    ctx.bezierCurveTo(-52, -19, -62, -35 + wag * 30, -76, -27 + wag * 40);
    ctx.stroke();
    // Petit flambeau lumineux au bout de la queue
    SC.draw.glow(ctx, -78, -26 + wag * 40, 10, '#ff9ab8', 0.45 + 0.2 * Math.sin(t * 2.6));
    ell(ctx, -78, -26 + wag * 40, 3.4, 3.4, '#ffb0c8');

    // Corps allonge
    ctx.save();
    ctx.translate(0, Math.sin(t * 1.6) * 1.2 * mood);
    ell(ctx, -12, -26, 30, 15, dark);
    ell(ctx, -10, -23, 24, 9, darkL);
    ell(ctx, -16, -33, 18, 8, darkD);
    // Petites nageoires
    ell(ctx, -4, -40, 9, 5, darkD, -0.3);
    ell(ctx, 2, -13, 8, 4.4, darkD, 0.35);
    // Taches violettes
    ell(ctx, -24, -32, 3.4, 2.4, purple, 0.3);
    ell(ctx, -14, -36, 3, 2, purple, 0.1);
    ell(ctx, -28, -22, 2.6, 2, purple, 0.4);

    // Tete et gueule immense
    var hx = 18, hy = -27;
    ell(ctx, hx, hy, 17, 15, dark);
    ell(ctx, hx + 2, hy + 2, 12, 10, darkL);
    // Machoire inferieure en poche
    ctx.save();
    ctx.translate(hx + 6, hy + 5);
    ctx.rotate(jaw);
    ctx.fillStyle = '#6f3a5a';
    ctx.beginPath();
    ctx.moveTo(-2, -2);
    ctx.quadraticCurveTo(18, 2, 24, 14);
    ctx.quadraticCurveTo(10, 26, -8, 14);
    ctx.quadraticCurveTo(-9, 6, -2, -2);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#3a2038';
    ctx.beginPath();
    ctx.moveTo(0, 2);
    ctx.quadraticCurveTo(14, 4, 19, 12);
    ctx.quadraticCurveTo(9, 20, -2, 11);
    ctx.closePath();
    ctx.fill();
    ell(ctx, 5, 12, 6, 3.4, '#d96a9a', 0.2);
    // Petits crocs mignons
    for (var d = 0; d < 4; d++) {
      ell(ctx, 4 + d * 4.4, 3, 1.6, 3, '#f2ead8', 0.1);
    }
    ctx.restore();
    // Machoire superieure
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(hx + 2, hy - 6);
    ctx.lineTo(hx + 28, hy - 1);
    ctx.quadraticCurveTo(hx + 18, hy + 5, hx + 4, hy + 3);
    ctx.closePath();
    ctx.fill();
    eye(ctx, hx + 4, hy - 8, 2.8);
    ell(ctx, hx + 4.6, hy - 8.8, 0.8, 0.8, '#fff');
    ell(ctx, hx + 1, hy - 3, 3.6, 2, 'rgba(200,140,180,.25)');
    // Points lumineux sur le corps
    var dots = [[-20, -24], [-10, -30], [2, -34], [-4, -18]];
    for (var p = 0; p < dots.length; p++) {
      var pulse = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t * 2.2 + p));
      ell(ctx, dots[p][0], dots[p][1], 2.2, 2.2, 'rgba(190,160,245,' + (pulse * 0.85).toFixed(2) + ')');
    }
    ctx.restore();
  };

  SC.draw.dumbo = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.8) * 1.4 * mood;
    var earL = Math.sin(t * 2.6) * 0.35 * mood;
    var earR = Math.sin(t * 2.6 + 0.4) * 0.35 * mood;
    var body = '#e88a9a', bodyD = '#c96a7a', bodyL = '#f7b8c4', spot = '#b85a7a';

    ctx.save();
    ctx.translate(0, -10 + bob);
    // Petites tentacules courts et palmes
    for (var i = -3; i <= 3; i++) {
      var tx = i * 7.4;
      var sw = Math.sin(t * 2.0 + i * 0.7) * 3;
      ctx.strokeStyle = i % 2 ? bodyD : body;
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(tx, -8);
      ctx.quadraticCurveTo(tx + sw, 8, tx + sw * 1.3, 22 + (3 - Math.abs(i)) * 2);
      ctx.stroke();
      ell(ctx, tx + sw * 1.3, 24 + (3 - Math.abs(i)) * 2, 4.4, 3, bodyL);
    }
    // Membrane entre les bras
    ell(ctx, 0, 4, 28, 9, 'rgba(232,138,154,.4)');

    // Grande tete ronde
    ell(ctx, 0, -30, 32, 28, body);
    ell(ctx, 0, -26, 25, 21, bodyL);
    ell(ctx, -8, -40, 16, 11, 'rgba(255,235,240,.35)', -0.2);
    // Taches claires
    ell(ctx, -16, -28, 4, 3, spot, 0.3);
    ell(ctx, 14, -40, 3.4, 2.6, spot, -0.2);
    ell(ctx, 18, -24, 3, 2.4, spot, 0.2);

    // Grandes oreilles de Dumbo
    ctx.save();
    ctx.translate(-31, -38);
    ctx.rotate(-0.35 + earL);
    ell(ctx, -12, 0, 18, 12, body);
    ell(ctx, -12, 0, 12, 7.4, bodyL);
    ctx.restore();
    ctx.save();
    ctx.translate(31, -38);
    ctx.rotate(0.35 - earR);
    ell(ctx, 12, 0, 18, 12, bodyD);
    ell(ctx, 12, 0, 12, 7.4, bodyL);
    ctx.restore();

    // Yeux immenses
    ell(ctx, -10, -28, 8, 8.4, '#f7f4ec');
    ell(ctx, 10, -28, 8, 8.4, '#f7f4ec');
    ell(ctx, -9, -27, 4.4, 5, '#2b2140');
    ell(ctx, 11, -27, 4.4, 5, '#2b2140');
    ell(ctx, -10.4, -29, 1.5, 1.5, '#fff');
    ell(ctx, 9.6, -29, 1.5, 1.5, '#fff');
    ell(ctx, -16, -20, 3.4, 2, 'rgba(255,180,200,.4)');
    ell(ctx, 16, -20, 3.4, 2, 'rgba(255,180,200,.4)');
    // Petit sourire
    ctx.strokeStyle = '#7a3a4a';
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, -20, 5, 0.25, Math.PI - 0.25);
    ctx.stroke();
    // Petits points lumineux
    ell(ctx, 0, -50, 3, 3, 'rgba(200,247,255,.7)');
    ell(ctx, -12, -46, 2, 2, 'rgba(200,247,255,.55)');
    ell(ctx, 14, -46, 2, 2, 'rgba(200,247,255,.55)');
    ctx.restore();
  };

  SC.draw.vampiresquid = function (ctx, t, mood) {
    var sway = Math.sin(t * 1.4) * 0.08 * mood;
    var cloak = Math.sin(t * 2.0) * 0.12 * mood;
    var maroon = '#5a2a4a', maroonD = '#3f1c38', maroonL = '#8a4a70', pink = '#e88aa8', dark = '#1f1428';

    ctx.save();
    ctx.translate(0, -8);
    ctx.rotate(sway);

    // Manteau en forme de cloche avec nageoires en oreilles
    ell(ctx, -12, -34, 22, 26, maroonD);
    ell(ctx, 12, -34, 22, 26, maroon);
    ell(ctx, 0, -36, 24, 27, maroon);
    ell(ctx, -6, -40, 15, 17, maroonL);
    // Nageoires en oreilles
    ell(ctx, -24, -56, 10, 6, maroonD, -0.5 + cloak);
    ell(ctx, 24, -56, 10, 6, maroon, 0.5 - cloak);
    // Reflets
    ell(ctx, -10, -48, 8, 5, 'rgba(240,170,210,.25)', -0.3);
    // Points lumineux sur le manteau
    ell(ctx, 12, -48, 2.4, 2.4, 'rgba(160,247,240,.75)');
    ell(ctx, -14, -34, 2, 2, 'rgba(160,247,240,.6)');
    ell(ctx, 6, -28, 2.2, 2.2, 'rgba(160,247,240,.65)');

    // Yeux bleus immenses
    ell(ctx, -10, -28, 8, 8.4, '#e8f4f8');
    ell(ctx, 10, -28, 8, 8.4, '#e8f4f8');
    ell(ctx, -9.4, -27, 4.6, 5.4, '#2f5a9a');
    ell(ctx, 10.6, -27, 4.6, 5.4, '#2f5a9a');
    ell(ctx, -10.4, -29, 1.5, 1.5, '#fff');
    ell(ctx, 9.6, -29, 1.5, 1.5, '#fff');
    ell(ctx, -10, -26, 2, 2, 'rgba(255,255,255,.35)');

    // Cape de bras palmes
    ctx.save();
    ctx.translate(0, -14);
    ctx.rotate(cloak * 0.2);
    for (var i = -2; i <= 2; i++) {
      var a = i * 0.4;
      ctx.strokeStyle = i % 2 ? maroonD : maroon;
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(i * 6, 0);
      ctx.quadraticCurveTo(i * 14 + Math.sin(t * 2 + i) * 4, 20, i * 16 + Math.sin(t * 2 + i) * 6, 38 + Math.abs(i) * 4);
      ctx.stroke();
      ell(ctx, i * 16 + Math.sin(t * 2 + i) * 6, 40 + Math.abs(i) * 4, 3, 3, 'rgba(140,247,240,.8)');
    }
    // Toile entre les bras
    ctx.fillStyle = 'rgba(90,42,74,.5)';
    ctx.beginPath();
    ctx.moveTo(-22, 0);
    ctx.quadraticCurveTo(0, 26, 22, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Filets lumineux
    ell(ctx, -20, 22, 2.2, 2.2, 'rgba(140,247,240,.7)');
    ell(ctx, 20, 22, 2.2, 2.2, 'rgba(140,247,240,.7)');
    ell(ctx, 2, 30, 1.8, 1.8, 'rgba(140,247,240,.6)');
    ctx.restore();
  };

  SC.draw.combjelly = function (ctx, t, mood) {
    var pulse = 1 + Math.sin(t * 2.4) * 0.05 * mood;
    var hues = ['#8ff7e8', '#f7a8e0', '#b8a8ff', '#fff0a0', '#8fc8ff'];
    var sway = Math.sin(t * 1.6) * 4 * mood;

    ctx.save();
    ctx.translate(0, -10);
    // Longs tentacules translucides
    for (var tt = -1; tt <= 1; tt += 2) {
      var sw = Math.sin(t * 1.8 + tt) * 7;
      ctx.strokeStyle = 'rgba(200,247,245,.55)';
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(tt * 8, -8);
      ctx.bezierCurveTo(tt * 20 + sw, 6, tt * 12 - sw, 22, tt * 22 + sw, 42);
      ctx.stroke();
    }

    // Corps ovale translucide
    ctx.save();
    ctx.scale(pulse, 1 / pulse);
    ell(ctx, 0, -30, 24, 27, 'rgba(160,220,235,.3)');
    ell(ctx, 0, -30, 18, 21, 'rgba(220,247,250,.35)');
    ell(ctx, -6, -40, 12, 8, 'rgba(255,255,255,.35)', -0.2);
    // Rangees de cils iridescents
    for (var r = -2; r <= 2; r++) {
      var rx = r * 8.4;
      ctx.strokeStyle = hues[(r + 2) % hues.length];
      ctx.globalAlpha = 0.65 + 0.25 * Math.sin(t * 3 + r);
      ctx.lineWidth = 3.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(rx * 0.55, -53);
      ctx.quadraticCurveTo(rx * 1.15, -30, rx * 0.5, -7);
      ctx.stroke();
      // Petits peignes lumineux
      for (var k = 0; k < 4; k++) {
        var ky = -46 + k * 10 + ((t * 4 + r + k) % 4) * 2;
        ell(ctx, rx * (0.55 + k * 0.16), ky, 2.4, 1.4, hues[(r + k + 5) % hues.length]);
      }
    }
    ctx.globalAlpha = 1;
    // Petits yeux et sourire
    ell(ctx, -6, -34, 3.2, 3.4, '#2f3a4a');
    ell(ctx, 6, -34, 3.2, 3.4, '#2f3a4a');
    ell(ctx, -6.6, -34.8, 0.9, 0.9, '#fff');
    ell(ctx, 5.4, -34.8, 0.9, 0.9, '#fff');
    ctx.strokeStyle = '#4a5a6a';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, -29, 4, 0.25, Math.PI - 0.25);
    ctx.stroke();
    ctx.restore();
    ctx.restore();
  };

  SC.draw.atolla = function (ctx, t, mood) {
    var pulse = Math.sin(t * 2.4) * 0.08 * mood;
    var ringPulse = 0.55 + 0.45 * Math.sin(t * 2.8);
    var red = '#b83a4a', redD = '#8a2438', redL = '#e86a7a', ring = '#6fdcf7';

    ctx.save();
    ctx.translate(0, -8);
    // Tentacules ondulants
    ctx.lineCap = 'round';
    for (var i = 0; i < 7; i++) {
      var tx = -18 + i * 6;
      var sw = Math.sin(t * 2.4 + i * 0.8) * 6;
      var len = 32 + (i % 3) * 8;
      ctx.strokeStyle = i % 2 ? 'rgba(232,106,122,.8)' : 'rgba(184,58,74,.75)';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(tx, -22);
      ctx.bezierCurveTo(tx + sw, -8, tx - sw, 6, tx + sw * 0.8, len);
      ctx.stroke();
    }
    // Bras plus epais
    for (var b = -1; b <= 1; b += 2) {
      ctx.strokeStyle = 'rgba(232,106,122,.7)';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(b * 12, -24);
      ctx.quadraticCurveTo(b * 22, -8, b * 14 + Math.sin(t * 2 + b) * 4, 14);
      ctx.stroke();
    }

    // Cloche rouge
    ctx.save();
    ctx.scale(1 + pulse, 1 - pulse * 0.5);
    ctx.beginPath();
    ctx.moveTo(-28, -28);
    ctx.quadraticCurveTo(-28, -60, 0, -62);
    ctx.quadraticCurveTo(28, -60, 28, -28);
    ctx.quadraticCurveTo(18, -22, 9, -27);
    ctx.quadraticCurveTo(0, -21, -9, -27);
    ctx.quadraticCurveTo(-18, -22, -28, -28);
    ctx.closePath();
    ctx.fillStyle = red;
    ctx.fill();
    ctx.strokeStyle = redL;
    ctx.lineWidth = 2;
    ctx.stroke();
    ell(ctx, -10, -48, 9, 6, 'rgba(255,200,200,.32)', -0.4);
    ell(ctx, 2, -38, 15, 8, 'rgba(138,36,56,.5)');
    // Anneau lumineux bleu qui pulse
    ctx.strokeStyle = 'rgba(111,220,247,' + (0.35 + ringPulse * 0.55).toFixed(2) + ')';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.ellipse(0, -34, 15 + ringPulse * 3, 6 + ringPulse * 1.4, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(210,250,255,' + (0.3 + ringPulse * 0.5).toFixed(2) + ')';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, -34, 12 + ringPulse * 2, 4.4 + ringPulse, 0, 0, Math.PI * 2);
    ctx.stroke();
    // Couronne lumineuse
    for (var c = 0; c < 8; c++) {
      var a = c * Math.PI / 4 + ringPulse * 0.4;
      ell(ctx, Math.cos(a) * 20, -36 + Math.sin(a) * 15, 2.2, 2.2, 'rgba(140,230,247,' + (0.45 + 0.4 * ringPulse).toFixed(2) + ')');
    }
    // Petits yeux doux
    ell(ctx, -7, -42, 2.4, 2.6, '#f7f4ec');
    ell(ctx, 7, -42, 2.4, 2.6, '#f7f4ec');
    ell(ctx, -6.6, -42, 1.4, 1.6, '#3a1420');
    ell(ctx, 7.4, -42, 1.4, 1.6, '#3a1420');
    ctx.strokeStyle = '#5a1f2c';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(0, -39, 3, 0.25, Math.PI - 0.25);
    ctx.stroke();
    ctx.restore();
    ctx.restore();
  };
})(window.SC);
