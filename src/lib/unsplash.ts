export interface UnsplashPhoto {
  url: string
  alt: string
  author: string
  authorUrl: string
  photoUrl: string
}

// La clé Unsplash reste côté serveur, dans la fonction Netlify
export async function fetchPhoto(signal?: AbortSignal): Promise<UnsplashPhoto> {
  const response = await fetch('/.netlify/functions/unsplash', { signal })
  if (!response.ok) throw new Error(`Unsplash indisponible (${response.status})`)
  return (await response.json()) as UnsplashPhoto
}
