import data from './projects.json'

export type Project = (typeof data.projects)[number] & { featured?: boolean }

/** image paths in the JSON are relative to the site root */
export const asset = (p?: string) => (!p ? '' : /^(https?:)?\//.test(p) ? p : '/' + p)

export const projects: Project[] = data.projects

export function statusOf(status: string) {
  const s = status.toLowerCase()
  const cls = s === 'live' ? 'live' : s === 'completed' ? 'done' : 'dev'
  const icon = cls === 'live' ? 'bi-circle-fill' : cls === 'done' ? 'bi-check-circle-fill' : 'bi-hourglass-split'
  return { cls, icon }
}

export const hasUrl = (u?: string) => !!u && u !== '#'
export const pad2 = (n: number) => String(n).padStart(2, '0')
