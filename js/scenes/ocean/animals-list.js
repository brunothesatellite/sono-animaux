(function (SC) {
  'use strict';
  var D = SC.draw;

  SC.oceanAnimals = [
    {
      id: 'hammer', name: 'Requin-marteau', rarity: 'rare', size: 150, draw: D.hammer,
      desc: "Sa tête en forme de marteau se balance doucement pendant qu'il explore le récif de bon matin.",
      where: "dans la colonne d'eau, au-dessus du récif", fact: "Ses yeux, placés aux extrémités de sa tête, lui donnent une vue presque circulaire.",
      x: 0.0778, hideX: 0.0, row: 0, dir: 1,
      motion: 'swim', swimSpeed: 2.2, swimBob: 0.025, swimWander: 0.1
    },
    {
      id: 'greatwhite', name: 'Grand requin blanc', rarity: 'epic', size: 185, draw: D.greatwhite,
      desc: "Grand et impressionnant, il glisse sans un bruit dans l'eau claire en montrant un large sourire.",
      where: "dans les eaux profondes, au large du récif", fact: "Il peut sentir une toute petite goutte de sang à des centaines de mètres.",
      x: 0.2778, hideX: 0.1889, row: 0, dir: 1,
      motion: 'swim', swimSpeed: 1.6, swimBob: 0.025, swimWander: 0.08
    },
    {
      id: 'whaleshark', name: 'Requin-baleine', rarity: 'epic', size: 190, draw: D.whaleshark,
      desc: "Doux géant couvert de points blancs, il avance lentement en filtrant l'eau pour se nourrir de plancton.",
      where: "dans la colonne d'eau, près de la surface", fact: "C'est le plus grand poisson du monde, mais il est tout doux et ne mange que du plancton.",
      x: 0.50, hideX: 0.5889, row: 0, dir: -1,
      motion: 'swim', swimSpeed: 1.2, swimBob: 0.02, swimWander: 0.06
    },
    {
      id: 'whale', name: 'Baleine à bosse', rarity: 'epic', size: 200, draw: D.whale,
      desc: "Immense et paisible, elle nage en laissant échapper une colonne de petites bulles par son évent.",
      where: "dans les eaux profondes, au-dessus du récif", fact: "Son chant sous l'eau peut s'entendre à des kilomètres à la ronde.",
      x: 0.7333, hideX: 0.8333, row: 0, dir: -1,
      motion: 'swim', swimSpeed: 1.0, swimBob: 0.02, swimWander: 0.05
    },
    {
      id: 'dolphin', name: 'Dauphin', rarity: 'rare', size: 150, draw: D.dolphin,
      desc: "Toujours souriant, il bondit dans l'eau en secouant la queue avant de repartir vers le grand large.",
      where: "dans la colonne d'eau, en plein élan", fact: "Chaque dauphin a un sifflement unique qui lui sert de prénom.",
      x: 0.9444, hideX: 0.8778, row: 0, dir: 1,
      motion: 'swim', swimSpeed: 2.4, swimBob: 0.05, swimWander: 0.1
    },
    {
      id: 'tang', name: 'Chirurgien bleu', rarity: 'common', size: 74, draw: D.tang,
      desc: "Tout bleu avec sa queue jaune, il nage en petit groupe au-dessus des coraux colorés.",
      where: "au-dessus du récif, dans la partie claire", fact: "Il possède deux petits scalpel près de la queue, d'où son nom de chirurgien.",
      x: 0.0778, hideX: 0.0111, row: 1, dir: 1,
      motion: 'swim', swimSpeed: 2.2, swimBob: 0.04, swimWander: 0.12
    },
    {
      id: 'jelly', name: 'Méduse', rarity: 'common', size: 78, draw: D.jelly,
      desc: "Sa cloche translucide pulse doucement au rythme de l'eau et ses longs tentacules dansent derrière elle.",
      where: "en flottant entre deux eaux, au-dessus du récif", fact: "Elle est faite presque entièrement d'eau et n'a ni cerveau ni cœur.",
      x: 0.2444, hideX: 0.1444, row: 1, dir: 1,
      motion: 'swim', swimSpeed: 1.0, swimBob: 0.07, swimWander: 0.15, swimTilt: 0.02
    },
    {
      id: 'turtle', name: 'Tortue de mer', rarity: 'rare', size: 118, draw: D.turtle,
      desc: "Elle avance avec élégance, ses grandes nageoires battant lentement au-dessus du récif.",
      where: "dans la partie claire du lagon", fact: "Elle revient pondre ses œufs sur la plage où elle est née.",
      x: 0.4111, hideX: 0.3167, row: 1, dir: 1,
      motion: 'swim', swimSpeed: 1.4, swimBob: 0.04, swimWander: 0.08
    },
    {
      id: 'swordfish', name: 'Espadon', rarity: 'rare', size: 132, draw: D.swordfish,
      desc: "Son long rostre pointu fend l'eau et sa grande voile dorsale le fait filer comme une flèche.",
      where: "dans la colonne d'eau, en pleine course", fact: "C'est l'un des poissons les plus rapides de l'océan.",
      x: 0.5778, hideX: 0.4889, row: 1, dir: 1,
      motion: 'swim', swimSpeed: 2.8, swimBob: 0.025, swimWander: 0.08
    },
    {
      id: 'sawshark', name: 'Requin-scie', rarity: 'rare', size: 140, draw: D.sawshark,
      desc: "Avec sa longue scie bordée de dents et ses petits barbillons, il explore le sable à la recherche de proies.",
      where: "près du fond sableux, sous le récif", fact: "Sa scie est couverte de récepteurs qui lui permettent de sentir les proies cachées dans le sable.",
      x: 0.7667, hideX: 0.6778, row: 1, dir: 1,
      motion: 'swim', swimSpeed: 1.8, swimBob: 0.025, swimWander: 0.08
    },
    {
      id: 'manta', name: 'Raie manta', rarity: 'epic', size: 170, draw: D.manta,
      desc: "Ses immenses ailes ondulent comme celles d'un oiseau sous-marin quand elle traverse le lagon.",
      where: "dans la colonne d'eau, au-dessus du récif", fact: "C'est la plus grande des raies : elle peut dépasser cinq mètres d'envergure.",
      x: 0.9556, hideX: 0.8556, row: 1, dir: 1,
      motion: 'swim', swimSpeed: 1.3, swimBob: 0.05, swimWander: 0.1, swimTilt: 0.06
    },
    {
      id: 'clown', name: 'Poisson-clown', rarity: 'common', size: 66, draw: D.clown,
      desc: "Tout orange avec ses bandes blanches, il se faufile gaiement entre les tentacules de son anémone.",
      where: "près de l'anémone, sur le récif", fact: "Il vit dans une anémone dont les piqûres ne lui font aucun mal grâce à un mucus protecteur.",
      x: 0.0778, hideX: 0.0111, row: 2, dir: 1,
      motion: 'swim', swimSpeed: 2.4, swimBob: 0.04, swimWander: 0.08
    },
    {
      id: 'butterfly', name: 'Poisson-papillon', rarity: 'common', size: 70, draw: D.butterfly,
      desc: "Haut et plat avec ses belles bandes jaunes et noires, il picore les coraux de son nez pointu.",
      where: "entre les coraux du récif", fact: "Le point sombre près de sa queue ressemble à un œil pour tromper les prédateurs.",
      x: 0.2444, hideX: 0.1778, row: 2, dir: 1,
      motion: 'swim', swimSpeed: 2.0, swimBob: 0.04, swimWander: 0.1
    },
    {
      id: 'angel', name: 'Poisson-ange', rarity: 'common', size: 82, draw: D.angel,
      desc: "Avec ses grandes voiles jaunes et blanches, il glisse lentement entre les branches de corail.",
      where: "au milieu du récif coloré", fact: "Ses longues nageoires lui servent à se stabiliser et à se faire remarquer.",
      x: 0.4111, hideX: 0.3444, row: 2, dir: 1,
      motion: 'swim', swimSpeed: 1.8, swimBob: 0.04, swimWander: 0.1
    },
    {
      id: 'parrot', name: 'Poisson-perroquet', rarity: 'common', size: 86, draw: D.parrot,
      desc: "Coloré de vert, de bleu et de rose, il grignote le corail avec son solide bec de perroquet.",
      where: "contre le récif, près des coraux", fact: "En broyant le corail, il produit une partie du sable blanc des plages.",
      x: 0.5778, hideX: 0.5111, row: 2, dir: 1,
      motion: 'swim', swimSpeed: 2.2, swimBob: 0.035, swimWander: 0.1
    },
    {
      id: 'puffer', name: 'Poisson-globe', rarity: 'common', size: 82, draw: D.puffer,
      desc: "Tout rond et couvert de petits pics, il gonfle doucement quand il se sent observé.",
      where: "au-dessus du récif, entre deux coraux", fact: "Quand il a peur, il avale de l'eau pour se transformer en ballon épineux.",
      x: 0.7333, hideX: 0.6667, row: 2, dir: 1,
      motion: 'swim', swimSpeed: 1.4, swimBob: 0.045, swimWander: 0.08
    },
    {
      id: 'manatee', name: 'Lamantin', rarity: 'rare', size: 160, draw: D.manatee,
      desc: "Gros et tout doux, il broute tranquillement les herbes marines en remuant ses petites nageoires.",
      where: "près du fond, dans les herbiers marins", fact: "On l'appelle la vache de mer car il mange des plantes presque toute la journée.",
      x: 0.9222, hideX: 0.8111, row: 2, dir: 1,
      motion: 'swim', swimSpeed: 1.1, swimBob: 0.035, swimWander: 0.07
    },
    {
      id: 'crab', name: 'Crabe', rarity: 'common', size: 76, draw: D.crab,
      desc: "Bien installé sur le sable, il lève ses deux pinces en cadence comme pour dire bonjour.",
      where: "sous un rocher du fond, sur le sable", fact: "Il marche de côté et change de carapace en grandissant.",
      x: 0.0778, hideX: 0.0222, row: 3, dir: 1,
      motion: 'swim', swimSpeed: 1.1, swimBob: 0.02, swimWander: 0.05
    },
    {
      id: 'starfish', name: 'Étoile de mer', rarity: 'common', size: 66, draw: D.starfish,
      desc: "Posée sur le sable clair, elle déploie doucement ses cinq bras orange en souriant.",
      where: "sur le sable ou sur un rocher du récif", fact: "Si elle perd un bras, il repousse petit à petit.",
      x: 0.20, hideX: 0.1444, row: 3, dir: 1,
      motion: 'swim', swimSpeed: 0.8, swimBob: 0.015, swimWander: 0.02
    },
    {
      id: 'seahorse', name: 'Hippocampe', rarity: 'rare', size: 82, draw: D.seahorse,
      desc: "Accroché à une algue de sa queue en spirale, il se balance doucement en regardant passer les poissons.",
      where: "dans les algues et les herbiers du récif", fact: "C'est le papa qui porte les petits dans une poche sur son ventre.",
      x: 0.3222, hideX: 0.2667, row: 3, dir: 1,
      motion: 'swim', swimSpeed: 1.5, swimBob: 0.04, swimWander: 0.05
    },
    {
      id: 'hermit', name: 'Bernard-l\'ermite', rarity: 'common', size: 72, draw: D.hermit,
      desc: "Sa maison en spirale sur le dos, il sort la tête et fait coucou avec sa petite pince.",
      where: "près d'un coquillage, sur le sable du fond", fact: "Il n'a pas de carapace solide : il déménage dans un coquillage plus grand en grandissant.",
      x: 0.4444, hideX: 0.3889, row: 3, dir: 1,
      motion: 'swim', swimSpeed: 1.1, swimBob: 0.02, swimWander: 0.06
    },
    {
      id: 'octopus', name: 'Pieuvre', rarity: 'rare', size: 110, draw: D.octopus,
      desc: "Tapie près d'un rocher, elle change délicatement de couleur et enroule ses huit bras autour d'elle.",
      where: "dans son rocher, sur le fond du récif", fact: "Elle a trois cœurs et change de couleur pour se cacher ou montrer ses émotions.",
      x: 0.5778, hideX: 0.5111, row: 3, dir: 1,
      motion: 'swim', swimSpeed: 1.2, swimBob: 0.04, swimWander: 0.08
    },
    {
      id: 'moray', name: 'Murène', rarity: 'rare', size: 120, draw: D.moray,
      desc: "Elle sort la tête de son trou dans le rocher et ouvre la bouche en regardant autour d'elle.",
      where: "dans une anfractuosité de rocher du récif", fact: "Elle ouvre et ferme la bouche pour respirer, pas pour faire peur !",
      x: 0.7222, hideX: 0.6556, row: 3, dir: 1,
      motion: 'swim', swimSpeed: 1.0, swimBob: 0.03, swimWander: 0.05
    },
    {
      id: 'shrimp', name: 'Crevette nettoyeuse', rarity: 'common', size: 60, draw: D.shrimp,
      desc: "Toute rose avec ses longues antennes blanches, elle danse près des coraux en agitant ses petites pinces.",
      where: "sur un corail du récif", fact: "Elle nettoie les grands poissons en mangeant les petits parasites sur leur peau.",
      x: 0.8556, hideX: 0.80, row: 3, dir: 1,
      motion: 'swim', swimSpeed: 1.2, swimBob: 0.03, swimWander: 0.04
    },
    {
      id: 'stingray', name: 'Raie pastenague', rarity: 'common', size: 130, draw: D.stingray,
      desc: "Plate comme une crêpe, elle rase le sable en ondulant doucement des bords, sa fine queue derrière elle.",
      where: "rasant le sable du fond", fact: "Elle se cache souvent à moitié sous le sable, seuls ses yeux dépassent.",
      x: 0.9833, hideX: 0.9167, row: 3, dir: 1,
      motion: 'swim', swimSpeed: 1.3, swimBob: 0.025, swimWander: 0.08
    }
  ];
})(window.SC);
