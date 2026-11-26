import { useEffect } from 'react'
import { SITE } from '../data/site'

interface Props {
  title: string
  description: string
  path: string
  image?: string
  noindex?: boolean
  jsonLd?: object | object[]
}

function upsert(selector: string, create: () => HTMLElement, attr: string, value: string) {
  let el = document.head.querySelector<HTMLElement>(selector)
  if (!el) {
    el = create()
    document.head.appendChild(el)
  }
  el.setAttribute(attr, value)
}
const meta = (key: 'name' | 'property', name: string, content: string) =>
  upsert(`meta[${key}="${name}"]`, () => {
    const m = document.createElement('meta')
    m.setAttribute(key, name)
    return m
  }, 'content', content)

/** Metadados por página: title, description, canonical, Open Graph, Twitter e JSON-LD. */
export default function Seo({ title, description, path, image = '/assets/hero/hero-principal.webp', noindex, jsonLd }: Props) {
  const url = SITE.url + path
  const img = image.startsWith('http') ? image : SITE.url + image
  const ld = JSON.stringify(jsonLd ?? null)

  useEffect(() => {
    document.title = title
    meta('name', 'description', description)
    meta('name', 'robots', noindex ? 'noindex,nofollow' : 'index,follow,max-image-preview:large')
    meta('property', 'og:type', 'website')
    meta('property', 'og:locale', 'pt_BR')
    meta('property', 'og:site_name', SITE.nome)
    meta('property', 'og:title', title)
    meta('property', 'og:description', description)
    meta('property', 'og:url', url)
    meta('property', 'og:image', img)
    meta('name', 'twitter:card', 'summary_large_image')
    meta('name', 'twitter:title', title)
    meta('name', 'twitter:description', description)
    meta('name', 'twitter:image', img)
    upsert('link[rel="canonical"]', () => {
      const l = document.createElement('link')
      l.rel = 'canonical'
      return l
    }, 'href', url)

    document.getElementById('ld-json')?.remove()
    if (ld !== 'null') {
      const s = document.createElement('script')
      s.type = 'application/ld+json'
      s.id = 'ld-json'
      s.text = ld
      document.head.appendChild(s)
    }
  }, [title, description, url, img, noindex, ld])

  return null
}
