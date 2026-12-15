(function (SC) {
  'use strict';
  var ell = SC.ell, rr = SC.rr, eye = SC.eye;

  SC.draw.roedeer = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.5) * 1.0 * mood;
    var tan = '#b98a5c';
    var tanD = '#9a6f45';
    var cream = '#f2e3c8';

    ell(ctx, -30, -58 + bob, 5, 8, cream, -0.2);
    var leg = function (x, col) {
      rr(ctx, x - 3.8, -56 + bob, 7.6, 56 - bob, 3, col);
      rr(ctx, x - 4.2, -7 + bob, 8.4, 7, 2, '#33271c');
    };
    leg(-24, tanD);
    leg(-13, tan);
    leg(15, tanD);
    leg(26, tan);

    ell(ctx, 0, -68 + bob, 34, 20, tan);
    ell(ctx, -8, -58 + bob, 22, 10, cream);
    ell(ctx, 4, -70 + bob, 22, 13, tanD);

    var hx = 42, hy = -88 + bob;
    ctx.strokeStyle = tan;
    ctx.lineWidth = 13;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(22, -76 + bob);
    ctx.lineTo(hx - 8, hy + 8);
    ctx.stroke();

    ell(ctx, hx, hy, 15, 12, tan, 0.12);
    ell(ctx, hx + 9, hy + 6, 8, 6, cream);
    ell(ctx, hx + 16, hy + 5, 2.2, 1.8, '#33271c');
    ell(ctx, hx - 13, hy - 12, 8, 4.5, tan, -0.65);
    ell(ctx, hx - 13, hy - 12, 4.5, 2.4, '#e8c9a0', -0.65);
    ell(ctx, hx - 1, hy - 14, 8, 4.5, tan, 0.1);
    ell(ctx, hx - 1, hy - 14, 4.5, 2.4, '#e8c9a0', 0.1);

    ctx.strokeStyle = '#8a7a62';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx - 4, hy - 10);
    ctx.lineTo(hx - 8, hy - 24);
    ctx.lineTo(hx - 16, hy - 32);
    ctx.moveTo(hx - 8, hy - 24);
    ctx.lineTo(hx - 2, hy - 34);
    ctx.moveTo(hx + 4, hy - 11);
    ctx.lineTo(hx + 4, hy - 26);
    ctx.lineTo(hx + 10, hy - 36);
    ctx.moveTo(hx + 4, hy - 26);
    ctx.lineTo(hx - 2, hy - 36);
    ctx.stroke();

    eye(ctx, hx + 4, hy - 2, 2.4);
    ell(ctx, hx + 4, hy + 5, 4, 3, 'rgba(230,130,110,.2)');
  };

  SC.draw.marten = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.8) * 1.0 * mood;
    var sw = Math.sin(t * 2.4) * 0.15 * mood;
    var fur = '#8a5a36';
    var furD = '#6f4527';
    var bib = '#e8d6a8';

    ctx.save();
    ctx.translate(-30, -42 + bob);
    ctx.rotate(sw);
    ell(ctx, -22, 0, 24, 10, furD);
    ell(ctx, -42, 2, 9, 6, '#5a3820');
    ctx.restore();

    var leg = function (x, col) {
      rr(ctx, x - 4, -26 + bob, 8, 26 - bob, 3.5, col);
      ell(ctx, x, -2 + bob, 5, 2.5, '#3b2a1c');
    };
    leg(-20, furD);
    leg(-10, fur);
    leg(14, furD);
    leg(24, fur);

    ell(ctx, 0, -40 + bob, 30, 15, fur);
    ell(ctx, 4, -34 + bob, 22, 7, '#a8764c');
    ell(ctx, 12, -52 + bob, 13, 12, fur);
    ell(ctx, 18, -44 + bob, 9, 9, bib);

    var hx = 32, hy = -58 + bob;
    ell(ctx, hx, hy, 15, 12, fur, 0.12);
    ell(ctx, hx + 10, hy + 4, 9, 7, '#b98a5c');
    ell(ctx, hx + 17, hy + 3, 2.2, 1.8, '#2e2318');
    ell(ctx, hx - 7, hy - 12, 5, 6, fur, -0.3);
    ell(ctx, hx + 5, hy - 12, 5, 6, fur, 0.2);
    ell(ctx, hx - 7, hy - 12, 2.6, 3.4, '#d9a89a', -0.3);
    eye(ctx, hx + 4, hy - 2, 2.3);
    ell(ctx, hx + 2, hy + 4, 4, 2.6, 'rgba(230,140,110,.22)');
  };

  SC.draw.lynx = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.4) * 1.0 * mood;
    var sw = Math.sin(t * 1.9) * 4 * mood;
    var fur = '#c9b28f';
    var furD = '#a8906c';
    var furL = '#f2e8d4';

    ctx.strokeStyle = furD;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-34, -56 + bob);
    ctx.quadraticCurveTo(-46, -52 + bob, -44 + sw * 0.3, -40 + bob);
    ctx.stroke();
    ell(ctx, -44 + sw * 0.3, -37 + bob, 5, 5, '#3b2e22');

    var leg = function (x, col) {
      rr(ctx, x - 7.5, -42 + bob, 15, 42 - bob, 6, col);
      ell(ctx, x + 1, -3 + bob, 10, 5, furD);
    };
    leg(-26, furD);
    leg(-12, fur);
    leg(16, furD);
    leg(30, fur);

    ell(ctx, 0, -58 + bob, 38, 22, fur);
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(0, -58 + bob, 38, 22, 0, 0, Math.PI * 2);
    ctx.clip();
    ell(ctx, 4, -48 + bob, 28, 9, furL);
    var spots = [[-26, -64], [-16, -54], [-6, -68], [4, -52], [14, -66], [24, -56], [-20, -44], [10, -46]];
    for (var i = 0; i < spots.length; i++) ell(ctx, spots[i][0], spots[i][1] + bob, 3.4, 3, '#6f5a3d');
    ctx.restore();

    var hx = 36, hy = -74 + bob;
    ell(ctx, hx, hy, 19, 17, fur, 0.1);
    ell(ctx, hx + 10, hy + 7, 11, 9, furL);
    ell(ctx, hx + 18, hy + 5, 3.6, 3, '#8a6a52');
    ell(ctx, hx + 19, hy + 3, 2, 1.6, '#2e2318');

    ctx.fillStyle = fur;
    ctx.beginPath();
    ctx.moveTo(hx - 14, hy - 12);
    ctx.lineTo(hx - 16, hy - 30);
    ctx.lineTo(hx - 4, hy - 18);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#2e2318';
    ctx.beginPath();
    ctx.moveTo(hx - 15, hy - 20);
    ctx.lineTo(hx - 16, hy - 30);
    ctx.lineTo(hx - 10, hy - 24);
    ctx.closePath();
    ctx.fill();
    ell(ctx, hx - 1, hy - 14, 10, 6, fur, 0.15);
    ell(ctx, hx - 8, hy - 3, 6, 8, furL, -0.2);

    eye(ctx, hx + 4, hy - 4, 2.6);
    ell(ctx, hx + 8, hy + 8, 4, 3, 'rgba(230,130,110,.2)');
    ctx.strokeStyle = 'rgba(90,70,50,.5)';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(hx + 14, hy + 12);
    ctx.lineTo(hx + 30, hy + 10);
    ctx.moveTo(hx + 14, hy + 14);
    ctx.lineTo(hx + 29, hy + 17);
    ctx.stroke();
  };

  SC.draw.ftawny = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.7) * 1.0 * mood;
    var brown = '#8a6e4a';
    var brownD = '#6f5738';
    var pale = '#e8d8bc';

    ell(ctx, -22, -46 + bob, 15, 9, brownD, -0.4);
    ell(ctx, 0, -44 + bob, 22, 26, brown);
    ell(ctx, 2, -40 + bob, 15, 19, pale);
    ctx.strokeStyle = 'rgba(110,86,56,.55)';
    ctx.lineWidth = 2.2;
    for (var i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(-8 + i * 6, -54 + bob + i * 2);
      ctx.quadraticCurveTo(-6 + i * 6, -42 + bob, -8 + i * 6, -28 + bob);
      ctx.stroke();
    }

    var hx = 2, hy = -74 + bob;
    ell(ctx, hx, hy, 20, 17, brown);
    ell(ctx, hx, hy + 1, 15, 13, pale);
    ell(ctx, hx - 8, hy, 8, 8, '#f2e9d4');
    ell(ctx, hx + 8, hy, 8, 8, '#f2e9d4');
    ell(ctx, hx - 8, hy, 5.2, 5.6, '#2e2a26');
    ell(ctx, hx + 8, hy, 5.2, 5.6, '#2e2a26');
    ell(ctx, hx - 7, hy - 1, 1.5, 1.5, '#fff');
    ell(ctx, hx + 9, hy - 1, 1.5, 1.5, '#fff');
    ctx.fillStyle = '#d9a86a';
    ctx.beginPath();
    ctx.moveTo(hx - 3, hy + 5);
    ctx.lineTo(hx, hy + 12);
    ctx.lineTo(hx + 3, hy + 5);
    ctx.closePath();
    ctx.fill();

    ell(ctx, -4, -14 + bob, 6, 4, '#d9a86a');
    ell(ctx, 6, -14 + bob, 6, 4, '#d9a86a');
  };

  SC.draw.stag = function (ctx, t, mood) {
    var bob = Math.sin(t * 1.3) * 1.1 * mood;
    var brown = '#8a5f3c';
    var brownD = '#6f4a2e';
    var cream = '#e6cfa8';

    ell(ctx, -40, -80 + bob, 6, 8, cream, -0.2);
    var leg = function (x, col) {
      rr(ctx, x - 5, -68 + bob, 10, 68 - bob, 4, col);
      rr(ctx, x - 5.4, -8 + bob, 10.8, 8, 3, '#2e231a');
    };
    leg(-30, brownD);
    leg(-16, brown);
    leg(18, brownD);
    leg(32, brown);

    ell(ctx, 0, -88 + bob, 44, 26, brown);
    ell(ctx, 0, -76 + bob, 32, 10, cream);
    ell(ctx, 0, -94 + bob, 30, 16, brownD);

    var hx = 52, hy = -116 + bob;
    ctx.strokeStyle = brown;
    ctx.lineWidth = 17;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(28, -100 + bob);
    ctx.quadraticCurveTo(44, -102 + bob, hx - 10, hy + 10);
    ctx.stroke();

    ell(ctx, hx, hy, 19, 15, brown, 0.2);
    ell(ctx, hx + 11, hy + 8, 11, 8, cream);
    ell(ctx, hx + 19, hy + 7, 3, 2.4, '#2e231a');
    ell(ctx, hx - 14, hy - 12, 9, 5, brown, -0.5);
    ell(ctx, hx - 14, hy - 12, 5, 2.6, '#d9b894', -0.5);
    ell(ctx, hx - 1, hy - 15, 8, 5, brown, 0.15);

    ctx.strokeStyle = '#a08a68';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(hx - 6, hy - 12);
    ctx.quadraticCurveTo(hx - 16, hy - 36, hx - 32, hy - 50);
    ctx.moveTo(hx - 16, hy - 34);
    ctx.lineTo(hx - 2, hy - 52);
    ctx.moveTo(hx - 24, hy - 42);
    ctx.lineTo(hx - 40, hy - 40);
    ctx.moveTo(hx + 4, hy - 13);
    ctx.quadraticCurveTo(hx + 4, hy - 38, hx + 12, hy - 58);
    ctx.lineTo(hx + 26, hy - 66);
    ctx.moveTo(hx + 8, hy - 44);
    ctx.lineTo(hx - 4, hy - 58);
    ctx.moveTo(hx + 6, hy - 34);
    ctx.lineTo(hx + 24, hy - 46);
    ctx.stroke();
    ell(ctx, hx - 33, hy - 51, 4, 4, '#a08a68');
    ell(ctx, hx + 12, hy - 59, 4, 4, '#a08a68');
    ell(ctx, hx + 27, hy - 67, 4, 4, '#a08a68');

    eye(ctx, hx + 4, hy - 2, 2.6);
    ell(ctx, hx + 8, hy + 6, 5, 3.5, 'rgba(230,130,110,.2)');
  };
})(window.SC);
