(function (SC) {
  'use strict';
  var ell = SC.ell, rr = SC.rr, eye = SC.eye;

  SC.draw.donkey = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.3) * 1.1 * mood;
    var grey = '#9a9b99';
    var greyD = '#828482';
    var greyL = '#c9c7c1';

    ctx.strokeStyle = '#5a5c5a';
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-40, -66 + bob);
    ctx.quadraticCurveTo(-52, -58 + bob, -50, -42 + bob + Math.sin(t * 2.4) * 4);
    ctx.stroke();
    ell(ctx, -50, -38 + bob, 4, 7, '#3b3b3a');

    var leg = function (x, col) {
      rr(ctx, x - 5.5, -42 + bob, 11, 42 - bob, 4, col);
      rr(ctx, x - 5.8, -7 + bob, 11.6, 7, 3, '#3a3532');
    };
    leg(-26, greyD);
    leg(-14, grey);
    leg(18, greyD);
    leg(30, grey);

    ell(ctx, 0, -60 + bob, 36, 21, grey);
    ell(ctx, 0, -50 + bob, 27, 9, greyL);
    ell(ctx, -4, -78 + bob, 12, 9, '#6f7170');
    ctx.strokeStyle = '#4a4a48';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(-14, -78 + bob);
    ctx.lineTo(-10, -88 + bob);
    ctx.moveTo(-4, -80 + bob);
    ctx.lineTo(0, -90 + bob);
    ctx.moveTo(6, -78 + bob);
    ctx.lineTo(12, -86 + bob);
    ctx.stroke();

    ctx.save();
    ctx.translate(28, -72 + bob);
    ctx.rotate(-0.65);
    ell(ctx, 0, -16, 11, 24, grey);
    ctx.restore();
    var hx = 48, hy = -90 + bob;
    ell(ctx, hx, hy, 15, 18, grey, 0.15);
    ell(ctx, hx + 12, hy + 10, 11, 9, greyL);
    ell(ctx, hx + 20, hy + 9, 2.3, 2, '#4a4038');
    ell(ctx, hx + 16, hy + 16, 5, 2.6, '#5a5048');

    ctx.fillStyle = grey;
    ell(ctx, hx - 10, hy - 25, 6, 16, grey, -0.32);
    ell(ctx, hx - 10, hy - 25, 3, 9, '#e0c9c0', -0.32);
    ell(ctx, hx + 4, hy - 26, 6, 16, grey, 0.3);
    ell(ctx, hx + 4, hy - 26, 3, 9, '#e0c9c0', 0.3);

    eye(ctx, hx + 2, hy - 2, 2.4);
    ell(ctx, hx + 7, hy + 16, 8, 6, 'rgba(240,220,200,.5)');
  };

  SC.draw.pony = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.5) * 1.1 * mood;
    var coat = '#b5713f';
    var coatD = '#965a30';
    var mane = '#52361f';
    var blink = Math.max(0, Math.sin(t * 0.5 + 0.8) - 0.9) / 0.1;

    var sw = Math.sin(t * 2.1) * 5 * mood;
    ctx.strokeStyle = mane;
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-36, -62 + bob);
    ctx.quadraticCurveTo(-52, -52 + bob, -50, -34 + bob);
    ctx.quadraticCurveTo(-50, -24 + bob, -58 + sw, -26 + bob);
    ctx.stroke();

    var leg = function (x, col) {
      rr(ctx, x - 5.5, -44 + bob, 11, 44 - bob, 4.5, col);
      rr(ctx, x - 5.8, -7 + bob, 11.6, 7, 3, '#33271e');
    };
    leg(-22, coatD);
    leg(-10, coat);
    leg(14, coatD);
    leg(26, coat);

    ell(ctx, 0, -62 + bob, 36, 21, coat);
    ell(ctx, 0, -52 + bob, 28, 9, '#d29a62');
    ell(ctx, -2, -64 + bob, 22, 14, coatD);

    var hx = 44, hy = -84 + bob;
    ctx.strokeStyle = coat;
    ctx.lineWidth = 13;
    ctx.beginPath();
    ctx.moveTo(20, -70 + bob);
    ctx.lineTo(hx - 10, hy + 8);
    ctx.stroke();
    ell(ctx, hx, hy, 18, 16, coat, 0.12);
    ell(ctx, hx + 10, hy + 8, 10, 8, '#e6b384');
    ell(ctx, hx + 17, hy + 7, 2, 1.7, '#3b2a1c');
    ell(ctx, hx + 12, hy + 14, 4.5, 2.2, '#5a4030');

    ctx.fillStyle = mane;
    ctx.beginPath();
    ctx.moveTo(hx - 14, hy - 12);
    ctx.quadraticCurveTo(hx - 8, hy - 28, hx + 4, hy - 24);
    ctx.quadraticCurveTo(hx - 4, hy - 20, hx - 4, hy - 10);
    ctx.closePath();
    ctx.fill();
    ell(ctx, hx - 12, hy - 18, 5.5, 10, coat, -0.35);
    ell(ctx, hx - 12, hy - 18, 3, 6, '#d9a390', -0.35);

    if (blink > 0.2) {
      ctx.strokeStyle = '#2e2318';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(hx + 1, hy - 3);
      ctx.lineTo(hx + 7, hy - 3);
      ctx.stroke();
    } else {
      eye(ctx, hx + 4, hy - 3, 2.5);
    }
    ell(ctx, hx + 6, hy + 3, 4, 3, 'rgba(230,120,110,.22)');
  };

  SC.draw.horse = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.4) * 1.2 * mood;
    var coat = '#8a5a36';
    var coatD = '#6f4528';
    var mane = '#33261e';
    var sw = Math.sin(t * 1.9) * 7 * mood;

    ctx.strokeStyle = mane;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-44, -82 + bob);
    ctx.quadraticCurveTo(-64, -74 + bob, -62, -48 + bob);
    ctx.quadraticCurveTo(-62, -32 + bob, -72 + sw, -34 + bob);
    ctx.stroke();

    var leg = function (x, col) {
      rr(ctx, x - 6.5, -58 + bob, 13, 58 - bob, 5, col);
      rr(ctx, x - 6.8, -9 + bob, 13.6, 9, 4, '#2f241d');
    };
    leg(-28, coatD);
    leg(-14, coat);
    leg(18, coatD);
    leg(32, coat);

    ell(ctx, 0, -82 + bob, 44, 25, coat);
    ell(ctx, 0, -68 + bob, 33, 10, '#a86f45');
    ell(ctx, -2, -84 + bob, 28, 16, coatD);

    var hx = 52, hy = -108 + bob;
    ctx.strokeStyle = coat;
    ctx.lineWidth = 16;
    ctx.beginPath();
    ctx.moveTo(26, -92 + bob);
    ctx.quadraticCurveTo(40, -94 + bob, hx - 12, hy + 10);
    ctx.stroke();

    ell(ctx, hx, hy, 20, 16, coat, 0.35);
    ell(ctx, hx + 12, hy + 11, 12, 9, '#a86f45', 0.35);
    ell(ctx, hx + 20, hy + 11, 2.3, 2, '#2e2318');
    ell(ctx, hx + 14, hy + 19, 5, 2.4, '#4a382a');

    ctx.fillStyle = mane;
    ctx.beginPath();
    ctx.moveTo(hx - 16, hy - 14);
    ctx.quadraticCurveTo(hx - 16, hy - 34, hx + 2, hy - 30);
    ctx.quadraticCurveTo(hx - 6, hy - 24, hx - 4, hy - 12);
    ctx.closePath();
    ctx.fill();
    ell(ctx, hx - 10, hy - 22, 6, 11, coat, -0.45);
    ell(ctx, hx - 10, hy - 22, 3.2, 7, '#d9a390', -0.45);

    ell(ctx, hx + 6, hy - 4, 3, 3.4, '#1c140e');
    ell(ctx, hx + 7, hy - 5, 1, 1, '#fff');
    ell(ctx, hx + 8, hy + 4, 4, 3, 'rgba(230,120,110,.2)');
  };

  SC.draw.alpaca = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.5) * 1.1 * mood;
    var chew = Math.sin(t * 3.2) * 0.5 * mood;
    var wool = '#f2ead8';
    var woolD = '#ded3bb';
    var face = '#f7f2e6';

    var leg = function (x, col) {
      rr(ctx, x - 4.5, -40 + bob, 9, 40 - bob, 4, col);
      rr(ctx, x - 4.8, -6 + bob, 9.6, 6, 3, '#6f6250');
    };
    leg(-20, woolD);
    leg(-10, wool);
    leg(14, woolD);
    leg(24, wool);

    ell(ctx, 0, -66 + bob, 26, 20, woolD);
    for (var i = 0; i < 7; i++) {
      var a = -0.3 + i * 0.55;
      ell(ctx, -8 + Math.cos(a) * 20, -72 + Math.sin(a) * 16 + bob, 13, 13, i % 2 ? wool : '#eee4cf');
    }
    ell(ctx, 0, -64 + bob, 22, 16, wool);
    ell(ctx, -24, -78 + bob, 9, 11, wool, -0.2);

    ctx.strokeStyle = wool;
    ctx.lineWidth = 15;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(12, -80 + bob);
    ctx.quadraticCurveTo(20, -104 + bob, 18, -116 + bob);
    ctx.stroke();
    ctx.strokeStyle = woolD;
    ctx.lineWidth = 5;
    for (var k = 0; k < 5; k++) {
      ctx.beginPath();
      ctx.arc(15, -92 - k * 7 + bob, 10, 0.3, 1.4);
      ctx.stroke();
    }

    var hx = 22, hy = -124 + bob;
    ell(ctx, hx, hy, 13, 12, face);
    ell(ctx, hx - 5, hy - 11, 10, 8, wool);
    ell(ctx, hx - 10, hy - 15, 4, 8, face, -0.2);
    ell(ctx, hx + 1, hy - 17, 4, 8, face, 0.2);
    ell(ctx, hx + 8, hy + 3, 7, 6, '#e2d0b8');
    ell(ctx, hx + 13, hy + 2, 2, 1.6, '#4a382a');
    eye(ctx, hx + 3, hy - 2, 2.2);
    ctx.strokeStyle = '#8a7a62';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(hx + 11, hy + 7 + chew * 0.4);
    ctx.quadraticCurveTo(hx + 6, hy + 9 + chew * 0.4, hx + 2, hy + 8);
    ctx.stroke();
    ell(ctx, hx + 2, hy + 2, 4, 3, 'rgba(230,150,130,.22)');
  };

  SC.draw.dog = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.9) * 1.0 * mood;
    var wag = Math.sin(t * 7) * 8 * mood;
    var tan = '#b5804a';
    var tanD = '#8a5c34';
    var cream = '#f4ead6';

    ctx.strokeStyle = tanD;
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-28, -46 + bob);
    ctx.quadraticCurveTo(-44, -52 + bob, -44 + wag * 0.4, -68 + bob);
    ctx.stroke();
    ell(ctx, -44 + wag * 0.4, -70 + bob, 4, 5, cream);

    var leg = function (x, col) {
      rr(ctx, x - 4.5, -30 + bob, 9, 30 - bob, 4, col);
      ell(ctx, x + 1, -2 + bob, 6, 3, cream);
    };
    leg(-18, tanD);
    leg(-8, tan);
    leg(12, tanD);
    leg(22, tan);

    ell(ctx, 0, -44 + bob, 26, 17, tan);
    ell(ctx, 0, -38 + bob, 20, 9, cream);
    ell(ctx, -4, -52 + bob, 16, 9, tanD);
    ell(ctx, 2, -48 + bob, 12, 8, tan);

    var hx = 26, hy = -62 + bob;
    ell(ctx, hx, hy, 15, 14, tan);
    ell(ctx, hx + 10, hy + 6, 9, 7, cream);
    ell(ctx, hx + 17, hy + 5, 2.2, 1.8, '#2e2318');

    ctx.fillStyle = tanD;
    ctx.beginPath();
    ctx.moveTo(hx - 10, hy - 10);
    ctx.quadraticCurveTo(hx - 20, hy - 2, hx - 12, hy + 12);
    ctx.quadraticCurveTo(hx - 2, hy + 2, hx - 2, hy - 10);
    ctx.closePath();
    ctx.fill();
    ell(ctx, hx - 2, hy - 10, 5, 7, tan, 0.3);

    ctx.strokeStyle = '#d94b33';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.arc(hx - 8, hy + 14, 12, 0.2, Math.PI - 0.2);
    ctx.stroke();
    ell(ctx, hx - 8, hy + 26, 3, 3, '#e8c36a');

    eye(ctx, hx + 3, hy - 2, 2.4);
    ell(ctx, hx + 6, hy + 8, 4, 3, 'rgba(230,120,110,.2)');
    ctx.strokeStyle = '#5a4030';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(hx + 16, hy + 9);
    ctx.quadraticCurveTo(hx + 12, hy + 13, hx + 7, hy + 12);
    ctx.stroke();
  };
})(window.SC);
