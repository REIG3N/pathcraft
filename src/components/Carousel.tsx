import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type TouchEvent,
} from 'react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import { wrapIndex } from '../lib/carousel'

export interface Slide {
  id: string
  image: string
  alt: string
  title: string
  caption: string
}

interface CarouselProps {
  slides: Slide[]
  intervalMs?: number
  onSelect?: (id: string) => void
}

const SWIPE_THRESHOLD_PX = 40

function prefersReducedMotion(): boolean {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
}

// Carrousel codé sans bibliothèque : boutons, points, flèches du clavier, glisser au doigt,
// défilement automatique mis en pause au survol, au focus ou par le bouton pause.
function Carousel({ slides, intervalMs = 5000, onSelect }: CarouselProps) {
  const [current, setCurrent] = useState(0)
  const [playing, setPlaying] = useState(() => !prefersReducedMotion())
  const [hovered, setHovered] = useState(false)
  const touchStartX = useRef<number | null>(null)

  const goTo = useCallback(
    (index: number) => setCurrent(wrapIndex(index, slides.length)),
    [slides.length],
  )

  useEffect(() => {
    if (!playing || hovered || slides.length < 2) return
    const timer = window.setInterval(
      () => setCurrent((index) => wrapIndex(index + 1, slides.length)),
      intervalMs,
    )
    return () => window.clearInterval(timer)
  }, [playing, hovered, intervalMs, slides.length])

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key === 'ArrowRight') goTo(current + 1)
    if (event.key === 'ArrowLeft') goTo(current - 1)
  }

  function handleTouchEnd(event: TouchEvent) {
    if (touchStartX.current === null) return
    const delta = event.changedTouches[0].clientX - touchStartX.current
    if (Math.abs(delta) > SWIPE_THRESHOLD_PX) goTo(current + (delta < 0 ? 1 : -1))
    touchStartX.current = null
  }

  if (slides.length === 0) return null
  const slide = slides[current]

  return (
    <section
      aria-roledescription="carrousel"
      aria-label="Captures des projets"
      className="overflow-hidden rounded-2xl border border-line bg-surface"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setHovered(true)}
      onBlurCapture={() => setHovered(false)}
      onKeyDown={handleKeyDown}
    >
      <div
        className="relative aspect-[16/9] overflow-hidden bg-bg"
        onTouchStart={(event) => (touchStartX.current = event.touches[0].clientX)}
        onTouchEnd={handleTouchEnd}
      >
        {slides.map((item, index) => (
          <div
            key={item.id}
            role="group"
            aria-roledescription="diapositive"
            aria-label={`${index + 1} sur ${slides.length} : ${item.title}`}
            aria-hidden={index !== current}
            className={`absolute inset-0 transition-opacity duration-500 ${index === current ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
          >
            <img
              src={item.image}
              alt={item.alt}
              className="h-full w-full object-cover object-top"
              loading={index === 0 ? 'eager' : 'lazy'}
            />
          </div>
        ))}
        <button
          type="button"
          onClick={() => goTo(current - 1)}
          aria-label="Diapositive précédente"
          className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-bg/80 p-2 text-fg backdrop-blur-sm transition-colors hover:bg-bg"
        >
          <ChevronLeft size={18} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => goTo(current + 1)}
          aria-label="Diapositive suivante"
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-bg/80 p-2 text-fg backdrop-blur-sm transition-colors hover:bg-bg"
        >
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-4">
        <div aria-live={playing && !hovered ? 'off' : 'polite'}>
          {onSelect ? (
            <button
              type="button"
              onClick={() => onSelect(slide.id)}
              className="text-left hover:text-accent"
            >
              <span className="font-medium">{slide.title}</span>
              <span className="text-muted"> · {slide.caption}</span>
            </button>
          ) : (
            <p>
              <span className="font-medium">{slide.title}</span>
              <span className="text-muted"> · {slide.caption}</span>
            </p>
          )}
        </div>
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5" role="group" aria-label="Choisir une diapositive">
            {slides.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => goTo(index)}
                aria-label={`Afficher ${item.title}`}
                aria-current={index === current}
                className={`h-2 w-2 rounded-full transition-colors ${index === current ? 'bg-fg' : 'bg-line hover:bg-muted'}`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setPlaying((value) => !value)}
            aria-label={playing ? 'Mettre en pause le défilement' : 'Reprendre le défilement'}
            className="rounded-md p-1.5 text-muted transition-colors hover:bg-surface-2 hover:text-fg"
          >
            {playing ? (
              <Pause size={14} aria-hidden="true" />
            ) : (
              <Play size={14} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </section>
  )
}

export default Carousel
