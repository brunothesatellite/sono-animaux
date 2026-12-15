(function (SC) {
  'use strict';
  var D = SC.draw;

  SC.foretAnimals = [
    {
      id: 'rabbit', name: 'Lapin de garenne', rarity: 'common', size: 80, draw: D.frabbit,
      desc: "Ses longues oreilles tournent sans cesse. Il bondit vers son terrier au moindre bruit.",
      where: "près des terriers, sous les racines", fact: "Ses oreilles pivotent indépendamment pour repérer les sons.",
      x: 0.09, hideX: 0.03, row: 1, dir: 1
    },
    {
      id: 'fsquirrel', name: 'Écureuil roux', rarity: 'common', size: 92, draw: D.fsquirrel,
      desc: "Il saute de branche en branche, une noisette entre les pattes, la queue en panache.",
      where: "sur une branche ou un tronc", fact: "Il enterre des noisettes et en oublie parfois quelques-unes.",
      x: 0.10, hideX: 0.04, row: 2, dir: 1
    },
    {
      id: 'fhedgehog', name: 'Hérisson', rarity: 'common', size: 80, draw: D.fhedgehog,
      desc: "Il trottine dans les feuilles mortes et se roule en boule dès qu'il a peur.",
      where: "dans les feuilles mortes et près des champignons", fact: "Il se roule en boule grâce aux muscles de son dos.",
      x: 0.49, hideX: 0.43, row: 0, dir: 1
    },
    {
      id: 'mole', name: 'Taupe', rarity: 'common', size: 70, draw: D.mole,
      desc: "Ses pattes larges creusent des galeries sous la mousse. Elle sort à peine son museau.",
      where: "sur le monticule de terre de son terrier", fact: "Elle creuse avec ses pattes avant larges comme des pelles.",
      x: 0.24, hideX: 0.18, row: 2, dir: 1
    },
    {
      id: 'snail', name: 'Escargot', rarity: 'common', size: 68, draw: D.snail,
      desc: "Il avance tout doucement, sa coquille en spirale sur le dos, surtout après la pluie.",
      where: "sur une souche moussue", fact: "Il laisse derrière lui une fine traînée brillante.",
      x: 0.36, hideX: 0.30, row: 0, dir: 1
    },
    {
      id: 'robin', name: 'Rouge-gorge', rarity: 'common', size: 64, draw: D.robin,
      desc: "Sa poitrine orange vif illumine le sous-bois. Il sautille près des feuilles en quête de vers.",
      where: "sur une branche basse, près du sol", fact: "Sa poitrine orange lui sert à se faire remarquer.",
      x: 0.10, hideX: 0.04, row: 0, dir: 1,
      wing: { x: 0, y: -24, span: 20, color: '#9a8a5a' }
    },
    {
      id: 'woodmouse', name: 'Mulot', rarity: 'common', size: 58, draw: D.woodmouse,
      desc: "Minuscule et vif, il file entre les racines, le museau toujours en mouvement.",
      where: "près des racines et des terriers", fact: "Ses grands yeux et ses moustaches l'aident à se repérer la nuit.",
      x: 0.23, hideX: 0.17, row: 0, dir: 1
    },
    {
      id: 'fawn', name: 'Faon', rarity: 'common', size: 118, draw: D.fawn,
      desc: "Ses taches blanches le cachent parmi les feuilles. Il attend sa maman en silence.",
      where: "derrière les fougères", fact: "Ses taches blanches imitent les rais de lumière.",
      x: 0.25, hideX: 0.19, row: 1, dir: 1
    },
    {
      id: 'fox', name: 'Renard roux', rarity: 'rare', size: 122, draw: D.fox,
      desc: "Fin et malin, il rôde près des terriers, sa belle queue rousse frôlant les fougères.",
      where: "derrière un tronc ou près des terriers", fact: "Sa queue touffue l'aide à garder l'équilibre.",
      x: 0.42, hideX: 0.36, row: 1, dir: 1
    },
    {
      id: 'badger', name: 'Blaireau', rarity: 'rare', size: 110, draw: D.badger,
      desc: "Ses rayures noires et blanches le rendent unique. Il sort surtout à la tombée du jour.",
      where: "près des terriers, sous les racines", fact: "Il vit en famille dans un terrier appelé terrier principal.",
      x: 0.59, hideX: 0.53, row: 1, dir: 1
    },
    {
      id: 'boar', name: 'Sanglier', rarity: 'rare', size: 138, draw: D.boar,
      desc: "Solide sur ses pattes, il fouille la terre de son groin pour déterrer racines et glands.",
      where: "derrière les ronces", fact: "Les jeunes marcassins ont des rayures claires pour se camoufler.",
      x: 0.78, hideX: 0.72, row: 1, dir: 1
    },
    {
      id: 'roedeer', name: 'Chevreuil', rarity: 'rare', size: 134, draw: D.roedeer,
      desc: "Discret et gracieux, il traverse la clairière d'un pas léger avant de disparaître dans les bois.",
      where: "à la lisière, derrière un tronc", fact: "Il aboie d'un cri bref quand il se sent menacé.",
      x: 0.54, hideX: 0.48, row: 2, dir: 1
    },
    {
      id: 'marten', name: 'Martre', rarity: 'rare', size: 102, draw: D.marten,
      desc: "Agile et curieuse, elle se glisse entre les troncs, son beau plastron clair bien visible.",
      where: "sur une branche basse ou près d'un tronc", fact: "Elle est assez agile pour descendre un arbre la tête la première.",
      x: 0.38, hideX: 0.32, row: 2, dir: 1
    },
    {
      id: 'jay', name: 'Geai des chênes', rarity: 'rare', size: 98, draw: D.jay,
      desc: "Ses plumes bleues éclatent dans la lumière. Son cri rauque prévient tout le bois.",
      where: "en vol ou près d'un grand tronc", fact: "Il imite parfois le cri d'autres oiseaux.",
      x: 0.82, hideX: 0.88, row: 0, dir: -1,
      motion: 'fly', air: 0.40, flyStyle: 'wave', flyScale: 1.1,
      wing: { x: -2, y: -44, span: 36, color: '#4a8ac9' }
    },
    {
      id: 'fpic', name: 'Pic épeiche', rarity: 'rare', size: 96, draw: D.fpic,
      desc: "Il tambourine les troncs de son bec solide pour trouver les insectes cachés dans l'écorce.",
      where: "accroché à un tronc", fact: "Son bec solide tambourine pour creuser sa loge.",
      x: 0.62, hideX: 0.56, row: 0, dir: 1,
      wing: { x: 0, y: -42, span: 30, color: '#2e2a28' }
    },
    {
      id: 'ftawny', name: 'Chouette hulotte', rarity: 'rare', size: 98, draw: D.ftawny,
      desc: "Son vol est silencieux comme la nuit. Son hululement résonne entre les grands arbres.",
      where: "en vol silencieux ou perché sur une branche", fact: "Son plumage brun se fond parfaitement dans l'écorce.",
      x: 0.88, hideX: 0.94, row: 2, dir: -1,
      motion: 'fly', air: 0.32, flyStyle: 'wave', flyScale: 1.1,
      wing: { x: 0, y: -44, span: 38, color: '#7a6244' }
    },
    {
      id: 'stag', name: 'Cerf', rarity: 'epic', size: 185, draw: D.stag,
      desc: "Sa grande ramure impressionne tout le bois. Quand il apparaît, la forêt retient son souffle.",
      where: "derrière un grand tronc, à la lisière", fact: "Sa ramure repousse chaque année et devient plus imposante.",
      x: 0.42, hideX: 0.34, row: 3, dir: 1
    },
    {
      id: 'lynx', name: 'Lynx', rarity: 'epic', size: 128, draw: D.lynx,
      desc: "Ses oreilles pointues et son regard perçant en font le fantôme des sous-bois.",
      where: "sur un rocher moussu", fact: "Ses oreilles pointues se terminent par de petits pinceaux noirs.",
      x: 0.72, hideX: 0.66, row: 2, dir: 1
    },
    {
      id: 'fbear', name: 'Ours brun', rarity: 'epic', size: 178, draw: D.fbear,
      desc: "Grand et paisible, il flaire les troncs à la recherche de miel et de baies.",
      where: "derrière un rocher ou un gros tronc", fact: "Il grimpe aux arbres pour trouver du miel.",
      x: 0.16, hideX: 0.09, row: 3, dir: 1
    },
    {
      id: 'graywolf', name: 'Loup gris', rarity: 'epic', size: 144, draw: D.graywolf,
      desc: "Discret et prudent, il observe la clairière de ses yeux jaunes avant de s'enfoncer dans les bois.",
      where: "derrière les ronces et les fougères", fact: "Sa meute communique par des hurlements et des postures.",
      x: 0.70, hideX: 0.63, row: 3, dir: 1
    }
  ];
})(window.SC);
