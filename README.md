# PUB_Express - Studio de Publicités Vidéos Commerciales

Bienvenue sur le projet officiel de **PUB_Express**, une plateforme web conçue selon les règles de l'art du développement web moderne (HTML5 sémantique, CSS modulaire, JavaScript Vanilla optimisé, Responsive Design et SEO-ready).

Ce site est spécialement conçu pour la présentation et la commande de **spots publicitaires vidéos à fort impact** (TikTok Ads, Reels Instagram, Facebook Ads, Statuts WhatsApp et vidéos d'entreprise).

---

## Contact WhatsApp Officiel
* **Numéro WhatsApp configuré :** `+237 677 309 692`
* **Lien direct WhatsApp :** [https://wa.me/237677309692](https://wa.me/237677309692)
* Tous les boutons du site redirigent directement vers ce numéro avec des messages pré-remplis selon le format ou la formule sélectionnée.

---

## Grille Tarifaire Accessible (Adaptée au Marché Local)

* **Pack Starter :** `15 000 FCFA` (~23 €)
  - 3 Vidéos publicitaires (15s à 30s)
  - Accroche percutante dans les 3 premières secondes
  - Sous-titres animés et lisibles sur mobile
  - Musique libre de droits
  - Format 9:16 (TikTok, Reels, Statuts WhatsApp)
  - Livraison standard en 48h, deux séries de retouches

* **Pack Croissance Pro :** `39 000 FCFA` (~60 €)
  - 6 Vidéos publicitaires complètes
  - 3 Variations d'accroches pour comparer l'efficacité
  - Voix-off studio incluse
  - Formats 9:16 Vertical + Déclinaison 1:1 Carré
  - Livraison rapide en 24h à 48h
  - Retouches jusqu'à validation

* **Pack Mensuel Suivi :** `79 000 FCFA` (~120 €) / mois
  - 6 à 10 Vidéos publicitaires par mois
  - Proposition d'idées de scénarios chaque semaine
  - Voix-off incluse sur chaque vidéo
  - Canal WhatsApp dédié et prioritaire
  - Traitement sous 24h pour les promotions urgentes

---

## Fonctionnalités Clés du Site

1. **Design Professionnel & Finition Studio :**
   - Élimination des artifices visuels génériques (aucun emoji cliché en guise d'icône, pas de stickers cartoon).
   - Utilisation exclusive d'icônes vectorielles SVG épurées.
   - Balisage HTML5 sémantique, métadonnées OpenGraph complètes pour WhatsApp et balises Schema.org JSON-LD.
   - Design System sobre aux contrastes soignés, respectant l'art de l'architecture web.

2. **Carrousel Vidéo de Réalisations :**
   - Défilement tactile fluide (swipe sur mobile, drag à la souris sur ordinateur).
   - Filtres par catégories (*Toutes, Boutiques & Produits, TikTok & Reels, Restauration, Immobilier, Entreprises*).
   - Lecteur vidéo intégré avec contrôles (Play/Pause, son, jauge de progression).
   - **Moteur Canvas Studio :** En l'absence temporaire de fichiers MP4 locaux, le moteur graphique affiche un rendu de régie de post-production réaliste (timecode REC, spectre audio réactif, HUD caméra) pour une démonstration immédiate.
   - **Mode Plein Écran (Modal) :** Zoom sur chaque réalisation avec détails techniques et bouton de commande direct sur WhatsApp.

3. **Simulateur de Devis Express Interactif :**
   - Permet à vos prospects de configurer leur projet (Type de spot, quantité, durée, voix-off, acteur UGC, délai express).
   - Calcule automatiquement le tarif révisé en **FCFA** et en **Euros (€)**.
   - Transmet en un clic le devis structuré sur votre WhatsApp.

---

## Structure du Projet

```text
PUB Express 2/
├── index.html                   # Page d'accueil sémantique et optimisée SEO
├── css/
│   ├── style.css                # Design system global, typographie, grille responsive
│   ├── carousel.css             # Styles dédiés au carrousel vidéo tactile
│   └── modal.css                # Styles du lecteur vidéo plein écran
├── js/
│   ├── main.js                  # Navigation, calculateur de devis, contact form & WhatsApp
│   ├── carousel.js              # Moteur tactile du carrousel vidéo avec icônes SVG
│   └── demo-videos.js           # Moteur studio canvas (timecode, HUD, spectre audio)
├── assets/
│   ├── images/
│   │   ├── logo.svg             # Logo vectoriel officiel PUB_Express
│   │   └── favicon.svg          # Favicon officiel
│   └── videos/                  # Dossier pour vos propres vidéos MP4/WebM
│       └── README.txt           # Instructions de nommage des vidéos
└── README.md                    # Documentation complète du projet
```

---

## Comment Lancer et Prévisualiser le Site

### Option 1 : Directement dans votre navigateur
Double-cliquez simplement sur le fichier `index.html` pour l'ouvrir dans Google Chrome, Mozilla Firefox, Safari ou Microsoft Edge.

### Option 2 : Avec le serveur local Python
Ouvrez un terminal dans le dossier du projet et lancez :

```bash
python3 -m http.server 8080
```

Puis ouvrez votre navigateur à l'adresse :
👉 **`http://localhost:8080`**

---

## Comment Ajouter vos Propres Vidéos de Réalisations

Pour afficher vos vraies vidéos clients dans le carrousel :

1. Déposez vos fichiers `.mp4` ou `.webm` dans le dossier `assets/videos/`.
   * Exemples : `realisation1.mp4`, `realisation2.mp4`, `realisation3.mp4`, etc.
2. Pour modifier les titres et descriptions, ouvrez `index.html` et personnalisez les attributs de la carte correspondante.

---

## Crédits design

Direction et passe de finition réalisées avec la méthode **unslop** de [Damir Sokolovsky](https://x.com/heydamir) ([heydamir.design/unslop](https://heydamir.design/unslop)), sous licence CC BY 4.0.

---

© 2026 **PUB_Express** - Conçu pour valoriser votre savoir-faire vidéo auprès de vos clients.
