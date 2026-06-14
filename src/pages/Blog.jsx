import { useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { supabase } from '../lib/supabaseClient'
import Footer from '../components/Footer'

gsap.registerPlugin(ScrollTrigger)

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  exit: { opacity: 0, transition: { duration: 0.25 } },
}

function BlogCard({ post, index }) {
  const cardRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(
      cardRef.current,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        delay: index * 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: cardRef.current,
          start: 'top 88%',
          toggleActions: 'play none none reverse',
        },
      }
    )
  }, [index])

  const date = post.created_at
    ? new Date(post.created_at).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : ''

  const excerpt = post.content
    ? post.content.replace(/<[^>]+>/g, '').slice(0, 160) + '…'
    : post.excerpt || ''

  const href = `/blog/${post.slug || post.id}`

  return (
    <Link
      to={href}
      ref={cardRef}
      className="glass-card group flex flex-col rounded-2xl overflow-hidden transition-all duration-300 hover:scale-[1.015]"
    >
      {/* Cover image or orange gradient placeholder */}
      <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-orange/20 via-orange/5 to-transparent">
        {post.cover_url ? (
          <img
            src={post.cover_url}
            alt={post.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span
              className="font-display text-6xl font-bold opacity-20"
              style={{ color: '#f97316' }}
            >
              {post.title?.[0] || 'A'}
            </span>
          </div>
        )}
        {/* Orange top border */}
        <div className="absolute left-4 right-4 top-0 h-px bg-gradient-to-r from-transparent via-orange to-transparent" />
        {/* Gradient bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-[#0c0c0e]/90 to-transparent" />
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        {/* Tags */}
        {post.tags && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {post.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-orange/25 bg-orange/8 px-3 py-0.5 font-mono text-[10px] uppercase tracking-wider2 text-orange-soft"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <h2 className="font-display text-xl font-bold leading-snug text-bone transition-colors group-hover:text-orange">
          {post.title}
        </h2>

        {excerpt && (
          <p className="flex-1 text-sm leading-relaxed text-mute">{excerpt}</p>
        )}

        <div className="mt-2 flex items-center justify-between border-t border-line/60 pt-4">
          <span className="font-mono text-[11px] text-mute/70">{date}</span>
          <span
            className="font-mono text-xs font-medium text-orange opacity-0 transition-opacity group-hover:opacity-100"
          >
            Read →
          </span>
        </div>
      </div>
    </Link>
  )
}

export default function Blog() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const heroRef = useRef(null)

  useEffect(() => {
    async function fetchPosts() {
      const { data } = await supabase
        .from('blogs')
        .select('*')
        .eq('published', true)
        .order('created_at', { ascending: false })
      setPosts(data || [])
      setLoading(false)
    }
    fetchPosts()
  }, [])

  useEffect(() => {
    gsap.fromTo(
      heroRef.current,
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', delay: 0.2 }
    )
  }, [])

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="min-h-screen bg-ink"
    >
      {/* Hero */}
      <section className="relative overflow-hidden pt-36 pb-20">
        <div className="ambient-grid pointer-events-none absolute inset-0 opacity-20" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(249,115,22,0.12)_0%,transparent_60%)]" />

        <div ref={heroRef} className="relative z-10 mx-auto max-w-4xl px-6 text-center md:px-10">
          <p className="mb-5 font-mono text-xs uppercase tracking-wider2 text-orange-soft">// Insights</p>
          <h1 className="font-display text-6xl font-bold leading-[1.05] tracking-tightest text-bone sm:text-7xl">
            The <span className="text-orange glow-orange">Blog.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-mute">
            Deep dives on AI product development, sprint methodology, and what it
            takes to build technology that actually works for humans.
          </p>
          {/* Divider */}
          <div className="mt-10 flex items-center gap-4">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-orange/50" />
            <span
              className="h-2 w-2 rounded-full bg-orange"
              style={{ boxShadow: '0 0 10px rgba(249,115,22,0.8)' }}
            />
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-orange/50" />
          </div>
        </div>
      </section>

      {/* Posts grid */}
      <section className="mx-auto max-w-7xl px-6 pb-28 md:px-10">
        {loading ? (
          <div className="flex items-center justify-center py-24">
            <span className="h-8 w-8 animate-spin rounded-full border-2 border-orange border-t-transparent" />
          </div>
        ) : posts.length === 0 ? (
          <div className="flex flex-col items-center py-24 text-center">
            <div
              className="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl border border-orange/25 bg-orange/8"
              style={{ boxShadow: '0 0 30px rgba(249,115,22,0.15)' }}
            >
              <span className="text-4xl">✍️</span>
            </div>
            <h3 className="font-display text-2xl font-bold text-bone">No posts yet</h3>
            <p className="mt-3 text-sm text-mute">
              The first article is being crafted. Check back soon — or{' '}
              <a href="/#contact" className="text-orange hover:underline">
                get in touch
              </a>{' '}
              while you wait.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, i) => (
              <BlogCard key={post.id} post={post} index={i} />
            ))}
          </div>
        )}
      </section>

      <Footer />
    </motion.div>
  )
}
