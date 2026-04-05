import { useRevealChildren } from '../hooks/useReveal'
import { personalInfo } from '../data/portfolio'

export default function ContactSection() {
  const ref = useRevealChildren()

  return (
    <section className="contact-section" id="contact" ref={ref}>
      <div className="contact-inner">
        <div className="section-eyebrow" style={{ justifyContent: 'center' }}>
          <span className="section-num">05</span>
          <div className="section-line" />
          <span className="section-label-text">Contact</span>
          <div className="section-line" />
        </div>

        <h2
          className="section-title reveal"
          style={{ marginBottom: '16px' }}
        >
          Let's Build<br />Something Together
        </h2>

        <p className="contact-sub reveal reveal-delay-1">
          Open to fullstack roles, freelance projects & collaborations
        </p>

        <a
          href={`mailto:${personalInfo.email}`}
          className="contact-email reveal reveal-delay-2"
        >
          {personalInfo.email}
        </a>

        <div className="contact-meta reveal reveal-delay-2">
          <div className="contact-meta-item">
            <span className="contact-meta-icon">📍</span>
            {personalInfo.location}
          </div>
          <div className="contact-meta-item">
            <span className="contact-meta-icon">📞</span>
            {personalInfo.phone}
          </div>
          <div className="contact-meta-item">
            <span className="contact-meta-icon">🎓</span>
            {personalInfo.university}
          </div>
        </div>

        <div className="reveal reveal-delay-3">
          <a
            href={`mailto:${personalInfo.email}`}
            className="btn btn-primary"
          >
            Send a Message ✉
          </a>
        </div>
      </div>
    </section>
  )
}
