(function (global) {
  'use strict';

  var SC = global.SC = global.SC || {};
  var active = null;

  function makeBuffer(ac, kind) {
    var seconds = 3;
    var len = Math.floor(ac.sampleRate * seconds);
    var buf = ac.createBuffer(1, len, ac.sampleRate);
    var d = buf.getChannelData(0);
    var last = 0;
    var b0 = 0, b1 = 0, b2 = 0;
    for (var i = 0; i < len; i++) {
      var white = Math.random() * 2 - 1;
      if (kind === 'brown') {
        last = (last + 0.02 * white) / 1.02;
        d[i] = last * 3.2;
      } else if (kind === 'pink') {
        b0 = 0.99765 * b0 + white * 0.0990460;
        b1 = 0.96300 * b1 + white * 0.2965164;
        b2 = 0.57000 * b2 + white * 1.0526913;
        d[i] = (b0 + b1 + b2 + white * 0.1848) * 0.18;
      } else {
        d[i] = white * 0.55;
      }
    }
    return buf;
  }

  function getBuffer(ac, a, kind) {
    if (!a.buffers[kind]) a.buffers[kind] = makeBuffer(ac, kind);
    return a.buffers[kind];
  }

  function track(a, node) {
    a.nodes.push(node);
    return node;
  }

  function noise(ac, a, opts) {
    var src = ac.createBufferSource();
    src.buffer = getBuffer(ac, a, opts.kind || 'pink');
    src.loop = true;
    var node = src;
    if (opts.filter) {
      var f = ac.createBiquadFilter();
      f.type = opts.filter;
      f.frequency.value = opts.freq || 600;
      f.Q.value = opts.q !== undefined ? opts.q : 0.7;
      node.connect(f);
      node = f;
      if (opts.freqLfo) {
        var fLfo = ac.createOscillator();
        fLfo.type = 'sine';
        fLfo.frequency.value = opts.freqLfo.rate || 0.1;
        var fDepth = ac.createGain();
        fDepth.gain.value = opts.freqLfo.depth || 100;
        fLfo.connect(fDepth);
        fDepth.connect(f.frequency);
        fLfo.start();
        track(a, fLfo);
        track(a, fDepth);
      }
      track(a, f);
    }
    var g = ac.createGain();
    g.gain.value = opts.gain !== undefined ? opts.gain : 0.1;
    node.connect(g);
    if (opts.lfo) {
      var lfo = ac.createOscillator();
      lfo.type = opts.lfo.type || 'sine';
      lfo.frequency.value = opts.lfo.rate || 0.12;
      var depth = ac.createGain();
      depth.gain.value = opts.lfo.depth !== undefined ? opts.lfo.depth : (opts.gain || 0.1) * 0.5;
      lfo.connect(depth);
      depth.connect(g.gain);
      lfo.start();
      track(a, lfo);
      track(a, depth);
    }
    track(a, g);
    g.connect(a.master);
    track(a, src);
    src.start();
  }

  function tone(ac, a, opts) {
    var osc = ac.createOscillator();
    osc.type = opts.type || 'sine';
    osc.frequency.value = opts.freq || 220;
    var g = ac.createGain();
    g.gain.value = opts.gain !== undefined ? opts.gain : 0.02;
    osc.connect(g);
    if (opts.vibrato) {
      var v = ac.createOscillator();
      v.type = 'sine';
      v.frequency.value = opts.vibrato.rate || 0.2;
      var vd = ac.createGain();
      vd.gain.value = opts.vibrato.depth || 10;
      v.connect(vd);
      vd.connect(osc.frequency);
      v.start();
      track(a, v);
      track(a, vd);
    }
    if (opts.tremolo) {
      var tLfo = ac.createOscillator();
      tLfo.type = 'sine';
      tLfo.frequency.value = opts.tremolo.rate || 0.15;
      var td = ac.createGain();
      td.gain.value = opts.tremolo.depth !== undefined ? opts.tremolo.depth : (opts.gain || 0.02) * 0.5;
      tLfo.connect(td);
      td.connect(g.gain);
      tLfo.start();
      track(a, tLfo);
      track(a, td);
    }
    track(a, g);
    g.connect(a.master);
    track(a, osc);
    osc.start();
  }

  var builders = {
    savane: function (ac, a) {
      noise(ac, a, { kind: 'brown', filter: 'lowpass', freq: 420, gain: 0.2, lfo: { rate: 0.09, depth: 0.07 } });
      noise(ac, a, { kind: 'pink', filter: 'bandpass', freq: 900, q: 0.8, gain: 0.035, lfo: { rate: 0.17, depth: 0.025 } });
      tone(ac, a, { type: 'sine', freq: 62, gain: 0.018, tremolo: { rate: 0.07, depth: 0.01 } });
    },
    ferme: function (ac, a) {
      noise(ac, a, { kind: 'pink', filter: 'lowpass', freq: 520, gain: 0.13, lfo: { rate: 0.11, depth: 0.05 } });
      noise(ac, a, { kind: 'white', filter: 'bandpass', freq: 2100, q: 0.9, gain: 0.028, lfo: { rate: 0.23, depth: 0.018 } });
      tone(ac, a, { type: 'triangle', freq: 131, gain: 0.012, vibrato: { rate: 0.16, depth: 4 }, tremolo: { rate: 0.09, depth: 0.008 } });
    },
    foret: function (ac, a) {
      noise(ac, a, { kind: 'white', filter: 'highpass', freq: 1700, gain: 0.028, lfo: { rate: 0.13, depth: 0.014 } });
      noise(ac, a, { kind: 'pink', filter: 'lowpass', freq: 680, gain: 0.12, lfo: { rate: 0.08, depth: 0.05 } });
      noise(ac, a, { kind: 'brown', filter: 'lowpass', freq: 190, gain: 0.07 });
    },
    lac: function (ac, a) {
      noise(ac, a, { kind: 'pink', filter: 'bandpass', freq: 1150, q: 2.2, gain: 0.08, lfo: { rate: 0.55, depth: 0.045 } });
      noise(ac, a, { kind: 'white', filter: 'highpass', freq: 2800, gain: 0.018, lfo: { rate: 0.3, depth: 0.01 } });
      noise(ac, a, { kind: 'brown', filter: 'lowpass', freq: 320, gain: 0.055, lfo: { rate: 0.12, depth: 0.02 } });
    },
    desert: function (ac, a) {
      noise(ac, a, { kind: 'pink', filter: 'lowpass', freq: 290, gain: 0.17, lfo: { rate: 0.07, depth: 0.08 } });
      noise(ac, a, { kind: 'white', filter: 'bandpass', freq: 760, q: 4, gain: 0.022, freqLfo: { rate: 0.09, depth: 240 }, lfo: { rate: 0.05, depth: 0.014 } });
      tone(ac, a, { type: 'sine', freq: 58, gain: 0.015, tremolo: { rate: 0.11, depth: 0.008 } });
    },
    jungle: function (ac, a) {
      noise(ac, a, { kind: 'pink', filter: 'lowpass', freq: 720, gain: 0.13, lfo: { rate: 0.1, depth: 0.05 } });
      noise(ac, a, { kind: 'white', filter: 'bandpass', freq: 1900, q: 1.1, gain: 0.028, lfo: { rate: 0.29, depth: 0.018 } });
      tone(ac, a, { type: 'sine', freq: 1250, gain: 0.011, vibrato: { rate: 0.37, depth: 130 }, tremolo: { rate: 1.9, depth: 0.008 } });
      tone(ac, a, { type: 'triangle', freq: 92, gain: 0.014, tremolo: { rate: 0.08, depth: 0.007 } });
    },
    banquise: function (ac, a) {
      noise(ac, a, { kind: 'white', filter: 'bandpass', freq: 520, q: 5, gain: 0.1, freqLfo: { rate: 0.08, depth: 220 }, lfo: { rate: 0.06, depth: 0.06 } });
      noise(ac, a, { kind: 'pink', filter: 'lowpass', freq: 190, gain: 0.12, lfo: { rate: 0.05, depth: 0.05 } });
      tone(ac, a, { type: 'sine', freq: 54, gain: 0.022, tremolo: { rate: 0.09, depth: 0.01 } });
    },
    ocean: function (ac, a) {
      noise(ac, a, { kind: 'brown', filter: 'lowpass', freq: 520, gain: 0.16, lfo: { rate: 0.11, depth: 0.09 } });
      noise(ac, a, { kind: 'white', filter: 'bandpass', freq: 720, q: 0.8, gain: 0.055, lfo: { rate: 0.11, depth: 0.04 } });
      tone(ac, a, { type: 'sine', freq: 46, gain: 0.03, tremolo: { rate: 0.06, depth: 0.012 } });
    },
    abysses: function (ac, a) {
      noise(ac, a, { kind: 'brown', filter: 'lowpass', freq: 95, gain: 0.22, lfo: { rate: 0.07, depth: 0.06 } });
      tone(ac, a, { type: 'sine', freq: 48, gain: 0.055, tremolo: { rate: 0.08, depth: 0.02 } });
      tone(ac, a, { type: 'sine', freq: 72, gain: 0.022, tremolo: { rate: 0.13, depth: 0.014 } });
    },
    noel: function (ac, a) {
      noise(ac, a, { kind: 'pink', filter: 'lowpass', freq: 420, gain: 0.12, lfo: { rate: 0.08, depth: 0.05 } });
      noise(ac, a, { kind: 'white', filter: 'bandpass', freq: 1800, q: 2, gain: 0.016, lfo: { rate: 0.13, depth: 0.01 } });
      tone(ac, a, { type: 'triangle', freq: 73.4, gain: 0.014, tremolo: { rate: 0.07, depth: 0.006 } });
      tone(ac, a, { type: 'sine', freq: 1174.66, gain: 0.007, tremolo: { rate: 0.25, depth: 0.006 } });
      tone(ac, a, { type: 'sine', freq: 1567.98, gain: 0.005, tremolo: { rate: 0.18, depth: 0.004 } });
    },
    halloween: function (ac, a) {
      noise(ac, a, { kind: 'pink', filter: 'lowpass', freq: 360, gain: 0.14, lfo: { rate: 0.07, depth: 0.06 } });
      noise(ac, a, { kind: 'white', filter: 'bandpass', freq: 1350, q: 1.4, gain: 0.022, lfo: { rate: 0.21, depth: 0.014 } });
      tone(ac, a, { type: 'triangle', freq: 98, gain: 0.014, tremolo: { rate: 0.08, depth: 0.007 } });
      tone(ac, a, { type: 'sine', freq: 523.25, gain: 0.005, tremolo: { rate: 1.7, depth: 0.004 } });
      tone(ac, a, { type: 'sine', freq: 659.25, gain: 0.004, tremolo: { rate: 1.3, depth: 0.003 } });
    },
    microcosmos: function (ac, a) {
      noise(ac, a, { kind: 'white', filter: 'highpass', freq: 2300, gain: 0.022, lfo: { rate: 0.16, depth: 0.012 } });
      noise(ac, a, { kind: 'pink', filter: 'lowpass', freq: 880, gain: 0.075, lfo: { rate: 0.12, depth: 0.032 } });
      tone(ac, a, { type: 'sine', freq: 1175, gain: 0.006, vibrato: { rate: 0.5, depth: 80 }, tremolo: { rate: 2.8, depth: 0.004 } });
      tone(ac, a, { type: 'triangle', freq: 196, gain: 0.011, tremolo: { rate: 0.15, depth: 0.005 } });
    },
    maison: function (ac, a) {
      noise(ac, a, { kind: 'brown', filter: 'lowpass', freq: 380, gain: 0.1, lfo: { rate: 0.07, depth: 0.04 } });
      noise(ac, a, { kind: 'pink', filter: 'lowpass', freq: 1200, gain: 0.04, lfo: { rate: 0.14, depth: 0.018 } });
      noise(ac, a, { kind: 'white', filter: 'bandpass', freq: 2400, q: 2.5, gain: 0.014, lfo: { rate: 0.19, depth: 0.01 } });
      tone(ac, a, { type: 'sine', freq: 261.63, gain: 0.005, tremolo: { rate: 0.21, depth: 0.004 } });
      tone(ac, a, { type: 'sine', freq: 329.63, gain: 0.004, tremolo: { rate: 0.17, depth: 0.003 } });
    },
    montagne: function (ac, a) {
      noise(ac, a, { kind: 'white', filter: 'highpass', freq: 2600, gain: 0.024, lfo: { rate: 0.09, depth: 0.012 } });
      noise(ac, a, { kind: 'pink', filter: 'bandpass', freq: 1600, q: 1.2, gain: 0.042, lfo: { rate: 0.42, depth: 0.024 } });
      noise(ac, a, { kind: 'brown', filter: 'lowpass', freq: 240, gain: 0.075, lfo: { rate: 0.06, depth: 0.03 } });
      tone(ac, a, { type: 'sine', freq: 82, gain: 0.012, tremolo: { rate: 0.08, depth: 0.005 } });
    },
    imaginaire: function (ac, a) {
      noise(ac, a, { kind: 'pink', filter: 'highpass', freq: 1400, gain: 0.024, lfo: { rate: 0.11, depth: 0.012 } });
      tone(ac, a, { type: 'sine', freq: 523.25, gain: 0.006, tremolo: { rate: 0.31, depth: 0.004 } });
      tone(ac, a, { type: 'sine', freq: 659.25, gain: 0.005, tremolo: { rate: 0.27, depth: 0.0035 } });
      tone(ac, a, { type: 'sine', freq: 783.99, gain: 0.004, tremolo: { rate: 0.23, depth: 0.003 } });
      tone(ac, a, { type: 'triangle', freq: 130.81, gain: 0.009, tremolo: { rate: 0.09, depth: 0.004 } });
    },
    prehistoire: function (ac, a) {
      noise(ac, a, { kind: 'brown', filter: 'lowpass', freq: 120, gain: 0.2, lfo: { rate: 0.05, depth: 0.08 } });
      noise(ac, a, { kind: 'pink', filter: 'lowpass', freq: 560, gain: 0.1, lfo: { rate: 0.09, depth: 0.045 } });
      noise(ac, a, { kind: 'white', filter: 'bandpass', freq: 1700, q: 1.1, gain: 0.026, lfo: { rate: 0.21, depth: 0.018 } });
      tone(ac, a, { type: 'sine', freq: 44, gain: 0.03, tremolo: { rate: 0.07, depth: 0.01 } });
      tone(ac, a, { type: 'triangle', freq: 98, gain: 0.012, tremolo: { rate: 0.11, depth: 0.006 } });
    }
  };
  builders.profondeurs = builders.abysses;

  function stop() {
    if (!active) return;
    var a = active;
    active = null;
    var ac = a.ac;
    try {
      var now = ac.currentTime;
      a.master.gain.cancelScheduledValues(now);
      a.master.gain.setValueAtTime(Math.max(0.0001, a.master.gain.value), now);
      a.master.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
      for (var i = 0; i < a.nodes.length; i++) {
        var n = a.nodes[i];
        try {
          if (typeof n.stop === 'function') n.stop(now + 0.45);
          else if (typeof n.disconnect === 'function') n.disconnect();
        } catch (e) {}
      }
      setTimeout(function () {
        try { a.master.disconnect(); } catch (e) {}
        for (var j = 0; j < a.nodes.length; j++) {
          try { a.nodes[j].disconnect(); } catch (e) {}
        }
      }, 550);
    } catch (e) {}
  }

  function start(ac, name) {
    if (!ac) return;
    stop();
    var build = builders[name] || builders[SC.ambience && SC.ambience.defaultPreset] || builders.savane;
    var master = ac.createGain();
    master.gain.value = 0.0001;
    master.connect(ac.destination);
    var a = { ac: ac, master: master, nodes: [], buffers: {} };
    active = a;
    try {
      build(ac, a);
      var now = ac.currentTime;
      master.gain.exponentialRampToValueAtTime(0.85, now + 1.8);
    } catch (e) {
      stop();
    }
  }

  SC.ambience = {
    defaultPreset: 'savane',
    presets: Object.keys(builders),
    start: start,
    stop: stop,
    current: function () { return active ? true : false; }
  };
})(window);
