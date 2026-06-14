import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function HeroSection() {
  const sectionRef = useRef(null)
  const imgRef = useRef(null)
  const cardLeftRef = useRef(null)
  const cardRightRef = useRef(null)
  const headingRef = useRef(null)
  const visorGlowRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax on scroll
      gsap.to(imgRef.current, {
        yPercent: 14,
        scale: 1.06,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      // Page-load reveal
      gsap.fromTo(
        headingRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.1, ease: 'power3.out', delay: 0.3 }
      )
      gsap.fromTo(
        imgRef.current,
        { opacity: 0, scale: 1.12 },
        { opacity: 1, scale: 1, duration: 1.4, ease: 'power2.out', delay: 0.15 }
      )

      // Visor glow pulse
      gsap.to(visorGlowRef.current, {
        opacity: 0.55,
        scale: 1.08,
        duration: 2.2,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      })

      // Float animations for cards
      gsap.to(cardLeftRef.current, {
        y: -18,
        duration: 3.4,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      })
      gsap.to(cardRightRef.current, {
        y: 20,
        duration: 4.1,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        delay: 0.6,
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex h-screen min-h-[720px] w-full items-center overflow-hidden bg-ink"
    >
      {/* Ambient grid */}
      <div className="ambient-grid pointer-events-none absolute inset-0 opacity-30" />

      {/* Strong orange ambient from center */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(249,115,22,0.18)_0%,transparent_65%)]" />

      {/* Centered visor visual */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="relative h-[78%] w-[78%] max-w-3xl overflow-hidden rounded-[2.5rem] sm:h-[85%] sm:w-[60%]"
          style={{
            boxShadow: '0 0 60px rgba(249,115,22,0.35), 0 0 120px rgba(249,115,22,0.15), 0 0 200px rgba(249,115,22,0.08)',
          }}
        >
          <img
            ref={imgRef}
            src="/53257.jpg"
            alt="Portrait wearing a glowing orange visor, representing Ai Studio's vision"
            className="h-full w-full scale-110 object-cover object-center"
            style={{ filter: 'brightness(1.15) contrast(1.1) saturate(1.1)' }}
          />

          {/* Visor glow — radial orange burst centered at visor height (~35% from top) */}
          <div
            ref={visorGlowRef}
            className="absolute inset-0"
            style={{
              background: 'radial-gradient(ellipse 90% 35% at 50% 36%, rgba(249,115,22,0.55) 0%, rgba(249,115,22,0.2) 40%, transparent 70%)',
              mixBlendMode: 'screen',
            }}
          />

          {/* Horizontal visor light streak */}
          <div
            className="absolute left-0 right-0"
            style={{
              top: '34%',
              height: '3px',
              background: 'linear-gradient(90deg, transparent 5%, rgba(249,115,22,0.9) 30%, rgba(255,200,120,1) 50%, rgba(249,115,22,0.9) 70%, transparent 95%)',
              boxShadow: '0 0 30px rgba(249,115,22,1), 0 0 60px rgba(249,115,22,0.7)',
            }}
          />

          {/* Base gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-b from-ink/5 via-transparent to-ink" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/75 via-transparent to-ink/40" />

          {/* Orange aura ring on image border */}
          <div className="absolute inset-0 rounded-[2.5rem] ring-2 ring-inset ring-orange/35" />
        </div>
      </div>

      {/* Page vignette */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/50 via-transparent to-ink" />

      {/* ── CONTENT ── */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-10">
        <div ref={headingRef} className="max-w-xl pt-16 md:pt-0">
          {/* Badge */}
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange/40 bg-orange/10 px-4 py-1.5 font-mono text-xs uppercase tracking-wider2 text-orange-soft backdrop-blur-sm"
            style={{ boxShadow: '0 0 20px rgba(249,115,22,0.2)' }}>
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange" />
            AI-Driven Agency
          </p>

          {/* Heading */}
          <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tightest text-bone sm:text-6xl lg:text-7xl"
            style={{ textShadow: '0 2px 40px rgba(0,0,0,0.8)' }}>
            Technology
            <br />
            Crafted for All,
            <br />
            <span className="text-stroke" style={{ WebkitTextStroke: '1.5px rgba(249,115,22,0.6)', color: 'transparent' }}>
              Not Machines
            </span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-relaxed text-bone/80 sm:text-lg"
            style={{ textShadow: '0 1px 20px rgba(0,0,0,0.9)' }}>
            We design, prototype and ship AI-native products with a sprint team
            that plugs straight into your stack — built around real human behaviour.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="rounded-full bg-orange px-7 py-3.5 font-display text-sm font-semibold text-ink transition-transform hover:scale-105"
              style={{ boxShadow: '0 0 30px rgba(249,115,22,0.6), 0 0 60px rgba(249,115,22,0.3)' }}
            >
              Get Started
            </a>
            <a
              href="#services-list"
              className="font-display text-sm font-medium text-bone underline decoration-orange/60 decoration-2 underline-offset-8 transition-colors hover:text-orange-soft"
            >
              Explore Services
            </a>
          </div>
        </div>
      </div>

      {/* ── 150+ FLOATING CARD — bottom-left ── */}
      <div
        ref={cardLeftRef}
        className="absolute bottom-10 left-6 z-10 w-44 rounded-2xl p-4 backdrop-blur-md sm:left-10 sm:w-52 sm:p-5"
        style={{
          background: 'rgba(12,12,14,0.82)',
          border: '1px solid rgba(249,115,22,0.45)',
          boxShadow: '0 0 30px rgba(249,115,22,0.4), 0 0 60px rgba(249,115,22,0.15), inset 0 1px 0 rgba(255,255,255,0.06)',
        }}
      >
        <p className="font-display text-3xl font-bold text-bone sm:text-4xl"
          style={{ textShadow: '0 0 20px rgba(249,115,22,0.8)' }}>
          150<span className="text-orange">+</span>
        </p>
        <p className="mt-1 font-mono text-xs uppercase tracking-wider2 text-mute">Projects delivered</p>
        {/* Top border glow line */}
        <div className="absolute left-4 right-4 top-0 h-px bg-gradient-to-r from-transparent via-orange to-transparent" />
      </div>

      {/* ── 98% FLOATING CARD — mid-right ── */}
      <div
        ref={cardRightRef}
        className="absolute right-6 top-1/2 z-10 w-44 -translate-y-1/2 rounded-2xl p-4 backdrop-blur-md sm:right-12 sm:w-52 sm:p-5"
        style={{
          background: 'rgba(12,12,14,0.82)',
          border: '1px solid rgba(249,115,22,0.45)',
          boxShadow: '0 0 30px rgba(249,115,22,0.4), 0 0 60px rgba(249,115,22,0.15), inset 0 1px 0 rgba(255,255,255,0.06)',
        }}
      >
        <p className="font-display text-3xl font-bold text-bone sm:text-4xl"
          style={{ textShadow: '0 0 20px rgba(249,115,22,0.8)' }}>
          98<span className="text-orange">%</span>
        </p>
        <p className="mt-1 font-mono text-xs uppercase tracking-wider2 text-mute">Client satisfaction</p>
        <div className="absolute left-4 right-4 top-0 h-px bg-gradient-to-r from-transparent via-orange to-transparent" />
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-mute md:flex">
        <span className="font-mono text-[10px] uppercase tracking-wider2">Scroll</span>
        <span className="h-8 w-px animate-pulse"
          style={{ background: 'linear-gradient(to bottom, #f97316, transparent)', boxShadow: '0 0 8px rgba(249,115,22,0.8)' }} />
      </div>
    </section>
  )
}
