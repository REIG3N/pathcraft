import { useEffect, useState } from 'react'
import { fetchPhoto, type UnsplashPhoto as Photo } from '../lib/unsplash'

// Photo aléatoire tirée de l'API Unsplash (via la fonction Netlify), avec le crédit demandé par Unsplash.
// Sans réponse de l'API, rien ne s'affiche.
function UnsplashPhoto({ className = '' }: { className?: string }) {
  const [photo, setPhoto] = useState<Photo | null>(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const controller = new AbortController()
    fetchPhoto(controller.signal)
      .then(setPhoto)
      .catch(() => setPhoto(null))
    return () => controller.abort()
  }, [])

  if (!photo) return null

  return (
    <figure className={className}>
      <img
        src={photo.url}
        alt={photo.alt}
        onLoad={() => setLoaded(true)}
        className={`aspect-[3/2] w-full rounded-xl object-cover transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
      />
      <figcaption className="mono mt-2 text-xs text-muted">
        Photo de{' '}
        <a
          href={photo.authorUrl}
          target="_blank"
          rel="noreferrer"
          className="underline hover:text-fg"
        >
          {photo.author}
        </a>{' '}
        sur{' '}
        <a
          href={photo.photoUrl}
          target="_blank"
          rel="noreferrer"
          className="underline hover:text-fg"
        >
          Unsplash
        </a>
      </figcaption>
    </figure>
  )
}

export default UnsplashPhoto
