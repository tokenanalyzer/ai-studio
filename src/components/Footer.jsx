const MARQUEE_TEXT = 'Design With Purpose.  —  Build With Impact.  —  AI Sprint Team On Demand.  —  '

const LINK_GROUPS = [
  {
    title: 'Studio',
    links: ['Services', 'Work', 'About', 'Careers'],
  },
  {
    title: 'Connect',
    links: ['Contact', 'Twitter / X', 'LinkedIn', 'Dribbble'],
  },
]

export default function Footer() {
  return (
    <footer id="contact" className="relative w-full overflow-hidden bg-ink pt-24">
      <div className="ambient-grid pointer-events-none absolute inset-0 opacity-15" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid gap-14 border-b border-line pb-16 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider2 text-crimson-soft">// Let's build</p>
            <h2 className="mt-5 max-w-xl font-display text-4xl font-bold leading-[1.1] tracking-tightest text-bone sm:text-5xl lg:text-6xl">
              Ready to ship your next AI experience?
            </h2>
            <a
              href="mailto:hello@aistudio.dev"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-crimson px-7 py-3.5 font-display text-sm font-semibold text-ink shadow-[0_0_30px_rgba(255,45,62,0.35)] transition-transform hover:scale-105"
            >
              Book a call
              <span aria-hidden>→</span>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:justify-self-end">
            {LINK_GROUPS.map((group) => (
              <div key={group.title}>
                <p className="font-display text-sm font-semibold uppercase tracking-wider2 text-bone">
                  {group.title}
                </p>
                <ul className="mt-4 space-y-3">
                  {group.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-sm text-mute transition-colors hover:text-crimson-soft">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 py-8 text-center font-mono text-xs uppercase tracking-wider2 text-mute sm:flex-row sm:text-left">
          <span>© {new Date().getFullYear()} Ai Studio. All rights reserved.</span>
          <span>Built with React, GSAP &amp; Tailwind</span>
        </div>
      </div>

      {/* Infinite marquee ribbon, flush at the bottom */}
      <div className="relative w-full overflow-hidden border-t border-line bg-crimson py-4">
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
