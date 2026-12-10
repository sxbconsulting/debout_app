# Debout ! — le réveil qui exige des pompes

Version originale inspirée de la vidéo « I Rebuilt Alarmy… » (Buildercult, 4 déc. 2026).
Rôle : **démo fil rouge de la masterclass « Créer une app avec Claude »**. Les étudiants la reproduisent puis la personnalisent (nom, couleurs, personnage, répliques, nombre de pompes).

## Cadrage

- **Qui** : étudiants post-bac de la masterclass (ils l'installent sur leur téléphone).
- **Problème n°1** : on éteint son réveil en dormant à moitié et on se recouche.
- **Action clé** : faire X pompes devant le téléphone pour « valider » son réveil.

## Scope

| DEDANS | Pourquoi |
|---|---|
| Mission pompes vérifiée par la caméra : squelette affiché, statut « je te vois », comptage | C'est la promesse du produit (demande de Billal : vérifier vraiment le mouvement) |
| Mission calcul mental (5 additions/soustractions) | Ajoutée avant le test, pour ceux qui ne peuvent pas faire de pompes |
| Mission chasse à l'objet (tasse, fourchette, bol…) vérifiée par la caméra arrière | Ajoutée avant le test. Les clés ne sont pas reconnues par le détecteur (liste COCO) |
| Mode nez sur l'écran | Secours si la caméra échoue, sans vérification |
| Coach personnage qui crie, compte à voix haute, relance si tu t'arrêtes | Le différenciant de la vidéo : on ne s'entraîne pas avec un compteur |
| Série de jours + coach qui grandit / boude si tu rates | La raison de revenir le lendemain |
| Écran « Brancher sur mon réveil » (Raccourcis iPhone, Routines Android) | Contournement de la limite des webapps |
| L'alarme continue dans l'app (ouverte par le réveil) : bips dès le tap, sans arrêt jusqu'à la fin de la mission, pas de bouton « Abandonner » (réglage `ALARME.sansPause`) | Sans ça, le réveil s'arrête avant l'app et on peut se recoucher |
| Réveil de secours iPhone (option) : 2ᵉ réveil 10 min plus tard, coupé par le raccourci « Debout OK » à la fin de la mission | Parade la plus solide contre le recouchage, au prix de 2 raccourcis à créer |
| Personnalisation (nom, répliques, nb de pompes, voix) | C'est l'exercice des étudiants |
| Partage de la victoire (image story 1080×1920) | Graine de bouche-à-oreille |
| PWA installable (manifest + service worker) | Demande explicite : webapp sur téléphone |

| DEHORS | Motif |
|---|---|
| Sonnerie déclenchée par l'app elle-même | Impossible en webapp téléphone verrouillé (surtout iOS). Le réveil natif fait ce travail |
| App native iOS / App Store | Hors stack, et interdit avant le test des 5 personnes |
| Clip vidéo « toi + le coach » | Lourd (enregistrement + montage), à faire seulement si le test passe |
| Animation du personnage image par image (56 frames) | Le SVG qui s'écrase suit déjà tes mouvements, suffisant pour valider |
| Voix enregistrée (ElevenLabs) | La synthèse vocale du téléphone suffit pour le MVP |
| Comptes, Supabase, classement entre amis | Aucune donnée à partager pour valider l'hypothèse ; localStorage suffit |
| Paiement / abonnement | Stripe pas maîtrisé, et inutile avant validation |
| Autres missions (secouer, photo libre, QR code) | Trois missions suffisent largement pour tester |

## Stack

`index.html` unique (JS vanilla, localStorage) + `manifest.webmanifest` + `sw.js` + icônes (`icone.svg`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`).
Les 2 petits fichiers en plus sont le minimum exigé par les téléphones pour « installer » une webapp.
Détection du corps : MediaPipe Pose (Google) via CDN, l'image ne quitte jamais le téléphone.
Design (v1.0) : noir et blanc, mode clair ou sombre au choix (bouton lune/soleil). Le coach s'appelle Napoléon : il saute à chaque pompe, prend des galons et des médailles avec la série. Règle de lecture : plein = c'est bon, pointillé = pas encore.

## Mettre en ligne (GitHub Pages, compte sxbconsulting)

1. Dépôt **public** `debout_app` sur github.com/sxbconsulting (déjà créé).
2. Les fichiers de l'app sont à la racine du dépôt.
3. Settings > Pages > Branch `main` / root > Save.
4. L'app vit sur `https://sxbconsulting.github.io/debout_app/` (HTTPS obligatoire pour la caméra).
5. À chaque mise à jour : changer `APP_VERSION` dans index.html et `CACHE` dans sw.js.

## Monétisation (pas à coder maintenant)

- **Lead magnet** : l'app est la démo concrète qui vend la masterclass et le bootcamp (« en 3 h, tu repars avec CETTE app sur ton téléphone »).
- **Template vendu** : kit « ton app réveil à personnaliser » + prompts, vendable en produit numérique sans Stripe (Gumroad, Ulule, Lemon Squeezy).
- **Plus tard** : version perso premium (coachs supplémentaires). Nécessite un paiement, donc après validation.

## Test de validation

Distribuer à 5 étudiants. Sans relance, compter ceux qui font **au moins 3 missions sur les 7 premiers matins**.
3 sur 5 ou plus : on continue (itérations ci-dessous). Moins de 3 : on garde l'app comme démo de cours, sans rien construire de plus.

## Itérations possibles (valeur / effort)

1. **Défi de classe** (forte valeur, effort moyen) : code de groupe `XX-1234` + Supabase, chacun voit la série des autres le matin.
2. ~~Carte de victoire en image~~ : faite en v1.0 (image 1080×1920 avec le coach, l'heure et la série).
3. **Clip vidéo toi + le coach** (forte valeur virale, effort élevé) : seulement si le test passe.

## Personnaliser (pour les étudiants)

Tout est en haut du `<script>` de index.html, aux lignes marquées `PERSONNALISE` : nom et répliques du coach, `MATH` (nombre de calculs, taille des nombres), `HUNT` et `OBJECTS` (objets à chercher, en anglais côté détecteur), couleurs dans le `:root` du CSS (`--bg` et `--fg`, et leur inverse pour le mode sombre).
Ajouter `?debug=1` à l'URL affiche les chiffres du détecteur (angle du coude, objets vus).
