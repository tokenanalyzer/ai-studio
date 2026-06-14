import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const SERVICES = [
  {
    icon: '🎨',
    title: 'UI / UX Design',
    desc: 'Pixel-perfect interfaces that feel alive. We design with motion, accessibility, and real user behaviour in mind — from wireframe to final handoff.',
    tags: ['Figma', 'Prototyping', 'Design Systems'],
    delay: 0,
  },
  {
    icon: '🤖',
    title: 'AI Integration',
    desc: 'We embed LLMs, computer vision, and recommendation engines directly into your product stack — seamlessly and scalably.',
    tags: ['OpenAI', 'LangChain', 'Vector DBs'],
    delay: 0.1,
  },
  {
    icon: '⚡',
    title: 'Sprint Planning',
    desc: 'Structured 1–2 week sprints that go from discovery to deployed feature. No bloat, no meetings you don\'t need.',
    tags: ['Agile', 'Rapid Delivery', 'CI/CD'],
    delay: 0.2,
  },
  {
    icon: '🔬',
    title: 'Product Strategy',
    desc: 'We help you find the right problem before building the right solution. Market validation, roadmaps, and prioritisation that actually ship.',
    tags: ['Research', 'Roadmapping', 'OKRs'],
    delay: 0.3,
  },
  {
    icon: '🧠',
    title: 'LLM Development',
    desc: 'Custom fine-tuned models, RAG pipelines, prompt engineering, and evaluation frameworks — built for production, not demos.',
    tags: ['Fine-tuning', 'RAG', 'Evaluation'],
    delay: 0.4,
  },
  {
    icon: '📊',
    title: 'Data & Analytics',
    desc: 'Turn your data into decisions. We build dashboards, pipelines, and ML models that surface insights your team actually acts on.',
    tags: ['Python', 'Supabase', 'Dashboards'],
    delay: 0.5,
  },
]

export default function ServicesSection() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const cardRefs = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading reveal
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

      // Cards stagger in with a 3D flip
      gsap.fromTo(
        cardRefs.current,
        { y: 60, opacity: 0, scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.7,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: cardRefs.current[0],
            start: 'top 85%',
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
      {/* Background texture */}
      <div className="ambient-grid pointer-events-none absolute inset-0 opacity-20" />

      {/* Orange aura top-center */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-[40%] w-[60%] -translate-x-1/2 bg-gradient-to-b from-orange/10 via-orange/3 to-transparent rounded-full blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
        {/* Section heading */}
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

        {/* Services grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <div
              key={service.title}
              ref={(el) => (cardRefs.current[i] = el)}
              className="service-card group glass-card rounded-2xl p-7 transition-all duration-300 hover:scale-[1.02]"
              style={{ '--delay': `${service.delay}s` }}
            >
              {/* Icon */}
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-orange/25 bg-orange/10 text-3xl ring-1 ring-orange/10 transition-all duration-300 group-hover:border-orange/50 group-hover:bg-orange/20 group-hover:shadow-[0_0_24px_rgba(249,115,22,0.35)]">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="font-display text-xl font-bold text-bone transition-colors group-hover:text-orange">
                {service.title}
              </h3>

              {/* Description */}
              <p className="mt-3 text-sm leading-relaxed text-mute">{service.desc}</p>

              {/* Tags */}
              <div className="mt-5 flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-line bg-surface2 px-3 py-1 font-mono text-[10px] uppercase tracking-wider2 text-mute transition-colors group-hover:border-orange/30 group-hover:text-orange-soft"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Bottom arrow — appears on hover */}
              <div className="mt-6 flex items-center gap-2 opacity-0 transition-all duration-300 group-hover:opacity-100">
                <span className="h-px flex-1 bg-gradient-to-r from-orange/60 to-orange" />
                <span className="font-mono text-xs text-orange">Learn more →</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href="#contact"
            className="rounded-full bg-orange px-8 py-4 font-display text-sm font-semibold text-ink shadow-orange-glow transition-transform hover:scale-105"
          >
            Start a Project →
          </a>
          <a
            href="#about"
            className="rounded-full border border-orange/40 bg-orange/8 px-8 py-4 font-display text-sm font-semibold text-bone transition-all hover:bg-orange/15 hover:shadow-orange-sm"
          >
            Meet the Team
          </a>
        </div>
      </div>
    </section>
  )
}
