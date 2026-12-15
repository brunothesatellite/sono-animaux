# Analyse du moteur de ShhClass et comparaison avec Sono‑animaux

> Date de l'analyse : 15/12/2026
> Source : page publique `https://shhclass.com/fr/` et moteur du jeu `https://shhclass.com/jouer/?lang=fr` (script inline unique d'environ 975 Ko, minifié).
> Objectif : documenter les règles exactes du moteur de référence pour comparaison. Aucun code du projet n'a été modifié.

---

## 1. Le moteur de ShhClass

### 1.1 Mesure du volume

- Micro : `getUserMedia` avec `echoCancellation:false`, `noiseSuppression:false`, `autoGainControl:false`.
- Analyse : `AnalyserNode`, `fftSize = 1024`, lecture du signal temporel (`getFloatTimeDomainData`).
- Niveau : RMS → dBFS : `20*log10(rms + 1e-7)`. Les valeurs < −95 dB sont ignorées.
- **Plancher de bruit de la pièce (`floor`)** :
  - au premier échantillon valide, `floor = dB` ;
  - si le niveau baisse sous le plancher, le plancher redescend immédiatement ;
  - sinon il remonte lentement : **+0,15 dB/s quand la pièce est sous la limite**, **+0,01 dB/s quand elle est au-dessus** ;
  - bouton « Remesurer le silence de la pièce » : remet simplement `floor = null`.
- **Normalisation en 0..1** :
  - `niveau = clamp((dB − floor − 3) / 50, 0, 1)` ;
  - donc 0 à partir de +3 dB au-dessus du plancher, 1 à +53 dB.
- **Lissage** :
  - montée : `k = 1 − exp(−10·dt)` → constante de temps ≈ **0,10 s** ;
  - descente : `k = 1 − exp(−3·dt)` → constante de temps ≈ **0,33 s**.
- Mode démo si micro refusé : `niveau = curseur / 100`.
- La barre affichée et la comparaison à la limite utilisent ce `niveau` lissé.

### 1.2 Limites de bruit

4 préréglages normalisés + curseur libre de 0,04 à 0,96 :

| Préréglage | Limite (0..1) | Équivalent en dB au-dessus du plancher |
|---|---:|---:|
| Silence | 0,14 | ≈ +10 dB |
| Chuchotement | 0,30 | ≈ +18 dB |
| Petite voix | 0,50 | ≈ +28 dB |
| Discussion | 0,72 | ≈ +39 dB |
| Curseur libre | 0,04 à 0,96 | ≈ +5 à +51 dB |

La limite par défaut est **0,30 (Chuchotement)**. Elle est surchargeable par URL : `?scene=…&duree=10|20|30|45|60&bruit=silence|chuchotement|petite-voix|discussion`.

### 1.3 Disparition en fonction du volume (« seau » de patience)

ShhClass n'utilise pas directement la jauge comme seuil : il intègre l'écart à la limite dans un **compteur « bucket » de 0 à 1**.

- `écart = niveau − limite`.
- Si `écart > 0`, le bucket monte à la vitesse :
  - `vitesse = lerp(o1, o2, clamp(écart / 0,15, 0, 1))` ;
  - donc de `o1` (dès +0 au-dessus de la limite) à `o2` (dès +0,15 au-dessus).
- Si `écart ≤ 0`, le bucket redescend à la vitesse `o3` par seconde.

Trois réglages de patience (Réglages, libellé « Les animaux se cachent ») :

| Patience | o1 (montée mini) | o2 (montée maxi) | o3 (descente) | Temps pour déclencher | Temps retour sous 0,15 |
|---|---:|---:|---:|---:|---:|
| Tout de suite (défaut) | 1,6/s | 5,0/s | 0,50/s | 0,63 s à 0,20 s | 1,7 s |
| Après 2 s | 0,50/s | 0,60/s | 0,35/s | 2,0 s à 1,67 s | 2,43 s |
| Après 5 s | 0,20/s | 0,24/s | 0,25/s | 5,0 s à 4,17 s | 3,4 s |

#### Quand le bucket atteint 1 : « scared »

1. **Tous les animaux visibles se cachent**, triés du plus grand au plus petit, dans la même image (`hiding = true`, nouvelle cachette choisie).
2. **Toutes les rencontres depuis le dernier bruit sont annulées** : les compteurs d'album gagnés depuis le dernier « scared » sont décrémentés ; si un compteur tombe à 0, l'animal disparaît de l'album ; il est aussi retiré de `met` (compteur HUD de la session). Le message « Trop de bruit… » s'affiche.
3. Pendant `scared`, le bucket continue de baisser ; les animaux restent cachés.
4. **Fin de l'état scared seulement quand bucket ≤ 0,15**, puis :
   - **mode strict (0)** : c'est le mode effectif dans la version publique actuelle (le code force `mode = 0` au chargement) → remise à zéro complète de tous les animaux (`stage = 0`, cachettes, ordre, compteur d'apparition et `first = true`). Message « Le calme revient… on repart de zéro ». Il faut attendre à nouveau le premier tick plafonné à 6 s + le tick de sortie ;
   - modes 1 (Flexible) et 2 (Tolérant) existent dans le code et les traductions (« retour par petits groupes de 3 toutes les ~4,5 s » ou « tous reviennent en ~3,6 s »), mais **ne sont pas exposés dans l'interface et sont désactivés par `mode = 0` forcé**.
