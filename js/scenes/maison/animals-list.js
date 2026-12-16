(function (SC) {
  'use strict';
  var D = SC.draw;

  SC.maisonAnimals = [
    {
      id: 'chauvesouris', name: 'Chauve-souris', rarity: 'common', size: 84, draw: D.chauvesouris,
      desc: "Elle sort du grenier au crépuscule et virevolte autour du toit en poussant de tout petits cris.",
      where: "en vol autour du toit et du grenier", fact: "Elle se dirige dans le noir grâce aux échos de sa voix, comme un petit sonar.",
      x: 0.10, hideX: 0.03, row: 0, dir: 1,
      motion: 'fly', air: 0.28, flyStyle: 'wave', flyScale: 1.45,
      glow: { color: '#b8a8ff', radius: 0.5, intensity: 0.16, speed: 1.4 }
    },
    {
      id: 'hibou', name: 'Hibou savant', rarity: 'epic', size: 164, draw: D.hibou,
      desc: "Posé sur le toit, ce grand hibou à lunettes rondes veille sur la nuit, son petit chapeau de savant vissé sur la tête.",
      where: "perché sur le toit de la maison, près de la cheminée", fact: "Ses grands yeux voient presque aussi bien la nuit que le jour, et sa tête peut pivoter de plus d'un demi-tour.",
      x: 0.79, hideX: 0.70, row: 1, dir: 1,
      motion: 'fly', perchSpot: 3, flyScale: 1.35,
      wing: { x: 0, y: -10, span: 40, color: '#6a4a32', dark: '#4a3222', tip: '#b98a5e' },
      glow: { color: '#ffd98a', radius: 0.8, intensity: 0.22, speed: 1.3 }
    },
    {
      id: 'papillonnuit', name: 'Papillon de nuit', rarity: 'common', size: 64, draw: D.papillonnuit,
      desc: "Ses ailes crème tachetées d'ocelles dorés tournoient autour de la lanterne du jardin.",
      where: "autour de la lanterne, près de la maison", fact: "Ses grands yeux composés l'aident à trouver son chemin même dans la pénombre.",
      x: 0.10, hideX: 0.05, row: 1, dir: 1,
      motion: 'fly', air: 0.52, flyStyle: 'flutter', flyScale: 1.45,
      glow: { color: '#ffe9a0', radius: 0.45, intensity: 0.15, speed: 1.8 }
    },
    {
      id: 'corbeau', name: 'Corbeau', rarity: 'rare', size: 100, draw: D.corbeau,
      desc: "Perché sur une branche du vieux pommier, il lisse ses plumes bleu nuit et lance un croassement grave.",
      where: "perché dans le vieux pommier, près de la maison", fact: "Les corbeaux sont parmi les oiseaux les plus intelligents : ils savent reconnaître les visages.",
      x: 0.26, hideX: 0.18, row: 1, dir: 1,
      motion: 'fly', perchSpot: 0, flyScale: 1.35,
      wing: { x: 0, y: -34, span: 32, color: '#2f3344' }
    },
    {
      id: 'dragoncheminee', name: 'Dragon des cheminées', rarity: 'rare', size: 118, draw: D.dragoncheminee,
      desc: "Un petit dragon couleur braise s'envole de la cheminée dans un nuage de fumée, ses ailes rousses bien déployées.",
      where: "en vol au-dessus de la cheminée, dans la fumée", fact: "On raconte qu'il se perche sur les toits pour réchauffer les tuiles avant la nuit.",
      x: 0.44, hideX: 0.34, row: 1, dir: 1,
      motion: 'fly', air: 0.34, flyStyle: 'flutter', flyScale: 1.4,
      glow: { color: '#ffb84a', radius: 0.75, intensity: 0.3, speed: 2.0 }
    },
    {
      id: 'feufollet', name: 'Feu follet', rarity: 'rare', size: 84, draw: D.feufollet,
      desc: "Une petite lueur verte danse au-dessus du jardin en laissant une traînée lumineuse derrière elle.",
      where: "en flottant au-dessus du jardin, près du puits", fact: "Les feux follets des contes sont souvent... de simples lucioles ou des reflets de lune sur l'eau.",
      x: 0.63, hideX: 0.54, row: 1, dir: 1,
      motion: 'float', air: 0.48, floatSpeed: 1.5, floatBob: 0.07,
      glow: { color: '#8ff7c8', radius: 3.0, intensity: 1.05, speed: 2.2 }
    },
    {
      id: 'petitfantome', name: 'Petit fantôme', rarity: 'rare', size: 102, draw: D.petitfantome,
      desc: "Tout rond et tout doux, ce petit fantôme blanc flotte devant les fenêtres en souriant à la ronde.",
      where: "en flottant devant la maison, près des fenêtres chaudes", fact: "Il n'a pas du tout envie de faire peur : son plus grand plaisir est de veiller sur le jardin.",
      x: 0.80, hideX: 0.72, row: 1, dir: 1,
      motion: 'float', air: 0.38, floatSpeed: 1.2, floatBob: 0.08,
      glow: { color: '#d8d0ff', radius: 1.5, intensity: 0.55, speed: 1.6 }
    },
    {
      id: 'loir', name: 'Loir', rarity: 'common', size: 78, draw: D.loir,
      desc: "Ce petit rongeur gris à la grande queue touffue sort de sa souche en faisant de petits bonds maladroits.",
      where: "près du tronc creux et de la souche, au fond du jardin", fact: "Le loir passe l'hiver au repos dans un nid bien caché, sous les feuilles mortes.",
      x: 0.11, hideX: 0.04, row: 2, dir: 1
    },
    {
      id: 'grillon', name: 'Grillon', rarity: 'common', size: 62, draw: D.grillon,
      desc: "Caché dans les hautes herbes, il frotte ses ailes pour lancer son chant strident au crépuscule.",
      where: "dans les hautes herbes, près du muret de pierre", fact: "Ce sont surtout les grillons mâles qui chantent pour appeler les femelles.",
      x: 0.36, hideX: 0.28, row: 2, dir: 1
    },
    {
      id: 'chatnoir', name: 'Chat noir', rarity: 'common', size: 108, draw: D.chatnoir,
      desc: "Il se promène avec élégance sur le muret de pierre, sa queue noire relevée en point d'interrogation.",
      where: "sur le muret de pierre, près de la maison", fact: "Dans certaines régions, croiser un chat noir porte bonheur : tout dépend de la direction !",
      x: 0.62, hideX: 0.54, row: 2, dir: 1
    },
    {
      id: 'lapinmagicien', name: 'Lapin magicien', rarity: 'epic', size: 110, draw: D.lapinmagicien,
      desc: "Sorti d'un grand chapeau violet posé sur la terrasse, ce lapin blanc fait briller des étoiles autour de lui.",
      where: "dans son grand chapeau, sur la terrasse de la maison", fact: "Les tours de magie préférés des lapins ? Disparaître pile au moment du goûter.",
      x: 0.86, hideX: 0.78, row: 2, dir: 1
    },
    {
      id: 'furet', name: 'Furet', rarity: 'common', size: 104, draw: D.furet,
      desc: "Souple comme une anguille, il sort de son terrier sous le tas de bois et se faufile dans l'herbe.",
      where: "devant son terrier, sous le tas de bois", fact: "C'est un cousin du putois : il est très curieux et adore explorer le moindre trou.",
      x: 0.08, hideX: 0.08, burrowX: 0.08, row: 3, dir: 1, motion: 'burrow'
    },
    {
      id: 'herisson', name: 'Hérisson', rarity: 'common', size: 112, draw: D.herisson,
      desc: "Il trottine au pied du buisson, son petit museau pointé vers le sol, en quête d'un escargot ou d'une baie.",
      where: "près du buisson et de la haie, au fond du jardin", fact: "Il peut avoir jusqu'à six mille piquants, qui sont en fait des poils très durs.",
      x: 0.32, hideX: 0.24, row: 3, dir: 1
    },
    {
      id: 'crapaud', name: 'Crapaud', rarity: 'common', size: 88, draw: D.crapaud,
      desc: "Bien dodu près du petit bassin, il gonfle sa gorge et attrape au vol un moustique égaré.",
      where: "bord du petit bassin, près des pierres", fact: "Il ne provoque pas de verrues : sa peau bosselée est simplement toute douce et humide.",
      x: 0.56, hideX: 0.48, row: 3, dir: 1
    },
    {
      id: 'salamandre', name: 'Salamandre de feu', rarity: 'rare', size: 96, draw: D.salamandre,
      desc: "Des taches de braise orange luisent sur son dos sombre tandis qu'elle avance près de la vieille souche.",
      where: "près de la souche creuse, au bord du jardin", fact: "Dans les contes, la salamandre est la reine du feu : en vrai, elle aime surtout les endroits humides.",
      x: 0.82, hideX: 0.74, row: 3, dir: 1,
      glow: { color: '#ff9a4a', radius: 0.75, intensity: 0.3, speed: 2.2 }
    }
  ];
})(window.SC);
