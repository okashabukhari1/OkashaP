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

/** The showcase shown on the home page ("Recent projects") and in the footer's Work column,
 *  in display order, with the short labels used on the home rows. */
const SHOWCASE = [
  { id: 'ebike-interactive', name: 'Interactive E‑Bike', stack: 'HTML · JS · 3D', icon: 'bi-bicycle' },
  { id: 'nizaliah-animation', name: 'Nizaliah Experience', stack: 'HTML · CSS · JS', icon: 'bi-stars' },
  { id: 'furevercare', name: 'FureverCare', stack: 'React · Tailwind', icon: 'bi-heart' },
  { id: 'travel-smart', name: 'Travel Smart', stack: 'React · Tailwind', icon: 'bi-airplane' },
  { id: 'madrasa-darul-falah', name: 'Madrasa Dar‑ul‑Falah', stack: 'Laravel · MySQL', icon: 'bi-book' },
  { id: 'picnic-games', name: 'Picnic Games', stack: 'HTML · CSS · JS', icon: 'bi-controller' },
] as const

export const featured = SHOWCASE.map(s => {
  const project = projects.find(p => p.id === s.id)
  if (!project) throw new Error(`featured project "${s.id}" is missing from projects.json`)
  return { ...s, project }
})
