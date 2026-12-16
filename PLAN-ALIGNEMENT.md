# Plan d'alignement de Sono‑animaux sur les règles de ShhClass

> Document de travail — aucun code modifié.
> Références : `ANALYSE-MOTEUR.md` (règles mesurées chez ShhClass) et `PLAN-DECORS.md` (décors et évolutions de rendu).
> Date : 15/12/2026.
> **État au 15/12/2026** : lots A (mesure/plancher/seuils), B (bucket/patience/après-bruit), C (horloge/stades/rareté/plafond), D (album/fiches/bilan/aide micro/confort) et E (cachettes multiples, micro‑scènes muettes, finale de décor, particules pollen/sparkles) implémentés dans `js/app.js`, `js/core.js`, `js/draw.js`, `js/scenes/noel/scene.js`, `index.html`, `styles.css` sur la branche `brunothesatellite/analyse-moteur`. Décors restants à suivre sur `main`.

---

## 0. Principes directeurs

1. **Reprendre les règles et les idées, jamais le code, les dessins ni les textes** de ShhClass (bundle protégé).
2. **Conserver les forces de Sono‑animaux** :
   - sonomètre USB (WebHID/WebUSB) ;
   - durée illimitée ;
   - réglage de vitesse Doux / Normal / Rapide ;
   - album permanent par défaut ;
   - bruit simulé et fallback micro ;
   - 11 décors déjà livrés sur `main` au 15/12/2026 : Savane 32, Ferme 19, Forêt 20, Lac 21, Désert 20, Jungle 24, Noël 21, Halloween 21, Banquise 21, Océan 25, Abysses 21 = 245 animaux (voir `PLAN-DECORS.md` §5 pour l'état à jour).
3. **Migration douce** de `localStorage` (`sono-animaux.v1` → v2) : album, meilleur temps, réglages existants conservés.
4. **Chaque lot est validé** par des tests numériques (formules) + une recette headless Edge (accueil, décors, partie en bruit simulé, bruit, album, mobile 390×844, zéro erreur console).

---

## 1. Décisions produit à valider avant de coder

| # | Décision | Recommandation |
|---|---|---|
| D1 | Échelle interne du bruit | Passer en **0..1** avec la formule `n = clamp((dB − plancher − 3) / 50, 0, 1)` (comme la référence). |
| D2 | Libellés des 4 préréglages | **Silence / Chuchotement / Petite voix / Discussion** = 0,14 / 0,30 / 0,50 / 0,72 ; garder les anciens libellés seulement si on les affiche avec leur équivalent dB. |
| D3 | Perte des rencontres au bruit | **Non par défaut** (album permanent). Option à tester plus tard, limitée aux nouvelles découvertes de la session. |
| D4 | Comportement « Après un bruit » | Proposer un réglage **Strict / Groupes / Tous**, avec **Strict par défaut** (comme la version publique actuelle de ShhClass) ou **Groupes par défaut** si on veut rester plus doux avec les petits. À trancher. |
| D5 | Durée illimitée et 2 min | Pour l'illimité, prendre une horizon de référence **10 min** (`D_ref = 10`). Pour éviter une cadence frénétique en 2 min, plancher de cadence `D_pace = max(durée_min, 5)` (2 min → cadence d'une partie de 5 min), tandis que la `phase` de rareté reste calculée sur la durée réelle de la partie (ou 10 min en illimité) pour que rares/épiques puissent apparaître aussi en 2 min. |
| D6 | Id du décor « Grandes profondeurs » | `PLAN-DECORS.md` utilise `abysses`, `SC.plannedScenes` utilise `profondeur` : **unifier sur `abysses`**. |
| D7 | Ambiance de `maison` | **Fixe crépusculaire** (pas de bascule jour/nuit), comme dans la référence. |
| D8 | Taille du cast `prehistoire` | **24 espèces** dans le plan (au lieu de 27 dans la référence) ; `bébé T-Rex` et `œuf` peuvent être des éléments d'accompagnement plutôt que des espèces comptées. |

---

## 2. Lots moteur

### Lot A — Mesure du volume, plancher, seuils (P0)

**Objectif** : des seuils lisibles et cohérents en dB réel, indépendants de l'échelle interne.

