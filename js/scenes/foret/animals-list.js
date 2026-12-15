(function (SC) {
  'use strict';
  var D = SC.draw;

  SC.foretAnimals = [
    {
      id: 'rabbit', name: 'Lapin de garenne', rarity: 'common', size: 80, draw: D.frabbit,
      desc: "Ses longues oreilles tournent sans cesse. Il bondit vers son terrier au moindre bruit.",
      x: 0.09, hideX: 0.03, row: 1, dir: 1
    },
    {
      id: 'fsquirrel', name: 'Écureuil roux', rarity: 'common', size: 92, draw: D.fsquirrel,
      desc: "Il saute de branche en branche, une noisette entre les pattes, la queue en panache.",
      x: 0.10, hideX: 0.04, row: 2, dir: 1
    },
    {
      id: 'fhedgehog', name: 'Hérisson', rarity: 'common', size: 80, draw: D.fhedgehog,
      desc: "Il trottine dans les feuilles mortes et se roule en boule dès qu'il a peur.",
      x: 0.49, hideX: 0.43, row: 0, dir: 1
    },
    {
      id: 'mole', name: 'Taupe', rarity: 'common', size: 70, draw: D.mole,
      desc: "Ses pattes larges creusent des galeries sous la mousse. Elle sort à peine son museau.",
      x: 0.24, hideX: 0.18, row: 2, dir: 1
    },
    {
      id: 'snail', name: 'Escargot', rarity: 'common', size: 68, draw: D.snail,
      desc: "Il avance tout doucement, sa coquille en spirale sur le dos, surtout après la pluie.",
      x: 0.36, hideX: 0.30, row: 0, dir: 1
    },
    {
      id: 'robin', name: 'Rouge-gorge', rarity: 'common', size: 64, draw: D.robin,
      desc: "Sa poitrine orange vif illumine le sous-bois. Il sautille près des feuilles en quête de vers.",
      x: 0.10, hideX: 0.04, row: 0, dir: 1,
      wing: { x: 0, y: -24, span: 20, color: '#9a8a5a' }
    },
    {
      id: 'woodmouse', name: 'Mulot', rarity: 'common', size: 58, draw: D.woodmouse,
      desc: "Minuscule et vif, il file entre les racines, le museau toujours en mouvement.",
      x: 0.23, hideX: 0.17, row: 0, dir: 1
    },
    {
      id: 'fawn', name: 'Faon', rarity: 'common', size: 118, draw: D.fawn,
      desc: "Ses taches blanches le cachent parmi les feuilles. Il attend sa maman en silence.",
      x: 0.25, hideX: 0.19, row: 1, dir: 1
    },
    {
      id: 'fox', name: 'Renard roux', rarity: 'rare', size: 122, draw: D.fox,
      desc: "Fin et malin, il rôde près des terriers, sa belle queue rousse frôlant les fougères.",
      x: 0.42, hideX: 0.36, row: 1, dir: 1
    },
    {
      id: 'badger', name: 'Blaireau', rarity: 'rare', size: 110, draw: D.badger,
      desc: "Ses rayures noires et blanches le rendent unique. Il sort surtout à la tombée du jour.",
      x: 0.59, hideX: 0.53, row: 1, dir: 1
    },
    {
      id: 'boar', name: 'Sanglier', rarity: 'rare', size: 138, draw: D.boar,
      desc: "Solide sur ses pattes, il fouille la terre de son groin pour déterrer racines et glands.",
      x: 0.78, hideX: 0.72, row: 1, dir: 1
    },
    {
      id: 'roedeer', name: 'Chevreuil', rarity: 'rare', size: 134, draw: D.roedeer,
      desc: "Discret et gracieux, il traverse la clairière d'un pas léger avant de disparaître dans les bois.",
      x: 0.54, hideX: 0.48, row: 2, dir: 1
    },
    {
      id: 'marten', name: 'Martre', rarity: 'rare', size: 102, draw: D.marten,
      desc: "Agile et curieuse, elle se glisse entre les troncs, son beau plastron clair bien visible.",
      x: 0.38, hideX: 0.32, row: 2, dir: 1
    },
    {
      id: 'jay', name: 'Geai des chênes', rarity: 'rare', size: 98, draw: D.jay,
      desc: "Ses plumes bleues éclatent dans la lumière. Son cri rauque prévient tout le bois.",
      x: 0.82, hideX: 0.88, row: 0, dir: -1,
      motion: 'fly', air: 0.40, flyStyle: 'wave', flyScale: 1.1,
      wing: { x: -2, y: -44, span: 36, color: '#4a8ac9' }
    },
    {
      id: 'fpic', name: 'Pic épeiche', rarity: 'rare', size: 96, draw: D.fpic,
      desc: "Il tambourine les troncs de son bec solide pour trouver les insectes cachés dans l'écorce.",
      x: 0.62, hideX: 0.56, row: 0, dir: 1,
      wing: { x: 0, y: -42, span: 30, color: '#2e2a28' }
    },
    {
      id: 'ftawny', name: 'Chouette hulotte', rarity: 'rare', size: 98, draw: D.ftawny,
      desc: "Son vol est silencieux comme la nuit. Son hululement résonne entre les grands arbres.",
      x: 0.88, hideX: 0.94, row: 2, dir: -1,
      motion: 'fly', air: 0.32, flyStyle: 'wave', flyScale: 1.1,
      wing: { x: 0, y: -44, span: 38, color: '#7a6244' }
    },
    {
      id: 'stag', name: 'Cerf', rarity: 'epic', size: 185, draw: D.stag,
      desc: "Sa grande ramure impressionne tout le bois. Quand il apparaît, la forêt retient son souffle.",
      x: 0.42, hideX: 0.34, row: 3, dir: 1
    },
    {
      id: 'lynx', name: 'Lynx', rarity: 'epic', size: 128, draw: D.lynx,
      desc: "Ses oreilles pointues et son regard perçant en font le fantôme des sous-bois.",
      x: 0.72, hideX: 0.66, row: 2, dir: 1
    },
    {
      id: 'fbear', name: 'Ours brun', rarity: 'epic', size: 178, draw: D.fbear,
      desc: "Grand et paisible, il flaire les troncs à la recherche de miel et de baies.",
      x: 0.16, hideX: 0.09, row: 3, dir: 1
    },
    {
      id: 'graywolf', name: 'Loup gris', rarity: 'epic', size: 144, draw: D.graywolf,
      desc: "Discret et prudent, il observe la clairière de ses yeux jaunes avant de s'enfoncer dans les bois.",
      x: 0.70, hideX: 0.63, row: 3, dir: 1
    }
  ];
})(window.SC);
