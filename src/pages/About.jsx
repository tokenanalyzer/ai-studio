import { motion } from 'framer-motion'
import Footer from '../components/Footer'

const pageVariants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  exit: { opacity: 0, y: -16, transition: { duration: 0.25 } },
}

const TEAM = [
  {
    name: 'Adil Hussain',
    role: 'Founder & AI Architect',
    bio: 'Full-stack engineer and AI product builder with expertise in LLM integrations, sprint delivery, and scalable frontend systems.',
    social: { x: 'https://x.com/Husain3413', linkedin: 'https://linkedin.com/in/adil-hussain', github: 'https://github.com/tokenanalyzer' },
  },
]

const VALUES = [
  { icon: '⚡', title: 'Sprint Velocity', desc: 'We ship working AI products in days, not quarters. Speed without cutting corners.' },
  { icon: '🎯', title: 'Human-First AI', desc: 'Every model, every interface — designed around how real people actually think and behave.' },
  { icon: '🔬', title: 'Deep Craft', desc: 'From architecture to pixel — we care about every layer of the stack.' },
  { icon: '🤝', title: 'Embedded Execution', desc: 'We plug directly into your team and workflow, not just hand over deliverables.' },
]

export default function About() {
  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
      {/* Hero */}
      <section className="relative flex min-h-[60vh] w-full items-center overflow-hidden bg-ink pt-24 pb-20">
        <div className="ambient-grid pointer-events-none absolute inset-0 opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-br from-orange/5 via-transparent to-crimson/5 pointer-events-none" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
          <p className="mb-4 font-mono text-xs uppercase tracking-wider2 text-orange-soft">// About</p>
          <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tightest text-bone sm:text-6xl lg:text-7xl glow-orange-sm">
            We Build AI Products
            <br />
            <span className="text-orange">People Love.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mute">
            Ai Studio (by Rectangle Pvt Ltd) is an AI-native design and engineering collective. We work as an embedded sprint team
            to prototype, validate and ship high-quality AI experiences — fast.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="relative bg-ink py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <p className="mb-4 font-mono text-xs uppercase tracking-wider2 text-orange-soft">// Our Values</p>
          <h2 className="mb-12 font-display text-3xl font-bold text-bone sm:text-4xl">What drives every build</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v) => (
              <div key={v.title} className="glass-card rounded-2xl p-6">
                <span className="text-3xl">{v.icon}</span>
                <h3 className="mt-4 font-display text-lg font-semibold text-bone">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mute">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="relative bg-ink py-20">
        <div className="ambient-grid pointer-events-none absolute inset-0 opacity-15" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
          <p className="mb-4 font-mono text-xs uppercase tracking-wider2 text-orange-soft">// The Team</p>
          <h2 className="mb-12 font-display text-3xl font-bold text-bone sm:text-4xl">Minds Behind the Work</h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM.map((member) => (
              <div key={member.name} className="glass-card rounded-2xl p-7">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-orange/10 ring-1 ring-orange/30">
                  <span className="font-display text-2xl font-bold text-orange">
                    {member.name.charAt(0)}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-bone">{member.name}</h3>
                <p className="mb-3 font-mono text-xs uppercase tracking-wider2 text-orange-soft">{member.role}</p>
                <p className="text-sm leading-relaxed text-mute">{member.bio}</p>
                <div className="mt-5 flex gap-3">
                  <a href={member.social.x} target="_blank" rel="noopener noreferrer"
                    className="rounded-full border border-line px-3 py-1.5 font-mono text-xs text-mute transition-colors hover:border-orange/50 hover:text-orange">
                    X / Twitter
                  </a>
                  <a href={member.social.linkedin} target="_blank" rel="noopener noreferrer"
                    className="rounded-full border border-line px-3 py-1.5 font-mono text-xs text-mute transition-colors hover:border-orange/50 hover:text-orange">
                    LinkedIn
                  </a>
                  <a href={member.social.github} target="_blank" rel="noopener noreferrer"
                    className="rounded-full border border-line px-3 py-1.5 font-mono text-xs text-mute transition-colors hover:border-orange/50 hover:text-orange">
                    GitHub
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-ink py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {[
              { n: '150+', label: 'Projects Delivered' },
              { n: '98%', label: 'Client Satisfaction' },
              { n: '12', label: 'Countries Served' },
              { n: '400+', label: 'Trusted Partners' },
            ].map((s) => (
              <div key={s.label} className="glass-card rounded-2xl p-6 text-center">
                <p className="font-display text-4xl font-bold text-orange glow-orange-sm">{s.n}</p>
                <p className="mt-2 font-mono text-xs uppercase tracking-wider2 text-mute">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </motion.div>
  )
}