| Élément | Cible |
|---|---|
| Micro | `fftSize = 1024`, RMS → dBFS, `echoCancellation/noiseSuppression/autoGainControl = false` (déjà le cas). |
| Plancher `floor` | Premier échantillon valide = plancher ; **descente immédiate** si le niveau baisse ; **remontée +0,15 dB/s sous la limite** et **+0,01 dB/s au-dessus**. Sonomètre USB (250 ms) traité de la même façon, avec `dt` réel. |
| Normalisation | `niveau = clamp((dB − floor − 3) / 50, 0, 1)` ; barre 0..1. |
| Lissage | Montée `k = 1 − exp(−10·dt)` (τ ≈ 0,10 s) ; descente `k = 1 − exp(−3·dt)` (τ ≈ 0,33 s). |
| Limites | Silence 0,14 ; Chuchotement 0,30 ; Petite voix 0,50 ; Discussion 0,72 ; curseur libre 0,04–0,96. Équivalents : ≈ +10 / +18 / +28 / +39 dB (libre +5 à +51). |
| Recalibrage | Bouton « Remesurer le silence de la pièce » : `floor = null` + message d'écoute. |
| Migration | Ancien réglage 0..100 → dB équivalent `(old − 6) / 2,6` → nouvelle limite `clamp((dB − 3) / 50, 0,04, 0,96)` ; les 4 anciens boutons sont remappés vers les nouveaux préréglages. |

**Critères d'acceptation**
- Un bruit de +10 dB au-dessus du plancher franchit tout juste Silence.
- Une dérive lente de ventilation (+5 dB en 2 min) est absorbée par le plancher.
- Micro et sonomètre USB donnent le même comportement à niveau égal.
- Anciens réglages migrés sans régression perceptible.

### Lot B — Bucket de patience et disparition au bruit (P0)

**Objectif** : remplacer la baisse linéaire `pression` par un intégrateur 0..1 qui distingue un bruit bref d'un bruit installé.

- `écart = niveau − limite`.
- Si `écart > 0` : `bucket += lerp(o1, o2, clamp(écart / 0,15, 0, 1)) × dt`.
- Sinon : `bucket −= o3 × dt` (borné 0..1).
- Patiences (Réglages : « Les animaux se cachent ») :

| Patience | o1 | o2 | o3 | Déclenchement | Retour sous 0,15 |
|---|---:|---:|---:|---:|---:|
| Tout de suite (défaut) | 1,6/s | 5,0/s | 0,50/s | 0,63 s à 0,20 s | 1,7 s |
| Après 2 s | 0,50/s | 0,60/s | 0,35/s | 2,0 s à 1,67 s | 2,43 s |
| Après 5 s | 0,20/s | 0,24/s | 0,25/s | 5,0 s à 4,17 s | 3,4 s |

- **Déclenchement `scared` à bucket ≥ 1** :
  - tous les animaux visibles se cachent immédiatement (du plus grand au plus petit) ;
  - le calme est figé, les apparitions et la collecte de calme sont bloquées ;
  - message/alerte bruit (réutiliser le panneau existant, déclenché par le bucket et non plus par 0,45 s de dépassement).
- **Hystérésis** : reprise du calme et des apparitions seulement quand `bucket < 0,2` ; sortie de `scared` seulement quand `bucket ≤ 0,15`.
- **Après un bruit** (réglage D4) :
  - **Strict** : `calm = 0`, tous les animaux `emerge = 0`, `notified = false`, compteur d'apparition remis à zéro, `first = true` (premier tick à `min(6 s, St)`), message « On recommence depuis le début ».
  - **Groupes** : le calme reste figé (pas remis à zéro) ; les animaux cachés reviennent par groupes de 3 : délai `3,6 + 4,5 × floor(i/3) + 0,3 × (i%3)` secondes.
  - **Tous** : retour de tous les animaux cachés en `3,6 + 0,4 × aléatoire` secondes.
- **Album** : pas de perte par défaut (D3). Si l'option est activée plus tard, prévoir un compteur de rencontres comme dans `ANALYSE-MOTEUR.md`.

**Critères d'acceptation**
- Mesures de déclenchement conformes au tableau (± 1 frame).
- Tous les visibles disparaissent dans la même frame, ordre décroissant par taille.
- Aucune réapparition tant que `bucket ≥ 0,2`.
- Strict / Groupes / Tous produisent les délais décrits.

### Lot C — Horloge d'apparition, étapes, rareté, plafond (P0)

**Objectif** : remplacer les seuils continus `calm` (0,012 → 0,9) par le modèle à ticks de la référence, tout en gardant nos réglages de durée et de vitesse.

