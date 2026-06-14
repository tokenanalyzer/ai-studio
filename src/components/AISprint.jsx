import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const STATS = [
  { value: '3M+', label: 'Data points processed daily', sub: 'Across live production models' },
  { value: '95%', label: 'On-time sprint delivery', sub: 'Across 150+ shipped releases' },
  { value: '88%', label: 'Adoption after launch', sub: 'Teams keep using what we build' },
]

export default function AISprint() {
  const sectionRef = useRef(null)
  const jellyRef = useRef(null)
  const cardsRef = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(jellyRef.current, {
        yPercent: -18,
        scale: 1.08,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })

      gsap.fromTo(
        cardsRef.current,
        { rotateX: -90, opacity: 0, transformPerspective: 800, transformOrigin: '50% 100%' },
        {
          rotateX: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.18,
          scrollTrigger: {
            trigger: cardsRef.current[0],
            start: 'top 88%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="sprint"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-ink py-28"
    >
      {/* Full-screen jellyfish background layer */}
      <div className="pointer-events-none absolute inset-0">
        <img
          ref={jellyRef}
          src="/53259.jpg"
          alt="Deep red bioluminescent jellyfish drifting in the dark"
          className="h-[120%] w-full scale-110 object-cover object-center opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/40 to-ink/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" />
        {/* Subtle orange aura from top */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-orange/5 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl gap-16 px-6 md:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        {/* Left heading */}
        <div className="max-w-2xl">
          <p className="mb-5 font-mono text-xs uppercase tracking-wider2 text-orange-soft">// 02 — AI Sprint</p>
          <h2 className="font-display text-5xl font-bold leading-[1.05] tracking-tightest text-bone sm:text-6xl lg:text-[5.5rem] glow-orange-sm">
            Your AI
            <br />
            Sprint Team
            <br />
            <span className="text-orange">On Demand</span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-mute sm:text-lg">
            From discovery to deployment, we plug into your stack to prototype,
            validate and launch AI experiences your users actually love.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#services"
              className="rounded-full border border-line bg-surface/70 px-6 py-3 font-display text-sm font-medium text-bone backdrop-blur-sm transition-colors hover:border-orange/60 hover:text-orange-soft"
            >
              Explore Services
            </a>
            <a
              href="#contact"
              className="rounded-full bg-orange px-6 py-3 font-display text-sm font-semibold text-ink shadow-orange-glow transition-transform hover:scale-105"
            >
              View Pricing Plans
            </a>
          </div>
        </div>

        {/* Bottom-right stacked glassmorphism data cards */}
        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1 lg:justify-self-end lg:max-w-sm">
          {STATS.map((stat, i) => (
            <div
              key={stat.value}
              ref={(el) => (cardsRef.current[i] = el)}
              className="glass-card rounded-2xl p-5 [transform-style:preserve-3d]"
            >
              <p className="font-display text-4xl font-bold text-orange glow-orange-sm sm:text-5xl">{stat.value}</p>
              <p className="mt-2 text-sm font-medium text-bone/90">{stat.label}</p>
              <p className="mt-1 font-mono text-xs uppercase tracking-wider2 text-mute">{stat.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
