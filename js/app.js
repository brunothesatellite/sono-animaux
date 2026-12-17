(function () {
  'use strict';

  var SC = window.SC;
  var RARITY = SC.RARITY;
  var $ = function (id) { return document.getElementById(id); };
  var clamp = SC.clamp;
  var easeOut = SC.easeOut;

  // ---------- Persistance ----------
  var KEY = 'sono-animaux.v2';
  var OLD_KEY = 'sono-animaux.v1';
  var LIMITS = [0.14, 0.30, 0.50, 0.72];
  var PATIENCE = [[1.6, 5, 0.5], [0.5, 0.6, 0.35], [0.2, 0.24, 0.25]];
  var AFTER_NOTES = [
    "Après un bruit, les animaux reviennent un par un, les communs d'abord.",
    "Après un bruit, les animaux reviennent par petits groupes.",
    "Après un bruit, tous les animaux reviennent ensemble."
  ];
  var saved = {
    album: {},
    best: 0,
    scene: null,
    settings: { limit: 0.30, speed: 1, sounds: true, sim: false, look: 'day', patience: 0, afterNoise: 0 }
  };
  (function loadSaved() {
    var raw = null;
    try { raw = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
    var fromV1 = false;
    if (!raw) {
      try { raw = JSON.parse(localStorage.getItem(OLD_KEY) || 'null'); } catch (e) {}
      fromV1 = !!raw;
    }
    if (!raw || typeof raw !== 'object') return;
    if (Array.isArray(raw.album)) {
      raw.album.forEach(function (k) {
        if (SC.getAnimal(k)) saved.album[k] = 1;
      });
    } else if (raw.album && typeof raw.album === 'object') {
      Object.keys(raw.album).forEach(function (k) {
        var n = Math.floor(Number(raw.album[k]));
        if (SC.getAnimal(k) && n > 0) saved.album[k] = n;
      });
    }
    if (typeof raw.best === 'number') saved.best = raw.best;
    if (typeof raw.scene === 'string') saved.scene = raw.scene;
    if (raw.settings && typeof raw.settings === 'object') Object.assign(saved.settings, raw.settings);
    var s = saved.settings;
    // Migration de l'ancienne échelle 0..100 vers l'échelle 0..1 (seuil dB équivalent)
    if (fromV1 || Number(s.limit) > 1) {
      var old = Number(s.limit);
      if (!isFinite(old)) old = 26;
      var dbAbove = (old - 6) / 2.6;
      s.limit = clamp((dbAbove - 3) / 50, 0.04, 0.96);
    }
    s.limit = clamp(Number(s.limit) || 0.30, 0.04, 0.96);
    s.speed = Number(s.speed) || 1;
    s.patience = clamp(Math.round(Number(s.patience) || 0), 0, 2);
    s.afterNoise = clamp(Math.round(Number(s.afterNoise) || 0), 0, 2);
    s.sounds = s.sounds !== false;
    s.sim = !!s.sim;
    s.look = s.look === 'night' ? 'night' : 'day';
  })();

  function persist() {
    try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {}
  }

  function albumCount(key) {
    return saved.album[key] || 0;
  }

  function albumSeen() {
    return Object.keys(saved.album).filter(function (k) { return saved.album[k] > 0; }).length;
  }

  function addEncounter(key) {
    var prev = saved.album[key] || 0;
    saved.album[key] = prev + 1;
    return prev === 0;
  }

  // ---------- Canvas & etat ----------
  var canvas = $('scene');
  var ctx = canvas.getContext('2d');
  var W = 0, H = 0, DPR = 1, baseScale = 1;

  var state = {
    mode: 'idle',
    t: 0,
    sceneId: null,
    scene: null,
    animals: [],
    drawOrder: [],
    noise: 0,
    bucket: 0,
    retreating: false,
    retreatClock: 0,
    noiseEpisodeAlerted: false,
    episodeDepartures: 0,
    emptyNotified: false,
    night: saved.settings.look === 'night',
    limit: saved.settings.limit,
    patience: saved.settings.patience,
    afterNoise: saved.settings.afterNoise,
    speed: saved.settings.speed,
    sounds: saved.settings.sounds,
    sim: !!saved.settings.sim,
    simValue: 6,
    mic: 'off',
    meter: 'off',
    meterLabel: '',
    meterDb: null,
    elapsed: 0,
    duration: 300,
    calmSeconds: 0,
    newDiscoveries: 0,
    sessionFound: new Set(),
    phase: 0,
    spawnClock: 0,
    firstTick: true,
    hides: [],
    microClock: 0,
    microNextAt: 8,
    microActive: null,
    finaleDone: false,
    finaleT: 0,
    finaleActive: false,
    uiAcc: 0,
    panX: 0,
    pointerNx: 0,
    paceStep: 0.047
  };

  function sceneLook(sc) {
    if (!sc) return 'both';
    if (sc.look === 'day' || sc.look === 'night' || sc.look === 'dark') return sc.look;
    if (sc.night) return 'night';
    if (sc.dark) return 'dark';
    return 'both';
  }

  function sceneSupportsLookToggle(sc) {
    return sceneLook(sc) === 'both';
  }

  function effectiveNightForScene(sc) {
    var look = sceneLook(sc);
    if (look === 'night') return true;
    if (look === 'day' || look === 'dark') return false;
    return state.night;
  }

  function selectScene(id) {
    if (!SC.isImplemented(id)) id = SC.sceneOrder[0];
    state.sceneId = id;
    state.scene = SC.scene(id);
    saved.scene = id;
    persist();
    buildRuntimeAnimals();
    updateCastLabels();
    updatePaceNote();
    syncLookControls();
  }

  function castPlural() {
    return state.scene && state.scene.castLabel ? state.scene.castLabel : 'animaux';
  }

  function castOne() {
    return state.scene && state.scene.castOne ? state.scene.castOne : 'animal';
  }

  function capWord(s) {
    return s ? s.charAt(0).toUpperCase() + s.slice(1) : '';
  }

  function updateCastLabels() {
    var plural = castPlural();
    var one = castOne();
    var fem = plural === 'créatures' || one === 'créature';
    var hudA = $('hudA');
    if (hudA) hudA.title = capWord(plural) + ' rencontr' + (fem ? 'ées' : 'és');
    var lead = $('lead');
    if (lead) lead.textContent = "Plus on est calme, plus les " + plural + " osent sortir de leur cachette et s'installer autour de toi.";
    var albumTitle = $('albumTitle');
    if (albumTitle) albumTitle.textContent = "L'album des " + plural;
    var introLead = $('albumIntroLead');
    if (introLead) introLead.textContent = 'Chaque ' + one + ' découvert' + (fem ? 'e' : '') + ' rejoint ton album pour toujours.';
    var btn = $('btnAlbum0');
    if (btn) {
      var albumTotal = SC.animals.length;
      var seen = albumSeen();
      btn.textContent = seen
        ? "Voir l'album des " + plural + ' (' + seen + '/' + albumTotal + ')'
        : "Voir l'album des " + plural;
    }
  }

  function motionOf(def) {
    return def.motion || 'ground';
  }

  function buildHides(list) {
    if (state.scene && Array.isArray(state.scene.hides) && state.scene.hides.length) {
      return state.scene.hides.map(function (h, i) {
        return {
          id: h.id || ('hide' + i),
          x: typeof h.x === 'number' ? h.x : 0.5,
          row: typeof h.row === 'number' ? h.row : undefined,
          type: h.type || 'ground',
          cap: Math.max(1, Math.floor(Number(h.cap) || 1)),
          maxSize: typeof h.maxSize === 'number' ? h.maxSize : undefined,
          minSize: typeof h.minSize === 'number' ? h.minSize : undefined,
          only: h.only ? (Array.isArray(h.only) ? h.only : [h.only]) : null,
          fav: h.fav ? (Array.isArray(h.fav) ? h.fav : [h.fav]) : null,
          source: h.source || null
        };
      });
    }
    var map = {};
    var out = [];
    list.forEach(function (def) {
      var motion = motionOf(def);
      if (motion === 'fly' || motion === 'climb') return;
      var hx = typeof def.hideX === 'number' ? def.hideX : def.x;
      if (motion === 'burrow' && typeof def.burrowX === 'number') hx = def.burrowX;
      var type = motion === 'burrow' ? 'burrow' : motion === 'swim' ? 'water' : motion === 'float' ? 'air' : 'ground';
      var row = typeof def.row === 'number' ? def.row : 0;
      var key = row + '|' + type + '|' + Math.round(hx * 100);
      var cap = def.size < 85 ? 2 : 1;
      if (!map[key]) {
        map[key] = {
          id: key, x: hx, row: row, type: type, cap: cap,
          maxSize: def.size * 1.15, minSize: undefined, only: null,
          fav: null, source: def.id
        };
        out.push(map[key]);
      } else {
        map[key].maxSize = Math.max(map[key].maxSize, def.size * 1.15);
        if (def.size < 85) map[key].cap = Math.min(3, map[key].cap + 1);
      }
    });
    return out;
  }

  function buildRuntimeAnimals() {
    var list = state.scene ? state.scene.animals : [];
    var n = list.length;
    state.paceStep = n > 1 ? (0.9 - 0.012) / (n - 1) : 0.9;
    state.animals = list.map(function (def, i) {
      return {
        def: def,
        idx: i,
        stage: 0,
        emerge: 0,
        hidden: false,
        leaving: false,
        rest: false,
        order: Math.random(),
        returnAt: 0,
        returnStage: 0,
        hideX: typeof def.hideX === 'number' ? def.hideX : undefined,
        burrowX: typeof def.burrowX === 'number' ? def.burrowX : undefined,
        hideSpot: null,
        edgeHide: false,
        resting: false,
        notified: false,
        box: null,
        phase: i * 1.73
      };
    });
    state.hides = buildHides(list);
    state.noise = 0;
    state.bucket = 0;
    state.retreating = false;
    state.retreatClock = 0;
    state.noiseEpisodeAlerted = false;
    state.episodeDepartures = 0;
    state.emptyNotified = false;
    clearTimeout(noiseToastTimer);
    state.spawnClock = 0;
    state.firstTick = true;
    state.phase = 0;
    state.sessionFound = new Set();
    state.calmSeconds = 0;
    state.newDiscoveries = 0;
    state.microActive = null;
    state.microClock = 0;
    state.microNextAt = 6 + Math.random() * 4;
    state.finaleDone = false;
    state.finaleT = 0;
    state.finaleActive = false;
    state.drawOrder = [];
    if ($('hudN')) updateHudCounts();
  }

  function coversFor(an) {
    var def = an.def;
    var motion = motionOf(def);
    if (motion === 'fly' || motion === 'climb') return [];
    var want = motion === 'burrow' ? ['burrow']
      : motion === 'swim' ? ['water']
        : motion === 'float' ? ['air', 'ground', 'water']
          : ['ground'];
    return state.hides.filter(function (h) {
      if (want.indexOf(h.type) === -1) return false;
      if (h.row !== undefined && (def.row || 0) !== h.row) return false;
      if (h.only && h.only.indexOf(def.id) === -1) return false;
      if (h.maxSize !== undefined && def.size > h.maxSize) return false;
      if (h.minSize !== undefined && def.size < h.minSize) return false;
      var used = state.animals.filter(function (o) { return o !== an && o.hideSpot === h; }).length;
      return used < h.cap;
    });
  }

  function edgeHideFor(an) {
    var d = an.def;
    return { id: 'edge', x: d.x < 0.5 ? -0.08 : 1.08, row: d.row || 0, type: 'edge', cap: 99, edge: true };
  }

  function chooseHide(an) {
    var d = an.def;
    var motion = motionOf(d);
    if (motion === 'fly' || motion === 'climb') {
      an.hideSpot = null;
      an.hideX = typeof d.hideX === 'number' ? d.hideX : an.hideX;
      an.burrowX = typeof d.burrowX === 'number' ? d.burrowX : an.burrowX;
      an.edgeHide = false;
      return;
    }
    var covers = coversFor(an);
    var best = null;
    var bestScore = Infinity;
    for (var i = 0; i < covers.length; i++) {
      var h = covers[i];
      var score = Math.abs(h.x - d.x) + Math.abs((h.row || 0) - (d.row || 0)) * 0.6;
      if (h.fav && h.fav.indexOf(d.id) !== -1) score -= 1;
      if (h.source === d.id) score -= 2;
      if (h.edge) score += 0.2;
      if (score < bestScore) {
        bestScore = score;
        best = h;
      }
    }
    if (!best) best = edgeHideFor(an);
    an.hideSpot = best;
    an.edgeHide = !!best.edge;
    if (motion === 'burrow') {
      an.burrowX = best.x;
      an.hideX = typeof d.hideX === 'number' ? d.hideX : best.x;
    } else {
      an.hideX = best.x;
      an.burrowX = typeof d.burrowX === 'number' ? d.burrowX : best.x;
    }
  }

  // ---------- Son (Web Audio, tout est genere sur l'appareil) ----------
  var audioCtx = null;
  var analyser = null;
  var micStream = null;
  var timeBuf = null;
  var baselineDb = null;
  var meterSession = null;

  function ensureAudio() {
    if (!audioCtx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(function () {});
    return audioCtx;
  }

  function startAmbience() {
    var ac = ensureAudio();
    if (!ac || !state.sounds || !SC.ambience) return;
    if (SC.ambience.current()) return;
    var preset = (state.scene && state.scene.ambience) || 'savane';
    SC.ambience.start(ac, preset);
  }

  function stopAmbience() {
    if (SC.ambience) SC.ambience.stop();
  }

  function chime() {
    if (!state.sounds) return;
    var ac = ensureAudio();
    if (!ac) return;
    var now = ac.currentTime;
    [523.25, 659.25, 783.99].forEach(function (f, i) {
      var o = ac.createOscillator();
      var g = ac.createGain();
      o.type = 'sine';
      o.frequency.value = f;
      var t0 = now + i * 0.11;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(0.11, t0 + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.85);
      o.connect(g);
      g.connect(ac.destination);
      o.start(t0);
      o.stop(t0 + 0.95);
    });
  }

  function stopMic() {
    if (micStream) {
      try { micStream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}
    }
    micStream = null;
    analyser = null;
    timeBuf = null;
    if (state.mic === 'on' || state.mic === 'pending') state.mic = 'off';
  }

  async function enableMic() {
    if (state.mic === 'on' || state.mic === 'pending') return;
    if (state.meter === 'on' || state.meter === 'pending') await disconnectMeter(true);
    state.mic = 'pending';
    updateMicUI();
    try {
      if (!window.isSecureContext || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        var insecure = new Error('Le micro nécessite une page sécurisée (https:// ou localhost).');
        insecure.name = 'InsecureContext';
        throw insecure;
      }
      try {
        micStream = await navigator.mediaDevices.getUserMedia({
          audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false }
        });
      } catch (constraintErr) {
        if (!/Overconstrained|TypeError/.test(constraintErr && constraintErr.name)) throw constraintErr;
        micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      }
      if (state.meter === 'on' || state.meter === 'pending') {
        stopMic();
        updateMicUI();
        return;
      }
      var ac = ensureAudio();
      if (!ac) throw new Error('no audio context');
      await ac.resume().catch(function () {});
      var src = ac.createMediaStreamSource(micStream);
      analyser = ac.createAnalyser();
      analyser.fftSize = 1024;
      analyser.smoothingTimeConstant = 0.55;
      src.connect(analyser);
      timeBuf = new Float32Array(analyser.fftSize);
      baselineDb = null;
      state.mic = 'on';
      state.sim = false;
      saved.settings.sim = false;
      persist();
      var mh = $('michelp');
      if (mh) mh.hidden = true;
      startAmbience();
    } catch (err) {
      state.mic = 'error';
      state.sim = true;
      saved.settings.sim = true;
      persist();
      showMicHelp(err);
      toast('Micro indisponible : bruit simulé activé');
    }
    updateMicUI();
  }

  function showMicHelp(err) {
    var el = $('michelp');
    if (!el) return;
    var name = (err && err.name) || 'Error';
    var msg = (err && err.message) || '';
    var mac = /Mac/i.test(navigator.userAgent);
    var ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (mac && navigator.maxTouchPoints > 1);
    var title = 'Le micro est bloqué';
    var why = "Le navigateur n'a pas pu accéder au micro. Tu peux continuer avec le bruit simulé.";
    var steps = [];
    if (name === 'InsecureContext' || !window.isSecureContext || location.protocol === 'file:') {
      title = 'Le micro a besoin de HTTPS';
      why = "Le micro n'est disponible que sur une adresse https:// ou sur localhost (ou 127.0.0.1).";
      steps = [
        'Ouvre la page depuis une adresse https:// ou http://localhost.',
        'Sur ordinateur, tu peux sinon lancer le serveur local fourni avec le jeu.',
        'Réessaie ensuite avec le bouton ci-dessous.'
      ];
    } else if (/NotAllowed|Security|PermissionDenied/.test(name)) {
      title = 'Le micro est bloqué';
      why = "L'autorisation du micro a été refusée ou fermée.";
      if (ios) {
        steps = [
          "Ouvre Réglages > Safari (ou ton navigateur) et autorise le micro pour ce site.",
          'Recharge la page puis appuie sur Réessayer le micro.'
        ];
      } else if (mac) {
        steps = [
          'Menu Apple > Réglages Système > Confidentialité et sécurité > Microphone.',
          'Active le micro pour ton navigateur, quitte-le puis rouvre-le.',
          'Appuie sur Réessayer le micro.'
        ];
      } else {
        steps = [
          "Dans la barre d'adresse, clique sur l'icône à gauche du site (cadenas, réglages ou micro).",
          'Autorise le micro pour ce site, puis recharge la page.',
          'Appuie sur Réessayer le micro.'
        ];
      }
    } else if (/NotFound|DevicesNotFound|Overconstrained/.test(name)) {
      title = 'Aucun micro trouvé';
      why = "Le navigateur ne détecte pas de micro.";
      steps = [
        "Vérifie qu'un micro est branché ou intégré à l'appareil.",
        'Sur ordinateur, branche un micro USB ou un sonomètre puis réessaie.',
        'Tu peux aussi activer le bruit simulé pour découvrir le jeu.'
      ];
    } else if (/NotReadable|TrackStart|Abort/.test(name)) {
      title = 'Le micro est occupé';
      why = "Un autre logiciel utilise peut-être le micro.";
      steps = [
        'Ferme les autres applications qui utilisent le micro (visio, enregistreur…).',
        'Débranche puis rebranche le micro si nécessaire.',
        'Appuie sur Réessayer le micro.'
      ];
    } else if (name === 'unsupported' || name === 'TypeError') {
      steps = [
        'Utilise un navigateur récent (Chrome, Edge, Firefox ou Safari).',
        'Vérifie que la page est bien ouverte en HTTPS ou sur localhost.',
        'Réessaie avec le bouton ci-dessous.'
      ];
    } else {
      steps = [
        'Vérifie les autorisations du micro dans ton navigateur.',
        'Recharge la page puis réessaie.',
        'Tu peux continuer avec le bruit simulé.'
      ];
    }
    $('mhTitle').textContent = title;
    $('mhWhy').textContent = why;
    var ol = $('mhSteps');
    ol.innerHTML = '';
    steps.forEach(function (s) {
      var li = document.createElement('li');
      li.textContent = s;
      ol.appendChild(li);
    });
    $('mhTech').textContent = 'Détail technique : ' + name + (msg ? ' — ' + msg : '') + ' (' + location.protocol + ')';
    el.hidden = false;
  }

  function readNoise(dt) {
    var raw = 0;
    if (state.sim) {
      raw = clamp(state.simValue / 100, 0, 1);
    } else if (state.meter === 'on' && state.meterDb !== null) {
      var dbMeter = state.meterDb;
      if (baselineDb === null) baselineDb = dbMeter;
      else if (dbMeter < baselineDb) baselineDb = dbMeter;
      else baselineDb += dt * (state.noise > state.limit ? 0.01 : 0.15);
      raw = clamp((dbMeter - baselineDb - 3) / 50, 0, 1);
    } else if (state.mic === 'on' && analyser && timeBuf) {
      analyser.getFloatTimeDomainData(timeBuf);
      var sum = 0;
      for (var i = 0; i < timeBuf.length; i++) sum += timeBuf[i] * timeBuf[i];
      var rms = Math.sqrt(sum / timeBuf.length);
      var db = 20 * Math.log10(rms + 1e-7);
      if (db >= -95) {
        if (baselineDb === null) baselineDb = db;
        else if (db < baselineDb) baselineDb = db;
        else baselineDb += dt * (state.noise > state.limit ? 0.01 : 0.15);
        raw = clamp((db - baselineDb - 3) / 50, 0, 1);
      } else {
        raw = 0;
      }
    } else {
      raw = 0;
    }
    var k = raw > state.noise ? 1 - Math.exp(-10 * dt) : 1 - Math.exp(-3 * dt);
    state.noise += (raw - state.noise) * k;
  }

  // ---------- Sonomètre USB ----------
  function readMeterDb(record) {
    if (!record || !isFinite(record.value)) return;
    state.meterDb = record.value;
  }

  async function connectMeter() {
    if (state.meter === 'on' || state.meter === 'pending') return;
    if (!window.Sonometer || !window.Sonometer.supported()) {
      state.meter = 'error';
      updateMicUI();
      toast('Navigateur non compatible : utilisez Chrome ou Edge sur ordinateur');
      return;
    }
    state.meter = 'pending';
    updateMicUI();
    try {
      stopMic();
      if (!meterSession) {
        meterSession = window.Sonometer.create({
          interval: 250,
          onMeasurement: readMeterDb,
          onStatus: function (status, message) {
            if (status === 'disconnected') onMeterLost(message);
          }
        });
      }
      await meterSession.connect();
      state.meter = 'on';
      state.meterLabel = (meterSession.transport && meterSession.transport.label) || 'Sonomètre USB';
      state.meterDb = null;
      baselineDb = null;
      state.sim = false;
      saved.settings.sim = false;
      persist();
      updateMicUI();
      toast('Sonomètre connecté : ' + state.meterLabel);
      if (state.mode === 'playing') updateMeters();
    } catch (err) {
      var code = err && err.code;
      state.meter = code === 'cancelled' ? 'off' : 'error';
      state.meterLabel = '';
      if (meterSession) {
        try { await meterSession.disconnect(); } catch (e) {}
      }
      updateMicUI();
      if (code === 'cancelled') toast('Aucun sonomètre sélectionné');
      else if (code === 'unsupported') toast('Navigateur non compatible : Chrome ou Edge requis');
      else toast('Sonomètre indisponible : ' + String((err && err.message) || err));
    }
  }

  async function disconnectMeter(silent) {
    if (state.meter !== 'on' && state.meter !== 'pending') return;
    var wasOn = state.meter === 'on';
    state.meter = 'off';
    state.meterLabel = '';
    state.meterDb = null;
    if (meterSession) {
      try { await meterSession.disconnect(); } catch (e) {}
    }
    updateMicUI();
    if (!silent && wasOn) {
      if (state.mode === 'playing' && !state.sim && state.mic !== 'on') {
        state.sim = true;
        saved.settings.sim = true;
        persist();
        updateMicUI();
        toast('Sonomètre déconnecté : bruit simulé activé');
      } else {
        toast('Sonomètre déconnecté');
      }
    }
  }

  function onMeterLost(message) {
    if (state.meter === 'off') return;
    state.meter = 'off';
    state.meterLabel = '';
    state.meterDb = null;
    updateMicUI();
    if (state.mode === 'playing' && !state.sim && state.mic !== 'on') {
      state.sim = true;
      saved.settings.sim = true;
      persist();
      updateMicUI();
      toast('Sonomètre déconnecté : bruit simulé activé');
    } else {
      toast('Sonomètre déconnecté' + (message ? ' : ' + message : ''));
    }
  }

  function toggleMeter() {
    if (state.meter === 'on' || state.meter === 'pending') disconnectMeter(false);
    else connectMeter();
  }

  // ---------- Rendu ----------
  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    baseScale = clamp(Math.min(W / 1150, H / 740), 0.62, 1.55);
    if ($('bar') && !$('bar').hidden) placeBelowBar();
  }

  function rowOf(def) {
    var rows = state.scene.rows;
    return rows[def.row] || rows[rows.length - 1];
  }

  function layoutX(xFrac, row) {
    var panK = row.panK !== undefined ? row.panK : 0.012;
    return W * (0.05 + 0.9 * xFrac) - state.panX * W * panK;
  }

  function animalLayout(def) {
    var row = rowOf(def);
    return {
      x: layoutX(def.x, row),
      y: H * row.y,
      scale: baseScale * row.scale,
      row: row
    };
  }

  function sceneEnv(t) {
    var sc = state.scene || {};
    return {
      W: W, H: H, t: t, baseScale: baseScale, panX: state.panX,
      night: effectiveNightForScene(sc),
      dark: !!sc.dark,
      aquatic: !!sc.aquatic
    };
  }

  function drawWings(d, flap) {
    var w = d.wing;
    if (!w) return;
    var s = w.span;
    var up = Math.sin(flap);
    ctx.save();
    ctx.translate(w.x, w.y);
    ctx.fillStyle = w.color;
    ctx.beginPath();
    ctx.ellipse(-s * 0.42, -s * 0.16 - up * s * 0.28, s * 0.55, s * 0.2, -0.55 - up * 0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(s * 0.34, -s * 0.18 - up * s * 0.24, s * 0.48, s * 0.18, 0.45 + up * 0.25, 0, Math.PI * 2);
    ctx.fill();
    if (w.tip) {
      ctx.fillStyle = w.tip;
      ctx.beginPath();
      ctx.ellipse(-s * 0.82, -s * 0.32 - up * s * 0.44, s * 0.2, s * 0.09, -0.8 - up * 0.25, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawAutoBirdWings(ctx, d, t) {
    var w = d.wing;
    if (!w) return;
    var anchor = SC.draw.measureWingAnchor(d);
    var style = d.flyStyle || 'wave';
    var rate = style === 'flutter' ? 12 : (style === 'soar' ? 1.55 : 6.2);
    var amp = style === 'flutter' ? 0.95 : (style === 'soar' ? 0.5 : 0.72);
    SC.draw.birdWings(ctx, t, {
      x: anchor.x,
      y: anchor.y,
      span: w.span || 36,
      rate: rate,
      amp: amp,
      phase: ((d.id || '').length % 7) * 0.37,
      color: w.color || '#8a6a42',
      dark: w.dark || null,
      tip: w.tip || null,
      feathers: d.id !== 'bat'
    });
  }

  function animalGlow(d, cx, cy, scale, alpha, t, phase) {
    if (!d.glow) return;
    var g = typeof d.glow === 'string' ? { color: d.glow } : d.glow;
    var color = g.color || '#7ff3ff';
    var pulse = g.speed ? (0.72 + 0.28 * Math.sin(t * g.speed + phase)) : 1;
    SC.draw.glow(ctx, cx, cy, d.size * (g.radius || 0.95) * scale, color,
      alpha * (g.intensity !== undefined ? g.intensity : 0.55) * pulse);
  }

  function resolvePerch(d) {
    var sc = state.scene;
    if (typeof d.perchSpot === 'number' && sc && sc.perchSpots && sc.perchSpots[d.perchSpot]) {
      var p = sc.perchSpots[d.perchSpot];
      if (Array.isArray(p)) return { x: p[0], y: p[1] };
      return { x: p.x, y: p.y };
    }
    if (typeof d.perchY === 'number') {
      return { x: typeof d.perchX === 'number' ? d.perchX : d.x, y: d.perchY };
    }
    return null;
  }

  function drawFoldedWing(d) {
    var w = d.wing;
    if (!w) return;
    SC.ell(ctx, w.x - w.span * 0.04, w.y + w.span * 0.14, w.span * 0.34, w.span * 0.15, w.color, 0.5);
  }

  function drawOneAnimal(an, preview) {
    var d = an.def;
    var L = animalLayout(d);
    var S = L.scale * (d.scale || 1);
    var row = L.row;
    an.box = null;
    var em = preview ? (an.idx < 3 ? 1 : 0) : an.emerge;
    if (em <= 0.01) return;

    var e = easeOut(em);
    var sm = em * em * (3 - 2 * em);
    var alpha = clamp(em * 2.4, 0, 1);
    var pop = 0.9 + 0.1 * e;
    var calmMood = clamp(1 - state.bucket, 0, 1);
    var mood = preview ? 0.9 : clamp(0.35 + 0.65 * calmMood + (an.stage >= 3 ? 0.15 : 0), 0, 1);
    if (an.resting) mood *= 0.55;
    if (state.microActive && state.microActive.type !== 'nap' && (state.microActive.a === an || state.microActive.b === an)) {
      mood = Math.min(1, mood + 0.15);
    }
    var bw = d.size * 0.9 * S;
    var bh = d.size * S;
    var t0 = state.t + an.phase;
    var motion = d.motion || 'ground';
    var face = d.dir < 0 ? -1 : 1;

    if (motion === 'fly') {
      var t = t0;
      var scale = S * (d.flyScale || 1.2) * pop;
      var perch = resolvePerch(d);
      if (perch) {
        var px = layoutX(perch.x, row);
        var py = H * perch.y;
        var enterSideX = d.dir < 0 ? W + d.size * scale : -d.size * scale;
        var perchX = enterSideX + (px - enterSideX) * sm;
        var perchY = py - Math.sin(Math.PI * sm) * H * 0.07;
        var perched = em > 0.965;
        var idleBob = perched ? Math.sin(t * 1.2) * 1.4 : 0;
        var perchBank = perched ? 0 : Math.sin(t * 1.1) * 0.045 * face;
        animalGlow(d, px, py - d.size * 0.45 * scale, scale, alpha, state.t, an.phase);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(perchX, perchY + idleBob);
        ctx.rotate(perchBank);
        ctx.scale(scale * face, scale);
        ctx.lineJoin = 'round';
        if (perched) {
          drawFoldedWing(d);
        } else {
          drawAutoBirdWings(ctx, d, t);
        }
        d.draw(ctx, t, mood, !perched);
        ctx.restore();
        an.box = { x: px - bw / 2, y: py - bh, w: bw, h: bh, cx: px, top: py - bh };
        return;
      }

      var enterX = L.x + (d.dir < 0 ? 1 : -1) * W * 0.18;
      var driftX = 0;
      if (d.flyStyle === 'soar') driftX = Math.cos(t * 0.32) * W * 0.05 * d.dir;
      else if (d.flyStyle === 'flutter') driftX = Math.sin(t * 2.1) * d.size * 0.09 * S;
      else driftX = Math.sin(t * 0.6) * d.size * 0.22 * S;
      var drawX = enterX + (L.x + driftX - enterX) * sm;
      var bobY = 0;
      if (d.flyStyle === 'flutter') bobY = Math.sin(t * 5.5) * d.size * 0.035 * S;
      else if (d.flyStyle === 'wave') bobY = Math.sin(t * 2.2) * d.size * 0.16 * S;
      else bobY = Math.sin(t * 0.45) * H * 0.016;
      var drawY = H * d.air + bobY + (1 - sm) * H * 0.05;
      var flapRate = d.flyStyle === 'flutter' ? 16 : (d.flyStyle === 'soar' ? 2.8 : 7.5);
      var flapAmp = d.flyStyle === 'soar' ? 0.55 : 1;
      var bank = d.flyStyle === 'soar' ? Math.cos(t * 0.32) * 0.12 * d.dir : Math.sin(t * 0.9) * 0.05;

      animalGlow(d, drawX, drawY - d.size * 0.4 * scale, scale, alpha, state.t, an.phase);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(drawX, drawY);
      ctx.rotate(bank);
      ctx.scale(scale * (d.dir < 0 ? -1 : 1), scale);
      ctx.lineJoin = 'round';
      drawAutoBirdWings(ctx, d, t);
      d.draw(ctx, t, mood, true);
      ctx.restore();

      an.box = { x: drawX - bw / 2, y: drawY - bh, w: bw, h: bh, cx: drawX, top: drawY - bh };
      return;
    }

    if (motion === 'swim') {
      var tSwim = t0;
      var scaleSwim = S * (d.swimScale || 1) * pop;
      var swimHideFrac = typeof an.hideX === 'number' ? an.hideX : d.hideX;
      var hideSwimX = typeof swimHideFrac === 'number' ? layoutX(swimHideFrac, row) : L.x - d.dir * d.size * 0.8 * S;
      var swimX = hideSwimX + (L.x - hideSwimX) * sm;
      var wander = d.swimWander !== undefined ? d.swimWander : 0.12;
      swimX += Math.sin(tSwim * 0.5) * d.size * wander * S;
      var swimSpeed = d.swimSpeed || 1.6;
      var swimY = L.y + Math.sin(tSwim * swimSpeed) * d.size * (d.swimBob !== undefined ? d.swimBob : 0.045) * S;
      var swimTilt = Math.sin(tSwim * swimSpeed * 0.8 + 0.6) * (d.swimTilt !== undefined ? d.swimTilt : 0.05);
      animalGlow(d, swimX, swimY - d.size * 0.4 * scaleSwim, scaleSwim, alpha, state.t, an.phase);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(swimX, swimY);
      ctx.rotate(swimTilt * face);
      ctx.scale(scaleSwim * face, scaleSwim);
      ctx.lineJoin = 'round';
      d.draw(ctx, tSwim, mood);
      ctx.restore();
      an.box = { x: swimX - bw / 2, y: swimY - bh, w: bw, h: bh, cx: swimX, top: swimY - bh };
      return;
    }

    if (motion === 'burrow') {
      var groundY = H * (typeof d.hideY === 'number' ? d.hideY : row.y);
      var burrowFrac = typeof an.burrowX === 'number' ? an.burrowX : d.burrowX;
      var bx = typeof burrowFrac === 'number' ? burrowFrac : d.x;
      var burrowDrawX = layoutX(bx, row);
      var riseBurrow = (1 - em) * d.size * 1.15 * S;
      var alphaBurrow = clamp(em * 2.6, 0, 1);
      if (state.scene.shadows && em > 0.12) {
        ctx.save();
        ctx.globalAlpha = alphaBurrow * 0.2 * em;
        SC.ell(ctx, burrowDrawX, groundY + 2, d.size * 0.42 * S * (0.55 + 0.45 * em), d.size * 0.09 * S, '#3a2a16');
        ctx.restore();
      }
      animalGlow(d, burrowDrawX, groundY - d.size * 0.45 * S - riseBurrow * 0.4, S, alphaBurrow, state.t, an.phase);
      ctx.save();
      var halfWB = d.size * 1.8 * S;
      var topB = groundY - d.size * 2.8 * S;
      ctx.beginPath();
      ctx.rect(burrowDrawX - halfWB, topB, halfWB * 2, groundY - topB + 1);
      ctx.clip();
      ctx.globalAlpha = alphaBurrow;
      ctx.translate(burrowDrawX, groundY + riseBurrow);
      ctx.scale(S * pop * face, S * pop);
      ctx.rotate(Math.sin(t0 * 2.6) * 0.015 * em);
      ctx.lineJoin = 'round';
      d.draw(ctx, t0, mood);
      ctx.restore();
      an.box = { x: burrowDrawX - bw / 2, y: groundY - bh, w: bw, h: bh, cx: burrowDrawX, top: groundY - bh };
      return;
    }

    if (motion === 'climb') {
      var climbX = layoutX(d.x, row);
      var climbY = H * (typeof d.climbY === 'number' ? d.climbY : row.y);
      var creep = Math.sin(t0 * 0.7) * d.size * 0.018 * S;
      animalGlow(d, climbX, climbY - d.size * 0.45 * S, S, alpha, state.t, an.phase);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(climbX, climbY + creep);
      if (d.climbAngle) ctx.rotate(d.climbAngle * face);
      ctx.scale(S * pop * face, S * pop);
      ctx.lineJoin = 'round';
      d.draw(ctx, t0, mood);
      ctx.restore();
      an.box = { x: climbX - bw / 2, y: climbY - bh, w: bw, h: bh, cx: climbX, top: climbY - bh };
      return;
    }

    if (motion === 'float') {
      var tFloat = t0;
      var scaleFloat = S * (d.floatScale || 1) * pop;
      var baseYFloat = typeof d.air === 'number' ? H * d.air : L.y - d.size * 0.12 * S;
      var floatHideFrac = typeof an.hideX === 'number' ? an.hideX : d.hideX;
      var hideFloatX = typeof floatHideFrac === 'number' ? layoutX(floatHideFrac, row) : L.x - face * d.size * 0.8 * S;
      var floatX = hideFloatX + (L.x - hideFloatX) * sm;
      var floatBob = Math.sin(tFloat * (d.floatSpeed || 1.3)) * d.size * (d.floatBob !== undefined ? d.floatBob : 0.06) * S;
      var floatSway = Math.sin(tFloat * 0.7 + 0.5) * (d.floatSway !== undefined ? d.floatSway : 0.04);
      var floatY = baseYFloat + floatBob;
      animalGlow(d, floatX, floatY - d.size * 0.45 * scaleFloat, scaleFloat, alpha, state.t, an.phase);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(floatX, floatY);
      ctx.rotate(floatSway * face);
      ctx.scale(scaleFloat * face, scaleFloat);
      ctx.lineJoin = 'round';
      d.draw(ctx, tFloat, mood);
      ctx.restore();
      an.box = { x: floatX - bw / 2, y: floatY - bh, w: bw, h: bh, cx: floatX, top: floatY - bh };
      return;
    }

    var walking = em > 0.03 && em < 0.97;
    var step = walking ? Math.sin(em * 24) : 0;
    var bounce = walking ? Math.abs(step) * d.size * 0.02 * S : 0;
    var rise = (1 - em) * d.size * 0.8 * S;
    var groundHideFrac = typeof an.hideX === 'number' ? an.hideX : d.hideX;
    var hideX = typeof groundHideFrac === 'number' ? layoutX(groundHideFrac, L.row) : L.x - d.dir * d.size * 0.6 * S;
    var drawX = hideX + (L.x - hideX) * sm;

    if (state.scene.shadows) {
      ctx.save();
      ctx.globalAlpha = alpha * 0.2 * em;
      SC.ell(ctx, L.x, L.y + 2, d.size * 0.42 * S * (0.55 + 0.45 * em), d.size * 0.09 * S, '#3a2a16');
      ctx.restore();
    }

    animalGlow(d, drawX, L.y - d.size * 0.45 * S, S, alpha, state.t, an.phase);

    ctx.save();
    var halfW = d.size * 1.7 * S;
    var left = Math.min(hideX, L.x) - halfW;
    var right = Math.max(hideX, L.x) + halfW;
    var top = L.y - d.size * 2.2 * S;
    ctx.beginPath();
    ctx.rect(left, top, right - left, L.y - top + 2);
    ctx.clip();
    ctx.globalAlpha = alpha;
    ctx.translate(drawX, L.y + rise - bounce);
    ctx.scale(S * pop * (d.dir < 0 ? -1 : 1), S * pop);
    if (walking) ctx.rotate(step * 0.022);
    ctx.lineJoin = 'round';

    var wingOpen = 0;
    if (d.wing) {
      var cyc = Math.sin((state.t + an.phase) * 0.55 + (an.idx % 5));
      if (cyc > 0.84) wingOpen = (cyc - 0.84) / 0.16;
      if (wingOpen > 0) {
        ctx.save();
        ctx.globalAlpha = alpha * Math.min(1, wingOpen * 1.6);
        drawWings(d, (state.t + an.phase) * 12 * wingOpen);
        ctx.restore();
        ctx.translate(0, -Math.abs(Math.sin((state.t + an.phase) * 7)) * d.size * 0.028 * wingOpen);
      }
    }

    d.draw(ctx, state.t + an.phase, mood);
    ctx.restore();

    an.box = { x: L.x - bw / 2, y: L.y - bh, w: bw, h: bh, cx: L.x, top: L.y - bh };
  }

  function drawAnimals() {
    var preview = state.mode === 'idle';
    var env = sceneEnv(state.t);
    var rows = state.scene.rows;
    var order = [];
    for (var r = 0; r < rows.length; r++) {
      var group = state.animals.filter(function (an) { return an.def.row === r; });
      group.sort(function (a, b) { return a.def.x - b.def.x; });
      for (var i = 0; i < group.length; i++) {
        order.push(group[i]);
        drawOneAnimal(group[i], preview);
      }
      if (state.scene.rowCover) state.scene.rowCover(ctx, env, state.t, r, rows[r]);
    }
    state.drawOrder = order.map(function (an) { return { an: an }; });
  }

  function render() {
    if (!state.scene) {
      ctx.clearRect(0, 0, W, H);
      return;
    }
    var env = sceneEnv(state.t);
    state.scene.backdrop(ctx, env, state.t);
    if (env.aquatic) {
      SC.draw.waterRays(ctx, env, state.t);
      SC.draw.caustics(ctx, env, state.t);
    }
    drawAnimals();
    if (env.aquatic) SC.draw.bubbles(ctx, env, state.t);
    state.scene.foreground(ctx, env, state.t);
    if (state.scene.particles) SC.draw.particles(ctx, env, state.t, state.scene.particles);
    drawEmotes();
    if (state.finaleActive && state.scene.finale) {
      var fdur = state.scene.finale.duration || 6;
      state.scene.finale.draw(ctx, env, clamp(state.finaleT / fdur, 0, 1));
    }
  }

  function drawSymbol(x, y, symbol, scale, alpha, t) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.globalAlpha = alpha;
    if (symbol === 'note') {
      ctx.fillStyle = '#c9483a';
      ctx.beginPath();
      ctx.ellipse(-2, 4, 5, 3.8, -0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#c9483a';
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(2.4, 3);
      ctx.lineTo(2.4, -10);
      ctx.quadraticCurveTo(8, -8, 8, -3);
      ctx.stroke();
    } else if (symbol === 'heart') {
      ctx.fillStyle = '#e0566a';
      ctx.beginPath();
      ctx.moveTo(0, 7);
      ctx.bezierCurveTo(-11, -1, -8, -10, 0, -4);
      ctx.bezierCurveTo(8, -10, 11, -1, 0, 7);
      ctx.fill();
    } else if (symbol === 'drop') {
      ctx.fillStyle = '#4aa3df';
      ctx.beginPath();
      ctx.moveTo(0, -10);
      ctx.quadraticCurveTo(8, 1, 6, 5);
      ctx.quadraticCurveTo(0, 12, -6, 5);
      ctx.quadraticCurveTo(-8, 1, 0, -10);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,.55)';
      ctx.beginPath();
      ctx.ellipse(-2, 3, 1.6, 2.6, 0.3, 0, Math.PI * 2);
      ctx.fill();
    } else if (symbol === 'leaf') {
      ctx.rotate(-0.5 + 0.15 * Math.sin(t * 2));
      ctx.fillStyle = '#5ca24a';
      ctx.beginPath();
      ctx.ellipse(0, 0, 9, 4.6, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(30,70,25,.45)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-8, 0);
      ctx.lineTo(8, 0);
      ctx.stroke();
    } else if (symbol === 'star') {
      ctx.fillStyle = '#f2b441';
      ctx.beginPath();
      for (var i = 0; i < 10; i++) {
        var r = i % 2 === 0 ? 9 : 4;
        var a = -Math.PI / 2 + i * Math.PI / 5;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.fillStyle = '#2b2118';
      ctx.font = '800 18px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(symbol === 'z' ? 'Z' : symbol, 0, 1);
    }
    ctx.restore();
  }

  function drawEmotes() {
    var m = state.microActive;
    if (!m) return;
    var alpha = Math.min(1, Math.min(m.elapsed * 4, (m.duration - m.elapsed) * 3));
    if (alpha <= 0) return;
    var players = [m.a];
    if (m.b) players.push(m.b);
    for (var i = 0; i < players.length; i++) {
      var an = players[i];
      if (!an || !an.box || !visibleForMicro(an)) continue;
      var bx = an.box.cx || (an.box.x + an.box.w / 2);
      var by = an.box.top - 20 - Math.sin(state.t * 2 + i) * 3;
      var sym = 'note';
      if (m.type === 'nap') sym = Math.floor(m.elapsed * 1.6 + i) % 2 === 0 ? 'z' : 'Z';
      else if (m.type === 'snack') sym = 'leaf';
      else if (m.type === 'drink') sym = 'drop';
      else if (m.type === 'cuddle') sym = 'heart';
      else if (m.type === 'sing') sym = i === 0 ? 'note' : 'star';
      else if (m.type === 'talk') {
        var seq = ['?', '!', 'note', 'heart'];
        sym = seq[(Math.floor(m.elapsed * 1.6) + i) % seq.length];
      }
      ctx.save();
      ctx.globalAlpha = alpha;
      SC.ell(ctx, bx, by, 15, 13.5, 'rgba(255,248,234,.94)');
      ctx.strokeStyle = 'rgba(60,45,30,.32)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(bx, by, 15, 13.5, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = 'rgba(255,248,234,.94)';
      ctx.beginPath();
      ctx.moveTo(bx - 3, by + 12);
      ctx.lineTo(bx, by + 18);
      ctx.lineTo(bx + 4, by + 11);
      ctx.closePath();
      ctx.fill();
      drawSymbol(bx, by, sym, 0.78 + 0.06 * Math.sin(state.t * 5 + i), 1, state.t);
      ctx.restore();
    }
  }

  var toastTimer = 0;
  var infoTimer = 0;
  var noiseAlertShowTimer = 0;
  var noiseAlertHideTimer = 0;
  var noiseToastTimer = 0;

  function showNoiseAlert(sub) {
    var el = $('noiseAlert');
    if (!el) return;
    var subEl = el.querySelector('.na-sub');
    if (subEl && sub) subEl.textContent = sub;
    clearTimeout(noiseAlertShowTimer);
    clearTimeout(noiseAlertHideTimer);
    el.hidden = false;
    el.classList.remove('on');
    void el.offsetWidth;
    el.classList.add('on');
    noiseAlertShowTimer = setTimeout(hideNoiseAlert, 3200);
  }

  function hideNoiseAlert() {
    var el = $('noiseAlert');
    if (!el) return;
    clearTimeout(noiseAlertShowTimer);
    clearTimeout(noiseAlertHideTimer);
    el.classList.remove('on');
    noiseAlertHideTimer = setTimeout(function () { el.hidden = true; }, 260);
  }

  function toast(msg, ms) {
    var el = $('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('on'); }, ms || 2800);
  }

  function hideInfo() {
    $('info').classList.remove('on');
  }

  // ---------- Boucle, bucket de patience et horloge d'apparition ----------
  var lastTime = 0;

  var SCENE_CAP = {
    savane: 15, ferme: 14, foret: 13, lac: 14, ocean: 14, banquise: 13,
    desert: 13, jungle: 13, abysses: 13, profondeur: 13, profondeurs: 13,
    noel: 13, halloween: 13, maison: 14, prehistoire: 13, montagne: 18,
    imaginaire: 13, microcosmos: 13
  };

  function sceneCap() {
    return SCENE_CAP[state.sceneId] || 14;
  }

  function paceMinutes() {
    return state.duration > 0 ? Math.max(state.duration / 60, 5) : 10;
  }

  function phaseMinutes() {
    return state.duration > 0 ? state.duration / 60 : 10;
  }

  function tickInterval() {
    var n = state.scene && state.scene.animals ? state.scene.animals.length : 1;
    return (15 * paceMinutes() / Math.max(1, n)) / Math.max(0.1, state.speed);
  }

  function tierOf(an) {
    var r = an.def.rarity;
    return r === 'rare' || r === 'epic' ? r : 'common';
  }

  function toastPeek(an) {
    var tier = tierOf(an);
    toast(tier === 'epic' ? "Chut… un visiteur épique approche !" : tier === 'rare' ? "Chut… un visiteur rare nous regarde." : "Chut… quelqu'un nous regarde.", 1800);
  }

  function toastArrival(d, tier) {
    toast(tier === 'epic' ? "Incroyable ! Voici " + d.name + " !" : tier === 'rare' ? "Quelle chance ! Voici " + d.name + " !" : "Voici " + d.name + " !", 2800);
  }

  function notifyArrival(an) {
    var d = an.def;
    var tier = tierOf(an);
    state.sessionFound.add(d.key);
    updateHudCounts();
    popHud();
    var isNew = addEncounter(d.key);
    if (isNew) {
      state.newDiscoveries++;
      chime();
    }
    persist();
    toastArrival(d, tier);
  }

  function promoteArrival(an) {
    an.stage = 2;
    notifyArrival(an);
  }

  function promoteSettle(an) {
    if (an.stage === 2) an.stage = 3;
  }

  function evictAnimal(an) {
    an.hidden = true;
    an.emerge = 0;
    an.leaving = false;
    an.rest = true;
    an.returnAt = 0;
    chooseHide(an);
  }

  function enforceCap(extra, protect) {
    var cap = sceneCap();
    var active = state.animals.filter(function (a) { return a.stage >= 1 && !a.rest; }).length + (extra || 0);
    while (active > cap) {
      var candidates = state.animals.filter(function (a) {
        return a !== protect && a.stage >= 2 && !a.hidden && !a.rest && tierOf(a) === 'common';
      });
      if (!candidates.length) break;
      candidates.sort(function (a, b) { return a.order - b.order; });
      evictAnimal(candidates[0]);
      active--;
    }
  }

  function returnFromRest(an) {
    an.rest = false;
    an.hidden = true;
    an.emerge = 0;
    an.leaving = false;
    if (!an.hideSpot) chooseHide(an);
    an.returnAt = state.elapsed + 2.6;
    an.returnStage = Math.max(an.stage, 2);
    an.order = state.elapsed;
    toast('Revoilà ' + an.def.name + ' !', 2400);
  }

  function spawnTick() {
    enforceCap(0, null);
    var peeks = state.animals.filter(function (a) { return a.stage === 1 && !a.hidden; });
    if (peeks.length) {
      peeks.sort(function (a, b) { return a.order - b.order; });
      promoteArrival(peeks[0]);
      return;
    }
    var outCount = state.animals.filter(function (a) { return a.stage >= 2 && !a.rest; }).length;
    var phase = state.phase;
    var stage2 = state.animals.filter(function (a) { return a.stage === 2 && !a.hidden; });
    var available = state.animals.filter(function (a) {
      return (a.stage === 0 || a.rest) && !(a.def.event);
    });
    function sortedFor(tier) {
      return available.filter(function (a) { return tierOf(a) === tier; }).sort(function (a, b) {
        return (a.rest ? 1 : 0) - (b.rest ? 1 : 0) || a.order - b.order;
      });
    }
    var commons = sortedFor('common');
    var rares = sortedFor('rare');
    var epics = sortedFor('epic');
    var u = (phase < 0.4 || outCount < 3) ? 0 : 0.12 + 0.70 * (phase - 0.4);
    var m = (phase < 0.12 || outCount < 2) ? 0 : 0.15 + 0.50 * phase;
    var p = Math.random();
    var chosen = null;
    if (epics.length && p < u) chosen = epics[0];
    else if (rares.length && p < u + m) chosen = rares[0];
    if (!chosen) {
      if (!(stage2.length && Math.random() >= 0.65)) {
        chosen = commons[0] || (m > 0 && rares[0]) || (u > 0 && epics[0]) || null;
      }
    }
    if (chosen) {
      enforceCap(1, chosen);
      if (chosen.rest) {
        returnFromRest(chosen);
        return;
      }
      chooseHide(chosen);
      chosen.stage = 1;
      chosen.hidden = false;
      chosen.emerge = Math.min(chosen.emerge || 0, 0.35);
      chosen.order = state.elapsed;
      toastPeek(chosen);
    } else if (stage2.length) {
      promoteSettle(stage2[Math.floor(Math.random() * stage2.length)]);
    }
  }

  function resetAllAnimals() {
    state.animals.forEach(function (an) {
      an.stage = 0;
      an.emerge = 0;
      an.hidden = false;
      an.rest = false;
      an.leaving = false;
      an.returnAt = 0;
      an.returnStage = 0;
      an.hideSpot = null;
      an.edgeHide = false;
      an.resting = false;
      an.hideX = typeof an.def.hideX === 'number' ? an.def.hideX : undefined;
      an.burrowX = typeof an.def.burrowX === 'number' ? an.def.burrowX : undefined;
      an.order = Math.random();
      an.notified = false;
      an.box = null;
    });
  }

  function isVisibleAnimal(an) {
    return !!(an && an.stage >= 1 && !an.hidden && !an.rest);
  }

  function countVisibleAnimals() {
    return state.animals.filter(isVisibleAnimal).length;
  }

  function tierRank(an) {
    var t = tierOf(an);
    return t === 'epic' ? 0 : t === 'rare' ? 1 : 2;
  }

  function pickDeparture() {
    var vis = state.animals.filter(isVisibleAnimal);
    if (!vis.length) return null;
    vis.sort(function (a, b) {
      return tierRank(a) - tierRank(b) || (b.order || 0) - (a.order || 0);
    });
    return vis[0];
  }

  function departAnimal(an) {
    var wasPeek = an.stage === 1;
    if (wasPeek) {
      an.stage = 0;
      an.returnAt = 0;
      an.resting = false;
    } else {
      an.returnStage = an.stage;
      an.returnAt = 0;
      an.resting = false;
    }
    an.hidden = true;
    an.leaving = an.emerge > 0;
    state.episodeDepartures++;
    if (state.microActive && (state.microActive.a === an || state.microActive.b === an)) {
      endMicroScene();
    }
    var remaining = countVisibleAnimals();
    var last = remaining === 0 && !state.emptyNotified;
    toast(an.def.name + (wasPeek ? ' rentre se cacher… chut !' : " s'éloigne… chut !"), 2000);
    if (!state.noiseEpisodeAlerted) {
      state.noiseEpisodeAlerted = true;
      showNoiseAlert(last ? 'Ils sont tous partis se cacher…' : 'Les animaux commencent à se cacher.');
    } else if (last) {
      showNoiseAlert('Ils sont tous partis se cacher…');
    }
    if (last) {
      state.emptyNotified = true;
      clearTimeout(noiseToastTimer);
      noiseToastTimer = setTimeout(function () {
        if (state.mode === 'playing' && state.retreating) {
          toast("Tout le monde s'est caché. Reste calme, ils vont revenir.", 2800);
        }
      }, 900);
    }
  }

  function beginRetreatEpisode() {
    state.retreating = true;
    state.retreatClock = 0;
    state.noiseEpisodeAlerted = false;
    state.episodeDepartures = 0;
    state.emptyNotified = false;
    clearTimeout(noiseToastTimer);
    var first = pickDeparture();
    if (!first) {
      state.noiseEpisodeAlerted = true;
      state.emptyNotified = true;
      showNoiseAlert('Ils sont tous partis se cacher…');
      return;
    }
    departAnimal(first);
  }

  function endScare() {
    state.retreating = false;
    state.retreatClock = 0;
    state.noiseEpisodeAlerted = false;
    state.episodeDepartures = 0;
    var list = state.animals.filter(function (a) {
      return a.hidden && a.stage >= 2 && !a.rest && a.returnAt === 0;
    });
    if (!list.length) return;
    list.sort(function (a, b) {
      return tierRank(b) - tierRank(a) || (a.order || 0) - (b.order || 0);
    });
    if (state.afterNoise === 0) {
      list.forEach(function (an, idx) {
        an.returnAt = state.elapsed + 2 + idx * 1.5;
        an.hidden = true;
        an.emerge = 0;
        an.leaving = false;
      });
      toast('Le calme revient… ils reviennent un par un.', 2800);
    } else if (state.afterNoise === 1) {
      list.forEach(function (an, idx) {
        an.returnAt = state.elapsed + 2 + 4.5 * Math.floor(idx / 3) + (idx % 3) * 0.3;
        an.hidden = true;
        an.emerge = 0;
        an.leaving = false;
      });
      toast('Le calme revient… ils reviennent par petits groupes.', 2800);
    } else {
      list.forEach(function (an) {
        an.returnAt = state.elapsed + 2 + 0.5 * Math.random();
        an.hidden = true;
        an.emerge = 0;
        an.leaving = false;
      });
      toast('Le calme revient… tout le monde revient !', 2800);
    }
    state.emptyNotified = false;
  }

  function cancelPendingReturns() {
    state.retreating = true;
    state.retreatClock = 0;
    state.noiseEpisodeAlerted = false;
    state.episodeDepartures = 0;
    state.emptyNotified = false;
    clearTimeout(noiseToastTimer);
    state.animals.forEach(function (an) {
      if (an.hidden && an.stage >= 2 && !an.rest && an.returnAt > 0) {
        an.returnAt = 0;
        an.emerge = 0;
        an.leaving = false;
      }
    });
  }

  function visibleForMicro(an) {
    return !!(an && an.stage >= 2 && !an.hidden && !an.rest && an.emerge >= 0.65);
  }

  function endMicroScene() {
    if (!state.microActive) return;
    var m = state.microActive;
    if (m.a) m.a.resting = false;
    if (m.b) m.b.resting = false;
    state.microActive = null;
  }

  function startMicroScene() {
    var vis = state.animals.filter(visibleForMicro);
    if (!vis.length) return false;
    var pool = [];
    if (vis.length >= 2) pool.push('talk', 'sing', 'cuddle');
    var solo = vis.filter(function (a) {
      return motionOf(a.def) !== 'fly' || a.def.perchSpot !== undefined || a.def.perchY !== undefined;
    });
    if (solo.length) pool.push('nap', 'snack', 'drink');
    if (!pool.length) return false;
    var type = pool[Math.floor(Math.random() * pool.length)];
    var a = vis[Math.floor(Math.random() * vis.length)];
    var b = null;
    if (type === 'talk' || type === 'sing' || type === 'cuddle') {
      a = vis[Math.floor(Math.random() * vis.length)];
      var others = vis.filter(function (x) { return x !== a; });
      others.sort(function (x, y) {
        var dx = Math.abs((x.def.x || 0) - (a.def.x || 0)) + Math.abs((x.def.row || 0) - (a.def.row || 0)) * 0.5;
        var dy = Math.abs((y.def.x || 0) - (a.def.x || 0)) + Math.abs((y.def.row || 0) - (a.def.row || 0)) * 0.5;
        return dx - dy;
      });
      var near = others.filter(function (x) { return Math.abs((x.def.x || 0) - (a.def.x || 0)) < 0.35; });
      var pick = near.length ? near : others;
      if (pick.length) b = pick[Math.floor(Math.random() * pick.length)];
      else type = 'nap';
    }
    if (type === 'nap') {
      if (!solo.length) return false;
      a = solo[Math.floor(Math.random() * solo.length)];
    } else if (type === 'snack' || type === 'drink') {
      a = solo[Math.floor(Math.random() * solo.length)];
    }
    var dur = type === 'nap' ? 5.5 : (type === 'snack' || type === 'drink') ? 3.8 : 4.4;
    state.microActive = { type: type, a: a, b: b, elapsed: 0, duration: dur };
    if (type === 'nap') a.resting = true;
    return true;
  }

  function updateMicroScene(dt) {
    state.microClock += dt;
    if (state.microActive) {
      var m = state.microActive;
      m.elapsed += dt;
      if (!visibleForMicro(m.a) || (m.b && !visibleForMicro(m.b)) || m.elapsed >= m.duration) {
        endMicroScene();
        state.microClock = 0;
        state.microNextAt = 6 + Math.random() * 6;
      }
    } else if (state.microClock >= state.microNextAt) {
      if (startMicroScene()) {
        state.microClock = 0;
      } else {
        state.microClock = 0;
        state.microNextAt = 4 + Math.random() * 4;
      }
    }
  }

  function update(dt) {
    state.elapsed += dt;
    readNoise(dt);
    var pat = PATIENCE[state.patience] || PATIENCE[0];
    var over = state.noise - state.limit;
    var rate = over > 0
      ? pat[0] + (pat[1] - pat[0]) * clamp(over / 0.15, 0, 1)
      : -pat[2];
    state.bucket = clamp(state.bucket + rate * dt, 0, 1);

    if (over > 0 && !state.retreating) {
      var pendingReturns = state.animals.some(function (a) {
        return a.hidden && a.stage >= 2 && !a.rest && a.returnAt > 0;
      });
      if (pendingReturns) cancelPendingReturns();
    }

    if (!state.retreating) {
      if (state.bucket >= 1) beginRetreatEpisode();
    } else if (over > 0) {
      var intensity = 1 + clamp(over / 0.15, 0, 1);
      var interval = 1.2 / intensity;
      state.retreatClock += dt;
      while (state.retreatClock >= interval) {
        state.retreatClock -= interval;
        var next = pickDeparture();
        if (!next) {
          state.retreatClock = 0;
          break;
        }
        departAnimal(next);
      }
    } else if (state.bucket <= 0.15) {
      endScare();
    } else {
      state.retreatClock = Math.max(0, state.retreatClock - dt * 0.5);
    }

    if (!state.retreating && state.bucket < 0.2) {
      state.calmSeconds += dt;
      state.spawnClock += dt;
      var wait = state.firstTick ? Math.min(6, tickInterval()) : tickInterval();
      if (state.spawnClock >= wait) {
        state.spawnClock = 0;
        state.firstTick = false;
        spawnTick();
      }
      for (var i = 0; i < state.animals.length; i++) {
        var an = state.animals[i];
        if (an.hidden && an.returnAt > 0 && state.elapsed >= an.returnAt) {
          an.hidden = false;
          an.returnAt = 0;
          an.leaving = false;
          an.emerge = 0;
          if (an.returnStage >= 2) an.stage = Math.max(an.stage, an.returnStage);
          state.emptyNotified = false;
        }
      }
    }

    state.phase = clamp(state.elapsed / (60 * phaseMinutes()), 0, 1);

    var fin = state.scene && state.scene.finale;
    if (fin && !state.finaleDone && state.phase >= (fin.at !== undefined ? fin.at : 0.8)) {
      state.finaleDone = true;
      state.finaleActive = true;
      state.finaleT = 0;
      if (fin.toast) toast(fin.toast, 3800);
    }
    if (state.finaleActive) {
      state.finaleT += dt;
      if (state.finaleT >= (fin && fin.duration ? fin.duration : 6)) state.finaleActive = false;
    }

    for (var k = 0; k < state.animals.length; k++) {
      var a = state.animals[k];
      if (a.hidden || a.stage === 0) {
        if (a.emerge > 0) {
          a.emerge = clamp(a.emerge - dt * (a.leaving ? 1.05 : 2.2), 0, 1);
          if (a.emerge <= 0) a.leaving = false;
        }
      } else if (a.stage === 1) {
        a.emerge = clamp(a.emerge + dt * 0.7, 0, 0.35);
      } else {
        a.emerge = clamp(a.emerge + dt * 0.7, 0, 1);
      }
    }

    updateMicroScene(dt);

    state.uiAcc += dt;
    if (state.uiAcc >= 0.08) {
      state.uiAcc = 0;
      updateMeters();
    }
    if (state.duration > 0 && state.elapsed >= state.duration) endSession();
  }

  function frame(now) {
    if (!lastTime) lastTime = now;
    var dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    state.t += dt;
    var panTarget = clamp(state.pointerNx * 0.5 + Math.sin(state.t * 0.17) * 0.35, -1, 1);
    state.panX += (panTarget - state.panX) * Math.min(1, dt * 2.4);
    if (state.mode === 'playing') update(dt);
    render();
    requestAnimationFrame(frame);
  }

  // ---------- Deroulement d'une partie ----------
  var bareTimer = 0;

  function wakeUi() {
    document.body.classList.remove('bare');
    clearTimeout(bareTimer);
    if (state.mode === 'playing') {
      bareTimer = setTimeout(function () {
        if (state.mode === 'playing') document.body.classList.add('bare');
      }, 9000);
    }
  }

  var wakeLock = null;

  function requestWakeLock() {
    if (!navigator.wakeLock || wakeLock) return;
    try {
      navigator.wakeLock.request('screen').then(function (lock) {
        wakeLock = lock;
        lock.addEventListener('release', function () {
          if (wakeLock === lock) wakeLock = null;
        });
      }).catch(function () {});
    } catch (e) {}
  }

  function releaseWakeLock() {
    if (!wakeLock) return;
    try { wakeLock.release(); } catch (e) {}
    wakeLock = null;
  }

  function resetSession() {
    state.noise = 0;
    state.bucket = 0;
    state.retreating = false;
    state.retreatClock = 0;
    state.noiseEpisodeAlerted = false;
    state.episodeDepartures = 0;
    state.emptyNotified = false;
    clearTimeout(noiseToastTimer);
    state.calmSeconds = 0;
    state.newDiscoveries = 0;
    state.elapsed = 0;
    state.phase = 0;
    state.spawnClock = 0;
    state.firstTick = true;
    state.sessionFound = new Set();
    state.uiAcc = 0;
    endMicroScene();
    state.microClock = 0;
    state.microNextAt = 6 + Math.random() * 4;
    state.finaleDone = false;
    state.finaleT = 0;
    state.finaleActive = false;
    hideNoiseAlert();
    resetAllAnimals();
    state.animals.forEach(function (an) {
      an.emerge = 0;
      an.box = null;
    });
    hideInfo();
  }

  function startSession() {
    stopAllSheets();
    hideInfo();
    resetSession();
    state.mode = 'playing';
    lastTime = 0;
    document.body.classList.remove('idle', 'paused', 'bare');
    document.body.classList.add('playing');
    $('start').hidden = true;
    $('bar').hidden = false;
    $('hud').hidden = false;
    $('simIn').value = state.simValue;
    ensureAudio();
    startAmbience();
    requestWakeLock();
    if (!state.sim && state.mic !== 'on' && state.meter !== 'on' && state.meter !== 'pending') enableMic();
    updateMicUI();
    updateMeters();
    updateHudCounts();
    updatePaceNote();
    wakeUi();
  }

  function pauseSession() {
    if (state.mode !== 'playing') return;
    state.mode = 'paused';
    hideNoiseAlert();
    releaseWakeLock();
    clearTimeout(bareTimer);
    document.body.classList.remove('bare');
    document.body.classList.add('paused');
    $('paused').hidden = false;
  }

  function resumeSession() {
    if (state.mode !== 'paused') return;
    $('paused').hidden = true;
    document.body.classList.remove('paused');
    state.mode = 'playing';
    lastTime = 0;
    ensureAudio();
    requestWakeLock();
    wakeUi();
  }

  function endSession() {
    if (state.mode === 'recap') return;
    state.mode = 'recap';
    hideNoiseAlert();
    stopAmbience();
    releaseWakeLock();
    clearTimeout(bareTimer);
    hideInfo();
    document.body.classList.remove('playing', 'paused', 'bare');
    document.body.classList.add('idle');
    $('bar').hidden = true;
    $('hud').hidden = true;
    $('paused').hidden = true;
    if (state.calmSeconds > saved.best) {
      saved.best = state.calmSeconds;
      persist();
    }
    fillRecap();
    $('recap').hidden = false;
  }

  function goHome() {
    stopAllSheets();
    hideNoiseAlert();
    stopAmbience();
    releaseWakeLock();
    clearTimeout(bareTimer);
    hideInfo();
    state.mode = 'idle';
    resetSession();
    document.body.classList.remove('playing', 'paused', 'bare');
    document.body.classList.add('idle');
    $('bar').hidden = true;
    $('hud').hidden = true;
    $('start').hidden = false;
    updateHudCounts();
    updateMeters();
  }

  // ---------- Bilans, album, popups ----------
  function fmtTime(sec) {
    sec = Math.max(0, Math.floor(sec));
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  function fillRecap() {
    var sc = state.scene;
    $('recMin').textContent = fmtTime(state.calmSeconds);
    var msg;
    if (state.calmSeconds < 30) msg = "Le calme commence à peine à s'installer. Réessaie : les animaux ont besoin d'un peu de temps.";
    else if (state.calmSeconds < 180) msg = "Beau moment de calme : les animaux osent sortir et s'installer.";
    else msg = "Un très long moment de calme : les animaux se sentent vraiment chez eux !";
    $('recTxt').textContent = 'de calme cumulé. ' + msg;
    $('recBest').textContent = saved.best > 0 ? 'Meilleur moment de calme : ' + fmtTime(saved.best) + '.' : '';

    var box = $('recapGrid');
    box.innerHTML = '';
    var names = [];
    state.sessionFound.forEach(function (key) {
      var a = SC.getAnimal(key);
      if (a) names.push(a.name);
    });
    if (!names.length) {
      var empty = document.createElement('span');
      empty.className = 'empty';
      empty.textContent = "Aucun animal pour l'instant";
      box.appendChild(empty);
    } else {
      names.forEach(function (n) {
        var chip = document.createElement('span');
        chip.textContent = n;
        box.appendChild(chip);
      });
    }
    $('recapNew').textContent = state.newDiscoveries > 0
      ? state.newDiscoveries + (state.newDiscoveries > 1 ? ' nouvelles découvertes ajoutées' : ' nouvelle découverte ajoutée') + " à l'album."
      : (sc ? 'Décor : ' + sc.name + '.' : '');
  }

  function showSheet(id) {
    var el = $(id);
    if (el) el.hidden = false;
  }

  function stopAllSheets() {
    stopAlbumAnimations();
    ['album', 'settings', 'recap', 'paused', 'michelp'].forEach(function (id) {
      var el = $(id);
      if (el) el.hidden = true;
    });
  }

  function lockedHint(d) {
    if (d.rarity === 'epic') return "Visiteur épique : il faut un long moment de calme pour le voir.";
    if (d.rarity === 'rare') return "Visiteur rare : il se montre vers la fin de la partie, si le calme dure.";
    return 'Reste calme pour faire sa rencontre dans ce décor.';
  }

  function buildAlbum() {
    var box = $('albumGrid');
    var chips = $('albumChips');
    box.innerHTML = '';
    if (chips) chips.innerHTML = '';
    var animItems = [];
    var animIndex = 0;
    var total = SC.animals.length;
    $('albumCount').textContent = albumSeen() + ' / ' + total;

    SC.sceneOrder.forEach(function (sid) {
      var sc = SC.scene(sid);
      if (!sc || !sc.animals.length) return;
      var group = document.createElement('section');
      group.className = 'albumGroup';
      group.id = 'album-group-' + sid;
      group.dataset.scene = sid;
      if (chips) {
        var chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'albumChip';
        chip.dataset.scene = sid;
        chip.textContent = sc.name;
        chip.setAttribute('aria-label', 'Aller au décor ' + sc.name);
        chip.setAttribute('aria-current', 'false');
        chips.appendChild(chip);
      }

      var h3 = document.createElement('h3');
      h3.textContent = sc.name;
      var found = sc.animals.filter(function (a) { return albumCount(a.key) > 0; }).length;
      var meta = document.createElement('small');
      meta.textContent = found + ' / ' + sc.animals.length + ' découverts';
      h3.appendChild(meta);
      group.appendChild(h3);

      var rarities = [
        { id: 'common', label: 'Commun', icon: '', items: [] },
        { id: 'rare', label: 'Rare', icon: ' ✦', items: [] },
        { id: 'epic', label: 'Épique', icon: ' ★', items: [] }
      ];
      sc.animals.forEach(function (d) {
        var r = d.rarity === 'rare' ? 1 : (d.rarity === 'epic' ? 2 : 0);
        rarities[r].items.push(d);
      });

      var makeCard = function (d) {
        var count = albumCount(d.key);
        var unlocked = count > 0;
        var rarity = d.rarity === 'rare' || d.rarity === 'epic' ? d.rarity : 'common';
        var card = document.createElement('article');
        card.className = 'an ' + rarity + (unlocked ? '' : ' locked');

        var cv = document.createElement('canvas');
        cv.width = 480;
        cv.height = 360;
        drawPreview(cv, d, unlocked);
        if (unlocked) {
          animItems.push({
            canvas: cv,
            def: d,
            offset: (animIndex % 11) * 0.31,
            visible: false,
            error: false
          });
          animIndex++;
        }

        var b = document.createElement('b');
        b.textContent = unlocked ? d.name : '???';
        var pill = document.createElement('span');
        pill.className = 'pill ' + rarity;
        pill.textContent = RARITY[rarity] || RARITY.common;
        var small = document.createElement('small');
        small.textContent = unlocked ? d.desc : lockedHint(d);

        card.append(cv, b, pill, small);
        if (unlocked) {
          var seen = document.createElement('small');
          seen.className = 'seen';
          seen.textContent = 'Vu ' + count + ' fois';
          card.appendChild(seen);
        }
        if (unlocked && d.where) {
          var where = document.createElement('small');
          where.className = 'where';
          where.textContent = 'Où le voir : ' + d.where;
          card.appendChild(where);
        }
        if (unlocked && d.fact) {
          var fact = document.createElement('small');
          fact.className = 'fact';
          fact.textContent = d.fact;
          card.appendChild(fact);
        }
        return card;
      };

      rarities.forEach(function (r) {
        if (!r.items.length) return;
        var sub = document.createElement('div');
        sub.className = 'albumSub ' + r.id;
        var head = document.createElement('div');
        head.className = 'albumSubHead';
        var title = document.createElement('h4');
        title.textContent = r.label + r.icon;
        var subFound = r.items.filter(function (a) { return albumCount(a.key) > 0; }).length;
        var count = document.createElement('small');
        count.textContent = subFound + ' / ' + r.items.length;
        head.append(title, count);
        sub.appendChild(head);
        var grid = document.createElement('div');
        grid.className = 'grid';
        r.items.forEach(function (d) {
          grid.appendChild(makeCard(d));
        });
        sub.appendChild(grid);
        group.appendChild(sub);
      });
      box.appendChild(group);
    });
    albumAnim.items = animItems;
  }

  var albumActiveScene = null;
  var albumAnim = { raf: 0, io: null, items: [], time: 0.7, last: 0, running: false };

  function albumPrefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function setAlbumActiveChip(sid) {
    var chips = $('albumChips');
    if (!chips) return;
    if (albumActiveScene === sid) return;
    albumActiveScene = sid;
    chips.querySelectorAll('.albumChip').forEach(function (b) {
      b.setAttribute('aria-current', b.dataset.scene === sid ? 'true' : 'false');
    });
  }

  function updateAlbumActiveChip() {
    var scroll = $('albumScroll');
    if (!scroll || scroll.offsetParent === null) return;
    var groups = scroll.querySelectorAll('.albumGroup');
    if (!groups.length) return;
    var threshold = scroll.getBoundingClientRect().top + 40;
    var current = groups[0].dataset.scene;
    for (var i = 0; i < groups.length; i++) {
      if (groups[i].getBoundingClientRect().top <= threshold) current = groups[i].dataset.scene;
      else break;
    }
    setAlbumActiveChip(current);
  }

  function scrollToAlbumScene(sid) {
    var scroll = $('albumScroll');
    var group = document.getElementById('album-group-' + sid);
    if (!scroll || !group) return;
    var target = group.getBoundingClientRect().top - scroll.getBoundingClientRect().top + scroll.scrollTop - 6;
    scroll.scrollTo({ top: Math.max(0, target), behavior: albumPrefersReducedMotion() ? 'auto' : 'smooth' });
    setAlbumActiveChip(sid);
  }

  function drawAlbumGenericWings(c, def, flap) {
    var w = def.wing;
    if (!w) return;
    var s = w.span;
    var up = Math.sin(flap);
    c.save();
    c.translate(w.x || 0, w.y || 0);
    c.fillStyle = w.color || '#8a6a42';
    c.beginPath();
    c.ellipse(-s * 0.42, -s * 0.16 - up * s * 0.28, s * 0.55, s * 0.2, -0.55 - up * 0.25, 0, Math.PI * 2);
    c.fill();
    c.beginPath();
    c.ellipse(s * 0.34, -s * 0.18 - up * s * 0.24, s * 0.48, s * 0.18, 0.45 + up * 0.25, 0, Math.PI * 2);
    c.fill();
    if (w.tip) {
      c.fillStyle = w.tip;
      c.beginPath();
      c.ellipse(-s * 0.82, -s * 0.32 - up * s * 0.44, s * 0.2, s * 0.09, -0.8 - up * 0.25, 0, Math.PI * 2);
      c.fill();
    }
    c.restore();
  }

  function drawAlbumAnimal(cv, def, t) {
    var c = cv.getContext('2d');
    var dpr = 2;
    var W = cv.width / dpr, H = cv.height / dpr;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, W, H);
    var motion = def.motion || 'ground';
    var size = Math.max(12, def.size || 120);
    var scale = Math.min((W * 0.86) / (size * 1.8), (H * 0.62) / size);
    if (!isFinite(scale) || scale <= 0) scale = 0.7;
    var face = def.dir < 0 ? -1 : 1;
    var drawX = W / 2;
    var drawY = H * 0.86;
    var rot = 0;
    var flying = motion === 'fly';
    if (motion === 'fly') {
      drawY = H * 0.70;
      var style = def.flyStyle || 'wave';
      if (style === 'flutter') {
        drawY += Math.sin(t * 5.5) * H * 0.015;
        drawX += Math.sin(t * 2.1) * W * 0.025;
      } else if (style === 'soar') {
        drawY += Math.sin(t * 0.45) * H * 0.028;
        drawX += Math.cos(t * 0.32) * W * 0.035 * face;
        rot = Math.cos(t * 0.32) * 0.10 * face;
      } else {
        drawY += Math.sin(t * 2.2) * H * 0.02;
        drawX += Math.sin(t * 0.6) * W * 0.025;
        rot = Math.sin(t * 0.9) * 0.04;
      }
    } else if (motion === 'swim') {
      drawY = H * 0.62 + Math.sin(t * 1.6) * H * 0.025;
      drawX += Math.sin(t * 0.5) * W * 0.03;
      rot = Math.sin(t * 1.28 + 0.6) * 0.05 * face;
    } else if (motion === 'float') {
      drawY = H * 0.62 + Math.sin(t * 1.3) * H * 0.035;
      drawX += Math.sin(t * 0.45) * W * 0.02;
      rot = Math.sin(t * 0.7 + 0.5) * 0.04 * face;
    } else if (motion === 'climb') {
      drawY = H * 0.82 + Math.sin(t * 0.7) * H * 0.008;
    } else {
      drawY = H * 0.86;
    }
    c.save();
    c.lineJoin = 'round';
    c.translate(drawX, drawY);
    if (rot) c.rotate(rot);
    c.scale(scale * face, scale);
    if (def.wing) {
      if (motion === 'fly') {
        var anchor = SC.draw.measureWingAnchor(def);
        var flyStyle = def.flyStyle || 'wave';
        var rate = flyStyle === 'flutter' ? 12 : (flyStyle === 'soar' ? 1.55 : 6.2);
        var amp = flyStyle === 'flutter' ? 0.95 : (flyStyle === 'soar' ? 0.5 : 0.72);
        SC.draw.birdWings(c, t, {
          x: anchor.x,
          y: anchor.y,
          span: def.wing.span || 36,
          rate: rate,
          amp: amp,
          phase: ((def.id || '').length % 7) * 0.37,
          color: def.wing.color || '#8a6a42',
          dark: def.wing.dark || null,
          tip: def.wing.tip || null,
          feathers: def.id !== 'bat'
        });
      } else if (motion === 'ground') {
        var cyc = Math.sin(t * 0.55 + ((def.id || '').length % 5));
        if (cyc > 0.84) {
          var open = (cyc - 0.84) / 0.16;
          c.save();
          c.globalAlpha = Math.min(1, open * 1.6);
          drawAlbumGenericWings(c, def, t * 12 * open);
          c.restore();
        }
      }
    }
    try {
      def.draw(c, t, 1, flying);
    } finally {
      c.restore();
    }
  }

  function stopAlbumAnimations() {
    if (albumAnim.raf) {
      cancelAnimationFrame(albumAnim.raf);
      albumAnim.raf = 0;
    }
    if (albumAnim.io) {
      albumAnim.io.disconnect();
      albumAnim.io = null;
    }
    albumAnim.items = [];
    albumAnim.running = false;
  }

  function drawAlbumAnimItem(item, t) {
    if (item.error) return;
    try {
      drawAlbumAnimal(item.canvas, item.def, t);
    } catch (err) {
      item.error = true;
      try { drawPreview(item.canvas, item.def, true); } catch (e) {}
      console.error('Erreur animation album ' + (item.def && item.def.id), err);
    }
  }

  function startAlbumAnimations() {
    var items = albumAnim.items;
    var scrollRoot = $('albumScroll');
    if (!scrollRoot || !items.length) return;
    if (albumPrefersReducedMotion()) return;
    albumAnim.time = 0.7;
    albumAnim.last = performance.now();
    var rootRect = scrollRoot.getBoundingClientRect();
    var margin = 160;
    items.forEach(function (item) {
      var r = item.canvas.getBoundingClientRect();
      if (r.width && r.height && r.bottom >= rootRect.top - margin && r.top <= rootRect.bottom + margin) {
        item.visible = true;
        drawAlbumAnimItem(item, albumAnim.time + item.offset);
      }
    });
    if (typeof IntersectionObserver === 'function') {
      albumAnim.io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          var item = en.target.__albumItem;
          if (!item) return;
          item.visible = en.isIntersecting;
          if (item.visible && !item.error) drawAlbumAnimItem(item, albumAnim.time + item.offset);
        });
      }, { root: scrollRoot, rootMargin: margin + 'px 0px' });
      items.forEach(function (item) {
        item.canvas.__albumItem = item;
        albumAnim.io.observe(item.canvas);
      });
    } else {
      items.forEach(function (item) { item.visible = true; });
    }
    albumAnim.running = true;
    albumAnim.raf = requestAnimationFrame(albumAnimTick);
  }

  function albumAnimTick(now) {
    if (!albumAnim.running) return;
    var album = $('album');
    if (!album || album.hidden) {
      stopAlbumAnimations();
      return;
    }
    var dt = Math.min(0.05, (now - albumAnim.last) / 1000);
    albumAnim.last = now;
    if (isFinite(dt) && dt > 0) albumAnim.time += dt;
    var items = albumAnim.items;
    for (var i = 0; i < items.length; i++) {
      var item = items[i];
      if (!item.visible || item.error) continue;
      drawAlbumAnimItem(item, albumAnim.time + item.offset);
    }
    albumAnim.raf = requestAnimationFrame(albumAnimTick);
  }

  function drawPreview(cv, d, unlocked) {
    var c = cv.getContext('2d');
    var w = cv.width, h = cv.height;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.globalAlpha = 1;
    c.globalCompositeOperation = 'source-over';
    c.clearRect(0, 0, w, h);
    var scale = Math.min((w * 0.72) / (d.size * 0.95), (h * 0.82) / d.size);
    c.save();
    c.translate(w / 2, h * 0.92);
    c.scale(scale, scale);
    c.lineJoin = 'round';
    d.draw(c, 0.7, 0.8);
    c.restore();
    if (!unlocked) {
      c.globalCompositeOperation = 'source-in';
      c.fillStyle = '#3a2f22';
      c.fillRect(0, 0, w, h);
      c.globalCompositeOperation = 'source-over';
      c.fillStyle = 'rgba(255,248,234,.92)';
      c.font = '700 ' + Math.round(w * 0.22) + 'px "Trebuchet MS", system-ui, sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText('?', w / 2, h / 2);
    }
  }

  function drawSceneThumb(cv, sc) {
    var c = cv.getContext('2d');
    var w = 240, h = 135;
    cv.width = w;
    cv.height = h;
    c.clearRect(0, 0, w, h);
    var bs = Math.min(w / 1150, h / 740);
    var env = {
      W: w, H: h, t: 0.6, baseScale: bs, panX: 0,
      night: effectiveNightForScene(sc), dark: !!sc.dark, aquatic: !!sc.aquatic
    };
    sc.backdrop(c, env, 0.6);
    if (env.aquatic) {
      SC.draw.waterRays(c, env, 0.6);
      SC.draw.caustics(c, env, 0.6);
    }
    if (env.aquatic) SC.draw.bubbles(c, env, 0.6);
    sc.foreground(c, env, 0.6);
    if (sc.particles) SC.draw.particles(c, env, 0.6, sc.particles);
  }

  function showInfo(d, box) {
    var info = $('info');
    info.innerHTML = '';
    var nm = document.createElement('div');
    nm.className = 'nm';
    nm.textContent = d.name;
    var pill = document.createElement('span');
    pill.className = 'pill ' + d.rarity;
    pill.textContent = RARITY[d.rarity] || '';
    nm.appendChild(pill);
    var p = document.createElement('p');
    p.textContent = d.desc;
    info.append(nm, p);
    var seenCount = albumCount(d.key);
    if (seenCount > 0) {
      var seenLine = document.createElement('p');
      seenLine.className = 'seen';
      seenLine.textContent = 'Vu ' + seenCount + ' fois.';
      info.appendChild(seenLine);
    }
    if (d.where) {
      var where = document.createElement('p');
      where.className = 'where';
      var wl = document.createElement('b');
      wl.textContent = 'Où le voir : ';
      where.append(wl, document.createTextNode(d.where));
      info.appendChild(where);
    }
    if (d.fact) {
      var fact = document.createElement('p');
      fact.className = 'fact';
      fact.textContent = d.fact;
      info.appendChild(fact);
    }
    info.classList.add('on');
    var iw = info.offsetWidth || 280;
    var ih = info.offsetHeight || 100;
    var left = box ? box.cx + 26 : W / 2;
    var top = box ? box.top + 8 : H / 2;
    info.style.left = clamp(left, 10, Math.max(10, W - iw - 10)) + 'px';
    info.style.top = clamp(top, 10, Math.max(10, H - ih - 10)) + 'px';
    clearTimeout(infoTimer);
    infoTimer = setTimeout(hideInfo, 7000);
  }

  canvas.addEventListener('pointerdown', function (ev) {
    if (state.mode !== 'playing' && state.mode !== 'paused') return;
    var rect = canvas.getBoundingClientRect();
    var px = ev.clientX - rect.left;
    var py = ev.clientY - rect.top;
    for (var i = state.drawOrder.length - 1; i >= 0; i--) {
      var an = state.drawOrder[i].an;
      var b = an.box;
      if (!b || an.emerge < 0.55) continue;
      var pad = 8;
      if (px >= b.x - pad && px <= b.x + b.w + pad && py >= b.y - pad && py <= b.y + b.h + pad) {
        showInfo(an.def, b);
        return;
      }
    }
    hideInfo();
  });

  $('info').addEventListener('click', hideInfo);

  // ---------- HUD, metres, micro ----------
  function placeBelowBar() {
    var bar = $('bar');
    if (bar && !bar.hidden) {
      var bottom = Math.round(bar.getBoundingClientRect().bottom);
      document.documentElement.style.setProperty('--barBottom', bottom + 'px');
    }
  }

  function updateMeters() {
    if (state.mode === 'playing' || state.mode === 'paused') {
      $('hudT').textContent = timerText();
    }
    placeBelowBar();
    var pct = clamp(state.noise, 0, 1) * 100;
    var lim = clamp(state.limit, 0, 1) * 100;
    document.querySelectorAll('.meter-fill').forEach(function (el) { el.style.width = pct + '%'; });
    document.querySelectorAll('.meter-mark').forEach(function (el) { el.style.left = lim + '%'; });
    document.querySelectorAll('.meter').forEach(function (el) { el.classList.toggle('hot', state.noise >= state.limit); });
  }

  function timerText() {
    var t = state.duration > 0 ? Math.max(0, state.duration - state.elapsed) : state.elapsed;
    return fmtTime(t);
  }

  function updateHudCounts() {
    var total = state.scene ? state.scene.animals.length : 0;
    $('hudN').textContent = state.sessionFound.size + '/' + total;
    var albumTotal = SC.animals.length;
    var seen = albumSeen();
    $('albumCount').textContent = seen + ' / ' + albumTotal;
    $('btnAlbum0').textContent = seen
      ? "Voir l'album des " + castPlural() + ' (' + seen + '/' + albumTotal + ')'
      : "Voir l'album des " + castPlural();
  }

  function popHud() {
    var el = $('hudA');
    el.classList.remove('pop');
    void el.offsetWidth;
    el.classList.add('pop');
  }

  function updateMicUI() {
    var btn = $('btnMic');
    if (state.mic === 'on' || state.meter === 'on' || state.meter === 'pending') {
      btn.hidden = true;
    } else {
      btn.hidden = false;
      btn.textContent = state.mic === 'pending' ? 'Autorisation…' : 'Activer le micro';
    }
    $('simBox').hidden = !state.sim;
    $('chkSim').checked = state.sim;
    if (state.meter === 'on' && !state.sim && state.mic !== 'on') {
      $('micNote').textContent = "Sonomètre USB actif : le bruit est comparé au silence de la pièce.";
    } else if (state.mic === 'on' && !state.sim) {
      $('micNote').textContent = "Micro actif : le bruit est comparé au silence de la pièce. Rien n'est enregistré.";
    } else if (state.mic === 'error') {
      $('micNote').textContent = 'Le micro est inaccessible (permission refusée ou navigateur). Le bruit simulé prend le relais.';
    } else if (state.sim) {
      $('micNote').textContent = 'Mode bruit simulé : utilisez le curseur pour faire varier le bruit.';
    } else {
      $('micNote').textContent = "Le micro n'est pas encore activé. Tu peux jouer avec le bruit simulé.";
    }
    updateMeterUI();
  }

  function updateMeterUI() {
    var supported = !!(window.Sonometer && window.Sonometer.supported());
    var barBtn = $('btnMeter');
    var startBtn = $('btnMeter0');
    var setBtn = $('btnMeter2');
    var note = '';
    if (state.meter === 'on') {
      note = 'Sonomètre connecté' + (state.meterLabel ? ' (' + state.meterLabel + ')' : '') + ' : le bruit est comparé au silence de la pièce.';
    } else if (state.meter === 'pending') {
      note = 'Connexion au sonomètre… Sélectionnez-le si le navigateur le demande.';
    } else if (!supported) {
      note = "Ce navigateur ne gère pas l'USB (WebHID/WebUSB). Utilisez Chrome ou Edge sur ordinateur.";
    } else if (state.meter === 'error') {
      note = 'Sonomètre indisponible. Utilisez le micro ou le bruit simulé.';
    } else {
      note = 'Branchez le sonomètre USB puis cliquez sur Connecter (Chrome ou Edge).';
    }
    if (barBtn) {
      barBtn.textContent = state.meter === 'pending' ? 'Connexion…' : 'Sonomètre';
      barBtn.classList.toggle('on', state.meter === 'on');
      barBtn.classList.toggle('pending', state.meter === 'pending');
      barBtn.title = state.meter === 'on' ? 'Sonomètre connecté (cliquer pour déconnecter)' : 'Connecter le sonomètre USB';
      barBtn.disabled = !supported && state.meter !== 'on';
    }
    [startBtn, setBtn].forEach(function (b) {
      if (!b) return;
      b.textContent = state.meter === 'pending'
        ? 'Recherche…'
        : state.meter === 'on'
          ? 'Déconnecter le sonomètre'
          : 'Connecter le sonomètre';
      b.classList.toggle('on', state.meter === 'on');
      b.classList.toggle('pending', state.meter === 'pending');
      b.disabled = (!supported && state.meter !== 'on') || state.meter === 'pending';
    });
    var note0 = $('meterNote0');
    var note2 = $('meterNote');
    if (note0) note0.textContent = note;
    if (note2) note2.textContent = note;
  }

  function syncLookControls() {
    var sc = state.scene;
    var look = sceneLook(sc);
    var both = look === 'both';
    var nightOn = effectiveNightForScene(sc);
    document.querySelectorAll('#segLook button').forEach(function (b) {
      var isNight = b.dataset.val === 'night';
      var active;
      if (look === 'dark') active = false;
      else if (look === 'day') active = !isNight;
      else if (look === 'night') active = isNight;
      else active = isNight === state.night;
      b.setAttribute('aria-pressed', String(active));
      b.disabled = !both;
    });
    var btn = $('btnLook');
    if (btn) {
      btn.textContent = nightOn ? 'Jour' : 'Nuit';
      btn.disabled = !both;
      btn.title = both ? 'Basculer jour / nuit' : 'Ambiance fixe pour ce décor';
    }
    var note = $('lookNote');
    if (note) {
      var msg = '';
      if (look === 'day') msg = 'Ce décor se déroule toujours en journée.';
      else if (look === 'night') msg = sc && sc.id === 'maison' ? 'Ce décor est toujours au crépuscule.' : 'Ce décor est toujours en ambiance nocturne.';
      else if (look === 'dark') msg = 'Ce décor se passe toujours dans le noir.';
      note.textContent = msg;
      note.hidden = !msg;
    }
  }

  function setLook(val) {
    if (state.scene && !sceneSupportsLookToggle(state.scene)) {
      syncLookControls();
      return;
    }
    state.night = val === 'night';
    saved.settings.look = state.night ? 'night' : 'day';
    persist();
    syncLookControls();
    if (state.mode === 'idle') buildScenePicker();
  }

  function updatePaceNote() {
    var el = $('paceNote');
    if (!el) return;
    var st = tickInterval();
    var firstPeek = Math.min(6, st);
    var arrival = st * 2;
    el.textContent = "En silence : premier œil vers " + Math.round(firstPeek) + ' s, nouvel animal environ toutes les ' + Math.round(arrival) + ' s.';
    var after = $('afterNote');
    if (after) after.textContent = AFTER_NOTES[state.afterNoise] || AFTER_NOTES[0];
  }

  function setLimit(v) {
    v = clamp(Number(v) || 0, 0.04, 0.96);
    state.limit = v;
    saved.settings.limit = v;
    var pct = Math.round(v * 100);
    var l1 = $('lim1');
    var l2 = $('lim2');
    if (l1 && Number(l1.value) !== pct) l1.value = pct;
    if (l2 && Number(l2.value) !== pct) l2.value = pct;
    syncGoalButtons();
  }

  function syncGoalButtons() {
    document.querySelectorAll('#segGoal button').forEach(function (b) {
      var val = Number(b.dataset.val);
      b.setAttribute('aria-pressed', String(Math.abs(val - state.limit) < 0.005));
    });
  }

  function wireSeg(containerId, onChange) {
    var box = $(containerId);
    if (!box) return;
    box.addEventListener('click', function (ev) {
      var b = ev.target.closest('button');
      if (!b || b.disabled || !box.contains(b)) return;
      box.querySelectorAll('button').forEach(function (x) {
        if (x.dataset.val !== undefined) x.setAttribute('aria-pressed', String(x === b));
      });
      onChange(b.dataset.val, b);
    });
  }

  // ---------- Selection du decor ----------
  function buildScenePicker() {
    var box = $('segScene');
    if (!box) return;
    box.innerHTML = '';

    SC.sceneOrder.forEach(function (sid) {
      var sc = SC.scene(sid);
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sceneBtn';
      btn.dataset.scene = sid;
      btn.setAttribute('aria-pressed', String(sid === state.sceneId));
      var cv = document.createElement('canvas');
      drawSceneThumb(cv, sc);
      var span = document.createElement('span');
      span.textContent = sc.name;
      btn.append(cv, span);
      box.appendChild(btn);
    });

    SC.plannedScenes.forEach(function (p) {
      if (SC.isImplemented(p.id)) return;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sceneBtn planned';
      btn.disabled = true;
      var ph = document.createElement('span');
      ph.className = 'plannedThumb';
      ph.textContent = 'Bientôt';
      var span = document.createElement('span');
      span.textContent = p.name;
      btn.append(ph, span);
      box.appendChild(btn);
    });

    $('sceneNote').textContent = state.scene ? state.scene.tagline : '';
  }

  function openAlbum() {
    stopAlbumAnimations();
    updateCastLabels();
    buildAlbum();
    showSheet('album');
    var scroll = $('albumScroll');
    if (scroll) scroll.scrollTop = 0;
    albumActiveScene = null;
    updateAlbumActiveChip();
    startAlbumAnimations();
  }

  function openSettings() {
    $('chkSounds').checked = state.sounds;
    $('chkSim').checked = state.sim;
    document.querySelectorAll('#segPat button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(Number(b.dataset.val) === state.patience));
    });
    document.querySelectorAll('#segAfter button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(Number(b.dataset.val) === state.afterNoise));
    });
    updatePaceNote();
    updateMicUI();
    showSheet('settings');
  }

  window.addEventListener('pagehide', function () {
    releaseWakeLock();
    if (meterSession) {
      try { meterSession.disconnect(); } catch (e) {}
    }
  });

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      var el = document.documentElement;
      if (el.requestFullscreen) el.requestFullscreen().catch(function () {});
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(function () {});
    }
  }

  // ---------- Branchements ----------
  function init() {
    resize();
    window.addEventListener('resize', resize);
    if (!SC.sceneOrder.length) {
      console.error('Sono-animaux : aucune scène enregistrée.');
      return;
    }

    selectScene(SC.isImplemented(saved.scene) ? saved.scene : SC.sceneOrder[0]);
    buildScenePicker();

    var l1 = $('lim1');
    var l2 = $('lim2');
    l1.value = Math.round(state.limit * 100);
    l2.value = Math.round(state.limit * 100);
    setLimit(state.limit);
    l1.addEventListener('input', function () { setLimit(Number(l1.value) / 100); });
    l2.addEventListener('input', function () { setLimit(Number(l2.value) / 100); });
    l1.addEventListener('change', persist);
    l2.addEventListener('change', persist);

    wireSeg('segDur', function (val) {
      state.duration = Number(val);
      updatePaceNote();
    });
    wireSeg('segGoal', function (val) {
      setLimit(Number(val));
      persist();
    });
    wireSeg('segPat', function (val) {
      state.patience = Number(val);
      saved.settings.patience = state.patience;
      persist();
    });
    wireSeg('segAfter', function (val) {
      state.afterNoise = Number(val);
      saved.settings.afterNoise = state.afterNoise;
      persist();
      updatePaceNote();
    });
    wireSeg('segSpeed', function (val) {
      state.speed = Number(val);
      saved.settings.speed = state.speed;
      persist();
      updatePaceNote();
    });
    wireSeg('segLook', function (val) { setLook(val); });
    setLook(state.night ? 'night' : 'day');

    document.querySelectorAll('#segSpeed button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(Math.abs(Number(b.dataset.val) - state.speed) < 0.01));
    });
    document.querySelectorAll('#segPat button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(Number(b.dataset.val) === state.patience));
    });
    document.querySelectorAll('#segAfter button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(Number(b.dataset.val) === state.afterNoise));
    });
    var pressedDur = document.querySelector('#segDur button[aria-pressed="true"]');
    state.duration = pressedDur ? Number(pressedDur.dataset.val) : 300;

    $('chkSounds').checked = state.sounds;
    $('chkSounds').addEventListener('change', function (ev) {
      state.sounds = ev.target.checked;
      saved.settings.sounds = state.sounds;
      persist();
      if (state.sounds && state.mode === 'playing') {
        ensureAudio();
        startAmbience();
      } else if (!state.sounds) {
        stopAmbience();
      }
    });

    $('chkSim').checked = state.sim;
    $('chkSim').addEventListener('change', function (ev) {
      state.sim = ev.target.checked;
      saved.settings.sim = state.sim;
      persist();
      updateMicUI();
    });

    $('simIn').addEventListener('input', function (ev) {
      state.simValue = Number(ev.target.value);
    });

    $('btnCal').addEventListener('click', function () {
      if (state.sim) {
        toast('Désactive le bruit simulé pour recalibrer le silence');
        return;
      }
      if ((state.meter === 'on' || state.mic === 'on')) {
        baselineDb = null;
        toast('Calibrage relancé : restez au calme quelques secondes');
      } else {
        toast('Active le micro ou le sonomètre pour recalibrer le silence');
      }
    });

    $('btnGo').addEventListener('click', startSession);
    $('btnAlbum0').addEventListener('click', openAlbum);
    $('btnPause').addEventListener('click', pauseSession);
    $('btnResume').addEventListener('click', resumeSession);
    $('btnQuit').addEventListener('click', function () {
      $('paused').hidden = true;
      document.body.classList.remove('paused');
      endSession();
    });
    $('btnMic').addEventListener('click', enableMic);
    $('btnMeter').addEventListener('click', toggleMeter);
    $('btnMeter0').addEventListener('click', toggleMeter);
    $('btnMeter2').addEventListener('click', toggleMeter);
    $('btnAlbum').addEventListener('click', openAlbum);
    var albumScrollEl = $('albumScroll');
    if (albumScrollEl) {
      var albumScrollPending = false;
      albumScrollEl.addEventListener('scroll', function () {
        if (albumScrollPending) return;
        albumScrollPending = true;
        requestAnimationFrame(function () {
          albumScrollPending = false;
          updateAlbumActiveChip();
        });
      }, { passive: true });
    }
    var albumChipsEl = $('albumChips');
    if (albumChipsEl) {
      albumChipsEl.addEventListener('click', function (ev) {
        var b = ev.target.closest('.albumChip');
        if (!b || !b.dataset.scene) return;
        scrollToAlbumScene(b.dataset.scene);
      });
    }
    $('btnSet').addEventListener('click', openSettings);
    $('btnLook').addEventListener('click', function () { setLook(state.night ? 'day' : 'night'); });
    $('btnFull').addEventListener('click', toggleFullscreen);
    $('btnEnd').addEventListener('click', endSession);
    $('btnAgain').addEventListener('click', startSession);
    $('btnHome').addEventListener('click', goHome);
    $('btnAlbum3').addEventListener('click', openAlbum);
    $('menuBtn').addEventListener('click', wakeUi);
    if ($('btnMicRetry')) $('btnMicRetry').addEventListener('click', enableMic);

    $('segScene').addEventListener('click', function (ev) {
      var b = ev.target.closest('button');
      if (!b || b.disabled || !b.dataset.scene) return;
      if (!SC.isImplemented(b.dataset.scene) || b.dataset.scene === state.sceneId) return;
      selectScene(b.dataset.scene);
      buildScenePicker();
      updateHudCounts();
      updateMeters();
      updatePaceNote();
      $('hudT').textContent = timerText();
    });

    document.querySelectorAll('[data-close]').forEach(function (b) {
      b.addEventListener('click', function () {
        var sheet = b.closest('.sheet');
        if (sheet) {
          sheet.hidden = true;
          if (sheet.id === 'album') stopAlbumAnimations();
        }
      });
    });

    window.addEventListener('pointermove', wakeUi, { passive: true });
    window.addEventListener('pointermove', function (ev) {
      state.pointerNx = clamp((ev.clientX / Math.max(1, window.innerWidth)) * 2 - 1, -1, 1);
    }, { passive: true });
    window.addEventListener('pointerdown', wakeUi, { passive: true });
    window.addEventListener('keydown', wakeUi);
    window.addEventListener('blur', function () { state.pointerNx = 0; });

    document.addEventListener('keydown', function (ev) {
      if (ev.key !== 'Escape') return;
      var open = ['album', 'settings', 'recap'].map($).filter(function (el) {
        return el && !el.hidden;
      });
      if (open.length) {
        var topSheet = open[open.length - 1];
        topSheet.hidden = true;
        if (topSheet.id === 'album') stopAlbumAnimations();
        return;
      }
      if (state.mode === 'playing') pauseSession();
      else if (state.mode === 'paused') resumeSession();
    });

    document.addEventListener('visibilitychange', function () {
      if (document.hidden && state.mode === 'playing') pauseSession();
      else if (!document.hidden && state.mode === 'playing') requestWakeLock();
    });
    document.addEventListener('fullscreenchange', function () {
      try {
        if (document.fullscreenElement && matchMedia('(pointer:coarse)').matches && screen.orientation && screen.orientation.lock) {
          screen.orientation.lock('landscape').catch(function () {});
        }
      } catch (e) {}
    });

    document.body.classList.add('idle');
    updatePaceNote();
    updateMicUI();
    updateHudCounts();
    updateMeters();
    requestAnimationFrame(frame);
  }

  init();
})();
