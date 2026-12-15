(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.frilledshark = function (ctx, t, mood) {
    var wig = Math.sin(t * 2.2 + 0.2) * 0.08 * mood;
    var fin = Math.sin(t * 2.8) * 0.1 * mood;
    var brown = '#5f4a42', brownD = '#46342e', brownL = '#8a6f60', frill = '#d96a5a', belly = '#c9b8a8';

    ctx.save();
    ctx.rotate(wig * 0.4);
    // Long corps serpentin
    ctx.strokeStyle = brownD;
    ctx.lineWidth = 20;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-72, -30);
    ctx.bezierCurveTo(-48, -10, -26, -40, 0, -28);
    ctx.bezierCurveTo(14, -22, 22, -26, 30, -26);
    ctx.stroke();
    ctx.strokeStyle = brown;
    ctx.lineWidth = 15;
    ctx.beginPath();
    ctx.moveTo(-72, -31);
    ctx.bezierCurveTo(-48, -11, -26, -41, 0, -29);
    ctx.bezierCurveTo(14, -23, 22, -27, 30, -27);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(190,160,140,.35)';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-70, -32);
    ctx.bezierCurveTo(-46, -13, -24, -42, 2, -31);
    ctx.stroke();
    // Queue
    ell(ctx, -76, -30, 9, 10, brownD, 0.3);
    ell(ctx, -82, -34, 6, 8, brown, 0.4);
    ctx.restore();

    // Longue nageoire dorsale basse
    ctx.fillStyle = brownD;
    ctx.beginPath();
    ctx.moveTo(-46, -40);
    ctx.quadraticCurveTo(-32, -50, -18, -40);
    ctx.quadraticCurveTo(-10, -44, 0, -38);
    ctx.quadraticCurveTo(-20, -34, -46, -40);
    ctx.closePath();
    ctx.fill();
    ell(ctx, 0, -24, 12, 6, brownD, 0.4 + fin);

    // Tete arrondie
    var hx = 28, hy = -27;
    ell(ctx, hx, hy, 20, 15, brown);
    ell(ctx, hx + 4, hy + 3, 15, 10, brownL);
    ell(ctx, hx + 16, hy + 5, 9, 6, belly);
    ell(ctx, hx + 22, hy + 4, 2.6, 2, '#2f2220');
    // Grand oeil
    ell(ctx, hx + 6, hy - 4, 5.2, 5.4, '#f2ead8');
    ell(ctx, hx + 6.6, hy - 4, 2.8, 3.2, '#1f1824');
    ell(ctx, hx + 5.4, hy - 5.4, 1, 1, '#fff');
    // Bouche et petites dents
    ctx.strokeStyle = '#2f2220';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx + 8, hy + 7);
    ctx.quadraticCurveTo(hx + 16, hy + 11, hx + 24, hy + 5);
    ctx.stroke();
    for (var d = 0; d < 4; d++) {
      ell(ctx, hx + 12 + d * 3, hy + 8.6, 1.2, 2, '#f2ead8');
    }

    // Branchies frangees
    for (var f = 0; f < 3; f++) {
      var fx = hx - 12 - f * 7;
      var fy = hy + f * 1.5;
      for (var k = 0; k < 4; k++) {
        var len = 12 + k * 3 + Math.sin(t * 3 + f + k) * 1.6;
        ctx.strokeStyle = k % 2 ? frill : '#b84a42';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(fx, fy - 3 + k * 2);
        ctx.quadraticCurveTo(fx - len * 0.5, fy + 2 + k * 3, fx - len, fy + 6 + k * 3.4);
        ctx.stroke();
      }
      ell(ctx, fx, fy, 2.4, 4, '#8a3a34');
    }
    // Petites taches
    ell(ctx, -34, -26, 3, 2.2, brownD, 0.2);
    ell(ctx, -18, -24, 2.6, 2, brownD, 0.3);
    ell(ctx, -50, -22, 2.4, 1.8, brownD, 0.2);
  };

  SC.draw.oarfish = function (ctx, t, mood) {
    var wave = Math.sin(t * 1.8) * 6 * mood;
    var silver = '#b8d0dc', silverD = '#8fa8b8', silverL = '#e8f4f8', red = '#e85a4a', redD = '#b83a34', dark = '#1f2a38';

    ctx.save();
    // Corps ruban ondule
    var pts = [];
    for (var i = 0; i <= 12; i++) {
      var k = i / 12;
      var x = -82 + k * 148;
      var y = -18 - Math.sin(k * Math.PI * 1.5 + t * 1.8) * (6 + k * 4);
      pts.push({ x: x, y: y });
    }
    ctx.strokeStyle = silverD;
    ctx.lineWidth = 18;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (var j = 1; j < pts.length - 1; j++) {
      var mx = (pts[j].x + pts[j + 1].x) / 2;
      var my = (pts[j].y + pts[j + 1].y) / 2;
      ctx.quadraticCurveTo(pts[j].x, pts[j].y, mx, my);
    }
    ctx.lineTo(pts[12].x, pts[12].y);
    ctx.stroke();
    ctx.strokeStyle = silver;
    ctx.lineWidth = 13;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y - 1);
    for (var j2 = 1; j2 < pts.length - 1; j2++) {
      var mx2 = (pts[j2].x + pts[j2 + 1].x) / 2;
      var my2 = (pts[j2].y + pts[j2 + 1].y) / 2;
      ctx.quadraticCurveTo(pts[j2].x, pts[j2].y - 1, mx2, my2 - 1);
    }
    ctx.lineTo(pts[12].x, pts[12].y - 1);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.45)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y - 3);
    for (var j3 = 1; j3 < pts.length - 1; j3++) {
      ctx.quadraticCurveTo(pts[j3].x, pts[j3].y - 4, pts[j3 + 1].x, pts[j3 + 1].y - 3);
    }
    ctx.stroke();
    // Taches sombres sur le ruban
    for (var sp = 1; sp < 9; sp += 2) {
      var p = pts[sp];
      ell(ctx, p.x, p.y, 2.6, 2, silverD, 0.2);
      ell(ctx, p.x - 4, p.y + 2, 2, 1.6, silverD, 0.2);
    }
    // Crete rouge sur la tete et le dos
    ctx.strokeStyle = red;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    for (var r = 0; r < 8; r++) {
      var k2 = r / 8;
      var rx = 44 + k2 * 28;
      var ry = -18 - Math.sin(1.1 * 1.5 + t * 1.8) * 5;
      ctx.beginPath();
      ctx.moveTo(rx, ry - 5);
      ctx.quadraticCurveTo(rx + 6, ry - 20 - (r % 2) * 5, rx + 16, ry - 16 - (r % 3) * 4);
      ctx.stroke();
      ell(ctx, rx + 16, ry - 16 - (r % 3) * 4, 2.4, 2, redD);
    }
    // Longue nageoire dorsale rouge le long du dos
    ctx.strokeStyle = red;
    ctx.lineWidth = 4;
    for (var d = 0; d < 8; d++) {
      var kd = d / 9;
      var xd = -70 + kd * 110;
      var yd = -18 - Math.sin((xd + 82) / 148 * Math.PI * 1.5 + t * 1.8) * (6 + kd * 4) - 8;
      ctx.beginPath();
      ctx.moveTo(xd, yd + 2);
      ctx.lineTo(xd - 3, yd - 10);
      ctx.stroke();
      ell(ctx, xd - 3, yd - 11, 1.8, 1.6, redD);
    }

    // Tete
    var hx = 68, hy = -22 - Math.sin(Math.PI * 1.5 + t * 1.8) * 6;
    ell(ctx, hx, hy, 18, 13, silver);
    ell(ctx, hx + 3, hy + 2, 13, 9, silverL);
    ell(ctx, hx + 15, hy + 2, 6, 5, silverD);
    // Grand oeil
    ell(ctx, hx + 5, hy - 3, 5.4, 5.6, '#f2ead8');
    ell(ctx, hx + 5.8, hy - 3, 3, 3.2, '#16202c');
    ell(ctx, hx + 4.6, hy - 4.4, 1, 1, '#fff');
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(hx + 12, hy + 6);
    ctx.quadraticCurveTo(hx + 18, hy + 8, hx + 22, hy + 3);
    ctx.stroke();
    // Petites nageoires pectorales translucides
    ell(ctx, 44, hy + 12, 10, 4, 'rgba(200,235,245,.55)', 0.5);
    ctx.restore();
  };

  SC.draw.chimaera = function (ctx, t, mood) {
    var wag = Math.sin(t * 3.0 + 0.2) * 0.16 * mood;
    var flap = Math.sin(t * 2.2) * 0.16 * mood;
    var grey = '#8a9aa8', greyD = '#6f7f8e', greyL = '#c0ccd6', belly = '#e8f0f5', dark = '#2f3a48', green = '#8fd86a';

    // Longue queue effilee
    ctx.save();
    ctx.translate(-30, -26);
    ctx.rotate(wag);
    ctx.strokeStyle = greyD;
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-26, -2, -54, 4);
    ctx.stroke();
    ctx.strokeStyle = grey;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, -1);
    ctx.quadraticCurveTo(-26, -3, -52, 3);
    ctx.stroke();
    ctx.restore();

    // Grandes nageoires pectorales en ailes
    ctx.save();
    ctx.translate(2, -24);
    ctx.rotate(-0.1 + flap);
    ell(ctx, 18, 14, 25, 11, greyD, 0.35);
    ell(ctx, 20, 12, 18, 6, grey, 0.35);
    ctx.restore();
    ctx.save();
    ctx.translate(-6, -30);
    ctx.rotate(0.1 - flap);
    ell(ctx, -14, -16, 20, 9, grey, -0.35);
    ctx.restore();
    // Dorsale
    ell(ctx, -6, -40, 13, 6, greyD, -0.15);

    // Corps lisse
    ell(ctx, 0, -26, 28, 16, grey);
    ell(ctx, 0, -21, 22, 10, belly);
    ell(ctx, -2, -34, 20, 8, greyL);
    // Ligne laterale claire
    ctx.strokeStyle = 'rgba(240,250,255,.55)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-18, -25);
    ctx.quadraticCurveTo(0, -29, 16, -26);
    ctx.stroke();
    // Taches
    ell(ctx, -12, -31, 2.6, 1.8, greyD, 0.2);
    ell(ctx, 2, -22, 2.2, 1.6, greyD, 0.1);

    // Tete arrondie et gros yeux verts
    var hx = 24, hy = -26;
    ell(ctx, hx, hy, 15, 13, grey);
    ell(ctx, hx + 4, hy + 3, 10, 8, greyL);
    ell(ctx, hx + 15, hy + 2, 4.4, 3.4, greyD);
    ell(ctx, hx + 6, hy - 4, 5.2, 5.4, '#f2f4f0');
    ell(ctx, hx + 6.8, hy - 4, 3, 3.2, green);
    ell(ctx, hx + 5.8, hy - 5.2, 1, 1, '#fff');
    ell(ctx, hx + 2, hy + 3, 4, 2.4, 'rgba(210,150,170,.22)');
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx + 8, hy + 7);
    ctx.quadraticCurveTo(hx + 13, hy + 9, hx + 17, hy + 5);
    ctx.stroke();
  };

  SC.draw.giantsquid = function (ctx, t, mood) {
    var sway = Math.sin(t * 1.4) * 0.06 * mood;
    var arms = Math.sin(t * 1.8) * 0.14 * mood;
    var red = '#a84a5a', redD = '#7f3444', redL = '#d97a8a', dark = '#2f1824', cyan = '#8ff7e8';

    ctx.save();
    ctx.translate(0, -10);
    ctx.rotate(sway);

    // Manteau allonge a gauche avec nageoires
    ctx.beginPath();
    ctx.moveTo(-6, -38);
    ctx.quadraticCurveTo(-44, -46, -74, -32);
    ctx.quadraticCurveTo(-80, -28, -72, -24);
    ctx.quadraticCurveTo(-42, -18, -6, -26);
    ctx.closePath();
    ctx.fillStyle = redD;
    ctx.fill();
    ell(ctx, -40, -34, 30, 8, red, -0.05);
    ell(ctx, -22, -36, 18, 4, 'rgba(240,180,190,.3)', -0.1);
    // Nageoires du bout
    ell(ctx, -72, -36, 13, 7, redD, -0.3);
    ell(ctx, -74, -26, 13, 7, redD, 0.3);
    // Taches lumineuses
    ell(ctx, -58, -32, 2.4, 2.4, 'rgba(140,247,232,.75)');
    ell(ctx, -46, -29, 2, 2, 'rgba(140,247,232,.6)');
    ell(ctx, -30, -35, 2.2, 2.2, 'rgba(140,247,232,.65)');

    // Tete et yeux immenses
    ell(ctx, 4, -32, 19, 16, red);
    ell(ctx, 6, -29, 14, 12, redL);
    ell(ctx, 12, -34, 7.4, 7.6, '#f2ead8');
    ell(ctx, 13, -34, 4, 4.4, '#1f2a3a');
    ell(ctx, 11.6, -35.6, 1.2, 1.2, '#fff');
    ell(ctx, 6, -24, 4, 2.4, 'rgba(255,180,190,.3)');

    // Bras et longs tentacules
    for (var i = -2; i <= 2; i++) {
      var a = i * 0.34 + arms * (i % 2 ? 1 : -0.6);
      var len = 38 + (2 - Math.abs(i)) * 8;
      var ex = 22 + Math.cos(a) * len;
      var ey = -30 + Math.sin(a) * len;
      ctx.strokeStyle = i % 2 ? red : redD;
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(18, -30);
      ctx.quadraticCurveTo(22 + Math.cos(a) * len * 0.5, -30 + Math.sin(a) * len * 0.3 - 8, ex, ey);
      ctx.stroke();
      ell(ctx, ex, ey, 3.2, 3.2, cyan);
    }
    // Deux longs tentacules de peche
    for (var tt = -1; tt <= 1; tt += 2) {
      ctx.strokeStyle = redL;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(20, -26);
      ctx.bezierCurveTo(44, -22 + tt * 16, 58, -40 + tt * 24 + Math.sin(t * 2 + tt) * 6, 80 + arms * 20, -24 + tt * 30);
      ctx.stroke();
      ell(ctx, 80 + arms * 20, -24 + tt * 30, 6, 5, redL);
      ell(ctx, 80 + arms * 20, -24 + tt * 30, 2.6, 2.4, cyan);
    }
    ctx.restore();
  };

  SC.draw.goblinshark = function (ctx, t, mood) {
    var wag = Math.sin(t * 3.0 + 0.2) * 0.16 * mood;
    var jaw = Math.sin(t * 2.0) * 0.08 * mood;
    var pink = '#c98692', pinkD = '#a86472', pinkL = '#e8b0b8', belly = '#f2d8dc', dark = '#2f2430';

    // Longue queue
    ctx.save();
    ctx.translate(-40, -28);
    ctx.rotate(wag);
    ctx.fillStyle = pinkD;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-20, -24, -38, -22);
    ctx.quadraticCurveTo(-26, -4, -30, 4);
    ctx.quadraticCurveTo(-18, 22, -36, 26);
    ctx.quadraticCurveTo(-16, 14, 0, 0);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -15, -3, 12, 3.6, pink, 0.45);
    ctx.restore();

    // Ailerons
    ctx.fillStyle = pinkD;
    ctx.beginPath();
    ctx.moveTo(-8, -44);
    ctx.quadraticCurveTo(2, -64, 16, -44);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -4, -20, 16, 5, pink, 0.44 + Math.sin(t * 2.4) * 0.06);
    ell(ctx, 4, -14, 12, 4, pinkD, 0.35);

    // Corps
    ell(ctx, -2, -28, 39, 17, pink);
    ell(ctx, -2, -23, 32, 10, belly);
    ell(ctx, -6, -36, 29, 9, pinkL);
    // Branchies
    ctx.strokeStyle = 'rgba(90,50,66,.45)';
    ctx.lineWidth = 2;
    for (var i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(2 + i * 4, -36);
      ctx.quadraticCurveTo(5 + i * 4, -28, 2 + i * 4, -20);
      ctx.stroke();
    }

    // Tete et long museau plat
    var hx = 32, hy = -28;
    ell(ctx, hx, hy, 16, 13, pink);
    ell(ctx, hx + 3, hy + 3, 11, 9, pinkL);
    // Long rostre
    ctx.fillStyle = pinkL;
    ctx.beginPath();
    ctx.moveTo(hx + 8, hy - 8);
    ctx.lineTo(hx + 58, hy + 2);
    ctx.quadraticCurveTo(hx + 52, hy + 7, hx + 8, hy + 3);
    ctx.closePath();
    ctx.fill();
    ell(ctx, hx + 44, hy, 11, 1.8, 'rgba(255,240,242,.5)', 0.1);
    // Narines
    ell(ctx, hx + 54, hy + 1, 1.4, 1.2, dark);
    // Petit oeil
    ell(ctx, hx + 6, hy - 6, 3, 3.2, '#f2ead8');
    ell(ctx, hx + 6.4, hy - 6, 1.6, 1.8, dark);
    ell(ctx, hx + 5.6, hy - 6.8, 0.7, 0.7, '#fff');
    // Machoire inferieure qui depasse avec petits crocs
    ctx.save();
    ctx.translate(hx + 10, hy + 8);
    ctx.rotate(jaw);
    ell(ctx, 8, 2, 13, 5, pinkD, 0.05);
    for (var d = 0; d < 4; d++) {
      ell(ctx, 6 + d * 4.4, -1, 1.6, 3.2, '#f2ead8', 0.05);
    }
    ctx.restore();
    ell(ctx, hx + 2, hy + 5, 4, 2.4, 'rgba(220,150,170,.25)');
  };
})(window.SC);
