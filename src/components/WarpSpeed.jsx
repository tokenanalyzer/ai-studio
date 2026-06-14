import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function WarpSpeed() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const shipRef = useRef(null)
  const planetRef = useRef(null)
  const streakRefs = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=180%',
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      })

      // The track itself slides left -> right (i.e. content scrolls left)
      tl.to(trackRef.current, { xPercent: -50, ease: 'none', duration: 1 }, 0)

      // Spaceship flies in fast from off-screen left, then rockets onward
      tl.fromTo(
        shipRef.current,
        { xPercent: -140, yPercent: 6, opacity: 0, scale: 0.65, rotate: -6 },
        { xPercent: 0, yPercent: 0, opacity: 1, scale: 1, rotate: 0, ease: 'power3.out', duration: 0.35 },
        0
      )
      tl.to(
        shipRef.current,
        { xPercent: 130, yPercent: -8, opacity: 0, scale: 1.35, rotate: 8, ease: 'power2.in', duration: 0.3 },
        0.32
      )

      // Warp streak lines accelerate during the flight, then fade
      streakRefs.current.forEach((streak, i) => {
        tl.fromTo(
          streak,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 0.7, ease: 'power1.out', duration: 0.22 },
          0.04 + i * 0.04
        )
        tl.to(streak, { opacity: 0, duration: 0.18 }, 0.42 + i * 0.02)
      })

      // Scene smoothly transitions to the red planet
      tl.fromTo(
        planetRef.current,
        { opacity: 0, scale: 0.82, xPercent: 12 },
        { opacity: 1, scale: 1, xPercent: 0, ease: 'power2.out', duration: 0.45 },
        0.45
      )
      tl.to(planetRef.current, { scale: 1.08, ease: 'none', duration: 0.55 }, 0.45)
    }, sectionRef)

    const onResize = () => ScrollTrigger.refresh()
    window.addEventListener('resize', onResize)

    return () => {
      ctx.revert()
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden bg-ink"
    >
      <div className="ambient-grid pointer-events-none absolute inset-0 z-0 opacity-20" />

      {/* Track: two panels, 200vw total, translated horizontally on scroll */}
      <div ref={trackRef} className="relative z-10 flex h-full w-[200vw]">
        {/* Panel 1 — approach */}
        <div className="relative flex h-full w-screen items-center">
          <div className="relative z-10 max-w-md px-6 md:px-10">
            <p className="mb-5 font-mono text-xs uppercase tracking-wider2 text-crimson-soft">// 03 — Velocity</p>
            <h2 className="font-display text-5xl font-bold leading-[1.05] tracking-tightest text-bone sm:text-6xl lg:text-7xl">
              Warp Speed
              <br />
              <span className="text-crimson">Solutions</span>
            </h2>
            <p className="mt-6 max-w-sm text-base leading-relaxed text-mute sm:text-lg">
              We move at the speed of the roadmap — from concept to a working
              AI product in days, not quarters.
            </p>
          </div>

          {/* Warp streak lines */}
          <div className="absolute inset-0 z-0 flex flex-col items-end justify-center gap-6 overflow-hidden pr-0">
            {[0, 1, 2, 3, 4].map((i) => (
              <span
                key={i}
                ref={(el) => (streakRefs.current[i] = el)}
                className="h-[2px] w-full origin-right bg-gradient-to-l from-crimson via-crimson-soft/60 to-transparent"
                style={{ marginTop: `${i * 2}vh` }}
              />
            ))}
          </div>

          {/* Spaceship — right side of viewport */}
          <div
            ref={shipRef}
            className="absolute right-[-6%] top-1/2 z-10 w-[60%] -translate-y-1/2 sm:right-[-2%] sm:w-[52%] lg:w-[46%]"
          >
            <img
              src="/53255.jpg"
              alt="Red starfighter ship streaking through the upper atmosphere"
              className="w-full rounded-3xl object-cover shadow-[0_0_80px_rgba(255,45,62,0.25)]"
            />
          </div>
        </div>

        {/* Panel 2 — arrival */}
        <div className="relative flex h-full w-screen items-center justify-end">
          <div
            ref={planetRef}
            className="absolute right-[-10%] top-1/2 z-10 h-[120%] w-[75%] -translate-y-1/2 sm:right-0 sm:w-[65%]"
          >
            <img
              src="/53256.jpg"
              alt="A massive red planet with a small craft drifting in orbit"
              className="h-full w-full rounded-3xl object-cover shadow-[0_0_100px_rgba(255,45,62,0.3)]"
            />
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-l from-transparent via-transparent to-ink/70" />
          </div>

          <div className="relative z-20 max-w-sm px-6 md:px-10">
            <p className="font-mono text-xs uppercase tracking-wider2 text-crimson-soft">// Arrival</p>
            <h3 className="mt-4 font-display text-4xl font-bold leading-tight text-bone sm:text-5xl">
              Touchdown on a launch-ready product.
            </h3>
          </div>
        </div>
      </div>
    </section>
  )
}
