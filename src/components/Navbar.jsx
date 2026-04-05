import { useState } from 'react'

const links = [
  { href: '#about',      label: 'About' },
  { href: '#skills',     label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects',   label: 'Projects' },
  { href: '#contact',    label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const close = () => setOpen(false)

  return (
    <>
      <nav className="nav">
        <a href="#home" className="nav-logo">
          <div className="nav-logo-hex">UK</div>
          UK.dev
        </a>

        {/* Desktop links */}
        <ul className="nav-links">
          {links.map(({ href, label }) => (
            <li key={href}><a href={href} className="nav-link">{label}</a></li>
          ))}
        </ul>

        {/* Hamburger */}
        <button
          className={`nav-hamburger${open ? ' open' : ''}`}
          onClick={() => setOpen(o => !o)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </nav>

      {/* Mobile Drawer */}
      <div className={`nav-drawer${open ? ' open' : ''}`} onClick={close}>
        {links.map(({ href, label }) => (
          <a key={href} href={href} className="nav-link" onClick={close}
            style={{ fontSize: '1.5rem', letterSpacing: '0.1em' }}>
            {label}
          </a>
        ))}
      </div>
    </>
  )
}
