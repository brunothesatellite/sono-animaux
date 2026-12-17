# Sono-animaux - Les mondes du calme

**Version 1.2**

**Sono-animaux** est un jeu pour la maison comme pour la classe qui transforme le calme en aventure : plus on est calme, plus les animaux sortent de leur cachette et viennent s'installer dans le décor. Dès que le bruit monte, un message bienveillant apparaît — « Chhhut ! Trop de bruit » — et les animaux retournent se cacher progressivement : les plus rares d'abord, puis les communs, un par un si le bruit persiste.

Le jeu mesure uniquement le **volume sonore**. Rien n'est enregistré, rien n'est envoyé sur Internet : tout fonctionne directement dans le navigateur, et la progression (album des animaux) est conservée dans le stockage local de l'appareil.

---

## Comment jouer ?

1. **Choisir un décor** sur l'écran d'accueil (16 décors, 333 animaux au total).
2. **Régler la partie** :
   - *Durée* : 2 min, 5 min (par défaut), 10 min ou illimité ;
   - *Bruit autorisé* : Très calme, Calme (par défaut), Modéré ou Tolérant ;
   - *Moment* : Jour ou Nuit selon les décors.
3. **Choisir la source de bruit** : micro de l'appareil, sonomètre USB (voir plus bas) ou bruit simulé (curseur, pratique sans micro).
4. Cliquer sur **Commencer la partie**.

### Pendant la partie

- **En silence**, un nouvel animal sort environ toutes les 10 secondes de calme (rythme réglable dans *Réglages* : Doux, Normal ou Rapide). L'ordre d'apparition est mélangé à chaque partie.
- **Si le bruit dépasse la limite**, les animaux commencent par se cacher **un par un** : les épiques d'abord, puis les rares, puis les communs ; à rareté égale, les derniers arrivés partent en premier. Un bruit bref ne fait donc partir qu'un seul animal ; si le bruit persiste, d'autres s'en vont jusqu'à ce que le décor soit vide. La barre de bruit montre le niveau en direct ; le repère rouge indique la limite.
- Une **nouvelle rencontre** (animal découvert pour la première fois) est signalée par un message et un petit carillon, puis rejoint **l'album des animaux** pour toujours.
- Chaque animal possède une fiche : description, **où le voir** dans le décor et un **« le saviez-vous ? »**.

### Barre de contrôle

| Contrôle | Rôle |
|---|---|
| **Pause** | Met la partie en pause (les animaux attendent). |
| **Limite** | Curseur pour ajuster la limite de bruit en direct (de 4 à 96). |
| **Activer le micro** | Demande l'accès au micro et mesure le volume ambiant. |
| **Sonomètre** | Connecte ou déconnecte un sonomètre USB. |
| **Bruit simulé** | Curseur de bruit fictif (visible quand le mode simulé est actif). |
| **Album** | Ouvre l'album des animaux, classé par décor. |
| **Réglages** | Limite de bruit, réactivité des animaux, sonomètre, sons, bruit simulé, recalibrage du silence. |
| **Nuit / Jour** | Bascule l'ambiance quand le décor le permet. |
| **Plein écran** | Passe l'affichage en plein écran. |
| **Terminer** | Met fin à la partie et affiche le bilan. |

La barre et le menu s'effacent automatiquement après quelques secondes d'inactivité pour laisser toute la place au décor ; un clic ou le bouton **Menu** les fait réapparaître.

### Le bilan de fin de partie

À la fin, le jeu affiche le **temps de calme cumulé**, le **meilleur moment de calme** enregistré sur l'appareil, les animaux rencontrés pendant la partie et les nouvelles découvertes. On peut ensuite rejouer, ouvrir l'album ou revenir à l'accueil.

### Réglages utiles

