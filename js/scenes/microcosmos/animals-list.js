(function (SC) {
  'use strict';
  var D = SC.draw;

  SC.microcosmosAnimals = [
    {
      id: 'luciole', name: 'Luciole', rarity: 'common', size: 58, draw: D.luciole,
      desc: "Sa petite lanterne jaune s'allume et s'éteint doucement tandis qu'elle voltige entre les herbes.",
      where: "en vol au-dessus de la mousse, près des herbes", fact: "C'est la femelle qui répond en allumant sa lumière pour guider le mâle dans la nuit.",
      x: 0.10, hideX: 0.03, row: 0, dir: 1,
      motion: 'fly', air: 0.34, flyStyle: 'flutter', flyScale: 1.5,
      glow: { color: '#f7f27a', radius: 0.7, intensity: 0.35, speed: 1.6 }
    },
    {
      id: 'machaon', name: 'Machaon', rarity: 'rare', size: 88, draw: D.machaon,
      desc: "Ses grandes ailes jaunes bordées de noir et ses touches de bleu et d'orange virevoltent de fleur en fleur.",
      where: "en vol au-dessus des fleurs du jardin", fact: "Sa chenille se nourrit de carottes sauvages et de fenouil.",
      x: 0.3667, hideX: 0.30, row: 0, dir: 1,
      motion: 'fly', air: 0.44, flyStyle: 'flutter', flyScale: 1.35
    },
    {
      id: 'libellule', name: 'Libellule', rarity: 'rare', size: 82, draw: D.libellule,
      desc: "Ses longues ailes transparentes bruissent quand elle file au ras de l'étang en guettant les moucherons.",
      where: "en vol rapide au-dessus du jardin", fact: "Ses deux grands yeux lui permettent de voir presque tout autour d'elle à la fois.",
      x: 0.6333, hideX: 0.56, row: 0, dir: 1,
      motion: 'fly', air: 0.32, flyStyle: 'flutter', flyScale: 1.4
    },
    {
      id: 'rougegorge', name: 'Rouge-gorge', rarity: 'epic', size: 104, draw: D.rougegorge,
      desc: "Posé sur une grande feuille, il penche la tête, fait briller sa poitrine orange et lance un petit trille clair.",
      where: "perché sur une grande feuille, près des fleurs", fact: "Son chant sert à défendre son territoire, même en plein hiver.",
      x: 0.8778, hideX: 0.80, row: 0, dir: -1,
      motion: 'fly', perchSpot: 0, flyScale: 1.35,
      wing: { x: 0, y: -30, span: 28, color: '#8a8a4a' }
    },
    {
      id: 'abeille', name: 'Abeille', rarity: 'common', size: 62, draw: D.abeille,
      desc: "Elle butine les corolles en bourdonnant, ses petites pelotes de pollen orange bien accrochées aux pattes.",
      where: "sur les fleurs du jardin", fact: "Pour danser, elle indique à ses compagnes la direction exacte des fleurs à butiner.",
      x: 0.10, hideX: 0.04, row: 1, dir: 1,
      motion: 'fly', air: 0.48, flyStyle: 'flutter', flyScale: 1.5
    },
    {
      id: 'sauterelle', name: 'Sauterelle', rarity: 'common', size: 76, draw: D.sauterelle,
      desc: "Immobile sur une tige, elle frotte ses ailes et bondit soudain d'un brin d'herbe à l'autre.",
      where: "sur les grandes herbes, près de la mousse", fact: "Ses longues pattes arrière lui permettent de sauter plus de vingt fois sa longueur.",
      x: 0.3444, hideX: 0.28, row: 1, dir: 1
    },
    {
      id: 'bourdon', name: 'Bourdon', rarity: 'rare', size: 76, draw: D.bourdon,
      desc: "Tout rond et tout doux, il avance lourdement de fleur en fleur avec un gros bourdonnement grave.",
      where: "autour des fleurs, au-dessus des herbes", fact: "Ses battements d'ailes font vibrer les fleurs et aident à libérer le pollen.",
      x: 0.6889, hideX: 0.62, row: 1, dir: 1,
      motion: 'fly', air: 0.42, flyStyle: 'flutter', flyScale: 1.45
    },
    {
      id: 'mante', name: 'Mante religieuse', rarity: 'rare', size: 104, draw: D.mante,
      desc: "Bien droite sur sa tige, elle tourne lentement la tête et tient ses pattes repliées comme pour prier.",
      where: "sur une tige de fleur, au milieu du jardin", fact: "Elle peut tourner sa tête à presque cent quatre-vingts degrés pour observer autour d'elle.",
      x: 0.1111, hideX: 0.2222, row: 2, dir: 1,
      motion: 'climb', climbY: 0.645, climbAngle: 0
    },
    {
      id: 'lucane', name: 'Lucane cerf-volant', rarity: 'rare', size: 98, draw: D.lucane,
      desc: "Ses grandes mandibules en forme de bois de cerf impressionnent, mais il grimpe sagement le long d'une écorce.",
      where: "sur un vieux tronc, près du tas de bois", fact: "Ce sont surtout les mâles qui portent ces immenses mandibules pour impressionner leurs rivaux.",
      x: 0.3889, hideX: 0.2778, row: 2, dir: -1,
      motion: 'climb', climbY: 0.72, climbAngle: 0
    },
    {
      id: 'coccinelle', name: 'Coccinelle', rarity: 'common', size: 56, draw: D.coccinelle,
      desc: "Sa jolie coque rouge à points noirs se soulève quand elle ouvre ses petites ailes pour aller sur une feuille.",
      where: "sur les feuilles et les galets, au ras du sol", fact: "Quand elle a peur, elle fait le mort et laisse couler une goutte jaune qui a mauvais goût.",
      x: 0.0667, hideX: 0.12, row: 3, dir: 1,
      motion: 'fly', perchSpot: 2, flyScale: 1.45,
      wing: { x: 0, y: -16, span: 22, color: '#d9483a' }
    },
    {
      id: 'fourmi', name: 'Fourmi', rarity: 'common', size: 58, draw: D.fourmi,
      desc: "Elle avance d'un pas pressé sur le sentier de terre, touchant le sol de ses antennes comme pour compter ses pas.",
      where: "sur le sentier de terre, devant la fourmilière", fact: "Elle laisse derrière elle une trace odorante pour retrouver le chemin de la fourmilière.",
      x: 0.2333, hideX: 0.18, row: 3, dir: 1
    },
    {
      id: 'chenille', name: 'Chenille', rarity: 'common', size: 72, draw: D.chenille,
      desc: "Toute verte et toute ronde, elle avance lentement en ondulant sur une grande feuille qu'elle grignote.",
      where: "sur les feuilles, près de la mousse", fact: "Elle peut manger chaque jour l'équivalent de plusieurs fois son propre poids.",
      x: 0.40, hideX: 0.45, row: 3, dir: -1
    },
    {
      id: 'escargot', name: 'Escargot', rarity: 'common', size: 74, draw: D.escargot,
      desc: "Sa coquille en spirale brille au soleil matinal, et il déploie lentement ses tentacules en laissant une trace luisante.",
      where: "sur un galet, près de la mousse humide", fact: "Il porte sa maison sur son dos et peut se réfugier dedans quand il fait trop sec.",
      x: 0.5611, hideX: 0.66, row: 3, dir: 1
    },
    {
      id: 'cloporte', name: 'Cloporte', rarity: 'common', size: 64, draw: D.cloporte,
      desc: "Ses petites plaques grises se déplacent en cadence tandis qu'il cherche l'ombre fraîche sous une pierre.",
      where: "sous une pierre humide, dans la mousse", fact: "Le cloporte n'est pas un insecte : c'est un petit crustacé terrestre, cousin des crevettes.",
      x: 0.7278, hideX: 0.78, row: 3, dir: 1
    },
    {
      id: 'herisson', name: 'Hérisson du jardin', rarity: 'epic', size: 150, draw: D.herisson,
      desc: "Il traverse lentement le jardin en trottinant, son petit museau pointé vers les feuilles mortes, une feuille sur le dos.",
      where: "sur le sentier de mousse, près du vieux pommier", fact: "Il peut avoir jusqu'à six mille piquants, qui sont en fait des poils très durs.",
      x: 0.9111, hideX: 0.86, row: 3, dir: 1
    }
  ];
})(window.SC);
