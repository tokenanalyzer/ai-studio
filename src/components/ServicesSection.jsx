import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const SERVICES = [
  {
    num: '01',
    title: 'UI / UX Design',
    desc: 'Pixel-perfect interfaces that feel alive — designed with motion, accessibility, and real user behaviour from wireframe to final handoff.',
    tags: ['Figma', 'Prototyping', 'Design Systems'],
  },
  {
    num: '02',
    title: 'AI Integration',
    desc: 'We embed LLMs, computer vision, and recommendation engines directly into your product stack — seamlessly and scalably.',
    tags: ['OpenAI', 'LangChain', 'Vector DBs'],
  },
  {
    num: '03',
    title: 'Sprint Planning',
    desc: 'Structured 1–2 week sprints from discovery to deployed feature. No bloat, no meetings you do not need.',
    tags: ['Agile', 'Rapid Delivery', 'CI/CD'],
  },
  {
    num: '04',
    title: 'Product Strategy',
    desc: 'Find the right problem before building the right solution. Market validation, roadmaps, and prioritisation that actually ships.',
    tags: ['Research', 'Roadmapping', 'OKRs'],
  },
  {
    num: '05',
    title: 'LLM Development',
    desc: 'Custom fine-tuned models, RAG pipelines, prompt engineering, and evaluation frameworks — built for production, not demos.',
    tags: ['Fine-tuning', 'RAG', 'Evaluation'],
  },
  {
    num: '06',
    title: 'Data & Analytics',
    desc: 'Turn your data into decisions. Dashboards, pipelines, and ML models that surface insights your team acts on every day.',
    tags: ['Python', 'Supabase', 'Dashboards'],
  },
]

export default function ServicesSection() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const cardRefs = useRef([])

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

      gsap.fromTo(
        cardRefs.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          ease: 'power3.out',
          stagger: 0.09,
          scrollTrigger: {
            trigger: cardRefs.current[0],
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
      id="services-list"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-ink py-28"
    >
      <div className="ambient-grid pointer-events-none absolute inset-0 opacity-15" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[35%] w-[55%] -translate-x-1/2 rounded-full bg-orange/8 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">

        {/* Heading */}
        <div ref={headingRef} className="mb-16 grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="mb-4 font-mono text-xs uppercase tracking-wider2 text-orange-soft">// 05 — Services</p>
            <h2 className="font-display text-5xl font-bold leading-[1.05] tracking-tightest text-bone sm:text-6xl lg:text-7xl">
              What We
              <br />
              <span className="text-orange glow-orange">Build.</span>
            </h2>
          </div>
          <p className="max-w-md text-lg leading-relaxed text-mute lg:text-right">
            End-to-end AI product development — from the first sketch to a live, scaled system your users love using every day.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid gap-px sm:grid-cols-2 lg:grid-cols-3"
          style={{ background: 'rgba(249,115,22,0.08)', borderRadius: '20px', overflow: 'hidden' }}>
          {SERVICES.map((s, i) => (
            <div
              key={s.num}
              ref={(el) => (cardRefs.current[i] = el)}
              className="group relative flex flex-col gap-4 p-7 transition-all duration-400"
              style={{
                background: 'rgba(8,8,10,0.92)',
                backdropFilter: 'blur(24px)',
                WebkitBackdropFilter: 'blur(24px)',
              }}
            >
              {/* Hover orange fill */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-orange/5 via-transparent to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100" />

              {/* Top border glow on hover */}
              <div className="pointer-events-none absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-orange to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              {/* Number + title row */}
              <div className="flex items-start justify-between gap-4">
                <span
                  className="font-display text-[2.8rem] font-bold leading-none transition-all duration-300 group-hover:opacity-100"
                  style={{
                    color: 'rgba(249,115,22,0.12)',
                    WebkitTextStroke: '1px rgba(249,115,22,0.25)',
                    transition: 'all 0.3s',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = 'rgba(249,115,22,0.7)'
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'rgba(249,115,22,0.12)'
                  }}
                >
                  {s.num}
                </span>
                {/* Arrow appears on hover */}
                <span
                  className="mt-2 translate-x-0 font-mono text-xs text-orange opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
                  aria-hidden
                >
                  →
                </span>
              </div>

              {/* Title */}
              <h3 className="font-display text-xl font-bold text-bone/90 transition-colors duration-300 group-hover:text-orange">
                {s.title}
              </h3>

              {/* Description */}
              <p className="flex-1 text-sm leading-relaxed text-mute/80">{s.desc}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 pt-1">
                {s.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-wider2 transition-all duration-300"
                    style={{
                      background: 'rgba(249,115,22,0.06)',
                      border: '1px solid rgba(249,115,22,0.15)',
                      color: 'rgba(249,115,22,0.6)',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Glass CTA buttons */}
        <div className="mt-14 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="#contact"
            className="group relative overflow-hidden rounded-full px-8 py-4 font-display text-sm font-semibold text-bone transition-all duration-300"
            style={{
              background: 'rgba(249,115,22,0.12)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(249,115,22,0.5)',
              boxShadow: '0 0 30px rgba(249,115,22,0.15), inset 0 1px 0 rgba(255,255,255,0.08)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(249,115,22,0.25)'
              e.currentTarget.style.boxShadow = '0 0 50px rgba(249,115,22,0.35), inset 0 1px 0 rgba(255,255,255,0.1)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(249,115,22,0.12)'
              e.currentTarget.style.boxShadow = '0 0 30px rgba(249,115,22,0.15), inset 0 1px 0 rgba(255,255,255,0.08)'
            }}
          >
            Start a Project →
          </a>
          <a
            href="/about"
            className="rounded-full px-8 py-4 font-display text-sm font-semibold text-mute transition-all duration-300"
            style={{
              background: 'rgba(255,255,255,0.03)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.1)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.06)'
              e.currentTarget.style.color = '#f3f1ee'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255,255,255,0.03)'
              e.currentTarget.style.color = ''
            }}
          >
            Meet the Team
          </a>
        </div>
      </div>
    </section>
  )
}
