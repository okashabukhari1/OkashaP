import { Link } from 'react-router-dom'
import { usePage } from '../lib/usePage'
import '../styles/pages/contact.css'

/* Generated from the static contact.html (main content), then hand-adjusted. */
export default function ContactPage() {
  const ref = usePage()
  return (
    <div className="pg-contact" ref={ref}>
      <main>
          <header className="page-hero">
            <div className="ph-frame">
              <div className="blob blob-1"></div><div className="blob blob-2"></div><div className="blob blob-3"></div>
              <div className="hero-grain"></div>
              <div className="ph-crumb"><Link to="/">Home</Link><i className="bi bi-chevron-right"></i>Contact</div>
              <h1>
                <span className="ph-word" aria-hidden="true"><span>H</span><span>E</span><span>L</span><span>L</span><span>O</span></span>
                <span className="sr-only">Hire Okasha Bukhari — Full Stack Developer Available Now</span>
              </h1>
              <div className="ph-bottom">
                <p className="ph-sub">Open for freelance work, junior roles, internships and collaborations. <em>I reply within 24 hours.</em></p>
                <div className="ph-card">
                  <div className="ph-card-label">Currently available <span className="pulse"></span></div>
                  <div className="ph-card-title">Karachi, PK <span className="serif">· Remote OK</span></div>
                  <p>Pick a channel below — I'm quickest on WhatsApp.</p>
                </div>
              </div>
            </div>
          </header>

          <section className="section paper">
            <div className="container">
              <div className="sec-top">
                <div>
                  <span className="eyebrow reveal">/ Get in touch</span>
                  <h2 className="h-display reveal rd1">Let's <span className="serif">build</span> something together.</h2>
                </div>
                <p className="reveal rd2">Whether it's a freelance project, a junior role, an internship or just a conversation — reach me through any of these.</p>
              </div>

              <div className="bento">
                <div className="bc bc-email reveal">
                  <span className="bc-email-big" aria-hidden="true">@</span>
                  <div className="bc-top">
                    <span className="bc-ico"><i className="bi bi-envelope-fill"></i></span>
                    <a className="bc-arrow" href="mailto:okashabukhari295@gmail.com" aria-label="Email Okasha Bukhari"><i className="bi bi-arrow-up-right"></i></a>
                  </div>
                  <div className="bc-k">Email — best for project details</div>
                  <div className="bc-v">okashabukhari295<br />@gmail.com</div>
                  <div className="bc-actions">
                    <a className="copy-btn mail-btn" href="mailto:okashabukhari295@gmail.com"><i className="bi bi-send"></i> Write an email</a>
                    <button className="copy-btn" type="button" data-copy="okashabukhari295@gmail.com"><i className="bi bi-copy"></i> Copy address</button>
                  </div>
                </div>

                <a className="bc cx-card cx-wa bc-wa reveal rd1" href="https://wa.me/923272707981" target="_blank" rel="noopener noreferrer">
                  <span className="cx-blob" aria-hidden="true"></span>
                  <div className="bc-top">
                    <span className="bc-ico"><i className="bi bi-whatsapp"></i></span>
                    <span className="cx-ico" aria-hidden="true"><i className="bi bi-arrow-up-right"></i></span>
                  </div>
                  <div className="bc-k">WhatsApp — fastest reply</div>
                  <div className="bc-v">+92 327 270 7981</div>
                </a>

                <a className="bc cx-card cx-phone reveal rd2" href="tel:+923272707981">
                  <span className="cx-blob" aria-hidden="true"></span>
                  <div className="bc-top">
                    <span className="bc-ico"><i className="bi bi-telephone-fill"></i></span>
                    <span className="cx-ico" aria-hidden="true"><i className="bi bi-arrow-up-right"></i></span>
                  </div>
                  <div className="bc-k">Phone</div>
                  <div className="bc-v">Give me <span className="serif">a call</span></div>
                </a>

                <a className="bc cx-card cx-gh reveal rd3" href="https://github.com/okashabukhari1" target="_blank" rel="noopener noreferrer">
                  <span className="cx-blob" aria-hidden="true"></span>
                  <div className="bc-top">
                    <span className="bc-ico"><i className="bi bi-github"></i></span>
                    <span className="cx-ico" aria-hidden="true"><i className="bi bi-arrow-up-right"></i></span>
                  </div>
                  <div className="bc-k">GitHub</div>
                  <div className="bc-v">okashabukhari1</div>
                </a>

                <div className="bc bc-loc reveal">
                  <span className="map-pin" aria-hidden="true"><span className="pulse"></span></span>
                  <div className="bc-top">
                    <span className="bc-ico"><i className="bi bi-geo-alt-fill"></i></span>
                  </div>
                  <div className="loc-row">
                    <div>
                      <div className="bc-k">Location</div>
                      <div className="bc-v">Karachi, Pakistan <span className="serif">· Remote OK</span></div>
                    </div>
                    <div className="loc-time"><span id="localTime">—</span><small>Local time (PKT)</small></div>
                  </div>
                </div>

                <a className="bc cx-card cx-ig reveal rd1" href="https://www.instagram.com/okasha_bukhari1/" target="_blank" rel="noopener noreferrer">
                  <span className="cx-blob" aria-hidden="true"></span>
                  <div className="bc-top">
                    <span className="bc-ico"><i className="bi bi-instagram"></i></span>
                    <span className="cx-ico" aria-hidden="true"><i className="bi bi-arrow-up-right"></i></span>
                  </div>
                  <div className="bc-k">Instagram</div>
                  <div className="bc-v">@okasha_bukhari1</div>
                </a>

                <div className="bc bc-status reveal rd2">
                  <div className="bc-top">
                    <span className="bc-ico"><i className="bi bi-clock-fill"></i></span>
                    <span className="status-pill">Available</span>
                  </div>
                  <div className="bc-k">Response time</div>
                  <div className="bc-v">Within <span className="serif">24 hours</span> — always</div>
                </div>
              </div>
            </div>
          </section>

          <section className="section paper-2">
            <div className="container">
              <div className="sec-top">
                <div>
                  <span className="eyebrow reveal">/ What happens next</span>
                  <h2 className="h-display reveal rd1">After you <span className="serif">reach out</span></h2>
                </div>
                <p className="reveal rd2">Scroll — the line follows the journey from first message to launch.</p>
              </div>
              <div className="next-steps" data-draw-track="" data-draw-nodes=".ns-node" data-draw-mode="h" data-draw-amp="22">
                <div className="ns-col reveal">
                  <span className="draw-node ns-node" aria-hidden="true"></span>
                  <div className="ns cx-card">
                    <span className="cx-blob" aria-hidden="true"></span>
                    <span className="cx-ico" aria-hidden="true"><i className="bi bi-chat-dots"></i></span>
                    <div className="ns-n cx-txt">01</div><h3>I reply within a day</h3><p>Usually much sooner — with questions to understand your goals and scope.</p>
                  </div>
                </div>
                <div className="ns-col reveal rd1">
                  <span className="draw-node ns-node" aria-hidden="true"></span>
                  <div className="ns cx-card">
                    <span className="cx-blob" aria-hidden="true"></span>
                    <span className="cx-ico" aria-hidden="true"><i className="bi bi-clipboard-check"></i></span>
                    <div className="ns-n cx-txt">02</div><h3>We agree on a plan</h3><p>Clear deliverables, timeline and how we'll keep in touch along the way.</p>
                  </div>
                </div>
                <div className="ns-col reveal rd2">
                  <span className="draw-node ns-node" aria-hidden="true"></span>
                  <div className="ns cx-card">
                    <span className="cx-blob" aria-hidden="true"></span>
                    <span className="cx-ico" aria-hidden="true"><i className="bi bi-rocket-takeoff"></i></span>
                    <div className="ns-n cx-txt">03</div><h3>I build &amp; you review</h3><p>Regular progress updates until it's live and exactly how you want it.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <div className="copy-toast" id="copyToast" role="status" aria-live="polite"></div>

      </main>
    </div>
  )
}
