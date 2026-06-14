import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const COUNTERS = [
  { target: 400, suffix: '+', label: 'Trusted partners', fraction: 0.82 },
  { target: 230, suffix: '+', label: 'Launches shipped worldwide', fraction: 0.58 },
]

const RADIUS = 54
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export default function TeamSection() {
  const sectionRef = useRef(null)
  const numberRefs = useRef([])
  const ringRefs = useRef([])
  const imgRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%' },
        }
      )

      COUNTERS.forEach((counter, i) => {
        const numEl = numberRefs.current[i]
        const ringEl = ringRefs.current[i]
        const counterObj = { val: 0 }

        gsap.set(ringEl, { strokeDasharray: CIRCUMFERENCE, strokeDashoffset: CIRCUMFERENCE })

        gsap.to(counterObj, {
          val: counter.target,
          duration: 2.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            toggleActions: 'play none none none',
          },
          onUpdate: () => {
            if (numEl) numEl.textContent = `${Math.floor(counterObj.val)}${counter.suffix}`
          },
        })

        gsap.to(ringEl, {
          strokeDashoffset: CIRCUMFERENCE * (1 - counter.fraction),
          duration: 2.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            toggleActions: 'play none none none',
          },
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="relative w-full bg-ink py-28">
      <div className="ambient-grid pointer-events-none absolute inset-0 opacity-20" />

      <div className="relative z-10 mx-auto grid max-w-7xl gap-14 px-6 md:px-10 lg:grid-cols-2 lg:items-center lg:gap-20">
        {/* Left — portrait, cropped to the lower/body portion of the visor image */}
        <div ref={imgRef} className="relative order-1">
          <div className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem] lg:max-w-none">
            <img
              src="/53257.jpg"
              alt="Member of the Ai Studio team, lit in red and amber tones"
              className="h-full w-full object-cover"
              style={{ objectPosition: '50% 75%' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
            <div className="absolute inset-0 ring-1 ring-inset ring-crimson/15" />
          </div>
          <div className="absolute -bottom-6 -right-4 hidden rounded-2xl border border-line bg-surface/80 px-5 py-4 backdrop-blur-md sm:block">
            <p className="font-mono text-xs uppercase tracking-wider2 text-mute">Studio collective</p>
            <p className="font-display text-lg font-semibold text-bone">12 countries · 100+ disciplines</p>
          </div>
        </div>

        {/* Right — heading + circular counters */}
        <div className="order-2">
          <p className="mb-5 font-mono text-xs uppercase tracking-wider2 text-crimson-soft">// 04 — The Studio</p>
          <h2 className="font-display text-4xl font-bold leading-[1.08] tracking-tightest text-bone sm:text-5xl lg:text-6xl">
            Meet The Minds
            <br />
            Behind The Work
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-mute sm:text-lg">
            Ai Studio brings together designers, ML engineers and strategists to
            craft bold, thoughtful AI products — made with care, shipped with
            curiosity.
          </p>

          {/* Circular counters */}
          <div className="mt-10 flex flex-wrap items-center gap-8 sm:justify-end lg:justify-start">
            {COUNTERS.map((counter, i) => (
              <div key={counter.label} className="flex items-center gap-4">
                <div className="relative h-32 w-32 shrink-0 sm:h-36 sm:w-36">
                  <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
                    <circle cx="60" cy="60" r={RADIUS} fill="none" stroke="#232325" strokeWidth="6" />
                    <circle
                      ref={(el) => (ringRefs.current[i] = el)}
                      cx="60"
                      cy="60"
                      r={RADIUS}
                      fill="none"
                      stroke="#ff2d3e"
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span
                      ref={(el) => (numberRefs.current[i] = el)}
                      className="font-display text-3xl font-bold text-bone sm:text-4xl"
                    >
                      0
                    </span>
                  </div>
                </div>
                <p className="max-w-[9rem] font-mono text-xs uppercase tracking-wider2 text-mute">
                  {counter.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
