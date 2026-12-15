(function (SC) {
  'use strict';
  var D = SC.draw;

  SC.savaneAnimals = [
    {
      id: 'suricate', name: 'Suricate', rarity: 'common', size: 70, draw: D.suricate,
      desc: "Toujours en sentinelle, il se dresse sur ses pattes arrière pour surveiller les alentours.",
      threshold: 0.05, x: 0.07, row: 2, dir: 1
    },
    {
      id: 'pintade', name: 'Pintade', rarity: 'common', size: 64, draw: D.pintade,
      desc: "Petite gallinacée perchée sur ses pattes fines, elle picore le sol en lançant des petits cris.",
      threshold: 0.09, x: 0.10, row: 0, dir: 1
    },
    {
      id: 'zebre', name: 'Zèbre', rarity: 'common', size: 135, draw: D.zebre,
      desc: "Ses rayures sont uniques, comme des empreintes digitales. Il reste près du troupeau dès que le calme revient.",
      threshold: 0.13, x: 0.22, row: 0, dir: 1
    },
    {
      id: 'gazelle', name: 'Gazelle', rarity: 'common', size: 140, draw: D.gazelle,
      desc: "Fine et rapide, elle dresse ses grandes oreilles au moindre son et bondit dès qu'on hausse la voix.",
      threshold: 0.17, x: 0.18, row: 2, dir: -1
    },
    {
      id: 'girafe', name: 'Girafe', rarity: 'common', size: 230, draw: D.girafe,
      desc: "Sa tête domine la savane. Elle avance lentement, sans jamais se presser.",
      threshold: 0.21, x: 0.86, row: 0, dir: -1
    },
    {
      id: 'phacochere', name: 'Phacochère', rarity: 'common', size: 108, draw: D.phacochere,
      desc: "Avec ses défenses et sa crinière hérissée, il trottine en troupeau et adore se rouler dans la boue.",
      threshold: 0.25, x: 0.29, row: 2, dir: 1
    },
    {
      id: 'elephant', name: 'Éléphant', rarity: 'common', size: 170, draw: D.elephant,
      desc: "Il marche sans bruit malgré sa taille et utilise sa trompe pour saluer ses amis.",
      threshold: 0.29, x: 0.79, row: 1, dir: -1
    },
    {
      id: 'gnou', name: 'Gnou', rarity: 'common', size: 142, draw: D.gnou,
      desc: "Épaules hautes et cornes recourbées, il mène les grandes migrations à travers la savane.",
      threshold: 0.33, x: 0.30, row: 1, dir: 1
    },
    {
      id: 'babouin', name: 'Babouin', rarity: 'common', size: 122, draw: D.babouin,
      desc: "Très sociable, il observe le groupe perché ou assis, prêt à donner l'alerte.",
      threshold: 0.37, x: 0.42, row: 1, dir: -1
    },
    {
      id: 'lion', name: 'Lion', rarity: 'rare', size: 120, draw: D.lion,
      desc: "Le roi de la savane dort beaucoup. Quand il daigne se montrer, tout le monde retient son souffle.",
      threshold: 0.41, x: 0.17, row: 1, dir: 1
    },
    {
      id: 'heron', name: 'Héron', rarity: 'common', size: 162, draw: D.heron,
      desc: "Immobile au bord du point d'eau, il guette les poissons de son long bec jaune.",
      threshold: 0.45, x: 0.93, row: 1, dir: -1
    },
    {
      id: 'guepard', name: 'Guépard', rarity: 'rare', size: 110, draw: D.guepard,
      desc: "Le plus rapide des félins. Ici, il prend tout son temps et observe l'horizon.",
      threshold: 0.48, x: 0.88, row: 2, dir: -1
    },
    {
      id: 'hyene', name: 'Hyène', rarity: 'rare', size: 122, draw: D.hyene,
      desc: "Son rire légendaire résonne au crépuscule. Curieuse, elle rôde dès que le calme s'installe.",
      threshold: 0.52, x: 0.55, row: 2, dir: -1
    },
    {
      id: 'hippopotame', name: 'Hippopotame', rarity: 'rare', size: 135, draw: D.hippopotame,
      desc: "Il passe ses journées au frais. Un petit bâillement, et il retourne à sa sieste.",
      threshold: 0.56, x: 0.49, row: 1, dir: 1
    },
    {
      id: 'crocodile', name: 'Crocodile', rarity: 'rare', size: 160, draw: D.crocodile,
      desc: "À peine visible sur la berge, il ne bouge qu'un œil. Le silence est son meilleur allié.",
      threshold: 0.60, x: 0.63, row: 1, dir: 1
    },
    {
      id: 'rhino', name: 'Rhinocéros', rarity: 'rare', size: 155, draw: D.rhino,
      desc: "Sa cuirasse le protège de tout. Il avance paisiblement, corne fière.",
      threshold: 0.64, x: 0.41, row: 2, dir: 1
    },
    {
      id: 'leopard', name: 'Léopard', rarity: 'rare', size: 125, draw: D.leopard,
      desc: "Discret et agile, il surgit sans un bruit. Ses rosettes se fondent dans les herbes dorées.",
      threshold: 0.68, x: 0.75, row: 2, dir: -1
    },
    {
      id: 'autruche', name: 'Autruche', rarity: 'epic', size: 172, draw: D.autruche,
      desc: "Elle ne vole pas, mais court plus vite qu'un cheval. Sa curiosité est légendaire.",
      threshold: 0.73, x: 0.55, row: 0, dir: -1
    },
    {
      id: 'vautour', name: 'Vautour', rarity: 'epic', size: 118, draw: D.vautour,
      desc: "Perché bien droit, il attend son tour en silence. Sa patience est infinie.",
      threshold: 0.79, x: 0.67, row: 0, dir: 1
    },
    {
      id: 'buffle', name: 'Buffle', rarity: 'epic', size: 145, draw: D.buffle,
      desc: "Solide et discret, il mène le troupeau d'un pas tranquille. Un vrai gardien de la savane.",
      threshold: 0.85, x: 0.38, row: 0, dir: 1
    }
  ];
})(window.SC);