5. **Hystérésis** : la collecte de calme et les apparitions ne reprennent que quand `bucket < 0,2` (pas seulement ≤ 0,15), et seulement si `!scared`.
6. Le temps de calme cumulé (`calm`) n'augmente que dans cet état `!scared && bucket < 0,2`.

### 1.4 Apparition : rythme et taux

#### Horloge d'apparition

- Durées possibles : **10, 20, 30, 45, 60 min** (pas d'illimité).
- Intervalle de base entre deux « ticks » :

  **`St = 60 × durée_min × 0,75 / (3 × nombre_d'animaux_du_décor)`**

  soit **`St = 15 × durée_min / N`** secondes.

- Premier tick : `min(6 s, St)`. Les ticks suivants sont espacés de `St`.
- Un tick ne se produit que si `running && !paused && !scared && bucket < 0,2`.

#### Déroulement d'un tick

À chaque tick, dans l'ordre :

1. **S'il existe un animal en `stage = 1` (« jette un œil »)** → il est promu en `stage = 2` (« sorti ») : toast « Regarde, c'est … », ajout à `met`, +1 dans l'album, les 5 animaux voisins réagissent avec « ! ». **Aucun nouvel animal n'est choisi ce tick-là.**
2. Sinon, tirage d'un nouvel animal selon rareté et phase (voir ci-dessous) → il passe en `stage = 1` (toast « Chut… quelqu'un nous observe » / rare / épique). Il ne compte pas encore dans l'album ni dans le HUD.
3. Cas particulier : s'il n'y a pas de choix de rareté et qu'il existe des animaux en `stage = 2`, avec **35 %** de probabilité on promeut l'un d'eux en `stage = 3` (« installé », posture détendue) au lieu de faire sortir un nouvel animal.

Conséquence pratique : comme un animal en `stage = 1` est toujours promu au tick suivant, **une « sortie » complète (œil → animal dehors) prend 2 ticks**, soit environ **`2 × St = 30 × durée_min / N`** secondes quand le jeu enchaîne les nouveautés.

#### Exemples de cadence

| Décor | N | Durée | St (intervalle tick) | 1er œil | 1re sortie complète | Cadence approx. des sorties |
|---|---:|---:|---:|---:|---:|---:|
| Savane | 31 | 10 min | 4,84 s | 4,84 s | ~9,7 s | ~9,7 s |
| Savane | 31 | 30 min | 14,5 s | 6 s | ~20,5 s | ~29 s |
| Savane | 31 | 60 min | 29,0 s | 6 s | ~35 s | ~58 s |
| Noël | 21 | 10 min | 7,14 s | 6 s | ~13,1 s | ~14,3 s |
| Océan | 25 | 10 min | 6,0 s | 6 s | ~12 s | ~12 s |
| Ferme | 19 | 10 min | 7,89 s | 6 s | ~13,9 s | ~15,8 s |

