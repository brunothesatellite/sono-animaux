(function (global) {
  'use strict';

  function ell(ctx, x, y, rx, ry, fill, rot) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot || 0, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function rrPath(ctx, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function rr(ctx, x, y, w, h, r, fill) {
    rrPath(ctx, x, y, w, h, r);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function line(ctx, x1, y1, x2, y2, color, width) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }

  function eye(ctx, x, y, r, glint) {
    ell(ctx, x, y, r, r, '#1c140e');
    if (glint !== false) ell(ctx, x + r * 0.3, y - r * 0.32, r * 0.34, r * 0.34, '#fff');
  }

  var SC = global.SC = global.SC || {};
  SC.draw = SC.draw || {};
  SC.ell = ell;
  SC.rr = rr;
  SC.rrPath = rrPath;
  SC.line = line;
  SC.eye = eye;
})(window);
