(function (SC) {
  'use strict';
  var D = SC.draw;

  SC.noelAnimals = [
    {
      id: 'xreindeer', name: 'Renne', rarity: 'rare', size: 165, draw: D.xreindeer,
      desc: "Il avance dans la neige, son collier rouge et sa clochette dorée tintant doucement.",
      where: "près du traîneau, derrière une congère", fact: "Ses grands bois repoussent chaque année, un peu plus touffus.",
      x: 0.30, hideX: 0.22, row: 2, dir: 1
    },
    {
      id: 'xrobin', name: 'Rouge-gorge', rarity: 'common', size: 68, draw: D.xrobin,
      desc: "Bien rond dans le froid, il gonfle ses plumes et surveille les miettes de pain d'épices.",
      where: "perché dans les branches du grand sapin", fact: "Il chante même en plein hiver pour défendre son coin de jardin.",
      x: 0.675, hideX: 0.64, row: 1, dir: 1,
      motion: 'fly', perchSpot: 0, flyScale: 1.35,
      wing: { x: 0, y: -22, span: 20, color: '#6f5a42' }
    },
    {
      id: 'bullfinch', name: 'Bouvreuil', rarity: 'common', size: 68, draw: D.bullfinch,
      desc: "Avec son poitrail rose vif et sa calotte noire, il croque les bourgeons en silence.",
      where: "sur une branche du sapin décoré", fact: "Son bec épais et noir est fait pour croquer graines et bourgeons.",
      x: 0.855, hideX: 0.80, row: 1, dir: 1,
      motion: 'fly', perchSpot: 1, flyScale: 1.35,
      wing: { x: 0, y: -23, span: 21, color: '#2c2a2e' }
    },
    {
      id: 'bluetit', name: 'Mésange bleue', rarity: 'common', size: 58, draw: D.bluetit,
      desc: "Petite boule jaune et bleue, elle sautille de branche en branche en lançant un fin pépiement.",
      where: "sur les branches du grand sapin", fact: "Sa calotte bleue et sa joue blanche la rendent facile à reconnaître.",
      x: 0.705, hideX: 0.68, row: 1, dir: 1,
      motion: 'fly', perchSpot: 2, flyScale: 1.3,
      wing: { x: 0, y: -20, span: 18, color: '#3f86c4' }
    },
    {
      id: 'xsquirrel', name: 'Écureuil', rarity: 'common', size: 88, draw: D.squirrel,
      desc: "Il surgit près du tronc, une noisette entre les pattes, la queue en panache.",
      where: "près du tronc du sapin, derrière un banc de neige", fact: "Il cache des provisions en automne et les retrouve souvent à l'odeur.",
      x: 0.76, hideX: 0.84, row: 2, dir: -1
    },
    {
      id: 'xhare', name: 'Lièvre variable', rarity: 'common', size: 86, draw: D.xhare,
      desc: "Tout blanc comme la neige, il fait de petits bonds devant la maison en pain d'épices.",
      where: "derrière une congère", fact: "Son pelage blanc le camoufle dans la neige hivernale.",
      x: 0.25, hideX: 0.17, row: 3, dir: 1
    },
    {
      id: 'xfox', name: 'Renard polaire', rarity: 'rare', size: 112, draw: D.xfox,
      desc: "Sa fourrure blanche se confond avec la neige ; il avance à pas feutrés en frétillant de la queue.",
      where: "derrière un banc de neige", fact: "Sous ses pattes, une fourrure épaisse le protège du froid comme des chaussons.",
      x: 0.62, hideX: 0.70, row: 2, dir: -1
    },
    {
      id: 'xermine', name: 'Hermine', rarity: 'common', size: 68, draw: D.xermine,
      desc: "Fine et vive, elle file entre les rochers enneigés, son petit bout de queue noir bien visible.",
      where: "sous les rochers enneigés", fact: "En hiver, sa fourrure devient toute blanche sauf le bout de sa queue.",
      x: 0.11, hideX: 0.03, row: 3, dir: 1
    },
    {
      id: 'xpenguin', name: 'Manchot', rarity: 'common', size: 88, draw: D.xpenguin,
      desc: "Il se dandine joyeusement sur la neige et glisse parfois sur le ventre depuis un petit tas.",
      where: "près des blocs de neige, derrière une congère", fact: "Ses ailes raides lui servent de nageoires quand il plonge.",
      x: 0.38, hideX: 0.30, row: 3, dir: 1
    },
    {
      id: 'puppy', name: 'Chiot', rarity: 'common', size: 78, draw: D.puppy,
      desc: "Assis près des cadeaux, il remue la queue et penche la tête dès qu'on le regarde.",
      where: "près des cadeaux, derrière un banc de neige", fact: "Il découvre le monde avec son nez et dort blotti au chaud.",
      x: 0.66, hideX: 0.74, row: 3, dir: -1
    },
    {
      id: 'gingerman', name: 'Bonhomme en pain d\'épices', rarity: 'common', size: 88, draw: D.gingerman,
      desc: "Tout juste sorti du four, il sautille devant la maison décorée de bonbons.",
      where: "devant la maison en pain d'épices", fact: "Ses boutons en sucre et son glaçage blanc lui donnent fière allure.",
      x: 0.52, hideX: 0.44, row: 3, dir: 1
    },
    {
      id: 'elf', name: 'Lutin', rarity: 'common', size: 84, draw: D.elf,
      desc: "Petit aide du Père Noël, il trottine entre les paquets avec un cadeau presque aussi grand que lui.",
      where: "derrière la pile de cadeaux", fact: "Son bonnet pointu se termine par une clochette dorée.",
      x: 0.90, hideX: 0.97, row: 2, dir: -1
    },
    {
      id: 'melchior', name: 'Melchior', rarity: 'rare', size: 112, draw: D.melchior,
      desc: "Vêtu de violet, il avance tranquillement dans la neige en portant un coffret doré.",
      where: "sur le chemin du village, derrière une congère", fact: "Il suit l'étoile avec ses deux compagnons.",
      x: 0.22, hideX: 0.14, row: 0, dir: 1
    },
    {
      id: 'gaspard', name: 'Gaspard', rarity: 'rare', size: 112, draw: D.gaspard,
      desc: "Sa robe rouge et son turban vert se détachent sur la neige ; il tient un petit pot précieux.",
      where: "sur le chemin, derrière un petit sapin", fact: "Il apporte un parfum doux qui sent bon la forêt.",
      x: 0.42, hideX: 0.50, row: 0, dir: -1
    },
    {
      id: 'balthazar', name: 'Balthazar', rarity: 'rare', size: 112, draw: D.balthazar,
      desc: "Dans sa belle robe turquoise, il ferme la marche en serrant un vase décoré.",
      where: "sur le chemin du village, près des sapins", fact: "Il voyage avec ses deux amis pour offrir un présent précieux.",
      x: 0.60, hideX: 0.68, row: 0, dir: 1
    },
    {
      id: 'santa', name: 'Père Noël', rarity: 'epic', size: 142, draw: D.santa,
      desc: "Manteau rouge, grande barbe blanche et sac plein de jouets : il salue de la main en riant doucement.",
      where: "près du traîneau, derrière les cadeaux", fact: "Sa hotte déborde de paquets pour tous les enfants sages.",
      x: 0.46, hideX: 0.54, row: 2, dir: -1
    },
    {
      id: 'xowl', name: 'Harfang des neiges', rarity: 'rare', size: 98, draw: D.xowl,
      desc: "Grand hibou blanc aux yeux jaunes, il plane sans un bruit au-dessus du village.",
      where: "en vol près du grand sapin", fact: "Ses plumes épaisses le protègent du froid, même ses pattes sont duvetées.",
      x: 0.82, hideX: 0.90, row: 1, dir: -1,
      motion: 'fly', air: 0.31, flyStyle: 'wave', flyScale: 1.15,
      wing: { x: 0, y: -46, span: 42, color: '#f7f5ef', tip: '#cfc9b8' }
    },
    {
      id: 'xmoose', name: 'Élan', rarity: 'rare', size: 180, draw: D.xmoose,
      desc: "Grand et calme, il traverse la neige de son pas lourd, ses larges bois couverts de givre.",
      where: "derrière les petits sapins", fact: "Ses larges sabots lui permettent de marcher sans s'enfoncer dans la neige.",
      x: 0.54, hideX: 0.64, row: 1, dir: 1
    },
    {
      id: 'xlynx', name: 'Lynx', rarity: 'rare', size: 128, draw: D.lynx,
      desc: "Tapi dans la neige près des sapins, il dresse ses oreilles à pinceaux en observant la fête.",
      where: "derrière un rocher enneigé", fact: "Ses grandes pattes couvertes de poils agissent comme des raquettes.",
      x: 0.10, hideX: 0.04, row: 1, dir: 1
    },
    {
      id: 'xpolarbear', name: 'Ours polaire', rarity: 'epic', size: 168, draw: D.xpolarbear,
      desc: "Tout blanc avec son écharpe verte, il salue de la patte en soufflant un petit nuage de buée.",
      where: "derrière un grand bloc de neige", fact: "Sous sa fourrure blanche, sa peau est noire et garde la chaleur.",
      x: 0.80, hideX: 0.88, row: 3, dir: -1
    },
    {
      id: 'xwolf', name: 'Loup arctique', rarity: 'epic', size: 135, draw: D.xwolf,
      desc: "Son pelage blanc se fond dans la nuit neigeuse ; il lève la tête et tire la langue comme un grand chien.",
      where: "derrière une congère, près des sapins", fact: "Il vit en famille et communique par de doux hurlements.",
      x: 0.10, hideX: 0.02, row: 2, dir: 1
    }
  ];
})(window.SC);
