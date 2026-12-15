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

  function parseColor(color) {
    if (typeof color !== 'string') return null;
    var s = color.trim();
    var m = /^#([0-9a-f]{3})$/i.exec(s);
    if (m) {
      return [
        parseInt(m[1][0] + m[1][0], 16),
        parseInt(m[1][1] + m[1][1], 16),
        parseInt(m[1][2] + m[1][2], 16)
      ];
    }
    m = /^#([0-9a-f]{6})$/i.exec(s);
    if (m) {
      return [
        parseInt(m[1].slice(0, 2), 16),
        parseInt(m[1].slice(2, 4), 16),
        parseInt(m[1].slice(4, 6), 16)
      ];
    }
    m = /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i.exec(s);
    if (m) return [Number(m[1]), Number(m[2]), Number(m[3])];
    return null;
  }

  function rgba(color, alpha) {
    var c = parseColor(color);
    if (!c) return color;
    return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + Math.max(0, Math.min(1, alpha)).toFixed(3) + ')';
  }

  /* Halo lumineux (bioluminescence, lucioles, poussiere lumineuse). */
  function glow(ctx, x, y, r, color, alpha) {
    if (!(r > 0) || !(alpha > 0)) return;
    var c = parseColor(color);
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    var g = ctx.createRadialGradient(x, y, 0, x, y, r);
    if (c) {
      g.addColorStop(0, 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',0.95)');
      g.addColorStop(0.35, 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',0.42)');
      g.addColorStop(1, 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',0)');
    } else {
      g.addColorStop(0, color);
      g.addColorStop(1, 'rgba(0,0,0,0)');
    }
    ctx.globalAlpha = Math.min(1, alpha);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  var cache = {};

  function cached(key, build) {
    if (!cache[key]) cache[key] = build();
    return cache[key];
  }

  /* Rayons lumineux sous-marins (a appeler apres le fond, avant les animaux). */
  function waterRays(ctx, env, t, opts) {
    opts = opts || {};
    var W = env.W, H = env.H;
    var count = opts.count || 7;
    var seed = opts.seed || 71;
    var color = opts.color || '#c9f4ff';
    var opacity = opts.opacity !== undefined ? opts.opacity : 0.13;
    var rays = cached('rays|' + count + '|' + seed, function () {
      var r = SC.rng(seed);
      return Array.from({ length: count }, function () {
        return {
          x: 0.08 + r() * 0.84,
          w: 0.025 + r() * 0.055,
          lean: (r() - 0.5) * 0.28,
          p: r() * 6.28,
          v: 0.22 + r() * 0.35
        };
      });
    });
    var pan = env.panX || 0;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (var i = 0; i < rays.length; i++) {
      var ray = rays[i];
      var pulse = 0.55 + 0.45 * Math.sin(t * ray.v + ray.p);
      var x0 = (ray.x + pan * 0.012) * W;
      var topW = ray.w * W * 0.35;
      var botW = ray.w * W * 1.9;
      var lean = ray.lean * H;
      var g = ctx.createLinearGradient(x0, 0, x0 + lean, H * 0.9);
      g.addColorStop(0, rgba(color, opacity * pulse));
      g.addColorStop(0.65, rgba(color, opacity * pulse * 0.35));
      g.addColorStop(1, rgba(color, 0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(x0 - topW, -10);
      ctx.lineTo(x0 + topW, -10);
      ctx.lineTo(x0 + lean + botW, H * 0.95);
      ctx.lineTo(x0 + lean - botW, H * 0.95);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  /* Reseaux de caustiques ondulants (eau claire). */
  function caustics(ctx, env, t, opts) {
    opts = opts || {};
    var W = env.W, H = env.H;
    var count = opts.count || 7;
    var seed = opts.seed || 137;
    var color = opts.color || '#d6fbff';
    var opacity = opts.opacity !== undefined ? opts.opacity : 0.085;
    var lines = cached('caustics|' + count + '|' + seed, function () {
      var r = SC.rng(seed);
      return Array.from({ length: count }, function () {
        return { y: 0.08 + r() * 0.62, amp: 6 + r() * 12, p: r() * 6.28, v: 0.25 + r() * 0.4, lw: 1 + r() * 1.6 };
      });
    });
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'round';
    for (var i = 0; i < lines.length; i++) {
      var l = lines[i];
      ctx.strokeStyle = rgba(color, opacity);
      ctx.lineWidth = l.lw;
      ctx.beginPath();
      for (var x = -20; x <= W + 20; x += 32) {
        var y = l.y * H + Math.sin(x * 0.012 + t * l.v + l.p) * l.amp
          + Math.sin(x * 0.027 - t * l.v * 0.7 + l.p * 1.7) * l.amp * 0.5;
        if (x === -20) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  /* Bulles montantes (aquarium / ocean / abysses). */
  function bubbles(ctx, env, t, opts) {
    opts = opts || {};
    var W = env.W, H = env.H;
    var count = opts.count || 26;
    var seed = opts.seed || 211;
    var color = opts.color || '#e2fbff';
    var opacity = opts.opacity !== undefined ? opts.opacity : 0.55;
    var items = cached('bubbles|' + count + '|' + seed, function () {
      var r = SC.rng(seed);
      return Array.from({ length: count }, function () {
        return {
          x: r(),
          y: r(),
          r: 1.3 + r() * 4.2,
          speed: 0.018 + r() * 0.05,
          sway: 5 + r() * 14,
          p: r() * 6.28
        };
      });
    });
    var pan = env.panX || 0;
    ctx.save();
    for (var i = 0; i < items.length; i++) {
      var b = items[i];
      var yy = ((b.y - t * b.speed * 4) % 1 + 1) % 1;
      var y = (1 - yy) * H;
      var x = b.x * W - pan * W * 0.015 + Math.sin(t * 1.1 + b.p) * b.sway;
      var a = opacity * (0.45 + 0.55 * Math.sin(t * 0.8 + b.p) * 0.5 + 0.275);
      ctx.globalAlpha = Math.max(0.15, Math.min(1, a));
      ctx.strokeStyle = color;
      ctx.lineWidth = Math.max(0.8, b.r * 0.32);
      ctx.beginPath();
      ctx.arc(x, y, b.r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = rgba(color, 0.22);
      ctx.fill();
      ell(ctx, x - b.r * 0.32, y - b.r * 0.32, b.r * 0.24, b.r * 0.24, 'rgba(255,255,255,.75)');
    }
    ctx.restore();
  }

  /* Algue / kelp oscillant, dessine depuis sa base. */
  function kelp(ctx, x, baseY, h, t, phase, color) {
    var segs = 7;
    var pts = [];
    for (var i = 0; i <= segs; i++) {
      var k = i / segs;
      var sway = Math.sin(t * 1.05 + (phase || 0) + k * 2.3) * h * 0.075 * k;
      pts.push({ x: x + sway, y: baseY - h * k });
    }
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = color || '#2f7a55';
    ctx.lineWidth = Math.max(2.5, h * 0.035);
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (var j = 1; j < pts.length; j++) {
      var prev = pts[j - 1];
      var cur = pts[j];
      ctx.quadraticCurveTo(prev.x, (prev.y + cur.y) / 2, cur.x, cur.y);
    }
    ctx.stroke();
    ctx.fillStyle = color || '#2f7a55';
    for (var k2 = 2; k2 < pts.length; k2++) {
      var p = pts[k2];
      var side = (k2 % 2 === 0) ? 1 : -1;
      var lw = h * 0.085 * (1 - (k2 / segs) * 0.45);
      var lh = h * 0.028;
      var ang = side * (0.55 + Math.sin(t * 1.3 + phase + k2) * 0.16);
      ell(ctx, p.x + side * lw * 0.65, p.y, lw, lh, color || '#2f7a55', ang);
    }
    ctx.restore();
  }

  /* Aurore boreale (voiles ondulants). */
  function aurora(ctx, env, t, opts) {
    opts = opts || {};
    var W = env.W, H = env.H;
    var bands = opts.bands || [
      { y: 0.10, h: 0.24, color: '#5be3a4', op: 0.16 },
      { y: 0.16, h: 0.20, color: '#f07fd0', op: 0.09 },
      { y: 0.06, h: 0.17, color: '#7fe7ff', op: 0.10 }
    ];
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (var i = 0; i < bands.length; i++) {
      var b = bands[i];
      var p = i * 1.7;
      var top = [];
      var bottom = [];
      var steps = 14;
      for (var s = 0; s <= steps; s++) {
        var x = (s / steps) * W;
        var k = s / steps;
        var yy = b.y * H + Math.sin(k * 6.2 + t * 0.22 + p) * H * 0.025
          + Math.sin(k * 13 - t * 0.17 + p) * H * 0.012;
        var hh = b.h * H * (0.55 + 0.45 * Math.sin(k * 4.8 + t * 0.31 + p + 1));
        top.push({ x: x, y: yy });
        bottom.push({ x: x, y: yy + hh });
      }
      var g = ctx.createLinearGradient(0, b.y * H - H * 0.03, 0, (b.y + b.h) * H);
      g.addColorStop(0, rgba(b.color, 0));
      g.addColorStop(0.25, rgba(b.color, b.op));
      g.addColorStop(0.7, rgba(b.color, b.op * 0.45));
      g.addColorStop(1, rgba(b.color, 0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(top[0].x, top[0].y);
      for (var a = 1; a < top.length; a++) ctx.lineTo(top[a].x, top[a].y);
      for (var z = bottom.length - 1; z >= 0; z--) ctx.lineTo(bottom[z].x, bottom[z].y);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  /* Particules d'ambiance configurees par decor : fireflies, snow, sand,
     plankton, petals, leaves, motes, embers. */
  function particleField(ctx, env, t, configs) {
    if (!configs) return;
    if (!Array.isArray(configs)) configs = [configs];
    var W = env.W, H = env.H;
    for (var ci = 0; ci < configs.length; ci++) {
      var cfg = configs[ci];
      if (!cfg || !cfg.type) continue;
      if (cfg.when === 'night' && !env.night) continue;
      if (cfg.when === 'day' && env.night) continue;
      var count = cfg.count || 30;
      var seed = cfg.seed || 313;
      var type = cfg.type;
      var items = cached('part|' + type + '|' + count + '|' + seed, function () {
        var r = SC.rng(seed);
        return Array.from({ length: count }, function () {
          return {
            x: r(),
            y: r(),
            z: 0.35 + r() * 0.9,
            r: 0.5 + r() * 0.9,
            p: r() * 6.28,
            v: 0.5 + r(),
            d: r() < 0.5 ? -1 : 1
          };
        });
      });
      var color = cfg.color || '#ffffff';
      var color2 = cfg.color2 || color;
      var speed = cfg.speed !== undefined ? cfg.speed : 1;
      var opacity = cfg.opacity !== undefined ? cfg.opacity : 0.75;
      var baseSize = cfg.size || 2;
      var pan = (env.panX || 0) * W;
      ctx.save();
      for (var i = 0; i < items.length; i++) {
        var p = items[i];
        var x, y, a = opacity;
        if (type === 'snow') {
          y = ((p.y + t * 0.028 * p.v * speed) % 1) * H;
          x = ((p.x + t * 0.006 * p.d * speed) % 1 + 1) % 1 * W - pan * 0.01;
          x += Math.sin(t * 0.8 * p.v + p.p) * H * 0.012;
          var r = baseSize * p.r * p.z * (0.7 + env.baseScale * 0.3);
          a = opacity * (0.45 + 0.55 * p.z);
          ell(ctx, x, y, r, r, rgba(color, a));
        } else if (type === 'sand') {
          x = ((p.x + t * 0.16 * p.v * speed) % 1) * W;
          y = p.y * H + Math.sin(t * 0.9 * p.v + p.p) * H * 0.012;
          a = opacity * (0.25 + 0.55 * p.z) * (0.6 + 0.4 * Math.sin(t * 0.7 * p.v + p.p));
          ctx.strokeStyle = rgba(color, Math.max(0.04, a));
          ctx.lineWidth = Math.max(0.8, baseSize * 0.35 * p.z);
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x + 10 + 18 * p.v * p.z * speed, y + Math.sin(t * 1.2 + p.p) * 2);
          ctx.stroke();
        } else if (type === 'fireflies' || type === 'plankton' || type === 'embers') {
          var vert = type === 'plankton' ? -1 : 1;
          x = ((p.x + t * 0.008 * p.d * p.v * speed) % 1 + 1) % 1 * W - pan * 0.02;
          x += Math.sin(t * 0.35 * p.v + p.p) * W * 0.018;
          y = ((p.y + t * 0.006 * vert * p.v * speed) % 1 + 1) % 1 * H
            + Math.sin(t * 0.55 * p.v + p.p) * H * 0.02;
          var pulse = 0.25 + 0.75 * Math.max(0, Math.sin(t * (type === 'embers' ? 1.9 : 1.25) * p.v + p.p));
          var rr = baseSize * p.r * p.z * (0.6 + env.baseScale * 0.4) * (type === 'embers' ? 0.8 : 1);
          a = opacity * pulse;
          if (a > 0.03) {
            glow(ctx, x, y, rr * 4.2, color, a * 0.55);
            ell(ctx, x, y, rr, rr, rgba(color2, Math.min(1, a)));
          }
        } else if (type === 'petals' || type === 'leaves') {
          y = ((p.y + t * 0.032 * p.v * speed) % 1) * H;
          x = ((p.x + t * (type === 'leaves' ? 0.018 : 0.012) * p.d * speed) % 1 + 1) % 1 * W - pan * 0.025;
          x += Math.sin(t * 0.9 * p.v + p.p) * W * 0.02;
          var size = baseSize * p.r * p.z * (type === 'leaves' ? 2.2 : 1.6);
          var rot = t * 0.8 * p.v * p.d + p.p;
          var col = p.d > 0 ? color : color2;
          a = opacity * (0.65 + 0.35 * p.z);
          if (type === 'petals') {
            ell(ctx, x, y, size * 1.5, size * 0.62, rgba(col, a), rot);
          } else {
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(rot);
            ctx.fillStyle = rgba(col, a);
            ctx.beginPath();
            ctx.ellipse(0, 0, size * 1.9, size * 0.72, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = rgba('#000000', a * 0.18);
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(-size * 1.7, 0);
            ctx.lineTo(size * 1.7, 0);
            ctx.stroke();
            ctx.restore();
          }
        } else if (type === 'motes') {
          x = ((p.x + t * 0.004 * p.d * p.v * speed) % 1 + 1) % 1 * W - pan * 0.02;
          y = ((p.y + Math.sin(t * 0.22 * p.v + p.p) * 0.03) % 1 + 1) % 1 * H;
          var rm = baseSize * p.r * p.z * (0.6 + env.baseScale * 0.4);
          a = opacity * (0.3 + 0.4 * Math.max(0, Math.sin(t * 0.6 * p.v + p.p)));
          if (a > 0.03) ell(ctx, x, y, rm, rm, rgba(color, a));
        } else if (type === 'pollen') {
          x = ((p.x + t * 0.012 * p.d * p.v * speed) % 1 + 1) % 1 * W - pan * 0.03;
          x += Math.sin(t * 0.45 * p.v + p.p) * W * 0.015;
          y = ((p.y + t * 0.008 * p.v * speed) % 1 + 1) % 1 * H;
          y += Math.sin(t * 0.6 * p.v + p.p) * H * 0.018;
          var rp = baseSize * p.r * p.z * (0.55 + env.baseScale * 0.3);
          a = opacity * (0.35 + 0.45 * Math.max(0, Math.sin(t * 0.9 * p.v + p.p)));
          if (a > 0.03) {
            glow(ctx, x, y, rp * 3, color, a * 0.35);
            ell(ctx, x, y, rp, rp * 0.8, rgba(color2, a));
          }
        } else if (type === 'sparkles') {
          x = p.x * W - pan * 0.04;
          y = p.y * H;
          var tw = Math.max(0, Math.sin(t * (0.8 + p.v) * speed + p.p));
          a = opacity * tw;
          if (a > 0.05) {
            var rs = baseSize * p.r * p.z * (1 + 1.6 * tw);
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(t * 0.2 * p.d + p.p);
            ctx.fillStyle = rgba(color, a);
            ctx.beginPath();
            ctx.moveTo(0, -rs * 2.2);
            ctx.quadraticCurveTo(rs * 0.25, -rs * 0.25, rs * 2.2, 0);
            ctx.quadraticCurveTo(rs * 0.25, rs * 0.25, 0, rs * 2.2);
            ctx.quadraticCurveTo(-rs * 0.25, rs * 0.25, -rs * 2.2, 0);
            ctx.quadraticCurveTo(-rs * 0.25, -rs * 0.25, 0, -rs * 2.2);
            ctx.fill();
            ctx.restore();
          }
        }
      }
      ctx.restore();
    }
  }

  function shadeColor(color, amt) {
    if (typeof color !== 'string' || !/^#[0-9a-f]{6}$/i.test(color)) return '#4a3a28';
    var n = parseInt(color.slice(1), 16);
    var r = Math.max(0, Math.min(255, Math.round(((n >> 16) & 255) + 255 * amt)));
    var g = Math.max(0, Math.min(255, Math.round(((n >> 8) & 255) + 255 * amt)));
    var b = Math.max(0, Math.min(255, Math.round((n & 255) + 255 * amt)));
    return '#' + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
  }

  // Mesure la boîte englobante du dessin d'un oiseau pour placer les ailes à l'épaule.
  function measureWingAnchor(d) {
    if (d._wingAnchor) return d._wingAnchor;
    var res = { x: 0, y: -34, w: 44, h: 60 };
    try {
      var cv = document.createElement('canvas');
      cv.width = 1024;
      cv.height = 1024;
      var c = cv.getContext('2d', { willReadFrequently: true });
      c.save();
      c.translate(512, 800);
      c.lineJoin = 'round';
      d.draw(c, 0.8, 1, true);
      c.restore();
      var data = c.getImageData(0, 0, 1024, 1024).data;
      var minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9, count = 0;
      for (var y = 0; y < 1024; y += 2) {
        var row = y * 1024 * 4;
        for (var x = 0; x < 1024; x += 2) {
          if (data[row + x * 4 + 3] > 24) {
            count++;
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }
      if (count > 20) {
        var left = minX - 512;
        var right = maxX - 512;
        var top = minY - 800;
        var bottom = maxY - 800;
        var bw = Math.max(8, right - left);
        var bh = Math.max(8, bottom - top);
        res = { x: left + bw * 0.5, y: top + bh * 0.33, w: bw, h: bh };
      }
    } catch (e) {}
    d._wingAnchor = res;
    return res;
  }

  // Ailes d'oiseau génériques : deux ailes emplumées attachées au dos, avec battement.
  function birdWings(ctx, t, o) {
    o = o || {};
    var span = o.span || 42;
    var rate = o.rate || 1.8;
    var amp = o.amp !== undefined ? o.amp : 0.5;
    var phase = o.phase || 0;
    var ox = o.x || 0;
    var oy = o.y !== undefined ? o.y : -4;
    var color = o.color || '#6a5038';
    var colorDark = o.dark || shadeColor(color, -0.2);
    var tip = o.tip || null;
    var glide = o.glide !== undefined ? o.glide : 0.06;
    var flap = Math.sin(t * rate + phase);
    var sweep = 0.12 + glide + flap * amp * 0.42;
    var chord = span * (o.chord || 0.30);
    var feathers = o.feathers !== false;
    ctx.save();
    ctx.translate(ox, oy);
    for (var s = -1; s <= 1; s += 2) {
      ctx.save();
      ctx.scale(s, 1);
      ctx.translate(3, 0);
      ctx.rotate(-sweep);
      var L = span * (s < 0 ? 1.04 : 1);
      ctx.fillStyle = s < 0 ? colorDark : color;
      ctx.beginPath();
      ctx.moveTo(0, -chord * 0.45);
      ctx.quadraticCurveTo(L * 0.28, -chord * 1.25, L * 0.72, -chord * 0.95);
      ctx.quadraticCurveTo(L * 0.9, -chord * 0.82, L * 1.02, -chord * 0.32 - flap * chord * 0.12);
      if (feathers) {
        ctx.quadraticCurveTo(L * 0.92, chord * 0.02, L * 0.84, chord * 0.1);
        ctx.quadraticCurveTo(L * 0.88, chord * 0.34, L * 0.7, chord * 0.36);
        ctx.quadraticCurveTo(L * 0.72, chord * 0.58, L * 0.52, chord * 0.55);
        ctx.quadraticCurveTo(L * 0.5, chord * 0.78, L * 0.3, chord * 0.66);
        ctx.quadraticCurveTo(L * 0.14, chord * 0.58, 0, chord * 0.28);
      } else {
        ctx.quadraticCurveTo(L * 0.86, chord * 0.35, L * 0.7, chord * 0.24);
        ctx.quadraticCurveTo(L * 0.5, chord * 0.65, L * 0.34, chord * 0.35);
        ctx.quadraticCurveTo(L * 0.2, chord * 0.7, 0, chord * 0.28);
      }
      ctx.closePath();
      ctx.fill();
      if (tip) {
        ctx.fillStyle = tip;
        ctx.beginPath();
        ctx.moveTo(L * 0.68, -chord * 0.92);
        ctx.quadraticCurveTo(L * 0.9, -chord * 0.82, L * 1.02, -chord * 0.32 - flap * chord * 0.12);
        ctx.quadraticCurveTo(L * 0.92, chord * 0.02, L * 0.84, chord * 0.1);
        ctx.quadraticCurveTo(L * 0.78, chord * 0.3, L * 0.66, chord * 0.34);
        ctx.quadraticCurveTo(L * 0.72, -chord * 0.2, L * 0.68, -chord * 0.92);
        ctx.closePath();
        ctx.fill();
      }
      if (feathers) {
        ctx.strokeStyle = 'rgba(40,28,16,.22)';
        ctx.lineWidth = Math.max(1, chord * 0.08);
        for (var k = 0; k < 3; k++) {
          var u = 0.3 + k * 0.2;
          ctx.beginPath();
          ctx.moveTo(L * u, -chord * 0.2);
          ctx.quadraticCurveTo(L * (u + 0.1), chord * 0.18, L * (u + 0.12), chord * 0.5);
          ctx.stroke();
        }
      }
      ctx.strokeStyle = 'rgba(255,255,255,.14)';
      ctx.lineWidth = Math.max(1, chord * 0.07);
      ctx.beginPath();
      ctx.moveTo(L * 0.06, -chord * 0.55);
      ctx.quadraticCurveTo(L * 0.3, -chord * 1.12, L * 0.68, -chord * 0.9);
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  var SC = global.SC = global.SC || {};
  SC.draw = SC.draw || {};
  SC.ell = ell;
  SC.rr = rr;
  SC.rrPath = rrPath;
  SC.line = line;
  SC.eye = eye;
  SC.rgba = rgba;
  SC.draw.glow = glow;
  SC.draw.waterRays = waterRays;
  SC.draw.caustics = caustics;
  SC.draw.bubbles = bubbles;
  SC.draw.kelp = kelp;
  SC.draw.aurora = aurora;
  SC.draw.particles = particleField;
  SC.draw.birdWings = birdWings;
  SC.draw.measureWingAnchor = measureWingAnchor;
  SC.draw.montagneWings = birdWings;
})(window);
