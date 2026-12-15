(function (SC) {
  'use strict';
  var D = SC.draw;

  // Ordre = ordre d'apparition (les seuils sont calcules automatiquement par le moteur).
  SC.savaneAnimals = [
    {
      id: 'suricate', name: 'Suricate', rarity: 'common', size: 70, draw: D.suricate,
      desc: "Toujours en sentinelle, il se dresse sur ses pattes arrière pour surveiller les alentours.",
      x: 0.05, hideX: 0.015, row: 4, dir: 1
    },
    {
      id: 'pintade', name: 'Pintade', rarity: 'common', size: 64, draw: D.pintade,
      desc: "Petite gallinacée perchée sur ses pattes fines, elle picore le sol en lançant des petits cris.",
      x: 0.19, hideX: 0.125, row: 0, dir: 1,
      wing: { x: 0, y: -32, span: 24, color: '#5a6470' }
    },
    {
      id: 'weaver', name: 'Tisserin', rarity: 'common', size: 60, draw: D.weaver,
      desc: "Il tresse des nids suspendus en forme de goutte et sautille sans cesse de branche en branche.",
      x: 0.08, hideX: 0.03, row: 0, dir: 1,
      motion: 'fly', air: 0.57, flyStyle: 'flutter', flyScale: 1.25,
      wing: { x: 0, y: -26, span: 24, color: '#e8b437' }
    },
    {
      id: 'zebre', name: 'Zèbre', rarity: 'common', size: 135, draw: D.zebre,
      desc: "Ses rayures sont uniques, comme des empreintes digitales. Il reste près du troupeau dès que le calme revient.",
      x: 0.19, hideX: 0.125, row: 1, dir: 1
    },
    {
      id: 'gazelle', name: 'Gazelle', rarity: 'common', size: 140, draw: D.gazelle,
      desc: "Fine et rapide, elle dresse ses grandes oreilles au moindre son et bondit dès qu'on hausse la voix.",
      x: 0.20, hideX: 0.14, row: 2, dir: 1
    },
    {
      id: 'girafe', name: 'Girafe', rarity: 'common', size: 230, draw: D.girafe,
      desc: "Sa tête domine la savane. Elle avance lentement, sans jamais se presser.",
      x: 0.65, hideX: 0.71, row: 2, dir: -1
    },
    {
      id: 'phacochere', name: 'Phacochère', rarity: 'common', size: 108, draw: D.phacochere,
      desc: "Avec ses défenses et sa crinière hérissée, il trottine en troupeau et adore se rouler dans la boue.",
      x: 0.325, hideX: 0.265, row: 2, dir: 1
    },
    {
      id: 'elephant', name: 'Éléphant', rarity: 'common', size: 170, draw: D.elephant,
      desc: "Il marche sans bruit malgré sa taille et utilise sa trompe pour saluer ses amis.",
      x: 0.48, hideX: 0.42, row: 2, dir: 1
    },
    {
      id: 'gnou', name: 'Gnou', rarity: 'common', size: 142, draw: D.gnou,
      desc: "Épaules hautes et cornes recourbées, il mène les grandes migrations à travers la savane.",
      x: 0.315, hideX: 0.25, row: 1, dir: 1
    },
    {
      id: 'babouin', name: 'Babouin', rarity: 'common', size: 122, draw: D.babouin,
      desc: "Très sociable, il observe le groupe perché ou assis, prêt à donner l'alerte.",
      x: 0.06, hideX: 0.01, row: 1, dir: 1
    },
    {
      id: 'flamingo', name: 'Flamant rose', rarity: 'common', size: 150, draw: D.flamingo,
      desc: "Il se tient souvent sur une patte au bord de l'eau, tout rose dans la lumière dorée.",
      x: 0.565, hideX: 0.505, row: 3, dir: 1,
      wing: { x: -2, y: -58, span: 44, color: '#f9b3c4' }
    },
    {
      id: 'tortoise', name: 'Tortue léopard', rarity: 'common', size: 88, draw: D.tortoise,
      desc: "Sa carapace dorée est couverte de taches sombres. Elle avance à son rythme, imperturbable.",
      x: 0.325, hideX: 0.265, row: 0, dir: 1
    },
    {
      id: 'bandedmongoose', name: 'Mangouste rayée', rarity: 'common', size: 96, draw: D.bandedmongoose,
      desc: "Sa fourrure rayée et sa longue queue lui donnent l'air d'un petit explorateur des herbes.",
      x: 0.46, hideX: 0.40, row: 0, dir: 1
    },
    {
      id: 'hornbill', name: 'Calao à bec rouge', rarity: 'common', size: 112, draw: D.hornbill,
      desc: "Son grand bec rouge et jaune orne sa tête. Il aime observer la savane perché bien droit.",
      x: 0.82, hideX: 0.885, row: 1, dir: -1,
      motion: 'fly', air: 0.47, flyStyle: 'wave', flyScale: 1.2,
      wing: { x: -2, y: -46, span: 38, color: '#3b3532' }
    },
    {
      id: 'porcupine', name: 'Porc-épic', rarity: 'common', size: 92, draw: D.porcupine,
      desc: "Ses longs piquants se dressent quand il a peur. Discret, il trottine près des troncs creux.",
      x: 0.17, hideX: 0.115, row: 4, dir: 1
    },
    {
      id: 'heron', name: 'Héron', rarity: 'common', size: 162, draw: D.heron,
      desc: "Immobile au bord du point d'eau, il guette les poissons de son long bec jaune.",
      x: 0.86, hideX: 0.90, row: 3, dir: -1,
      wing: { x: 0, y: -84, span: 44, color: '#b9c6cc' }
    },
    {
      id: 'lion', name: 'Lion', rarity: 'rare', size: 120, draw: D.lion,
      desc: "Le roi de la savane dort beaucoup. Quand il daigne se montrer, tout le monde retient son souffle.",
      x: 0.80, hideX: 0.86, row: 2, dir: -1
    },
    {
      id: 'guepard', name: 'Guépard', rarity: 'rare', size: 110, draw: D.guepard,
      desc: "Le plus rapide des félins. Ici, il prend tout son temps et observe l'horizon.",
      x: 0.68, hideX: 0.74, row: 4, dir: -1
    },
    {
      id: 'hyene', name: 'Hyène', rarity: 'rare', size: 122, draw: D.hyene,
      desc: "Son rire légendaire résonne au crépuscule. Curieuse, elle rôde dès que le calme s'installe.",
      x: 0.31, hideX: 0.37, row: 4, dir: -1
    },
    {
      id: 'hippopotame', name: 'Hippopotame', rarity: 'rare', size: 135, draw: D.hippopotame,
      desc: "Il passe ses journées au frais. Un petit bâillement, et il retourne à sa sieste.",
      x: 0.44, hideX: 0.38, row: 3, dir: 1
    },
    {
      id: 'crocodile', name: 'Crocodile', rarity: 'rare', size: 160, draw: D.crocodile,
      desc: "À peine visible sur la berge, il ne bouge qu'un œil. Le silence est son meilleur allié.",
      x: 0.70, hideX: 0.64, row: 3, dir: 1
    },
    {
      id: 'rhino', name: 'Rhinocéros', rarity: 'rare', size: 155, draw: D.rhino,
      desc: "Sa cuirasse le protège de tout. Il avance paisiblement, corne fière.",
      x: 0.27, hideX: 0.21, row: 3, dir: 1
    },
    {
      id: 'leopard', name: 'Léopard', rarity: 'rare', size: 125, draw: D.leopard,
      desc: "Discret et agile, il surgit sans un bruit. Ses rosettes se fondent dans les herbes dorées.",
      x: 0.48, hideX: 0.56, row: 4, dir: -1
    },
    {
      id: 'chimp', name: 'Chimpanzé', rarity: 'rare', size: 130, draw: D.chimp,
      desc: "Très malin et joueur, il vit en groupe et communique par des gestes et des cris.",
      x: 0.09, hideX: 0.03, row: 3, dir: 1
    },
    {
      id: 'marabou', name: 'Marabout', rarity: 'rare', size: 170, draw: D.marabou,
      desc: "Grand échassier au long bec, il monte la garde près du point d'eau en silence.",
      x: 0.695, hideX: 0.755, row: 1, dir: -1,
      wing: { x: 0, y: -86, span: 52, color: '#3b3836' }
    },
    {
      id: 'eagle', name: 'Aigle pêcheur', rarity: 'rare', size: 115, draw: D.eagle,
      desc: "Perché au-dessus de l'eau, il plonge d'un coup d'aile pour attraper un poisson.",
      x: 0.60, hideX: 0.66, row: 0, dir: -1,
      motion: 'fly', air: 0.33, flyStyle: 'soar', flyScale: 1.3,
      wing: { x: 0, y: -50, span: 48, color: '#5a3f2a', tip: '#f4efe4' }
    },
    {
      id: 'secretary', name: 'Serpentaire', rarity: 'rare', size: 160, draw: D.secretary,
      desc: "Grand rapace aux longues pattes, il parcourt les herbes hautes à la recherche des serpents.",
      x: 0.075, hideX: 0.02, row: 2, dir: 1,
      wing: { x: 0, y: -92, span: 50, color: '#8a8e91' }
    },
    {
      id: 'crane', name: 'Grue couronnée', rarity: 'rare', size: 168, draw: D.crane,
      desc: "Sa couronne de plumes dorées la rend unique. Elle danse et sautille pour attirer les siens.",
      x: 0.75, hideX: 0.81, row: 0, dir: -1,
      wing: { x: 0, y: -92, span: 54, color: '#a9adb0' }
    },
    {
      id: 'autruche', name: 'Autruche', rarity: 'epic', size: 172, draw: D.autruche,
      desc: "Elle ne vole pas, mais court plus vite qu'un cheval. Sa curiosité est légendaire.",
      x: 0.565, hideX: 0.625, row: 1, dir: -1,
      wing: { x: 0, y: -84, span: 46, color: '#514744' }
    },
    {
      id: 'vautour', name: 'Vautour', rarity: 'epic', size: 118, draw: D.vautour,
      desc: "Perché bien droit, il attend son tour en silence. Sa patience est infinie.",
      x: 0.885, hideX: 0.94, row: 0, dir: -1,
      motion: 'fly', air: 0.27, flyStyle: 'soar', flyScale: 1.25,
      wing: { x: 0, y: -52, span: 46, color: '#3b322b' }
    },
    {
      id: 'buffle', name: 'Buffle', rarity: 'epic', size: 145, draw: D.buffle,
      desc: "Solide et discret, il mène le troupeau d'un pas tranquille. Un vrai gardien de la savane.",
      x: 0.44, hideX: 0.375, row: 1, dir: 1
    },
    {
      id: 'pangolin', name: 'Pangolin', rarity: 'epic', size: 92, draw: D.pangolin,
      desc: "Couvert d'écailles, il sort surtout à la tombée du jour et se roule en boule s'il est surpris.",
      x: 0.84, hideX: 0.895, row: 4, dir: -1
    }
  ];
})(window.SC);
