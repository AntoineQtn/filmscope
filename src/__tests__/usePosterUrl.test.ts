import { describe, it, expect } from 'vitest'
import { usePosterUrl } from '@/composables/usePosterUrl'

describe('usePosterUrl', () => {
  const { getPosterUrl, getPosterUrlLarge } = usePosterUrl()

  it('retourne une URL complète pour un chemin valide', () => {
    const url = getPosterUrl('/inception.jpg')
    expect(url).toBe('https://image.tmdb.org/t/p/w200/inception.jpg')
  })

  it('retourne le placeholder si le chemin est null', () => {
    const url = getPosterUrl(null)
    expect(url).toBe('https://placehold.co/200x300?text=No+Image')
  })

  it('getPosterUrlLarge retourne une URL en w300', () => {
    const url = getPosterUrlLarge('/inception.jpg')
    expect(url).toBe('https://image.tmdb.org/t/p/w300/inception.jpg')
  })

  it('getPosterUrlLarge retourne le placeholder si null', () => {
    const url = getPosterUrlLarge(null)
    expect(url).toBe('https://placehold.co/300x450?text=No+Image')
  })
})