Le rythme ralentit donc fortement avec la durée (et accélère avec le nombre d'animaux du décor). L'objectif interne est d'avoir `3 × N` ticks sur 75 % de la partie.

#### Tirage de rareté et de phase

À chaque tick de sélection :

- `phase = min(1, écoulé / (60 × durée_min))` : progression de la partie de 0 à 1.
- `t` = nombre d'animaux actuellement sortis (`stage ≥ 2` et non `rest`).
- **Probabilité épique** :
  - `u = 0` si `phase < 0,4` ou `t < 3` ;
  - sinon `u = 0,12 + 0,70 × (phase − 0,4)` → de 0,12 à 0,54 (à 100 % de la partie).
- **Probabilité rare** :
  - `m = 0` si `phase < 0,12` ou `t < 2` ;
  - sinon `m = 0,15 + 0,50 × phase` → de 0,21 à 0,65.
- Tirage `p = random()` :
  - si un épique est disponible et `p < u` → épique choisi ;
  - sinon si un rare est disponible et `p < u + m` → rare choisi ;
  - sinon : 35 % de chance de « installer » un animal déjà en `stage 2` (→ `stage 3`) s'il y en a ; sinon on prend le premier commun disponible, et à défaut un rare/épique si sa fenêtre est ouverte.
- **Ordre de file** : chaque animal a un `order` initial aléatoire ; les disponibles sont triés par `order` croissant (FIFO), les animaux « rest » passés en dernier. Quand un animal est choisi, `order = temps courant`, il repart donc en fin de file → il faut globalement avoir fait le tour du casting avant de revoir un animal.
- Les animaux `event` (Père Noël, etc.) sont exclus du tirage aléatoire.

#### Les 4 états d'un animal

- `stage 0` : pas sorti / remis à zéro.
- `stage 1` : « œil » / début de sortie, pas encore compté.
- `stage 2` : sorti, compté dans `met` et l'album, toast nominatif, réactions des voisins.
- `stage 3` : installé/détendu, toujours visible.

### 1.5 Capacité simultanée et éviction

- Plafond par décor (`Pt`) : **savane 15 ; océan, lac, ferme 14 ; jungle, banquise, désert, abysses, forêt, Noël 13**.
- Compteur : nombre d'animaux `stage ≥ 1 && !rest`.
- Si le prochain tick dépasse le plafond, le moteur évince le **plus ancien animal visible non rare/non épique** (`stage ≥ 2`, pas occupé, pas fixe) : il est caché, marqué `rest = true`, déplacé vers une cachette de bord, et ne revient que s'il est retiré au sort plus tard ; il réapparaît alors après **2,6 s** avec le toast « … est revenu », sans repasser par `stage 1`.
- **Les rares et épiques ne sont jamais évincés par le plafond.**

### 1.6 Choix des cachettes et comportements

- Chaque animal a une cachette d'origine (`home`) et une position de scène (`spot`).
- À chaque sortie, il choisit sa cachette par distance, avec compatibilité : cachette aérienne = oiseaux uniquement, trous, terriers, largeur/hauteur minimales, capacité 1 (sauf terriers/bûches creuses pouvant accueillir plusieurs petits animaux), préférences fortes pour certaines espèces (`fav`/`only`), et repli sur les bords de l'écran (`edge`, max 1 à 3 animaux).
- Une fois sorti, l'animal vit sa vie indépendamment du volume : déplacements, repos, IA de ciblage, vol/perchoir, nage, rails/branches, etc. **Sauf que tout participant à une micro‑scène/interaction est interrompu s'il se cache** (la micro‑scène s'arrête).
- Micro‑scènes scriptées (boire, manger, voyage, cabane, etc.) déclenchées par un timer indépendant (`Gt`), pas par la jauge, uniquement quand les animaux requis sont visibles. Une cinématique finale existe sur Noël (Père Noël) à partir de `phase > 0,8`.

### 1.7 Contenu, album, partie, divers

- **10 décors publics** : savane 31, jungle 24, océan 25, banquise 21, désert 20, lac 21, abysses 21, forêt 20, ferme 19, Noël 21 — soit **223 animaux exactement** (somme des casts ; le site annonce 223). Le code contient aussi 12 décors non publics (maison, imaginaire, halloween, microcosmos, préhistoire, espace, grotte, australie, montagne, bambous, madagascar, amazonie) : voir §1.8.
- Répartition rareté par décor :
  - Savane 22 communs / 6 rares / 3 épiques
  - Jungle 16 / 6 / 2
  - Océan 16 / 7 / 2
  - Banquise 14 / 4 / 3
  - Désert 13 / 4 / 3
  - Lac 14 / 4 / 3
  - Abysses 14 / 4 / 3
  - Forêt 14 / 4 / 2
  - Ferme 13 / 4 / 2
  - Noël 12 / 6 / 3
- **Album** (`localStorage` clé `toutdoux.v1`) : stocke un **compteur de rencontres** par animal, pas seulement un booléen. Il affiche « vu n fois », des indices pour les rares/épiques (« vient plus souvent vers la fin d'une longue partie calme »). Il est **révocable** : tout bruit qui déclenche `scared` retire les rencontres accumulées depuis le dernier bruit (voir 1.3).
- **Fin de partie** : à `phase ≥ 1`, ou via « Terminer » ; récap : temps de calme cumulé (en minutes/secondes), nombre d'animaux venus, grille d'animaux, partage social, « Rejouer » / « Changer de décor ».
- **Sauvegarde réglages** : `album`, `limit`, `pat` (patience), `dur`, `snd`, `scene`, `lang`, `mode`, `look` (dans `toutdoux.v1`). `mode` et `look` sont remis à 0 au chargement dans cette version.
- **Sons** : depuis la mise à jour du 13/12/2026 (changelog), les mondes ne jouent plus de sons d'ambiance (oiseaux, vent, bulles) ; le code conserve des helpers WebAudio et l'option « Sons du décor » héritée, mais les méthodes `amb()` des décors ne sont plus appelées. Pas de bip quand un animal arrive.
- **Jour/nuit** : choix demandé pour certains décors (pas pour abysses, Noël, etc.), avec étoiles/lune, ciel qui évolue avec `phase`, certains comportements nocturnes.
- **Divers** : 10 langues (i18n complète), plein écran, verrouillage d'écran, stats anonymes sans cookie (`/api/e`, désactivées si DNT/GPC), aide micro pas à pas.

### 1.8 Décors non publics repérés dans le code

Le bundle public ne contient pas les définitions complètes (décor, cast) de ces 12 mondes, mais on y trouve leur plafond d'animaux simultanés (`Pt`), leur statut jour/nuit (`Wo` = pas de choix jour/nuit) et/ou des fonctions de dessin d'animaux déjà préparées :

| Monde | Plafond | Jour/nuit | Contenu repéré dans le bundle |
|---|---:|---|---|
| `maison` | 14 | fixe | 15 dessins nocturnes/magiques (voir ci-dessous) |
| `prehistoire` | 13 | choix | 27 dessins dinosaures/ptérosaures/reptiles marins + rocher à spirale |
| `espace` | 28 | fixe | planètes, trous noirs, galaxies, vaisseaux, astronautes, gemmes |
| `grotte` | 16 | fixe | gemmes/cristaux (diamants, rubis, émeraude, or, géode…) |
| `australie` | 16 | choix | kangourou, koala, platypus, wombat, émeu, kookaburra, dingo, echidna… |
| `montagne` | 18 | choix | ibex, chamois, marmotte, pika, yak, aigle royal, gypaète, léopard des neiges… |
| `bambous` | 15 | choix | panda géant, panda roux, singe doré, salamandre géante, grue à cou rouge… |
| `madagascar` | 22 | choix | lémuriens (indri, sifaka, aye-aye), fossa, caméléon panthère, tortue radiée… |
| `amazonie` | 16 | choix | dauphin rose, loutre géante, jaguar noir, hoazin, caïman noir, arapaïma… |
| `microcosmos` | 13 | choix | coccinelle, fourmi, abeille, chenille, ver de terre, sauterelle, luciole, escargot… |
| `halloween` | 13 | fixe | sorcière, squelette, zombie, loup-garou, vampire, momie, citrouille-roi… |
| `imaginaire` | 13 | choix | dragons floraux/cristal/nuage, griffon, pégase, licorne, cloudcat, rainbowfly… |

Spécifiquement :

- **`prehistoire`** : 27 personnages — 4 épiques (T-Rex, Mégalodon, Thérizinosaure, Brachiosaure), 5 rares (Spinosaure, Plésiosaure, Dimétrodon, Quetzalcoatlus, Tapejara), 18 communs (bébé T-Rex, Tricératops, Stégosaure, Parasaurolophus, Ankylosaure, Compsognathus, Raptor, Pachycéphalosaure, œuf de dino, Ptéranodon, Meganeura, Ichtyosaure, Archéoptéryx, Mosasaure, Microraptor, Dimorphodon, Rhamphorhynchus, Archélon). Rocher de décor orné d'une spirale (fossile/pétroglyphe) et de touffes d'herbe.
- **`maison`** : 15 dessins formant un bloc cohérent « maison/jardin enchanté nocturne » — 8 communs (loir, furet, chat noir, chauve-souris, crapaud, corbeau, papillon de nuit, grillon), 3 rares (fantôme, feu follet, salamandre de feu), 4 épiques (lapin magicien au chapeau, hibou savant à lunettes, dragon vert, phénix). Deux entrées épiques supplémentaires de la table de rareté (`ghedgehog`, `grobin`) n'ont pas de fonction de dessin propre visible.

---

## 2. Comparaison avec Sono‑animaux

| Point | ShhClass (référence) | Sono‑animaux (code actuel) |
|---|---|---|
| Échelle de bruit | 0..1 normalisée `(dB − floor − 3)/50` | 0..100 : `(dB − baseline)×2,6 + 6` |
| Plancher | min instantané puis remonte 0,15 dB/s (calme) ou 0,01 dB/s (bruit) | min qui descend vite (0,25 ou 0,35 selon source) et remonte très lentement (0,0008 micro / 0,012 sonomètre) |
| Lissage | montée τ≈0,10 s, descente τ≈0,33 s | montée τ≈0,0625 s, descente τ≈0,20 s |
| Limites | 0,14 / 0,30 / 0,50 / 0,72 + libre 0,04–0,96 | 14 / 26 / 40 / 56 + libre 4–96 |
| Équivalent dB au-dessus du plancher | ≈ +10 / +18 / +28 / +39 dB (libre +5 à +51) | ≈ +3,1 / +7,7 / +13,1 / +19,2 dB (libre −0,8 à +34,6) |
| Mécanique de disparition | Bucket 0..1 avec intégration, 3 patiences, `scared` à 1, retour sous 0,15, perte des rencontres depuis le dernier bruit | Jauge `calm` 0..1 moins un seuil par animal ; sous bruit : `calm -= dt × paceStep / (0,65 − 0,3×pression)` ; pas de bucket, pas de patience, pas de perte d'album |
| Vitesse de disparition | Remplissage bucket 0,2–0,63 s en « Tout de suite » (défaut), puis cache tous les visibles immédiatement | Perte d'un animal en 0,65 s (juste au-dessus) à 0,35 s (bruit fort), animaux cachés un par un selon leurs seuils ; fondu `emerge` −1,35/s (~0,74 s) |
| Réapparition après bruit | Mode strict : tout est remis à zéro, nouvel œil après `min(6, St)`, sortie après un tick de plus | Pas de remise à zéro : `calm` remonte et les animaux réapparaissent dans l'ordre de leurs seuils, avec hystérésis `stay = min(0,018 ; 0,4×seuil)` |
| Apparition | Ticks programmés `St = 15×durée_min/N` ; 2 ticks (œil puis sortie) par nouvel animal ; premier tick plafonné à 6 s | Accumulation continue : `calm += dt×(0,0018 + 0,003×marge)×paceK×speed` ; ~9,3 s par animal au silence (speed 1), ~24,7 s près de la limite, **indépendant du nombre d'animaux** grâce à `paceK` |
| Effet de la durée | Cadence proportionnelle à la durée (10 à 60 min) : plus la partie est longue, plus les animaux sont espacés | Durée seulement limitante (2/5/10 min/illimité), aucune influence sur la cadence |
| Effet de la rareté | Rare/épique n'apparaissent qu'après un seuil de phase et de nombre d'animaux déjà sortis, avec probabilités croissantes ; jamais évincés par le plafond | Rareté purement décorative/album ; aucun poids dans l'ordre ni la cadence ; seuils répartis uniformément puis mélangés |
| Ordre d'apparition | Tirage pondéré rareté/phase, FIFO par `order`, `rest` en dernier | Ordre aléatoire à chaque partie, seuils fixes régulièrement espacés de 0,012 à 0,9 |
| Plafond simultané | Oui : 13–15 selon décor, éviction du plus ancien commun, retour à 2,6 s | Non, tous les animaux du décor peuvent être sortis en même temps |
| Phases de sortie | 0 caché → 1 œil → 2 sorti/compté → 3 installé | Une seule animation `emerge` 0→1 (0,42/s, ~2,4 s), notification à 0,8 |
| Album | Compteur de rencontres, **révocable** en cas de bruit depuis la dernière rencontre | Tableau de clés, **permanent**, jamais perdu au bruit |
| HUD | `met.size / cast.length` ; peut diminuer après un bruit | `sessionFound` : animaux vus dans la session ; album global à part |
| Cachettes | Cachettes multiples par décor avec compatibilité, capacité, choix à chaque sortie, repli bord d'écran | `hideX` fixe par animal, clip derrière le décor |
| Décors / animaux | 10 décors publics, 223 animaux, 12 décors non publics préparés dans le code, finale Noël, 10 langues | 3 décors : savane 32, ferme 19, forêt 20 = 71 animaux, 6 décors « Bientôt » |
| Durées / vitesse | 10–60 min, pas de réglage de vitesse (vitesse pilotée par durée et N) | 2/5/10 min/illimité + réglage Doux/Normal/Rapide (0,75/1/1,45) |
| Sonomètre USB | Non | Oui (WebHID/WebUSB) |
| Sons | Sons d'ambiance supprimés (13/12/2026), pas de bip d'arrivée | Nappe de bruit brun + carillon à la nouvelle découverte |
| Jour/nuit | Choix jour/nuit, ciel évolutif avec la phase | Basculé manuellement, pas de cycle dans la partie |
| Alerte bruit | Toasts + cachette immédiate | Encart « Chhhut ! Trop de bruit » après 0,45 s de dépassement, cooldown 9 s |

---

## 3. Les écarts structurants à retenir

1. **Philosophie du volume différente** : ShhClass intègre le dépassement dans le temps (bucket + patience réglable) puis déclenche un événement binaire qui vide la scène et annule les rencontres récentes. Sono‑animaux fait varier une jauge continue de « calme » où chaque animal a son seuil ; le bruit fait reculer la jauge plus ou moins vite.
2. **Échelles non comparables directement** : le 0..100 de Sono‑animaux n'est pas le même mapping que le 0..1 de ShhClass. En dB réels au-dessus du plancher, les réglages de Sono‑animaux sont bien plus sévères que ceux de ShhClass (par exemple « Calme » ≈ 7,7 dB contre 18 dB pour « Chuchotement »).
3. **Cadence** : chez ShhClass, la cadence dépend de la durée de partie et du nombre d'animaux (`St = 15×durée/N`, avec deux ticks par arrivée). Chez Sono‑animaux, la cadence est constante (~9,3 s par animal au silence au réglage Normal) et ne dépend ni du décor ni de la durée.
4. **Rareté** : chez ShhClass, la rareté pilote réellement les probabilités (rare à partir de 12 % de la partie et 2 animaux sortis, épique à partir de 40 % et 3 sortis, avec probas croissantes), protège les rares/épiques de l'éviction et limite la scène à 13–15 animaux. Chez Sono‑animaux, la rareté n'a aucun effet sur le moteur.
5. **Album** : l'album ShhClass est un compteur révocable par le bruit ; celui de Sono‑animaux est un déblocage définitif.
6. **Fonctionnalités en plus chez Sono‑animaux** : sonomètre USB, réglage de vitesse, durée illimitée, carillon d'arrivée, jour/nuit manuel. **En plus chez ShhClass** : patience réglable, mode strict/groupes/tout (codé mais mode strict forcé), plafond de scène, cachettes dynamiques, phase de partie, compteur de rencontres, scènes finales, 10 langues.
