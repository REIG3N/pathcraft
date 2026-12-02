// Préfixe un fichier de public/ avec la base du site ('/' sur Netlify, '/pathcraft/' sur GitHub Pages)
export function asset(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
}
