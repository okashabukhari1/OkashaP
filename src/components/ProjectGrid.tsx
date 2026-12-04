import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { asset, hasUrl, pad2, projects, statusOf } from '../data/projects'
import '../styles/cards.css'

const FILTERS = [
  { key: 'all', label: 'All', icon: 'bi-grid' },
  { key: 'html-css', label: 'HTML / CSS', icon: 'bi-filetype-html' },
  { key: 'js', label: 'JavaScript', icon: 'bi-filetype-js' },
  { key: 'react', label: 'React', icon: 'bi-code-slash' },
  { key: 'laravel', label: 'Laravel', icon: 'bi-layers' },
  { key: '3d', label: '3D', icon: 'bi-box' },
  { key: 'dotnet', label: '.NET', icon: 'bi-window' },
]

/** Filter bar + frosted sea-glass project cards. The whole card opens the case study;
 *  the round glass buttons open the live site / GitHub. */
export default function ProjectGrid() {
  const [filter, setFilter] = useState('all')
  const navigate = useNavigate()
  const go = (id: string) => navigate(`/projects/${encodeURIComponent(id)}`)

  return (
    <>
      <div className="filters-bar reveal" role="toolbar" aria-label="Filter projects">
        {FILTERS.map(f => (
          <button key={f.key} type="button" className={'pf-btn' + (filter === f.key ? ' active' : '')} aria-pressed={filter === f.key} onClick={() => setFilter(f.key)}>
            <i className={'bi ' + f.icon}></i> {f.label}
          </button>
        ))}
      </div>

      <div className="pc-grid" aria-live="polite">
        {projects.map((p, i) => {
          const st = statusOf(p.status)
          const show = filter === 'all' || (p.filters || []).includes(filter)
          return (
            <article
              key={p.id}
              // keep className fixed: the scroll reveal adds "visible" to it, and a changing
              // className would make React wipe that and hide the card
              className="pc-card reveal"
              data-wide={p.featured && filter === 'all' ? 'true' : undefined}
              style={show ? undefined : { display: 'none' }}
              role="link"
              tabIndex={0}
              aria-label={`${p.title} — ${p.shortDescription}`}
              onClick={e => { if (!(e.target as HTMLElement).closest('a')) go(p.id) }}
              onKeyDown={e => {
                if ((e.key === 'Enter' || e.key === ' ') && e.target === e.currentTarget) { e.preventDefault(); go(p.id) }
              }}
            >
              <div className="pc-media">
                <img src={asset(p.image)} alt={`${p.title} project preview`} loading="lazy" className="pc-img"
                  onError={e => e.currentTarget.remove()} />
                <span className={'pc-status status-' + st.cls}><i className={'bi ' + st.icon}></i> {p.status}</span>
                <span className="pc-num">{pad2(i + 1)}</span>
              </div>

              <div className="pc-body">
                <span className="pc-cat">{p.category}{p.featured && <em> · Featured</em>}</span>
                <h3 className="pc-title">{p.title}</h3>
                <p className="pc-desc">{p.shortDescription}</p>
                <div className="pc-tags">{(p.technologies || []).map(t => <span className="pc-tag" key={t}>{t}</span>)}</div>
                <div className="pc-foot">
                  <span className="pc-cta">View case study</span>
                  <div className="pc-actions">
                    {hasUrl(p.liveUrl) && (
                      <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="pc-btn" aria-label={`View ${p.title} live site`} title="View live"><i className="bi bi-globe2"></i></a>
                    )}
                    {hasUrl(p.githubUrl) && (
                      <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="pc-btn" aria-label={`View ${p.title} on GitHub`} title="View GitHub"><i className="bi bi-github"></i></a>
                    )}
                    <span className="pc-btn pc-go" aria-hidden="true"><i className="bi bi-arrow-up-right"></i></span>
                  </div>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </>
  )
}
