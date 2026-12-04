# SOPHIE — Espace enseignants

Portail statique, gratuit, sans compte, sans collecte de données.

## Publication GitHub Pages

Dans Settings → Pages, choisir **Deploy from a branch**, puis **main** et **/(root)**, puis Save.

Adresse prévue : https://thomastedunne.github.io/sophie/

## Applications

- Appréciations : https://thomastedunne.github.io/Sophie_Apprecia/
- Évaluation : https://sophie-eval.netlify.app/

Les applications sont indépendantes ; leurs propres conditions de connexion et leur stockage ne changent pas.

## PWA

Le manifeste utilise un périmètre relatif au portail. Le service worker met en cache exclusivement ses fichiers statiques et ne contrôle pas les autres applications. La navigation hors connexion du portail ne rend pas les applications distantes utilisables hors connexion.

Installation : bouton Installer ou menu du navigateur ; sur iOS, Safari → Partager → Sur l'écran d'accueil.

Publication initiale : GitHub Pages activé sur main, dossier racine.
