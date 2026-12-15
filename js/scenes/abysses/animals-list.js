(function (SC) {
  'use strict';
  var D = SC.draw;

  SC.abyssesAnimals = [
    {
      id: 'lanternfish', name: 'Poisson-lanterne', rarity: 'common', size: 64, draw: D.lanternfish,
      desc: "Un petit banc de poissons brillants passe dans le noir, chacun portant ses propres points lumineux.",
      where: "en banc dans la colonne d'eau, loin du fond", fact: "Les poissons-lanternes sont parmi les animaux les plus nombreux de la planète.",
      x: 0.10, hideX: 0.0222, row: 0, dir: 1,
      motion: 'swim', swimSpeed: 2.0, swimBob: 0.03, swimWander: 0.1,
      glow: { color: '#8ff7e8', radius: 0.75, intensity: 0.25, speed: 2.0 }
    },
    {
      id: 'oarfish', name: 'Régalec', rarity: 'epic', size: 190, draw: D.oarfish,
      desc: "Son corps en ruban argenté ondule doucement, surmonté d'une crête de longues plumes rouges.",
      where: "dans la colonne d'eau, très haut dans le noir", fact: "C'est le plus long poisson osseux du monde : il peut mesurer plus de huit mètres.",
      x: 0.3889, hideX: 0.2556, row: 0, dir: 1,
      motion: 'swim', swimSpeed: 1.4, swimBob: 0.04, swimWander: 0.08, swimTilt: 0.04,
      glow: { color: '#9fd8ff', radius: 0.75, intensity: 0.2, speed: 1.2 }
    },
    {
      id: 'giantsquid', name: 'Calmar géant', rarity: 'epic', size: 180, draw: D.giantsquid,
      desc: "Ses yeux immenses et ses longs tentacules à ventouses lumineuses apparaissent lentement dans la nuit.",
      where: "dans les eaux profondes, au-dessus du fond", fact: "Le calmar géant possède le plus grand œil du règne animal.",
      x: 0.6333, hideX: 0.7444, row: 0, dir: -1,
      motion: 'swim', swimSpeed: 1.3, swimBob: 0.04, swimWander: 0.08,
      glow: { color: '#c98ae0', radius: 0.8, intensity: 0.22, speed: 1.4 }
    },
    {
      id: 'spermwhale', name: 'Cachalot', rarity: 'epic', size: 200, draw: D.spermwhale,
      desc: "Géant au front carré couvert de rides, il avance lentement dans le noir en observant les profondeurs.",
      where: "dans les eaux profondes, au large des falaises", fact: "C'est le plus grand carnivore de la planète : il se nourrit surtout de calmars.",
      x: 0.9111, hideX: 0.7889, row: 0, dir: 1,
      motion: 'swim', swimSpeed: 0.9, swimBob: 0.02, swimWander: 0.05
    },
    {
      id: 'viperfish', name: 'Poisson-vipère', rarity: 'rare', size: 126, draw: D.viperfish,
      desc: "Long et argenté, il nage en ondulant avec une grande bouche pleine de fines dents et un petit flambeau sur le dos.",
      where: "dans la colonne d'eau sombre, au-dessus du fond", fact: "Ses dents sont si longues qu'elles dépassent de sa bouche quand il la referme.",
      x: 0.0778, hideX: 0.0111, row: 1, dir: 1,
      motion: 'swim', swimSpeed: 2.3, swimBob: 0.035, swimWander: 0.1,
      glow: { color: '#8ff7e8', radius: 0.65, intensity: 0.22, speed: 2.2 }
    },
    {
      id: 'hatchetfish', name: 'Poisson-hachette', rarity: 'common', size: 74, draw: D.hatchetfish,
      desc: "Sa forme de hachette et sa rangée de petites lumières bleues sur le ventre le rendent facile à reconnaître.",
      where: "dans la colonne d'eau, au-dessus des rochers", fact: "Il utilise sa lumière ventrale pour se camoufler en effaçant sa silhouette.",
      x: 0.2333, hideX: 0.1667, row: 1, dir: 1,
      motion: 'swim', swimSpeed: 1.8, swimBob: 0.04, swimWander: 0.1,
      glow: { color: '#8ff7e8', radius: 0.7, intensity: 0.25, speed: 2.6 }
    },
    {
      id: 'combjelly', name: 'Cténophore', rarity: 'common', size: 74, draw: D.combjelly,
      desc: "Translucide et irisé, ce cténophore fait défiler des reflets arc-en-ciel le long de ses rangées de cils.",
      where: "en flottant dans l'eau sombre, au-dessus du fond", fact: "Ses rangées de cils battent comme de minuscules rames pour le faire avancer.",
      x: 0.3778, hideX: 0.3111, row: 1, dir: 1,
      motion: 'swim', swimSpeed: 1.1, swimBob: 0.06, swimWander: 0.14,
      glow: { color: '#b8f7ff', radius: 0.85, intensity: 0.35, speed: 1.8 }
    },
    {
      id: 'vampiresquid', name: 'Vampire des abysses', rarity: 'rare', size: 110, draw: D.vampiresquid,
      desc: "Son manteau sombre et sa cape de bras palmés lui donnent l'air d'un petit vampire, mais ses yeux bleus sont tout doux.",
      where: "dans la colonne d'eau sombre, entre deux rochers", fact: "Quand il se sent menacé, il peut émettre un nuage de mucus lumineux.",
      x: 0.5222, hideX: 0.4556, row: 1, dir: 1,
      motion: 'swim', swimSpeed: 1.4, swimBob: 0.04, swimWander: 0.08,
      glow: { color: '#8ff7e8', radius: 0.65, intensity: 0.25, speed: 1.8 }
    },
    {
      id: 'frilledshark', name: 'Requin-lézard', rarity: 'epic', size: 160, draw: D.frilledshark,
      desc: "Long et souple, ce requin préhistorique porte de belles franges rouges autour de ses branchies.",
      where: "dans l'eau sombre, près des falaises rocheuses", fact: "C'est un très vieux cousin des requins : il ressemble à un long serpent.",
      x: 0.6889, hideX: 0.6111, row: 1, dir: 1,
      motion: 'swim', swimSpeed: 1.5, swimBob: 0.035, swimWander: 0.08
    },
    {
      id: 'goblinshark', name: 'Requin-lutin', rarity: 'epic', size: 150, draw: D.goblinshark,
      desc: "Son long museau plat et sa mâchoire qui avance lui donnent un drôle d'air, mais il est très timide.",
      where: "dans l'eau sombre, près des rochers", fact: "Son museau est couvert de petits récepteurs qui l'aident à sentir ses proies.",
      x: 0.8556, hideX: 0.9444, row: 1, dir: -1,
      motion: 'swim', swimSpeed: 1.6, swimBob: 0.03, swimWander: 0.08,
      glow: { color: '#ff9ab8', radius: 0.55, intensity: 0.18, speed: 1.4 }
    },
    {
      id: 'angler', name: 'Baudroie abyssale', rarity: 'rare', size: 104, draw: D.angler,
      desc: "Sa petite lanterne brille au-dessus de sa tête et attire les curieux dans la nuit des profondeurs.",
      where: "près d'un rocher volcanique, dans le noir", fact: "La lumière de son leurre est produite par des bactéries qui vivent avec elle.",
      x: 0.0778, hideX: 0.0111, row: 2, dir: 1,
      motion: 'swim', swimSpeed: 1.2, swimBob: 0.04, swimWander: 0.08,
      glow: { color: '#8ff7e8', radius: 0.8, intensity: 0.3, speed: 2.0 }
    },
    {
      id: 'fangtooth', name: 'Poisson-ogre', rarity: 'rare', size: 86, draw: D.fangtooth,
      desc: "Tout petit mais avec une grande bouche et de grands yeux, il explore l'obscurité en solitaire.",
      where: "près des rochers volcaniques, dans l'eau profonde", fact: "C'est l'un des poissons qui vit le plus profondément dans l'océan.",
      x: 0.2222, hideX: 0.1556, row: 2, dir: 1,
      motion: 'swim', swimSpeed: 1.6, swimBob: 0.04, swimWander: 0.08
    },
    {
      id: 'barreleye', name: 'Poisson à tête transparente', rarity: 'rare', size: 82, draw: D.barreleye,
      desc: "Sa tête est une bulle transparente remplie d'eau où flottent deux grands yeux verts tournés vers le haut.",
      where: "dans la colonne d'eau, près des rochers", fact: "Ses yeux peuvent pivoter pour regarder vers l'avant ou vers le haut.",
      x: 0.3667, hideX: 0.30, row: 2, dir: 1,
      motion: 'swim', swimSpeed: 1.5, swimBob: 0.035, swimWander: 0.08,
      glow: { color: '#8fd86a', radius: 0.55, intensity: 0.2, speed: 1.8 }
    },
    {
      id: 'atolla', name: 'Méduse Atolla', rarity: 'common', size: 84, draw: D.atolla,
      desc: "Cette méduse rouge sombre porte une couronne d'anneaux bleus lumineux qui pulsent doucement dans la nuit.",
      where: "dans la colonne d'eau, au-dessus des rochers", fact: "Quand elle est attaquée, elle déclenche un anneau de lumière bleue pour appeler à l'aide.",
      x: 0.5111, hideX: 0.4444, row: 2, dir: 1,
      motion: 'swim', swimSpeed: 1.0, swimBob: 0.06, swimWander: 0.12,
      glow: { color: '#6fdcf7', radius: 0.9, intensity: 0.4, speed: 2.2 }
    },
    {
      id: 'gulper', name: 'Grandgousier', rarity: 'rare', size: 128, draw: D.gulper,
      desc: "Sa gueule immense s'ouvre comme une poche souple et sa longue queue se termine par une petite lumière rose.",
      where: "dans l'eau noire, près d'une cheminée hydrothermale", fact: "Sa bouche peut devenir plus large que son corps pour avaler de grosses proies.",
      x: 0.6667, hideX: 0.5889, row: 2, dir: 1,
      motion: 'swim', swimSpeed: 1.3, swimBob: 0.045, swimWander: 0.08,
      glow: { color: '#c9a8ff', radius: 0.55, intensity: 0.18, speed: 2.0 }
    },
    {
      id: 'chimaera', name: 'Chimère', rarity: 'rare', size: 116, draw: D.chimaera,
      desc: "Ce poisson argenté aux grands yeux verts glisse en battant des nageoires comme de petites ailes.",
      where: "dans l'eau sombre, au-dessus du fond", fact: "Ses mâchoires sont fusionnées en une seule plaque, comme un petit bec.",
      x: 0.8444, hideX: 0.7778, row: 2, dir: 1,
      motion: 'swim', swimSpeed: 1.7, swimBob: 0.035, swimWander: 0.09,
      glow: { color: '#8ff7e8', radius: 0.5, intensity: 0.16, speed: 1.6 }
    },
    {
      id: 'dumbo', name: 'Poulpe Dumbo', rarity: 'rare', size: 104, draw: D.dumbo,
      desc: "Avec ses deux grandes oreilles qui battent comme des ailes, il est le plus mignon des poulpes des profondeurs.",
      where: "près d'un rocher volcanique, sur le fond", fact: "Ses oreilles sont en fait des nageoires qui l'aident à flotter.",
      x: 0.0778, hideX: 0.0, row: 3, dir: 1,
      motion: 'swim', swimSpeed: 1.3, swimBob: 0.04, swimWander: 0.06,
      glow: { color: '#ff9ab8', radius: 0.7, intensity: 0.25, speed: 1.5 }
    },
    {
      id: 'isopod', name: 'Isopode géant', rarity: 'common', size: 96, draw: D.isopod,
      desc: "Cuirassé de plaques gris-lavande et de nombreuses petites pattes, il rampe tranquillement sur le fond rocheux.",
      where: "sur le fond volcanique, près des rochers", fact: "Il peut rester très longtemps sans manger en attendant une bonne occasion.",
      x: 0.2778, hideX: 0.20, row: 3, dir: 1,
      motion: 'swim', swimSpeed: 1.5, swimBob: 0.015, swimWander: 0.04
    },
    {
      id: 'seapig', name: 'Cochon de mer', rarity: 'common', size: 78, draw: D.seapig,
      desc: "Tout rose et translucide, ce petit cochon de mer avance sur ses petits pieds tubulaires en agitant ses antennes.",
      where: "sur le fond vaseux, près des cheminées", fact: "Il tire son nom de ses antennes qui ressemblent à un petit groin.",
      x: 0.4556, hideX: 0.3778, row: 3, dir: 1,
      motion: 'swim', swimSpeed: 1.2, swimBob: 0.025, swimWander: 0.05,
      glow: { color: '#ffb8d0', radius: 0.65, intensity: 0.22, speed: 1.8 }
    },
    {
      id: 'blobfish', name: 'Blobfish', rarity: 'common', size: 84, draw: D.blobfish,
      desc: "Tout mou et tout rose, il repose sur le fond avec son gros nez tombant et son air un peu triste.",
      where: "sur le fond vaseux, entre les rochers", fact: "Son corps gélatineux lui permet de supporter la pression des grands fonds.",
      x: 0.6333, hideX: 0.5556, row: 3, dir: 1,
      motion: 'swim', swimSpeed: 1.0, swimBob: 0.03, swimWander: 0.04
    },
    {
      id: 'yeticrab', name: 'Crabe yéti', rarity: 'common', size: 92, draw: D.yeticrab,
      desc: "Couvert de longs poils blancs soyeux, ce crabe des profondeurs agite ses grandes pinces près des cheminées.",
      where: "près d'une cheminée hydrothermale", fact: "Il élève de minuscules bactéries sur ses poils et s'en nourrit.",
      x: 0.8333, hideX: 0.7556, row: 3, dir: 1,
      motion: 'swim', swimSpeed: 1.4, swimBob: 0.02, swimWander: 0.05,
      glow: { color: '#ffe0a8', radius: 0.55, intensity: 0.18, speed: 1.6 }
    }
  ];
})(window.SC);