#### Horloge

- `D_pace = durée > 0 ? max(durée_min, 5) : 10` (D5).
- `St = (15 × D_pace / N) / speed` secondes, où `N` = nombre d'animaux du décor et `speed` ∈ {0,75 ; 1 ; 1,45}.
- Premier tick à `min(6 s, St)`, ticks suivants toutes les `St`.
- Un tick n'a lieu que si `playing && !scared && bucket < 0,2`.

| Décor | N | Durée | St (Normal) | 1re sortie complète | Cadence des sorties |
|---|---:|---:|---:|---:|---:|
| Savane | 32 | 10 min | 4,69 s | ~9,4 s | ~9,4 s |
| Savane | 32 | 5 min | 2,34 s | ~4,7 s | ~4,7 s |
| Ferme | 19 | 5 min | 3,95 s | ~7,9 s | ~7,9 s |
| Microcosmos | 15 | 10 min | 10,0 s | ~20 s | ~20 s |
| Préhistoire | 24 | 10 min | 6,25 s | ~12,5 s | ~12,5 s |

#### États d'un animal

- `0` caché / pas encore sorti.
- `1` œil : choisi, commence à sortir, **pas compté** dans l'album ni le HUD ; message discret « Chut… quelqu'un nous regarde » (variante rare/épique).
- `2` sorti : promu au tick suivant → message nominatif, fiche/album +1, HUD +1, les voisins réagissent (« ! », « ♪ »).
- `3` installé : posture détendue.

#### Déroulement d'un tick

1. S'il existe un animal en état `1` → promouvoir le plus ancien en état `2`. Fin du tick.
2. Sinon, tirage rareté × phase :
   - `phase = min(1, écoulé / (60 × D_phase))`, avec `D_phase = durée > 0 ? durée_min : 10` ;
   - `t` = nombre d'animaux en état ≥ 2 et non `rest` ;
   - `u` (épique) = 0 si `phase < 0,4` ou `t < 3`, sinon `0,12 + 0,70 × (phase − 0,4)` ;
   - `m` (rare) = 0 si `phase < 0,12` ou `t < 2`, sinon `0,15 + 0,50 × phase` ;
   - tirage `p` : épique si `p < u`, sinon rare si `p < u + m` ;
   - sinon : 35 % de chance de promouvoir un état `2` en état `3` s'il y en a ; sinon prendre le premier commun en file, puis rare/épique si sa fenêtre est ouverte.
3. **File FIFO** : `order` initial aléatoire par animal ; à chaque sélection `order = temps courant` ; les animaux `rest` passent en dernier. Les animaux `event` sont exclus du tirage.
4. **Cachette** : à la sélection, choisir une cachette compatible (distance + type + capacité) ; en cas de bruit, relocaliser l'animal.

#### Plafond simultané et éviction

- Plafond par décor : Savane 15 ; Ferme 14 ; Forêt 13 ; Lac 14 ; Océan 14 ; Banquise 13 ; Désert 13 ; Jungle 13 ; Abysses 13 ; Maison 14 ; Préhistoire 13 ; Montagne 18 ; Imaginaire 13 ; Microcosmos 13.
- Compteur = animaux en état ≥ 1 et non `rest`.
- Au-delà : évincer le plus ancien visible **non rare/non épique**, non occupé, non fixe → caché, `rest = true`, déplacé vers une cachette de bord.
- S'il est retiré au sort plus tard : `rest = false`, retour après **2,6 s** avec message « Revoilà … », sans repasser par l'état `1`.
- Rares et épiques ne sont jamais évincés par le plafond.

#### Lien avec le rendu et l'existant

- `emerge` reste l'animation 0→1 mais devient asservi à l'état : montée vers 1 en état ≥ 2, descente rapide sinon.
- La découverte d'album passe de `emerge ≥ 0,8` à l'entrée en état `2`.
- `calm` (scalaire continu) est supprimé du moteur ; `calmSeconds` pour le bilan continue de compter le temps où `!scared && bucket < 0,2`.
- Le réglage de vitesse agit sur `St` (et non plus sur la vitesse de montée du calme).

**Critères d'acceptation**
- Première sortie conforme au tableau ; jamais plus d'un animal en état `1`.
- Test de Monte‑Carlo : aucune apparition rare avant 12 % / 2 sortis, aucune épique avant 40 % / 3 sortis ; fréquences proches des formules sur 10 000 tirages.
- Plafond jamais dépassé ; jamais de rare/épique évincé ; retour à 2,6 s.
- Album 100 % atteignable en bruit simulé à 0, sur chaque décor.

