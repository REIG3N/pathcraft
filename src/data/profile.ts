import { asset } from '../lib/asset'
export const profile = {
  name: 'Ryan Bardat',
  title: 'Développeur fullstack',
  location: 'Colombes, Île-de-France',
  email: 'ryan.bardat.123@gmail.com',
  github: 'https://github.com/REIG3N',
  githubUser: 'REIG3N',
  linkedin: 'https://www.linkedin.com/in/ryan-bardat-177b38222',
  cv: asset('/cv/CV_Ryan_Bardat.pdf'),
  photo: asset('/images/ryan.jpg'),
  portrait: asset('/images/ryan-portrait.jpg'),
  intro: 'Angular, React et TypeScript côté front, API REST et Docker côté serveur.',
  bio: [
    'Un an chez VIR by JP sur BTB Horizon, un SaaS de suivi de livraisons utilisé par des enseignes comme Leroy Merlin. Front en Angular, back en .NET.',
    'Avant ça, un stage chez BIVILINK sur la refonte du site Wikiway.',
    'Je travaille avec Claude Code et Cursor au quotidien.',
  ],
  outside: [
    'Kickboxing et MMA',
    'Un serveur auto-hébergé',
    'Arch Linux',
    'Domotique et électronique',
  ],
}
