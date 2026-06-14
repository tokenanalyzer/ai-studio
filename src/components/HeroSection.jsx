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

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Subtle parallax on the visor portrait as the section scrolls away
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

      // Continuous floating motion for the stat cards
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
      {/* Ambient grid texture */}
      <div className="ambient-grid pointer-events-none absolute inset-0 opacity-30" />

      {/* Centered visor visual */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="relative h-[78%] w-[78%] max-w-3xl overflow-hidden rounded-[2.5rem] sm:h-[85%] sm:w-[60%]">
          <img
            ref={imgRef}
            src="/53257.jpg"
            alt="Portrait wearing a glowing red visor, representing Ai Studio's vision"
            className="h-full w-full scale-110 object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/10 via-transparent to-ink" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-transparent to-ink/40" />
          <div className="absolute inset-0 ring-1 ring-inset ring-crimson/20" />
        </div>
      </div>

      {/* Vignette */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink/40 via-transparent to-ink" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-10">
        {/* Left-center heading block */}
        <div ref={headingRef} className="max-w-xl pt-16 md:pt-0">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-4 py-1.5 font-mono text-xs uppercase tracking-wider2 text-crimson-soft backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-crimson" />
            AI-Driven Agency
          </p>
          <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tightest text-bone sm:text-6xl lg:text-7xl">
            Technology
            <br />
            Crafted for All,
            <br />
            <span className="text-stroke">Not Machines</span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-mute sm:text-lg">
            We design, prototype and ship AI-native products with a sprint team
            that plugs straight into your stack — built around real human behaviour.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="rounded-full bg-crimson px-7 py-3.5 font-display text-sm font-semibold text-ink shadow-[0_0_30px_rgba(255,45,62,0.35)] transition-transform hover:scale-105"
            >
              Get Started
            </a>
            <a
              href="#sprint"
              className="font-display text-sm font-medium text-bone underline decoration-crimson/50 decoration-2 underline-offset-8 transition-colors hover:text-crimson-soft"
            >
              Explore Services
            </a>
          </div>
        </div>
      </div>

      {/* 150+ — bottom-left floating card */}
      <div
        ref={cardLeftRef}
        className="absolute bottom-10 left-6 z-10 w-40 rounded-2xl border border-line bg-surface/80 p-4 backdrop-blur-md shadow-2xl sm:left-10 sm:w-48 sm:p-5"
      >
        <p className="font-display text-3xl font-bold text-bone sm:text-4xl">
          150<span className="text-crimson">+</span>
        </p>
        <p className="mt-1 font-mono text-xs uppercase tracking-wider2 text-mute">Projects delivered</p>
      </div>

      {/* 98% — mid-right floating card */}
      <div
        ref={cardRightRef}
        className="absolute right-6 top-1/2 z-10 w-40 -translate-y-1/2 rounded-2xl border border-line bg-surface/80 p-4 backdrop-blur-md shadow-2xl sm:right-12 sm:w-48 sm:p-5"
      >
        <p className="font-display text-3xl font-bold text-bone sm:text-4xl">
          98<span className="text-crimson">%</span>
        </p>
        <p className="mt-1 font-mono text-xs uppercase tracking-wider2 text-mute">Client satisfaction</p>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-mute md:flex">
        <span className="font-mono text-[10px] uppercase tracking-wider2">Scroll</span>
        <span className="h-8 w-px animate-pulse bg-gradient-to-b from-crimson to-transparent" />
      </div>
    </section>
  )
}
