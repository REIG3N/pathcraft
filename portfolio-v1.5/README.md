# Portfolio

Site vitrine de Ryan Bardat, développeur fullstack : projets, parcours et contact.

HTML, Tailwind CSS, JavaScript (ScrollReveal pour les apparitions). Déployé sur Netlify : https://ryan-bardat-portfolio.netlify.app

## Version 1.5

- Tailwind compilé (`assets/tailwind.css`) au lieu du CDN, plus rapide et sans avertissement en production
- Photo, intitulé « Développeur fullstack » et boutons dans l'en-tête
- Projets mis à jour avec leur statut (en cours, terminé, non maintenu...) et une vraie capture chacun
- Nouvelle section Parcours : expériences, formations et compétences
- CV à jour
- Formulaire de contact (Netlify Forms) avec validation en temps réel et envoi sans rechargement

## Modifier les styles

```bash
npm install
npm run build:css   # régénère assets/tailwind.css après un changement de classes
```
