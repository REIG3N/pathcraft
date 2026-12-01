// Index suivant/précédent qui boucle aux extrémités
export function wrapIndex(index: number, length: number): number {
  if (length === 0) return 0
  return ((index % length) + length) % length
}
