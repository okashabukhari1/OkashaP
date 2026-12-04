import { Link } from 'react-router-dom'
import { usePage } from '../lib/usePage'
import ProjectGrid from '../components/ProjectGrid'
import { projects } from '../data/projects'
import '../styles/pages/projects.css'

/* Generated from the static projects.html (main content), then hand-adjusted. */
export default function ProjectsPage() {
  const ref = usePage()
  return (
    <div className="pg-projects" ref={ref}>
      <main>
          <header className="page-hero">
            <div className="ph-frame">
              <div className="blob blob-1"></div><div className="blob blob-2"></div><div className="blob blob-3"></div>
              <div className="hero-grain"></div>
              <div className="ph-crumb"><Link to="/">Home</Link><i className="bi bi-chevron-right"></i>Projects</div>
              <h1>
                <span className="ph-word" aria-hidden="true"><span>W</span><span>O</span><span>R</span><span>K</span><span>S</span></span>
                <span className="sr-only">Projects by Okasha Bukhari — Full Stack Developer</span>
              </h1>
              <div className="ph-bottom">
                <p className="ph-sub">A growing collection of websites, applications and <em>interactive experiences</em> — designed, built and shipped by me.</p>
                <div className="ph-card">
                  <div className="ph-card-label">Portfolio at a glance <span className="pulse"></span></div>
                  <div className="ph-stats">
                    <div className="ph-stat"><b data-count="7" data-count-source="projects.json">7</b><span>Live &amp; completed</span></div>
                    <div className="ph-stat"><b>{projects.length}</b><span>Total projects</span></div>
                  </div>
                </div>
              </div>
            </div>
          </header>

          <section className="section paper">
            <div className="container">
              <div className="sec-top">
                <div>
                  <span className="eyebrow reveal">/ All projects</span>
                  <h2 className="h-display reveal rd1">Things I've <span className="serif">built</span></h2>
                </div>
                <p className="reveal rd2">Filter by technology. Click any card for the full case study.</p>
              </div>

              <ProjectGrid />

              <div className="github-cta reveal">
                <div className="gcta-text">
                  <h3>More coming <span className="serif">soon.</span></h3>
                  <p>I'm constantly building. Check my GitHub for the latest work, experiments and projects in progress — including the React projects I'm working on right now.</p>
                  <div style={{ marginTop: '26px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                    <a href="https://github.com/okashabukhari1" target="_blank" rel="noopener noreferrer" className="btn-primary"><i className="bi bi-github"></i> View GitHub</a>
                    <Link to="/contact" className="btn-ghost"><i className="bi bi-send"></i> Hire me</Link>
                  </div>
                </div>
                <i className="bi bi-github gcta-icon" aria-hidden="true"></i>
              </div>
            </div>
          </section>

      </main>
    </div>
  )
}
