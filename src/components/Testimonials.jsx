import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const TESTIMONIALS = [
  {
    name: 'Rahul Mehta',
    role: 'CTO, FinEdge India',
    avatar: 'RM',
    stars: 5,
    quote: `Rectangle delivered an AI-powered dashboard in 12 days — something our previous agency estimated at 3 months. The sprint model is genuinely different. They ship, iterate, and ship again.`,
  },
  {
    name: 'Priya Nair',
    role: 'Founder, Zupa Health',
    avatar: 'PN',
    stars: 5,
    quote: `Our LLM integration went live without a single production incident. The team's obsession with real user behaviour instead of just features made all the difference. Would hire again immediately.`,
  },
  {
    name: 'Ahmed Al-Farsi',
    role: 'Product Lead, Orbix UAE',
    avatar: 'AA',
    stars: 5,
    quote: `Best AI studio we've worked with across three countries. Ai Studio built our recommendation engine in under 3 weeks and it now drives 38% of our revenue. Phenomenal.`,
  },
  {
    name: 'Sneha Kulkarni',
    role: 'CEO, BrightLoop SaaS',
    avatar: 'SK',
    stars: 5,
    quote: `From wireframe to deployed product in one sprint. Their design system is clean, their code is maintainable, and they genuinely care about outcomes — not just deliverables.`,
  },
  {
    name: 'James Okafor',
    role: 'Head of Digital, Vantara UK',
    avatar: 'JO',
    stars: 5,
    quote: `Hired them for a 2-week sprint and ended up extending to 4 months. The orange-glow UI alone got us 3 press mentions. The AI backend is rock solid. Incredible team.`,
  },
]

function StarRow({ count = 5 }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#f97316">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const [dir, setDir] = useState(1)
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const timerRef = useRef(null)

  function go(idx) {
    setDir(idx > active ? 1 : -1)
    setActive(idx)
  }

  function next() {
    setDir(1)
    setActive((prev) => (prev + 1) % TESTIMONIALS.length)
  }

  useEffect(() => {
    timerRef.current = setInterval(next, 5000)
    return () => clearInterval(timerRef.current)
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headingRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const variants = {
    enter: (d) => ({ x: d > 0 ? 80 : -80, opacity: 0 }),
    center: { x: 0, opacity: 1, transition: { duration: 0.45, ease: 'easeOut' } },
    exit: (d) => ({ x: d > 0 ? -80 : 80, opacity: 0, transition: { duration: 0.3, ease: 'easeIn' } }),
  }

  const t = TESTIMONIALS[active]

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="relative w-full overflow-hidden bg-ink py-28"
    >
      <div className="ambient-grid pointer-events-none absolute inset-0 opacity-15" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(249,115,22,0.07)_0%,transparent_65%)]" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 md:px-10">
        {/* Heading */}
        <div ref={headingRef} className="mb-16 text-center">
          <p className="mb-4 font-mono text-xs uppercase tracking-wider2 text-orange-soft">// Client Love</p>
          <h2 className="font-display text-5xl font-bold leading-[1.05] tracking-tightest text-bone sm:text-6xl">
            What They <span className="text-orange glow-orange">Say.</span>
          </h2>
        </div>

        {/* Card */}
        <div
          className="glass-card relative overflow-hidden rounded-3xl p-8 sm:p-12"
          style={{ minHeight: '300px' }}
        >
          <div className="absolute left-8 right-8 top-0 h-px bg-gradient-to-r from-transparent via-orange to-transparent" />

          <div
            className="absolute right-10 top-6 font-display text-[9rem] leading-none select-none"
            style={{ color: 'rgba(249,115,22,0.08)' }}
            aria-hidden
          >
            "
          </div>

          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={active}
              custom={dir}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-10"
            >
              {/* Avatar */}
              <div className="flex-shrink-0">
                <div
                  className="flex h-16 w-16 items-center justify-center rounded-2xl font-display text-lg font-bold text-ink"
                  style={{
                    background: 'linear-gradient(135deg, #f97316, #ea580c)',
                    boxShadow: '0 0 30px rgba(249,115,22,0.5)',
                  }}
                >
                  {t.avatar}
                </div>
                <div className="mt-3">
                  <StarRow count={t.stars} />
                </div>
              </div>

              {/* Text */}
              <div className="flex-1">
                <p className="text-lg leading-relaxed text-bone sm:text-xl">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-6">
                  <p className="font-display font-semibold text-bone">{t.name}</p>
                  <p className="mt-0.5 font-mono text-xs uppercase tracking-wider2 text-orange-soft">{t.role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation dots */}
        <div className="mt-8 flex items-center justify-center gap-3">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => go(i)}
              aria-label={`Go to testimonial ${i + 1}`}
              className="transition-all duration-300"
            >
              <div
                className="rounded-full transition-all duration-300"
                style={{
                  width: i === active ? '28px' : '8px',
                  height: '8px',
                  background: i === active ? '#f97316' : 'rgba(249,115,22,0.25)',
                  boxShadow: i === active ? '0 0 12px rgba(249,115,22,0.7)' : 'none',
                }}
              />
            </button>
          ))}
        </div>

        {/* Trust badges */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-6">
          {[
            { val: '150+', label: 'Projects' },
            { val: '98%', label: 'Satisfaction' },
            { val: '12', label: 'Countries' },
            { val: '3y', label: 'Experience' },
          ].map(({ val, label }) => (
            <div
              key={label}
              className="flex flex-col items-center rounded-2xl border border-orange/20 bg-orange/5 px-6 py-4 text-center"
              style={{ boxShadow: '0 0 20px rgba(249,115,22,0.1)' }}
            >
              <span
                className="font-display text-3xl font-bold text-orange"
                style={{ textShadow: '0 0 20px rgba(249,115,22,0.6)' }}
              >
                {val}
              </span>
              <span className="mt-1 font-mono text-[10px] uppercase tracking-wider2 text-mute">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
