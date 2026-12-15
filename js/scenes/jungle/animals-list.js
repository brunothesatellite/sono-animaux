(function (SC) {
  'use strict';
  var D = SC.draw;

  SC.jungleAnimals = [
    {
      id: 'monkey', name: 'Capucin', rarity: 'common', size: 86, draw: D.monkey,
      desc: "Petit singe curieux, il saute de branche en branche en poussant de petits cris joyeux.",
      where: "sur une branche, au-dessus du fleuve", fact: "Il utilise parfois des cailloux pour casser des noix.",
      x: 0.0889, hideX: 0.04, row: 2, dir: 1,
      motion: 'climb', climbY: 0.688, climbAngle: 0
    },
    {
      id: 'frog', name: 'Rainette aux yeux rouges', rarity: 'common', size: 70, draw: D.frog,
      desc: "Toute verte avec de grands yeux rouges, elle se pose sur les grandes feuilles en gonflant sa gorge.",
      where: "sur une grande feuille, près du fleuve", fact: "Ses doigts orange collent aux feuilles comme de petites ventouses.",
      x: 0.9611, hideX: 1.0167, row: 3, dir: -1
    },
    {
      id: 'toucan', name: 'Toucan', rarity: 'common', size: 86, draw: D.toucan,
      desc: "Perché bien droit, il lance son appel bruyant et fait briller son immense bec coloré.",
      where: "perché sur une branche, au-dessus de la rivière", fact: "Son grand bec est creux et très léger : il lui sert aussi à se rafraîchir.",
      x: 0.10, hideX: 0.12, row: 2, dir: 1,
      motion: 'fly', perchSpot: 0, flyScale: 1.35,
      wing: { x: 0, y: -32, span: 32, color: '#26262e' }
    },
    {
      id: 'capybara', name: 'Capybara', rarity: 'common', size: 135, draw: D.capybara,
      desc: "Le plus grand rongeur du monde flotte tranquillement près de la berge, le museau hors de l'eau.",
      where: "dans le fleuve, près de la berge", fact: "Il peut rester plusieurs minutes sous l'eau sans remonter respirer.",
      x: 0.7444, hideX: 0.6556, row: 0, dir: 1,
      motion: 'swim', swimSpeed: 1.3, swimBob: 0.03
    },
    {
      id: 'hummingbird', name: 'Colibri', rarity: 'common', size: 72, draw: D.hummingbird,
      desc: "Minuscule bijou vivant, il reste suspendu en l'air devant les fleurs en battant des ailes très vite.",
      where: "en vol devant les fleurs tropicales", fact: "C'est le seul oiseau capable de voler en arrière.",
      x: 0.45, hideX: 0.38, row: 0, dir: 1,
      motion: 'fly', air: 0.46, flyStyle: 'flutter', flyScale: 1.8
    },
    {
      id: 'armadillo', name: 'Tatou', rarity: 'common', size: 92, draw: D.armadillo,
      desc: "Avec sa carapace à bandes, il sort de son terrier en trottinant et renifle les feuilles mortes.",
      where: "devant son terrier, sous les racines", fact: "Il peut se rouler en boule pour se protéger avec sa carapace.",
      x: 0.8722, hideX: 0.8722, burrowX: 0.8722, row: 3, dir: 1, motion: 'burrow'
    },
    {
      id: 'macaw', name: 'Ara rouge', rarity: 'rare', size: 104, draw: D.macaw,
      desc: "Tout rouge avec des touches jaunes et bleues, il pousse un grand cri en déployant ses ailes.",
      where: "perché sur une branche, sur la rive droite", fact: "Il vit en couple et peut vivre plus de cinquante ans.",
      x: 0.8556, hideX: 0.80, row: 2, dir: -1,
      motion: 'fly', perchSpot: 2, flyScale: 1.35,
      wing: { x: 0, y: -40, span: 40, color: '#d9483a', tip: '#3f86c9' }
    },
    {
      id: 'tapir', name: 'Tapir', rarity: 'rare', size: 150, draw: D.tapir,
      desc: "Il nage tranquillement près de la berge, sa longue trompe souple sortant de l'eau.",
      where: "dans le fleuve, près des grandes feuilles", fact: "Il utilise sa trompe comme un tuba quand il nage.",
      x: 0.7222, hideX: 0.6333, row: 1, dir: 1,
      motion: 'swim', swimSpeed: 1.4, swimBob: 0.03
    },
    {
      id: 'cockrock', name: 'Coq-de-roche orange', rarity: 'rare', size: 90, draw: D.cockrock,
      desc: "Tout orange avec une immense coiffe en éventail, il parade sur sa branche pour attirer les regards.",
      where: "perché sur une branche, sur la rive gauche", fact: "Sa coiffe orange cache presque entièrement son bec.",
      x: 0.2611, hideX: 0.24, row: 2, dir: 1,
      motion: 'fly', perchSpot: 1, flyScale: 1.35,
      wing: { x: 0, y: -30, span: 30, color: '#3a3a44' }
    },
    {
      id: 'treeboa', name: 'Boa émeraude', rarity: 'rare', size: 96, draw: D.treeboa,
      desc: "Enroulé autour de sa branche, ce beau serpent vert émeraude laisse pendre sa tête en observant le sol.",
      where: "enroulé sur une branche, près du fleuve", fact: "Sa couleur verte le rend presque invisible parmi les feuilles.",
      x: 0.7778, hideX: 0.72, row: 2, dir: 1,
      motion: 'climb', climbY: 0.613, climbAngle: 0
    },
    {
      id: 'sloth', name: 'Paresseux', rarity: 'rare', size: 118, draw: D.sloth,
      desc: "Suspendu à sa branche par ses longues griffes, il se balance très lentement en souriant.",
      where: "suspendu à une branche, sur la rive gauche", fact: "Il dort jusqu'à quinze heures par jour accroché à sa branche.",
      x: 0.1833, hideX: 0.14, row: 2, dir: 1,
      motion: 'climb', climbY: 0.698, climbAngle: 0
    },
    {
      id: 'gorilla', name: 'Gorille', rarity: 'epic', size: 155, draw: D.gorilla,
      desc: "Grand et paisible, ce gorille au dos argenté observe la forêt en mâchant tranquillement une feuille.",
      where: "derrière un grand tronc, sur la rive gauche", fact: "Il communique avec sa famille par des petits grognements doux et des gestes.",
      x: 0.0889, hideX: 0.0, row: 3, dir: 1
    },
    {
      id: 'iguana', name: 'Iguane vert', rarity: 'common', size: 104, draw: D.iguana,
      desc: "Bien posé sur sa branche, l'iguane vert dresse sa crête et gonfle son fanon en regardant autour de lui.",
      where: "sur une branche basse, côté gauche", fact: "Sa longue queue rayée lui sert à garder l'équilibre et à se défendre.",
      x: 0.2111, hideX: 0.17, row: 2, dir: 1,
      motion: 'climb', climbY: 0.673, climbAngle: 0
    },
    {
      id: 'coati', name: 'Coati', rarity: 'common', size: 98, draw: D.coati,
      desc: "Avec sa queue annelée dressée comme une antenne, il trottine sous les feuilles en cherchant des fruits.",
      where: "sous les grandes feuilles, sur la rive droite", fact: "Il tient sa queue bien droite pour que sa famille puisse le suivre.",
      x: 0.80, hideX: 0.70, row: 3, dir: 1
    },
    {
      id: 'ocelot', name: 'Ocelot', rarity: 'rare', size: 118, draw: D.ocelot,
      desc: "Discret et élégant, ce petit félin aux belles rosaces avance sans bruit derrière les fougères.",
      where: "derrière les fougères, près du fleuve", fact: "Chaque ocelot a un dessin de taches unique sur son pelage.",
      x: 0.1889, hideX: 0.10, row: 1, dir: 1
    },
    {
      id: 'tamarin', name: 'Tamarin lion doré', rarity: 'common', size: 76, draw: D.tamarin,
      desc: "Petit singe tout doré avec une crinière de lion, il sautille sur sa branche en poussant des cris aigus.",
      where: "sur une branche, sur la rive droite", fact: "Il vit en groupe familier et dort dans les trous des arbres.",
      x: 0.8556, hideX: 0.80, row: 2, dir: 1,
      motion: 'climb', climbY: 0.624, climbAngle: 0
    },
    {
      id: 'dart', name: 'Dendrobate bleu', rarity: 'common', size: 62, draw: D.dart,
      desc: "Toute bleue avec des points noirs, cette minuscule grenouille se pose sur sa feuille en gonflant sa gorge.",
      where: "sur une feuille, près du fleuve", fact: "Ses couleurs vives préviennent qu'il vaut mieux ne pas la toucher.",
      x: 0.6333, hideX: 0.5444, row: 3, dir: 1
    },
    {
      id: 'peccary', name: 'Pécari à collier', rarity: 'common', size: 104, draw: D.peccary,
      desc: "Ce petit cochon sauvage au collier clair avance en troupe en fouillant le sol de son museau.",
      where: "derrière les racines, côté gauche", fact: "Il vit en groupe et reconnaît ses amis à leur odeur.",
      x: 0.2889, hideX: 0.1889, row: 3, dir: 1
    },
    {
      id: 'redfoot', name: 'Tortue charbonnière', rarity: 'common', size: 82, draw: D.redfoot,
      desc: "Sa carapace sombre est constellée de taches jaunes, et ses pattes portent de jolis points rouges.",
      where: "sur le tapis de feuilles, près des racines", fact: "Elle aime les fruits tombés au sol et les escargots.",
      x: 0.4667, hideX: 0.3722, row: 3, dir: 1
    },
    {
      id: 'harpy', name: 'Aigle harpie', rarity: 'epic', size: 120, draw: D.harpy,
      desc: "Majestueuse, elle dresse sa double crête de plumes et ouvre ses grands yeux en observant la canopée.",
      where: "perchée très haut sur une branche, à droite", fact: "C'est l'un des plus grands aigles du monde et ses serres sont impressionnantes.",
      x: 0.90, hideX: 0.84, row: 2, dir: -1,
      motion: 'fly', perchSpot: 4, flyScale: 1.3,
      wing: { x: 0, y: -52, span: 52, color: '#5f6470', tip: '#2f333d' }
    },
    {
      id: 'macaw2', name: 'Ara bleu', rarity: 'rare', size: 104, draw: D.macaw2,
      desc: "Avec son dos bleu vif et son ventre jaune, il salue la forêt de son grand cri rauque.",
      where: "perché sur une branche, sur la rive droite", fact: "Il mange de l'argile sur les berges pour neutraliser certaines graines.",
      x: 0.9167, hideX: 0.86, row: 2, dir: -1,
      motion: 'fly', perchSpot: 3, flyScale: 1.35,
      wing: { x: 0, y: -40, span: 40, color: '#2f6fc9', tip: '#f2c14a' }
    },
    {
      id: 'anaconda', name: 'Anaconda', rarity: 'epic', size: 186, draw: D.anaconda,
      desc: "Gros serpent vert aux taches sombres, il sort la tête de l'eau en tirant tranquillement la langue.",
      where: "dans le fleuve, sur la rive droite", fact: "C'est l'un des plus grands serpents du monde ; il passe beaucoup de temps dans l'eau.",
      x: 0.9444, hideX: 1.0333, row: 2, dir: -1,
      motion: 'swim', swimSpeed: 1.2, swimBob: 0.035, swimTilt: 0.03
    },
    {
      id: 'okapi', name: 'Okapi', rarity: 'rare', size: 150, draw: D.okapi,
      desc: "Mi-girafe, mi-zèbre avec ses rayures sur les pattes, il avance dans la pénombre en tirant sa longue langue bleue.",
      where: "derrière un grand tronc, au bord de la rive", fact: "Son long cou et sa langue lui permettent d'attraper les feuilles les plus tendres.",
      x: 0.4556, hideX: 0.5444, row: 1, dir: -1
    },
    {
      id: 'jaguar', name: 'Jaguar', rarity: 'epic', size: 152, draw: D.jaguar,
      desc: "Tapi dans l'ombre d'un tronc, ce grand félin doré aux rosaces noires observe la forêt sans bouger.",
      where: "tapi dans l'ombre, derrière un tronc", fact: "C'est un excellent nageur : il aime se baigner dans les rivières.",
      x: 0.75, hideX: 0.8333, row: 2, dir: -1
    }
  ];
})(window.SC);
