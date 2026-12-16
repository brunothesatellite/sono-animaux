# Plan de développement — les 8 décors manquants

Document de travail pour ajouter à Sono-animaux les environnements **Lac, Désert, Jungle, Noël, Halloween** (livrés), puis **Banquise, Océan, Grandes profondeurs, Maison, Préhistoire, Montagne, Imaginaire et Microcosmos** (restants).

> **Site de référence pour l'implémentation : https://shhclass.com/fr/** — il présente notamment le décor **Noël** (village sous la neige le soir, grand sapin décoré, maison en pain d'épices, traîneau, bonhomme de neige, 21 visiteurs). Le décor **Halloween** est une proposition originale (§4.10).
> Il sert de référence pour l'organisation des décors, les ambiances et les fonctionnalités attendues. Les listes d'espèces par décor ont été identifiées à partir de son contenu (données factuelles : noms d'animaux et d'environnements). Tous les dessins, animations, textes, descriptions et éléments de décor sont **créés de façon originale** pour Sono-animaux (canvas 2D, style plat, sans asset externe).

---

## 1. Principes communs

### 1.1 Architecture existante à respecter

Chaque décor = un dossier `js/scenes/<id>/` :

```
js/scenes/<id>/
  animals-1.js ... animals-n.js   → fonctions de dessin enregistrées dans SC.draw.<id>
  animals-list.js                 → SC.<id>Animals = [ { id, name, rarity, size, draw,
                                      desc, threshold, x, hideX, row, dir, motion? } ]
  scene.js                        → SC.registerScene({ id, name, tagline, rows, shadows,
                                      backdrop, foreground, rowCover, animals })
```

Puis ajouter les `<script>` dans `index.html` (avant `js/app.js`), et retirer l'entrée correspondante de `SC.plannedScenes` dans `js/core.js` (le sélecteur de décor, les miniatures, l'album groupé par décor et le compteur se mettent à jour automatiquement).

### 1.2 Plans de profondeur (4 rangées)

| Rang | Rôle | y (fraction H) | scale | panK (parallaxe) |
|---|---|---|---|---|
| row 0 | très loin (horizon) | 0.70 | 0.50 | 0.010 |
| row 1 | loin | 0.755 | 0.68 | 0.016 |
| row 2 | milieu | 0.84 | 0.95 | 0.025 |
| row 3 | premier plan | 0.95 | 1.18 | 0.035 |

Chaque rangée possède dans `rowCover` des **éléments occultants** (herbes, buissons, rochers, termitières, troncs, cactus, blocs de glace, coraux, bottes de foin…) dessinés **après** les animaux de la rangée : un animal qui glisse depuis son point de cache (`hideX`, aligné sur un élément de `rowDecor`) sort de derrière le décor, puis y retourne quand le bruit dépasse la limite.

### 1.3 Rythme et rareté

- Rythme cible : **~1 nouvel animal toutes les 10 s de calme** (Doux ≈ 13 s, Normal ≈ 10 s, Rapide ≈ 7 s), premier animal vers 2–3 s.
- Répartition indicative : ~50 % commun, ~35 % rare, ~15 % épique ; les rares/épiques ont les seuils les plus hauts (fin de partie).
- À terme, le moteur calcule automatiquement l'espacement des seuils selon le nombre d'animaux du décor (`step = 0.888 / (n - 1)`) et ajuste la vitesse de montée du calme pour conserver ~10 s par animal (voir §2.1).

---

## 2. Évolutions moteur nécessaires (avant ou pendant les décors)

