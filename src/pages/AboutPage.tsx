import { Link } from 'react-router-dom'
import { usePage } from '../lib/usePage'
import '../styles/pages/about.css'

/* Generated from the static about.html (main content), then hand-adjusted. */
export default function AboutPage() {
  const ref = usePage()
  return (
    <div className="pg-about" ref={ref}>
      <main>
          <header className="page-hero about-hero">
            <div className="ph-frame">
              <div className="blob blob-1"></div><div className="blob blob-2"></div><div className="blob blob-3"></div>
              <div className="hero-grain"></div>

              <img src="/Okasha.webp" alt="Portrait of Okasha Bukhari, full stack developer from Karachi" className="ah-portrait" width="986" height="1123" fetchPriority="high" />

              <div className="ah-content">
                <div className="ph-crumb"><Link to="/">Home</Link><i className="bi bi-chevron-right"></i>About</div>
                <h1>
                  <span className="ph-word" aria-hidden="true"><span>A</span><span>B</span><span>O</span><span>U</span><span>T</span></span>
                  <span className="sr-only">About Okasha Bukhari — Full Stack Developer, Karachi</span>
                </h1>
                <div className="ph-bottom" style={{ display: 'block' }}>
                  <p className="ph-sub">A full stack developer from Karachi, studying at Aptech — <em>curious about how things work</em> since 2020.</p>
                  <div className="ah-actions">
                    <a href="#story" className="btn-white">Read my story <i className="bi bi-arrow-down-right"></i></a>
                    <a href="/Okasha-CV.pdf" download="Okasha CV" className="btn-line"><i className="bi bi-download"></i> Download CV</a>
                  </div>
                </div>
              </div>

              <div className="ah-badge"><span className="pulse"></span> Open to hire · Remote OK</div>
            </div>
          </header>

          {/* FACTS */}
          <section className="paper">
            <div className="container">
              <div className="facts">
                <div className="fact reveal"><div className="fact-k">Based in</div><div className="fact-v">Karachi <small>PK</small></div></div>
                <div className="fact reveal rd1"><div className="fact-k">In tech since</div><div className="fact-v">2020</div></div>
                <div className="fact reveal rd2"><div className="fact-k">Studying at</div><div className="fact-v">Aptech</div></div>
                <div className="fact reveal rd3"><div className="fact-k">Speaks</div><div className="fact-v">EN <small>&amp;</small> UR</div></div>
              </div>
            </div>
          </section>

          {/* STORY */}
          <section className="section paper" id="story">
            <div className="container">
              <div className="story">
                <aside className="profile reveal">
                  <div className="profile-top">
                    <img src="/Okasha.webp" alt="Okasha Bukhari — Full Stack Developer from Karachi, Pakistan" loading="lazy" width="986" height="1123" />
                  </div>
                  <div className="profile-name">Okasha Bukhari</div>
                  <div className="profile-role">Full Stack Developer</div>
                  <div className="profile-rows">
                    <div className="prow"><i className="bi bi-geo-alt"></i><span className="prow-k">Location</span><span className="prow-v">Karachi, Pakistan</span></div>
                    <div className="prow"><i className="bi bi-envelope"></i><span className="prow-k">Email</span><span className="prow-v"><a href="mailto:okashabukhari295@gmail.com">okashabukhari295@gmail.com</a></span></div>
                    <div className="prow"><i className="bi bi-telephone"></i><span className="prow-k">Phone</span><span className="prow-v"><a href="tel:+923272707981">+92 327 270 7981</a></span></div>
                    <div className="prow"><i className="bi bi-github"></i><span className="prow-k">GitHub</span><span className="prow-v"><a href="https://github.com/okashabukhari1" target="_blank" rel="noopener noreferrer">okashabukhari1</a></span></div>
                    <div className="prow"><i className="bi bi-translate"></i><span className="prow-k">Languages</span><span className="prow-v">English, Urdu</span></div>
                    <div className="prow"><i className="bi bi-briefcase"></i><span className="prow-k">Status</span><span className="prow-v open-tag">Open to Hire</span></div>
                  </div>
                </aside>

                <div className="story-text">
                  <span className="eyebrow reveal">/ My story</span>
                  <h2 className="lead reveal rd1">I'm Okasha — a full-stack developer, aspiring software engineer and <span className="serif">future entrepreneur</span> <span className="fade">from Pakistan.</span></h2>

                  <p className="reveal">My journey into technology began in <strong>2020</strong>, driven by curiosity and a desire to learn digital skills. What started as an interest in computers gradually evolved into a passion for technology, design, and software development.</p>
                  <p className="reveal">Over the years, I explored creative and technical tools including <strong>Microsoft Office, Adobe Photoshop, Adobe Illustrator and Adobe Premiere Pro</strong> — building skills in productivity, graphic design, branding, content creation and digital media that laid the foundation for my work in technology.</p>
                  <p className="reveal">In <strong>2025</strong>, I took a major step forward by enrolling at <strong>Aptech</strong> to pursue professional software development training. Since then I've gained experience in:</p>
                  <div className="tool-chips reveal">
                    <span>HTML</span><span>CSS</span><span>JavaScript</span><span>jQuery</span><span>Bootstrap</span><span>PHP</span><span>Laravel</span><span>MySQL</span><span>C#</span><span>.NET</span><span>SQL Server</span><span>JSON</span><span>GitHub</span><span>SEO</span><span>WordPress</span><span>Digital Marketing</span>
                  </div>

                  <blockquote className="pull reveal">I enjoy modern interfaces — but I'm most passionate about <span className="serif">backend, databases &amp; system architecture.</span></blockquote>

                  <p className="reveal">What excites me most about software development is the ability to transform ideas into real-world solutions. I enjoy understanding how systems work behind the scenes, designing efficient applications, and continuously improving through hands-on projects and practical learning.</p>
                  <p className="reveal">Beyond coding, I have a strong interest in entrepreneurship, digital products, branding and technology-driven businesses — exploring how successful products are built and how technology creates opportunities.</p>
                  <p className="reveal">I've developed and deployed multiple projects, including educational platforms, interactive web applications, travel solutions, creative frontend experiences and business-focused concepts. My long-term goal is to become a highly skilled full-stack developer building scalable applications, impactful software products and successful technology ventures. I believe <strong>discipline, consistency, continuous learning and practical experience</strong> are the foundations of long-term success.</p>
                </div>
              </div>
            </div>
          </section>

          {/* JOURNEY */}
          <section className="section dark dark-glow" id="journey">
            <div className="container">
              <div className="sec-top">
                <div>
                  <span className="eyebrow reveal">/ The road so far</span>
                  <h2 className="h-display reveal rd1">My <span className="serif">journey</span></h2>
                </div>
                <p className="reveal rd2">From first steps with computers to building full-stack applications.</p>
              </div>

              <div className="tl" data-draw-track="" data-draw-nodes=".tl-node" data-draw-amp="28">
                <div className="tl-row reveal">
                  <div className="tl-year">2026</div>
                  <div className="tl-body"><span className="draw-node tl-node" aria-hidden="true"></span>
                    <div className="tl-tag"><i className="bi bi-lightning-charge-fill"></i> Continuous Growth</div>
                    <div className="tl-head">Specialized Learning &amp; Digital Skills</div>
                    <p className="tl-sub">Completed JavaScript Crash Course (SMIT), WordPress Development (AIN GenX), and Digital Marketing (MSZBS), expanding expertise in development, content management, SEO, and online business growth.</p>
                  </div>
                </div>
                <div className="tl-row reveal">
                  <div className="tl-year">2025–26</div>
                  <div className="tl-body"><span className="draw-node tl-node" aria-hidden="true"></span>
                    <div className="tl-tag"><i className="bi bi-server"></i> Full-Stack Development</div>
                    <div className="tl-head">Backend Technologies &amp; Databases</div>
                    <p className="tl-sub">Expanded into PHP, Laravel, MySQL, C#, .NET, SQL Server, APIs, and application development while building complete full-stack solutions.</p>
                  </div>
                </div>
                <div className="tl-row reveal">
                  <div className="tl-year">2025</div>
                  <div className="tl-body"><span className="draw-node tl-node" aria-hidden="true"></span>
                    <div className="tl-tag"><i className="bi bi-code-slash"></i> Frontend Development</div>
                    <div className="tl-head">Building Real-World Projects</div>
                    <p className="tl-sub">Developed and deployed projects including FureverCare, Picnic Games, Travel Smart, and Head Tail while strengthening frontend development and UI/UX skills.</p>
                  </div>
                </div>
                <div className="tl-row reveal">
                  <div className="tl-year">2025</div>
                  <div className="tl-body"><span className="draw-node tl-node" aria-hidden="true"></span>
                    <div className="tl-tag"><i className="bi bi-mortarboard-fill"></i> Software Development Journey</div>
                    <div className="tl-head">Enrolled at Aptech, Karachi</div>
                    <p className="tl-sub">Began formal software development training, learning HTML, CSS, JavaScript, databases, programming fundamentals, and modern web development technologies.</p>
                  </div>
                </div>
                <div className="tl-row reveal">
                  <div className="tl-year">2021–23</div>
                  <div className="tl-body"><span className="draw-node tl-node" aria-hidden="true"></span>
                    <div className="tl-tag"><i className="bi bi-palette-fill"></i> Creative Design Skills</div>
                    <div className="tl-head">Graphic Design &amp; Content Creation</div>
                    <p className="tl-sub">Learned Adobe Photoshop, Adobe Illustrator, and Adobe Premiere Pro fundamentals, gaining experience in graphic design, branding, photo editing, and video editing.</p>
                  </div>
                </div>
                <div className="tl-row reveal">
                  <div className="tl-year">2020</div>
                  <div className="tl-body"><span className="draw-node tl-node" aria-hidden="true"></span>
                    <div className="tl-tag"><i className="bi bi-lightbulb-fill"></i> First Steps in Technology</div>
                    <div className="tl-head">Exploring Digital Skills</div>
                    <p className="tl-sub">Started learning technology fundamentals including Microsoft Office, internet productivity tools, and computer basics while developing a strong interest in the digital world.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SERVICES */}
          <section className="section paper-2" id="services">
            <div className="container">
              <div className="sec-top">
                <div>
                  <span className="eyebrow reveal">/ What I offer</span>
                  <h2 className="h-display reveal rd1">Services</h2>
                </div>
                <p className="reveal rd2">Clean, focused work — from a fresh design to fixing what's already live.</p>
              </div>
              <div className="svc3">
                <article className="svc-c reveal">
                  <span className="num">01</span>
                  <div className="icon-box"><i className="bi bi-brush"></i></div>
                  <h3>Website Design</h3>
                  <p>Modern, clean layouts built from scratch. Every pixel designed with purpose.</p>
                  <ul>
                    <li><i className="bi bi-check2-circle"></i> Responsive &amp; mobile-first</li>
                    <li><i className="bi bi-check2-circle"></i> Custom CSS animations</li>
                    <li><i className="bi bi-check2-circle"></i> Cross-browser compatible</li>
                    <li><i className="bi bi-check2-circle"></i> Performance optimized</li>
                  </ul>
                </article>
                <article className="svc-c reveal rd1">
                  <span className="num">02</span>
                  <div className="icon-box"><i className="bi bi-code-slash"></i></div>
                  <h3>Full Stack Development</h3>
                  <p>Complete builds from design to live deployment — frontend and backend.</p>
                  <ul>
                    <li><i className="bi bi-check2-circle"></i> HTML5, CSS3 &amp; JavaScript</li>
                    <li><i className="bi bi-check2-circle"></i> PHP, Laravel &amp; MySQL</li>
                    <li><i className="bi bi-check2-circle"></i> Bootstrap &amp; Tailwind</li>
                    <li><i className="bi bi-check2-circle"></i> Vercel / GitHub Pages deploy</li>
                  </ul>
                </article>
                <article className="svc-c reveal rd2">
                  <span className="num">03</span>
                  <div className="icon-box"><i className="bi bi-tools"></i></div>
                  <h3>Website Fixes</h3>
                  <p>Debugging, layout improvements and code cleanup on your existing website.</p>
                  <ul>
                    <li><i className="bi bi-check2-circle"></i> Bug identification &amp; fixes</li>
                    <li><i className="bi bi-check2-circle"></i> Layout &amp; spacing fixes</li>
                    <li><i className="bi bi-check2-circle"></i> Mobile responsiveness</li>
                    <li><i className="bi bi-check2-circle"></i> Code refactoring</li>
                  </ul>
                </article>
              </div>
            </div>
          </section>

          <section className="cta-band">
            <div className="cta-frame">
              <div className="hero-grain"></div>
              <span className="eyebrow reveal">Like what you read?</span>
              <h2 className="cta-word reveal rd1">Let's <span className="serif">work</span> together</h2>
              <p className="reveal rd2">Freelance projects, junior roles, internships or collaborations — I'm all ears.</p>
              <div className="cta-actions reveal rd3">
                <Link to="/contact" className="btn-white">Hire me <i className="bi bi-arrow-up-right"></i></Link>
                <Link to="/projects" className="btn-line"><i className="bi bi-grid"></i> See my projects</Link>
              </div>
            </div>
          </section>

      </main>
    </div>
  )
}
