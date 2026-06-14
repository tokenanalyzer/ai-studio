import { Link } from 'react-router-dom'

const MARQUEE_TEXT = 'Design With Purpose.  —  Build With Impact.  —  AI Sprint Team On Demand.  —  '

const STUDIO_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Admin', href: '/admin' },
]

const CONNECT_LINKS = [
  { label: 'WhatsApp', href: 'https://wa.me/919967873413', external: true },
  { label: 'Email Us', href: 'mailto:adilstudio428@gmail.com', external: true },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/adil-hussain', external: true },
  { label: 'X / Twitter', href: 'https://x.com/Husain3413', external: true },
  { label: 'GitHub', href: 'https://github.com/tokenanalyzer', external: true },
]

function NavLink({ link }) {
  if (link.external) {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer"
        className="text-sm text-mute transition-colors hover:text-orange">
        {link.label}
      </a>
    )
  }
  return (
    <Link to={link.href} className="text-sm text-mute transition-colors hover:text-orange">
      {link.label}
    </Link>
  )
}

export default function Footer() {
  return (
    <footer className="relative w-full overflow-hidden bg-ink pt-24">
      <div className="ambient-grid pointer-events-none absolute inset-0 opacity-15" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid gap-14 border-b border-line pb-16 lg:grid-cols-[1.3fr_1fr]">
          {/* Left CTA */}
          <div>
            <p className="font-mono text-xs uppercase tracking-wider2 text-orange-soft">// Let's build</p>
            <h2 className="mt-5 max-w-xl font-display text-4xl font-bold leading-[1.1] tracking-tightest text-bone sm:text-5xl lg:text-6xl glow-orange-sm">
              Ready to ship your next AI experience?
            </h2>
            <a
              href="mailto:adilstudio428@gmail.com"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-orange px-7 py-3.5 font-display text-sm font-semibold text-ink shadow-orange-glow transition-transform hover:scale-105"
            >
              Book a call
              <span aria-hidden>→</span>
            </a>

            {/* Contact details */}
            <div className="mt-10 space-y-3">
              <a href="https://wa.me/919967873413" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 font-mono text-sm text-mute transition-colors hover:text-orange">
                <span className="text-orange">WA</span> +91 9967873413
              </a>
              <a href="mailto:adilstudio428@gmail.com"
                className="flex items-center gap-2 font-mono text-sm text-mute transition-colors hover:text-orange">
                <span className="text-orange">✉</span> adilstudio428@gmail.com
              </a>
              <a href="https://linkedin.com/in/adil-hussain" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 font-mono text-sm text-mute transition-colors hover:text-orange">
                <span className="text-orange">in</span> Adil Hussain
              </a>
              <a href="https://x.com/Husain3413" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 font-mono text-sm text-mute transition-colors hover:text-orange">
                <span className="text-orange">𝕏</span> @Husain3413
              </a>
              <a href="https://github.com/tokenanalyzer" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 font-mono text-sm text-mute transition-colors hover:text-orange">
                <span className="text-orange">⌥</span> tokenanalyzer
              </a>
            </div>
          </div>

          {/* Right link groups */}
          <div className="grid grid-cols-2 gap-10 sm:justify-self-end">
            <div>
              <p className="font-display text-sm font-semibold uppercase tracking-wider2 text-bone">Studio</p>
              <ul className="mt-4 space-y-3">
                {STUDIO_LINKS.map((link) => (
                  <li key={link.label}>
                    <NavLink link={link} />
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-display text-sm font-semibold uppercase tracking-wider2 text-bone">Connect</p>
              <ul className="mt-4 space-y-3">
                {CONNECT_LINKS.map((link) => (
                  <li key={link.label}>
                    <NavLink link={link} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 py-8 text-center font-mono text-xs uppercase tracking-wider2 text-mute sm:flex-row sm:text-left">
          <span>© {new Date().getFullYear()} Ai Studio · <span className="text-orange">Powered by Rectangle Pvt Ltd</span></span>
          <span>Built with React, GSAP &amp; Tailwind</span>
        </div>
      </div>

      {/* Infinite marquee ribbon */}
      <div className="relative w-full overflow-hidden border-t border-line bg-orange py-4">
        <div className="flex w-max animate-marquee whitespace-nowrap">
          <span className="px-4 font-display text-lg font-semibold uppercase tracking-wider2 text-ink sm:text-2xl">
            {MARQUEE_TEXT.repeat(4)}
          </span>
          <span className="px-4 font-display text-lg font-semibold uppercase tracking-wider2 text-ink sm:text-2xl">
            {MARQUEE_TEXT.repeat(4)}
          </span>
        </div>
      </div>
    </footer>
  )
}
