(function (SC) {
  'use strict';
  var D = SC.draw;

  SC.banquiseAnimals = [
    {
      id: 'beluga', name: 'Béluga', rarity: 'rare', size: 130, draw: D.beluga,
      desc: "Toute blanche avec sa tête arrondie, la baleine blanche sourit en soufflant un petit jet d'eau.",
      where: "dans le chenal, près de la surface", fact: "On l'appelle le canari des mers car elle siffle et chante souvent.",
      x: 0.1889, hideX: 0.10, row: 0, dir: 1,
      motion: 'swim', swimSpeed: 1.2, swimBob: 0.03
    },
    {
      id: 'narwhal', name: 'Narval', rarity: 'epic', size: 160, draw: D.narwhal,
      desc: "Sa longue corne en spirale brille au-dessus de l'eau quand il nage tranquillement dans le chenal.",
      where: "dans le chenal, près de la surface", fact: "Sa corne est en réalité une très longue dent qui peut mesurer plusieurs mètres.",
      x: 0.5889, hideX: 0.70, row: 0, dir: -1,
      motion: 'swim', swimSpeed: 1.1, swimBob: 0.03
    },
    {
      id: 'puffin', name: 'Macareux moine', rarity: 'common', size: 78, draw: D.puffin,
      desc: "Avec son grand bec coloré, ce petit oiseau marin vole vite au-dessus de l'eau en battant des ailes.",
      where: "en vol près des falaises et de la glace", fact: "Il peut garder plusieurs petits poissons en même temps dans son bec.",
      x: 0.4111, hideX: 0.34, row: 0, dir: 1,
      motion: 'fly', air: 0.37, flyStyle: 'flutter', flyScale: 1.65,
      wing: { x: 0, y: -28, span: 30, color: '#262b34', tip: '#f7f7f2' }
    },
    {
      id: 'tern', name: 'Sterne arctique', rarity: 'common', size: 72, draw: D.tern,
      desc: "Élégante avec sa calotte noire et son bec rouge, elle plane sans effort au-dessus de la mer arctique.",
      where: "en vol au-dessus du chenal", fact: "Elle parcourt chaque année des dizaines de milliers de kilomètres entre les deux pôles.",
      x: 0.8333, hideX: 0.90, row: 0, dir: -1,
      motion: 'fly', air: 0.29, flyStyle: 'soar', flyScale: 1.65,
      wing: { x: 0, y: -28, span: 38, color: '#eef2f5', tip: '#9aa8b8' }
    },
    {
      id: 'harpseal', name: 'Phoque du Groenland', rarity: 'common', size: 118, draw: D.harpseal,
      desc: "Son pelage argenté porte un beau dessin en harpe sur le dos ; il sort la tête de l'eau pour respirer.",
      where: "dans le chenal, près d'un trou de respiration", fact: "Il peut rester plus d'un quart d'heure sous l'eau avant de remonter.",
      x: 0.2333, hideX: 0.1444, row: 1, dir: 1,
      motion: 'swim', swimSpeed: 1.4, swimBob: 0.035
    },
    {
      id: 'orca', name: 'Orque', rarity: 'epic', size: 190, draw: D.orca,
      desc: "Noire et blanche, l'orque sort son grand aileron et sa tête de l'eau en souriant.",
      where: "dans le chenal, au-dessus de l'eau", fact: "C'est le plus grand dauphin du monde ; elle vit en famille et chasse en groupe.",
      x: 0.5556, hideX: 0.6889, row: 1, dir: -1,
      motion: 'swim', swimSpeed: 1.1, swimBob: 0.04
    },
    {
      id: 'leopardseal', name: 'Phoque léopard', rarity: 'rare', size: 124, draw: D.leopardseal,
      desc: "Son pelage gris est couvert de belles taches sombres ; il nage souplement près des glaçons.",
      where: "dans le chenal, près d'un glaçon", fact: "C'est un excellent nageur qui adore jouer dans les vagues.",
      x: 0.8556, hideX: 0.9444, row: 1, dir: -1,
      motion: 'swim', swimSpeed: 1.3, swimBob: 0.035
    },
    {
      id: 'penguin', name: 'Manchot empereur', rarity: 'rare', size: 128, draw: D.penguin,
      desc: "Droit comme un petit soldat, le manchot empereur balance doucement ses ailerons en marchant sur la glace.",
      where: "derrière un bloc de glace, près du chenal", fact: "C'est le mâle qui garde l'œuf au chaud sur ses pieds pendant tout l'hiver.",
      x: 0.0889, hideX: 0.0222, row: 2, dir: 1
    },
    {
      id: 'lemming', name: 'Lemming', rarity: 'common', size: 56, draw: D.lemming,
      desc: "Minuscule boule de poils, ce petit rongeur trottine sous les rochers en cherchant des graines.",
      where: "sous les rochers, près de la neige", fact: "Il creuse des petits tunnels sous la neige pour rester bien au chaud.",
      x: 0.2111, hideX: 0.1444, row: 2, dir: 1
    },
    {
      id: 'walrus', name: 'Morse', rarity: 'rare', size: 140, draw: D.walrus,
      desc: "Énorme et tout rond, le morse se repose sur la glace en montrant ses longues défenses blanches.",
      where: "sur un glaçon, derrière un bloc de glace", fact: "Ses défenses lui servent à s'accrocher à la glace pour grimper.",
      x: 0.3444, hideX: 0.2667, row: 2, dir: 1
    },
    {
      id: 'muskox', name: 'Bœuf musqué', rarity: 'rare', size: 140, draw: D.muskox,
      desc: "Couvert d'une longue toison sombre, le bœuf musqué avance lentement ses grandes cornes courbées.",
      where: "derrière une congère", fact: "Quand il a froid, le troupeau se blottit en cercle pour se tenir chaud.",
      x: 0.50, hideX: 0.4333, row: 2, dir: 1
    },
    {
      id: 'reindeer', name: 'Renne', rarity: 'rare', size: 165, draw: D.xreindeer,
      desc: "Son grand collier rouge et sa clochette tintent doucement quand il trotte dans la neige.",
      where: "derrière un rocher enneigé", fact: "C'est le seul cervidé chez qui les mâles et les femelles portent des bois.",
      x: 0.6444, hideX: 0.5778, row: 2, dir: 1
    },
    {
      id: 'arcticwolf', name: 'Loup arctique', rarity: 'rare', size: 135, draw: D.xwolf,
      desc: "Tout blanc, ce loup arctique avance sans un bruit derrière les arêtes de glace, la queue touffue.",
      where: "derrière une arête de glace", fact: "Il vit en meute et communique par de longs hurlements.",
      x: 0.80, hideX: 0.7222, row: 2, dir: 1
    },
    {
      id: 'snowyowl', name: 'Harfang des neiges', rarity: 'rare', size: 98, draw: D.xowl,
      desc: "Grand hibou blanc aux yeux jaunes, il observe la banquise perché sur son bloc de glace.",
      where: "perché sur un bloc de glace, ou en vol", fact: "Ses plumes épaisses recouvrent même ses pattes pour le protéger du froid.",
      x: 0.9111, hideX: 0.86, row: 2, dir: -1,
      motion: 'fly', perchSpot: 0, flyScale: 1.2,
      wing: { x: 0, y: -46, span: 42, color: '#f7f5ef', tip: '#cfc9b8' }
    },
    {
      id: 'adelie', name: 'Manchot Adélie', rarity: 'common', size: 78, draw: D.adelie,
      desc: "Allongé sur le ventre, il glisse sur la glace en agitant ses petits ailerons, tout content.",
      where: "derrière un bloc de glace, sur la banquise", fact: "Il construit son nid avec des petits cailloux et adore emprunter ceux des voisins.",
      x: 0.0667, hideX: 0.0, row: 3, dir: 1
    },
    {
      id: 'sealpup', name: 'Bébé phoque', rarity: 'common', size: 72, draw: D.sealpup,
      desc: "Tout blanc et tout duveteux, ce bébé phoque roule des grands yeux noirs en attendant sa maman.",
      where: "derrière un petit bloc de glace", fact: "Son pelage blanc le cache très bien dans la neige.",
      x: 0.1667, hideX: 0.1111, row: 3, dir: 1
    },
    {
      id: 'arcticfox', name: 'Renard polaire', rarity: 'common', size: 112, draw: D.xfox,
      desc: "Sa fourrure blanche se confond avec la neige ; il trottine en frétillant de la queue près des congères.",
      where: "derrière une congère", fact: "Sous ses pattes, une fourrure épaisse le protège du froid comme des chaussons.",
      x: 0.3111, hideX: 0.2333, row: 3, dir: 1
    },
    {
      id: 'hare', name: 'Lièvre arctique', rarity: 'common', size: 86, draw: D.xhare,
      desc: "Tout blanc avec ses grandes oreilles, il fait de petits bonds près des blocs de glace.",
      where: "près des blocs de glace", fact: "Ses grandes pattes arrière lui permettent de bondir comme un petit kangourou.",
      x: 0.4556, hideX: 0.3778, row: 3, dir: 1
    },
    {
      id: 'polarcub', name: 'Ourson polaire', rarity: 'common', size: 104, draw: D.polarcub,
      desc: "Petit ourson tout blanc, il suit sa maman en se dandinant et lève la patte pour dire bonjour.",
      where: "derrière un bloc de glace, près de sa maman", fact: "Il naît en plein hiver dans une tanière sous la neige et reste deux ans avec sa mère.",
      x: 0.5778, hideX: 0.50, row: 3, dir: 1
    },
    {
      id: 'ermine', name: 'Hermine', rarity: 'common', size: 68, draw: D.xermine,
      desc: "Toute blanche avec le bout de sa queue noir, l'hermine file entre les rochers enneigés.",
      where: "sous les rochers, près de la glace", fact: "Son pelage d'hiver la rend presque invisible sur la neige.",
      x: 0.6889, hideX: 0.6333, row: 3, dir: 1
    },
    {
      id: 'polarbear', name: 'Ours polaire', rarity: 'epic', size: 175, draw: D.polarbear,
      desc: "Immense et tout blanc, l'ours polaire se dresse sur la banquise et salue de sa grosse patte.",
      where: "derrière un grand bloc de glace", fact: "Sous sa fourrure blanche, sa peau est noire : elle garde la chaleur du soleil.",
      x: 0.8556, hideX: 0.7444, row: 3, dir: 1
    }
  ];
})(window.SC);
