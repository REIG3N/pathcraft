import type { SkillGroup } from '../types'

export const skillGroups: SkillGroup[] = [
  {
    title: 'Front',
    items: ['Angular', 'React', 'TypeScript', 'Vue', 'React Native', 'Tailwind', 'HTML et CSS'],
  },
  {
    title: 'Back',
    items: ['API REST', 'Node.js', 'Python', '.NET (consommation d’API)', 'Supabase'],
  },
  { title: 'Systèmes', items: ['Linux', 'Docker et Compose', 'Nginx', 'Bash', 'Git'] },
  { title: 'Outils', items: ['Claude Code', 'Cursor', 'Figma', 'Vitest', 'MediaPipe et OpenCV'] },
]
