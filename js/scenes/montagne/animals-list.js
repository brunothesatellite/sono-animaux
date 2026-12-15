(function (SC) {
  'use strict';
  var D = SC.draw;

  SC.montagneAnimals = [
    {
      id: 'vautour', name: 'Vautour fauve', rarity: 'rare', size: 150, draw: D.vautour,
      desc: "Ses grandes ailes brun fauve se déploient largement tandis qu'il décrit de grands cercles au-dessus des sommets.",
      where: "en vol plané très haut au-dessus des falaises", fact: "Il repère les courants d'air chaud et se laisse porter sans presque jamais battre des ailes.",
      x: 0.14, hideX: 0.04, row: 0, dir: 1,
      motion: 'fly', air: 0.2, flyStyle: 'soar', flyScale: 1.45,
      wing: { x: 0, y: -4, span: 76, color: '#8a6a42', tip: '#4f3a28' }
    },
    {
      id: 'gypaete', name: 'Gypaète barbu', rarity: 'rare', size: 160, draw: D.gypaete,
      desc: "Ses longues ailes noires et sa queue rousse tranchent sur la neige alors qu'il plane au-dessus de la vallée.",
      where: "en vol plané le long des grandes falaises", fact: "Il laisse tomber des os du haut des falaises pour les casser et en manger la moelle.",
      x: 0.44, hideX: 0.32, row: 0, dir: 1,
      motion: 'fly', air: 0.18, flyStyle: 'soar', flyScale: 1.45,
      wing: { x: 0, y: -4, span: 82, color: '#2f2e38', tip: '#4f4e5c' }
    },
    {
      id: 'aigle', name: 'Aigle royal', rarity: 'epic', size: 168, draw: D.aigle,
      desc: "Le roi des montagnes plane en silence, ses plumes dorées de la nuque brillant dans la lumière du matin.",
      where: "très haut dans le ciel, près des pics enneigés", fact: "Sa vue est si perçante qu'il peut repérer un petit lièvre à plus de deux kilomètres.",
      x: 0.76, hideX: 0.88, row: 0, dir: -1,
      motion: 'fly', air: 0.14, flyStyle: 'soar', flyScale: 1.45,
      wing: { x: 0, y: -4, span: 84, color: '#5a422e', tip: '#d9a84a' },
      glow: { color: '#ffd98a', radius: 0.8, intensity: 0.2, speed: 1.2 }
    },
    {
      id: 'lagopede', name: 'Lagopède alpin', rarity: 'common', size: 74, draw: D.lagopede,
      desc: "Tout blanc comme la neige, il picore les baies de la prairie en gardant un œil sur le ciel.",
      where: "sur la prairie alpine, près des névés", fact: "Son plumage devient tout blanc en hiver pour se fondre dans la neige.",
      x: 0.10, hideX: 0.04, row: 1, dir: 1,
      motion: 'fly', air: 0.64, flyStyle: 'flutter', flyScale: 1.35
    },
    {
      id: 'choucas', name: 'Choucas des tours', rarity: 'common', size: 76, draw: D.choucas,
      desc: "Ce petit corvidé gris et noir virevolte près des rochers en poussant des cris clairs et joyeux.",
      where: "perché sur un rocher, près du sentier", fact: "Les choucas vivent en groupes bruyants et s'entraident pour trouver leur nourriture.",
      x: 0.30, hideX: 0.24, row: 1, dir: 1,
      motion: 'fly', perchSpot: 0, flyScale: 1.35,
      wing: { x: 0, y: -30, span: 32, color: '#4f5464' }
    },
    {
      id: 'crave', name: 'Crave à bec rouge', rarity: 'common', size: 84, draw: D.crave,
      desc: "Posé bien droit sur un bloc de granite, il fait briller son bec rouge vif et ses plumes noires bleutées.",
      where: "perché sur un rocher, au-dessus de la prairie", fact: "Son bec rouge vif le distingue au premier coup d'œil des autres corvidés.",
      x: 0.52, hideX: 0.46, row: 1, dir: 1,
      motion: 'fly', perchSpot: 1, flyScale: 1.35,
      wing: { x: 0, y: -32, span: 34, color: '#2f303a' }
    },
    {
      id: 'bouquetin', name: 'Bouquetin', rarity: 'rare', size: 138, draw: D.bouquetin,
      desc: "Ses longues cornes recourbées en sabre lui servent d'équilibre tandis qu'il grimpe hardiment la falaise.",
      where: "sur les falaises de granite, au-dessus de l'alpage", fact: "Il peut grimper sur des parois presque verticales grâce à ses sabots antidérapants.",
      x: 0.80, hideX: 0.72, row: 1, dir: 1,
      motion: 'climb', climbY: 0.64, climbAngle: 0
    },
    {
      id: 'chamois', name: 'Chamois', rarity: 'common', size: 116, draw: D.chamois,
      desc: "Souple et léger, il saute de rocher en rocher sur l'éboulis sans jamais perdre l'équilibre.",
      where: "sur les rochers de l'éboulis", fact: "Ses cornes fines et recourbées portent un petit crochet caractéristique.",
      x: 0.10, hideX: 0.18, row: 2, dir: 1,
      motion: 'climb', climbY: 0.73, climbAngle: 0
    },
    {
      id: 'tetras', name: 'Tétras lyre', rarity: 'rare', size: 94, draw: D.tetras,
      desc: "Dans la clairière, il ouvre sa queue en lyre et fait la roue en poussant un petit chant étrange.",
      where: "dans la clairière, près des mélèzes", fact: "Au printemps, les mâles se retrouvent sur une même clairière pour parader ensemble.",
      x: 0.30, hideX: 0.24, row: 2, dir: 1
    },
    {
      id: 'lynx', name: 'Lynx boréal', rarity: 'rare', size: 128, draw: D.lynx,
      desc: "Discret et silencieux, il observe les alentours de ses grands yeux dorés, ses oreilles pointées terminées de petits pinceaux noirs.",
      where: "sur les rochers, à l'orée des sapins", fact: "Ses grandes pattes couvertes de poils agissent comme des raquettes dans la neige.",
      x: 0.50, hideX: 0.58, row: 2, dir: -1,
      motion: 'climb', climbY: 0.8, climbAngle: 0
    },
    {
      id: 'mouflon', name: 'Mouflon', rarity: 'rare', size: 122, draw: D.mouflon,
      desc: "Avec ses grandes cornes en spirale, il avance prudemment sur l'éboulis en compagnie de ses congénères.",
      where: "sur l'éboulis, au pied des falaises", fact: "Ses cornes ne s'arrêtent jamais de pousser : elles se recourbent en spirale au fil des ans.",
      x: 0.70, hideX: 0.64, row: 2, dir: 1
    },
    {
      id: 'loup', name: 'Loup gris', rarity: 'epic', size: 162, draw: D.graywolf,
      desc: "Au sommet de la crête, il dresse les oreilles et observe la vallée d'un air tranquille et assuré.",
      where: "sur la crête, au-dessus de l'alpage", fact: "Les loups vivent en meute et communiquent entre eux par leurs hurlements.",
      x: 0.90, hideX: 0.96, row: 2, dir: -1
    },
    {
      id: 'marmotte', name: 'Marmotte', rarity: 'common', size: 88, draw: D.marmotte,
      desc: "Debout devant son terrier, elle siffle pour prévenir les autres du moindre danger.",
      where: "devant son terrier, dans la prairie alpine", fact: "Elle passe tout l'hiver bien au chaud dans son terrier, à dormir profondément.",
      x: 0.08, hideX: 0.08, burrowX: 0.08, row: 3, dir: 1, motion: 'burrow'
    },
    {
      id: 'pika', name: 'Pika', rarity: 'common', size: 66, draw: D.pika,
      desc: "Ce petit cousin du lapin file entre les rochers de l'éboulis en poussant un cri aigu, une touffe d'herbe à la bouche.",
      where: "dans les failles de l'éboulis", fact: "Il n'hiberne pas : il amasse tout l'été des tas d'herbes séchées pour passer l'hiver.",
      x: 0.24, hideX: 0.24, burrowX: 0.24, row: 3, dir: 1, motion: 'burrow'
    },
    {
      id: 'hermine', name: 'Hermine', rarity: 'common', size: 76, draw: D.hermine,
      desc: "Toute blanche avec le bout de sa queue noir, elle se faufile agilement entre les pierres.",
      where: "entre les rochers, près des congères", fact: "En été, son pelage devient brun : elle change de couleur au fil des saisons.",
      x: 0.40, hideX: 0.46, row: 3, dir: -1
    },
    {
      id: 'lievre', name: 'Lièvre variable', rarity: 'common', size: 86, draw: D.lievre,
      desc: "Ses longues oreilles à pointes noires dépassent des herbes tandis qu'il bondit dans la prairie.",
      where: "dans la prairie alpine, près des rochers", fact: "Comme le lagopède, il blanchit en hiver pour mieux se cacher dans la neige.",
      x: 0.56, hideX: 0.62, row: 3, dir: 1
    },
    {
      id: 'bergeronnette', name: 'Bergeronnette des ruisseaux', rarity: 'common', size: 66, draw: D.bergeronnette,
      desc: "Elle sautille au bord du torrent en hochant sans cesse sa longue queue grise et jaune.",
      where: "au bord du torrent, sur les galets", fact: "Son petit nom vient de sa façon de hocher la queue sans arrêt, comme si elle dansait.",
      x: 0.72, hideX: 0.78, row: 3, dir: 1
    },
    {
      id: 'ours', name: 'Ours brun', rarity: 'epic', size: 196, draw: D.fbear,
      desc: "Il avance lourdement sur le sentier, reniflant les airs à la recherche de baies ou d'un bon coin de miel.",
      where: "sur le sentier, près des grands rochers", fact: "Il peut sentir une odeur délicieuse à plusieurs kilomètres de distance.",
      x: 0.90, hideX: 0.86, row: 3, dir: -1
    }
  ];
})(window.SC);
