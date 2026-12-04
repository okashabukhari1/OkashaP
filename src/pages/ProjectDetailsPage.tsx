import { Link, useParams } from 'react-router-dom'
import { usePage } from '../lib/usePage'
import { asset, hasUrl, pad2, projects, statusOf } from '../data/projects'
import '../styles/pages/project-details.css'

export default function ProjectDetailsPage() {
  const { id = '' } = useParams()
  const index = projects.findIndex(p => p.id === id)
  const ref = usePage([id])

  if (index < 0) {
    return (
      <div className="pg-details" ref={ref}>
        <main>
          <div style={{ minHeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div className="error-container fade-in">
              <div className="error-icon"><i className="bi bi-exclamation-triangle"></i></div>
              <h1>Project Not Found</h1>
              <p>The project you are looking for does not exist or has been removed.</p>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link to="/projects" className="btn-primary"><i className="bi bi-arrow-left"></i> Back to Projects</Link>
                <Link to="/" className="btn-ghost"><i className="bi bi-house"></i> Go Home</Link>
              </div>
            </div>
          </div>
        </main>
      </div>
    )
  }

  const project = projects[index]
  const n = projects.length
  const st = statusOf(project.status)
  const live = hasUrl(project.liveUrl)
  const git = hasUrl(project.githubUrl)
  const host = live ? project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '') : 'in-development.local'
  const prev = projects[(index - 1 + n) % n]
  const more = [1, 2, 3].map(k => projects[(index + k) % n])
    .filter((p, i, arr) => p.id !== project.id && arr.findIndex(q => q.id === p.id) === i)
  const techs = project.technologies || []
  const features = project.features || []

  return (
    <div className="pg-details" ref={ref} key={project.id}>
      <main id="projectContent">
        <section className="pd-hero">
          <div className="pd-frame">
            <div className="blob blob-1"></div><div className="blob blob-2"></div><div className="hero-grain"></div>
            <div className="pd-top">
              <Link to="/projects" className="pd-back"><i className="bi bi-arrow-left"></i> All projects</Link>
              <span className="pd-count">Project <b>{pad2(index + 1)}</b> / {pad2(n)}</span>
            </div>
            <div className="pd-head">
              <div className="pd-cat fade-in">{project.category}</div>
              <h1 className="pd-title fade-in fade-in-delay-1">{project.title}</h1>
              <p className="pd-short fade-in fade-in-delay-2">{project.shortDescription}</p>
              <div className="pd-actions fade-in fade-in-delay-3">
                {live && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-white">Live demo <i className="bi bi-arrow-up-right"></i></a>}
                {git && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-line"><i className="bi bi-github"></i> Source on GitHub</a>}
                <span className={'pd-status status-' + st.cls}><i className={'bi ' + st.icon}></i> {project.status}</span>
              </div>
            </div>
            <div className="pd-browser fade-in fade-in-delay-2">
              <div className="pd-bar">
                <span className="dots"><i></i><i></i><i></i></span>
                <span className="pd-url"><i className="bi bi-lock-fill"></i> {host}</span>
                <span className="pd-bar-sp"></span>
              </div>
              <div className="pd-shot"><img src={asset(project.heroImage || project.image)} alt={`${project.title} — ${project.category} screenshot`} fetchPriority="high" /></div>
            </div>
          </div>
        </section>

        <section className="section paper pd-overview">
          <div className="container pd-grid">
            <aside className="pd-meta reveal">
              <div className="pd-meta-row"><span>Status</span><b className={'status-' + st.cls}><i className={'bi ' + st.icon}></i> {project.status}</b></div>
              <div className="pd-meta-row"><span>Category</span><b>{project.category}</b></div>
              <div className="pd-meta-row"><span>Stack</span><b>{techs.length} technologies</b></div>
              <div className="pd-meta-row"><span>Role</span><b>Design &amp; development</b></div>
              <div className="pd-meta-links">
                {live
                  ? <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary"><i className="bi bi-box-arrow-up-right"></i> Visit site</a>
                  : <span className="pd-soon"><i className="bi bi-hourglass-split"></i> Live demo coming soon</span>}
                {git && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost"><i className="bi bi-github"></i> GitHub</a>}
              </div>
            </aside>
            <div className="pd-body">
              <span className="eyebrow reveal">/ Overview</span>
              <p className="pd-desc reveal">{project.fullDescription}</p>
              <div className="pd-stack reveal">
                <h2 className="pd-h">Built with</h2>
                <div className="pd-chips">{techs.map(t => <span key={t}>{t}</span>)}</div>
              </div>
              <div className="pd-features">
                <h2 className="pd-h reveal">Key features</h2>
                <ol className="pd-flist" data-draw-track="" data-draw-nodes=".pd-fnode" data-draw-amp="0">
                  {features.map((f, i) => (
                    <li className="reveal" key={f}>
                      <span className="draw-node pd-fnode" aria-hidden="true"></span>
                      <span className="pd-fnum">{pad2(i + 1)}</span>
                      <span className="pd-ftext">{f}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section className="section dark dark-glow pd-next-wrap">
          <div className="container">
            <span className="eyebrow reveal">/ Keep exploring</span>
            <div className="pd-more">
              {more.map((p, i) => (
                <Link key={p.id} className={'pd-mcard reveal' + (i ? ' rd' + i : '')} to={`/projects/${encodeURIComponent(p.id)}`}>
                  <span className="pd-mimg"><img src={asset(p.image)} alt={`${p.title} preview`} loading="lazy" /></span>
                  <span className="pd-mbody">
                    <span className="pd-mk">{i === 0 ? 'Next project' : 'Up after'} · {pad2(projects.indexOf(p) + 1)}</span>
                    <span className="pd-mtitle">{p.title}</span>
                    <span className="pd-mcat">{p.category}</span>
                  </span>
                  <span className="pd-mgo" aria-hidden="true"><i className="bi bi-arrow-up-right"></i></span>
                </Link>
              ))}
            </div>
            <div className="pd-pn">
              <Link to={`/projects/${encodeURIComponent(prev.id)}`} className="pd-pn-link"><i className="bi bi-arrow-left"></i> {prev.title}</Link>
              <Link to="/projects" className="pd-pn-link">All projects <i className="bi bi-grid"></i></Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
