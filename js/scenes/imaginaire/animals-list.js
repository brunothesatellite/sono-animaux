(function (SC) {
  'use strict';
  var D = SC.draw;

  SC.imaginaireAnimals = [
    {
      id: 'pegasus', name: 'Pégase', rarity: 'rare', size: 162, draw: D.pegasus,
      desc: "Ce cheval ailé blanc comme un nuage galope dans les airs, sa crinière pastel flottant derrière lui.",
      where: "en vol parmi les nuages, au-dessus des îles flottantes", fact: "Dans les légendes, un simple coup de sabot de Pégase faisait jaillir une source d'eau poétique.",
      x: 0.14, hideX: 0.04, row: 0, dir: 1,
      motion: 'fly', air: 0.22, flyStyle: 'soar', flyScale: 1.45,
      wing: { x: 0, y: -8, span: 78, color: '#f2eeff', tip: '#c4b0f0' },
      glow: { color: '#e0d4ff', radius: 0.8, intensity: 0.22, speed: 1.4 }
    },
    {
      id: 'granddragon', name: 'Grand dragon céleste', rarity: 'epic', size: 214, draw: D.granddragon,
      desc: "Son long corps serpentin ondule entre les nuages, ses écailles turquoise et ses ailes dorées illuminant le ciel.",
      where: "très haut dans le ciel, au-dessus des nuages", fact: "Dans les contes, il garde les perles de lune et fait tomber la pluie bienfaisante.",
      x: 0.45, hideX: 0.34, row: 0, dir: 1,
      motion: 'fly', air: 0.13, flyStyle: 'soar', flyScale: 1.5,
      glow: { color: '#a8f0e8', radius: 1.0, intensity: 0.28, speed: 1.2 }
    },
    {
      id: 'baleinecieux', name: 'Baleine des cieux', rarity: 'epic', size: 240, draw: D.baleinecieux,
      desc: "Immense et paisible, elle flotte lentement parmi les nuages, une constellation d'étoiles dessinée sur le dos.",
      where: "en flottant lentement dans le ciel, au-dessus des îles", fact: "Son chant ressemble à une berceuse : il guide les voyageurs perdus dans les nuages.",
      x: 0.76, hideX: 0.88, row: 0, dir: -1,
      motion: 'float', air: 0.24, floatSpeed: 0.7, floatBob: 0.05,
      glow: { color: '#b8d8ff', radius: 1.1, intensity: 0.32, speed: 1.0 }
    },
    {
      id: 'phenix', name: 'Phénix', rarity: 'epic', size: 176, draw: D.phenix,
      desc: "Ses grandes ailes de feu illuminent les nuages pastel et laissent derrière elles une traînée d'étincelles dorées.",
      where: "très haut dans le ciel, au-dessus des îles flottantes", fact: "D'après la légende, il renaît de ses propres cendres à chaque fois qu'il touche le sol.",
      x: 0.58, hideX: 0.72, row: 0, dir: -1,
      motion: 'fly', air: 0.18, flyStyle: 'soar', flyScale: 1.45,
      glow: { color: '#ffcf6a', radius: 1.1, intensity: 0.35, speed: 1.6 }
    },
    {
      id: 'papillonlune', name: 'Papillon-lune', rarity: 'common', size: 76, draw: D.papillonlune,
      desc: "Ses ailes argentées en forme de croissant de lune brillent doucement quand il vole autour des cristaux.",
      where: "en vol autour des cristaux de la forêt", fact: "Il ne sort que lorsque la lumière est douce, au crépuscule ou la nuit.",
      x: 0.08, hideX: 0.02, row: 1, dir: 1,
      motion: 'fly', air: 0.5, flyStyle: 'flutter', flyScale: 1.45,
      glow: { color: '#b8d4ff', radius: 0.8, intensity: 0.3, speed: 1.6 }
    },
    {
      id: 'poissonbulle', name: 'Poisson-bulle', rarity: 'common', size: 82, draw: D.poissonbulle,
      desc: "Tout rond et translucide, ce petit poisson flotte dans les airs comme une bulle de savon, entouré de bulles plus petites.",
      where: "en flottant entre les nuages et les cristaux", fact: "Son corps est si léger qu'il peut se laisser porter par le moindre souffle d'air.",
      x: 0.28, hideX: 0.22, row: 1, dir: 1,
      motion: 'float', air: 0.46, floatSpeed: 1.6, floatBob: 0.08,
      glow: { color: '#b8e0ff', radius: 0.85, intensity: 0.32, speed: 1.5 }
    },
    {
      id: 'luciolefee', name: 'Luciole-fée', rarity: 'common', size: 66, draw: D.luciolefee,
      desc: "Une minuscule fée lumineuse aux ailes translucides voltige en semant une poussière d'étoiles autour d'elle.",
      where: "en vol près des champignons géants et des fleurs fées", fact: "Chaque fois qu'elle bat des ailes, une petite étincelle tombe et fait pousser une fleur.",
      x: 0.48, hideX: 0.42, row: 1, dir: 1,
      motion: 'fly', air: 0.42, flyStyle: 'flutter', flyScale: 1.5,
      glow: { color: '#a8f7d8', radius: 1.2, intensity: 0.45, speed: 1.8 }
    },
    {
      id: 'griffon', name: 'Griffon', rarity: 'rare', size: 144, draw: D.griffon,
      desc: "Mi-aigle mi-lion, il garde les cristaux de son regard perçant, ses plumes dorées brillant au soleil.",
      where: "perché sur un grand cristal, près des branches de nuage", fact: "Dans les récits anciens, les griffons gardaient les trésors et les objets précieux.",
      x: 0.68, hideX: 0.58, row: 1, dir: 1,
      motion: 'fly', perchSpot: 0, flyScale: 1.4,
      wing: { x: 0, y: -8, span: 60, color: '#b8943e', tip: '#f7dfa0' }
    },
    {
      id: 'dragoncristal', name: 'Dragon de cristal', rarity: 'rare', size: 128, draw: D.dragoncristal,
      desc: "Ses écailles et ses ailes ressemblent à des éclats de glace bleutée qui étincellent à chaque battement.",
      where: "en vol près de la forêt de cristal", fact: "On dit que son souffle givré fait naître les plus beaux cristaux de la forêt.",
      x: 0.88, hideX: 0.94, row: 1, dir: -1,
      motion: 'fly', air: 0.34, flyStyle: 'flutter', flyScale: 1.4,
      glow: { color: '#a8e4ff', radius: 0.9, intensity: 0.35, speed: 1.8 }
    },
    {
      id: 'chatnuage', name: 'Chat-nuage', rarity: 'common', size: 96, draw: D.chatnuage,
      desc: "Ce chat tout doux fait de petits nuages flotte paresseusement en ronronnant, une étoile posée sur la tête.",
      where: "en flottant doucement au-dessus des nuages bas", fact: "Quand il ronronne, de minuscules flocons de ouate s'échappent de sa fourrure.",
      x: 0.10, hideX: 0.04, row: 2, dir: 1,
      motion: 'float', air: 0.58, floatSpeed: 1.3, floatBob: 0.07,
      glow: { color: '#d8ccff', radius: 1.1, intensity: 0.32, speed: 1.4 }
    },
    {
      id: 'lapinlune', name: 'Lapin-lune', rarity: 'common', size: 90, draw: D.lapinlune,
      desc: "Ses grandes oreilles pointées vers le ciel se terminent par de petites étoiles dorées, et un croissant brille sur son front.",
      where: "dans la clairière de nuages, près des fleurs fées", fact: "Selon la légende, il fabrique les étoiles filantes avec la poussière de lune.",
      x: 0.30, hideX: 0.24, row: 2, dir: 1,
      glow: { color: '#e0d4ff', radius: 0.85, intensity: 0.3, speed: 1.4 }
    },
    {
      id: 'kitsune', name: 'Renard-mystère', rarity: 'rare', size: 128, draw: D.kitsune,
      desc: "Ce beau renard blanc à trois queues porte des marques rouges sur le front et fait danser de petites flammes dorées autour de lui.",
      where: "sur les rochers de nuage, près des arbres à fruits lumineux", fact: "Dans les contes, plus un renard-mystère est sage, plus il a de queues lumineuses.",
      x: 0.50, hideX: 0.58, row: 2, dir: -1,
      glow: { color: '#ffe0a0', radius: 0.95, intensity: 0.32, speed: 1.8 }
    },
    {
      id: 'dragonfloral', name: 'Dragon floral', rarity: 'rare', size: 118, draw: D.dragonfloral,
      desc: "Ses ailes sont de grands pétales roses et sa tête porte une couronne de fleurs : il virevolte au-dessus des buissons.",
      where: "en vol au-dessus des fleurs féeriques", fact: "Partout où il passe, les bourgeons s'ouvrent et les fleurs embaument.",
      x: 0.70, hideX: 0.64, row: 2, dir: 1,
      motion: 'fly', air: 0.64, flyStyle: 'flutter', flyScale: 1.35,
      glow: { color: '#f2c0e0', radius: 0.8, intensity: 0.25, speed: 1.6 }
    },
    {
      id: 'licorne', name: 'Licorne', rarity: 'epic', size: 152, draw: D.licorne,
      desc: "Sa corne dorée brille au-dessus de sa crinière arc-en-ciel tandis qu'elle avance tranquillement dans la clairière.",
      where: "dans la clairière de nuages, près du lac céleste", fact: "D'après la légende, seule une personne au cœur pur peut l'approcher sans qu'elle s'enfuie.",
      x: 0.90, hideX: 0.86, row: 2, dir: -1,
      glow: { color: '#ffe8b8', radius: 1.0, intensity: 0.35, speed: 1.4 }
    },
    {
      id: 'escargotcristal', name: 'Escargot de cristal', rarity: 'common', size: 78, draw: D.escargotcristal,
      desc: "Sa coquille taillée comme un joyau étincelle de mille reflets bleutés tandis qu'il glisse sur un rocher de nuage.",
      where: "sur un rocher de nuage, près de la forêt de cristal", fact: "Sa coquille grandit en ajoutant de nouvelles facettes à chaque printemps.",
      x: 0.08, hideX: 0.14, row: 3, dir: 1,
      glow: { color: '#a8e4ff', radius: 0.8, intensity: 0.28, speed: 1.6 }
    },
    {
      id: 'champignon', name: 'Petit champignon', rarity: 'common', size: 66, draw: D.champignon,
      desc: "Ce petit champignon violet marche à petits pas pressés, ses taches lumineuses clignotant doucement.",
      where: "sous les feuilles et près des champignons géants", fact: "La nuit, son chapeau sert de petite veilleuse aux autres créatures de la forêt.",
      x: 0.46, hideX: 0.4, row: 3, dir: 1,
      glow: { color: '#e0b4ff', radius: 0.7, intensity: 0.3, speed: 1.6 }
    },
    {
      id: 'herissonetoile', name: 'Hérisson-étoile', rarity: 'common', size: 84, draw: D.herissonetoile,
      desc: "Chaque pointe de son dos se termine par une petite étoile dorée qui scintille quand il trottine près du buisson.",
      where: "près du buisson de fleurs féeriques", fact: "Ses piquants-étoiles brillent plus fort lorsqu'il est content ou qu'il fait nuit.",
      x: 0.84, hideX: 0.76, row: 3, dir: 1,
      glow: { color: '#ffe0a0', radius: 0.85, intensity: 0.3, speed: 1.6 }
    }
  ];
})(window.SC);
