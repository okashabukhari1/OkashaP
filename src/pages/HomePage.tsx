import { Link } from 'react-router-dom'
import { usePage } from '../lib/usePage'
import '../styles/pages/index.css'

/* Generated from the static index.html (main content), then hand-adjusted. */
export default function HomePage() {
  const ref = usePage()
  return (
    <div className="pg-home" ref={ref}>
      <main id="portfolio">
          {/* ══ HERO ═══════════════════════════════════════════════════ */}
          <header id="hero">
            <div className="hero-frame" id="heroFrame">
              <div className="blob blob-1"></div>
              <div className="blob blob-2"></div>
              <div className="blob blob-3"></div>
              <div className="hero-grain"></div>

              <div className="hero-left">

                <div className="hero-copy">
                  <div className="hero-kicker">Okasha Bukhari · Full Stack Dev</div>
                  <h1>
                    <span className="hero-word" aria-hidden="true"><span>B</span><span>U</span><span>I</span><span>L</span><span>D</span></span>
                    <span className="sr-only">Okasha Bukhari — Full Stack Developer from Karachi, Pakistan</span>
                  </h1>
                  <p className="hero-tag">Websites that <em>perform</em>.<br />Code that <em>connects</em>.</p>
                  <a href="#work" className="hero-btn">View Work <i className="bi bi-arrow-up-right"></i></a>
                </div>

                <div className="hero-stack">
                  <div className="stack-row" aria-label="Core technologies">
                    <span className="stack-chip sc-html" title="HTML5"><i className="bi bi-filetype-html"></i></span>
                    <span className="stack-chip sc-css" title="CSS3"><i className="bi bi-filetype-css"></i></span>
                    <span className="stack-chip sc-js" title="JavaScript"><i className="bi bi-filetype-js"></i></span>
                    <span className="stack-chip sc-php" title="PHP & Laravel"><i className="bi bi-filetype-php"></i></span>
                    <span className="stack-chip sc-db" title="MySQL"><i className="bi bi-database"></i></span>
                    <span className="stack-more">+10</span>
                  </div>
                  <p className="stack-note">Built with a modern full‑stack toolkit — from pixels to databases.</p>
                </div>
              </div>

              <img src="/Okasha.webp" alt="Okasha Bukhari — Full Stack Developer from Karachi, Pakistan" className="hero-portrait" id="heroPortrait" width="986" height="1123" fetchPriority="high" />

              <div className="hero-panel">

                <div className="panel-avail">
                  <div className="avail-label">Available for <span className="pulse"></span></div>
                  <div className="avail-title">Freelance Projects <span className="serif">&amp; Junior Roles</span></div>
                  <div className="avail-meta">
                    <span><i className="bi bi-geo-alt"></i> Karachi, Pakistan</span>
                    <span><i className="bi bi-clock"></i> <b id="localTime" style={{ fontWeight: '600' }}>—</b>&nbsp;local time</span>
                  </div>
                </div>

                <figure className="quote-card">
                  <span className="qmark">&ldquo;</span>
                  <p>I turn ideas into fast, responsive websites — clean on the front, solid on the back.</p>
                  <figcaption className="quote-foot">
                    <div>
                      <div className="quote-name">Okasha Bukhari</div>
                      <div className="quote-role">Full Stack · Aptech</div>
                    </div>
                    <div className="quote-avatar"><img src="/Okasha.webp" alt="" loading="lazy" /></div>
                  </figcaption>
                </figure>
              </div>
            </div>
          </header>

          {/* ══ TECH MARQUEE ═══════════════════════════════════════════ */}
          <div className="marquee" aria-label="Technologies I work with">
            <div className="marquee-track" id="marqueeTrack">
              <span className="marquee-item"><i className="bi bi-filetype-html"></i>HTML5</span>
              <span className="marquee-item"><i className="bi bi-filetype-css"></i>CSS3</span>
              <span className="marquee-item"><i className="bi bi-filetype-js"></i>JavaScript</span>
              <span className="marquee-item"><i className="bi bi-bootstrap"></i>Bootstrap</span>
              <span className="marquee-item"><i className="bi bi-filetype-jsx"></i>React</span>
              <span className="marquee-item"><i className="bi bi-wind"></i>Tailwind</span>
              <span className="marquee-item"><i className="bi bi-filetype-php"></i>PHP</span>
              <span className="marquee-item"><i className="bi bi-fire"></i>Laravel</span>
              <span className="marquee-item"><i className="bi bi-database"></i>MySQL</span>
              <span className="marquee-item"><i className="bi bi-hash"></i>C# / .NET</span>
              <span className="marquee-item"><i className="bi bi-github"></i>Git &amp; GitHub</span>
              <span className="marquee-item"><i className="bi bi-search"></i>SEO</span>
            </div>
          </div>

          {/* ══ INTRO ══════════════════════════════════════════════════ */}
          <section id="intro" className="paper">
            <div className="container">
              <span className="chip-float cf1"><i className="bi bi-code-slash"></i>Frontend</span>
              <span className="chip-float cf2"><i className="bi bi-phone"></i>Responsive UI</span>
              <span className="chip-float cf3"><i className="bi bi-hdd-stack"></i>Backend</span>
              <span className="chip-float cf4"><i className="bi bi-database"></i>Databases</span>
              <span className="chip-float cf5"><i className="bi bi-palette"></i>UI Design</span>
              <span className="chip-float cf6"><i className="bi bi-graph-up-arrow"></i>SEO</span>

              <span className="eyebrow reveal">Hello there!</span>
              <p className="intro-statement reveal rd1">
                I'm Okasha, a <Link to="/about">full stack developer</Link> from Karachi. I blend clean code, thoughtful
                <span className="serif">design</span> and solid databases <span className="fade">to build websites that are fast,
                  accessible and genuinely useful.</span>
              </p>

              <div className="stats">
                <div className="stat reveal">
                  <span className="stat-num" data-count="7" data-count-source="projects.json" data-suffix="+">7+</span>
                  <span className="stat-lbl">Projects shipped</span>
                </div>
                <div className="stat reveal rd1">
                  <span className="stat-num" data-count="15" data-suffix="+">15+</span>
                  <span className="stat-lbl">Technologies learned</span>
                </div>
                <div className="stat reveal rd2">
                  <span className="stat-num">2025</span>
                  <span className="stat-lbl">Started at Aptech</span>
                </div>
                <div className="stat reveal rd3">
                  <span className="stat-num" data-count="100" data-suffix="%">100%</span>
                  <span className="stat-lbl">Dedicated to growth</span>
                </div>
              </div>
            </div>
          </section>

          {/* ══ SERVICES ═══════════════════════════════════════════════ */}
          <section id="services" className="paper">
            <div className="container">
              <div className="sec-top">
                <div>
                  <span className="eyebrow reveal">/ What I do</span>
                  <h2 className="h-display reveal rd1">Got a problem?<br />Here's the <span className="serif">fix.</span></h2>
                </div>
                <p className="reveal rd2">From first sketch to deployed site — I handle the design, the code and the details in
                  between.</p>
              </div>

              <div className="svc-grid">
                <article className="svc reveal">
                  <div className="svc-num">01</div>
                  <h3 className="svc-q">Need a site that looks great on every screen?</h3>
                  <div className="svc-a">Website Design</div>
                  <ul>
                    <li><i className="bi bi-check2-circle"></i> Mobile-first, responsive layouts</li>
                    <li><i className="bi bi-check2-circle"></i> Modern, clean visual style</li>
                    <li><i className="bi bi-check2-circle"></i> Custom CSS &amp; animations</li>
                  </ul>
                  <Link to="/contact" className="svc-cta">Start a project <i className="bi bi-arrow-right"></i></Link>
                </article>
                <article className="svc reveal rd1">
                  <div className="svc-num">02</div>
                  <h3 className="svc-q">Have a design but no one to build it?</h3>
                  <div className="svc-a">Frontend Development</div>
                  <ul>
                    <li><i className="bi bi-check2-circle"></i> HTML, CSS, JavaScript &amp; React</li>
                    <li><i className="bi bi-check2-circle"></i> Bootstrap &amp; Tailwind builds</li>
                    <li><i className="bi bi-check2-circle"></i> Smooth interactions &amp; scroll effects</li>
                  </ul>
                  <Link to="/contact" className="svc-cta">Build it with me <i className="bi bi-arrow-right"></i></Link>
                </article>
                <article className="svc reveal rd2">
                  <div className="svc-num">03</div>
                  <h3 className="svc-q">Need logins, data or a dashboard behind it?</h3>
                  <div className="svc-a">Backend · Laravel &amp; MySQL</div>
                  <ul>
                    <li><i className="bi bi-check2-circle"></i> PHP &amp; Laravel applications</li>
                    <li><i className="bi bi-check2-circle"></i> MySQL database design</li>
                    <li><i className="bi bi-check2-circle"></i> Admin panels &amp; CRUD</li>
                  </ul>
                  <Link to="/contact" className="svc-cta">Talk backend <i className="bi bi-arrow-right"></i></Link>
                </article>
                <article className="svc reveal rd3">
                  <div className="svc-num">04</div>
                  <h3 className="svc-q">Existing site broken, slow or invisible?</h3>
                  <div className="svc-a">Fixes &amp; SEO</div>
                  <ul>
                    <li><i className="bi bi-check2-circle"></i> Bug &amp; layout fixes</li>
                    <li><i className="bi bi-check2-circle"></i> Performance tweaks</li>
                    <li><i className="bi bi-check2-circle"></i> On-page SEO &amp; meta setup</li>
                  </ul>
                  <Link to="/contact" className="svc-cta">Get it fixed <i className="bi bi-arrow-right"></i></Link>
                </article>
              </div>
            </div>
          </section>

          {/* ══ WORK ═══════════════════════════════════════════════════ */}
          <section id="work">
            <div className="container">
              <div className="sec-top">
                <div>
                  <span className="eyebrow reveal">/ Selected work</span>
                  <h2 className="h-display reveal rd1">Recent <span className="serif">projects</span></h2>
                </div>
                <p className="reveal rd2">Hover a row to peek at it. Each one designed, built and deployed by me.</p>
              </div>

              <div className="tilt-list reveal" id="tiltList">
                <Link to="/projects/ebike-interactive" className="tilt-row">
                  <span className="tr-idx">01</span>
                  <img className="tr-thumb" src="/p_images/EBike_image.png" alt="" loading="lazy" />
                  <span className="tr-label"><span className="tr-cat">3D · Scroll animation</span><span className="tr-name">Interactive E‑Bike</span></span>
                  <span className="tr-stack">HTML · JS · 3D</span>
                  <span className="tr-go"><i className="bi bi-arrow-right"></i></span>
                  <span className="tr-previews" aria-hidden="true">
                    <span className="tr-card tr-card-a"><span className="tr-tag"><i className="bi bi-bicycle"></i>HTML · JS · 3D</span></span>
                    <span className="tr-card tr-card-b"><img src="/p_images/EBike_image.png" alt="" loading="lazy" /></span>
                  </span>
                </Link>
                <Link to="/projects/nizaliah-animation" className="tilt-row">
                  <span className="tr-idx">02</span>
                  <img className="tr-thumb" src="/p_images/NizaliahPerfumeAnimatonWeb_image.png" alt="" loading="lazy" />
                  <span className="tr-label"><span className="tr-cat">Creative frontend</span><span className="tr-name">Nizaliah Experience</span></span>
                  <span className="tr-stack">HTML · CSS · JS</span>
                  <span className="tr-go"><i className="bi bi-arrow-right"></i></span>
                  <span className="tr-previews" aria-hidden="true">
                    <span className="tr-card tr-card-a"><span className="tr-tag"><i className="bi bi-stars"></i>HTML · CSS · JS</span></span>
                    <span className="tr-card tr-card-b"><img src="/p_images/NizaliahPerfumeAnimatonWeb_image.png" alt="" loading="lazy" /></span>
                  </span>
                </Link>
                <Link to="/projects/furevercare" className="tilt-row">
                  <span className="tr-idx">03</span>
                  <img className="tr-thumb" src="/p_images/FurEver_image.png" alt="" loading="lazy" />
                  <span className="tr-label"><span className="tr-cat">Pet adoption platform</span><span className="tr-name">FureverCare</span></span>
                  <span className="tr-stack">React · Tailwind</span>
                  <span className="tr-go"><i className="bi bi-arrow-right"></i></span>
                  <span className="tr-previews" aria-hidden="true">
                    <span className="tr-card tr-card-a"><span className="tr-tag"><i className="bi bi-heart"></i>React · Tailwind</span></span>
                    <span className="tr-card tr-card-b"><img src="/p_images/FurEver_image.png" alt="" loading="lazy" /></span>
                  </span>
                </Link>
                <Link to="/projects/travel-smart" className="tilt-row">
                  <span className="tr-idx">04</span>
                  <img className="tr-thumb" src="/p_images/TravelSmart_image.png" alt="" loading="lazy" />
                  <span className="tr-label"><span className="tr-cat">Travel discovery</span><span className="tr-name">Travel Smart</span></span>
                  <span className="tr-stack">React · Tailwind</span>
                  <span className="tr-go"><i className="bi bi-arrow-right"></i></span>
                  <span className="tr-previews" aria-hidden="true">
                    <span className="tr-card tr-card-a"><span className="tr-tag"><i className="bi bi-airplane"></i>React · Tailwind</span></span>
                    <span className="tr-card tr-card-b"><img src="/p_images/TravelSmart_image.png" alt="" loading="lazy" /></span>
                  </span>
                </Link>
                <Link to="/projects/madrasa-darul-falah" className="tilt-row">
                  <span className="tr-idx">05</span>
                  <img className="tr-thumb" src="/p_images/MadrasaDarUlFalah_image.png" alt="" loading="lazy" />
                  <span className="tr-label"><span className="tr-cat">Full-stack website</span><span className="tr-name">Madrasa Dar‑ul‑Falah</span></span>
                  <span className="tr-stack">Laravel · MySQL</span>
                  <span className="tr-go"><i className="bi bi-arrow-right"></i></span>
                  <span className="tr-previews" aria-hidden="true">
                    <span className="tr-card tr-card-a"><span className="tr-tag"><i className="bi bi-book"></i>Laravel · MySQL</span></span>
                    <span className="tr-card tr-card-b"><img src="/p_images/MadrasaDarUlFalah_image.png" alt="" loading="lazy" /></span>
                  </span>
                </Link>
                <Link to="/projects/picnic-games" className="tilt-row">
                  <span className="tr-idx">06</span>
                  <img className="tr-thumb" src="/p_images/PicnicGames_Image.png" alt="" loading="lazy" />
                  <span className="tr-label"><span className="tr-cat">Party games platform</span><span className="tr-name">Picnic Games</span></span>
                  <span className="tr-stack">HTML · CSS · JS</span>
                  <span className="tr-go"><i className="bi bi-arrow-right"></i></span>
                  <span className="tr-previews" aria-hidden="true">
                    <span className="tr-card tr-card-a"><span className="tr-tag"><i className="bi bi-controller"></i>HTML · CSS · JS</span></span>
                    <span className="tr-card tr-card-b"><img src="/p_images/PicnicGames_Image.png" alt="" loading="lazy" /></span>
                  </span>
                </Link>
              </div>

              <Link to="/projects" className="work-all reveal">See all projects <i className="bi bi-arrow-right"></i></Link>
            </div>
          </section>

          {/* ══ PROCESS ════════════════════════════════════════════════ */}
          <section id="process" className="paper">
            <div className="container">
              <span className="eyebrow reveal">/ How I work</span>
              <h2 className="h-display reveal rd1">From idea to <span className="serif">launch</span></h2>

              <div className="steps" data-draw-track="" data-draw-nodes=".step-dot" data-draw-mode="h" data-draw-amp="22">
                <div className="step-col reveal">
                  <span className="draw-node step-dot" aria-hidden="true"></span>
                  <div className="step cx-card">
                    <span className="cx-blob" aria-hidden="true"></span>
                    <span className="cx-ico" aria-hidden="true"><i className="bi bi-arrow-up-right"></i></span>
                  <div className="step-n">01</div>
                  <div className="step-ico"><i className="bi bi-chat-dots"></i></div>
                  <h3>Discover</h3>
                  <p>Understanding your goals, audience and scope before writing a single line.</p>
                  </div>
                </div>
                <div className="step-col reveal rd1">
                  <span className="draw-node step-dot" aria-hidden="true"></span>
                  <div className="step cx-card">
                    <span className="cx-blob" aria-hidden="true"></span>
                    <span className="cx-ico" aria-hidden="true"><i className="bi bi-arrow-up-right"></i></span>
                  <div className="step-n">02</div>
                  <div className="step-ico"><i className="bi bi-vector-pen"></i></div>
                  <h3>Design</h3>
                  <p>Layouts and interactions that feel intuitive on every screen size.</p>
                  </div>
                </div>
                <div className="step-col reveal rd2">
                  <span className="draw-node step-dot" aria-hidden="true"></span>
                  <div className="step cx-card">
                    <span className="cx-blob" aria-hidden="true"></span>
                    <span className="cx-ico" aria-hidden="true"><i className="bi bi-arrow-up-right"></i></span>
                  <div className="step-n">03</div>
                  <div className="step-ico"><i className="bi bi-code-square"></i></div>
                  <h3>Build</h3>
                  <p>Clean, semantic code — frontend and backend — shared with you as it grows.</p>
                  </div>
                </div>
                <div className="step-col reveal rd3">
                  <span className="draw-node step-dot" aria-hidden="true"></span>
                  <div className="step cx-card">
                    <span className="cx-blob" aria-hidden="true"></span>
                    <span className="cx-ico" aria-hidden="true"><i className="bi bi-arrow-up-right"></i></span>
                  <div className="step-n">04</div>
                  <div className="step-ico"><i className="bi bi-rocket-takeoff"></i></div>
                  <h3>Launch</h3>
                  <p>Testing, SEO basics and deployment, plus support after go‑live.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ══ JOURNEY ════════════════════════════════════════════════ */}
          <section id="journey" className="paper">
            <div className="container">
              <div className="journey-grid">
                <div className="j-photo reveal">
                  <img src="/Okasha.webp" alt="Portrait of Okasha Bukhari" loading="lazy" width="986" height="1123" />
                  <div className="j-photo-cap">
                    <p>Clean code solves problems — curiosity keeps me building.</p>
                    <a href="https://github.com/okashabukhari1" target="_blank" rel="noopener noreferrer">See my GitHub <i className="bi bi-github"></i></a>
                  </div>
                </div>

                <div className="j-about reveal rd1">
                  <h2>More than a developer — your <span className="serif">partner</span> in shipping ideas.</h2>
                  <div className="j-about-body">
                    <p>My tech journey started in 2020 with curiosity about computers, grew through graphic design and video,
                      and became software development when I joined <strong>Aptech</strong> in 2025.</p>
                    <p>I enjoy crafting interfaces, but I'm most excited by <strong>backend, databases and system
                        design</strong> — understanding how things work behind the scenes.</p>
                    <p><Link to="/about">Read my full story →</Link></p>
                  </div>
                </div>

                <div className="j-time reveal rd2">
                  <h3>My Journey</h3>
                  <div className="tl-item">
                    <div className="tl-role">Full‑Stack Development</div>
                    <div className="tl-org">PHP · Laravel · MySQL · C# · .NET</div>
                    <div className="tl-year">2025 – Now</div>
                  </div>
                  <div className="tl-item">
                    <div className="tl-role">Real‑World Frontend Projects</div>
                    <div className="tl-org">FureverCare · Travel Smart · Picnic Games</div>
                    <div className="tl-year">2025</div>
                  </div>
                  <div className="tl-item">
                    <div className="tl-role">Software Development Student</div>
                    <div className="tl-org">Aptech, Karachi</div>
                    <div className="tl-year">2025</div>
                  </div>
                  <div className="tl-item">
                    <div className="tl-role">Graphic Design &amp; Video</div>
                    <div className="tl-org">Photoshop · Illustrator · Premiere Pro</div>
                    <div className="tl-year">2021 – 2023</div>
                  </div>
                  <div className="tl-item">
                    <div className="tl-role">First Steps in Tech</div>
                    <div className="tl-org">Digital skills &amp; fundamentals</div>
                    <div className="tl-year">2020</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ══ CTA ════════════════════════════════════════════════════ */}
          <section id="cta">
            <div className="cta-frame">
              <div className="hero-grain"></div>
              <span className="eyebrow reveal">Got an idea?</span>
              <h2 className="cta-word reveal rd1">Let's <span className="serif">build</span> it</h2>
              <p className="reveal rd2">Open for freelance work, junior roles and collaborations. Tell me what you're making.</p>
              <div className="cta-actions reveal rd3">
                <Link to="/contact" className="hero-btn">Get in touch <i className="bi bi-arrow-up-right"></i></Link>
                <a href="https://wa.me/923272707981" target="_blank" rel="noopener noreferrer" className="btn-line"><i className="bi bi-whatsapp"></i> WhatsApp</a>
              </div>
            </div>
          </section>

          {/* ══ FOOTER ═════════════════════════════════════════════════ */}



      </main>
    </div>
  )
}
