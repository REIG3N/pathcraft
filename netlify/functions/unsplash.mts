// Fonction Netlify : renvoie une photo aléatoire de salle de boxe depuis l'API Unsplash.
// La clé reste côté serveur (variable d'environnement UNSPLASH_ACCESS_KEY sur Netlify).

interface UnsplashApiPhoto {
  alt_description: string | null
  urls: { raw: string }
  links: { html: string }
  user: { name: string; links: { html: string } }
}

const UTM = 'utm_source=pathcraft&utm_medium=referral'

export default async (): Promise<Response> => {
  const key = process.env.UNSPLASH_ACCESS_KEY
  if (!key) {
    return Response.json({ error: 'UNSPLASH_ACCESS_KEY manquante' }, { status: 500 })
  }

  const response = await fetch(
    'https://api.unsplash.com/photos/random?query=boxing%20gym&orientation=landscape&content_filter=high',
    { headers: { Authorization: `Client-ID ${key}`, 'Accept-Version': 'v1' } },
  )
  if (!response.ok) {
    return Response.json({ error: `Unsplash a répondu ${response.status}` }, { status: 502 })
  }

  const photo = (await response.json()) as UnsplashApiPhoto
  return Response.json(
    {
      // Image servie directement par Unsplash (obligatoire selon leurs règles), redimensionnée
      url: `${photo.urls.raw}&w=1920&q=70&fm=jpg&fit=crop`,
      alt: photo.alt_description ?? 'Salle de boxe',
      author: photo.user.name,
      authorUrl: `${photo.user.links.html}?${UTM}`,
      photoUrl: `${photo.links.html}?${UTM}`,
    },
    // Une nouvelle photo au plus toutes les 10 minutes, pour rester sous la limite de 50 requêtes par heure
    { headers: { 'Cache-Control': 'public, max-age=600' } },
  )
}