| Priorité | Évolution | Détail |
|---|---|---|
| P0 | **Rythme automatique par décor** | `step = (0.9 - 0.012) / (n - 1)` ; multiplicateur de gain de calme = `step / 0.047`. 20 animaux → 10 s ; 25 animaux → ~10 s et durée totale ~4 min. |
| P0 | **Modes de déplacement `motion`** | `ground` (défaut), `swim` (flottement sinusoïdal, pas de clip au sol), `fly` (vol/perchoir selon `perchY`), `burrow` (sortie verticale d'un terrier, sans glissement), `climb` (posé sur tronc/branche). Adapter `drawOneAnimal` : clip, rebond, `rise` et `slide` selon `motion`. |
| P0 | **Cachettes variées** | `hideX` (glissement horizontal derrière un occultant) et `hideY`/`burrowX` (sortie par le haut d'un terrier/trou de glace). Vérifier l'alignement sur `rowDecor`. |
| P1 | **Décor aquatique** | `scene.aquatic = true` : rangées de nage, algues/kelp oscillants, rayons sous-marins, bulles, caustiques ; `rowCover` = récifs/coraux/épaves. |
| P1 | **Lumière et humeur** | `scene.dark = true` (abysses) et `scene.night = true` (désert/forêt en option) ; halo `glow` par animal (bioluminescence) ; particules propres au décor (lucioles, neige, sable, plancton, pétales). |
| P1 | **Perchoirs** | `scene.perchSpots` : branches/roseaux/rochers où poser les oiseaux ; animation de pose et de décollage. |
| P2 | **Sons d'ambiance procéduraux** | Vagues, pluie/forêt, jungle, vent arctique, ruisseau, profondeurs, ferme : bruit filtré + oscillateurs générés en Web Audio (aucun fichier audio). |
| P2 | **Fiche animal enrichie** | Deuxième ligne « où le voir » / petit fait original par animal ; pas de contenu repris du site de référence. |

### 2.1 Contrat moteur disponible (implémenté)

Les évolutions P0/P1 et les finitions P2 (sons procéduraux, fiche enrichie) sont en place dans le moteur. Chaque nouveau décor peut s'appuyer dessus :

- **Champs de scène** (`SC.registerScene`) : `aquatic: true` (pas d'ombre par défaut, rayons/caustiques/bulles automatiques), `dark: true`, `night: true` (nuit forcée pour ce décor), `shadows` (défaut `false` si aquatic/dark), `particles` (une config ou un tableau), `perchSpots: [{ x, y }]` (fractions de l'écran), `ambience` (nom du preset sonore, défaut = id du décor), `castLabel` / `castOne` (libellé des habitants pour le HUD et l'album, ex. `'créatures'` / `'créature'` ; par défaut `animaux` / `animal`). `rowCover` est optionnel.
- **`env` transmis à `backdrop` / `foreground` / `rowCover`** : `{ W, H, t, baseScale, panX, night, dark, aquatic }` ; `night` tient compte du Mode Nuit utilisateur **et** de `scene.night`.
- **Cachettes multiples (`scene.hides`)** : optionnel ; sinon le moteur dérive automatiquement des cachettes depuis les `hideX`/`burrowX` des animaux (type selon `motion`, capacité 2 pour les petits animaux, taille max héritée). Format explicite : `[{ x, row, type: 'ground'|'burrow'|'water'|'air', cap, maxSize, minSize, only: ['id'], fav: ['id'] }]`. Le moteur choisit la cachette compatible la plus proche (préférence `fav`/propriétaire), évite les cachettes pleines et bascule sur un bord d'écran si aucune n'est libre ; il réattribue une cachette après un bruit. Les animaux `fly`/`climb` gardent leur entrée dédiée.
- **Micro‑scènes muettes (automatiques)** : toutes les 6–12 s, si au moins un animal est sorti, le moteur lance une petite scène sans son (discussion entre deux animaux avec bulles `? ! ♪ ♥`, chant, câlin, sieste `Z`, collation `feuille`, eau `goutte`) ; elle est interrompue dès qu'un participant se cache ou que la partie s'arrête.
- **Finale de décor (`scene.finale`)** : optionnel `{ at: 0.8, duration: 7, toast: '…', draw: function (ctx, env, progress) {} }`, déclenchée une fois quand `phase >= at` (exemple : le traîneau du Père Noël sur `noel`).
- **Champs animal** :
  - `motion: 'ground'` (défaut), `'swim'`, `'fly'`, `'burrow'`, `'climb'`, `'float'` (flottement vertical lent, `air`, `floatSpeed`, `floatBob`, `floatSway`, `floatScale`).
  - `ground` : `hideX` (glissement horizontal depuis derrière un occultant).
  - `burrow` : sortie verticale sans glissement ; `burrowX` (fraction X du trou, défaut `x`), `hideY` (fraction H de la ligne de sol, défaut `row.y`). Dessiner le monticule/trou dans `rowCover`.
  - `swim` : flottement sinusoïdal, pas de clip au sol ; `hideX`, `swimScale`, `swimSpeed`, `swimBob`, `swimWander`, `swimTilt`.
  - `fly` : vol libre (`air`, `flyStyle: 'wave' | 'flutter' | 'soar'`, `flyScale`) ou perchoir via `perchSpot` (index dans `scene.perchSpots`) ou `perchX` + `perchY` ; approche en vol, pose avec ailes repliées, décollage pour se cacher.
  - `climb` : posé sur tronc/branche ; `climbY` (fraction H, défaut `row.y`), `climbAngle`.
  - `glow` : couleur (`'#7ff3ff'`) ou `{ color, radius, intensity, speed }` pour un halo bioluminescent pulsant.
  - `where` et `fact` : textes de la fiche enrichie (« Où le voir » + petit fait), affichés dans la fiche au clic et dans l'album.
- **Helpers de dessin (`SC.draw`)** : `waterRays(ctx, env, t, opts)`, `caustics`, `bubbles`, `kelp(ctx, x, baseY, h, t, phase, color)`, `aurora(ctx, env, t, opts)`, `glow(ctx, x, y, r, color, alpha)`, `particles(ctx, env, t, configs)`.
- **Particules** (`scene.particles` ou `SC.draw.particles`) : `{ type, count, seed, color, color2, size, speed, opacity, when: 'night' | 'day' }` avec `fireflies`, `snow`, `sand`, `plankton`, `embers`, `petals`, `leaves`, `motes`, `pollen`, `sparkles`.
- **Ambiance sonore procédurale** (`js/ambience.js`) : presets `savane`, `ferme`, `foret`, `lac`, `desert`, `jungle`, `banquise`, `ocean`, `abysses` (alias `profondeurs`), `noel`, `halloween`, à base de bruit filtré et d'oscillateurs Web Audio, sans fichier audio.

---

## 3. Vue d'ensemble

| Ordre | Décor | id | Espèces | Spécificité technique |
|---|---|---|---|---|
| 1 | Ferme | `ferme` | 19 | Sol classique, bâtiments et ballots de foin comme occultants |
| 2 | Forêt | `foret` | 20 | Troncs géants, terriers, cavités, champignons |
| 3 | Lac | `lac` | 21 | Eau, roseaux, nénuphars, castor, poissons |
| 4 | Désert | `desert` | 20 | Dunes, rochers rouges, cactus, terriers |
| 5 | Jungle | `jungle` | 24 | Canopée, lianes, grandes feuilles, fleuve, oiseaux perchés |
| 6 | Banquise | `banquise` | 21 | Glace, icebergs, chenal d'eau, aurores boréales |
| 7 | Océan | `ocean` | 25 | Récif corallien, nageurs (`swim`), bulles |
| 8 | Grandes profondeurs | `abysses` | 21 | Nuit totale, bioluminescence, cheminées, épave |
| 9 | Noël | `noel` | 21 | Village sous la neige le soir, grand sapin décoré, maison en pain d'épices, traîneau, bonhomme de neige ; `night`, neige, lumières chaudes |
| 10 | Halloween | `halloween` | 21 | Monstres et décor d'Halloween **gentils et rigolos** (pas effrayants) : citrouilles souriantes, manoir facétieux, arbres tordus, toiles d'araignées, lanternes ; `night`, lumières orange/violettes |

Après ces décors : compléter la **Savane** de 20 à 31 espèces (§12).

---

## 4. Détail des décors

### 4.1 Ferme — `ferme` (19 espèces)

**Ambiance** : campagne lumineuse, ciel bleu tendre, pâture verte, paille dorée, bois rouge de la grange. Soleil doux, quelques nuages, poussières de foin.

**Plans** : sol herbe/paille ; mare (bassin) au centre-droit ; bâtiments en arrière-plan ; clôtures et bottes de foin en occultants.

**Sous-éléments de décor**

- Arrière-plan : grange rouge au toit de tôle, silo, poulailler, pommier, haies, collines cultivées, nuages, oiseaux.
- Occultants par rangée : bottes de foin rondes et carrées, clôtures en bois, buissons/haies, poulailler, niche, charrette, tas de bois, auge/abreuvoir, troncs, hautes herbes, touffes de paille.
- Premier plan : brins de paille et hautes herbes sombres dans les coins, poules en silhouette ? Non : mouches/poussières dorées, pétales.
- Interactif : mare avec canards/oie, perchoir de clôture pour le coq et le paon.

**Animaux**

| id | Nom | Rareté | Plan | Cachette / mode |
|---|---|---|---|---|
| cow | Vache | rare | 2 | derrière la grange/botte de foin |
| pig | Cochon | commun | 3 | derrière l'auge |
| sheep | Mouton | commun | 2 | derrière les bottes de foin |
| hen | Poule | commun | 3 | picore devant le poulailler |
| chick | Poussin | commun | 3 | derrière une botte de paille |
| rooster | Coq | commun | 2 | perchoir sur la clôture |
| fduck | Canard | commun | 2 | mare |
| goat | Chèvre | rare | 2 | rocher/charrette |
| cat | Chat | commun | 3 | sur le tas de bois |
| dog | Chien de berger | commun | 3 | niche |
| goose | Oie | commun | 3 | mare, sort de derrière les roseaux |
| frabbit | Lapin | commun | 3 | terrier sous la haie |
| pony | Poney | rare | 3 | derrière la clôture |
| horse | Cheval | épique | 2 | derrière la grange |
| donkey | Âne | rare | 2 | charrette |
| barnowl | Chouette effraie | rare | 1 | perchoir grange (vol) |
| turkey | Dindon | rare | 2 | buisson |
| peacock | Paon | épique | 2 | perchoir/charrette, roue animée |
| alpaca | Alpaga | épique | 3 | derrière la haie |

**Notes** : le Paon et le Dindon demandent une animation de queue ; le Chien peut se coucher/s'assoir ; les volailles font des petits sauts.

---

### 4.2 Forêt — `foret` (20 espèces)

**Ambiance** : sous-bois tempéré, brume matinale, rayons de soleil filtrés entre les troncs, tapis de feuilles mortes, mousse et champignons.

**Plans** : sol forestier (feuilles, racines, flaques) ; troncs immenses en occultants ; canopée en arrière-plan.

**Sous-éléments de décor**

- Arrière-plan : troncs lointains en silhouettes, canopée, brume, rayons lumineux, souches, rochers.
- Occultants par rangée : troncs massifs, branches basses, ronces, fougères géantes, rochers moussus, souches, gros champignons (amanites, girolles), terriers sous racines, cavités dans les troncs, buissons, herbes.
- Premier plan : fougères et branchages sombres dans les coins, feuilles mortes portées par le vent, lucioles/poussières, escargots.

**Animaux**

| id | Nom | Rareté | Plan | Cachette / mode |
|---|---|---|---|---|
| fox | Renard roux | rare | 2 | derrière un tronc |
| rabbit | Lapin de garenne | commun | 3 | terrier sous racines |
| badger | Blaireau | rare | 3 | terrier |
| boar | Sanglier | rare | 2 | derrière les ronces |
| roedeer | Chevreuil | rare | 1 | lisière, derrière un tronc |
| fsquirrel | Écureuil roux | commun | 2 | sur une branche |
| fhedgehog | Hérisson | commun | 3 | sous les feuilles/champignons |
| mole | Taupe | commun | 3 | monticule de terre (burrow) |
| snail | Escargot | commun | 3 | sur une souche |
| robin | Rouge-gorge | commun | 1 | perchoir branche (vol) |
| jay | Geai des chênes | commun | 1 | perchoir (vol) |
| woodmouse | Mulot | commun | 3 | terrier/racines |
| fpic | Pic épeiche | rare | 1 | tronc (grimpe) |
| fawn | Faon | commun | 3 | derrière les fougères |
| stag | Cerf | épique | 1 | derrière un grand tronc, brame animé |
| lynx | Lynx | rare | 2 | rocher moussu |
| marten | Martre | rare | 2 | sur une branche basse |
| ftawny | Chouette hulotte | rare | 1 | perchoir (vol) |
| fbear | Ours brun | épique | 3 | derrière un rocher/tronc |
| graywolf | Loup gris | épique | 2 | derrière les ronces |

**Notes** : `climb` pour le pic et l'écureuil ; terriers pour lapin, blaireau, taupe, mulot ; champignons = cachettes des petits mammifères.

---

### 4.3 Lac — `lac` (21 espèces)

**Ambiance** : eau douce tranquille, roselières, nénuphars, saules, lumière dorée du matin, reflets et rides à la surface.

**Plans** : berge et roseaux ; plan d'eau (nageurs) ; troncs/rochers sur la rive ; ciel et arbres en arrière-plan.

**Sous-éléments de décor**

- Arrière-plan : saules et aulnes, collines, roseaux lointains, ciel, reflets, brume d'eau.
- Occultants par rangée : roselières épaisses, joncs, nénuphars et fleurs de lotus, troncs flottants, souches, racines, rochers moussus, buissons de berge, hutte de castor en branchages.
- Premier plan : roseaux sombres dans les coins, nénuphars, libellules, rides circulaires, pollen.
- Eau : plan d'eau pour castor, loutre, canard, cygne, truite, perche, tortue peinte, grenouille.

**Animaux**

| id | Nom | Rareté | Plan | Cachette / mode |
|---|---|---|---|---|
| beaver | Castor | rare | 3 | hutte de branchages, nage |
| raccoon | Raton laveur | commun | 3 | souche au bord de l'eau |
| duck | Canard colvert | commun | 2 | nage dans les roseaux |
| pondfrog | Grenouille verte | commun | 3 | nénuphar (saut) |
| dragonfly | Libellule | commun | 2 | vol au-dessus de l'eau |
| damselfly | Demoiselle bleue | commun | 2 | vol, pose sur roseau |
| kingfisher | Martin-pêcheur | rare | 1 | perchoir branche (vol) |
| heron | Héron cendré | rare | 1 | roseaux (réutiliser SC.draw.heron) |
| paintedturtle | Tortue peinte | commun | 3 | rocher/nénuphar |
| deer | Biche | rare | 2 | lisière derrière les buissons |
| squirrel | Écureuil roux | commun | 2 | tronc/branche |
| perch | Perche | commun | eau | nage |
| trout | Truite | commun | eau | nage |
| stork | Cigogne blanche | rare | 1 | perchoir, vol |
| swan | Cygne | rare | 2 | nage |
| otter | Loutre | rare | 2 | glisse dans l'eau depuis la berge |
| woodpecker | Pic épeiche | commun | 1 | tronc |
| tawnyowl | Chouette hulotte | rare | 1 | perchoir |
| brownbear | Ours brun | épique | 3 | derrière un rocher, pêche au poisson |
| osprey | Balbuzard pêcheur | épique | 1 | vol, plonge vers l'eau |
| moose | Orignal | épique | 2 | roseaux, nage |

**Notes** : prévoir un mode `swim` pour les poissons/oiseaux d'eau et un mode `perch` pour les oiseaux ; le castor et la loutre entrent par l'eau.

---

### 4.4 Désert — `desert` (20 espèces)

**Ambiance** : dunes dorées, rochers rouges, ciel chaud dégradé (rose/ocre), ombres longues, sable porté par le vent.

**Plans** : dunes en vagues ; oasis/point d'eau discret ; rochers rouges et cactus en occultants ; sable et buissons secs.

**Sous-éléments de décor**

- Arrière-plan : dunes superposées, mesa et rochers rouges, soleil bas, poussière, vautours lointains, étoiles si variante nuit.
- Occultants par rangée : rochers rouges (kopjes), cactus saguaro, cactus orgue, opuntia/figuier de barbarie, cholla, cactus tonneau, buissons secs (brush), terriers (burrow) avec monticule de sable, dunes surélevées, crânes/os de décor, palmiers nains d'oasis.
- Premier plan : herbes sèches sombres dans les coins, sable soufflé, grains de sable, lézards furtifs.

**Animaux**

| id | Nom | Rareté | Plan | Cachette / mode |
|---|---|---|---|---|
| camel | Dromadaire | rare | 2 | derrière une dune/rocher |
| fennec | Fennec | commun | 3 | terrier |
| jerboa | Gerboise | commun | 3 | terrier, petits bonds |
| scorpion | Scorpion | commun | 3 | sous un rocher |
| tarantula | Mygale | commun | 3 | terrier |
| chameleon | Caméléon | commun | 3 | sur un buisson/cactus |
| scarab | Scarabée bousier | commun | 3 | roule sa boule de sable |
| uromastyx | Fouette-queue | commun | 2 | rocher |
| dtortoise | Tortue du désert | rare | 3 | terrier/buisson |
| hornedviper | Vipère à cornes | commun | 3 | dans le sable |
| sandgrouse | Ganga | commun | 1 | vol, perchoir rocher |
| roadrunner | Géocoucou | rare | 2 | course, buisson |
| coyote | Coyote | rare | 2 | derrière un rocher |
| falcon | Faucon lanier | rare | 1 | vol |
| rattlesnake | Serpent à sonnette | rare | 3 | rocher, hochet animé |
| gila | Monstre de Gila | rare | 3 | terrier/rocher |
| hedgehog | Hérisson du désert | rare | 3 | terrier |
| caracal | Caracal | épique | 2 | rocher rouge |
| oryx | Oryx | épique | 1 | dune lointaine |
| eagleowl | Grand-duc ascalaphe | épique | 1 | vol, perchoir rocher |

**Notes** : `burrow` pour les terriers (sortie verticale), `swim` non nécessaire sauf oasis optionnelle ; le faucon/grand-duc/ganga volent ; animation de vent sur le sable et les buissons.

---

### 4.5 Jungle — `jungle` (24 espèces)

**Ambiance** : forêt tropicale humide, canopée étagée, larges feuilles, lianes, rivière brassée, rayons lumineux et brume verte.

**Plans** : berge/fleuve et végétation basse ; canopée lointaine ; troncs et feuillage en occultants ; grands troncs et feuilles sombres au premier plan.

**Sous-éléments de décor**

- Arrière-plan : arbres géants, canopée en couches, montagnes brumeuses, chute d'eau lointaine, lianes suspendues, rayons de lumière (god rays), oiseaux lointains.
- Occultants par rangée : troncs massifs, racines en contreforts, lianes épaisses, grandes feuilles (bananier, monstera), fougères arborescentes, rochers moussus, souches moussues, bambous, buissons à baies/fleurs.
- Premier plan : grandes feuilles sombres et lianes dans les coins, orchidées/fleurs, lucioles, gouttes de rosée, feuilles qui tombent.
- Eau : fleuve/mare pour capybara, tapir, anaconda, rainette, tortue.

**Animaux**

| id | Nom | Rareté | Plan | Cachette / mode |
|---|---|---|---|---|
| monkey | Capucin | commun | 2 | sur un tronc/branche, saute |
| frog | Rainette aux yeux rouges | commun | 3 | sur une grande feuille |
| toucan | Toucan | commun | 1 | perchoir (vol) |
| capybara | Capybara | commun | 2 | berge, entre dans l'eau |
| hummingbird | Colibri | commun | 1 | vol stationnaire, fleurs |
| armadillo | Tatou | commun | 3 | terrier/tronc creux |
| macaw | Ara rouge | rare | 1 | perchoir (vol) |
| tapir | Tapir | rare | 3 | derrière les feuilles, nage |
| cockrock | Coq-de-roche orange | rare | 1 | perchoir rocher/branche |
| treeboa | Boa émeraude | rare | 2 | enroulé sur une branche |
| sloth | Paresseux | rare | 2 | suspendu à une liane/branche |
| gorilla | Gorille | épique | 3 | derrière un tronc/rocher |
| iguana | Iguane vert | commun | 2 | sur une branche/rocher |
| coati | Coati | commun | 3 | sous les feuilles |
| ocelot | Ocelot | rare | 2 | derrière les fougères |
| tamarin | Tamarin lion doré | commun | 2 | branche |
| dart | Dendrobate bleu | commun | 3 | sur une feuille/rocher |
| peccary | Pécari à collier | commun | 3 | derrière les racines |
| redfoot | Tortue charbonnière | commun | 3 | sol/feuilles |
| harpy | Aigle harpie | épique | 0 | vol, perchoir haut |
| macaw2 | Ara bleu | rare | 1 | perchoir (vol) |
| anaconda | Anaconda | épique | 3 | dans l'eau/berge |
| okapi | Okapi | rare | 2 | derrière les troncs |
| jaguar | Jaguar | épique | 3 | rocher/tronc, tapi dans l'ombre |

**Notes** : besoin de `climb`/`perch` (singes, paresseux, boas, oiseaux), `swim` (tapir, capybara, anaconda, tortue), `fly` (colibri, aras, toucan, harpie, coq-de-roche). Réutiliser les dessins d'oiseaux tropicaux entre scènes si pertinent.

---

### 4.6 Banquise — `banquise` (21 espèces)

**Ambiance** : blanc bleuté, ciel pâle, mer arctique sombre, glace cyan et turquoise, aurores boréales, neige légère.

**Plans** : banquise côtière, chenal d'eau libre, floes et icebergs, horizon glacé ; ours et phoques sur la glace, cétacés dans le chenal.

**Sous-éléments de décor**

- Arrière-plan : aurores boréales animées (voiles verts/roses), montagnes enneigées, icebergs tabulaires lointains, ciel étoilé, flocons.
- Occultants par rangée : blocs de glace, petites icebergs, arêtes de glace, congères, fissures/crevasses, plaques de glace surélevées, rochers couverts de neige, igloo de glace naturel (blocs empilés), trous de respiration (polynies).
- Premier plan : blocs de glace et stalactites sombres dans les coins, neige portée par le vent, embruns, flocons.
- Eau : chenal pour orque, narval, béluga, phoques, morse, ours polaire.

**Animaux**

| id | Nom | Rareté | Plan | Cachette / mode |
|---|---|---|---|---|
| penguin | Manchot empereur | rare | 2 | derrière un bloc de glace, marche |
| adelie | Manchot Adélie | commun | 3 | glisse sur le ventre |
| harpseal | Phoque du Groenland | commun | 2 | floe/trou de respiration |
| sealpup | Bébé phoque | commun | 3 | derrière un bloc de glace |
| arcticfox | Renard polaire | commun | 3 | derrière une congère |
| hare | Lièvre arctique | commun | 3 | bondit près des blocs |
| lemming | Lemming | commun | 3 | sous la neige/rochers |
| puffin | Macareux moine | commun | 1 | vol, falaise/glace |
| tern | Sterne arctique | commun | 1 | vol |
| walrus | Morse | rare | 2 | sur un floe, nage |
| muskox | Bœuf musqué | rare | 2 | derrière une congère |
| reindeer | Renne | rare | 2 | derrière un rocher enneigé |
| beluga | Béluga | rare | eau | nage dans le chenal |
| polarcub | Ourson polaire | commun | 3 | suit sa mère derrière un bloc |
| snowyowl | Harfang des neiges | rare | 1 | vol, perchoir bloc |
| arcticwolf | Loup arctique | rare | 2 | derrière une arête de glace |
| leopardseal | Phoque léopard | rare | 2 | floe, nage |
| ermine | Hermine | commun | 3 | sous les rochers |
| polarbear | Ours polaire | épique | 3 | grand bloc de glace |
| narwhal | Narval | épique | eau | chenal, corne animée |
| orca | Orque | épique | eau | chenal, aileron, saut |

**Notes** : `swim` pour les cétacés et phoques, `fly` pour macareux/sterne/harfang, `ground` pour manchots/morse/ours. Neige et aurores animées dans `backdrop`.

---

### 4.7 Océan — `ocean` (25 espèces)

**Ambiance** : eau turquoise en surface vers bleu profond, récif corallien coloré, sable clair, rayons de lumière sous-marins, bulles et caustiques.

**Plans** : colonne d'eau et récif ; 4 rangées de nage (`swim`) et un fond sableux avec coraux/rochers en occultants ; poissons et cétacés circulent entre les récifs.

**Sous-éléments de décor**

- Arrière-plan : surface et rayons lumineux, caustiques, bancs de petits poissons, silhouettes de récifs lointains, bulles.
- Occultants par rangée : rochers de récif, corail corne-de-cerf, corail cerveau, gorgones/éventails, kelp géant ondulant, éponges, anémones, arches de corail, herbes marines, sable.
- Premier plan : coraux et algues sombres dans les coins, bulles montantes, plancton lumineux, silhouettes de poissons.
- Fond : sable, étoiles de mer, coquillages, herbiers, cailloux.

**Animaux**

| id | Nom | Rareté | Plan | Cachette / mode |
|---|---|---|---|---|
| clown | Poisson-clown | commun | 2 | anémone, nage |
| tang | Chirurgien bleu | commun | 1 | nage en banc |
| crab | Crabe | commun | 3 | sous un rocher du fond |
| butterfly | Poisson-papillon | commun | 2 | nage |
| turtle | Tortue de mer | rare | 1 | nage lente |
| angel | Poisson-ange | commun | 2 | nage |
| starfish | Étoile de mer | commun | 3 | sur le sable/rocher |
| parrot | Poisson-perroquet | commun | 2 | nage |
| seahorse | Hippocampe | rare | 3 | kelp/herbier |
| octopus | Pieuvre | rare | 3 | rocher, change de couleur |
| puffer | Poisson-globe | commun | 2 | nage, gonfle si bruit ? |
| hermit | Bernard-l'ermite | commun | 3 | coquillage |
| jelly | Méduse | commun | 1 | flotte, pulsation |
| moray | Murène | rare | 3 | dans une anfractuosité de rocher |
| hammer | Requin-marteau | rare | 0 | nage |
| sawshark | Requin-scie | rare | 1 | nage |
| greatwhite | Grand requin blanc | épique | 0 | nage |
| manta | Raie manta | épique | 1 | glisse, ailes ondulantes |
| dolphin | Dauphin | rare | 0 | nage, sauts |
| manatee | Lamantin | rare | 2 | nage |
| swordfish | Espadon | rare | 1 | nage rapide |
| whaleshark | Requin-baleine | épique | 0 | nage, taches animées |
| whale | Baleine à bosse | épique | 0 | nage, souffle en surface |
| stingray | Raie pastenague | commun | 3 | rase le sable |
| shrimp | Crevette nettoyeuse | commun | 3 | sur un corail |

**Notes** : `aquatic = true`, `motion: 'swim'` ; pas de clip au sol ; les animaux du fond (crabe, étoile, bernard-l'ermite, crevette, murène, hippocampe) restent liés au récif/sable ; vitesse de nage propre à chaque animal ; `scene.noFlowers = true`.

---

### 4.8 Grandes profondeurs — `abysses` (21 espèces)

**Ambiance** : eau noire/bleu nuit, bioluminescence cyan, violette et rose, roches volcaniques, cheminées hydrothermales, particules marines, épave.

**Plans** : colonne d'eau profonde, 4 rangées de nage ; fond rocheux et cheminées en occultants ; aucune lumière solaire (sauf très faible en haut, hors cadre).

**Sous-éléments de décor**

- Arrière-plan : fond bleu nuit dégradé, nuages de plancton, lueurs bioluminescentes lointaines, silhouettes de falaises.
- Occultants par rangée : rochers volcaniques, cheminées hydrothermales avec panaches, falaises, anémones des profondeurs, coraux noirs, épave de navire (coque, mât, hublots), concrétions, squelette de baleine (whale fall).
- Premier plan : rochers noirs et coraux sombres dans les coins, plancton lumineux, bulles, méduses lointaines translucides.
- Lumière : halos `glow` par animal (cyan/rose/violet), pulsations, leurres des baudroies.

**Animaux**

| id | Nom | Rareté | Plan | Cachette / mode |
|---|---|---|---|---|
| angler | Baudroie abyssale | rare | 2 | rocher, leurre lumineux animé |
| viperfish | Poisson-vipère | rare | 1 | nage |
| fangtooth | Poisson-ogre | rare | 2 | nage |
| hatchetfish | Poisson-hachette | commun | 1 | nage, lueur ventrale |
| lanternfish | Poisson-lanterne | commun | 0 | banc lumineux |
| gulper | Grandgousier | rare | 2 | nage, bouche béante |
| dumbo | Poulpe Dumbo | rare | 3 | rocher, oreilles qui battent |
| vampiresquid | Vampire des abysses | rare | 1 | nage, manteau ondulant |
| combjelly | Cténophore | commun | 1 | iridescence, nage |
| atolla | Méduse Atolla | commun | 2 | pulsation + anneau lumineux |
| isopod | Isopode géant | commun | 3 | fond, rampe |
| seapig | Cochon de mer | commun | 3 | fond, translucide |
| barreleye | Poisson à tête transparente | rare | 1 | nage, tête vitrée |
| yeticrab | Crabe yéti | commun | 3 | cheminée |
| blobfish | Blobfish | commun | 3 | fond, flasque |
| frilledshark | Requin-lézard | épique | 1 | nage, branchies ondulantes |
| oarfish | Régalec | épique | 0 | long serpentin ondulant |
| chimaera | Chimère | rare | 1 | nage |
| giantsquid | Calmar géant | épique | 0 | apparaît tard, tentacules |
| goblinshark | Requin-lutin | épique | 1 | nage, museau prolongé |
| spermwhale | Cachalot | épique | 0 | grand, nage lente |

**Notes** : `dark = true` ; halo lumineux et pulsation ; ordre d'apparition : petits poissons lumineux d'abord, grands prédateurs rares/épiques ensuite. Attention au contraste de l'interface (HUD clair sur fond sombre conservé).

---

### 4.9 Noël — `noel` (21 visiteurs)

**Référence** : informations factuelles du site de référence (https://shhclass.com/fr/) — village sous la neige le soir, grand sapin décoré, maison en pain d'épices, traîneau, bonhomme de neige ; 21 visiteurs dont Renne, Rouge-gorge, Chiot, Lutin ; le Père Noël, l'Ours polaire et le Loup arctique sont les visiteurs épiques. Tous les dessins, textes et animations restent originaux.

**Ambiance** : soir de fête sous la neige, ciel étoilé bleu nuit, lumières chaudes aux fenêtres, guirlandes et boules colorées, neige douce qui tombe, clochettes très discrètes. `scene.night = true` (nuit forcée, ambiance féerique et non sombre).

**Plans** : sol enneigé du village ; sapin, maisons et collines en arrière-plan ; congères, cadeaux, traîneau, bonhomme de neige et sapins en occultants ; premier plan givré.

**Sous-éléments de décor**

- Arrière-plan : grand sapin décoré (guirlandes, boules, étoile, lumières qui scintillent), maisons aux toits enneigés et fenêtres jaunes, maison en pain d'épices avec bonbons colorés, cheminées avec fumée douce, collines de neige, étoiles, flocons.
- Occultants par rangée : congères, petits sapins enneigés, paquets cadeaux, traîneau, bonhomme de neige, barrières en bois, sacs de jouets, poteaux de guirlandes, bancs de neige, buissons givrés.
- Premier plan : branches de sapin givrées dans les coins, paquets cadeaux, lanterne chaude, flocons et paillettes de neige, petite neige portée par le vent.
- Interactif : traîneau (Père Noël, lutins, rennes), cheminée, grand sapin, atelier de jouets.
- Moteur / rendu : `particles: [snow, motes dorés, fireflies]`, `night = true`, halos chauds (`glow`) sur les fenêtres, lanternes et le traîneau ; preset d'ambiance `noel` (vent froid doux + clochettes légères) présent dans `ambience.js`.

**Visiteurs**

| id | Nom | Rareté | Plan | Cachette / mode |
|---|---|---|---|---|
| xreindeer | Renne | rare | 2 | traîneau / derrière une congère, marche |
| xrobin | Rouge-gorge | commun | 1 | perchoir buisson ou branche de sapin (vol) |
| bullfinch | Bouvreuil | commun | 1 | haie enneigée, perchoir (vol) |
| bluetit | Mésange bleue | commun | 1 | mangeoire / poteau, vol |
| xsquirrel | Écureuil | commun | 2 | souche ou tronc enneigé, bondit |
| xhare | Lièvre variable | commun | 3 | derrière une congère, bonds |
| xfox | Renard polaire | rare | 2 | derrière un banc de neige |
| xermine | Hermine | commun | 3 | sous les rochers / congères, furtive |
| xpenguin | Manchot | commun | 3 | glisse sur la neige depuis un bloc |
| puppy | Chiot | commun | 3 | niche / paquet cadeau, remue la queue |
| gingerman | Bonhomme en pain d'épices | commun | 3 | devant la maison en pain d'épices, petits sauts |
| elf | Lutin | commun | 2 | derrière les cadeaux / l'atelier, sautille |
| melchior | Melchior | rare | 1 | en route près du village, perchoir ? (marche) |
| gaspard | Gaspard | rare | 2 | en route derrière les sapins |
| balthazar | Balthazar | rare | 2 | en route derrière les congères |
| santa | Père Noël | épique | 2 | traîneau / cheminée, salue de la main |
| xowl | Harfang des neiges | rare | 1 | vol, perchoir sur le sapin ou une branche |
| xmoose | Élan | rare | 2 | derrière les grands sapins |
| xlynx | Lynx | rare | 2 | rocher enneigé |
| xpolarbear | Ours polaire | épique | 3 | grand bloc de neige / congère |
| xwolf | Loup arctique | épique | 2 | derrière une congère, observe |

**Notes** : le Renne et le Père Noël peuvent former une petite scène finale (traîneau qui traverse le ciel quand tous les visiteurs sont sortis) ; éviter tout contenu religieux autre que les personnages folkloriques cités ; neige, lumières et cadeaux doivent rester doux et lisibles sur fond sombre.

---

### 4.10 Halloween — `halloween` (21 créatures gentilles — proposition)

**Proposition originale** (absent du site de référence) : un décor d'Halloween **festif et malicieux, jamais effrayant** pour les 2–10 ans. Les animaux sont remplacés par des créatures et des monstres **souriants et timides** : pas de sang, pas de crocs réalistes, pas de cris, pas de sauts surprise ; des formes rondes, des couleurs chaudes (orange, violet, citrouille, menthe) et des expressions joyeuses. Les créatures sortent de leur cachette comme les animaux quand l'ambiance est calme.

**Ambiance** : crépuscule d'automne violet et indigo, lune ronde orangée, fenêtres chaleureuses du manoir, citrouilles souriantes, lanternes suspendues, feuilles mortes qui volent, brume douce et feu follet.

**Plans** : chemin et cour devant un manoir rigolo ; arbres tordus et collines en arrière-plan ; citrouilles, bottes de foin, barrières tordues, tombes rigolotes et chaudron en occultants ; premier plan avec branches, feuilles et citrouilles.

**Sous-éléments de décor**

- Arrière-plan : ciel dégradé violet/indigo, étoiles, lune orangée (avec un léger sourire ou de simples cratères), manoir en silhouette aux fenêtres jaunes et cheminée qui fume, arbres tordus aux branches en spirale, chauves-souris souriantes en vol lointain, collines et brume.
- Occultants par rangée : citrouilles sculptées souriantes (jack-o'-lantern), bottes de foin, barrières en bois tordu, tombes rigolotes aux épitaphes douces (« Ci-gît Grelon, il adorait les bonbons »), tronc creux, buissons de ronces, chaudron, caisses de citrouilles, épouvantail, piliers de pierre moussue.
- Premier plan : branches sombres et feuilles d'automne dans les coins, citrouilles souriantes, toiles d'araignées avec petites araignées rigolotes, lanternes chaudes, feu follet, brume basse.
- Interactif : chaudron qui fait des bulles colorées, vieux chêne creux, balai de sorcière, épouvantail, manoir.
- Moteur / rendu : `night = true`, `particles: [leaves, embers, fireflies]` (feuilles mortes, braises/lanternes, feux follets), `glow` orange/jaune sur citrouilles et fenêtres, violet doux sur le manoir ; preset d'ambiance `halloween` (vent d'automne doux, grésillements de bougie, hululement très feutré) présent dans `ambience.js`. Le libellé `scene.castLabel = 'créatures'` / `scene.castOne = 'créature'` est géré par le moteur pour le HUD et l'album (« Créatures rencontrées »), et le mode `float` (flottement vertical lent) est disponible pour les fantômes et le feu follet.

**Créatures (à la place des animaux)**

| id | Nom | Rareté | Plan | Cachette / mode |
|---|---|---|---|---|
| pumpkin | Citrouille souriante | commun | 3 | derrière les citrouilles, roule doucement |
| bat | Chauve-souris | commun | 1 | vol/perchoir sur une branche |
| blackcat | Chat noir | commun | 3 | derrière un buisson / sur la barrière |
| spider | Araignée rigolote | commun | 2 | sur sa toile dans un coin (climb) |
| ghost | Fantôme timide | commun | 2 | flotte derrière un arbre ou un rideau (float) |
| witch | Petite sorcière | commun | 3 | derrière le chaudron, remue une cuillère |
| owl | Hibou | commun | 1 | perchoir sur un arbre tordu (fly) |
| toad | Crapaud | commun | 3 | sous un rocher / un champignon |
| crow | Corbeau | commun | 1 | vol, perchoir sur l'épouvantail |
| zombie | Zombie rigolo | commun | 3 | derrière une pierre, salue de la main |
| mummy | Momie farceuse | rare | 2 | derrière un pilier, bandelettes qui ondulent |
| skeleton | Squelette dansant | rare | 2 | sort de derrière une souche (burrow/ground), danse |
| werewolf | Loup-garou tout doux | rare | 2 | derrière les ronces, queue qui remue |
| vampire | Petit vampire poli | rare | 2 | derrière un arbre, cape et sourire |
| scarecrow | Épouvantail farceur | rare | 2 | dans le champ, bras qui saluent |
| gargoyle | Gargouille souriante | rare | 2 | sur un pilier de pierre (climb) |
| broomwitch | Sorcière sur son balai | rare | 1 | vol, perchoir sur le toit du manoir |
| wisp | Feu follet | rare | 1 | flotte au-dessus du chemin (float, glow) |
| bigghost | Le Grand Fantôme | épique | 2 | flotte devant le manoir, protecteur et souriant (glow doux) |
| pumpkinqueen | La Reine des Citrouilles | épique | 3 | trône de citrouilles, couronne et lanterne |
| candywizard | Le Sorcier des Bonbons | épique | 2 | derrière le chaudron, distribue des sucreries |

**Notes** : appliquer la même mécanique de cachettes et de retour au calme que pour les animaux ; remplacer les sons inquiétants par des notes de xylophone, clochettes et bulles de chaudron ; vérifier que chaque créature reste lisible et souriante, sans dents pointues exagérées ni obscurité totale.

---

### 4.11 Maison — `maison` (15 espèces, proposition originale)

**Ambiance** : maison de campagne et jardin enchanté au crépuscule (ambiance fixe, sans bascule jour/nuit) : fenêtres chaudes, toit de tuiles, cheminée avec volutes, vieux pommier, mur de pierre, buissons, haie, lanterne, gouttes de rosée et lucioles.

**Plans** : jardin/clôture et maison en arrière-plan ; 4 rangées classiques avec occultants ; zone de vol autour de la cheminée et du pommier.

**Sous-éléments de décor**

- Arrière-plan : maison à colombages, toit, cheminée, grange, pommier, collines, ciel rose/bleu nuit étoilé, nuages, brume basse.
- Occultants par rangée : haie, buissons, muret de pierre, souche creuse, puits, lanterne, clôture, bottes de foin, champignons, grandes herbes.
- Premier plan : herbes hautes sombres, feuilles mortes, lucioles, braises de cheminée, plumes.
- Interactif : cheminée et pommier comme perchoirs (`perchSpots`), buisson et souche comme cachettes.

**Animaux**

| id | Nom | Rareté | Plan | Cachette / mode |
|---|---|---|---|---|
| loir | Loir | commun | 2 | tronc creux / souche, petits bonds |
| furet | Furet | commun | 3 | terrier ou tas de bois, `burrow` |
| herisson | Hérisson | commun | 3 | buisson, marche |
| crapaud | Crapaud | commun | 3 | pierre / bord de mare |
| grillon | Grillon | commun | 2 | hautes herbes, petits sauts |
| papillonnuit | Papillon de nuit | commun | 1 | vol autour de la lanterne, `fly` |
| chauvesouris | Chauve-souris | commun | 0 | vol depuis le grenier/toit, `fly` |
| chatnoir | Chat noir | commun | 2 | muret, se promène |
| corbeau | Corbeau | rare | 1 | perchoir pommier/cheminée, `fly` |
| salamandre | Salamandre de feu | rare | 3 | souche, `glow` braise |
| feufollet | Feu follet | rare | 1 | flottement, `float`, `glow` |
| petitfantome | Petit fantôme | rare | 1 | flotte devant la maison, `float`, `glow` doux |
| dragoncheminee | Dragon des cheminées | rare | 1 | vol depuis la cheminée, `fly`, braises |
| lapinmagicien | Lapin magicien | épique | 2 | boîte à chapeau sur la terrasse, étincelles |
| hibou | Hibou savant | épique | 1 | perché sur le toit, `fly` + `perchSpots`, lunettes et chapeau de savant |

**Notes** : réutiliser si pertinent les dessins existants (chat, hérisson, corbeaux/oiseaux) ou créer des variantes originales ; particules `fireflies` + `embers` ; halos `glow` pour fantôme, feu follet, salamandre, hibou ; aucun contenu graphique repris de la référence.

---

### 4.12 Préhistoire — `prehistoire` (24 espèces, proposition originale)

**Ambiance** : vallée préhistorique au lever du jour : volcan lointain fumant, fougères géantes, prêles, cycas, rochers gravés d'ammonites, mare chaude, ciel ocre et rosé, braises et cendres portées par le vent.

**Plans** : plaine et mare ; 4 rangées classiques + zone de vol pour ptérosaures ; zone d'eau pour reptiles marins.

**Sous-éléments de décor**

- Arrière-plan : volcan avec panache, montagnes, fougères arborescentes, ptérosaures lointains, soleil rougeoyant, étoiles en nuit.
- Occultants par rangée : rochers à spirale (ammonite/pétroglyphe), troncs fossiles, fougères géantes, cycas, souches, blocs basaltiques, nids/œufs, hautes prêles, buissons primitifs.
- Premier plan : grandes fougères sombres, braises/étincelles volcaniques, spores, feuilles.
- Eau : mare chaude ou lagon pour plésiosaure, ichtyosaure, spinosaure, mégalodon, archélon.

**Animaux**

| id | Nom | Rareté | Plan | Cachette / mode |
|---|---|---|---|---|
| compsognathus | Compsognathus | commun | 3 | fourrés, course |
| velociraptor | Vélociraptor | commun | 3 | rochers/herbes, course |
| microraptor | Microraptor | commun | 1 | vol plané/perchoir, `fly` |
| protoceratops | Protocératops | commun | 3 | fougères, terrier |
| dryosaurus | Dryosaure | commun | 2 | clairière, course |
| gallimimus | Gallimimus | commun | 2 | plaine, course |
| pteranodon | Ptéranodon | commun | 1 | vol, perchoir rocher, `fly` |
| dimorphodon | Dimorphodon | commun | 1 | vol bas, `fly` |
| rhamphorhynchus | Rhamphorhynchus | commun | 1 | vol au-dessus de l'eau, `fly` |
| meganeura | Meganeura | commun | 2 | libellule géante, `fly` |
| ichthyosaur | Ichtyosaure | commun | eau | nage, `swim` |
| archelon | Archélon | commun | eau | tortue marine géante, `swim` |
| archaeopteryx | Archéoptéryx | commun | 1 | vol court, `fly` |
| triceratops | Tricératops | rare | 2 | clairière, marche lourde |
| stegosaurus | Stégosaure | rare | 2 | fougères, marche |
| parasaurolophus | Parasaurolophus | rare | 2 | mare, marche |
| ankylosaurus | Ankylosaure | rare | 3 | rochers, marche |
| plesiosaurus | Plésiosaure | rare | eau | nage, cou hors de l'eau |
| quetzalcoatlus | Quetzalcoatlus | rare | 0 | grand vol plané, `fly` |
| mammouth | Mammouth laineux | rare | 2 | steppe/rochers, marche |
| trex | T-Rex | épique | 3 | grande fougère/rocher, rugit |
| brachiosaurus | Brachiosaure | épique | 1 | grands arbres, broute en hauteur |
| spinosaurus | Spinosaure | épique | eau | pêche dans la mare, `swim` |
| megalodon | Mégalodon | épique | eau | aileron et passage dans le lagon |

**Notes** : `fly` pour ptérosaures, microraptor, archéoptéryx, meganeura ; `swim` pour ichtyosaure, archélon, plésiosaure, spinosaure, mégalodon ; dinosaures terrestres en `ground`. Le `bébé T-Rex` et `l'œuf de dinosaure` peuvent être des éléments d'accompagnement animés (non comptés dans le cast). Dessin le plus lourd du plan : prévoir 2–3 sessions.

---

### 4.13 Montagne — `montagne` (18 espèces, proposition originale)

**Ambiance** : alpage d'altitude au petit matin : pics enneigés, falaises de granite, sapins et mélèzes, prairie alpine fleurie, torrent, névés ; lumière dorée, nuages accrochés aux sommets, flocons en altitude.

**Plans** : prairie alpine, éboulis et falaises ; torrent ; 4 rangées classiques + zone de vol pour rapaces.

**Sous-éléments de décor**

- Arrière-plan : pics enneigés, falaises de granite, sapins/mélèzes, nuages, aigles lointains, neige en altitude.
- Occultants par rangée : gros rochers, éboulis, blocs erratiques, troncs, mélèzes, souches, buissons de rhododendrons, murets de pierre, congères, touffes d'herbe alpine, fleurs de montagne.
- Premier plan : rochers sombres, herbes alpines, flocons, éclaboussures du torrent.
- Eau : torrent pour la bergeronnette et les animaux d'eau (facultatif).

**Animaux**

| id | Nom | Rareté | Plan | Cachette / mode |
|---|---|---|---|---|
| marmotte | Marmotte | commun | 3 | terrier, `burrow`, sentinelle |
| chamois | Chamois | commun | 2 | rocher, `climb`/marche |
| pika | Pika | commun | 3 | terrier dans l'éboulis, `burrow` |
| lagopede | Lagopède alpin | commun | 1 | sol et vol court, `fly` |
| choucas | Choucas des tours | commun | 1 | vol/perchoir rocher, `fly` |
| crave | Crave à bec rouge | commun | 1 | vol/perchoir, `fly` |
| hermine | Hermine | commun | 3 | rochers, course |
| lievre | Lièvre variable | commun | 3 | prairie, bonds |
| bergeronnette | Bergeronnette des ruisseaux | commun | 3 | bord du torrent, petits vols |
| bouquetin | Bouquetin | rare | 1 | falaises, `climb` |
| tetras | Tétras lyre | rare | 2 | clairière, parade |
| lynx | Lynx boréal | rare | 2 | rochers, discret, `climb` |
| vautour | Vautour fauve | rare | 0 | vol plané, `fly`/`soar` |
| gypaete | Gypaète barbu | rare | 0 | vol plané, `fly`/`soar` |
| mouflon | Mouflon | rare | 2 | éboulis, marche |
| aigle | Aigle royal | épique | 0 | grand vol, perchoir, `fly` |
| ours | Ours brun | épique | 3 | rochers, marche lourde |
| loup | Loup gris | épique | 2 | crêtes, marche |

**Notes** : `climb` pour bouquetin, chamois, lynx ; `fly` pour rapaces, choucas, crave, lagopède ; `burrow` pour marmotte et pika ; particules `snow` + `motes` ; ambiance sonore montagne à prévoir dans `js/ambience.js`. Réutiliser les dessins ours/loup de la Forêt avec une variante d'échelle ou de posture si besoin.

---

### 4.14 Imaginaire — `imaginaire` (17 espèces, proposition originale)

**Ambiance** : monde onirique au-dessus des nuages : îles flottantes, forêt de cristal, arcs-en-ciel, aurores pastel, poussière d'étoiles, lacs de nuages ; palette lavande, rose et turquoise ; lumière douce et scintillante.

**Plans** : îles et nuages en arrière-plan ; 4 rangées portées par des nuages/plateformes ; zone de vol libre.

**Sous-éléments de décor**

- Arrière-plan : îles flottantes, cascades de nuages, constellations, aurores pastel, cristaux lointains, poussière d'étoiles.
- Occultants par rangée : nuages sculptés, arbres à fruits lumineux, champignons géants, cristaux, rochers de nuage, buissons de fleurs féeriques, nuages bas.
- Premier plan : nuages doux, cristaux scintillants, pétales, étoiles filantes.
- Interactif : `perchSpots` sur les cristaux et branches de nuage.

**Animaux**

| id | Nom | Rareté | Plan | Cachette / mode |
|---|---|---|---|---|
| papillonlune | Papillon-lune | commun | 1 | vol, `fly` + `glow` |
| escargotcristal | Escargot de cristal | commun | 3 | rocher de nuage, `glow` |
| chatnuage | Chat-nuage | commun | 2 | flottement doux, `float` |
| champignon | Petit champignon | commun | 3 | sous les feuilles, `glow` |
| poissonbulle | Poisson-bulle | commun | 1 | flotte dans les airs, `float` |
| herissonetoile | Hérisson-étoile | commun | 3 | buisson, `glow` |
| lapinlune | Lapin-lune | commun | 2 | clairière de nuages |
| luciolefee | Luciole-fée | commun | 1 | vol, `fly`, `glow` |
| griffon | Griffon | rare | 1 | vol/perchoir, `fly` |
| pegasus | Pégase | rare | 0 | vol, `fly` |
| kitsune | Renard-mystère | rare | 2 | rochers, queues lumineuses, `glow` |
| dragoncristal | Dragon de cristal | rare | 1 | vol, `fly`, `glow` |
| dragonfloral | Dragon floral | rare | 2 | vol au-dessus des fleurs, `fly` |
| licorne | Licorne | épique | 2 | clairière, `glow` |
| granddragon | Grand dragon céleste | épique | 0 | grand vol, `fly` |
| baleinecieux | Baleine des cieux | épique | 0 | flottement lent, `float`/`fly` |
| phenix | Phénix | épique | 0 | vol haut, `fly`/`soar`, traînée lumineuse |

**Notes** : `fly` pour la majorité des créatures volantes, `float` pour chat-nuage, poisson-bulle, baleine des cieux ; halos `glow`, particules `petals`/`motes` ; prévoir un preset d'ambiance « imaginaire » ; bascule jour/nuit possible (jour pastel / nuit féerique).

---

### 4.15 Microcosmos — `microcosmos` (15 espèces, proposition originale)

**Ambiance** : le jardin vu à hauteur d'insecte : brins d'herbe géants, fleurs, feuilles, gouttes de rosée, mousse, cailloux, fourmilière, toile d'araignée ; lumière rasante du matin, bokeh, pollen flottant.

**Plans** : sol macro (terre, feuilles, mousse) et tiges/fleurs verticales ; 4 rangées classiques avec occultants végétaux ; zone de vol basse.

**Sous-éléments de décor**

- Arrière-plan : flou de jardin (bokeh), grandes tiges, fleurs lointaines, lumière rasante, pollen.
- Occultants par rangée : grandes feuilles, graminées, pâquerettes, trèfles, champignons, mousse, galets, brindilles, gouttes de rosée, graines de pissenlit.
- Premier plan : herbes floues sombres, gouttes de rosée, pétales, pollen.
- Interactif : tiges et fleurs comme perchoirs (`perchSpots`), galets/feuilles comme cachettes.

**Animaux**

| id | Nom | Rareté | Plan | Cachette / mode |
|---|---|---|---|---|
| coccinelle | Coccinelle | commun | 3 | feuille, petits vols, `fly` |
| fourmi | Fourmi | commun | 3 | sol/tige, rampement |
| abeille | Abeille | commun | 2 | fleurs, `fly` |
| chenille | Chenille | commun | 3 | tige/feuille, rampement lent |
| escargot | Escargot | commun | 3 | feuille/galet, rampement |
| cloporte | Cloporte | commun | 3 | pierre/mousse, sol |
| sauterelle | Sauterelle | commun | 2 | herbes, sauts |
| luciole | Luciole | commun | 1 | vol, `fly`, `glow` |
| mante | Mante religieuse | rare | 2 | tige, `climb` |
| lucane | Lucane cerf-volant | rare | 2 | tronc/souche, `climb` |
| machaon | Machaon | rare | 1 | vol, `fly` |
| libellule | Libellule | rare | 1 | vol, `fly` |
| bourdon | Bourdon | rare | 2 | vol, `fly` |
| herisson | Hérisson du jardin | épique | 3 | traverse lentement le sol |
| rougegorge | Rouge-gorge | épique | 1 | perchoir brin/feuille, `fly` |

**Notes** : échelle macro (objets géants par rapport aux bêtes) ; `fly` pour coccinelle, abeille, luciole, machaon, libellule, bourdon ; `climb` pour mante et lucane ; rampement au sol pour fourmi, chenille, escargot, cloporte ; particules `motes`/pollen et rosée ; ambiance sonore jardin à prévoir. Peut réutiliser les dessins hérisson/rouge-gorge existants en variante macro.

---

## 5. Ordre de livraison proposé

| Étape | Contenu | Dépendances moteur | Session estimée | État |
|---|---|---|---|---|
| 0 | Évolutions moteur P0 (rythme auto, `motion`, cachettes) + tests | — | 1 | ✅ fait |
| 1 | Ferme (19) | P0 | 1–2 | ✅ fait |
| 2 | Forêt (20) | `burrow`, `climb` | 1–2 | ✅ fait |
| 3 | Lac (21) | `swim` eau douce, perchoirs | 1–2 | ✅ fait |
| 4 | Désert (20) | `burrow` | 1–2 | ✅ fait |
| 5 | Jungle (24) | `climb`, `perch`, `swim` | 2 | ✅ fait |
| 6 | Banquise (21) | aurores, neige, `swim` | 2 | ✅ fait |
| 7 | Océan (25) | `aquatic`, récifs, bulles | 2 | ✅ fait |
| 8 | Grandes profondeurs (`abysses`, 21) | `dark`, `glow` | 2 | ✅ fait |
| 9 | Finitions transverses (sons procéduraux, fiche « où le voir », équilibrage) | P2 | 1–2 | ✅ fait (moteur, contenus existants) |
| 10 | Noël (21 visiteurs) | neige, lumières, ambiance `noel` | 2 | ✅ fait |
| 11 | Halloween (21 créatures) | `night`, `glow`, particules, ambiance `halloween` | 2 | ✅ fait |

Chaque étape se termine par : `node --check` sur tous les JS, test headless Edge (accueil, sélection du décor, partie en bruit simulé jusqu'à 100 % de l'album, fuite au bruit, album, mobile 390×844, zéro erreur console), puis commit. Pendant l'alignement moteur (branche `brunothesatellite/analyse-moteur`), les décors restent sur `main` sans modifier le cœur `js/app.js`/`js/core.js` au-delà des ajouts de scripts et de `plannedScenes`.

---

## 6. Compléments à prévoir pour la Savane (20 → 31 espèces)

Éléments de décor déjà présents : baobab, termitière (mound), buisson, herbe, roseaux, rochers, point d'eau, oiseaux, parallaxe 4 plans, cachettes `hideX`. À ajouter : **tronc creux (hollow log)**, fleurs/champs de graminées, vautours en vol lointain, et 12 espèces supplémentaires :

| id | Nom | Rareté | Piste de placement |
|---|---|---|---|
| weaver | Tisserin | commun | nid suspendu sur une acacia |
| flamingo | Flamant rose | commun | point d'eau |
| hornbill | Calao à bec rouge | commun | perchoir arbre |
| porcupine | Porc-épic | commun | terrier/tronc creux |
| chimp | Chimpanzé | rare | rocher/tronc |
| tortoise | Tortue léopard | commun | sous un buisson |
| marabou | Marabout | rare | grande herbe/rocher |
| eagle | Aigle pêcheur | rare | vol, perchoir arbre |
| secretary | Serpentaire | rare | hautes herbes |
| crane | Grue couronnée | rare | prairie, danse |
| pangolin | Pangolin | épique | terrier/tronc creux, discret |
| bandedmongoose | Mangouste rayée | commun | terrier |

Mettre à jour les seuils via le rythme automatique (31 animaux → ~10 s chacun, partie complète ~5 min).

---

## 7. Checklist de validation par décor

- [ ] Miniature du décor visible dans le sélecteur de l'accueil (rendu `backdrop` + `foreground`).
- [ ] 4 rangées et parallaxe (souris + dérive) sans déchirure aux bords.
- [ ] Gros éléments de décor lisibles, alignés sur les `hideX` des animaux.
- [ ] Sortie de derrière le décor + retour à la cachette quand le bruit dépasse la limite.
- [ ] Toutes les espèces débloquables (album 100 %), seuils étalés régulièrement.
- [ ] Mode `motion` adapté (nage, vol, terrier, grimper) et animations de repos.
- [ ] Aucun chevauchement gênant des visages au repos (≥ 20 px de marge).
- [ ] HUD, barre, réglages et fiches lisibles sur fond clair et sombre.
- [ ] Test mobile 390×844 et desktop 1280×800 ; aucune erreur console.
- [ ] Textes et dessins originaux (aucun asset repris du site de référence).

---

## 8. Conventions de commit

- `Decor <nom> : scene, decor et N animaux` (code + liste d'animaux + scripts).
- `Decor <nom> : equilibrage et tests`.
- `Moteur : <evolution>` pour les changements transverses.