### Lot D — Album, fiches, bilan, aide micro et confort (P1)

- **Album** : passer d'un tableau de clés à des compteurs `{ clé: nbRencontres }` (migration : ancien débloqué → compteur 1) ; afficher « vu n fois » ; indices rares/épiques (« vient plus souvent vers la fin d'une longue partie calme ») ; conserver l'album permanent.
- **Fiches** : conserver la fiche au clic (nom, rareté, description) ; ajouter une ligne « où le voir » et une anecdote originale par animal (cf. `PLAN-DECORS.md` P2).
- **Bilan** : temps de calme cumulé, nombre d'animaux, liste des nouveaux, bouton partager (si pertinent), bouton rejouer.
- **Aide micro** : messages détaillés par erreur (`NotAllowed`, `NotFound`, `NotReadable`, `InsecureContext`) et étapes par navigateur/OS ; garder « Continuer avec le bruit simulé ».
- **Confort** : Wake Lock écran, verrouillage paysage mobile en plein écran, plein écran fiabilisé.
- **Toasts / notifications** : nouveaux messages d'œil, d'arrivée, de retour, de bruit, en restant sobres (pas de bip à l'arrivée).

**Critères d'acceptation**
- Migration sans perte ; compteurs visibles ; indices présents pour tous les rares/épiques.
- Refus micro simulé → aide adaptée selon le code d'erreur.
- Wake Lock demandé au démarrage et relâché à la fin.

### Lot E — Cachettes multiples, micro‑scènes, polish (P2)

- **Cachettes** : étendre les évolutions déjà listées dans `PLAN-DECORS.md` §2 (motions `swim`/`fly`/`burrow`/`climb`, `hideY`, perchoirs, `aquatic`, `dark`, `glow`). Ajouter compatibilité taille/type de cachette et capacité (plusieurs petits animaux dans un terrier/tronc creux), préférence d'espèce, repli bord d'écran.
- **Micro‑scènes muettes** : boire, manger, s'asseoir, petits échanges entre deux animaux, réaction des voisins à l'arrivée ; déclenchées par un timer indépendant de la jauge, interrompues si un participant se cache.
- **Décor** : particules (neige, lucioles, pollen, braises, plancton), finales de décor éventuelles (une seule pour commencer), variantes jour/nuit.

---

## 3. Décors à implémenter (mise à jour de `PLAN-DECORS.md`)

### 3.1 Reste à faire

| Vague | Décor | id | Espèces | Dépendances moteur principales |
|---|---|---|---:|---|
| 1 | Microcosmos | `microcosmos` | 15 | rampement, `fly`, `climb`, macro, pollen/rosée |
| 1 | Maison | `maison` | 15 | crépuscule fixe, `fly`, `burrow`, halos/braises |
| 2 | Montagne | `montagne` | 18 | `climb`, `fly`, `burrow`, neige, torrent |
| 2 | Imaginaire | `imaginaire` | 17 | `fly`, flottement, halos, particules scintillantes |
| 3 | Préhistoire | `prehistoire` | 24 | `fly`, `swim`, `burrow`, volcan, braises |

Total décors publics après livraison : **16 décors, 334 animaux** (245 existants sur `main` au 15/12/2026 + 89 à créer : les 5 nouveaux décors).

### 3.2 Déjà livrés (sur `main` au 15/12/2026)

- Savane (32), Ferme (19), Forêt (20), Lac (21), Désert (20), Jungle (24), Noël (21), Halloween (21), Banquise (21), Océan (25), Abysses (21) = 11 décors, 245 animaux.

### 3.3 Nouveaux décors ajoutés au plan

- **Maison** (`maison`, 15) : maison de campagne et jardin enchanté au crépuscule fixe ; 8 communs, 5 rares, 2 épiques ; réutilise chat/hérisson/rapaces, ajoute fantôme, feu follet, salamandre de feu, lapin magicien, hibou savant.
- **Préhistoire** (`prehistoire`, 24) : vallée volcanique, fougères géantes et rochers à spirale ; 13 communs, 7 rares, 4 épiques ; dinosaures terrestres, ptérosaures volants, reptiles marins, mammouth laineux.
- **Montagne** (`montagne`, 18) : alpage et falaises ; 9 communs, 6 rares, 3 épiques ; bouquetin, chamois, marmotte, aigle royal, gypaète, lynx, ours, loup.
- **Imaginaire** (`imaginaire`, 17) : îles flottantes et forêt de cristal ; 8 communs, 5 rares, 4 épiques ; créatures féeriques, dragons, licorne, baleine des cieux, phénix.
- **Microcosmos** (`microcosmos`, 15) : jardin vu à hauteur d'insecte ; 8 communs, 5 rares, 2 épiques ; coccinelle, fourmi, abeille, mante, lucane, hérisson, rouge-gorge.

Le détail (ambiance, sous-éléments, tableaux d'espèces, notes) est ajouté dans `PLAN-DECORS.md` (§4.11 à §4.15).

---

## 4. Séquencement recommandé

| Étape | Contenu | Dépend de | Estimation |
|---|---|---|---:|
| 0 | Valider D1–D8 ; Lot A (mesure/plancher/seuils) | — | 1–2 sessions |
| 1 | Lot B (bucket/patience/après-bruit) + recette bruit | Étape 0 | 1–2 sessions |
| 2 | Lot C (horloge/stages/rareté/plafond) + migration v2 | Étape 1 | 2 sessions |
| 3 | Lot D (album/fiches/bilan/aide micro/confort) | Étape 2 | 1–2 sessions |
| 4 | Décors Vague 1 : Microcosmos, Maison | Étapes 2–3 | 1–2 sessions chacun |
| 5 | Décors Vague 2 : Montagne, Imaginaire | Étape 4 (motions) | 1–2 sessions chacun |
| 6 | Décors Vague 3 : Préhistoire | Étape 5 | 2–3 sessions |
| 7 | Lot E (cachettes multiples, micro‑scènes, polish, équilibrage) | en parallèle des vagues | 1–2 sessions |

> La Vague 1 peut commencer dès la fin de l'Étape 2 (le moteur d'apparition est prêt) ; le Lot D peut être mené en parallèle du premier décor. Tous les décors existants sont livrés sur `main` ; le worktree `main` poursuit les 5 nouveaux décors sans toucher au cœur moteur `app.js`. La branche d'alignement se resynchronise sur `main` à chaque décor livré (dernier intégré : Abysses, `875cb4d`).

---

## 5. Risques et points de vigilance

- **Régression du moteur** : le passage de `calm`/seuils continus à `bucket` + ticks touche `app.js` en profondeur. Garder des tests numériques purs sur les formules et vérifier chaque décor livré.
- **Perception du « strict »** : la remise à zéro après bruit peut frustrer les plus jeunes ; laisser le choix Strict / Groupes / Tous et régler le défaut après observation en classe.
- **Sonomètre USB** : cadence 250 ms → lissage et plancher doivent utiliser `dt` réel et rester cohérents avec le micro.
- **Salles bruyantes** : vérifier que le plancher qui remonte ne « mange » pas un vrai silence ; prévoir bouton de recalibrage bien visible.
- **Charge de dessin** : Préhistoire (24 espèces très variées) et Maison/Imaginaire demandent des animations spécifiques ; livrer d'abord les décors à faible coût pour valider les nouveaux modes.
- **Droits** : ne pas reprendre les dessins ni les textes de ShhClass ; les noms d'espèces factuels restent libres, tout le reste doit être original Sono‑animaux.

---

## 6. Recette / Definition of Done

- [ ] Tests formules : normalisation dB, plancher, bucket, `St`, probas rareté, hystérésis.
- [ ] Simulation accélérée : 100 % de l'album atteignable sur chaque décor en bruit simulé à 0.
- [ ] Bruit simulé au-dessus de la limite : déclenchement conforme à la patience choisie, cachés immédiats, retour conforme au mode.
- [ ] Migration `sono-animaux.v1` → v2 : album, meilleur temps, réglages conservés.
- [ ] Sonomètre USB : connexion, lecture, déconnexion → bruit simulé ; même comportement que le micro.
- [ ] Aide micro : simulation de chaque code d'erreur.
- [ ] Recette headless Edge : accueil, 16 décors, partie complète, bruit, album, réglages, mobile 390×844, zéro erreur console.
- [ ] Documentation : `ANALYSE-MOTEUR.md`, `PLAN-ALIGNEMENT.md`, `PLAN-DECORS.md` à jour.
