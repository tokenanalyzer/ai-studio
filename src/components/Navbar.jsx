import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const NAV_LINKS = ['Home', 'Sprint', 'Services', 'About']

export default function Navbar() {
  const navRef = useRef(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    // Entrance reveal
    gsap.fromTo(
      navRef.current,
      { y: -40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', delay: 0.2 }
    )

    // Condense the bar once the page scrolls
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

  return (
    <header
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b border-transparent
                 [&.is-scrolled]:border-line/70 [&.is-scrolled]:bg-ink/80 [&.is-scrolled]:backdrop-blur-md"
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
        {/* Logo — strictly top-left */}
        <a href="#home" className="flex items-center gap-0 shrink-0" aria-label="Ai Studio home">
          <AiStudioLogo />
        </a>

        {/* Center nav links */}
        <ul className="hidden items-center gap-10 font-display text-sm uppercase tracking-wider2 text-mute md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link}>
              <a href={`#${link.toLowerCase()}`} className="relative transition-colors hover:text-bone">
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* Get Started + menu — strictly top-right */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden rounded-full border border-crimson/60 bg-crimson/10 px-5 py-2.5 font-display text-sm font-medium
                       text-bone transition-all hover:bg-crimson hover:text-ink hover:shadow-[0_0_24px_rgba(255,45,62,0.45)] sm:inline-block"
          >
            Get Started
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-bone md:hidden"
          >
            <span className="relative block h-3 w-4">
              <span
                className={`absolute left-0 top-0 h-px w-4 bg-bone transition-transform ${open ? 'translate-y-1.5 rotate-45' : ''}`}
              />
              <span
                className={`absolute left-0 bottom-0 h-px w-4 bg-bone transition-transform ${open ? '-translate-y-1.5 -rotate-45' : ''}`}
              />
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
          {NAV_LINKS.map((link) => (
            <li key={link}>
              <a href={`#${link.toLowerCase()}`} className="block py-2" onClick={() => setOpen(false)}>
                {link}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-block rounded-full border border-crimson/60 bg-crimson/10 px-5 py-2.5 text-bone"
            >
              Get Started
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}

/**
 * Custom "Ai Studio" logotype.
 * The "A" and the dot of the "i" are hand-drawn so a tiny ship can be
 * animated along a precise path from the apex of the A to the dot,
 * where it "lands" and pulses like a beacon.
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
          <stop offset="0" stopColor="#ff8a90" />
          <stop offset="1" stopColor="#ff2d3e" />
        </linearGradient>
        <filter id="shipGlow" x="-200%" y="-200%" width="500%" height="500%">
          <feGaussianBlur stdDeviation="1.1" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* A mark — solid wedge with a triangular notch (evenodd) standing in for the crossbar */}
      <path
        d="M3 40 L17 5 L31 40 Z M12.5 31 L21.5 31 L17 22 Z"
        fill="url(#aGrad)"
        fillRule="evenodd"
      />

      {/* i stem */}
      <rect x="40.5" y="17" width="5" height="23" rx="1.5" fill="#f3f1ee" />

      {/* landing pad ring + the dot of the i */}
      <circle cx="43" cy="6.5" r="5" fill="none" stroke="#ff2d3e" strokeOpacity="0.5" strokeWidth="1.2">
        <animate attributeName="r" values="3.6;5.4;3.6" dur="2.4s" repeatCount="indefinite" />
        <animate attributeName="stroke-opacity" values="0.7;0.15;0.7" dur="2.4s" repeatCount="indefinite" />
      </circle>
      <circle cx="43" cy="6.5" r="2.2" fill="#ff2d3e" />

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

      {/* Thruster trail */}
      <g filter="url(#shipGlow)" opacity="0.55">
        <circle r="2.2" fill="#ff2d3e">
          <animateMotion
            dur="3.2s"
            repeatCount="indefinite"
            keyPoints="0;0;1;1"
            keyTimes="0;0.06;0.5;1"
            calcMode="linear"
            path="M -26 -20 C -8 -14 22 -2 43 6.5"
            begin="0.12s"
          />
          <animate
            attributeName="opacity"
            values="0;0.5;0.4;0"
            keyTimes="0;0.08;0.5;0.62"
            dur="3.2s"
            repeatCount="indefinite"
            begin="0.12s"
          />
        </circle>
      </g>

      {/* The ship itself, flying from the apex of the A to the dot of the i */}
      <g filter="url(#shipGlow)">
        <path d="M0 -2.6 L6.5 0 L0 2.6 L1.4 0 Z" fill="#ff2d3e">
          <animateMotion
            dur="3.2s"
            repeatCount="indefinite"
            rotate="auto"
            keyPoints="0;0;1;1"
            keyTimes="0;0.06;0.5;1"
            calcMode="spline"
            keySplines="0.3 0 0.2 1;0.3 0 0.2 1;0 0 0 0"
            path="M -26 -20 C -8 -14 22 -2 43 6.5"
          />
          <animate
            attributeName="opacity"
            values="0;1;1;0"
            keyTimes="0;0.06;0.55;0.62"
            dur="3.2s"
            repeatCount="indefinite"
          />
        </path>
      </g>
    </svg>
  )
}
