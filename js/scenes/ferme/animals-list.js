(function (SC) {
  'use strict';
  var D = SC.draw;

  SC.fermeAnimals = [
    {
      id: 'chick', name: 'Poussin', rarity: 'common', size: 48, draw: D.chick,
      desc: "Tout petit et tout rond, il suit sa maman en sautillant et piaille sans s'arrêter.",
      where: "dans la cour, près du poulailler", fact: "Il piaille pour rester toujours à portée de sa maman.",
      x: 0.10, hideX: 0.06, row: 0, dir: 1,
      wing: { x: 0, y: -17, span: 16, color: '#f0cb42' }
    },
    {
      id: 'hen', name: 'Poule', rarity: 'common', size: 74, draw: D.hen,
      desc: "Elle picore le grain dans la cour, toujours à l'affût du moindre ver de terre.",
      where: "devant le poulailler et près de la mare", fact: "Elle se roule dans la poussière pour nettoyer ses plumes.",
      x: 0.25, hideX: 0.19, row: 0, dir: 1,
      wing: { x: 0, y: -28, span: 28, color: '#b17a48' }
    },
    {
      id: 'rooster', name: 'Coq', rarity: 'common', size: 92, draw: D.rooster,
      desc: "Fier de sa crête rouge, il lance son cocorico dès que le jour se lève.",
      where: "perché sur la clôture ou sur une botte de foin", fact: "Son chant porte loin au lever du jour.",
      x: 0.39, hideX: 0.33, row: 0, dir: 1,
      wing: { x: -2, y: -42, span: 36, color: '#8a4a2e' }
    },
    {
      id: 'frabbit', name: 'Lapin', rarity: 'common', size: 76, draw: D.frabbit,
      desc: "Ses longues oreilles tournent sans cesse. Il bondit vers son terrier au moindre bruit.",
      where: "près du terrier sous la haie", fact: "Il tape du pied pour prévenir ses voisins d'un danger.",
      x: 0.53, hideX: 0.47, row: 0, dir: 1
    },
    {
      id: 'fduck', name: 'Canard', rarity: 'common', size: 74, draw: D.fduck,
      desc: "Il barbote dans la mare en cancanant et secoue ses plumes pour les sécher.",
      where: "sur la mare de la ferme", fact: "Ses plumes restent sèches grâce à une petite couche de graisse.",
      x: 0.58, hideX: 0.52, row: 2, dir: 1,
      wing: { x: -2, y: -30, span: 26, color: '#dcd5c2' }
    },
    {
      id: 'goose', name: 'Oie', rarity: 'common', size: 100, draw: D.goose,
      desc: "Elle monte la garde dans la cour et n'hésite pas à donner de la voix.",
      where: "près de la mare et des roseaux", fact: "Elle monte la garde et prévient toute la ferme d'un bruit suspect.",
      x: 0.69, hideX: 0.75, row: 2, dir: -1,
      wing: { x: -2, y: -36, span: 34, color: '#dfdacb' }
    },
    {
      id: 'pig', name: 'Cochon', rarity: 'common', size: 108, draw: D.pig,
      desc: "Toujours content, il fouille le sol de son groin et adore se rouler dans la boue.",
      where: "près de l'auge et de la mare", fact: "Son groin lui sert à fouiller la terre pour trouver des racines.",
      x: 0.10, hideX: 0.04, row: 1, dir: 1
    },
    {
      id: 'sheep', name: 'Mouton', rarity: 'common', size: 112, draw: D.sheep,
      desc: "Sa laine épaisse le protège du froid. Il broute paisiblement avec le troupeau.",
      where: "dans la pâture, près des bottes de foin", fact: "Sa laine continue de pousser et doit être tondue au printemps.",
      x: 0.25, hideX: 0.19, row: 1, dir: 1
    },
    {
      id: 'cat', name: 'Chat', rarity: 'common', size: 76, draw: D.cat,
      desc: "Souvent près du tas de bois, il fait sa toilette et surveille la grange d'un œil.",
      where: "sur le tas de bois ou près de la grange", fact: "Il fait sa toilette avec sa langue râpeuse.",
      x: 0.10, hideX: 0.04, row: 3, dir: 1
    },
    {
      id: 'dog', name: 'Chien de berger', rarity: 'common', size: 100, draw: D.dog,
      desc: "Le meilleur ami de la ferme : il remue la queue et garde un œil sur les moutons.",
      where: "près de la niche et du troupeau", fact: "Il court en cercle quand il est content de retrouver quelqu'un.",
      x: 0.57, hideX: 0.51, row: 1, dir: 1
    },
    {
      id: 'cow', name: 'Vache', rarity: 'rare', size: 152, draw: D.cow,
      desc: "Elle rumine tranquillement dans le pré et salue ses voisins d'un long meuglement.",
      where: "dans la pâture, près de la grange", fact: "Elle passe des heures à ruminer pour bien digérer l'herbe.",
      x: 0.09, hideX: 0.03, row: 2, dir: 1
    },
    {
      id: 'goat', name: 'Chèvre', rarity: 'rare', size: 112, draw: D.goat,
      desc: "Curieuse et agile, elle grimpe sur tout ce qui dépasse et mâchouille les herbes.",
      where: "sur la charrette ou les rochers", fact: "Ses pupilles horizontales lui donnent un large champ de vision.",
      x: 0.41, hideX: 0.35, row: 1, dir: 1
    },
    {
      id: 'donkey', name: 'Âne', rarity: 'rare', size: 128, draw: D.donkey,
      desc: "Ses grandes oreilles entendent tout. Patient et têtu, il porte les sacs sans se presser.",
      where: "près de la charrette et de la clôture", fact: "Ses grandes oreilles tournent pour capter le moindre son.",
      x: 0.26, hideX: 0.20, row: 2, dir: 1
    },
    {
      id: 'pony', name: 'Poney', rarity: 'rare', size: 126, draw: D.pony,
      desc: "Petit cheval robuste, il adore les caresses et trottine dès qu'on l'appelle.",
      where: "derrière la clôture, près de la pâture", fact: "Sa crinière épaisse le protège des insectes.",
      x: 0.32, hideX: 0.26, row: 3, dir: 1
    },
    {
      id: 'turkey', name: 'Dindon', rarity: 'rare', size: 122, draw: D.turkey,
      desc: "Il gonfle sa poitrine et déploie sa queue en faisant la roue pour impressionner la cour.",
      where: "près des buissons et de la cour", fact: "Il gonfle ses plumes pour paraître plus grand.",
      x: 0.78, hideX: 0.84, row: 0, dir: -1,
      wing: { x: 0, y: -46, span: 38, color: '#6f4a32' }
    },
    {
      id: 'barnowl', name: 'Chouette effraie', rarity: 'rare', size: 92, draw: D.barnowl,
      desc: "Son vol silencieux surprend dans la nuit. Elle niche dans le grenier de la grange.",
      where: "en vol silencieux près de la grange", fact: "Son visage en forme de cœur guide le son jusqu'à ses oreilles.",
      x: 0.74, hideX: 0.80, row: 3, dir: 1,
      motion: 'fly', air: 0.34, flyStyle: 'wave', flyScale: 0.78,
      wing: { x: 0, y: -46, span: 36, color: '#c9a25a' }
    },
    {
      id: 'peacock', name: 'Paon', rarity: 'epic', size: 138, draw: D.peacock,
      desc: "Quand il déploie sa grande traîne bleue et verte, toute la ferme s'arrête pour le regarder.",
      where: "sur la charrette ou près de la grange", fact: "Sa grande traîne se déploie pour attirer les regards.",
      x: 0.78, hideX: 0.84, row: 1, dir: -1,
      wing: { x: 0, y: -44, span: 36, color: '#3f86cf' }
    },
    {
      id: 'alpaca', name: 'Alpaga', rarity: 'epic', size: 142, draw: D.alpaca,
      desc: "Tout doux et tout frisé, il observe la ferme du haut de son long cou en ruminant.",
      where: "dans la pâture, derrière la haie", fact: "Sa laine épaisse et douce est très appréciée.",
      x: 0.43, hideX: 0.37, row: 2, dir: 1
    },
    {
      id: 'horse', name: 'Cheval', rarity: 'epic', size: 165, draw: D.horse,
      desc: "Il galope dans le pré à la crinière au vent. Un souffle de liberté sur toute la ferme.",
      where: "dans la pâture, derrière la grange", fact: "Il dort souvent debout, mais se couche pour un sommeil profond.",
      x: 0.62, hideX: 0.50, row: 3, dir: 1
    }
  ];
})(window.SC);
