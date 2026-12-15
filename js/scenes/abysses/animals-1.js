(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.angler = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.8) * 1.0 * mood;
    var lure = Math.sin(t * 2.2 + 0.4) * 0.16 * mood;
    var glow = 0.6 + 0.4 * Math.sin(t * 3.0);
    var dark = '#3a3440', darkD = '#282430', darkL = '#5a5262', purple = '#7a5a8a';

    // Petite queue
    ell(ctx, -32, -22 + bob, 10, 8, darkD, 0.2);
    ell(ctx, -25, -22 + bob, 12, 12, darkD);
    // Nageoires
    ell(ctx, 2, -44 + bob, 11, 6, darkD, -0.2 + Math.sin(t * 2) * 0.1);
    ell(ctx, 12, -8 + bob, 9, 5, darkD, 0.4);
    // Corps globuleux
    ell(ctx, 0, -27 + bob, 31, 22, dark);
    ell(ctx, 2, -23 + bob, 24, 15, darkL);
    ell(ctx, -6, -36 + bob, 20, 11, darkD);
    // Taches et reflets
    ell(ctx, -12, -34 + bob, 4, 2.6, purple, 0.3);
    ell(ctx, 6, -38 + bob, 3.4, 2.4, purple, -0.2);
    ell(ctx, -16, -24 + bob, 3, 2, purple, 0.2);
    ell(ctx, -20, -30 + bob, 10, 4, 'rgba(210,180,240,.18)', -0.2);

    // Grande bouche souriante avec petits crocs
    ctx.fillStyle = '#241c2c';
    ctx.beginPath();
    ctx.moveTo(12, -26 + bob);
    ctx.quadraticCurveTo(24, -23 + bob, 34, -27 + bob);
    ctx.quadraticCurveTo(26, -13 + bob, 12, -17 + bob);
    ctx.closePath();
    ctx.fill();
    var teeth = [[16, -23], [21, -22], [26, -22], [31, -24]];
    for (var i = 0; i < teeth.length; i++) {
      ell(ctx, teeth[i][0], teeth[i][1] + bob, 2.2, 3.2, '#f2ead8', 0.1);
      ell(ctx, teeth[i][0] + 1, teeth[i][1] + 7 + bob, 1.8, 2.6, '#f2ead8', -0.1);
    }
    ell(ctx, 20, -16 + bob, 6, 2.4, '#c96a8a', 0.1);

    // Grand oeil
    ell(ctx, 10, -35 + bob, 5.4, 5.6, '#f2ead8');
    ell(ctx, 11, -35 + bob, 2.6, 3, '#1f1a24');
    ell(ctx, 10, -36.4 + bob, 1, 1, '#fff');
    ell(ctx, 6, -29 + bob, 4, 2.4, 'rgba(200,130,170,.25)');

    // Leurre lumineux
    ctx.save();
    ctx.translate(18, -44 + bob);
    ctx.rotate(-0.2 + lure);
    ctx.strokeStyle = darkL;
    ctx.lineWidth = 3.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(14, -18, 28, -22);
    ctx.stroke();
    SC.draw.glow(ctx, 31, -22, 14 * (0.8 + 0.2 * glow), '#8ff7e8', 0.55 * glow);
    ell(ctx, 31, -22, 4.4, 4.4, '#9ff7ea');
    ell(ctx, 30, -23.4, 2, 2, '#f2fffc');
    ell(ctx, 33, -20, 1.2, 1.2, 'rgba(255,255,255,.7)');
    ctx.restore();
  };

  SC.draw.viperfish = function (ctx, t, mood) {
    var wig = Math.sin(t * 3.2 + 0.2) * 0.1 * mood;
    var lure = Math.sin(t * 2.4) * 0.15 * mood;
    var blue = '#2f4a6a', blueD = '#1f3450', silver = '#9fb8cc', dark = '#141f34';

    // Corps allonge en arc
    ctx.save();
    ctx.rotate(wig * 0.3);
    ctx.strokeStyle = blueD;
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-38, -24);
    ctx.bezierCurveTo(-22, -10, 2, -38, 24, -28);
    ctx.stroke();
    ctx.strokeStyle = blue;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(-38, -25);
    ctx.bezierCurveTo(-22, -11, 2, -39, 24, -29);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(190,225,245,.4)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-34, -24);
    ctx.bezierCurveTo(-20, -12, 2, -37, 22, -30);
    ctx.stroke();
    ctx.restore();

    // Queue en eventail
    ell(ctx, -42, -22, 9, 9, blueD, 0.2);
    ell(ctx, -47, -22, 6, 8, blue, 0.2);

    // Longue nageoire dorsale avec rayon lumineux
    ctx.strokeStyle = blueD;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-6, -40);
    ctx.quadraticCurveTo(2, -58, 14, -68);
    ctx.stroke();
    ctx.save();
    ctx.translate(14, -68);
    ctx.rotate(lure);
    SC.draw.glow(ctx, 4, -6, 11, '#8ff7e8', 0.55 + 0.25 * Math.sin(t * 3));
    ell(ctx, 4, -6, 3.8, 3.8, '#9ff7ea');
    ell(ctx, 3, -7, 1.8, 1.8, '#f2fffc');
    ctx.restore();
    ell(ctx, 2, -44, 10, 5, blueD, -0.5);

    // Tete et grande bouche
    var hx = 24, hy = -28;
    ell(ctx, hx, hy, 16, 13, blueD);
    ell(ctx, hx + 2, hy + 2, 12, 10, '#3f5f80');
    ctx.fillStyle = '#2f1c34';
    ctx.beginPath();
    ctx.moveTo(hx + 2, hy + 2);
    ctx.quadraticCurveTo(hx + 18, hy + 2, hx + 28, hy + 4);
    ctx.quadraticCurveTo(hx + 16, hy + 14, hx + 2, hy + 10);
    ctx.closePath();
    ctx.fill();
    // Longues dents fines
    ctx.strokeStyle = '#f2ead8';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    for (var d = 0; d < 5; d++) {
      var dx = hx + 6 + d * 4;
      ctx.beginPath();
      ctx.moveTo(dx, hy + 4);
      ctx.lineTo(dx - 1, hy + 12);
      ctx.moveTo(dx + 2, hy + 11);
      ctx.lineTo(dx + 3, hy + 4);
      ctx.stroke();
    }
    eye(ctx, hx + 6, hy - 5, 4.2);
    ell(ctx, hx + 6.8, hy - 6, 1.1, 1.1, '#fff');
    // Photophores brillants
    var dots = [[-24, -18], [-14, -16], [-4, -22], [6, -20], [-20, -30], [0, -34]];
    for (var p = 0; p < dots.length; p++) {
      var pulse = 0.5 + 0.5 * Math.sin(t * 2.6 + p);
      ell(ctx, dots[p][0], dots[p][1], 2.4, 2.4, 'rgba(140,247,232,' + (0.4 + pulse * 0.6).toFixed(2) + ')');
    }
  };

  SC.draw.fangtooth = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.0) * 1.0 * mood;
    var wag = Math.sin(t * 3.6) * 0.2 * mood;
    var brown = '#4a3a3a', brownD = '#332628', brownL = '#6f5a56', tooth = '#f7f0e0';

    // Queue
    ctx.save();
    ctx.translate(-22, -22);
    ctx.rotate(wag);
    ell(ctx, -8, 0, 9, 8, brownD, 0.1);
    ctx.restore();
    // Nageoires
    ell(ctx, -2, -38 + bob, 9, 5, brownD, -0.2);
    ell(ctx, 4, -8 + bob, 8, 4.4, brownD, 0.35);

    // Corps court et haut
    ell(ctx, -2, -24, 22, 18, brown);
    ell(ctx, -2, -20, 16, 12, brownL);
    ell(ctx, -8, -32, 13, 9, brownD);
    ell(ctx, -10, -26, 3, 2, '#8f7a70', 0.3);
    ell(ctx, 2, -32, 2.6, 2, '#8f7a70', -0.2);

    // Tete massive et bouche
    var hx = 16, hy = -24;
    ell(ctx, hx, hy, 17, 16, brown);
    ell(ctx, hx + 2, hy + 2, 13, 12, brownL);
    ctx.fillStyle = '#2f1c20';
    ctx.beginPath();
    ctx.moveTo(hx + 2, hy + 2);
    ctx.quadraticCurveTo(hx + 18, hy - 1, hx + 27, hy + 4);
    ctx.quadraticCurveTo(hx + 16, hy + 17, hx + 2, hy + 13);
    ctx.closePath();
    ctx.fill();
    // Petites dents pointues mais mignonnes
    for (var d = 0; d < 4; d++) {
      ell(ctx, hx + 7 + d * 4.4, hy + 5, 1.8, 4, tooth, 0.05);
      ell(ctx, hx + 9 + d * 4.4, hy + 12, 1.8, 3.8, tooth, -0.05);
    }
    eye(ctx, hx + 4, hy - 7, 3.6);
    ell(ctx, hx + 4.8, hy - 7.8, 1, 1, '#fff');
    ell(ctx, hx + 2, hy + 7, 4, 2.4, 'rgba(220,140,150,.22)');
    // Ligne laterale lumineuse
    ctx.strokeStyle = 'rgba(140,230,230,.4)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-16, -22 + bob);
    ctx.quadraticCurveTo(-2, -26 + bob, 2, -24 + bob);
    ctx.stroke();
  };

  SC.draw.hatchetfish = function (ctx, t, mood) {
    var wag = Math.sin(t * 3.8 + 0.3) * 0.22 * mood;
    var silver = '#a8bec8', silverD = '#5f7d8e', silverL = '#e6f2f5', back = '#3f5a6e', dark = '#1c2833';

    ctx.save();
    ctx.translate(0, -22);
    // Queue fine et fourchue
    ctx.save();
    ctx.translate(-38, 2);
    ctx.rotate(wag);
    ctx.strokeStyle = silverD;
    ctx.lineWidth = 3.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(8, 0);
    ctx.lineTo(-16, 0);
    ctx.stroke();
    ctx.fillStyle = silverD;
    ctx.beginPath();
    ctx.moveTo(-14, 0);
    ctx.lineTo(-30, -11);
    ctx.lineTo(-24, 0);
    ctx.lineTo(-30, 11);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    // Lame dorsale en dents de scie
    ctx.fillStyle = 'rgba(200,230,240,.4)';
    ctx.beginPath();
    ctx.moveTo(-26, -18);
    ctx.lineTo(-8, -30);
    ctx.lineTo(6, -28);
    ctx.lineTo(-4, -22);
    ctx.lineTo(-12, -20);
    ctx.closePath();
    ctx.fill();
    // Corps en lame de hache : dos droit, ventre en carène pointue
    ctx.fillStyle = silver;
    ctx.beginPath();
    ctx.moveTo(-36, -2);
    ctx.quadraticCurveTo(-28, -16, -6, -26);
    ctx.quadraticCurveTo(8, -34, 22, -32);
    ctx.quadraticCurveTo(32, -30, 38, -24);
    ctx.quadraticCurveTo(32, -21, 24, -19);
    ctx.lineTo(20, -10);
    ctx.quadraticCurveTo(10, 4, -4, 16);
    ctx.quadraticCurveTo(-20, 12, -30, 4);
    ctx.quadraticCurveTo(-35, 1, -36, -2);
    ctx.closePath();
    ctx.fill();
    // Dos sombre bleuté
    ctx.fillStyle = back;
    ctx.beginPath();
    ctx.moveTo(-34, -3);
    ctx.quadraticCurveTo(-27, -16, -6, -25);
    ctx.quadraticCurveTo(8, -33, 22, -31);
    ctx.quadraticCurveTo(32, -29, 37, -24);
    ctx.quadraticCurveTo(26, -23, 18, -20);
    ctx.quadraticCurveTo(2, -16, -16, -8);
    ctx.quadraticCurveTo(-26, -4, -34, -3);
    ctx.closePath();
    ctx.fill();
    // Reflet argenté sur le flanc en lame
    ctx.fillStyle = silverL;
    ctx.beginPath();
    ctx.moveTo(-28, -1);
    ctx.quadraticCurveTo(-8, -10, 18, -16);
    ctx.quadraticCurveTo(10, -4, -2, 10);
    ctx.quadraticCurveTo(-18, 6, -28, -1);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -14, -2, 14, 3.4, 'rgba(255,255,255,.45)', 0.2);
    // Grand œil orienté vers le haut
    ell(ctx, 16, -25, 7, 7, '#f2ead8');
    ell(ctx, 17, -26, 3.8, 4, '#16202c');
    ell(ctx, 15.6, -28, 1.4, 1.4, '#fff');
    // Bouche relevée et fendue
    ctx.strokeStyle = dark;
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(38, -24);
    ctx.quadraticCurveTo(32, -20, 24, -20);
    ctx.stroke();
    // Aileron pectoral transparent
    ctx.fillStyle = 'rgba(200,230,240,.4)';
    ctx.beginPath();
    ctx.moveTo(6, -12);
    ctx.lineTo(-4, 2);
    ctx.lineTo(10, -4);
    ctx.closePath();
    ctx.fill();
    // Photophores alignés sur la carène du ventre
    var pts = [[-26, 0], [-17, 7], [-7, 12], [3, 11], [11, 4], [17, -6], [-32, -6]];
    for (var i = 0; i < pts.length; i++) {
      var p = 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t * 2.6 + i * 0.8));
      ell(ctx, pts[i][0], pts[i][1], 2.4, 2.4, 'rgba(130,247,225,' + (p * 0.85).toFixed(2) + ')');
      ell(ctx, pts[i][0] - 0.4, pts[i][1] - 0.4, 1, 1, '#f2fffc');
    }
    ctx.restore();
  };
  SC.draw.lanternfish = function (ctx, t, mood) {
    var wag = Math.sin(t * 4.4 + 0.4) * 0.22 * mood;
    var silver = '#9fb8c8', silverD = '#6f8a9e', silverL = '#dfeef4', dark = '#263a4a';
    var pulse = 0.5 + 0.5 * Math.sin(t * 3.2);

    // Petits poissons du banc autour
    var mates = [[-34, -38, 0.7, 0.2], [-26, -12, 0.6, 1.4], [22, -44, 0.55, 2.3], [-42, -24, 0.5, 3.1]];
    for (var m = 0; m < mates.length; m++) {
      var mt = mates[m];
      var mx = mt[0] + Math.sin(t * 1.6 + mt[3]) * 4;
      var my = mt[1] + Math.cos(t * 1.3 + mt[3]) * 3;
      ell(ctx, mx, my, 11 * mt[2], 5.4 * mt[2], 'rgba(143,170,190,.65)');
      ell(ctx, mx + 1, my, 8 * mt[2], 3 * mt[2], 'rgba(200,230,240,.55)');
      ctx.fillStyle = 'rgba(111,138,158,.65)';
      ctx.beginPath();
      ctx.moveTo(mx - 9 * mt[2], my);
      ctx.lineTo(mx - 17 * mt[2], my - 4.4 * mt[2]);
      ctx.lineTo(mx - 17 * mt[2], my + 4.4 * mt[2]);
      ctx.closePath();
      ctx.fill();
      ell(ctx, mx + 4 * mt[2], my - 1, 1.6 * mt[2], 1.6 * mt[2], 'rgba(160,247,232,' + (0.4 + pulse * 0.5).toFixed(2) + ')');
      ell(ctx, mx - 2 * mt[2], my + 3 * mt[2], 1.2 * mt[2], 1.2 * mt[2], 'rgba(160,247,232,.6)');
    }

    // Queue
    ctx.save();
    ctx.translate(-21, -24);
    ctx.rotate(wag);
    ell(ctx, -7, 0, 8, 6.4, silverD, 0.1);
    ctx.restore();
    // Nageoires
    ell(ctx, 0, -38, 8, 4.4, 'rgba(180,215,230,.5)', -0.2);
    ell(ctx, 4, -11, 7, 4, 'rgba(180,215,230,.45)', 0.4);

    // Corps argente
    ell(ctx, 0, -24, 21, 11, silver);
    ell(ctx, 0, -21, 17, 6, silverL);
    ell(ctx, -1, -28, 16, 5.4, silverD);
    // Tete et grand oeil
    ell(ctx, 15, -25, 10, 9, silver);
    ell(ctx, 18, -26, 5.4, 5.4, '#f2ead8');
    ell(ctx, 19, -26, 2.8, 3, '#16202c');
    ell(ctx, 18, -27.4, 1, 1, '#fff');
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(21, -21);
    ctx.quadraticCurveTo(24, -20, 25, -22);
    ctx.stroke();
    // Photophores alignes
    var pts = [[-14, -20], [-8, -18], [-2, -18], [4, -19], [-10, -26]];
    for (var i = 0; i < pts.length; i++) {
      var p = 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(t * 3.4 + i * 0.9));
      ell(ctx, pts[i][0], pts[i][1], 2.2, 2.2, 'rgba(140,247,235,' + (p * 0.9).toFixed(2) + ')');
      ell(ctx, pts[i][0] - 0.5, pts[i][1] - 0.5, 0.9, 0.9, '#fbfffe');
    }
    // Reflet
    ell(ctx, -5, -30, 10, 1.6, 'rgba(255,255,255,.4)', -0.05);
  };
})(window.SC);
