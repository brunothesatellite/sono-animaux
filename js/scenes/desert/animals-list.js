(function (SC) {
  'use strict';
  var D = SC.draw;

  SC.desertAnimals = [
    {
      id: 'oryx', name: 'Oryx', rarity: 'epic', size: 158, draw: D.oryx,
      desc: "Ses longues cornes recourbées se découpent sur le ciel ; il traverse la dune d'un pas royal.",
      where: "sur une dune lointaine", fact: "Ses sabots larges l'empêchent de s'enfoncer dans le sable mou.",
      x: 0.78, hideX: 0.70, row: 0, dir: 1
    },
    {
      id: 'eagleowl', name: 'Grand-duc ascalaphe', rarity: 'epic', size: 102, draw: D.eagleowl,
      desc: "Posé sur son rocher rouge, le grand-duc dresse ses aigrettes et ouvre ses grands yeux orangés.",
      where: "sur un rocher rouge, ou en vol", fact: "C'est l'un des plus grands hiboux du monde ; il voit très bien la nuit.",
      x: 0.08, hideX: 0.04, row: 1, dir: 1,
      motion: 'fly', perchSpot: 0, flyScale: 1.15,
      wing: { x: 0, y: -44, span: 46, color: '#b98a5a', tip: '#8f6238' }
    },
    {
      id: 'uromastyx', name: 'Fouette-queue', rarity: 'common', size: 96, draw: D.uromastyx,
      desc: "Lézard dodu au dos rayé, il se chauffe au soleil en remuant doucement sa queue épineuse.",
      where: "sur un rocher bien chaud", fact: "Sa queue couverte d'épines lui sert à se défendre et à se sentir en sécurité.",
      x: 0.24, hideX: 0.16, row: 1, dir: 1
    },
    {
      id: 'falcon', name: 'Faucon lanier', rarity: 'rare', size: 96, draw: D.falcon,
      desc: "Le faucon lanier plane haut au-dessus des dunes, ses longues ailes bien déployées.",
      where: "en vol au-dessus du désert", fact: "Il chasse surtout les petits oiseaux et les rongeurs des dunes.",
      x: 0.42, hideX: 0.34, row: 1, dir: 1,
      motion: 'fly', air: 0.25, flyStyle: 'soar', flyScale: 1.35,
      wing: { x: 0, y: -46, span: 48, color: '#b98a5a', tip: '#8f6238' }
    },
    {
      id: 'roadrunner', name: 'Géocoucou', rarity: 'rare', size: 124, draw: D.roadrunner,
      desc: "Il traverse le désert en courant à toute vitesse, sa longue queue dépassant derrière lui.",
      where: "derrière un cactus, sur le sable", fact: "Il préfère courir plutôt que voler et peut dépasser 30 km/h sur de courtes distances.",
      x: 0.52, hideX: 0.60, row: 1, dir: -1
    },
    {
      id: 'rattlesnake', name: 'Serpent à sonnette', rarity: 'rare', size: 88, draw: D.rattlesnake,
      desc: "Enroulé sur lui-même, il agite son hochet en signe de bonjour sans aucune méchanceté.",
      where: "près d'un rocher rouge", fact: "Son hochet est fait de plusieurs morceaux de corne qui vibrent quand il le secoue.",
      x: 0.8111, hideX: 0.9111, row: 1, dir: -1
    },
    {
      id: 'sandgrouse', name: 'Ganga', rarity: 'common', size: 78, draw: D.sandgrouse,
      desc: "Ce petit oiseau des sables vole vers le point d'eau et se pose sur les rochers rouges.",
      where: "perché sur un rocher rouge, ou en vol", fact: "Le mâle transporte de l'eau à ses petits dans ses plumes du ventre.",
      x: 0.9222, hideX: 0.88, row: 1, dir: -1,
      motion: 'fly', perchSpot: 1, flyScale: 1.3,
      wing: { x: 0, y: -24, span: 26, color: '#c9a36a', tip: '#9a7444' }
    },
    {
      id: 'gila', name: 'Monstre de Gila', rarity: 'rare', size: 82, draw: D.gila,
      desc: "Ce grand lézard noir et orange avance lentement, ses belles écailles colorées brillant au soleil.",
      where: "dans son terrier, sous un rocher", fact: "Sa peau noire et orange prévient les autres animaux qu'il vaut mieux ne pas le déranger.",
      x: 0.0667, hideX: 0.0667, burrowX: 0.0667, row: 2, dir: 1, motion: 'burrow'
    },
    {
      id: 'camel', name: 'Dromadaire', rarity: 'rare', size: 170, draw: D.camel,
      desc: "Il avance d'un pas tranquille sur la dune, sa bosse bien droite et sa couverture colorée au vent.",
      where: "derrière une dune, près du rocher rouge", fact: "Sa bosse stocke de la graisse qui lui permet de marcher longtemps sans boire.",
      x: 0.2778, hideX: 0.1667, row: 2, dir: 1
    },
    {
      id: 'tarantula', name: 'Mygale', rarity: 'common', size: 66, draw: D.tarantula,
      desc: "Toute velue et très calme, elle sort de son terrier en marchant sur la pointe des pattes.",
      where: "dans son terrier, au milieu des cailloux", fact: "Elle recouvre son terrier de soie pour sentir les vibrations du sol.",
      x: 0.4111, hideX: 0.4111, burrowX: 0.4111, row: 2, dir: 1, motion: 'burrow'
    },
    {
      id: 'coyote', name: 'Coyote', rarity: 'rare', size: 128, draw: D.coyote,
      desc: "Ce grand craintif observe les alentours de ses yeux ambrés, oreilles dressées vers le ciel.",
      where: "derrière un rocher rouge", fact: "Il communique avec les siens par une série de petits jappements et de hurlements.",
      x: 0.5667, hideX: 0.70, row: 2, dir: -1
    },
    {
      id: 'chameleon', name: 'Caméléon', rarity: 'common', size: 78, draw: D.chameleon,
      desc: "Perché sur un buisson, il tourne ses yeux dans tous les sens en changeant doucement de couleur.",
      where: "sur un buisson sec, derrière le rocher", fact: "Sa peau change de couleur selon son humeur et la température.",
      x: 0.8111, hideX: 0.70, row: 2, dir: 1
    },
    {
      id: 'caracal', name: 'Caracal', rarity: 'epic', size: 136, draw: D.caracal,
      desc: "Élégant félin aux oreilles pointues terminées par de longs pinceaux noirs, il observe les dunes.",
      where: "derrière un rocher rouge", fact: "Ses oreilles à longs pinceaux l'aident à repérer les proies dans les herbes sèches.",
      x: 0.9222, hideX: 1.0111, row: 2, dir: -1
    },
    {
      id: 'fennec', name: 'Fennec', rarity: 'common', size: 78, draw: D.fennec,
      desc: "Ses immenses oreilles dépassent du terrier avant même le bout de son museau.",
      where: "dans son terrier, au pied d'un buisson sec", fact: "Ses grandes oreilles lui servent à entendre les petits insectes sous le sable.",
      x: 0.12, hideX: 0.12, burrowX: 0.12, row: 3, dir: 1, motion: 'burrow'
    },
    {
      id: 'jerboa', name: 'Gerboise', rarity: 'common', size: 58, draw: D.jerboa,
      desc: "Petite gerboise aux longues pattes, elle sort de son trou en faisant de minuscules bonds.",
      where: "devant son terrier, entre deux touffes d'herbe sèche", fact: "Ses pattes arrière sont si longues qu'elle peut faire des bonds de plus d'un mètre.",
      x: 0.29, hideX: 0.29, burrowX: 0.29, row: 3, dir: 1, motion: 'burrow'
    },
    {
      id: 'scorpion', name: 'Scorpion', rarity: 'common', size: 64, draw: D.scorpion,
      desc: "Bien à l'abri sous un rocher, il agite doucement ses petites pinces en observant le désert.",
      where: "sous un rocher rouge", fact: "Sa queue se termine par un petit aiguillon qu'il utilise seulement pour se défendre.",
      x: 0.42, hideX: 0.34, row: 3, dir: 1
    },
    {
      id: 'hedgehog', name: 'Hérisson du désert', rarity: 'rare', size: 64, draw: D.hedgehog,
      desc: "Ce petit hérisson du désert aux grandes oreilles renifle le sable à la recherche de grillons.",
      where: "dans son terrier, au pied d'un buisson", fact: "Ses piquants sont des poils durcis et il adore se rouler en boule pour dormir.",
      x: 0.54, hideX: 0.54, burrowX: 0.54, row: 3, dir: 1, motion: 'burrow'
    },
    {
      id: 'hornedviper', name: 'Vipère à cornes', rarity: 'common', size: 64, draw: D.hornedviper,
      desc: "Sa peau couleur de sable la rend presque invisible ; seuls ses petits yeux dorés dépassent.",
      where: "enfoncée dans le sable, derrière un rocher", fact: "Les deux petites cornes au-dessus de ses yeux protègent ses yeux du sable.",
      x: 0.66, hideX: 0.74, row: 3, dir: -1
    },
    {
      id: 'scarab', name: 'Scarabée bousier', rarity: 'common', size: 58, draw: D.scarab,
      desc: "Il pousse vaillamment sa boule de sable devant lui, comme un petit trésor à cacher.",
      where: "sur le sable, derrière un rocher", fact: "Les Égyptiens anciens voyaient dans le scarabée un symbole de soleil renaissant.",
      x: 0.80, hideX: 0.88, row: 3, dir: -1
    },
    {
      id: 'dtortoise', name: 'Tortue du désert', rarity: 'rare', size: 82, draw: D.dtortoise,
      desc: "Elle sort lentement la tête de son terrier, sa haute carapace dorée brillant au soleil.",
      where: "dans un terrier, près d'un buisson sec", fact: "Elle peut rester plusieurs semaines sans boire ni manger dans le désert.",
      x: 0.95, hideX: 0.95, burrowX: 0.95, row: 3, dir: -1, motion: 'burrow'
    }
  ];
})(window.SC);
