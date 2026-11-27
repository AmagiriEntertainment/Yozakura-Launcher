export const OWNER = 'AmagiriEntertainment'
export const REPO = 'Yozakura-Launcher'
export const REPO_URL = `https://github.com/${OWNER}/${REPO}`
export const API = `https://api.github.com/repos/${OWNER}/${REPO}`

export async function githubFetch<T>(url: string): Promise<T> {
  const response = await fetch(url, { headers: { Accept: 'application/vnd.github+json' } })
  if (!response.ok) {
    if (response.status === 403) throw new Error('GitHub API rate limit reached. Please try again later or open the repository directly.')
    if (response.status === 404) throw new Error('The requested GitHub resource was not found.')
    throw new Error(`GitHub request failed (${response.status}).`)
  }
  return response.json() as Promise<T>
}

export function formatBytes(bytes: number) {
  if (!bytes) return 'Size unavailable'
  const units = ['B', 'KB', 'MB', 'GB']
  const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1)
  return `${(bytes / 1024 ** index).toFixed(index === 0 ? 0 : 1)} ${units[index]}`
}
export function formatDate(date?: string) {
  if (!date) return 'Date unavailable'
  return new Intl.DateTimeFormat('en', { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(date))
}