- **Réactivité des animaux** : Doux / Normal / Rapide (modifie le rythme d'apparition).
- **Premier animal qui se cache** : *Tout de suite* / *Après 2 s* / *Après 5 s* — délai avant le premier départ quand le bruit dépasse la limite. Ensuite, si le bruit persiste, un animal s'en va environ toutes les 1,2 s (plus vite si le bruit est fort).
- **Après un bruit** : *Un par un* (les animaux reviennent l'un après l'autre, les communs d'abord), *Groupes* (par petits groupes) ou *Tous* (ensemble). Un animal parti reste découvert et revient avec son ancienneté : rien n'est remis à zéro.
- **Sons d'ambiance et carillons** : active ou coupe les ambiances sonores procédurales propres à chaque décor et les carillons de découverte.
- **Utiliser le bruit simulé** : permet de jouer sans micro ni sonomètre.
- **Remesurer le silence de la pièce** : relance le calibrage automatique (à faire dans une salle calme, quelques secondes).

---

## Les décors

Chaque décor est une scène animée originale, dessinée en Canvas 2D, avec sa propre ambiance sonore, ses particules, ses cachettes et ses animaux à découvrir.

| # | Décor | Id | Espèces | Ambiance et points forts |
|---|---|---|---:|---|
| 1 | Savane | `savane` | 32 | Le grand décor historique : baobab, termitière, point d'eau, oiseaux et grands mammifères. |
| 2 | Ferme | `ferme` | 19 | Bâtiments de ferme, ballots de foin, poules, vaches, moutons et petits habitants. |
| 3 | Forêt | `foret` | 20 | Troncs géants, terriers, champignons, cerfs, renards, blaireaux et oiseaux des bois. |
| 4 | Lac | `lac` | 21 | Roseaux, nénuphars, castor, poissons et oiseaux d'eau. |
| 5 | Désert | `desert` | 20 | Dunes, rochers rouges, cactus, terriers et animaux du sable. |
| 6 | Jungle | `jungle` | 24 | Canopée, lianes, fleuve, singes, oiseaux perchés et animaux de la forêt tropicale. |
| 7 | Banquise | `banquise` | 21 | Glace, icebergs, chenal d'eau, aurores boréales et faune polaire. |
| 8 | Océan | `ocean` | 25 | Récif corallien, poissons, tortues, raies et requins ; ambiance aquatique, bulles et caustiques. |
| 9 | Grandes profondeurs | `abysses` | 21 | Nuit totale, bioluminescence, cheminées hydrothermales, épave et créatures lumineuses. |
| 10 | Noël | `noel` | 21 | Village sous la neige le soir, grand sapin décoré, maison en pain d'épices, traîneau. |
| 11 | Halloween | `halloween` | 21 | Monstres et décor d'Halloween gentils et rigolos : citrouilles souriantes, manoir facétieux, lanternes. |
| 12 | Microcosmos | `microcosmos` | 15 | Le jardin vu à hauteur d'insecte : herbes géantes, fleurs, gouttes de rosée et pollen, au matin ou au clair de lune. |
| 13 | Maison | `maison` | 15 | Maison de campagne et jardin enchanté au crépuscule : fenêtres chaudes, vieux pommier, cheminée, lucioles, braises et hibou savant. |
| 14 | Montagne | `montagne` | 18 | Alpage d'altitude : pics enneigés, falaises de granite, torrent, bouquetins, rapaces et neige, de jour comme sous un ciel étoilé. |
| 15 | Imaginaire | `imaginaire` | 17 | Îles flottantes, forêt de cristal, arcs-en-ciel pastel, licorne, dragons, baleine des cieux et phénix (jour pastel / nuit féerique). |
| 16 | Préhistoire | `prehistoire` | 24 | Vallée volcanique et lagon tiède : dinosaures, ptérosaures, reptiles marins et braises volcaniques. |

**Total : 16 décors, 334 animaux.**

Bon à savoir :

- La bascule **Jour / Nuit** s'adapte au décor. Certains ont une ambiance fixe ou scénarisée : Banquise nocturne, Grandes profondeurs dans le noir, Maison au crépuscule.
- Chaque animal appartient à une **rareté** (commun, rare, épique) et possède une fiche « où le voir » et « le saviez-vous ? ».
- Les décors aquatiques et les animaux marins utilisent des déplacements propres (nage, vol, rampement, escalade, terrier, flottement) et des effets dédiés (bulles, rayons, caustiques, aurores, neige, braises, lucioles, etc.).

---

## Utilisation du sonomètre USB

Sono-animaux peut utiliser un **sonomètre USB Bitan / SKU001** branché sur l'ordinateur, à la place du micro. C'est la source de mesure la plus fiable à la maison comme en classe, car elle mesure le niveau sonore réel de la pièce sans dépendre du micro de l'ordinateur.

### Prérequis

- Un **ordinateur** avec **Chrome ou Edge** (les navigateurs de bureau compatibles WebHID/WebUSB). Firefox et Safari ne sont pas pris en charge pour le sonomètre.
- Un sonomètre USB **Bitan / SKU001** branché directement (ou via un hub USB fiable).
- L'application ouverte sur `http://localhost:5173` ou en HTTPS (contexte sécurisé requis par WebHID/WebUSB). En pratique, le serveur local fourni suffit.

### Brancher et connecter le sonomètre

1. Brancher le sonomètre en USB sur l'ordinateur et l'allumer.
2. Sur l'écran d'accueil, dans la section **Sonomètre USB**, cliquer sur **Connecter le sonomètre** (le bouton est aussi disponible dans la barre de contrôle et dans **Réglages**).
3. Le navigateur ouvre une fenêtre de sélection : choisir le sonomètre (Bitan / SKU001) et autoriser l'accès.
4. Un message confirme la connexion : **« Sonomètre connecté : … »**. Le bouton devient **Déconnecter le sonomètre**.
5. Lancer ou poursuivre la partie : le niveau sonore est lu automatiquement environ **4 fois par seconde** (toutes les 250 ms).

Le sonomètre et le micro ne fonctionnent pas en même temps : connecter le sonomètre coupe le micro, et activer le micro déconnecte le sonomètre.

### Comment le bruit est interprété

- Au démarrage, le jeu **calibre automatiquement le silence de la pièce** : la première mesure du sonomètre sert de référence de fond, puis cette référence s'ajuste doucement au bruit de fond ambiant.
- Le bruit affiché est l'**écart par rapport à ce silence de référence**, converti sur une échelle de 0 à 100, puis lissé pour éviter les à-coups.
- Le repère rouge de la barre correspond à la **limite de bruit** choisie (curseur *Limite* ou *Bruit autorisé*). Tant que la barre reste à gauche du repère, les animaux sortent ; si elle le dépasse, ils se cachent progressivement (épiques, puis rares, puis communs). Dès que le calme revient, les animaux partis reviennent selon le mode choisi dans *Après un bruit*.
- Si l'atmosphère de la pièce change (fenêtre ouverte, ventilateur, pièce plus agitée), cliquer sur **Réglages → Remesurer le silence de la pièce**, rester au calme quelques secondes, et la nouvelle référence est prise en compte.

### En cas de problème

| Situation | À faire |
|---|---|
| Message « Navigateur non compatible » | Utiliser Chrome ou Edge sur ordinateur. |
| « Aucun sonomètre sélectionné » | Relancer **Connecter le sonomètre** et choisir l'appareil dans la fenêtre du navigateur. |
| « Sonomètre indisponible » / « Impossible de prendre l'interface » | Vérifier que le câble USB est bien branché, débrancher/rebrancher l'appareil, fermer les autres logiciels qui pourraient l'utiliser, puis reconnecter. |
| Le sonomètre ne répond plus en cours de partie | Le jeu détecte la perte de connexion, affiche **« Sonomètre déconnecté : bruit simulé activé »** et bascule sur le curseur de bruit simulé pour ne pas interrompre la partie. |
| La mesure semble trop sensible ou trop faible | Ajuster la **Limite** dans la barre ou les réglages, et/ou relancer le calibrage du silence dans une salle calme. |

### Confidentialité

Le sonomètre ne transmet que la **valeur de niveau sonore** (en dB) lue par l'appareil. Aucune donnée n'est enregistrée ni envoyée : tout reste sur l'ordinateur, dans le navigateur. Il en va de même pour le micro : seule l'intensité sonore est mesurée localement, aucun son n'est stocké ni transmis.

### Sans sonomètre : micro ou bruit simulé

- **Micro** : le jeu demande l'autorisation d'accès au micro, mesure le volume ambiant et compare le bruit au silence de la pièce (calibrage automatique, recalibrable dans les réglages). Pratique pour une utilisation rapide sans matériel.
- **Bruit simulé** : si aucun micro n'est disponible ou si l'on veut tester le jeu sans capteur, un curseur *Bruit simulé* remplace la mesure réelle. Le mode simulé est aussi activé automatiquement si le micro est refusé ou si le sonomètre est perdu en cours de partie.

---

## Tester en ligne

L'application est publiée sur GitHub Pages : **https://brunothesatellite.github.io/sono-animaux/**

Ouvrir ce lien dans **Chrome ou Edge** sur ordinateur pour profiter aussi du sonomètre USB.

---

## Lancer le projet en local

Le projet est écrit en **HTML, CSS et JavaScript natifs**, sans dépendance ni étape de build.

Prérequis : [Node.js](https://nodejs.org/) (pour le petit serveur local fourni).

```bash
node server.js
```

Le serveur démarre sur **http://localhost:5173** (le port peut être changé avec la variable d'environnement `PORT`).

Ouvrir ensuite l'adresse dans **Chrome ou Edge** (recommandé pour le sonomètre USB), ou dans tout navigateur récent pour le mode micro / bruit simulé.

> Il est aussi possible d'ouvrir `index.html` directement, mais passer par `server.js` est recommandé, notamment pour les autorisations USB et micro.

---

## Organisation du projet

```
index.html          Page unique et interface (accueil, barre, réglages, album, bilan)
styles.css          Styles de l'interface et responsive
server.js           Petit serveur local sans dépendance (port 5173)
PLAN-DECORS.md      Plan de conception des décors, contenus et suivi de livraison
js/
  core.js           Socle : enregistrement des scènes, animaux, raretés, utilitaires
  draw.js           Outils de dessin Canvas (animaux, halos, particules, eau, etc.)
  app.js            Moteur du jeu : calme, apparitions, album, bilan, interface
  sonometer.js      Pilote du sonomètre USB (WebHID avec repli WebUSB)
  ambience.js       Ambiances sonores procédurales par décor (Web Audio)
  scenes/
    savane/         Un dossier par décor : animaux-*.js, animals-list.js, scene.js
    ferme/
    ...
    prehistoire/
```

Chaque décor est autonome dans `js/scenes/<id>/` : ses dessins d'animaux, sa liste d'espèces (nom, rareté, description, « où le voir », « le saviez-vous ? ») et sa scène (fond, occultants, particules, perchoirs, sons). Pour en savoir plus sur la conception des décors et les conventions d'ajout, consulter [`PLAN-DECORS.md`](PLAN-DECORS.md).

---

## Accessibilité et confort

- Interface en français, lisible sur ordinateur, tablette et mobile (mise en page adaptative).
- Contrastes soignés, textes alternatifs sur les icônes, annonces vocales discrètes (`aria-live`) pour les alertes de bruit et les messages.
- Mode plein écran et masquage automatique des contrôles pour une projection au tableau.
- Aucune publicité, aucun compte, aucun traceur, aucune connexion réseau nécessaire en dehors du chargement local des fichiers.
