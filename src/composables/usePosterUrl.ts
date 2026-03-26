export function usePosterUrl() {
  /**
   * Constructs a complete URL for fetching the poster image.
   *
   * @param {string | null} path - The relative path of the poster image or null if no image is available.
   * @return {string} A complete URL for the poster image. Returns a placeholder URL if the path is null or empty.
   */
  function getPosterUrl(path: string | null): string {
    if (!path) return 'https://placehold.co/200x300?text=No+Image'
    return 'https://image.tmdb.org/t/p/w200' + path
  }

  /**
   * Generates a large poster URL using a given path. If the path is null or undefined, it returns a default placeholder URL.
   *
   * @param {string | null} path - The relative path to the poster image. Can be null if no path is provided.
   * @return {string} The full URL to the large poster image or a placeholder image if the path is null.
   */
  function getPosterUrlLarge(path: string | null): string {
    if (!path) return 'https://placehold.co/300x450?text=No+Image'
    return 'https://image.tmdb.org/t/p/w300' + path
  }

  return { getPosterUrl, getPosterUrlLarge }
}
