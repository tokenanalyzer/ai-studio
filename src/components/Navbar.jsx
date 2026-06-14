import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import gsap from 'gsap'

const SECTION_LINKS = [
  { label: 'Sprint', anchor: 'sprint' },
  { label: 'Services', anchor: 'services' },
]

export default function Navbar() {
  const navRef = useRef(null)
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === '/'

  useEffect(() => {
    gsap.fromTo(
      navRef.current,
      { y: -40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', delay: 0.2 }
    )
    const onScroll = () => {
      if (window.scrollY > 24) {
        navRef.current?.classList.add('is-scrolled')
      } else {
        navRef.current?.classList.remove('is-scrolled')
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function handleSectionLink(anchor) {
    setOpen(false)
    if (isHome) {
      document.getElementById(anchor)?.scrollIntoView({ behavior: 'smooth' })
    } else {
      navigate(`/#${anchor}`)
    }
  }

  return (
    <header
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b border-transparent
                 [&.is-scrolled]:border-line/70 [&.is-scrolled]:bg-ink/80 [&.is-scrolled]:backdrop-blur-md"
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-0 shrink-0" aria-label="Ai Studio home">
          <AiStudioLogo />
        </Link>

        {/* Center nav links */}
        <ul className="hidden items-center gap-8 font-display text-sm uppercase tracking-wider2 text-mute md:flex">
          <li>
            <Link to="/" className="relative transition-colors hover:text-bone">Home</Link>
          </li>
          {SECTION_LINKS.map((link) => (
            <li key={link.label}>
              <button
                onClick={() => handleSectionLink(link.anchor)}
                className="relative transition-colors hover:text-bone"
              >
                {link.label}
              </button>
            </li>
          ))}
          <li>
            <Link to="/about" className="relative transition-colors hover:text-bone">About</Link>
          </li>
          <li>
            <Link to="/blog" className="relative transition-colors hover:text-bone">Blog</Link>
          </li>
          <li>
            <Link to="/privacy" className="relative transition-colors hover:text-bone">Privacy</Link>
          </li>
        </ul>

        {/* Get Started + mobile menu toggle */}
        <div className="flex items-center gap-3">
          <Link
            to="/#contact"
            onClick={() => {
              if (isHome) {
                setTimeout(() => {
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                }, 50)
              }
            }}
            className="hidden rounded-full border border-orange/60 bg-orange/10 px-5 py-2.5 font-display text-sm font-medium
                       text-bone transition-all hover:bg-orange hover:text-ink hover:shadow-orange-sm sm:inline-block"
          >
            Get Started
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-bone md:hidden"
          >
            <span className="relative block h-3 w-4">
              <span className={`absolute left-0 top-0 h-px w-4 bg-bone transition-transform ${open ? 'translate-y-1.5 rotate-45' : ''}`} />
              <span className={`absolute left-0 bottom-0 h-px w-4 bg-bone transition-transform ${open ? '-translate-y-1.5 -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`grid overflow-hidden border-line/60 bg-ink/95 backdrop-blur-md transition-all duration-300 md:hidden ${
          open ? 'grid-rows-[1fr] border-t opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <ul className="flex flex-col gap-1 px-6 py-4 font-display text-sm uppercase tracking-wider2 text-mute">
          <li>
            <Link to="/" className="block py-2" onClick={() => setOpen(false)}>Home</Link>
          </li>
          {SECTION_LINKS.map((link) => (
            <li key={link.label}>
              <button className="block w-full py-2 text-left" onClick={() => handleSectionLink(link.anchor)}>
                {link.label}
              </button>
            </li>
          ))}
          <li>
            <Link to="/about" className="block py-2" onClick={() => setOpen(false)}>About</Link>
          </li>
          <li>
            <Link to="/blog" className="block py-2" onClick={() => setOpen(false)}>Blog</Link>
          </li>
          <li>
            <Link to="/privacy" className="block py-2" onClick={() => setOpen(false)}>Privacy</Link>
          </li>
          <li>
            <button
              onClick={() => handleSectionLink('contact')}
              className="mt-2 inline-block rounded-full border border-orange/60 bg-orange/10 px-5 py-2.5 text-bone"
            >
              Get Started
            </button>
          </li>
        </ul>
      </div>
    </header>
  )
}

/**
 * Ai Studio logotype — spaceship travels from apex of "A" → dot of "i" in "Ai"
 * then continues across to the "i" in "Studio".
 */
function AiStudioLogo() {
  return (
    <svg
      viewBox="0 0 190 48"
      className="h-7 w-auto sm:h-8"
      role="img"
      aria-label="Ai Studio"
    >
      <defs>
        <linearGradient id="aGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fb923c" />
          <stop offset="1" stopColor="#f97316" />
        </linearGradient>
        <filter id="shipGlow" x="-200%" y="-200%" width="500%" height="500%">
          <feGaussianBlur stdDeviation="1.3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* A mark */}
      <path
        d="M3 40 L17 5 L31 40 Z M12.5 31 L21.5 31 L17 22 Z"
        fill="url(#aGrad)"
        fillRule="evenodd"
      />

      {/* i stem */}
      <rect x="40.5" y="17" width="5" height="23" rx="1.5" fill="#f3f1ee" />

      {/* Landing pad — dot of i in "Ai" */}
      <circle cx="43" cy="6.5" r="5" fill="none" stroke="#f97316" strokeOpacity="0.4" strokeWidth="1.2">
        <animate attributeName="r" values="3.6;5.4;3.6" dur="2.4s" repeatCount="indefinite" />
        <animate attributeName="stroke-opacity" values="0.6;0.12;0.6" dur="2.4s" repeatCount="indefinite" />
      </circle>
      <circle cx="43" cy="6.5" r="2.2" fill="#f97316" />

      {/* "Studio" wordmark */}
      <text
        x="55"
        y="33"
        fontFamily="Sora, sans-serif"
        fontWeight="700"
        fontSize="25"
        letterSpacing="0.5"
        fill="#f3f1ee"
      >
        Studio
      </text>

      {/* Landing pad — dot area near "i" in Studio (~x=107, y=8) */}
      <circle cx="107" cy="8" r="4" fill="none" stroke="#f97316" strokeOpacity="0.3" strokeWidth="1">
        <animate attributeName="r" values="2.5;4.2;2.5" dur="2.4s" repeatCount="indefinite" begin="1.6s" />
        <animate attributeName="stroke-opacity" values="0.5;0.1;0.5" dur="2.4s" repeatCount="indefinite" begin="1.6s" />
      </circle>
      <circle cx="107" cy="8" r="1.8" fill="#f97316">
        <animate attributeName="opacity" values="0;0;0;1;1;0" keyTimes="0;0.3;0.5;0.55;0.9;1" dur="3.8s" repeatCount="indefinite" />
      </circle>

      {/* Thruster trail — full arc A → Studio i */}
      <g filter="url(#shipGlow)" opacity="0.5">
        <circle r="2.2" fill="#f97316">
          <animateMotion
            dur="3.8s"
            repeatCount="indefinite"
            keyPoints="0;0;1;1"
            keyTimes="0;0.05;0.7;1"
            calcMode="linear"
            path="M -26 -20 C 0 -10 55 10 107 8"
            begin="0.1s"
          />
          <animate
            attributeName="opacity"
            values="0;0.5;0.35;0"
            keyTimes="0;0.07;0.7;0.78"
            dur="3.8s"
            repeatCount="indefinite"
            begin="0.1s"
          />
        </circle>
      </g>

      {/* Spaceship — from A apex to i in Studio */}
      <g filter="url(#shipGlow)">
        <path d="M0 -2.6 L6.5 0 L0 2.6 L1.4 0 Z" fill="#f97316">
          <animateMotion
            dur="3.8s"
            repeatCount="indefinite"
            rotate="auto"
            keyPoints="0;0;1;1"
            keyTimes="0;0.05;0.7;1"
            calcMode="spline"
            keySplines="0.3 0 0.2 1;0.3 0 0.2 1;0 0 0 0"
            path="M -26 -20 C 0 -10 55 10 107 8"
          />
          <animate
            attributeName="opacity"
            values="0;1;1;0"
            keyTimes="0;0.06;0.72;0.78"
            dur="3.8s"
            repeatCount="indefinite"
          />
        </path>
      </g>
    </svg>
  )
}
