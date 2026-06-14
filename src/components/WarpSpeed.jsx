import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function WarpSpeed() {
  const shipSectionRef = useRef(null)
  const planetSectionRef = useRef(null)
  const videoWrapRef = useRef(null)
  const planetImgRef = useRef(null)
  const shipTextRef = useRef(null)
  const planetTextRef = useRef(null)
  const streakRefs = useRef([])
  const dividerRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ── PANEL 1: Video wrapper fades + slides in ────────────────
      gsap.fromTo(
        videoWrapRef.current,
        { x: '60%', opacity: 0, scale: 0.88 },
        {
          x: '0%',
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: shipSectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      )

      // Gentle float on video container
      gsap.to(videoWrapRef.current, {
        y: -14,
        duration: 4,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        delay: 1.2,
      })

      // Text slides in from left
      gsap.fromTo(
        shipTextRef.current,
        { x: -60, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: shipSectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      )

      // Warp streaks animate one by one
      streakRefs.current.forEach((streak, i) => {
        gsap.fromTo(
          streak,
          { scaleX: 0, opacity: 0 },
          {
            scaleX: 1,
            opacity: 0.8,
            duration: 0.6,
            ease: 'power2.out',
            delay: i * 0.1,
            scrollTrigger: {
              trigger: shipSectionRef.current,
              start: 'top 70%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      })

      // ── DIVIDER ─────────────────────────────────────────────────
      gsap.fromTo(
        dividerRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: dividerRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      )

      // ── PANEL 2: Planet ──────────────────────────────────────────
      gsap.fromTo(
        planetImgRef.current,
        { scale: 1.25, opacity: 0, x: '15%' },
        {
          scale: 1,
          opacity: 1,
          x: '0%',
          duration: 1.3,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: planetSectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      )

      gsap.fromTo(
        planetTextRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: planetSectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      )

      gsap.to(planetImgRef.current, {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: planetSectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <>
      {/* ── PANEL 1 — Warp Speed (video) ─────────────────────────── */}
      <section
        id="services"
        ref={shipSectionRef}
        className="relative flex min-h-screen w-full items-center overflow-hidden bg-ink py-20"
      >
        <div className="ambient-grid pointer-events-none absolute inset-0 z-0 opacity-20" />

        {/* Warp streak lines */}
        <div className="pointer-events-none absolute inset-0 z-0 flex flex-col justify-center gap-5 overflow-hidden">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <span
              key={i}
              ref={(el) => (streakRefs.current[i] = el)}
              className="h-[1.5px] w-full origin-left bg-gradient-to-r from-transparent via-orange/50 to-orange"
              style={{ marginTop: `${i * 1.5}vh` }}
            />
          ))}
        </div>

        {/* Ambient orange from right */}
        <div className="pointer-events-none absolute right-0 top-0 h-full w-[55%] bg-gradient-to-l from-orange/12 via-orange/4 to-transparent" />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-6 md:px-10 lg:grid-cols-2 lg:gap-16">
          {/* Left — text */}
          <div ref={shipTextRef}>
            <p className="mb-4 font-mono text-xs uppercase tracking-wider2 text-orange-soft">// 03 — Velocity</p>
            <h2 className="font-display text-5xl font-bold leading-[1.05] tracking-tightest text-bone sm:text-6xl lg:text-7xl">
              Warp Speed
              <br />
              <span className="text-orange glow-orange">Solutions</span>
            </h2>
            <p className="mt-6 max-w-sm text-base leading-relaxed text-bone/80 sm:text-lg">
              We move at the speed of the roadmap — from concept to a working
              AI product in days, not quarters.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {[
                { n: '7 Days', l: 'Avg. Prototype' },
                { n: '150+', l: 'Products Shipped' },
                { n: '98%', l: 'On-Time Delivery' },
              ].map((s) => (
                <div key={s.n} className="glass-card rounded-xl px-4 py-3">
                  <p className="font-display text-2xl font-bold text-orange">{s.n}</p>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider2 text-mute">{s.l}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="rounded-full bg-orange px-6 py-3 font-display text-sm font-semibold text-ink shadow-orange-glow transition-transform hover:scale-105"
              >
                Start a Sprint →
              </a>
            </div>
          </div>

          {/* Right — VIDEO replaces ship image */}
          <div className="relative flex items-center justify-center">
            {/* Outer ambient glow halo */}
            <div
              className="pointer-events-none absolute inset-[-12%] rounded-[3rem] blur-3xl"
              style={{ background: 'radial-gradient(ellipse, rgba(249,115,22,0.18) 0%, transparent 70%)' }}
            />

            {/* Video wrapper — animated by GSAP */}
            <div
              ref={videoWrapRef}
              className="relative w-full max-w-md overflow-hidden rounded-3xl lg:max-w-none"
              style={{
                boxShadow: '0 0 60px rgba(249,115,22,0.3), 0 0 120px rgba(249,115,22,0.12)',
                border: '1px solid rgba(249,115,22,0.22)',
              }}
            >
              {/* The video itself */}
              <video
                src="/spaceship.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="w-full"
                style={{
                  display: 'block',
                  filter: 'brightness(0.88) contrast(1.08) saturate(1.1)',
                }}
              />

              {/* Dark vignette top + bottom — blends video into dark bg */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/60 via-transparent to-ink/70" />
              {/* Left fade — blends into text area */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/55 via-transparent to-transparent" />
              {/* Orange cinematic tint overlay — ties to site palette */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{ background: 'rgba(249,115,22,0.07)', mixBlendMode: 'screen' }}
              />
              {/* Top border glow line */}
              <div className="pointer-events-none absolute left-4 right-4 top-0 h-px bg-gradient-to-r from-transparent via-orange/80 to-transparent" />
              {/* Bottom border glow line */}
              <div className="pointer-events-none absolute bottom-0 left-4 right-4 h-px bg-gradient-to-r from-transparent via-orange/50 to-transparent" />
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-ink to-transparent" />
      </section>

      {/* ── TRANSITION DIVIDER ───────────────────────────────────── */}
      <div ref={dividerRef} className="relative overflow-hidden bg-ink py-10" style={{ transformOrigin: 'left' }}>
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="flex items-center gap-6">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-orange/60 to-orange" />
            <div className="flex items-center gap-2 rounded-full border border-orange/30 bg-orange/8 px-5 py-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-orange" />
              <span className="font-mono text-xs uppercase tracking-wider2 text-orange">Destination reached</span>
            </div>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent via-orange/60 to-orange" />
          </div>
        </div>
      </div>

      {/* ── PANEL 2 — Planet Arrival ─────────────────────────────── */}
      <section
        ref={planetSectionRef}
        className="relative flex min-h-screen w-full items-center overflow-hidden bg-ink py-20"
      >
        <div className="pointer-events-none absolute inset-0 lg:left-[40%]">
          <div ref={planetImgRef} className="h-full w-full">
            <img
              src="/53256.jpg"
              alt="A massive red planet with a small craft drifting in orbit"
              className="ken-burns h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/20 lg:via-ink/60 lg:to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-ink/30" />
            <div className="absolute inset-0 bg-gradient-to-l from-orange/12 via-transparent to-transparent" />
          </div>
        </div>

        <div className="pointer-events-none absolute right-[15%] top-1/3 h-96 w-96 rounded-full bg-orange/8 blur-[100px]" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-10">
          <div ref={planetTextRef} className="max-w-lg">
            <p className="mb-4 font-mono text-xs uppercase tracking-wider2 text-orange-soft">// Arrival</p>
            <h2 className="font-display text-5xl font-bold leading-[1.05] tracking-tightest text-bone sm:text-6xl lg:text-7xl">
              Touchdown on a
              <br />
              <span className="text-orange glow-orange">launch-ready</span>
              <br />
              product.
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-bone/80 sm:text-lg">
              Every sprint ends with production-grade code, a live demo, and a
              team that's proud of what they shipped.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {['Production Code', 'Live Demo', 'Full Handoff', 'CI/CD Ready'].map((chip) => (
                <span key={chip}
                  className="rounded-full border border-orange/30 bg-orange/10 px-4 py-1.5 font-mono text-xs uppercase tracking-wider2 text-orange-soft">
                  {chip}
                </span>
              ))}
            </div>

            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-3 rounded-full border border-orange/50 bg-orange/10 px-7 py-3.5 font-display text-sm font-semibold text-bone backdrop-blur-sm transition-all hover:bg-orange hover:text-ink hover:shadow-orange-glow"
            >
              Start Your Project
              <span aria-hidden>→</span>
            </a>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-ink to-transparent" />
      </section>
    </>
  )
}
