import { Link } from 'react-router-dom'
import { usePage } from '../lib/usePage'
import '../styles/pages/skills.css'

/* Generated from the static skills.html (main content), then hand-adjusted. */
export default function SkillsPage() {
  const ref = usePage()
  return (
    <div className="pg-skills" ref={ref}>
      <main>
          <header className="page-hero">
            <div className="ph-frame">
              <div className="blob blob-1"></div><div className="blob blob-2"></div><div className="blob blob-3"></div>
              <div className="hero-grain"></div>
              <div className="ph-crumb"><Link to="/">Home</Link><i className="bi bi-chevron-right"></i>Skills</div>
              <h1>
                <span className="ph-word" aria-hidden="true"><span>S</span><span>T</span><span>A</span><span>C</span><span>K</span></span>
                <span className="sr-only">Okasha Bukhari's Tech Stack — PHP, Laravel, MySQL, HTML, CSS, JavaScript, Bootstrap</span>
              </h1>
              <div className="ph-bottom">
                <p className="ph-sub">PHP · Laravel · MySQL · HTML · CSS · JavaScript · Bootstrap — <em>the tools I build with every day.</em></p>
                <div className="ph-card">
                  <div className="ph-card-label">Currently learning <span className="pulse"></span></div>
                  <div className="ph-card-title">.NET, Laravel Advanced <span className="serif">&amp; React</span></div>
                  <p>Always growing — see progress below.</p>
                </div>
              </div>
            </div>
          </header>

          <div className="marq" aria-hidden="true">
            <div className="marq-track" id="marqTrack">
              <span><i className="bi bi-filetype-html"></i>HTML5</span><span><i className="bi bi-filetype-css"></i>CSS3</span>
              <span><i className="bi bi-filetype-js"></i>JavaScript</span><span><i className="bi bi-bootstrap"></i>Bootstrap</span>
              <span><i className="bi bi-filetype-php"></i>PHP</span><span><i className="bi bi-layers"></i>Laravel</span>
              <span><i className="bi bi-database"></i>MySQL</span><span><i className="bi bi-hash"></i>C# / .NET</span>
              <span><i className="bi bi-github"></i>Git &amp; GitHub</span><span><i className="bi bi-triangle"></i>Vercel</span>
              <span><i className="bi bi-code-square"></i>VS Code</span>
            </div>
          </div>

          {/* PROFICIENCY */}
          <section className="section paper">
            <div className="container">
              <div className="sec-top">
                <div>
                  <span className="eyebrow reveal">/ Proficiency</span>
                  <h2 className="h-display reveal rd1">How well I <span className="serif">know</span> them</h2>
                </div>
                <p className="reveal rd2">An honest self-assessment — percentages grow with every project I build.</p>
              </div>

              <div className="prof-grid skills-animate">
                <div className="prof-card reveal">
                  <div className="prof-head">
                    <h3><span className="icon-box"><i className="bi bi-window"></i></span> Frontend</h3>
                    <span>5 skills</span>
                  </div>
                  <div className="sb-wrap"><div className="sb-head"><div className="sb-name"><i className="bi bi-filetype-html"></i> HTML5</div><span>85%</span></div><div className="sb-track"><div className="sb-fill" data-w="85"></div></div></div>
                  <div className="sb-wrap"><div className="sb-head"><div className="sb-name"><i className="bi bi-filetype-css"></i> CSS3</div><span>80%</span></div><div className="sb-track"><div className="sb-fill" data-w="80"></div></div></div>
                  <div className="sb-wrap"><div className="sb-head"><div className="sb-name"><i className="bi bi-filetype-js"></i> JavaScript</div><span>70%</span></div><div className="sb-track"><div className="sb-fill" data-w="70"></div></div></div>
                  <div className="sb-wrap"><div className="sb-head"><div className="sb-name"><i className="bi bi-bootstrap"></i> Bootstrap 5</div><span>80%</span></div><div className="sb-track"><div className="sb-fill" data-w="80"></div></div></div>
                  <div className="sb-wrap"><div className="sb-head"><div className="sb-name"><i className="bi bi-phone"></i> Responsive Design</div><span>82%</span></div><div className="sb-track"><div className="sb-fill" data-w="82"></div></div></div>
                </div>
                <div className="prof-card reveal rd1">
                  <div className="prof-head">
                    <h3><span className="icon-box"><i className="bi bi-hdd-stack"></i></span> Backend &amp; Tools</h3>
                    <span>5 skills</span>
                  </div>
                  <div className="sb-wrap"><div className="sb-head"><div className="sb-name"><i className="bi bi-filetype-php"></i> PHP</div><span>75%</span></div><div className="sb-track"><div className="sb-fill" data-w="75"></div></div></div>
                  <div className="sb-wrap"><div className="sb-head"><div className="sb-name"><i className="bi bi-layers"></i> Laravel</div><span>70%</span></div><div className="sb-track"><div className="sb-fill" data-w="70"></div></div></div>
                  <div className="sb-wrap"><div className="sb-head"><div className="sb-name"><i className="bi bi-database"></i> MySQL</div><span>68%</span></div><div className="sb-track"><div className="sb-fill" data-w="68"></div></div></div>
                  <div className="sb-wrap"><div className="sb-head"><div className="sb-name"><i className="bi bi-github"></i> Git &amp; GitHub</div><span>65%</span></div><div className="sb-track"><div className="sb-fill" data-w="65"></div></div></div>
                  <div className="sb-wrap"><div className="sb-head"><div className="sb-name"><i className="bi bi-triangle"></i> Vercel</div><span>60%</span></div><div className="sb-track"><div className="sb-fill" data-w="60"></div></div></div>
                </div>
              </div>
            </div>
          </section>

          {/* TOOLKIT */}
          <section className="section paper-2">
            <div className="container">
              <div className="sec-top">
                <div>
                  <span className="eyebrow reveal">/ Full toolkit</span>
                  <h2 className="h-display reveal rd1">Technologies <span className="serif">I use</span></h2>
                </div>
                <p className="reveal rd2">Hover a tile — from daily drivers to the ones I'm still learning.</p>
              </div>
              <div className="tech-grid">
                <div className="tech-chip big reveal"><div className="tc-icon"><i className="bi bi-filetype-php"></i></div><div><div className="tc-name">PHP + Laravel</div><div className="tc-level">My backend of choice</div></div></div>
                <div className="tech-chip reveal rd1"><div className="tc-icon"><i className="bi bi-filetype-html"></i></div><div className="tc-name">HTML5</div><div className="tc-level">Strong</div></div>
                <div className="tech-chip reveal rd1"><div className="tc-icon"><i className="bi bi-filetype-css"></i></div><div className="tc-name">CSS3</div><div className="tc-level">Strong</div></div>
                <div className="tech-chip reveal rd2"><div className="tc-icon"><i className="bi bi-filetype-js"></i></div><div className="tc-name">JavaScript</div><div className="tc-level">Good</div></div>
                <div className="tech-chip reveal rd2"><div className="tc-icon"><i className="bi bi-bootstrap"></i></div><div className="tc-name">Bootstrap 5</div><div className="tc-level">Strong</div></div>
                <div className="tech-chip reveal"><div className="tc-icon"><i className="bi bi-database"></i></div><div className="tc-name">MySQL</div><div className="tc-level">Good</div></div>
                <div className="tech-chip reveal rd1"><div className="tc-icon"><i className="bi bi-github"></i></div><div className="tc-name">Git &amp; GitHub</div><div className="tc-level">Comfortable</div></div>
                <div className="tech-chip reveal rd1"><div className="tc-icon"><i className="bi bi-hash"></i></div><div className="tc-name">.NET</div><div className="tc-level">Learning</div></div>
                <div className="tech-chip reveal rd2"><div className="tc-icon"><i className="bi bi-phone"></i></div><div className="tc-name">Responsive</div><div className="tc-level">Strong</div></div>
                <div className="tech-chip reveal rd2"><div className="tc-icon"><i className="bi bi-layout-text-sidebar"></i></div><div className="tc-name">Flexbox / Grid</div><div className="tc-level">Good</div></div>
                <div className="tech-chip dark-tile reveal rd3"><div className="tc-icon"><i className="bi bi-code-square"></i></div><div className="tc-name">VS Code</div><div className="tc-level">Daily use</div></div>
              </div>
            </div>
          </section>

          {/* LEARNING */}
          <section className="section dark dark-glow">
            <div className="container">
              <div className="sec-top">
                <div>
                  <span className="eyebrow reveal">/ In progress</span>
                  <h2 className="h-display reveal rd1">Currently <span className="serif">learning</span></h2>
                </div>
                <p className="reveal rd2">Always growing. These are the skills I'm actively working on right now.</p>
              </div>
              <div className="learning-grid">
                <div className="learn-card reveal">
                  <div className="learn-top"><div className="icon-box"><i className="bi bi-cpu"></i></div><div className="learn-pct-big">55<small>%</small></div></div>
                  <div className="learn-name">Laravel Advanced</div>
                  <p className="learn-note">Going deeper into Eloquent ORM, middleware, authentication and building full MVC apps.</p>
                  <div className="learn-prog"><div className="learn-bar" data-w="55"></div></div>
                  <div className="learn-pct">Active</div>
                </div>
                <div className="learn-card reveal rd1">
                  <div className="learn-top"><div className="icon-box"><i className="bi bi-server"></i></div><div className="learn-pct-big">40<small>%</small></div></div>
                  <div className="learn-name">.NET Complete</div>
                  <p className="learn-note">Backend services with C# and ASP.NET Core — Web API, controllers, Entity Framework, SQL Server, authentication and deployment, integrated with frontend apps via JSON endpoints.</p>
                  <div className="learn-prog"><div className="learn-bar" data-w="40"></div></div>
                  <div className="learn-pct">In progress</div>
                </div>
                <div className="learn-card reveal rd2">
                  <div className="learn-top"><div className="icon-box"><i className="bi bi-braces-asterisk"></i></div><div className="learn-pct-big">25<small>%</small></div></div>
                  <div className="learn-name">React.js</div>
                  <p className="learn-note">Components, hooks and state management — to pair with my Laravel backend skills.</p>
                  <div className="learn-prog"><div className="learn-bar" data-w="25"></div></div>
                  <div className="learn-pct">Starting</div>
                </div>
              </div>
            </div>
          </section>

          <section className="cta-band">
            <div className="cta-frame">
              <div className="hero-grain"></div>
              <span className="eyebrow reveal">Need these skills on your project?</span>
              <h2 className="cta-word reveal rd1">Put me <span className="serif">to</span> work</h2>
              <p className="reveal rd2">See them in action in my projects, or reach out and let's talk.</p>
              <div className="cta-actions reveal rd3">
                <Link to="/projects" className="btn-white">See projects <i className="bi bi-arrow-up-right"></i></Link>
                <Link to="/contact" className="btn-line"><i className="bi bi-send"></i> Contact me</Link>
              </div>
            </div>
          </section>

      </main>
    </div>
  )
}
