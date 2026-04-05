import Hero3D from './Hero3D'
import { personalInfo } from '../data/portfolio'

export default function HeroSection() {
  return (
    <section id="home" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      position: 'relative',
      overflow: 'hidden',
      padding: '0',
    }}>
      {/* 3D canvas fills right half on desktop, full bg on mobile */}
      <div style={{
        position: 'absolute',
        inset: 0,
        zIndex: 0,
      }}>
        <Hero3D />
      </div>

      {/* Dark gradient mask so text is readable on mobile */}
      <div style={{
        position: 'absolute',
        inset: 0,
        zIndex: 1,
        background: 'linear-gradient(to right, rgba(3,3,6,0.97) 0%, rgba(3,3,6,0.85) 50%, rgba(3,3,6,0.15) 100%)',
        pointerEvents: 'none',
      }} className="hero-gradient-mask" />

      {/* Content */}
      <div className="hero-content-wrap" style={{
        position: 'relative',
        zIndex: 2,
        width: '100%',
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '120px 56px 80px',
        display: 'flex',
        alignItems: 'center',
      }}>
        <div className="hero-left">
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-dot" />
            <span className="hero-eyebrow-text">Available for opportunities</span>
          </div>

          <h1 className="hero-name">
            <span className="hero-name-solid">Uttam</span>
            <span className="hero-name-outline">Kumar</span>
          </h1>

          <div className="hero-role-line">
            <span className="hero-role-bracket">{'<'}</span>
            <span className="hero-role-text">{personalInfo.tagline}</span>
            <span className="hero-role-bracket">{'/>'}</span>
          </div>

          <p className="hero-desc">{personalInfo.description}</p>

          <div className="hero-ctas">
            <a href="#projects" className="btn btn-primary">View Projects ↗</a>
            <a href={`mailto:${personalInfo.email}`} className="btn btn-ghost">Hire Me</a>
          </div>

          {/* Scroll hint */}
          <div className="hero-scroll">
            <div className="hero-scroll-line" />
            <span className="hero-scroll-text">Scroll</span>
          </div>
        </div>
      </div>
    </section>
  )
}
