(function (SC) {
  'use strict';
  var ell = SC.ell, line = SC.line, eye = SC.eye;

  SC.draw.dragoncristal = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.0) * 1.4 * mood;
    var flap = Math.sin(t * 8) * 0.3;
    var glint = 0.55 + 0.45 * Math.sin(t * 2.8);
    var ice = '#a8e4f7', iceL = '#e8fbff', iceD = '#6fbcda', violet = '#c9b0f7', deep = '#4a8aa8', dark = '#2f3f5a';

    ctx.save();
    ctx.translate(0, -36 + bob);
    SC.draw.glow(ctx, 0, 0, 54 * glint, '#a8e4ff', 0.28);
    // Ailes cristallines
    var drawWing = function (side) {
      ctx.save();
      ctx.scale(side, 1);
      ctx.rotate(flap * 0.35);
      ctx.beginPath();
      ctx.moveTo(4, -5);
      ctx.lineTo(22, -34);
      ctx.lineTo(34, -22);
      ctx.lineTo(46, -28);
      ctx.lineTo(40, -8);
      ctx.lineTo(48, 2);
      ctx.lineTo(32, 4);
      ctx.lineTo(28, 18);
      ctx.lineTo(14, 8);
      ctx.lineTo(4, 10);
      ctx.closePath();
      ctx.fillStyle = 'rgba(168,228,247,.62)';
      ctx.fill();
      ctx.strokeStyle = iceL;
      ctx.lineWidth = 1.8;
      ctx.stroke();
      // Facettes
      ctx.strokeStyle = 'rgba(255,255,255,.6)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(6, -2);
      ctx.lineTo(22, -34);
      ctx.lineTo(22, 4);
      ctx.lineTo(34, -22);
      ctx.moveTo(22, 4);
      ctx.lineTo(46, -28);
      ctx.moveTo(22, 4);
      ctx.lineTo(40, -8);
      ctx.moveTo(6, 4);
      ctx.lineTo(28, 18);
      ctx.stroke();
      ell(ctx, 22, -12, 8, 4.4, 'rgba(255,255,255,.45)', -0.4);
      ell(ctx, 30, -4, 7, 4, 'rgba(201,176,247,.45)', 0.3);
      ctx.restore();
    };
    drawWing(-1);
    drawWing(1);

    // Longue queue cristalline
    ctx.strokeStyle = iceD;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-12, 16);
    ctx.bezierCurveTo(-28, 28, -40, 12 + Math.sin(t * 2.2) * 4, -52, 22);
    ctx.stroke();
    ctx.strokeStyle = ice;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-12, 15);
    ctx.bezierCurveTo(-28, 27, -40, 11 + Math.sin(t * 2.2) * 4, -51, 21);
    ctx.stroke();
    // Pointe de queue en eventail de cristal
    for (var q = 0; q < 3; q++) {
      var qa = -0.5 + q * 0.5;
      ell(ctx, -54 + Math.cos(qa) * 7, 21 + Math.sin(qa) * 7, 8, 3.4, q % 2 ? iceL : violet, qa);
    }

    // Corps fin
    ell(ctx, 0, 6, 17, 19, iceD);
    ell(ctx, 0, 8, 12, 14, ice);
    ell(ctx, 0, 12, 7, 8, iceL);
    // Ecailles cristal
    for (var s = 0; s < 4; s++) {
      ell(ctx, -4 + (s % 2) * 8, 2 + Math.floor(s / 2) * 9, 4, 3, 'rgba(255,255,255,.5)', 0.3);
    }
    // Petites pattes
    ell(ctx, -9, 22, 5, 4, iceD);
    ell(ctx, 9, 22, 5, 4, iceD);

    // Cou et tete
    var hx = 6, hy = -22;
    ell(ctx, hx, hy, 16, 14, ice);
    ell(ctx, hx + 3, hy + 4, 11, 9, iceL);
    ell(ctx, hx + 13, hy + 5, 8, 6, iceL);
    ell(ctx, hx + 19, hy + 4, 2, 1.6, dark);
    // Cornes en cristal
    ctx.fillStyle = violet;
    ctx.beginPath();
    ctx.moveTo(hx - 8, hy - 8);
    ctx.lineTo(hx - 16, hy - 26);
    ctx.lineTo(hx - 4, hy - 12);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = iceD;
    ctx.beginPath();
    ctx.moveTo(hx + 4, hy - 10);
    ctx.lineTo(hx + 12, hy - 26);
    ctx.lineTo(hx + 12, hy - 8);
    ctx.closePath();
    ctx.fill();
    // Petites pointes le long du cou
    for (var c = 0; c < 3; c++) {
      ell(ctx, -2 - c * 3, -14 + c * 6, 4.4, 2.4, violet, -0.6);
    }
    // Grands yeux
    ell(ctx, hx - 5, hy - 2, 5, 5.4, '#f2fbff');
    ell(ctx, hx + 7, hy - 2, 5, 5.4, '#f2fbff');
    ell(ctx, hx - 4.4, hy - 2, 2.8, 3.2, deep);
    ell(ctx, hx + 7.6, hy - 2, 2.8, 3.2, deep);
    ell(ctx, hx - 5.2, hy - 3.4, 1, 1, '#fff');
    ell(ctx, hx + 6.8, hy - 3.4, 1, 1, '#fff');
    ctx.strokeStyle = '#3a6a8a';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(hx + 2, hy + 6, 4, 0.25, Math.PI - 0.25);
    ctx.stroke();
    // Souffle scintillant
    for (var g = 0; g < 4; g++) {
      var gk = ((t * 0.6 + g * 0.25) % 1);
      ell(ctx, hx + 24 + gk * 26, hy + 4 + Math.sin(gk * 6 + g) * 5, 2.6 * (1 - gk * 0.5), 2.6 * (1 - gk * 0.5), 'rgba(200,240,255,' + (0.75 * (1 - gk)).toFixed(2) + ')');
    }
    ctx.restore();
  };

  SC.draw.dragonfloral = function (ctx, t, mood) {
    var bob = Math.sin(t * 2.2) * 1.4 * mood;
    var flap = Math.sin(t * 8) * 0.28;
    var green = '#8fc86a', greenD = '#6a9e48', greenL = '#c0e898', pink = '#f2a0c8', pinkL = '#fbd0e4', yellow = '#ffe08a', dark = '#2f4222';

    ctx.save();
    ctx.translate(0, -32 + bob);
    // Ailes en pétales
    var drawWing = function (side) {
      ctx.save();
      ctx.scale(side, 1);
      ctx.rotate(flap * 0.35);
      for (var p = 0; p < 3; p++) {
        var a = -0.9 + p * 0.42;
        ctx.save();
        ctx.translate(4, -4);
        ctx.rotate(a);
        ell(ctx, 22, 0, 22, 8, p % 2 ? pink : pinkL, 0);
        ell(ctx, 26, -2, 13, 3.4, 'rgba(255,255,255,.4)', 0);
        ell(ctx, 8, 0, 5, 4, greenD, 0);
        ctx.restore();
      }
      // Petites feuilles entre les petales
      ell(ctx, 16, 8, 11, 5, green, 0.5);
      ctx.restore();
    };
    drawWing(-1);
    drawWing(1);

    // Queue en vrille avec fleur
    ctx.strokeStyle = greenD;
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-12, 12);
    ctx.bezierCurveTo(-28, 18, -36, 2 + Math.sin(t * 2.4) * 4, -46, 8);
    ctx.stroke();
    ctx.strokeStyle = green;
    ctx.lineWidth = 4.4;
    ctx.beginPath();
    ctx.moveTo(-12, 11);
    ctx.bezierCurveTo(-28, 17, -36, 1 + Math.sin(t * 2.4) * 4, -45, 7);
    ctx.stroke();
    for (var f = 0; f < 5; f++) {
      var a = f * Math.PI * 2 / 5;
      ell(ctx, -47 + Math.cos(a) * 5, 8 + Math.sin(a) * 4, 5, 3.4, f % 2 ? pink : pinkL, a);
    }
    ell(ctx, -47, 8, 2.6, 2.6, yellow);

    // Corps rond
    ell(ctx, 0, 4, 19, 18, green);
    ell(ctx, 0, 8, 14, 12, greenL);
    ell(ctx, -3, -6, 13, 7, '#a8d878', -0.15);
    // Petites feuilles sur le dos
    ell(ctx, -8, -10, 8, 4, greenD, -0.5);
    ell(ctx, -2, -14, 7, 3.4, greenL, -0.2);
    // Petites pattes
    ell(ctx, -9, 20, 5, 4, greenD);
    ell(ctx, 9, 20, 5, 4, greenD);
    // Tete
    var hx = 4, hy = -20;
    ell(ctx, hx, hy, 16, 14, green);
    ell(ctx, hx + 3, hy + 4, 10, 8, greenL);
    ell(ctx, hx + 11, hy + 6, 8, 6, greenL);
    ell(ctx, hx + 17, hy + 5, 2, 1.6, dark);
    // Couronne de fleurs
    for (var c = 0; c < 5; c++) {
      var ca = -2.6 + c * 0.55;
      var cx = hx + Math.cos(ca) * 15;
      var cy = hy + Math.sin(ca) * 12;
      for (var pp = 0; pp < 5; pp++) {
        var pa = pp * Math.PI * 2 / 5 + c;
        ell(ctx, cx + Math.cos(pa) * 3.4, cy + Math.sin(pa) * 3.4, 3, 2.2, c % 2 ? pink : pinkL, pa);
      }
      ell(ctx, cx, cy, 1.8, 1.8, yellow);
    }
    // Petites cornes-bourgeons
    ell(ctx, hx - 8, hy - 10, 3, 6, greenD, -0.4);
    ell(ctx, hx - 8, hy - 14, 3.4, 3.4, pink, 0);
    ell(ctx, hx + 8, hy - 11, 3, 6, greenD, 0.4);
    ell(ctx, hx + 8, hy - 15, 3.4, 3.4, pink, 0);
    // Grands yeux
    ell(ctx, hx - 5, hy - 2, 5, 5.4, '#fffdf6');
    ell(ctx, hx + 7, hy - 2, 5, 5.4, '#fffdf6');
    ell(ctx, hx - 4.4, hy - 2, 2.8, 3.2, '#2f4222');
    ell(ctx, hx + 7.6, hy - 2, 2.8, 3.2, '#2f4222');
    ell(ctx, hx - 5.2, hy - 3.4, 1, 1, '#fff');
    ell(ctx, hx + 6.8, hy - 3.4, 1, 1, '#fff');
    ctx.strokeStyle = '#3f5a2a';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(hx + 2, hy + 6, 4, 0.25, Math.PI - 0.25);
    ctx.stroke();
    // Petits petales qui s'envolent
    for (var pt = 0; pt < 5; pt++) {
      var k = ((t * 0.45 + pt * 0.2) % 1);
      ell(ctx, 18 + k * 26, -8 - Math.sin(k * 4 + pt) * 14 + k * 22, 3.4 * (1 - k * 0.4), 2.4 * (1 - k * 0.4), pt % 2 ? 'rgba(242,160,200,.75)' : 'rgba(251,208,228,.75)', k * 3 + pt);
    }
    ctx.restore();
  };

  SC.draw.licorne = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.8) * 1.2 * mood;
    var step = Math.sin(t * 3.4) * 0.12 * mood;
    var glowP = 0.65 + 0.35 * Math.sin(t * 2.0);
    var white = '#f7f4ff', whiteD = '#d8d0f0', whiteL = '#ffffff', gold = '#ffe08a', goldD = '#d9b44a', pink = '#f2b0d8', mint = '#a8f0dc', lav = '#c4b0f0', dark = '#3a3360', hooves = '#d9b44a';

    ctx.save();
    ctx.translate(0, -36 + bob);
    SC.draw.glow(ctx, 0, -16, 56 * glowP, '#ffe8b8', 0.2);
    // Queue arc-en-ciel
    ctx.save();
    ctx.translate(-28, 8);
    ctx.rotate(0.2 + Math.sin(t * 2.0) * 0.1);
    var tcols = [pink, lav, mint, gold];
    for (var i = 0; i < 4; i++) {
      ctx.strokeStyle = tcols[i];
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, i * 2);
      ctx.bezierCurveTo(-14, i * 3 + 4, -22, 18 + i * 2, -18 + Math.sin(t * 2 + i) * 3, 34 + i * 3);
      ctx.stroke();
    }
    ctx.restore();

    // Corps
    ell(ctx, 0, 4, 29, 16, white);
    ell(ctx, 0, 8, 22, 10, whiteD);
    ell(ctx, -4, -4, 22, 8, whiteL, 0.03);
    // Etoiles sur la croupe
    var stars = [[-16, -2, 0.8], [-6, -8, 0.6], [-22, 6, 0.6]];
    for (var s = 0; s < stars.length; s++) {
      var st = stars[s];
      ell(ctx, st[0], st[1], 3 * st[2], 3 * st[2], 'rgba(255,232,154,.85)');
    }
    // Pattes
    ctx.strokeStyle = white;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    var sw1 = step * 12, sw2 = -step * 12;
    ctx.beginPath();
    ctx.moveTo(-18, 12);
    ctx.lineTo(-22 + sw1, 28);
    ctx.moveTo(-8, 16);
    ctx.lineTo(-7 + sw2, 30);
    ctx.moveTo(12, 16);
    ctx.lineTo(15 + sw1, 30);
    ctx.moveTo(20, 10);
    ctx.lineTo(25 + sw2, 27);
    ctx.stroke();
    ctx.strokeStyle = hooves;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-22 + sw1, 28);
    ctx.lineTo(-23 + sw1, 31);
    ctx.moveTo(-7 + sw2, 30);
    ctx.lineTo(-7 + sw2, 33);
    ctx.moveTo(15 + sw1, 30);
    ctx.lineTo(16 + sw1, 33);
    ctx.moveTo(25 + sw2, 27);
    ctx.lineTo(27 + sw2, 30);
    ctx.stroke();

    // Cou
    ctx.fillStyle = white;
    ctx.beginPath();
    ctx.moveTo(16, 0);
    ctx.quadraticCurveTo(24, -16, 26, -28);
    ctx.lineTo(40, -26);
    ctx.quadraticCurveTo(36, -12, 30, 6);
    ctx.closePath();
    ctx.fill();
    ell(ctx, 24, -6, 7, 11, whiteD, 0.3);

    // Criniere arc-en-ciel derriere la tete, le long de l'encolure
    var mcols = [pink, lav, mint, gold];
    for (var m = 0; m < 7; m++) {
      var k = m / 6;
      var mx = 12 + k * 14 + Math.sin(t * 2.4 + m) * 1.6;
      var my = -2 - k * 28;
      ell(ctx, mx, my, 7.8, 4.2, mcols[m % 4], -0.75 + Math.sin(t * 2.4 + m) * 0.08);
    }

    // Tete
    var hx = 35, hy = -28;
    ell(ctx, hx, hy, 15, 10, white, -0.18);
    ell(ctx, hx + 6, hy + 3, 10, 7, whiteL, -0.18);
    ell(ctx, hx + 15, hy + 5, 4.4, 3.6, whiteD, -0.1);
    ell(ctx, hx - 2, hy - 8, 4, 6.4, white, -0.3);
    ell(ctx, hx - 2, hy - 8, 2.2, 4, pink, -0.3);
    // Oeil
    ell(ctx, hx + 3, hy - 2, 3.8, 4, '#f7f4ec');
    ell(ctx, hx + 3.6, hy - 2, 2.4, 2.6, dark);
    ell(ctx, hx + 3, hy - 3, 0.8, 0.8, '#fff');
    ell(ctx, hx + 8, hy + 6, 3.4, 2, 'rgba(242,176,216,.55)');
    // Corne doree torsadee
    ctx.save();
    ctx.translate(hx + 2, hy - 8);
    ctx.rotate(0.3);
    ctx.fillStyle = gold;
    ctx.beginPath();
    ctx.moveTo(-4, 2);
    ctx.quadraticCurveTo(-2, -16, 2, -30);
    ctx.quadraticCurveTo(6, -14, 5, 2);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = goldD;
    ctx.lineWidth = 1.6;
    for (var r = 0; r < 4; r++) {
      ctx.beginPath();
      ctx.moveTo(-3 + r * 0.4, -2 - r * 6);
      ctx.lineTo(5 - r * 0.4, -5 - r * 6);
      ctx.stroke();
    }
    SC.draw.glow(ctx, 0, -26, 20 * glowP, '#fff0b0', 0.5);
    ell(ctx, 1, -29, 3, 3, '#fffbe0');
    ctx.restore();
    ctx.restore();
  };

  SC.draw.granddragon = function (ctx, t, mood) {
    var coil = Math.sin(t * 1.4) * 6 * mood;
    var wingFlap = Math.sin(t * 3.4) * 0.24;
    var glowP = 0.65 + 0.35 * Math.sin(t * 2.0);
    var teal = '#5fc8c0', tealD = '#3f9a98', tealL = '#a8f0e8', gold = '#ffe08a', goldD = '#d9b04a', pink = '#f2b0d8', cream = '#fff6dc', dark = '#2f4a5a';

    ctx.save();
    ctx.translate(0, -70 + Math.sin(t * 1.2) * 4 * mood);
    SC.draw.glow(ctx, 0, 10, 96 * glowP, '#a8f0e8', 0.22);
    // Grandes ailes celestes
    var drawWing = function (side) {
      ctx.save();
      ctx.scale(side, 1);
      ctx.rotate(wingFlap * 0.4);
      ctx.translate(10, -8);
      var cols = [teal, tealL, gold, pink];
      for (var f = 0; f < 4; f++) {
        var a = -1.0 + f * 0.3;
        ctx.save();
        ctx.rotate(a);
        ell(ctx, 38, 0, 40, 9, f % 2 ? teal : tealD, 0);
        ell(ctx, 36, -2, 30, 3.6, 'rgba(255,255,255,.3)', 0);
        ell(ctx, 72, 0, 9, 6, cols[f], 0);
        SC.draw.glow(ctx, 72, 0, 16, cols[f], 0.3);
        ctx.restore();
      }
      ctx.restore();
    };
    drawWing(-1);
    drawWing(1);

    // Long corps serpentin oriental
    var pts = [];
    for (var i = 0; i <= 10; i++) {
      var k = i / 10;
      var x = -80 + k * 132;
      var y = 14 - Math.sin(k * Math.PI * 1.4 + t * 1.4) * (8 + k * 10) + coil * k;
      pts.push({ x: x, y: y });
    }
    ctx.strokeStyle = tealD;
    ctx.lineWidth = 26;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (var j = 1; j < pts.length - 1; j++) {
      var mx = (pts[j].x + pts[j + 1].x) / 2;
      var my = (pts[j].y + pts[j + 1].y) / 2;
      ctx.quadraticCurveTo(pts[j].x, pts[j].y, mx, my);
    }
    ctx.lineTo(pts[10].x, pts[10].y);
    ctx.stroke();
    ctx.strokeStyle = teal;
    ctx.lineWidth = 19;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y - 1);
    for (var j2 = 1; j2 < pts.length - 1; j2++) {
      var mx2 = (pts[j2].x + pts[j2 + 1].x) / 2;
      var my2 = (pts[j2].y + pts[j2 + 1].y) / 2;
      ctx.quadraticCurveTo(pts[j2].x, pts[j2].y - 1, mx2, my2 - 1);
    }
    ctx.lineTo(pts[10].x, pts[10].y - 1);
    ctx.stroke();
    ctx.strokeStyle = cream;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y + 6);
    for (var j3 = 1; j3 < pts.length - 1; j3++) {
      var mx3 = (pts[j3].x + pts[j3 + 1].x) / 2;
      var my3 = (pts[j3].y + pts[j3 + 1].y) / 2;
      ctx.quadraticCurveTo(pts[j3].x, pts[j3].y + 6, mx3, my3 + 6);
    }
    ctx.lineTo(pts[10].x, pts[10].y + 6);
    ctx.stroke();
    // Ecailles et aileron dore sur le dos
    for (var s = 1; s < 9; s++) {
      var p = pts[s];
      ctx.fillStyle = s % 2 ? gold : goldD;
      ctx.beginPath();
      ctx.moveTo(p.x - 7, p.y - 10);
      ctx.lineTo(p.x, p.y - 24 - Math.sin(s * 1.4) * 4);
      ctx.lineTo(p.x + 7, p.y - 10);
      ctx.closePath();
      ctx.fill();
      ell(ctx, p.x - 2, p.y + 2, 4, 3, 'rgba(255,255,255,.35)', 0.2);
    }
    // Petites pattes avec griffes dores
    for (var lg = 0; lg < 2; lg++) {
      var pk = pts[4 + lg * 2];
      ctx.strokeStyle = tealD;
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(pk.x, pk.y + 8);
      ctx.quadraticCurveTo(pk.x + 6, pk.y + 20, pk.x - 2, pk.y + 28);
      ctx.stroke();
      ell(ctx, pk.x - 2, pk.y + 29, 6, 4, gold);
    }
    // Longue barbe et queue en panache
    ctx.strokeStyle = gold;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    ctx.quadraticCurveTo(pts[0].x - 16, pts[0].y - 4 + Math.sin(t * 2) * 4, pts[0].x - 28, pts[0].y + 2 + Math.sin(t * 2) * 6);
    ctx.stroke();
    for (var tf = 0; tf < 3; tf++) {
      ell(ctx, pts[0].x - 24 - tf * 4, pts[0].y + 2 + Math.sin(t * 2 + tf) * 6, 9, 3.4, tf % 2 ? pink : cream, 0.4 - tf * 0.2);
    }

    // Tete de dragon celeste
    var hd = pts[10];
    var hx = hd.x + 22, hy = hd.y - 8;
    ell(ctx, hx, hy, 22, 16, teal);
    ell(ctx, hx + 4, hy + 4, 15, 10, cream);
    ell(ctx, hx + 16, hy + 5, 10, 7, cream);
    ell(ctx, hx + 25, hy + 4, 3, 2.4, dark);
    // Cornes en bois de cerf
    ctx.strokeStyle = gold;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx - 8, hy - 10);
    ctx.quadraticCurveTo(hx - 16, hy - 26, hx - 8, hy - 34);
    ctx.moveTo(hx - 12, hy - 20);
    ctx.lineTo(hx - 22, hy - 24);
    ctx.moveTo(hx + 4, hy - 12);
    ctx.quadraticCurveTo(hx + 12, hy - 26, hx + 6, hy - 34);
    ctx.moveTo(hx + 9, hy - 22);
    ctx.lineTo(hx + 19, hy - 25);
    ctx.stroke();
    // Grands yeux
    ell(ctx, hx - 5, hy - 3, 5, 5.4, '#fffdf4');
    ell(ctx, hx + 8, hy - 3, 5, 5.4, '#fffdf4');
    ell(ctx, hx - 4.4, hy - 3, 2.8, 3.2, dark);
    ell(ctx, hx + 8.6, hy - 3, 2.8, 3.2, dark);
    ell(ctx, hx - 5.2, hy - 4.4, 1, 1, '#fff');
    ell(ctx, hx + 7.8, hy - 4.4, 1, 1, '#fff');
    // Moustaches fluides
    ctx.strokeStyle = gold;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(hx + 14, hy + 8);
    ctx.bezierCurveTo(hx + 28, hy + 6 + Math.sin(t * 2) * 3, hx + 34, hy + 20, hx + 20, hy + 26 + Math.sin(t * 2.4) * 3);
    ctx.moveTo(hx + 12, hy + 10);
    ctx.bezierCurveTo(hx + 22, hy + 14, hx + 22, hy + 26, hx + 8, hy + 30 + Math.sin(t * 2.2) * 3);
    ctx.stroke();
    // Barbe
    ell(ctx, hx + 8, hy + 18, 6, 8, cream, 0.2);
    ell(ctx, hx + 8, hy + 26, 4, 5, gold, 0.1);
    // Petite perle lumineuse flottante
    SC.draw.glow(ctx, hx + 18, hy + 26, 22 * glowP, '#ffe9a0', 0.55);
    ell(ctx, hx + 18, hy + 26, 5.4, 5.4, gold);
    ell(ctx, hx + 16.6, hy + 24.6, 2.2, 2.2, '#fffbe0');
    ctx.restore();
  };

  SC.draw.baleinecieux = function (ctx, t, mood) {
    var bob = Math.sin(t * 0.9) * 2.0 * mood;
    var fluke = Math.sin(t * 1.3) * 0.14 * mood;
    var fin = Math.sin(t * 1.6 + 0.4) * 0.12 * mood;
    var glowP = 0.6 + 0.4 * Math.sin(t * 1.6);
    var blue = '#8ab8f0', blueD = '#6a94d8', blueL = '#c0e0ff', lav = '#c4b0f0', pink = '#f2b8dc', cream = '#f2f8ff', star = '#fff6c8', dark = '#2f3a6a';

    ctx.save();
    ctx.translate(0, -80 + bob);
    SC.draw.glow(ctx, 0, 6, 110 * glowP, '#b8d8ff', 0.2);
    // Grande queue en eventail
    ctx.save();
    ctx.translate(-78, 18);
    ctx.rotate(fluke);
    ctx.fillStyle = blueD;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-22, -30, -44, -32);
    ctx.quadraticCurveTo(-30, -8, -36, 2);
    ctx.quadraticCurveTo(-22, 26, -42, 34);
    ctx.quadraticCurveTo(-16, 18, 0, 0);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -16, -4, 16, 5, blue, 0.45);
    ell(ctx, -22, -22, 8, 4, lav, -0.5);
    ell(ctx, -22, 24, 8, 4, pink, 0.5);
    ctx.restore();

    // Corps massif et doux
    ell(ctx, -8, 6, 74, 34, blue);
    ell(ctx, -8, 14, 62, 22, blueL);
    ell(ctx, -14, -10, 54, 16, '#a8ccf7', -0.04);
    // Ventre clair avec stries
    ell(ctx, -8, 22, 54, 12, cream, 0);
    ctx.strokeStyle = 'rgba(150,180,230,.4)';
    ctx.lineWidth = 2;
    for (var i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.moveTo(-40 + i * 16, 14);
      ctx.quadraticCurveTo(-38 + i * 16, 24, -42 + i * 16, 32);
      ctx.stroke();
    }
    // Constellation d'etoiles sur le dos
    var cons = [[-36, -8], [-16, -18], [4, -8], [-8, 2], [16, -14], [-28, 4], [24, 2]];
    ctx.strokeStyle = 'rgba(255,246,200,.4)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(cons[0][0], cons[0][1]);
    ctx.lineTo(cons[1][0], cons[1][1]);
    ctx.lineTo(cons[2][0], cons[2][1]);
    ctx.lineTo(cons[4][0], cons[4][1]);
    ctx.moveTo(cons[1][0], cons[1][1]);
    ctx.lineTo(cons[3][0], cons[3][1]);
    ctx.moveTo(cons[3][0], cons[3][1]);
    ctx.lineTo(cons[5][0], cons[5][1]);
    ctx.stroke();
    for (var c = 0; c < cons.length; c++) {
      var tw = 0.55 + 0.45 * Math.sin(t * 2.2 + c * 1.3);
      SC.draw.glow(ctx, cons[c][0], cons[c][1], 10 * tw, '#fff2b0', 0.35 * tw);
      ell(ctx, cons[c][0], cons[c][1], 2.6, 2.6, 'rgba(255,246,200,' + (0.6 + 0.4 * tw).toFixed(2) + ')');
    }
    // Grande nageoire pectorale en nuage
    ctx.save();
    ctx.translate(14, 22);
    ctx.rotate(0.36 + fin);
    ell(ctx, 30, 0, 32, 10, blueL, 0.1);
    ell(ctx, 34, -2, 24, 5, 'rgba(255,255,255,.5)', 0.1);
    ell(ctx, 56, 2, 8, 5, lav, 0.4);
    ctx.restore();

    // Tete immense et douce
    var hx = 46, hy = 4;
    ell(ctx, hx, hy, 44, 34, blue);
    ell(ctx, hx + 4, hy + 6, 36, 26, '#a8ccf7');
    ell(ctx, hx + 8, hy + 14, 32, 16, cream);
    // Front bombé
    ell(ctx, hx + 12, hy - 16, 24, 10, 'rgba(200,225,255,.4)', -0.1);
    // Grande bouche souriante
    ctx.strokeStyle = dark;
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx + 18, hy + 14);
    ctx.quadraticCurveTo(hx + 38, hy + 20, hx + 50, hy + 8);
    ctx.stroke();
    ell(ctx, hx + 30, hy + 20, 12, 4, 'rgba(242,184,220,.35)', 0.1);
    // Plis de la gorge
    ctx.strokeStyle = 'rgba(110,140,200,.35)';
    ctx.lineWidth = 1.8;
    for (var p = 0; p < 4; p++) {
      ctx.beginPath();
      ctx.moveTo(hx + 4 + p * 8, hy + 20);
      ctx.quadraticCurveTo(hx + 8 + p * 8, hy + 28, hx + 4 + p * 8, hy + 34);
      ctx.stroke();
    }
    // Grand oeil doux
    ell(ctx, hx + 20, hy - 2, 7, 7.4, '#fffdf4');
    ell(ctx, hx + 21, hy - 2, 4.4, 4.8, dark);
    ell(ctx, hx + 19.6, hy - 4, 1.6, 1.6, '#fff');
    ell(ctx, hx + 23, hy + 6, 6, 3.4, 'rgba(242,184,220,.45)');
    // Event et jet de brume etoilee
    ell(ctx, hx + 18, hy - 30, 9, 4.4, blueD);
    for (var sp = 0; sp < 6; sp++) {
      var k = ((t * 0.22 + sp * 0.16) % 1);
      var spx = hx + 18 + Math.sin(k * 4 + sp) * 14 * (0.4 + k);
      var spy = hy - 34 - k * 34;
      var spr = 6 + k * 10;
      ell(ctx, spx, spy, spr, spr * 0.7, 'rgba(220,240,255,' + (0.38 * (1 - k)).toFixed(2) + ')');
      if (sp % 2 === 0) ell(ctx, spx, spy, 2.4, 2.4, 'rgba(255,246,200,' + (0.7 * (1 - k)).toFixed(2) + ')');
    }
    // Petites etoiles qui accompagnent la baleine
    for (var s = 0; s < 8; s++) {
      var a = t * 0.3 + s * 0.8;
      var r = 76 + Math.sin(t * 1.2 + s) * 8;
      var tw2 = 0.4 + 0.6 * Math.max(0, Math.sin(t * 2 + s * 1.4));
      ell(ctx, Math.cos(a) * r, 8 + Math.sin(a) * r * 0.45, 2.4, 2.4, 'rgba(255,246,200,' + (0.75 * tw2).toFixed(2) + ')');
    }
    ctx.restore();
  };
  SC.draw.phenix = function (ctx, t, mood) {
    var flap = Math.sin(t * 3.2) * 0.22;
    var soar = Math.sin(t * 1.2) * 4 * mood;
    var ember = 0.6 + 0.4 * Math.sin(t * 3.0);
    var gold = '#f7c84a', goldL = '#ffe89a', orange = '#e86a3a', red = '#c93a32', redD = '#8f2a2a', cream = '#fff6d8', dark = '#3a2218';

    ctx.save();
    ctx.translate(0, -64 + soar);
    // Grande trainee lumineuse
    ctx.strokeStyle = 'rgba(247,200,74,.45)';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-16, 22);
    ctx.bezierCurveTo(-44, 44, -62, 28 + Math.sin(t * 2) * 6, -82, 48);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(232,106,58,.4)';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-10, 26);
    ctx.bezierCurveTo(-36, 52, -56, 42 + Math.sin(t * 2.2) * 5, -74, 62);
    ctx.stroke();
    for (var e = 0; e < 7; e++) {
      var k = ((t * 0.35 + e * 0.15) % 1);
      var ex = -20 - k * 66;
      var ey = 28 + k * 26 + Math.sin(t * 2 + e * 1.4) * 6;
      ell(ctx, ex, ey, 4 * (1 - k * 0.5), 4 * (1 - k * 0.5), e % 2 ? 'rgba(255,232,154,' + (0.7 * (1 - k)).toFixed(2) + ')' : 'rgba(232,106,58,' + (0.6 * (1 - k)).toFixed(2) + ')');
    }

    // Longues plumes de queue en eventail
    var drawTail = function (ang, len, col1, col2) {
      ctx.save();
      ctx.translate(-10, 16);
      ctx.rotate(ang);
      ctx.strokeStyle = col1;
      ctx.lineWidth = 5.4;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(-len * 0.4, -8 + Math.sin(t * 1.8) * 5, -len, 4 + Math.sin(t * 1.8) * 8);
      ctx.stroke();
      ell(ctx, -len, 4 + Math.sin(t * 1.8) * 8, 7, 4.4, col2);
      ell(ctx, -len * 0.76, 2 + Math.sin(t * 1.8) * 6, 4.4, 3, col1);
      ctx.restore();
    };
    drawTail(0.5, 52, red, gold);
    drawTail(0.22, 62, orange, goldL);
    drawTail(-0.05, 68, gold, cream);
    drawTail(-0.34, 58, orange, gold);
    drawTail(-0.6, 46, red, gold);

    // Grandes ailes en eventail
    var drawWing = function (side) {
      ctx.save();
      ctx.scale(side, 1);
      ctx.rotate(flap);
      // Rangee de plumes
      var plumes = [
        { a: -1.0, l: 50, c: goldL }, { a: -0.78, l: 60, c: gold }, { a: -0.54, l: 64, c: orange },
        { a: -0.3, l: 58, c: gold }, { a: -0.06, l: 46, c: red }
      ];
      for (var i = 0; i < plumes.length; i++) {
        var p = plumes[i];
        ctx.save();
        ctx.translate(8, -6);
        ctx.rotate(p.a);
        ell(ctx, p.l * 0.5, 0, p.l * 0.5, 8, p.c, 0);
        ell(ctx, p.l * 0.48, -1.6, p.l * 0.36, 3.4, 'rgba(255,246,216,.45)', 0);
        ell(ctx, p.l * 0.9, 0, 8, 5.4, p.c);
        ctx.restore();
      }
      // Couverture de plumes
      ell(ctx, 22, -10, 24, 12, orange, 0.15);
      ell(ctx, 20, -14, 17, 7, gold, 0.15);
      ell(ctx, 34, -8, 12, 6, red, 0.25);
      ell(ctx, 30, -11, 8, 4, goldL, 0.25);
      ctx.restore();
    };
    drawWing(-1);
    drawWing(1);

    // Corps d'oiseau de feu
    ell(ctx, 0, 12, 18, 24, orange);
    ell(ctx, 0, 14, 12, 18, gold);
    ell(ctx, 0, 18, 7, 10, cream);
    ell(ctx, -4, 2, 11, 8, goldL, -0.2);
    // Pattes fines
    ctx.strokeStyle = dark;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-5, 34);
    ctx.lineTo(-7, 44);
    ctx.lineTo(-13, 47);
    ctx.moveTo(-7, 44);
    ctx.lineTo(-2, 47);
    ctx.moveTo(5, 34);
    ctx.lineTo(7, 44);
    ctx.lineTo(2, 47);
    ctx.moveTo(7, 44);
    ctx.lineTo(13, 47);
    ctx.stroke();

    // Cou et tete
    ctx.strokeStyle = gold;
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.moveTo(0, -4);
    ctx.quadraticCurveTo(-2, -22, 4, -30);
    ctx.stroke();
    ctx.strokeStyle = orange;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-4, -4);
    ctx.quadraticCurveTo(-6, -20, 0, -30);
    ctx.stroke();
    var hx = 6, hy = -34;
    ell(ctx, hx, hy, 13, 11, gold);
    ell(ctx, hx + 3, hy + 1, 9, 7, goldL);
    // Bec dore
    ctx.fillStyle = orange;
    ctx.beginPath();
    ctx.moveTo(hx + 11, hy - 1);
    ctx.lineTo(hx + 26, hy + 3);
    ctx.lineTo(hx + 11, hy + 6);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = redD;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(hx + 12, hy + 3);
    ctx.lineTo(hx + 23, hy + 3.4);
    ctx.stroke();
    // Oeil vif
    ell(ctx, hx + 4, hy - 3, 3.8, 4, '#fff8e0');
    ell(ctx, hx + 4.8, hy - 3, 2.2, 2.4, dark);
    ell(ctx, hx + 4, hy - 4, 0.8, 0.8, '#fff');
    // Grande crete de flammes
    for (var c = 0; c < 4; c++) {
      var ca = -2.4 + c * 0.34;
      var cl = 16 + (c % 2) * 6 + Math.sin(t * 4 + c) * 2;
      ctx.save();
      ctx.translate(hx - 4, hy - 8);
      ctx.rotate(ca);
      ctx.fillStyle = c % 2 ? gold : orange;
      ctx.beginPath();
      ctx.moveTo(-4, 0);
      ctx.quadraticCurveTo(0, -cl, 5, 0);
      ctx.closePath();
      ctx.fill();
      ell(ctx, 1, -cl * 0.9, 2.2, 3, goldL);
      ctx.restore();
    }
    // Halo dore
    SC.draw.glow(ctx, 0, 0, 72 * ember, '#ffcf6a', 0.28);
    // Etincelles autour du phenix
    for (var s = 0; s < 8; s++) {
      var sa = s * 0.8 + t * 0.4;
      var sr = 46 + Math.sin(t * 2 + s) * 8;
      var tw = 0.4 + 0.6 * Math.max(0, Math.sin(t * 3 + s * 1.4));
      ell(ctx, Math.cos(sa) * sr, Math.sin(sa) * sr * 0.6, 2.4, 2.4, 'rgba(255,232,154,' + (tw * 0.8).toFixed(2) + ')');
    }
    ctx.restore();
  };
})(window.SC);
