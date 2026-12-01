import { useEffect, useRef } from 'react'

// Ajoute la classe is-visible aux éléments .reveal quand ils entrent à l'écran.
// Les éléments ajoutés plus tard (filtre, chargement) sont pris en compte aussi.
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return
    if (!('IntersectionObserver' in window)) {
      root.querySelectorAll('.reveal').forEach((target) => target.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.15 },
    )
    const observeAll = () =>
      root
        .querySelectorAll('.reveal:not(.is-visible)')
        .forEach((target) => observer.observe(target))
    observeAll()

    const mutations = new MutationObserver(observeAll)
    mutations.observe(root, { childList: true, subtree: true })

    return () => {
      observer.disconnect()
      mutations.disconnect()
    }
  }, [])

  return ref
}
