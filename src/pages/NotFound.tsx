import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="pg-details">
      <main style={{ minHeight: '80vh', display: 'grid', placeItems: 'center', padding: '140px 20px 80px', textAlign: 'center', background: 'var(--paper)', color: 'var(--ink-text)' }}>
        <div>
          <h1 style={{ fontFamily: 'var(--display)', fontWeight: 400, fontSize: 'clamp(4rem, 14vw, 10rem)', lineHeight: .9, textTransform: 'uppercase' }}>404</h1>
          <p style={{ color: 'var(--ink-muted)', margin: '14px 0 28px' }}>This page drifted away.</p>
          <Link to="/" className="btn-primary"><i className="bi bi-house"></i> Go home</Link>
        </div>
      </main>
    </div>
  )
}
