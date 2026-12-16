(function (global) {
  'use strict';

  var SC = global.SC = global.SC || {};

  SC.draw = SC.draw || {};
  SC.scenes = {};
  SC.sceneOrder = [];
  SC.animals = [];
  SC.animalsByKey = {};

  SC.RARITY = {
    common: 'Commun',
    rare: 'Rare',
    epic: 'Épique'
  };

  SC.plannedScenes = [];

  SC.clamp = function (v, a, b) {
    return Math.max(a, Math.min(b, v));
  };

  SC.easeOut = function (p) {
    p = SC.clamp(p, 0, 1);
    return 1 - Math.pow(1 - p, 3);
  };

  SC.rng = function (seed) {
    var s = seed >>> 0;
    return function () {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  };

  /*
   * Enregistrement d'un environnement (scene).
   *
   * SC.registerScene({
   *   id: 'jungle',
   *   name: 'Jungle',
   *   tagline: 'Texte court affiche dans le selecteur',
   *   rows: [{ y: 0.72, scale: 0.62 }, ...],   // lignes de profondeur (optionnel)
   *   shadows: true,                            // ombre sous les animaux (optionnel)
   *   backdrop: function (ctx, env, t) {},      // decor complet, dessine avant les animaux
   *   foreground: function (ctx, env, t) {},    // premier plan, dessine apres les animaux (optionnel)
   *   rowCover: function (ctx, env, t, rowIndex, row) {}, // herbes/buissons devant chaque rangee,
   *                                            // dessines apres ses animaux pour les cacher (optionnel)
   *   // Le moteur fait sortir chaque animal de derriere le decor (clip + cachette hideX + rebond).
   *   // Les seuils sont calcules automatiquement et l'ordre de sortie est melange a chaque partie ;
   *   // en cas de bruit, le calme baisse progressivement et les animaux se cachent un par un.
   *   animals: [{
   *     id: 'jaguar', name: 'Jaguar', rarity: 'rare',
   *     size: 120,                // hauteur approximative en unites de dessin
   *     desc: '...',
   *     threshold: 0.4,           // niveau de calme (0 a 1) pour sortir
   *     x: 0.6, row: 1, dir: -1,  // position horizontale, ligne, orientation
   *     draw: function (ctx, t, mood) {} // dessine aux pieds (0,0), tourne vers la droite
   *   }]
   * })
   *
   * env = { W, H, t, baseScale }.
   * Les animaux recoivent leurs positions et leur echelle du moteur (app.js).
   */
  SC.registerScene = function (def) {
    if (!def || !def.id || !def.name) throw new Error('SC.registerScene : id et name sont obligatoires');
    if (SC.scenes[def.id]) {
      console.warn('Scene deja enregistree : ' + def.id);
      return;
    }
    def.rows = def.rows || [
      { y: 0.72, scale: 0.62 },
      { y: 0.82, scale: 0.85 },
      { y: 0.93, scale: 1.12 }
    ];
    def.aquatic = !!def.aquatic;
    def.dark = !!def.dark;
    def.night = !!def.night;
    def.look = def.look === 'day' || def.look === 'night' || def.look === 'dark' ? def.look : 'both';
    def.shadows = def.shadows !== undefined ? !!def.shadows : !(def.aquatic || def.dark);
    def.backdrop = def.backdrop || function () {};
    def.foreground = def.foreground || function () {};
    def.rowCover = def.rowCover || null;
    def.particles = def.particles || null;
    def.perchSpots = Array.isArray(def.perchSpots) ? def.perchSpots : [];
    def.hides = Array.isArray(def.hides) ? def.hides : null;
    def.finale = def.finale && typeof def.finale.draw === 'function' ? def.finale : null;
    def.ambience = def.ambience || def.id;
    def.castLabel = def.castLabel || null;
    def.castOne = def.castOne || null;
    def.animals = def.animals || [];

    def.animals.forEach(function (a) {
      if (!a.id || !a.name || typeof a.draw !== 'function') {
        throw new Error('Animal invalide dans la scene ' + def.id);
      }
      a.scene = def.id;
      a.key = def.id + ':' + a.id;
      if (SC.animalsByKey[a.key]) throw new Error('Animal deja enregistre : ' + a.key);
      if (typeof a.dir !== 'number') a.dir = 1;
      if (typeof a.threshold !== 'number') a.threshold = 0.2;
      if (typeof a.size !== 'number') a.size = 120;
      if (typeof a.rarity !== 'string') a.rarity = 'common';
      SC.animals.push(a);
      SC.animalsByKey[a.key] = a;
    });

    SC.scenes[def.id] = def;
    SC.sceneOrder.push(def.id);
  };

  SC.scene = function (id) {
    return SC.scenes[id] || null;
  };

  SC.animalsOf = function (id) {
    var s = SC.scenes[id];
    return s ? s.animals : [];
  };

  SC.getAnimal = function (key) {
    return SC.animalsByKey[key] || null;
  };

  SC.isImplemented = function (id) {
    return !!SC.scenes[id];
  };
})(window);
