import { useEffect, useState, useRef } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { supabase } from '../lib/supabaseClient'
import Footer from '../components/Footer'

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  exit: { opacity: 0, transition: { duration: 0.25 } },
}

function readingTime(text = '') {
  const words = text.replace(/<[^>]+>/g, '').split(/\s+/).filter(Boolean).length
  return Math.max(1, Math.ceil(words / 200))
}

export default function BlogPost() {
  const { id } = useParams()
  const [post, setPost] = useState(null)
  const [related, setRelated] = useState([])
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const heroRef = useRef(null)

  useEffect(() => {
    async function fetchPost() {
      setLoading(true)

      const { data } = await supabase
        .from('blogs')
        .select('*')
        .or(`id.eq.${id},slug.eq.${id}`)
        .eq('published', true)
        .single()

      if (!data) {
        setNotFound(true)
        setLoading(false)
        return
      }

      setPost(data)

      // Fetch related posts (exclude current)
      const { data: rel } = await supabase
        .from('blogs')
        .select('id, slug, title, created_at, excerpt')
        .eq('published', true)
        .neq('id', data.id)
        .order('created_at', { ascending: false })
        .limit(3)

      setRelated(rel || [])
      setLoading(false)
    }

    fetchPost()
  }, [id])

  useEffect(() => {
    if (!loading && heroRef.current) {
      gsap.fromTo(
        heroRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
      )
    }
  }, [loading])

  const date = post?.created_at
    ? new Date(post.created_at).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : ''

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="min-h-screen bg-ink"
    >
      {loading ? (
        <div className="flex min-h-screen items-center justify-center">
          <span className="h-8 w-8 animate-spin rounded-full border-2 border-orange border-t-transparent" />
        </div>
      ) : notFound ? (
        <div className="flex min-h-screen flex-col items-center justify-center gap-6 text-center px-6">
          <h1 className="font-display text-5xl font-bold text-bone">Post not found</h1>
          <p className="text-mute">This article may have been moved or unpublished.</p>
          <Link
            to="/blog"
            className="rounded-full border border-orange/40 bg-orange/10 px-6 py-3 font-display text-sm text-bone transition hover:bg-orange hover:text-ink"
          >
            ← Back to Blog
          </Link>
        </div>
      ) : (
        <>
          {/* Hero */}
          <section className="relative overflow-hidden pt-36 pb-16">
            <div className="ambient-grid pointer-events-none absolute inset-0 opacity-15" />
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(249,115,22,0.1)_0%,transparent_60%)]" />

            {/* Cover image */}
            {post.cover_url && (
              <div className="pointer-events-none absolute inset-0">
                <img
                  src={post.cover_url}
                  alt=""
                  className="h-full w-full object-cover opacity-15"
                  style={{ filter: 'blur(2px) saturate(0.6)' }}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/80 to-ink" />
              </div>
            )}

            <div ref={heroRef} className="relative z-10 mx-auto max-w-3xl px-6 md:px-10">
              {/* Back link */}
              <Link
                to="/blog"
                className="mb-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider2 text-mute transition hover:text-orange"
              >
                ← All Posts
              </Link>

              {/* Tags */}
              {post.tags && post.tags.length > 0 && (
                <div className="mb-5 flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-orange/30 bg-orange/8 px-3 py-1 font-mono text-[10px] uppercase tracking-wider2 text-orange-soft"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <h1 className="font-display text-4xl font-bold leading-[1.1] tracking-tightest text-bone sm:text-5xl lg:text-6xl">
                {post.title}
              </h1>

              {/* Meta row */}
              <div className="mt-6 flex flex-wrap items-center gap-4 border-b border-line/60 pb-6">
                <span className="font-mono text-sm text-mute">{date}</span>
                <span className="h-1 w-1 rounded-full bg-line" />
                <span className="font-mono text-sm text-mute">{readingTime(post.content)} min read</span>
              </div>
            </div>
          </section>

          {/* Content */}
          <article className="mx-auto max-w-3xl px-6 pb-24 md:px-10">
            {post.content ? (
              <div
                className="prose-blog"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />
            ) : (
              <p className="text-lg leading-relaxed text-mute">No content yet.</p>
            )}

            {/* Share row */}
            <div className="mt-16 flex items-center gap-4 border-t border-line/60 pt-8">
              <span className="font-mono text-xs uppercase tracking-wider2 text-mute">Share</span>
              <a
                href={`https://x.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(window.location.href)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-line bg-surface px-4 py-1.5 font-mono text-xs text-mute transition hover:border-orange/40 hover:text-orange"
              >
                X / Twitter
              </a>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(post.title + ' ' + window.location.href)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-line bg-surface px-4 py-1.5 font-mono text-xs text-mute transition hover:border-orange/40 hover:text-orange"
              >
                WhatsApp
              </a>
            </div>
          </article>

          {/* Related posts */}
          {related.length > 0 && (
            <section className="border-t border-line/60 bg-ink py-20">
              <div className="mx-auto max-w-7xl px-6 md:px-10">
                <p className="mb-8 font-mono text-xs uppercase tracking-wider2 text-orange-soft">// More Reads</p>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {related.map((r) => (
                    <Link
                      key={r.id}
                      to={`/blog/${r.slug || r.id}`}
                      className="glass-card group rounded-2xl p-6 transition-all duration-300 hover:scale-[1.02]"
                    >
                      <p className="font-mono text-[11px] text-mute/70">
                        {r.created_at
                          ? new Date(r.created_at).toLocaleDateString('en-IN', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric',
                            })
                          : ''}
                      </p>
                      <h3 className="mt-3 font-display text-lg font-bold text-bone transition-colors group-hover:text-orange">
                        {r.title}
                      </h3>
                      {r.excerpt && (
                        <p className="mt-2 text-sm leading-relaxed text-mute line-clamp-2">{r.excerpt}</p>
                      )}
                      <span className="mt-4 block font-mono text-xs text-orange opacity-0 transition-opacity group-hover:opacity-100">
                        Read →
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          )}

          <Footer />
        </>
      )}
    </motion.div>
  )
}
