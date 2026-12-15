(function (SC) {
  'use strict';
  var D = SC.draw;

  SC.halloweenAnimals = [
    {
      id: 'pumpkin', name: 'Citrouille souriante', rarity: 'common', size: 104, draw: D.pumpkin,
      desc: "Bien ronde et souriante, elle se dandine derrière les citrouilles en éclairant le chemin de sa lueur chaude.",
      where: "derrière les citrouilles du potager", fact: "Son sourire est découpé comme une lanterne pour la nuit d'Halloween.",
      x: 0.58, hideX: 0.50, row: 0, dir: -1,
      glow: { color: '#ffb347', radius: 0.85, intensity: 0.28, speed: 1.6 }
    },
    {
      id: 'bat', name: 'Chauve-souris', rarity: 'common', size: 86, draw: D.bat,
      desc: "Elle vole en tous sens au-dessus du village, ses grandes oreilles à l'affût du moindre petit bruit.",
      where: "en vol autour du manoir", fact: "Ses ailes sont si souples qu'elle peut virer sur place.",
      x: 0.34, hideX: 0.26, row: 0, dir: 1,
      motion: 'fly', air: 0.35, flyStyle: 'flutter', flyScale: 1.65,
      wing: { x: 0, y: -26, span: 38, color: '#5f4f8a', tip: '#7a68a8' }
    },
    {
      id: 'blackcat', name: 'Chat noir', rarity: 'common', size: 90, draw: D.blackcat,
      desc: "Assis bien droit, il remue la queue et fixe les alentours de ses grands yeux jaunes.",
      where: "derrière le buisson, près du portail", fact: "Il voit très bien dans le noir grâce à ses grands yeux.",
      x: 0.12, hideX: 0.04, row: 3, dir: 1
    },
    {
      id: 'spider', name: 'Araignée rigolote', rarity: 'common', size: 72, draw: D.spider,
      desc: "Suspendue à son fil de soie, elle tisse une toile pleine de motifs avant de dire bonjour à sa façon.",
      where: "sur sa toile, dans le coin en haut à gauche", fact: "Chaque araignée tisse une toile au dessin un peu différent.",
      x: 0.10, hideX: 0.06, row: 2, dir: 1,
      motion: 'climb', climbY: 0.36, climbAngle: 0
    },
    {
      id: 'ghost', name: 'Fantôme timide', rarity: 'common', size: 100, draw: D.ghost,
      desc: "Timide, il flotte doucement en agitant ses petits bras, puis se cache dès qu'on fait du bruit.",
      where: "derrière la barrière du potager", fact: "Il est fait d'un simple drap, alors il ne peut pas vraiment faire peur.",
      x: 0.51, hideX: 0.50, row: 2, dir: 1,
      motion: 'float', air: 0.71, floatSpeed: 1.5, floatBob: 0.06,
      glow: { color: '#e8dcff', radius: 0.9, intensity: 0.25, speed: 1.6 }
    },
    {
      id: 'witch', name: 'Petite sorcière', rarity: 'common', size: 96, draw: D.witch,
      desc: "Avec sa grande cuillère en bois, elle remue une potion colorée en fredonnant une comptine.",
      where: "derrière le chaudron qui bouillonne", fact: "Son chapeau pointu est décoré d'une étoile dorée.",
      x: 0.32, hideX: 0.24, row: 3, dir: 1
    },
    {
      id: 'owl', name: 'Hibou', rarity: 'common', size: 88, draw: D.owl,
      desc: "Perché sur sa branche tordue, il ouvre de grands yeux ronds et lance un doux hululement.",
      where: "sur la branche de l'arbre tordu", fact: "Ses grands yeux voient presque tout autour de lui.",
      x: 0.185, hideX: 0.12, row: 1, dir: 1,
      motion: 'fly', perchSpot: 0, flyScale: 1.35,
      wing: { x: 0, y: -34, span: 34, color: '#5a4478' }
    },
    {
      id: 'toad', name: 'Crapaud', rarity: 'common', size: 82, draw: D.toad,
      desc: "Accroupi près des champignons, il gonfle doucement sa gorge en observant les feuilles qui volent.",
      where: "sous les rochers, près du potager", fact: "Ses pattes arrière sont faites pour faire de grands bonds.",
      x: 0.16, hideX: 0.08, row: 0, dir: 1
    },
    {
      id: 'crow', name: 'Corbeau', rarity: 'common', size: 80, draw: D.crow,
      desc: "Juché sur sa branche, il penche la tête et lance un petit croassement joyeux.",
      where: "sur la branche de l'arbre tordu, à droite", fact: "Les corbeaux aiment offrir de petits objets brillants à leurs amis.",
      x: 0.88, hideX: 0.80, row: 1, dir: -1,
      motion: 'fly', perchSpot: 1, flyScale: 1.35,
      wing: { x: 0, y: -28, span: 30, color: '#2e2a44' }
    },
    {
      id: 'zombie', name: 'Zombie rigolo', rarity: 'common', size: 100, draw: D.zombie,
      desc: "La démarche un peu tremblante, il avance en souriant et salue de sa main verte.",
      where: "derrière une tombe rigolote", fact: "Il n'est pas du tout méchant : il cherche seulement un bonbon.",
      x: 0.54, hideX: 0.46, row: 3, dir: 1
    },
    {
      id: 'mummy', name: 'Momie farceuse', rarity: 'rare', size: 108, draw: D.mummy,
      desc: "Enveloppée de bandelettes toutes douces, elle fait coucou en laissant pendre un long ruban.",
      where: "derrière une vieille tombe moussue", fact: "Ses bandelettes sont si longues qu'elles dansent au moindre courant d'air.",
      x: 0.08, hideX: 0.01, row: 2, dir: 1
    },
    {
      id: 'skeleton', name: 'Squelette dansant', rarity: 'rare', size: 104, draw: D.skeleton,
      desc: "Il sort de sa cachette en dansant, bras levés et grands sourires, pour faire la fête avec les feuilles.",
      where: "derrière une souche creuse", fact: "Ses os sont solides mais très légers : il peut sauter sans se casser.",
      x: 0.24, hideX: 0.32, row: 2, dir: -1
    },
    {
      id: 'werewolf', name: 'Loup-garou tout doux', rarity: 'rare', size: 130, draw: D.werewolf,
      desc: "Tout doux et tout touffu, ce grand loup-garou remue la queue comme un chiot content.",
      where: "derrière la botte de foin", fact: "Il adore les gratouilles derrière les oreilles et les biscuits.",
      x: 0.42, hideX: 0.50, row: 2, dir: -1
    },
    {
      id: 'vampire', name: 'Petit vampire poli', rarity: 'rare', size: 106, draw: D.vampire,
      desc: "Très poli, ce petit vampire soulève sa cape et salue avec un sourire aux deux petites quenottes.",
      where: "derrière le pilier de pierre", fact: "Il préfère les bonbons acidulés aux goûters au soleil.",
      x: 0.58, hideX: 0.66, row: 2, dir: -1
    },
    {
      id: 'scarecrow', name: 'Épouvantail farceur', rarity: 'rare', size: 122, draw: D.scarecrow,
      desc: "Avec son chapeau tout mou et son grand sourire cousu, il écarte les bras pour souhaiter la bienvenue.",
      where: "derrière la barrière du champ", fact: "Son épouvantail préféré, c'est lui : il adore les oiseaux.",
      x: 0.72, hideX: 0.80, row: 2, dir: -1
    },
    {
      id: 'gargoyle', name: 'Gargouille souriante', rarity: 'rare', size: 86, draw: D.gargoyle,
      desc: "Perchée sur son pilier de pierre, cette petite gargouille ouvre de grands yeux et sourit.",
      where: "sur le pilier de pierre, au milieu du jardin", fact: "La mousse qui pousse sur son épaule lui fait un plaid très confortable.",
      x: 0.66, hideX: 0.70, row: 2, dir: 1,
      motion: 'climb', climbY: 0.62, climbAngle: 0
    },
    {
      id: 'broomwitch', name: 'Sorcière sur son balai', rarity: 'rare', size: 112, draw: D.broomwitch,
      desc: "Elle file dans le ciel sur son balai en paille, son grand chapeau bien accroché.",
      where: "en vol au-dessus du jardin", fact: "Pour elle, le plus difficile est de ne pas éternuer à cause de la paille.",
      x: 0.32, hideX: 0.24, row: 1, dir: 1,
      motion: 'fly', air: 0.24, flyStyle: 'wave', flyScale: 1.35,
      glow: { color: '#c9a8ff', radius: 0.7, intensity: 0.2, speed: 1.2 }
    },
    {
      id: 'wisp', name: 'Feu follet', rarity: 'rare', size: 66, draw: D.wisp,
      desc: "Petite boule de lumière dorée, il virevolte en laissant derrière lui une traînée d'étincelles.",
      where: "en flottant près des arbres", fact: "Les soirs d'automne, il aide les promeneurs à retrouver leur chemin.",
      x: 0.84, hideX: 0.92, row: 1, dir: -1,
      motion: 'float', air: 0.47, floatSpeed: 2.0, floatBob: 0.08,
      glow: { color: '#ffe9a0', radius: 2.3, intensity: 0.85, speed: 2.6 }
    },
    {
      id: 'bigghost', name: 'Le Grand Fantôme', rarity: 'epic', size: 140, draw: D.bigghost,
      desc: "Immense et tout doux, il plane devant le manoir en ouvrant les bras pour protéger le jardin.",
      where: "devant le manoir, haut dans l'air", fact: "Malgré sa taille, il est très timide et rougit quand on le remercie.",
      x: 0.36, hideX: 0.28, row: 2, dir: 1,
      motion: 'float', air: 0.62, floatSpeed: 1.1, floatBob: 0.055,
      glow: { color: '#bfe8ff', radius: 1.05, intensity: 0.35, speed: 1.3 }
    },
    {
      id: 'pumpkinqueen', name: 'La Reine des Citrouilles', rarity: 'epic', size: 132, draw: D.pumpkinqueen,
      desc: "Couronnée et lumineuse, la reine des citrouilles trône au milieu des potirons en souriant.",
      where: "derrière le grand tas de citrouilles", fact: "Sa couronne brille chaque fois qu'un enfant rit.",
      x: 0.74, hideX: 0.84, row: 3, dir: -1,
      glow: { color: '#ffc85a', radius: 1.0, intensity: 0.32, speed: 1.4 }
    },
    {
      id: 'candywizard', name: 'Le Sorcier des Bonbons', rarity: 'epic', size: 122, draw: D.candywizard,
      desc: "Avec sa baguette et sa sucette géante, ce gentil sorcier transforme les feuilles en bonbons.",
      where: "derrière le grand chaudron", fact: "Sa barbe blanche sent bon la guimauve et la vanille.",
      x: 0.88, hideX: 0.96, row: 2, dir: -1,
      glow: { color: '#ffe08a', radius: 0.85, intensity: 0.28, speed: 1.7 }
    }
  ];
})(window.SC);
