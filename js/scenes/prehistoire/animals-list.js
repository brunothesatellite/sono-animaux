(function (SC) {
  'use strict';
  var D = SC.draw;

  SC.prehistoireAnimals = [
    {
      id: 'quetzalcoatlus', name: 'Quetzalcoatlus', rarity: 'rare', size: 170, scale: 2.5, draw: D.quetzalcoatlus,
      desc: "Avec ses immenses ailes membraneuses et son long cou, il plane lentement au-dessus de la vallée volcanique.",
      where: "très haut dans le ciel, au-dessus du volcan", fact: "C'était l'un des plus grands animaux volants de tous les temps : ses ailes faisaient la taille d'un petit avion.",
      x: 0.26, hideX: 0.14, row: 0, dir: 1,
      motion: 'fly', air: 0.3, flyStyle: 'soar', flyScale: 1.4
    },
    {
      id: 'microraptor', name: 'Microraptor', rarity: 'common', size: 78, scale: 0.75, draw: D.microraptor,
      desc: "Ce minuscule dinosaure à quatre ailes emplumées file entre les fougères en planant de branche en branche.",
      where: "en vol plané entre les grandes fougères", fact: "Ses plumes noires et bleutées brillaient au soleil comme celles d'un corbeau.",
      x: 0.08, hideX: 0.02, row: 1, dir: 1,
      motion: 'fly', air: 0.54, flyStyle: 'flutter', flyScale: 1.45
    },
    {
      id: 'pteranodon', name: 'Ptéranodon', rarity: 'common', size: 132, scale: 2, draw: D.pteranodon,
      desc: "Sa longue crête osseuse recule derrière sa tête et son grand bec sans dents fend l'air au-dessus du lagon.",
      where: "en vol au-dessus du lagon, près des rochers", fact: "Il planait surtout au-dessus de la mer en utilisant les courants d'air chaud.",
      x: 0.28, hideX: 0.20, row: 1, dir: 1,
      motion: 'fly', perchSpot: 0, flyScale: 1.35
    },
    {
      id: 'dimorphodon', name: 'Dimorphodon', rarity: 'common', size: 86, scale: 1.2, draw: D.dimorphodon,
      desc: "Avec sa grosse tête et ses ailes courtes, ce petit ptérosaure volette lourdement d'arbre en arbre.",
      where: "en vol bas, près des cycas et des rochers", fact: "Son nom signifie « deux sortes de dents » : il en avait de grandes devant et de plus petites derrière.",
      x: 0.46, hideX: 0.40, row: 1, dir: 1,
      motion: 'fly', air: 0.44, flyStyle: 'flutter', flyScale: 1.4
    },
    {
      id: 'rhamphorhynchus', name: 'Rhamphorhynchus', rarity: 'common', size: 84, scale: 1.1, draw: D.rhamphorhynchus,
      desc: "Sa longue queue se termine par une petite voile en losange, et son bec plein de dents fines rase l'eau du lagon.",
      where: "en vol au-dessus du lagon", fact: "Il attrapait sans doute les poissons en rasant la surface de l'eau avec son long bec.",
      x: 0.62, hideX: 0.56, row: 1, dir: 1,
      motion: 'fly', air: 0.48, flyStyle: 'flutter', flyScale: 1.4
    },
    {
      id: 'meganeura', name: 'Meganeura', rarity: 'common', size: 104, scale: 0.9, draw: D.meganeura,
      desc: "Cette libellule géante aux grandes ailes ambrées vole lourdement au-dessus de la mare chaude.",
      where: "au-dessus de la mare et des fougères", fact: "Avec des ailes de près de soixante-dix centimètres, c'était le plus grand insecte volant connu.",
      x: 0.78, hideX: 0.72, row: 1, dir: 1,
      motion: 'fly', air: 0.56, flyStyle: 'flutter', flyScale: 1.45
    },
    {
      id: 'archaeopteryx', name: 'Archéoptéryx', rarity: 'common', size: 76, scale: 0.55, draw: D.archaeopteryx,
      desc: "Mi-dinosaure mi-oiseau, il s'élance d'une branche et plane lourdement en battant de ses ailes à plumes.",
      where: "en vol court entre les cycas et les rochers", fact: "Ses plumes avaient la même structure que celles des oiseaux d'aujourd'hui, mais il avait encore des dents et une longue queue osseuse.",
      x: 0.92, hideX: 0.86, row: 1, dir: -1,
      motion: 'fly', air: 0.6, flyStyle: 'flutter', flyScale: 1.4
    },
    {
      id: 'ichthyosaur', name: 'Ichtyosaure', rarity: 'common', size: 132, scale: 1, draw: D.ichthyosaur,
      desc: "Ce reptile marin ressemble à un dauphin et file dans le lagon en battant de sa queue en croissant.",
      where: "dans le lagon chaud, près des rochers", fact: "Ses grands yeux cerclés d'os l'aidaient à voir dans l'eau sombre.",
      x: 0.12, hideX: 0.04, row: 1, dir: 1,
      motion: 'swim', swimSpeed: 1.9, swimBob: 0.035, swimWander: 0.06
    },
    {
      id: 'archelon', name: 'Archélon', rarity: 'common', size: 128, scale: 1.15, draw: D.archelon,
      desc: "Immense tortue marine au dos de cuir, elle nage paresseusement dans le lagon en agitant ses grandes nageoires.",
      where: "dans le lagon chaud", fact: "C'était la plus grande tortue de tous les temps, plus longue qu'une petite voiture.",
      x: 0.34, hideX: 0.26, row: 1, dir: 1,
      motion: 'swim', swimSpeed: 1.1, swimBob: 0.03, swimWander: 0.05
    },
    {
      id: 'plesiosaurus', name: 'Plésiosaure', rarity: 'rare', size: 148, scale: 1.65, draw: D.plesiosaurus,
      desc: "Son très long cou sort de l'eau et regarde autour de lui tandis que ses quatre nageoires le propulsent doucement.",
      where: "dans le lagon, la tête au-dessus de l'eau", fact: "Les scientifiques pensent qu'il utilisait ses quatre nageoires comme des rames pour « voler » sous l'eau.",
      x: 0.54, hideX: 0.46, row: 1, dir: 1,
      motion: 'swim', swimSpeed: 1.4, swimBob: 0.035, swimWander: 0.06
    },
    {
      id: 'spinosaurus', name: 'Spinosaure', rarity: 'epic', size: 186, scale: 1.3, draw: D.spinosaurus,
      desc: "Sa grande voile orange dépasse de l'eau et son long museau de crocodile fouille le lagon à la recherche de poissons.",
      where: "dans la mare chaude, près des roseaux", fact: "C'était le plus grand dinosaure carnivore connu, et il aimait beaucoup l'eau.",
      x: 0.72, hideX: 0.64, row: 1, dir: 1,
      motion: 'swim', swimSpeed: 1.3, swimBob: 0.03, swimWander: 0.05
    },
    {
      id: 'megalodon', name: 'Mégalodon', rarity: 'epic', size: 196, scale: 1.6, draw: D.megalodon,
      desc: "Son aileron gris fend la surface du lagon, et l'on devine sa grande gueule pleine de dents dans les remous.",
      where: "dans les eaux profondes du lagon, près des rochers", fact: "C'était le plus grand requin ayant jamais vécu : ses dents étaient plus grosses qu'une main humaine.",
      x: 0.90, hideX: 0.96, row: 1, dir: -1,
      motion: 'swim', swimSpeed: 1.6, swimBob: 0.025, swimWander: 0.04
    },
    {
      id: 'dryosaurus', name: 'Dryosaure', rarity: 'common', size: 112, scale: 1.1, draw: D.dryosaurus,
      desc: "Ce petit dinosaure herbivore rapide trottine dans la clairière en balançant sa longue queue.",
      where: "dans la clairière, près des fougères", fact: "Ses longues pattes fines en faisaient un excellent coureur pour échapper aux prédateurs.",
      x: 0.056, hideX: 0.04, row: 2, dir: 1
    },
    {
      id: 'gallimimus', name: 'Gallimimus', rarity: 'common', size: 124, scale: 1.25, draw: D.gallimimus,
      desc: "Pareil à une autruche à plumes, il traverse la plaine à grandes enjambées en gardant la tête haute.",
      where: "dans la plaine, près de la mare", fact: "Son nom signifie « roi des poules » à cause de son allure d'oiseau coureur.",
      x: 0.179, hideX: 0.22, row: 2, dir: 1
    },
    {
      id: 'brachiosaurus', name: 'Brachiosaure', rarity: 'epic', size: 236, scale: 1.9, draw: D.brachiosaurus,
      desc: "Son cou incroyablement long lui permet de brouter les feuilles tout en haut des grands arbres de la vallée.",
      where: "dans la plaine, près des grands arbres", fact: "Il pouvait atteindre plus de douze mètres de haut et manger l'équivalent de centaines de kilos de feuillage par jour.",
      x: 0.411, hideX: 0.38, row: 2, dir: 1
    },
    {
      id: 'triceratops', name: 'Tricératops', rarity: 'rare', size: 180, scale: 2, draw: D.triceratops,
      desc: "Avec sa grande collerette et ses trois cornes, il avance lourdement dans la clairière d'un pas assuré.",
      where: "dans la clairière, près des fougères géantes", fact: "Ses cornes et sa collerette osseuse lui servaient à se défendre et à impressionner ses rivaux.",
      x: 0.683, hideX: 0.54, row: 2, dir: 1
    },
    {
      id: 'stegosaurus', name: 'Stégosaure', rarity: 'rare', size: 178, scale: 1.75, draw: D.stegosaurus,
      desc: "Ses grandes plaques dorsales orange captent la lumière du soleil tandis qu'il broute tranquillement les fougères.",
      where: "près des fougères géantes, dans la plaine", fact: "Les pointes de sa queue s'appellent le « thagomizer » : un nom inventé par un dessinateur humoristique !",
      x: 0.895, hideX: 0.86, row: 2, dir: 1
    },
    {
      id: 'parasaurolophus', name: 'Parasaurolophus', rarity: 'rare', size: 154, scale: 0.8, draw: D.parasaurolophus,
      desc: "Sa longue crête creuse recourbée vers l'arrière lui sert de trompette pour appeler ses compagnons près de la mare.",
      where: "au bord de la mare, près des roseaux", fact: "En soufflant dans sa crête creuse, il produisait un son grave qui ressemblait à un clairon.",
      x: 0.15, hideX: 0.16, row: 3, dir: 1
    },
    {
      id: 'mammouth', name: 'Mammouth laineux', rarity: 'rare', size: 184, scale: 1.45, draw: D.mammouth,
      desc: "Couvert d'une épaisse laine brune et de longues défenses recourbées, il traverse la steppe en balançant sa trompe.",
      where: "dans la steppe, au pied des rochers", fact: "Ses longs poils le protégeaient du grand froid de l'ère glaciaire.",
      x: 0.42, hideX: 0.48, row: 3, dir: -1
    },
    {
      id: 'compsognathus', name: 'Compsognathus', rarity: 'common', size: 78, scale: 0.6, draw: D.compsognathus,
      desc: "Minuscule et vif comme le vent, ce petit dinosaure file entre les fougères en cherchant des lézards.",
      where: "dans les fougères, au ras du sol", fact: "Pas plus gros qu'une poule, c'est l'un des plus petits dinosaures connus.",
      x: 0.06, hideX: 0.02, row: 3, dir: 1
    },
    {
      id: 'velociraptor', name: 'Vélociraptor', rarity: 'common', size: 104, scale: 0.7, draw: D.velociraptor,
      desc: "Couvert de plumes bleutées, il chasse en trottinant entre les rochers, sa grande griffe en faucille levée.",
      where: "entre les rochers, près des grandes fougères", fact: "Beaucoup plus petit qu'au cinéma, il était sans doute couvert de plumes comme un oiseau.",
      x: 0.26, hideX: 0.32, row: 3, dir: -1
    },
    {
      id: 'protoceratops', name: 'Protocératops', rarity: 'common', size: 104, scale: 0.9, draw: D.protoceratops,
      desc: "Avec sa petite collerette et son bec de perroquet, il sort de son terrier sous les fougères en trottinant.",
      where: "devant son terrier, sous les fougères", fact: "C'est un cousin du Tricératops, mais il n'avait que deux petites bosses à la place des cornes.",
      x: 0.73, hideX: 0.73, burrowX: 0.73, row: 3, dir: -1, motion: 'burrow'
    },
    {
      id: 'ankylosaurus', name: 'Ankylosaure', rarity: 'rare', size: 166, scale: 0.85, draw: D.ankylosaurus,
      desc: "Blindé d'écailles osseuses et armé d'une massue au bout de la queue, il avance paisiblement près des rochers.",
      where: "près des rochers basaltiques, au ras du sol", fact: "Sa queue en massue pouvait casser les os d'un grand prédateur comme le T-Rex.",
      x: 0.6, hideX: 0.64, row: 3, dir: -1
    },
    {
      id: 'trex', name: 'T-Rex', rarity: 'epic', size: 220, scale: 1.15, draw: D.trex,
      desc: "Le grand prédateur de la vallée avance à pas lourds, sa gueule immense ouverte dans un rugissement qui fait trembler les fougères.",
      where: "près des grandes fougères et des rochers", fact: "Ses mâchoires exerçaient une force cinq fois plus puissante que celle d'un lion.",
      x: 0.92, hideX: 0.96, row: 3, dir: -1
    }
  ];
})(window.SC);
