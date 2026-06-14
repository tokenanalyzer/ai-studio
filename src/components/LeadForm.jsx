import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { supabase } from '../lib/supabaseClient'

const EJ_SERVICE  = import.meta.env.VITE_EMAILJS_SERVICE_ID  || ''
const EJ_TEMPLATE = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || ''
const EJ_KEY      = import.meta.env.VITE_EMAILJS_PUBLIC_KEY  || ''

export default function LeadForm() {
  const [form, setForm] = useState({ name: '', email: '', whatsapp: '', project_details: '' })
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  function handleChange(e) {
    const { name, value } = e.target
    if (name === 'whatsapp') {
      const cleaned = value.replace(/\D/g, '').slice(0, 15)
      setForm((prev) => ({ ...prev, whatsapp: cleaned }))
    } else {
      setForm((prev) => ({ ...prev, [name]: value }))
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('loading')
    setError('')

    const payload = {
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      whatsapp: form.whatsapp.trim(),
      project_details: form.project_details.trim(),
    }

    // 1. Save to Supabase
    const { error: dbError } = await supabase.from('leads').insert([payload])

    if (dbError) {
      setError('Something went wrong. Please try again or WhatsApp us directly.')
      setStatus('error')
      return
    }

    // 2. Send personal email notification via EmailJS (if configured)
    if (EJ_SERVICE && EJ_TEMPLATE && EJ_KEY) {
      try {
        await emailjs.send(
          EJ_SERVICE,
          EJ_TEMPLATE,
          {
            from_name: payload.name,
            from_email: payload.email,
            whatsapp: payload.whatsapp,
            project_details: payload.project_details,
            time: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
          },
          EJ_KEY
        )
      } catch (_) {
        // Email notification failed silently — lead is still saved to Supabase
      }
    }

    setStatus('success')
    setForm({ name: '', email: '', whatsapp: '', project_details: '' })
  }

  return (
    <section id="contact" className="relative w-full overflow-hidden bg-ink py-28">
      <div className="ambient-grid pointer-events-none absolute inset-0 opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-orange/3 to-transparent pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          {/* Left copy */}
          <div>
            <p className="mb-5 font-mono text-xs uppercase tracking-wider2 text-orange-soft">// Start a Project</p>
            <h2 className="font-display text-4xl font-bold leading-[1.05] tracking-tightest text-bone sm:text-5xl lg:text-6xl glow-orange-sm">
              Let's Build Something
              <br />
              <span className="text-orange">Extraordinary.</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-mute">
              Tell us about your project. We'll get back to you within 24 hours with a sprint plan tailored to your vision.
            </p>
            <div className="mt-8 space-y-4">
              <a href="https://wa.me/919967873413" target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-3 group">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-orange/30 bg-orange/10 text-orange transition group-hover:bg-orange/20"
                  style={{ boxShadow: '0 0 16px rgba(249,115,22,0.2)' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </span>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider2 text-mute">WhatsApp</p>
                  <p className="text-sm font-medium text-bone group-hover:text-orange transition-colors">+91 9967873413</p>
                </div>
              </a>

              <a href="mailto:adilstudio428@gmail.com"
                className="flex items-center gap-3 group">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-orange/30 bg-orange/10 text-orange transition group-hover:bg-orange/20"
                  style={{ boxShadow: '0 0 16px rgba(249,115,22,0.2)' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    <polyline points="22,6 12,13 2,6"/>
                  </svg>
                </span>
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider2 text-mute">Email</p>
                  <p className="text-sm font-medium text-bone group-hover:text-orange transition-colors">adilstudio428@gmail.com</p>
                </div>
              </a>
            </div>

            {/* How leads reach you */}
            <div className="mt-10 rounded-2xl border border-orange/20 bg-orange/5 p-5"
              style={{ boxShadow: '0 0 24px rgba(249,115,22,0.1)' }}>
              <p className="mb-2 font-mono text-[10px] uppercase tracking-wider2 text-orange-soft">Lead notification path</p>
              <div className="space-y-2 text-sm text-mute">
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange" />
                  <span>Saved instantly to <strong className="text-bone">Supabase → leads table</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange" />
                  <span>Email alert to <strong className="text-bone">adilstudio428@gmail.com</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange" />
                  <span>View all leads at <strong className="text-bone">/admin</strong></span>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="glass-card rounded-3xl p-8">
            {status === 'success' ? (
              <div className="flex flex-col items-center py-10 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-orange/10 ring-1 ring-orange/40"
                  style={{ boxShadow: '0 0 30px rgba(249,115,22,0.3)' }}>
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 className="font-display text-2xl font-bold text-bone glow-orange-sm">Message Received!</h3>
                <p className="mt-3 text-sm leading-relaxed text-mute">
                  Thanks for reaching out. We'll review your project details and get back within 24 hours via WhatsApp or email.
                </p>
                <button onClick={() => setStatus('idle')}
                  className="mt-6 rounded-xl border border-orange/40 px-6 py-2.5 font-mono text-xs uppercase tracking-wider2 text-orange transition hover:bg-orange/10">
                  Send Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block font-mono text-xs uppercase tracking-wider2 text-mute">
                      Full Name <span className="text-orange">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-bone outline-none placeholder:text-mute/50 transition focus:border-orange/60 focus:ring-1 focus:ring-orange/20"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block font-mono text-xs uppercase tracking-wider2 text-mute">
                      Email <span className="text-orange">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-bone outline-none placeholder:text-mute/50 transition focus:border-orange/60 focus:ring-1 focus:ring-orange/20"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block font-mono text-xs uppercase tracking-wider2 text-mute">
                    WhatsApp Number <span className="text-orange">*</span>
                  </label>
                  <div className="flex">
                    <span className="flex items-center rounded-l-xl border border-r-0 border-line bg-surface2 px-4 font-mono text-sm text-mute">
                      +91
                    </span>
                    <input
                      type="tel"
                      name="whatsapp"
                      required
                      inputMode="numeric"
                      pattern="[0-9]{10,15}"
                      value={form.whatsapp}
                      onChange={handleChange}
                      placeholder="9967873413"
                      className="w-full rounded-r-xl border border-line bg-surface px-4 py-3 text-sm text-bone outline-none placeholder:text-mute/50 transition focus:border-orange/60 focus:ring-1 focus:ring-orange/20"
                    />
                  </div>
                  <p className="mt-1 font-mono text-[10px] text-mute/60">Numbers only — no spaces or dashes</p>
                </div>
                <div>
                  <label className="mb-1.5 block font-mono text-xs uppercase tracking-wider2 text-mute">
                    Project Details <span className="text-orange">*</span>
                  </label>
                  <textarea
                    name="project_details"
                    required
                    rows={5}
                    value={form.project_details}
                    onChange={handleChange}
                    placeholder="Tell us about your project — what you're building, your timeline, and what kind of AI capabilities you need…"
                    className="w-full resize-none rounded-xl border border-line bg-surface px-4 py-3 text-sm text-bone outline-none placeholder:text-mute/50 transition focus:border-orange/60 focus:ring-1 focus:ring-orange/20"
                  />
                </div>
                {error && (
                  <p className="rounded-xl bg-crimson/10 px-4 py-3 text-xs text-crimson">{error}</p>
                )}
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full rounded-xl bg-orange px-6 py-4 font-display text-sm font-semibold text-ink shadow-orange-glow transition hover:brightness-110 disabled:opacity-60"
                  style={{ boxShadow: '0 0 30px rgba(249,115,22,0.45)' }}
                >
                  {status === 'loading' ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-ink border-t-transparent" />
                      Sending…
                    </span>
                  ) : (
                    'Send Project Brief →'
                  )}
                </button>
                <p className="text-center font-mono text-[10px] text-mute/50">
                  By submitting you agree to our{' '}
                  <a href="/privacy" className="text-orange hover:underline">Privacy Policy</a>.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
