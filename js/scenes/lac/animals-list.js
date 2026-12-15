(function (SC) {
  'use strict';
  var D = SC.draw;

  SC.lacAnimals = [
    {
      id: 'dragonfly', name: 'Libellule', rarity: 'common', size: 72, draw: D.dragonfly,
      desc: "Elle patrouille au-dessus de l'eau en battant des quatre ailes, à la poursuite des petits insectes.",
      where: "en vol au-dessus du plan d'eau", fact: "Ses quatre ailes battent indépendamment les unes des autres.",
      x: 0.28, hideX: 0.20, row: 0, dir: 1,
      motion: 'fly', air: 0.46, flyStyle: 'flutter', flyScale: 1.35
    },
    {
      id: 'damselfly', name: 'Demoiselle bleue', rarity: 'common', size: 62, draw: D.damselfly,
      desc: "Plus fine que la libellule, elle se pose sur les roseaux en repliant ses ailes le long du corps.",
      where: "posée sur un roseau ou en vol", fact: "Au repos, elle replie ses ailes le long de son corps.",
      x: 0.735, hideX: 0.70, row: 0, dir: 1,
      motion: 'fly', perchSpot: 2, flyStyle: 'flutter', flyScale: 1.45
    },
    {
      id: 'stork', name: 'Cigogne blanche', rarity: 'rare', size: 155, draw: D.stork,
      desc: "Elle traverse le ciel du lac à grandes enjambées, ses longues pattes rouges tendues derrière elle.",
      where: "en vol ou perchée près de l'eau", fact: "Son long bec rouge claque comme des castagnettes.",
      x: 0.58, hideX: 0.64, row: 0, dir: -1,
      motion: 'fly', air: 0.28, flyStyle: 'wave', flyScale: 1.15,
      wing: { x: 0, y: -58, span: 52, color: '#f4f1ea', tip: '#2b2b2b' }
    },
    {
      id: 'osprey', name: 'Balbuzard pêcheur', rarity: 'epic', size: 114, draw: D.osprey,
      desc: "Rapace pêcheur, il plane au-dessus de l'eau avant de plonger les serres en avant pour saisir un poisson.",
      where: "en vol au-dessus du lac, prêt à plonger", fact: "Ses serres se referment en quelques instants sur sa proie.",
      x: 0.26, hideX: 0.20, row: 0, dir: 1,
      motion: 'fly', air: 0.23, flyStyle: 'soar', flyScale: 1.3,
      wing: { x: 0, y: -52, span: 50, color: '#5a3f2a', tip: '#f7f4ec' }
    },
    {
      id: 'heron', name: 'Héron cendré', rarity: 'rare', size: 162, draw: D.heron,
      desc: "Immobile dans les roseaux, il guette le passage d'un poisson de son long bec pointu.",
      where: "immobile dans les roseaux, au bord de l'eau", fact: "Il peut rester des heures sans bouger pour guetter.",
      x: 0.82, hideX: 0.90, row: 0, dir: -1,
      wing: { x: 0, y: -84, span: 44, color: '#b9c6cc' }
    },
    {
      id: 'duck', name: 'Canard colvert', rarity: 'common', size: 82, draw: D.duck,
      desc: "Il barbote tranquillement entre les roseaux, la tête verte bien dressée au-dessus de l'eau.",
      where: "entre les roseaux, sur le plan d'eau", fact: "Seul le mâle porte la tête vert irisé.",
      x: 0.20, hideX: 0.10, row: 1, dir: 1,
      motion: 'swim', swimSpeed: 1.7, swimBob: 0.035
    },
    {
      id: 'swan', name: 'Cygne', rarity: 'rare', size: 145, draw: D.swan,
      desc: "Il glisse sur le lac, son long cou blanc ployé en S comme une voile au fil de l'eau.",
      where: "sur le lac, près des roseaux", fact: "Son long cou lui permet d'atteindre les plantes au fond de l'eau.",
      x: 0.45, hideX: 0.55, row: 1, dir: -1,
      motion: 'swim', swimSpeed: 1.2, swimBob: 0.028
    },
    {
      id: 'perch', name: 'Perche', rarity: 'common', size: 64, draw: D.perch,
      desc: "Rayée de sombre, elle file entre les herbes aquatiques en agitant sa queue orangée.",
      where: "dans les eaux claires du lac", fact: "Ses flancs rayés de noir la distinguent au premier regard.",
      x: 0.64, hideX: 0.56, row: 1, dir: 1,
      motion: 'swim', swimSpeed: 2.1, swimBob: 0.045
    },
    {
      id: 'trout', name: 'Truite', rarity: 'common', size: 66, draw: D.trout,
      desc: "Sa robe mouchetée et sa bande rose se devinent sous la surface quand elle remonte le courant.",
      where: "dans le courant, près des herbes aquatiques", fact: "Les points sombres de sa robe sont uniques à chaque truite.",
      x: 0.76, hideX: 0.86, row: 1, dir: -1,
      motion: 'swim', swimSpeed: 2.2, swimBob: 0.045
    },
    {
      id: 'deer', name: 'Biche', rarity: 'rare', size: 132, draw: D.deer,
      desc: "Discrète à la lisière, elle baisse la tête vers l'eau en tendant ses grandes oreilles.",
      where: "à la lisière, derrière les buissons de la berge", fact: "Ses oreilles bougent dans tous les sens pour écouter la forêt.",
      x: 0.92, hideX: 0.98, row: 1, dir: -1
    },
    {
      id: 'squirrel', name: 'Écureuil roux', rarity: 'common', size: 86, draw: D.squirrel,
      desc: "Perché sur une branche du saule, il serre une noisette entre ses pattes en surveillant la rive.",
      where: "sur une branche du saule, près de la berge", fact: "Sa queue en panache l'aide à garder l'équilibre.",
      x: 0.135, hideX: 0.09, row: 2, dir: 1,
      motion: 'climb', climbY: 0.588, climbAngle: -0.08
    },
    {
      id: 'kingfisher', name: 'Martin-pêcheur', rarity: 'rare', size: 68, draw: D.kingfisher,
      desc: "Posé sur sa branche, ce petit bijou bleu et orange plonge comme une flèche pour attraper un poisson.",
      where: "perché sur une branche au-dessus de l'eau", fact: "Il plonge comme une flèche pour saisir les petits poissons.",
      x: 0.195, hideX: 0.20, row: 2, dir: 1,
      motion: 'fly', perchSpot: 0, flyScale: 1.05,
      wing: { x: -2, y: -28, span: 24, color: '#2f8fb0' }
    },
    {
      id: 'beaver', name: 'Castor', rarity: 'rare', size: 118, draw: D.beaver,
      desc: "Il sort de sa hutte de branchages en donnant un coup de sa grande queue plate sur l'eau.",
      where: "près de la hutte de branchages, sur l'eau", fact: "Sa queue plate lui sert de gouvernail et de siège.",
      x: 0.25, hideX: 0.15, row: 2, dir: 1,
      motion: 'swim', swimSpeed: 1.4, swimBob: 0.03
    },
    {
      id: 'moose', name: 'Orignal', rarity: 'epic', size: 190, draw: D.moose,
      desc: "Grand et paisible, il avance dans les roseaux, ses larges bois plats dépassant des hautes herbes.",
      where: "dans les roseaux, les jambes dans l'eau", fact: "Ses larges bois plats l'aident à se faire entendre des siens.",
      x: 0.45, hideX: 0.34, row: 2, dir: 1,
      motion: 'swim', swimSpeed: 1.1, swimBob: 0.025
    },
    {
      id: 'otter', name: 'Loutre', rarity: 'rare', size: 116, draw: D.otter,
      desc: "Elle glisse dans l'eau depuis la berge, puis se laisse flotter en tournant sur le dos.",
      where: "glissant dans l'eau depuis la berge", fact: "Elle se laisse flotter sur le dos pour manger.",
      x: 0.80, hideX: 0.90, row: 2, dir: -1,
      motion: 'swim', swimSpeed: 2.0, swimBob: 0.04
    },
    {
      id: 'tawnyowl', name: 'Chouette hulotte', rarity: 'rare', size: 96, draw: D.tawnyowl,
      desc: "Blottie sur sa branche, elle tourne lentement la tête en écoutant le moindre frémissement.",
      where: "perchée sur une branche, dans les saules", fact: "Son hululement résonne surtout au crépuscule.",
      x: 0.865, hideX: 0.84, row: 2, dir: 1,
      motion: 'fly', perchSpot: 1, flyScale: 1.0,
      wing: { x: 0, y: -40, span: 42, color: '#7a5c3e' }
    },
    {
      id: 'woodpecker', name: 'Pic épeiche', rarity: 'common', size: 86, draw: D.woodpecker,
      desc: "Accroché au tronc du saule, il tambourine l'écorce de son bec solide pour déloger les insectes.",
      where: "accroché à un tronc, près de la rive", fact: "Son tambourinage s'entend de très loin.",
      x: 0.935, hideX: 0.90, row: 2, dir: 1,
      motion: 'climb', climbY: 0.69, climbAngle: 0.06
    },
    {
      id: 'raccoon', name: 'Raton laveur', rarity: 'common', size: 100, draw: D.raccoon,
      desc: "Son masque noir et sa queue annelée le rendent facile à reconnaître quand il inspecte la berge.",
      where: "au bord de l'eau, près d'une souche", fact: "Ses pattes avant sont si sensibles qu'il tâtonne sous l'eau.",
      x: 0.12, hideX: 0.04, row: 3, dir: 1
    },
    {
      id: 'pondfrog', name: 'Grenouille verte', rarity: 'common', size: 66, draw: D.pondfrog,
      desc: "Accroupie sur la berge, elle gonfle sa gorge et bondit soudainement vers l'eau.",
      where: "sur un nénuphar, tout près de la rive", fact: "Son chant gonfle sa gorge comme un petit ballon.",
      x: 0.36, hideX: 0.28, row: 3, dir: 1
    },
    {
      id: 'brownbear', name: 'Ours brun', rarity: 'epic', size: 176, draw: D.brownbear,
      desc: "Debout sur la berge, il guette le passage d'un poisson et donne un grand coup de patte.",
      where: "sur la berge, derrière un rocher", fact: "Il attend le passage d'un poisson pour tendre sa patte.",
      x: 0.55, hideX: 0.44, row: 3, dir: 1
    },
    {
      id: 'paintedturtle', name: 'Tortue peinte', rarity: 'common', size: 74, draw: D.paintedturtle,
      desc: "Sa carapace bordée de rouge et de jaune se hisse lentement sur la berge pour prendre le soleil.",
      where: "sur un rocher ou un nénuphar", fact: "Les bords de sa carapace sont bordés de rouge orangé.",
      x: 0.78, hideX: 0.87, row: 3, dir: -1
    }
  ];
})(window.SC);
