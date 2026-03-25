export function usePosterUrl() {
  function getPosterUrl(path: string | null): string {
    if (!path) return 'https://placehold.co/200x300?text=No+Image'
    return 'https://image.tmdb.org/t/p/w200' + path
  }

  function getPosterUrlLarge(path: string | null): string {
    if (!path) return 'https://placehold.co/300x450?text=No+Image'
    return 'https://image.tmdb.org/t/p/w300' + path
  }

  return { getPosterUrl, getPosterUrlLarge }
}
