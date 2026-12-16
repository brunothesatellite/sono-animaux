(function (SC) {
  'use strict';
  var ell = SC.ell, rr = SC.rr, line = SC.line;

  var stars = (function () {
    var r = SC.rng(1007);
    return Array.from({ length: 72 }, function () {
      return { x: r(), y: r() * 0.46, s: 0.6 + r() * 1.5, p: r() * 6.28, v: 0.5 + r() * 1.6 };
    });
  })();

  var flakes = (function () {
    var r = SC.rng(1009);
    return Array.from({ length: 48 }, function () {
      return { x: r(), y: 0.84 + r() * 0.15, s: 0.5 + r() * 0.9, p: r() * 6.28, v: 0.6 + r() * 1.2 };
    });
  })();

  var seaRipples = (function () {
    var r = SC.rng(1013);
    return Array.from({ length: 26 }, function () {
      return { x: r(), y: 0.665 + r() * 0.16, w: 0.02 + r() * 0.045, p: r() * 6.28, v: 0.25 + r() * 0.4 };
    });
  })();

  var smallFloes = (function () {
    var r = SC.rng(1017);
    return Array.from({ length: 13 }, function () {
      return { x: 0.03 + r() * 0.92, y: 0.665 + r() * 0.145, w: 0.02 + r() * 0.045, s: 0.7 + r() * 0.7, p: r() * 6.28 };
    });
  })();

  var farPeaks = (function () {
    var r = SC.rng(1019);
    return Array.from({ length: 9 }, function () {
      return { x: r(), h: 0.09 + r() * 0.09, w: 0.07 + r() * 0.08 };
    });
  })();

  var windStreaks = (function () {
    var r = SC.rng(1023);
    return Array.from({ length: 12 }, function () {
      return { x: r(), y: 0.68 + r() * 0.28, w: 0.03 + r() * 0.05, s: 0.6 + r() * 0.7, p: r() * 6.28 };
    });
  })();

  var rowDecor = [
    [
      { kind: 'floe', x: 0.10, s: 1.0 },
      { kind: 'iceblock', x: 0.26, s: 0.75 },
      { kind: 'floe', x: 0.40, s: 0.8 },
      { kind: 'iceblock', x: 0.4667, s: 0.7 },
      { kind: 'iceblock', x: 0.70, s: 1.0 },
      { kind: 'floe', x: 0.82, s: 0.8 },
      { kind: 'iceblock', x: 0.93, s: 0.8 }
    ],
    [
      { kind: 'floe', x: 0.0333, s: 0.85 },
      { kind: 'floe', x: 0.1444, s: 1.0 },
      { kind: 'iceblock', x: 0.3667, s: 0.85 },
      { kind: 'iceblock', x: 0.6889, s: 1.0 },
      { kind: 'floe', x: 0.9444, s: 1.0 },
      { kind: 'iceblock', x: 1.0, s: 0.8 }
    ],
    [
      { kind: 'iceblock', x: 0.0222, s: 0.9 },
      { kind: 'rock', x: 0.1444, s: 0.8 },
      { kind: 'ridge', x: 0.2667, s: 0.9 },
      { kind: 'drift', x: 0.4333, s: 1.0 },
      { kind: 'rock', x: 0.5778, s: 0.9 },
      { kind: 'ridge', x: 0.7222, s: 1.0 },
      { kind: 'iceblock', x: 0.8778, s: 0.8 },
      { kind: 'drift', x: 1.0, s: 0.8 }
    ],
    [
      { kind: 'iceblock', x: 0.0, s: 0.9 },
      { kind: 'iceblock', x: 0.1111, s: 0.9 },
      { kind: 'drift', x: 0.2333, s: 1.0 },
      { kind: 'iceblock', x: 0.3778, s: 0.85 },
      { kind: 'iceblock', x: 0.50, s: 0.9 },
      { kind: 'rock', x: 0.6333, s: 0.85 },
      { kind: 'bigblock', x: 0.7444, s: 1.0 },
      { kind: 'igloo', x: 0.9778, s: 0.85 }
    ]
  ];

  function drawMountainRange(ctx, W, H, t) {
    // Montagnes lointaines avec sommets enneiges
    ctx.save();
    for (var i = 0; i < farPeaks.length; i++) {
      var p = farPeaks[i];
      var px = p.x * W * 1.06 - W * 0.03;
      var baseY = H * 0.64;
      var ph = p.h * H;
      var pw = p.w * W;
      ctx.fillStyle = i % 2 ? '#2c4a6a' : '#243f5e';
      ctx.beginPath();
      ctx.moveTo(px - pw * 0.5, baseY);
      ctx.lineTo(px - pw * 0.16, baseY - ph * 0.72);
      ctx.lineTo(px, baseY - ph);
      ctx.lineTo(px + pw * 0.2, baseY - ph * 0.66);
      ctx.lineTo(px + pw * 0.5, baseY);
      ctx.closePath();
      ctx.fill();
      // Neige sur le sommet
      ctx.fillStyle = i % 2 ? '#cfe2f2' : '#b8d2e8';
      ctx.beginPath();
      ctx.moveTo(px, baseY - ph);
      ctx.lineTo(px + pw * 0.17, baseY - ph * 0.68);
      ctx.lineTo(px + pw * 0.06, baseY - ph * 0.74);
      ctx.lineTo(px - pw * 0.02, baseY - ph * 0.64);
      ctx.lineTo(px - pw * 0.1, baseY - ph * 0.78);
      ctx.lineTo(px - pw * 0.16, baseY - ph * 0.72);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function drawIceberg(ctx, x, baseY, w, h, t, seed) {
    var bob = Math.sin(t * 0.7 + (seed || 0)) * 1.2;
    var top = baseY - h + bob;
    // Reflet dans l'eau
    ell(ctx, x, baseY + h * 0.08, w * 0.62, h * 0.09, 'rgba(190,225,240,.16)');
    // Face arriere plus sombre
    ctx.fillStyle = '#4f8aa8';
    ctx.beginPath();
    ctx.moveTo(x - w * 0.52, baseY);
    ctx.lineTo(x - w * 0.42, top + h * 0.12);
    ctx.lineTo(x - w * 0.34, top);
    ctx.lineTo(x + w * 0.2, top + h * 0.04);
    ctx.lineTo(x + w * 0.32, baseY);
    ctx.closePath();
    ctx.fill();
    // Face claire turquoise
    var g = ctx.createLinearGradient(0, top, 0, baseY);
    g.addColorStop(0, '#d9f0fb');
    g.addColorStop(0.25, '#a8dced');
    g.addColorStop(0.7, '#6fb6d2');
    g.addColorStop(1, '#4f96b8');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(x - w * 0.5, baseY);
    ctx.lineTo(x - w * 0.38, top + h * 0.14);
    ctx.lineTo(x - w * 0.2, top);
    ctx.lineTo(x + w * 0.24, top + h * 0.03);
    ctx.lineTo(x + w * 0.48, baseY);
    ctx.closePath();
    ctx.fill();
    // Plateau blanc
    ell(ctx, x + w * 0.02, top + h * 0.02, w * 0.29, h * 0.055, '#f4fbff');
    // Stries et fissures
    ctx.strokeStyle = 'rgba(60,120,150,.35)';
    ctx.lineWidth = Math.max(1.2, w * 0.014);
    ctx.beginPath();
    ctx.moveTo(x - w * 0.24, top + h * 0.16);
    ctx.lineTo(x - w * 0.12, baseY - h * 0.12);
    ctx.moveTo(x + w * 0.06, top + h * 0.14);
    ctx.lineTo(x + w * 0.16, baseY - h * 0.06);
    ctx.moveTo(x - w * 0.34, baseY - h * 0.2);
    ctx.lineTo(x - w * 0.04, baseY - h * 0.3);
    ctx.stroke();
    ell(ctx, x - w * 0.15, top + h * 0.2, w * 0.07, h * 0.14, 'rgba(255,255,255,.35)', -0.2);
  }

  function drawSea(ctx, W, H, t) {
    var top = H * 0.64;
    var bottom = H * 0.845;
    var wg = ctx.createLinearGradient(0, top, 0, bottom);
    wg.addColorStop(0, '#1c5670');
    wg.addColorStop(0.35, '#0f3a56');
    wg.addColorStop(1, '#082640');
    ctx.fillStyle = wg;
    ctx.fillRect(-20, top, W + 40, bottom - top + 2);
    // Reflets d'aurore sur l'eau
    ell(ctx, W * 0.24, H * 0.675, W * 0.14, H * 0.008, 'rgba(110,230,180,.12)');
    ell(ctx, W * 0.56, H * 0.69, W * 0.16, H * 0.009, 'rgba(230,140,220,.1)');
    ell(ctx, W * 0.80, H * 0.68, W * 0.12, H * 0.007, 'rgba(110,230,180,.1)');
    // Rides
    for (var i = 0; i < seaRipples.length; i++) {
      var rp = seaRipples[i];
      var rx = ((rp.x + t * 0.002 * rp.v) % 1.04) * W;
      var rw = rp.w * W;
      ctx.strokeStyle = 'rgba(170,220,240,.24)';
      ctx.lineWidth = Math.max(1, 1.3);
      ctx.beginPath();
      ctx.moveTo(rx - rw, rp.y * H);
      ctx.quadraticCurveTo(rx, rp.y * H + Math.sin(t * 1.1 + rp.p) * 2, rx + rw, rp.y * H);
      ctx.stroke();
    }
    // Petits glaçons flottants
    for (var f = 0; f < smallFloes.length; f++) {
      var fl = smallFloes[f];
      var fx = fl.x * W;
      var fy = fl.y * H + Math.sin(t * 0.9 + fl.p) * 1.6;
      var fw = fl.w * W * fl.s;
      ell(ctx, fx, fy + 2, fw * 0.6, fw * 0.12, 'rgba(5,20,35,.4)');
      ctx.fillStyle = '#cfeaf5';
      ctx.beginPath();
      ctx.moveTo(fx - fw * 0.5, fy);
      ctx.lineTo(fx - fw * 0.32, fy - fw * 0.15);
      ctx.lineTo(fx + fw * 0.26, fy - fw * 0.17);
      ctx.lineTo(fx + fw * 0.5, fy);
      ctx.closePath();
      ctx.fill();
      ell(ctx, fx + fw * 0.02, fy - fw * 0.16, fw * 0.34, fw * 0.05, '#f4fbff');
      ctx.strokeStyle = '#6fb6d2';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(fx - fw * 0.48, fy);
      ctx.lineTo(fx + fw * 0.48, fy);
      ctx.stroke();
    }
  }

  function drawPerchSpire(ctx, x, baseY, topY, w) {
    var h = baseY - topY;
    var g = ctx.createLinearGradient(0, topY, 0, baseY);
    g.addColorStop(0, '#e8f6fc');
    g.addColorStop(0.3, '#a8d8ea');
    g.addColorStop(0.75, '#6fb0cc');
    g.addColorStop(1, '#4f8caa');
    ctx.save();
    ctx.translate(x, baseY);
    ell(ctx, 0, 2, w * 0.6, w * 0.12, 'rgba(20,45,70,.35)');
    // Bloc de glace facette
    ctx.fillStyle = '#4f8caa';
    ctx.beginPath();
    ctx.moveTo(-w * 0.55, 0);
    ctx.lineTo(-w * 0.46, -h * 0.86);
    ctx.lineTo(w * 0.16, -h * 0.9);
    ctx.lineTo(w * 0.34, 0);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-w * 0.44, 0);
    ctx.lineTo(-w * 0.4, -h * 0.88);
    ctx.lineTo(-w * 0.18, -h);
    ctx.lineTo(w * 0.26, -h * 0.95);
    ctx.lineTo(w * 0.4, -h * 0.42);
    ctx.lineTo(w * 0.5, 0);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -w * 0.04, -h, w * 0.28, w * 0.1, '#f4fbff');
    ctx.strokeStyle = 'rgba(60,120,150,.4)';
    ctx.lineWidth = Math.max(1.4, w * 0.03);
    ctx.beginPath();
    ctx.moveTo(-w * 0.2, -h * 0.82);
    ctx.lineTo(-w * 0.06, -h * 0.4);
    ctx.lineTo(-w * 0.16, -h * 0.1);
    ctx.moveTo(w * 0.1, -h * 0.78);
    ctx.lineTo(w * 0.16, -h * 0.32);
    ctx.stroke();
    ell(ctx, -w * 0.16, -h * 0.62, w * 0.1, h * 0.16, 'rgba(255,255,255,.35)', -0.15);
    ctx.restore();
  }

  function drawIceShelf(ctx, W, H, t) {
    var edge = H * 0.835;
    // Falaise de glace sur le bord
    var cliff = ctx.createLinearGradient(0, edge, 0, edge + H * 0.045);
    cliff.addColorStop(0, '#d9effa');
    cliff.addColorStop(0.4, '#8fc4dc');
    cliff.addColorStop(1, '#5f9ab8');
    ctx.fillStyle = cliff;
    ctx.beginPath();
    ctx.moveTo(-20, edge);
    ctx.bezierCurveTo(W * 0.22, edge - H * 0.012, W * 0.4, edge + H * 0.015, W * 0.58, edge - H * 0.006);
    ctx.bezierCurveTo(W * 0.78, edge - H * 0.02, W * 0.9, edge + H * 0.012, W + 20, edge - H * 0.004);
    ctx.lineTo(W + 20, H + 4);
    ctx.lineTo(-20, H + 4);
    ctx.closePath();
    ctx.fill();
    // Surface de neige compacte
    var snow = ctx.createLinearGradient(0, edge, 0, H);
    snow.addColorStop(0, '#e8f4fc');
    snow.addColorStop(0.3, '#cfe4f4');
    snow.addColorStop(0.75, '#a8c8e2');
    snow.addColorStop(1, '#88aed0');
    ctx.fillStyle = snow;
    ctx.beginPath();
    ctx.moveTo(-20, edge + H * 0.01);
    ctx.bezierCurveTo(W * 0.22, edge - H * 0.004, W * 0.4, edge + H * 0.02, W * 0.58, edge + H * 0.004);
    ctx.bezierCurveTo(W * 0.78, edge - H * 0.01, W * 0.9, edge + H * 0.018, W + 20, edge + H * 0.002);
    ctx.lineTo(W + 20, H + 4);
    ctx.lineTo(-20, H + 4);
    ctx.closePath();
    ctx.fill();
    // Failles dans la glace
    ctx.strokeStyle = 'rgba(90,140,175,.35)';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(W * 0.12, H * 0.89);
    ctx.lineTo(W * 0.18, H * 0.93);
    ctx.lineTo(W * 0.15, H * 0.97);
    ctx.moveTo(W * 0.56, H * 0.875);
    ctx.lineTo(W * 0.62, H * 0.91);
    ctx.lineTo(W * 0.58, H * 0.955);
    ctx.moveTo(W * 0.82, H * 0.89);
    ctx.lineTo(W * 0.86, H * 0.93);
    ctx.stroke();
    // Petits monticules de neige
    ell(ctx, W * 0.28, H * 0.875, W * 0.12, H * 0.012, 'rgba(255,255,255,.55)');
    ell(ctx, W * 0.7, H * 0.905, W * 0.14, H * 0.012, 'rgba(255,255,255,.45)');
    ell(ctx, W * 0.46, H * 0.84, W * 0.1, H * 0.008, 'rgba(255,255,255,.5)');
  }

  function drawFloe(ctx, x, y, w, t, seed) {
    var bob = Math.sin(t * 0.9 + (seed || 0)) * 1.4;
    var yy = y + bob - 2;
    ctx.save();
    ell(ctx, x, yy + 3, w * 0.54, w * 0.055, 'rgba(5,20,35,.4)');
    // Bord cyan
    ctx.fillStyle = '#6fb6d2';
    ctx.beginPath();
    ctx.moveTo(x - w * 0.55, yy);
    ctx.lineTo(x - w * 0.4, yy - w * 0.12);
    ctx.lineTo(x + w * 0.38, yy - w * 0.15);
    ctx.lineTo(x + w * 0.55, yy);
    ctx.lineTo(x + w * 0.38, yy + w * 0.055);
    ctx.lineTo(x - w * 0.38, yy + w * 0.055);
    ctx.closePath();
    ctx.fill();
    // Surface blanche
    ctx.fillStyle = '#e8f5fc';
    ctx.beginPath();
    ctx.moveTo(x - w * 0.49, yy - w * 0.015);
    ctx.lineTo(x - w * 0.36, yy - w * 0.13);
    ctx.lineTo(x + w * 0.34, yy - w * 0.155);
    ctx.lineTo(x + w * 0.49, yy - w * 0.02);
    ctx.lineTo(x + w * 0.3, yy + w * 0.03);
    ctx.lineTo(x - w * 0.32, yy + w * 0.035);
    ctx.closePath();
    ctx.fill();
    ell(ctx, x - w * 0.05, yy - w * 0.09, w * 0.26, w * 0.035, 'rgba(255,255,255,.75)', -0.03);
    // Rides autour
    ctx.strokeStyle = 'rgba(190,232,248,.4)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(x - w * 0.62, yy + 4);
    ctx.quadraticCurveTo(x - w * 0.48, yy + 8, x - w * 0.3, yy + 6);
    ctx.moveTo(x + w * 0.32, yy + 6);
    ctx.quadraticCurveTo(x + w * 0.5, yy + 8, x + w * 0.64, yy + 3);
    ctx.stroke();
    ctx.restore();
  }

  function drawIceBlock(ctx, x, y, w, h, t, night, big) {
    var hh = h || w * 0.72;
    var topY = y - hh;
    var g = ctx.createLinearGradient(0, topY, 0, y);
    g.addColorStop(0, '#f4fbff');
    g.addColorStop(0.28, '#bfe3f2');
    g.addColorStop(0.7, '#7fbfd8');
    g.addColorStop(1, '#5a9cb8');
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 2, w * 0.55, w * 0.075, 'rgba(20,45,70,.28)');
    // Face sombre a droite
    ctx.fillStyle = '#4f8caa';
    ctx.beginPath();
    ctx.moveTo(w * 0.08, 0);
    ctx.lineTo(w * 0.12, -hh * 0.5);
    ctx.lineTo(w * 0.34, -hh * 0.86);
    ctx.lineTo(w * 0.5, 0);
    ctx.closePath();
    ctx.fill();
    // Face principale
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-w * 0.5, 0);
    ctx.lineTo(-w * 0.44, -hh * 0.62);
    if (big) {
      ctx.lineTo(-w * 0.3, -hh * 0.9);
      ctx.lineTo(w * 0.02, -hh);
      ctx.lineTo(w * 0.26, -hh * 0.88);
    } else {
      ctx.lineTo(-w * 0.24, -hh * 0.96);
      ctx.lineTo(w * 0.1, -hh * 0.86);
      ctx.lineTo(w * 0.28, -hh * 0.66);
    }
    ctx.lineTo(w * 0.42, 0);
    ctx.closePath();
    ctx.fill();
    // Chapeau de neige
    ell(ctx, -w * 0.04, -hh * 0.93, w * 0.28, w * 0.065, '#f8fdff');
    ell(ctx, big ? -w * 0.14 : -w * 0.16, -hh * 0.78, w * 0.12, w * 0.025, 'rgba(255,255,255,.7)', -0.1);
    // Facettes et fissures
    ctx.strokeStyle = 'rgba(70,130,160,.38)';
    ctx.lineWidth = Math.max(1.2, w * 0.018);
    ctx.beginPath();
    ctx.moveTo(-w * 0.28, -hh * 0.74);
    ctx.lineTo(-w * 0.16, -hh * 0.36);
    ctx.lineTo(-w * 0.28, -hh * 0.08);
    ctx.moveTo(w * 0.08, -hh * 0.68);
    ctx.lineTo(w * 0.16, -hh * 0.28);
    ctx.stroke();
    ell(ctx, -w * 0.26, -hh * 0.58, w * 0.09, hh * 0.13, 'rgba(255,255,255,.4)', -0.15);
    if (big) {
      // Petit igloo naturel de blocs empiles sur le grand bloc ? Non, juste facettes supplementaires
      ctx.strokeStyle = 'rgba(255,255,255,.4)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-w * 0.38, -hh * 0.3);
      ctx.lineTo(w * 0.34, -hh * 0.26);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawDrift(ctx, x, y, w, h, t) {
    var gr = ctx.createLinearGradient(0, y - h, 0, y);
    gr.addColorStop(0, '#f4fbff');
    gr.addColorStop(0.5, '#d3e9f6');
    gr.addColorStop(1, '#9fc4de');
    ctx.save();
    ctx.translate(x, y);
    ctx.beginPath();
    ctx.moveTo(-w * 0.55, 1);
    ctx.quadraticCurveTo(-w * 0.42, -h * 0.9, -w * 0.05, -h);
    ctx.quadraticCurveTo(w * 0.32, -h * 1.05, w * 0.52, -h * 0.25);
    ctx.quadraticCurveTo(w * 0.56, -h * 0.05, w * 0.55, 1);
    ctx.closePath();
    ctx.fillStyle = gr;
    ctx.fill();
    ell(ctx, -w * 0.12, -h * 0.84, w * 0.22, h * 0.09, 'rgba(255,255,255,.75)', -0.1);
    ctx.strokeStyle = 'rgba(120,165,200,.35)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-w * 0.42, -h * 0.16);
    ctx.quadraticCurveTo(0, -h * 0.38, w * 0.42, -h * 0.14);
    ctx.stroke();
    ctx.restore();
  }

  function drawRidge(ctx, x, y, w, h, t) {
    var shards = [
      { dx: -0.34, hh: 0.55, ww: 0.18 },
      { dx: -0.1, hh: 0.92, ww: 0.22 },
      { dx: 0.16, hh: 0.74, ww: 0.2 },
      { dx: 0.38, hh: 0.46, ww: 0.16 }
    ];
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 2, w * 0.5, w * 0.06, 'rgba(20,45,70,.28)');
    for (var i = 0; i < shards.length; i++) {
      var s = shards[i];
      var sx = s.dx * w;
      var sh = h * s.hh;
      var sw = w * s.ww;
      var g = ctx.createLinearGradient(0, -sh, 0, 0);
      g.addColorStop(0, '#f4fbff');
      g.addColorStop(0.45, '#b8e0f0');
      g.addColorStop(1, '#5f9cba');
      ctx.fillStyle = i % 2 ? '#6fb0cc' : g;
      ctx.beginPath();
      ctx.moveTo(sx - sw * 0.5, 0);
      ctx.lineTo(sx - sw * 0.1, -sh);
      ctx.lineTo(sx + sw * 0.22, -sh * 0.7);
      ctx.lineTo(sx + sw * 0.5, 0);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.55)';
      ctx.beginPath();
      ctx.moveTo(sx - sw * 0.1, -sh);
      ctx.lineTo(sx + sw * 0.05, -sh * 0.52);
      ctx.lineTo(sx - sw * 0.16, -sh * 0.42);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function drawRockSnow(ctx, x, y, w, t) {
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 2, w * 0.48, w * 0.06, 'rgba(20,45,70,.25)');
    ctx.fillStyle = '#4f5f7a';
    ctx.beginPath();
    ctx.moveTo(-w * 0.42, 0);
    ctx.quadraticCurveTo(-w * 0.42, -w * 0.3, -w * 0.2, -w * 0.42);
    ctx.quadraticCurveTo(0, -w * 0.52, w * 0.22, -w * 0.38);
    ctx.quadraticCurveTo(w * 0.42, -w * 0.26, w * 0.44, 0);
    ctx.closePath();
    ctx.fill();
    ell(ctx, w * 0.12, -w * 0.16, w * 0.2, w * 0.14, '#3f4d66');
    // Neige sur le dessus
    ctx.fillStyle = '#eef8fe';
    ctx.beginPath();
    ctx.moveTo(-w * 0.36, -w * 0.2);
    ctx.quadraticCurveTo(-w * 0.32, -w * 0.42, -w * 0.16, -w * 0.47);
    ctx.quadraticCurveTo(0, -w * 0.54, w * 0.16, -w * 0.44);
    ctx.quadraticCurveTo(w * 0.3, -w * 0.34, w * 0.34, -w * 0.18);
    ctx.quadraticCurveTo(w * 0.08, -w * 0.26, -w * 0.14, -w * 0.22);
    ctx.quadraticCurveTo(-w * 0.26, -w * 0.16, -w * 0.36, -w * 0.2);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -w * 0.12, -w * 0.4, w * 0.15, w * 0.04, 'rgba(255,255,255,.7)', -0.1);
    ctx.restore();
  }

  function drawIgloo(ctx, x, y, w, t) {
    ctx.save();
    ctx.translate(x, y);
    ell(ctx, 0, 2, w * 0.55, w * 0.07, 'rgba(20,45,70,.25)');
    // Dome
    var g = ctx.createLinearGradient(0, -w * 0.55, 0, 0);
    g.addColorStop(0, '#f6fcff');
    g.addColorStop(0.6, '#d3e8f6');
    g.addColorStop(1, '#a8c8e2');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-w * 0.5, 0);
    ctx.quadraticCurveTo(-w * 0.48, -w * 0.5, 0, -w * 0.54);
    ctx.quadraticCurveTo(w * 0.48, -w * 0.5, w * 0.5, 0);
    ctx.closePath();
    ctx.fill();
    // Joints des blocs
    ctx.strokeStyle = 'rgba(100,145,180,.45)';
    ctx.lineWidth = Math.max(1.4, w * 0.02);
    for (var r = 1; r <= 3; r++) {
      var ry = -w * 0.54 * (r / 4);
      var half = Math.sqrt(Math.max(0, 1 - Math.pow((r / 4) * 2 - 1, 2))) * w * 0.46;
      ctx.beginPath();
      ctx.moveTo(-half, ry);
      ctx.quadraticCurveTo(0, ry + w * 0.025, half, ry);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(-w * 0.25, -w * 0.42);
    ctx.lineTo(-w * 0.27, -w * 0.12);
    ctx.moveTo(w * 0.24, -w * 0.42);
    ctx.lineTo(w * 0.26, -w * 0.12);
    ctx.moveTo(0, -w * 0.53);
    ctx.lineTo(0, -w * 0.3);
    ctx.stroke();
    // Entree sombre et tunnel
    ctx.fillStyle = '#2f5a78';
    ctx.beginPath();
    ctx.moveTo(-w * 0.16, 0);
    ctx.lineTo(-w * 0.16, -w * 0.2);
    ctx.quadraticCurveTo(0, -w * 0.3, w * 0.16, -w * 0.2);
    ctx.lineTo(w * 0.16, 0);
    ctx.closePath();
    ctx.fill();
    ell(ctx, 0, -w * 0.14, w * 0.13, w * 0.14, '#1c3f58');
    // Tunnel d'entree
    ctx.fillStyle = '#cfe6f4';
    ctx.beginPath();
    ctx.moveTo(w * 0.08, 0);
    ctx.quadraticCurveTo(w * 0.08, -w * 0.2, w * 0.26, -w * 0.18);
    ctx.quadraticCurveTo(w * 0.44, -w * 0.16, w * 0.42, 0);
    ctx.closePath();
    ctx.fill();
    ell(ctx, w * 0.25, -w * 0.08, w * 0.11, w * 0.13, '#1c3f58');
    // Neige sur le dome
    ell(ctx, -w * 0.1, -w * 0.48, w * 0.2, w * 0.05, 'rgba(255,255,255,.8)', -0.1);
    ctx.restore();
  }

  function rowCover(ctx, env, t, rowIndex, row) {
    var W = env.W, H = env.H, bs = env.baseScale;
    var px = env.panX || 0;
    var panK = row.panK !== undefined ? row.panK : 0.012;
    var shift = -px * W * panK;
    var baseY = row.y * H + 2;
    var list = rowDecor[rowIndex] || [];
    var floeW = [54, 72, 92, 116][rowIndex] || 72;
    var blockW = [34, 44, 56, 70][rowIndex] || 44;
    var blockH = [30, 40, 52, 66][rowIndex] || 40;
    var bigW = [52, 68, 86, 106][rowIndex] || 68;
    var bigH = [46, 60, 78, 96][rowIndex] || 60;
    var driftW = [46, 60, 78, 98][rowIndex] || 60;
    var driftH = [16, 22, 30, 38][rowIndex] || 22;
    var ridgeW = [40, 52, 66, 82][rowIndex] || 52;
    var ridgeH = [30, 40, 52, 66][rowIndex] || 40;
    var rockW = [34, 46, 60, 76][rowIndex] || 46;
    var iglooW = [46, 60, 78, 96][rowIndex] || 60;

    for (var i = 0; i < list.length; i++) {
      var it = list[i];
      var x = W * (0.05 + 0.9 * it.x) + shift;
      if (it.kind === 'floe') {
        drawFloe(ctx, x, baseY, floeW * bs * it.s, t, i + rowIndex * 2);
      } else if (it.kind === 'iceblock') {
        drawIceBlock(ctx, x, baseY, blockW * bs * it.s, blockH * bs * it.s, t, true, false);
      } else if (it.kind === 'bigblock') {
        drawIceBlock(ctx, x, baseY, bigW * bs * it.s, bigH * bs * it.s, t, true, true);
      } else if (it.kind === 'drift') {
        drawDrift(ctx, x, baseY, driftW * bs * it.s, driftH * bs * it.s, t);
      } else if (it.kind === 'ridge') {
        drawRidge(ctx, x, baseY, ridgeW * bs * it.s, ridgeH * bs * it.s, t);
      } else if (it.kind === 'rock') {
        drawRockSnow(ctx, x, baseY, rockW * bs * it.s, t);
      } else if (it.kind === 'igloo') {
        drawIgloo(ctx, x, baseY, iglooW * bs * it.s, t);
      }
    }
  }

  function drawFgIcicles(ctx, x, y, w, count, t, flip) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(flip, 1);
    for (var i = 0; i < count; i++) {
      var ix = i * w / count + (i % 2) * w * 0.04;
      var ih = (0.6 + (i % 3) * 0.25) * w * 0.7 + Math.sin(t * 0.7 + i) * 2;
      var iw = w * (0.1 + (i % 2) * 0.035);
      var g = ctx.createLinearGradient(0, 0, 0, ih);
      g.addColorStop(0, 'rgba(170,215,235,.75)');
      g.addColorStop(0.6, 'rgba(110,165,195,.6)');
      g.addColorStop(1, 'rgba(80,135,170,.25)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(ix - iw * 0.5, 0);
      ctx.lineTo(ix + iw * 0.5, 0);
      ctx.lineTo(ix + iw * 0.1, ih);
      ctx.closePath();
      ctx.fill();
      ell(ctx, ix - iw * 0.14, ih * 0.35, iw * 0.12, ih * 0.16, 'rgba(240,252,255,.5)');
    }
    ctx.restore();
  }

  function drawFgBlock(ctx, x, y, w, h, t, flip) {
    var g = ctx.createLinearGradient(0, y - h, 0, y);
    g.addColorStop(0, 'rgba(180,220,240,.85)');
    g.addColorStop(0.45, 'rgba(90,150,185,.85)');
    g.addColorStop(1, 'rgba(40,85,120,.9)');
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(flip, 1);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-w * 0.5, 0);
    ctx.lineTo(-w * 0.48, -h * 0.6);
    ctx.lineTo(-w * 0.24, -h * 0.94);
    ctx.lineTo(w * 0.06, -h);
    ctx.lineTo(w * 0.4, -h * 0.56);
    ctx.lineTo(w * 0.5, 0);
    ctx.closePath();
    ctx.fill();
    ell(ctx, -w * 0.1, -h * 0.93, w * 0.24, w * 0.06, 'rgba(240,251,255,.85)');
    ctx.strokeStyle = 'rgba(20,60,90,.35)';
    ctx.lineWidth = Math.max(1.4, w * 0.02);
    ctx.beginPath();
    ctx.moveTo(-w * 0.24, -h * 0.68);
    ctx.lineTo(-w * 0.1, -h * 0.3);
    ctx.moveTo(w * 0.12, -h * 0.72);
    ctx.lineTo(w * 0.2, -h * 0.3);
    ctx.stroke();
    ctx.restore();
  }

  function backdrop(ctx, env, t) {
    var W = env.W, H = env.H;
    var px = env.panX || 0;

    // Ciel polaire nocturne
    var skyBottom = H * 0.66;
    var sky = ctx.createLinearGradient(0, 0, 0, skyBottom);
    sky.addColorStop(0, '#04122a');
    sky.addColorStop(0.4, '#0b2746');
    sky.addColorStop(0.75, '#16465f');
    sky.addColorStop(1, '#2a6578');
    ctx.fillStyle = sky;
    ctx.fillRect(-20, 0, W + 40, skyBottom);

    // Etoiles
    for (var si = 0; si < stars.length; si++) {
      var st = stars[si];
      var tw = 0.35 + 0.55 * Math.sin(t * st.v + st.p);
      var stx = ((st.x * W - px * W * 0.002) % W + W) % W;
      ell(ctx, stx, st.y * H, st.s, st.s, 'rgba(238,246,255,' + Math.max(0.1, tw).toFixed(2) + ')');
    }

    // Aurores boreales animees
    SC.draw.aurora(ctx, env, t, {
      bands: [
        { y: 0.08, h: 0.28, color: '#5be3a4', op: 0.22 },
        { y: 0.16, h: 0.22, color: '#f07fd0', op: 0.12 },
        { y: 0.04, h: 0.19, color: '#7fe7ff', op: 0.12 }
      ]
    });

    // Lune pale
    var mx = W * 0.83 - px * W * 0.002, my = H * 0.14, mr = Math.min(W, H) * 0.055;
    var mg = ctx.createRadialGradient(mx, my, mr * 0.3, mx, my, mr * 4);
    mg.addColorStop(0, 'rgba(200,225,255,.3)');
    mg.addColorStop(1, 'rgba(200,225,255,0)');
    ctx.fillStyle = mg;
    ctx.fillRect(mx - mr * 4, my - mr * 4, mr * 8, mr * 8);
    ell(ctx, mx, my, mr, mr, '#eef4f8');
    ell(ctx, mx - mr * 0.25, my - mr * 0.15, mr * 0.2, mr * 0.16, 'rgba(190,205,220,.5)');
    ell(ctx, mx + mr * 0.22, my + mr * 0.2, mr * 0.16, mr * 0.13, 'rgba(190,205,220,.45)');

    // Montagnes enneigees
    drawMountainRange(ctx, W, H, t);
    // Brume froide a l'horizon
    var haze = ctx.createLinearGradient(0, H * 0.5, 0, H * 0.66);
    haze.addColorStop(0, 'rgba(150,205,230,0)');
    haze.addColorStop(0.6, 'rgba(150,205,230,.18)');
    haze.addColorStop(1, 'rgba(150,205,230,0)');
    ctx.fillStyle = haze;
    ctx.fillRect(-20, H * 0.5, W + 40, H * 0.17);

    // Mer arctique
    drawSea(ctx, W, H, t);

    // Icebergs tabulaires lointains
    ctx.save();
    ctx.translate(-px * W * 0.004, 0);
    drawIceberg(ctx, W * 0.16, H * 0.665, W * 0.11, H * 0.10, t, 1);
    drawIceberg(ctx, W * 0.44, H * 0.652, W * 0.06, H * 0.045, t, 2);
    drawIceberg(ctx, W * 0.66, H * 0.66, W * 0.13, H * 0.095, t, 3);
    drawIceberg(ctx, W * 0.94, H * 0.662, W * 0.08, H * 0.065, t, 4);
    ctx.restore();

    // Banquise cotiere au premier plan
    drawIceShelf(ctx, W, H, t);

    // Perchoir de glace pour le harfang (rangee 2, panK 0.024)
    ctx.save();
    ctx.translate(-px * W * 0.024, 0);
    drawPerchSpire(ctx, W * 0.87, H * 0.84, H * 0.61, W * 0.062);
    ctx.restore();

    // Embruns/neige portee par le vent
    for (var w = 0; w < windStreaks.length; w++) {
      var ws = windStreaks[w];
      var wx = ((ws.x + t * 0.04 * ws.s) % 1.25 - 0.12) * W;
      var wy = ws.y * H + Math.sin(t * 0.7 + ws.p) * 5;
      var ww = ws.w * W;
      ctx.strokeStyle = 'rgba(220,242,252,.22)';
      ctx.lineWidth = Math.max(1.2, 2 * ws.s);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(wx - ww, wy);
      ctx.quadraticCurveTo(wx - ww * 0.2, wy - 5, wx + ww, wy + 2);
      ctx.stroke();
    }
  }

  function foreground(ctx, env, t) {
    var W = env.W, H = env.H;
    var px = env.panX || 0;
    var bs = env.baseScale;
    var shift = -px * W * 0.045;

    ctx.save();
    ctx.translate(shift, 0);
    // Stalactites de glace sombres dans les coins superieurs
    drawFgIcicles(ctx, -W * 0.01, -4, W * 0.16, 7, t, 1);
    drawFgIcicles(ctx, W * 1.01, -4, W * 0.15, 7, t, -1);
    // Blocs de glace sombres dans les coins inferieurs
    drawFgBlock(ctx, W * 0.02, H + 8, W * 0.17, H * 0.20, t, 1);
    drawFgBlock(ctx, W * 0.99, H + 8, W * 0.18, H * 0.22, t, -1);
    drawFgBlock(ctx, W * 0.09, H + 10, W * 0.1, H * 0.13, t, 1);

    // Flocons de glace qui scintillent au sol
    for (var i = 0; i < flakes.length; i++) {
      var fl = flakes[i];
      var pulse = 0.3 + 0.6 * Math.max(0, Math.sin(t * fl.v + fl.p));
      var fx = ((fl.x * W - px * W * 0.03) % W + W) % W;
      ell(ctx, fx, fl.y * H, 1.8 * fl.s, 1.8 * fl.s, 'rgba(235,250,255,' + pulse.toFixed(2) + ')');
    }
    ctx.restore();

    // Vignette nocturne bleue
    var g = ctx.createLinearGradient(0, H * 0.08, 0, H);
    g.addColorStop(0, 'rgba(4,12,32,0)');
    g.addColorStop(0.55, 'rgba(4,12,32,.14)');
    g.addColorStop(1, 'rgba(4,12,32,.36)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }

  SC.registerScene({
    id: 'banquise',
    look: 'night',
    name: 'Banquise',
    tagline: "Icebergs, banquise, chenal d'eau libre et aurores boréales : les animaux du Grand Nord sortent quand le calme s'installe.",
    night: true,
    rows: [
      { y: 0.70, scale: 0.50, panK: 0.009 },
      { y: 0.76, scale: 0.66, panK: 0.015 },
      { y: 0.85, scale: 0.93, panK: 0.024 },
      { y: 0.95, scale: 1.18, panK: 0.035 }
    ],
    shadows: true,
    backdrop: backdrop,
    foreground: foreground,
    rowCover: rowCover,
    perchSpots: [
      { x: 0.9111, y: 0.61 }
    ],
    particles: [
      { type: 'snow', count: 74, seed: 1001, color: '#ffffff', size: 2.2, opacity: 0.85, speed: 0.75 },
      { type: 'motes', count: 18, seed: 1002, color: '#dff4ff', size: 2.2, opacity: 0.5, speed: 0.6 },
      { type: 'fireflies', count: 8, seed: 1003, color: '#9fe8d0', size: 1.8, opacity: 0.45, speed: 0.5 }
    ],
    animals: SC.banquiseAnimals || []
  });
})(window.SC);
