# PathCraft

Portfolio personnel réalisé pour le module C2W-CBI1 de l'ETNA.

React 19, TypeScript, Vite, Tailwind CSS v4, react-router. Déployé sur Netlify.

## Pages

- `/` accueil : présentation, projet principal et sélection de projets
- `/about` à propos : photo, bio, expériences en frise, compétences, en dehors du code
- `/portfolio` : carrousel des projets phares, filtres par technologie, fiche détaillée de chaque projet, derniers dépôts GitHub

## Fonctionnalités

Demandées par le sujet :

- 3 pages responsive (mobile, tablette, ordinateur)
- formulaire de contact (nom, e-mail, message) avec message de confirmation
- carrousel : boutons, points, flèches du clavier, glisser au doigt, défilement automatique avec pause

Bonus :

- validation en temps réel du formulaire (erreurs affichées après avoir quitté le champ, compteur de caractères)
- envoi AJAX vers Netlify Forms, sans rechargement de page
- frise chronologique des expériences
- fenêtre modale par projet (`<dialog>` natif)
- API GitHub : derniers dépôts publics, mis en cache 1 h
- API Unsplash : photo aléatoire sur la page à propos, via une fonction Netlify qui garde la clé côté serveur
- apparition des sections au défilement
- mode sombre / clair (palettes Everforest et Everblush), mémorisé
- raccourcis clavier : `g h`, `g a`, `g p`, `g c`, `t`, `?`
- `prefers-reduced-motion` respecté, navigation au clavier, lien d'évitement

## Lancer le projet

```sh
npm install
npm run dev          # http://localhost:5173
npm test             # tests Vitest
npm run build        # build dans dist/
```

Le formulaire et la photo Unsplash ne fonctionnent qu'une fois déployés sur Netlify
(ou avec `netlify dev`). En local, la photo Unsplash ne s'affiche pas.

## Déploiement

Netlify lit `netlify.toml` : build `npm run build`, dossier `dist`, fonctions dans `netlify/functions`.

Variable d'environnement à définir dans Netlify (Site configuration > Environment variables) :

- `UNSPLASH_ACCESS_KEY` : clé d'accès de l'application Unsplash

## Structure

```
src/
  components/   barre de navigation, formulaire, carrousel, modale, cartes...
  data/         profil, projets, compétences, parcours
  hooks/        thème, apparition au défilement, raccourcis clavier
  lib/          validation, envoi du formulaire, API GitHub et Unsplash
  pages/        Home, About, Portfolio, NotFound
netlify/functions/unsplash.mts
```

## Comparaison avec mon précédent portfolio

Le dossier `portfolio-v1.5/` contient mon portfolio précédent (HTML, Tailwind, JavaScript), mis à jour avec les mêmes projets, le parcours et le CV. Il est là pour comparer les deux approches : site d'une page avec bandes de couleur d'un côté, application React à trois pages de l'autre.

```sh
cd portfolio-v1.5 && python3 -m http.server 8000   # http://localhost:8000
```


## Déploiement sur GitHub Pages

Le site est aussi publié sur GitHub Pages : https://reig3n.github.io/pathcraft/

- `npm run build:pages` compile le site avec la base `/pathcraft/` (mode `pages` dans `vite.config.ts`).
- Le workflow `.github/workflows/pages.yml` compile et publie le site à chaque push sur `main`. Il copie `index.html` en `404.html` pour que les routes (`/about`, `/portfolio`) marchent au rechargement.
- Dans le dépôt GitHub : Settings > Pages > Source : **GitHub Actions**.
- Limites : GitHub Pages n'héberge que des fichiers statiques. Le formulaire de contact (Netlify Forms) et la photo Unsplash (fonction Netlify) ne marchent que sur la version Netlify.
