import { motion } from 'framer-motion'
import Footer from '../components/Footer'

const pageVariants = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  exit: { opacity: 0, y: -16, transition: { duration: 0.25 } },
}

const SECTIONS = [
  {
    title: 'Information We Collect',
    body: `We collect information you provide directly, including your name, email address, WhatsApp number, and project details when you submit our lead form. We may also automatically collect usage data such as pages visited, time spent, and device/browser information through analytics tools.`,
  },
  {
    title: 'How We Use Your Information',
    body: `Your information is used to: (a) respond to your enquiries and project requests; (b) send you updates about our services if you have consented; (c) improve our website and service quality; (d) comply with legal obligations. We do not sell your personal data to third parties.`,
  },
  {
    title: 'Data Storage & Security',
    body: `All form submissions are securely stored in our Supabase database with row-level security enabled. We implement industry-standard encryption in transit (TLS) and at rest. Access to your data is restricted to authorised personnel only.`,
  },
  {
    title: 'Cookies',
    body: `We may use essential cookies to ensure the website functions correctly. We do not use tracking or advertising cookies. You can disable cookies in your browser settings, though this may affect site functionality.`,
  },
  {
    title: 'Third-Party Services',
    body: `We use Supabase for database services, and may use Vercel/Replit for hosting. These providers have their own privacy policies. We do not share your data with any other third parties without your explicit consent.`,
  },
  {
    title: 'Your Rights',
    body: `You have the right to access, correct, or delete your personal data at any time. To exercise these rights, contact us at adilstudio428@gmail.com. We will respond within 30 days.`,
  },
  {
    title: 'Contact Us',
    body: `For any privacy-related questions or requests, reach us at:\nEmail: adilstudio428@gmail.com\nWhatsApp: +91 9967873413\nRectangle Pvt Ltd — AI Studio`,
  },
]

export default function PrivacyPolicy() {
  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit">
      <section className="relative min-h-screen bg-ink pt-28 pb-20">
        <div className="ambient-grid pointer-events-none absolute inset-0 opacity-20" />
        <div className="relative z-10 mx-auto max-w-4xl px-6 md:px-10">
          <p className="mb-4 font-mono text-xs uppercase tracking-wider2 text-orange-soft">// Legal</p>
          <h1 className="font-display text-4xl font-bold tracking-tightest text-bone sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-4 font-mono text-xs text-mute">
            Last updated: {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
          <p className="mt-6 text-base leading-relaxed text-mute">
            Rectangle Pvt Ltd ("we", "us", or "our") operates Ai Studio. This Privacy Policy explains how we collect, use, and protect your personal information when you visit our website or use our services.
          </p>

          <div className="mt-12 space-y-10">
            {SECTIONS.map((sec, i) => (
              <div key={sec.title} className="glass-card rounded-2xl p-7">
                <h2 className="mb-3 font-display text-xl font-bold text-bone">
                  <span className="mr-3 font-mono text-sm text-orange">{String(i + 1).padStart(2, '0')}.</span>
                  {sec.title}
                </h2>
                <p className="whitespace-pre-line text-sm leading-relaxed text-mute">{sec.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </motion.div>
  )
}
