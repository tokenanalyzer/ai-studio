import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { supabase } from '../lib/supabaseClient'

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.4 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
}

export default function Admin() {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState('leads')
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [loginLoading, setLoginLoading] = useState(false)

  const [leads, setLeads] = useState([])
  const [blogs, setBlogs] = useState([])
  const [dataLoading, setDataLoading] = useState(false)

  const [blogForm, setBlogForm] = useState({ title: '', slug: '', content: '', excerpt: '', cover_image: '', published: false })
  const [editingBlog, setEditingBlog] = useState(null)
  const [blogSaving, setBlogSaving] = useState(false)
  const [showBlogForm, setShowBlogForm] = useState(false)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setLoading(false)
    })
    const { data: listener } = supabase.auth.onAuthStateChange((_e, sess) => {
      setSession(sess)
    })
    return () => listener.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (session) fetchData()
  }, [session, tab])

  async function fetchData() {
    setDataLoading(true)
    if (tab === 'leads') {
      const { data } = await supabase.from('leads').select('*').order('created_at', { ascending: false })
      setLeads(data || [])
    }
    if (tab === 'blogs') {
      const { data } = await supabase.from('blogs').select('*').order('created_at', { ascending: false })
      setBlogs(data || [])
    }
    setDataLoading(false)
  }

  async function handleLogin(e) {
    e.preventDefault()
    setLoginLoading(true)
    setLoginError('')
    const { error } = await supabase.auth.signInWithPassword({ email: loginEmail, password: loginPassword })
    if (error) setLoginError(error.message)
    setLoginLoading(false)
  }

  async function handleLogout() {
    await supabase.auth.signOut()
  }

  async function deleteLead(id) {
    if (!confirm('Delete this lead?')) return
    await supabase.from('leads').delete().eq('id', id)
    setLeads((prev) => prev.filter((l) => l.id !== id))
  }

  async function saveBlog(e) {
    e.preventDefault()
    setBlogSaving(true)
    const payload = { ...blogForm, updated_at: new Date().toISOString() }
    if (editingBlog) {
      const { error } = await supabase.from('blogs').update(payload).eq('id', editingBlog)
      if (!error) {
        setBlogs((prev) => prev.map((b) => (b.id === editingBlog ? { ...b, ...payload } : b)))
      }
    } else {
      const { data, error } = await supabase.from('blogs').insert([payload]).select()
      if (!error && data) setBlogs((prev) => [data[0], ...prev])
    }
    setBlogSaving(false)
    resetBlogForm()
  }

  async function deleteBlog(id) {
    if (!confirm('Delete this blog post?')) return
    await supabase.from('blogs').delete().eq('id', id)
    setBlogs((prev) => prev.filter((b) => b.id !== id))
  }

  function startEditBlog(blog) {
    setBlogForm({ title: blog.title, slug: blog.slug, content: blog.content || '', excerpt: blog.excerpt || '', cover_image: blog.cover_image || '', published: blog.published || false })
    setEditingBlog(blog.id)
    setShowBlogForm(true)
  }

  function resetBlogForm() {
    setBlogForm({ title: '', slug: '', content: '', excerpt: '', cover_image: '', published: false })
    setEditingBlog(null)
    setShowBlogForm(false)
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ink">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-orange border-t-transparent" />
      </div>
    )
  }

  if (!session) {
    return (
      <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit"
        className="flex min-h-screen items-center justify-center bg-ink px-6 pt-20">
        <div className="ambient-grid pointer-events-none absolute inset-0 opacity-20" />
        <div className="relative z-10 w-full max-w-md">
          <div className="glass-card rounded-3xl p-8">
            <h1 className="mb-2 font-display text-2xl font-bold text-bone">Admin Login</h1>
            <p className="mb-8 font-mono text-xs uppercase tracking-wider2 text-mute">Ai Studio — Restricted Access</p>
            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="mb-1.5 block font-mono text-xs uppercase tracking-wider2 text-mute">Email</label>
                <input
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-bone outline-none transition focus:border-orange/60 focus:ring-1 focus:ring-orange/30"
                  placeholder="admin@aistudio.dev"
                />
              </div>
              <div>
                <label className="mb-1.5 block font-mono text-xs uppercase tracking-wider2 text-mute">Password</label>
                <input
                  type="password"
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-bone outline-none transition focus:border-orange/60 focus:ring-1 focus:ring-orange/30"
                  placeholder="••••••••"
                />
              </div>
              {loginError && (
                <p className="rounded-lg bg-crimson/10 px-4 py-2 text-xs text-crimson">{loginError}</p>
              )}
              <button
                type="submit"
                disabled={loginLoading}
                className="w-full rounded-xl bg-orange px-6 py-3.5 font-display text-sm font-semibold text-ink shadow-orange-glow transition hover:brightness-110 disabled:opacity-60"
              >
                {loginLoading ? 'Signing in…' : 'Sign In →'}
              </button>
            </form>
          </div>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div variants={pageVariants} initial="initial" animate="animate" exit="exit"
      className="min-h-screen bg-ink pt-20">
      <div className="ambient-grid pointer-events-none fixed inset-0 opacity-15" />
      <div className="relative z-10 mx-auto max-w-7xl px-6 py-10 md:px-10">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="font-display text-3xl font-bold text-bone">Admin Panel</h1>
            <p className="mt-1 font-mono text-xs text-mute">Logged in as {session.user.email}</p>
          </div>
          <button onClick={handleLogout}
            className="rounded-xl border border-line px-5 py-2.5 font-mono text-xs uppercase tracking-wider2 text-mute transition hover:border-crimson/50 hover:text-crimson">
            Sign Out
          </button>
        </div>

        {/* Tabs */}
        <div className="mb-8 flex gap-2">
          {['leads', 'blogs', 'media'].map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`rounded-xl px-5 py-2.5 font-mono text-xs uppercase tracking-wider2 transition ${
                tab === t
                  ? 'bg-orange text-ink shadow-orange-sm'
                  : 'border border-line text-mute hover:border-orange/40 hover:text-orange'
              }`}>
              {t}
            </button>
          ))}
        </div>

        {/* Leads Tab */}
        {tab === 'leads' && (
          <div>
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-bone">
                Leads <span className="ml-2 text-sm text-mute">({leads.length})</span>
              </h2>
            </div>
            {dataLoading ? (
              <div className="flex justify-center py-20">
                <div className="h-6 w-6 animate-spin rounded-full border-2 border-orange border-t-transparent" />
              </div>
            ) : leads.length === 0 ? (
              <div className="glass-card rounded-2xl p-10 text-center text-mute">No leads yet.</div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {leads.map((lead) => (
                  <div key={lead.id} className="glass-card rounded-2xl p-5">
                    <div className="mb-3 flex items-start justify-between gap-2">
                      <div>
                        <p className="font-display font-semibold text-bone">{lead.name}</p>
                        <a href={`mailto:${lead.email}`}
                          className="block text-xs text-orange hover:underline">{lead.email}</a>
                        <a href={`https://wa.me/91${lead.whatsapp?.replace(/\D/g,'')}`}
                          target="_blank" rel="noopener noreferrer"
                          className="block text-xs text-mute hover:text-orange">
                          WA: {lead.whatsapp}
                        </a>
                      </div>
                      <button onClick={() => deleteLead(lead.id)}
                        className="shrink-0 rounded-lg border border-crimson/30 px-2.5 py-1 font-mono text-xs text-crimson transition hover:bg-crimson/10">
                        Delete
                      </button>
                    </div>
                    {lead.project_details && (
                      <p className="border-t border-line pt-3 text-xs leading-relaxed text-mute">{lead.project_details}</p>
                    )}
                    <p className="mt-3 font-mono text-[10px] text-mute/50">
                      {new Date(lead.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Blogs Tab */}
        {tab === 'blogs' && (
          <div>
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-bone">
                Blog Posts <span className="ml-2 text-sm text-mute">({blogs.length})</span>
              </h2>
              <button onClick={() => { resetBlogForm(); setShowBlogForm(true) }}
                className="rounded-xl bg-orange px-5 py-2.5 font-mono text-xs uppercase tracking-wider2 text-ink shadow-orange-sm transition hover:brightness-110">
                + New Post
              </button>
            </div>

            {showBlogForm && (
              <div className="glass-card mb-8 rounded-2xl p-7">
                <h3 className="mb-5 font-display text-lg font-bold text-bone">
                  {editingBlog ? 'Edit Post' : 'New Blog Post'}
                </h3>
                <form onSubmit={saveBlog} className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block font-mono text-xs uppercase tracking-wider2 text-mute">Title *</label>
                    <input required value={blogForm.title}
                      onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                      className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-bone outline-none focus:border-orange/60"
                      placeholder="Post title" />
                  </div>
                  <div>
                    <label className="mb-1.5 block font-mono text-xs uppercase tracking-wider2 text-mute">Slug *</label>
                    <input required value={blogForm.slug}
                      onChange={(e) => setBlogForm({ ...blogForm, slug: e.target.value.toLowerCase().replace(/\s+/g, '-') })}
                      className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-bone outline-none focus:border-orange/60"
                      placeholder="post-url-slug" />
                  </div>
                  <div>
                    <label className="mb-1.5 block font-mono text-xs uppercase tracking-wider2 text-mute">Excerpt</label>
                    <input value={blogForm.excerpt}
                      onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })}
                      className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-bone outline-none focus:border-orange/60"
                      placeholder="Short description" />
                  </div>
                  <div>
                    <label className="mb-1.5 block font-mono text-xs uppercase tracking-wider2 text-mute">Cover Image URL</label>
                    <input value={blogForm.cover_image}
                      onChange={(e) => setBlogForm({ ...blogForm, cover_image: e.target.value })}
                      className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-bone outline-none focus:border-orange/60"
                      placeholder="https://..." />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block font-mono text-xs uppercase tracking-wider2 text-mute">Content</label>
                    <textarea rows={8} value={blogForm.content}
                      onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })}
                      className="w-full resize-y rounded-xl border border-line bg-surface px-4 py-3 text-sm text-bone outline-none focus:border-orange/60"
                      placeholder="Write your blog content here…" />
                  </div>
                  <div className="flex items-center gap-3 sm:col-span-2">
                    <label className="flex cursor-pointer items-center gap-2">
                      <input type="checkbox" checked={blogForm.published}
                        onChange={(e) => setBlogForm({ ...blogForm, published: e.target.checked })}
                        className="h-4 w-4 accent-orange" />
                      <span className="font-mono text-xs uppercase tracking-wider2 text-mute">Published</span>
                    </label>
                  </div>
                  <div className="flex gap-3 sm:col-span-2">
                    <button type="submit" disabled={blogSaving}
                      className="rounded-xl bg-orange px-6 py-3 font-display text-sm font-semibold text-ink shadow-orange-sm transition hover:brightness-110 disabled:opacity-60">
                      {blogSaving ? 'Saving…' : editingBlog ? 'Update Post' : 'Create Post'}
                    </button>
                    <button type="button" onClick={resetBlogForm}
                      className="rounded-xl border border-line px-6 py-3 font-display text-sm text-mute transition hover:text-bone">
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            {dataLoading ? (
              <div className="flex justify-center py-20">
                <div className="h-6 w-6 animate-spin rounded-full border-2 border-orange border-t-transparent" />
              </div>
            ) : blogs.length === 0 ? (
              <div className="glass-card rounded-2xl p-10 text-center text-mute">No blog posts yet. Create your first one!</div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {blogs.map((blog) => (
                  <div key={blog.id} className="glass-card rounded-2xl p-5">
                    {blog.cover_image && (
                      <img src={blog.cover_image} alt={blog.title}
                        className="mb-4 h-40 w-full rounded-xl object-cover" />
                    )}
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <h3 className="font-display font-semibold text-bone leading-snug">{blog.title}</h3>
                        <p className="mt-1 font-mono text-[10px] text-mute">/{blog.slug}</p>
                      </div>
                      <span className={`shrink-0 rounded-full px-2.5 py-1 font-mono text-[10px] ${
                        blog.published ? 'bg-green-900/40 text-green-400' : 'bg-line text-mute'
                      }`}>
                        {blog.published ? 'Live' : 'Draft'}
                      </span>
                    </div>
                    {blog.excerpt && <p className="mt-2 text-xs text-mute line-clamp-2">{blog.excerpt}</p>}
                    <div className="mt-4 flex gap-2">
                      <button onClick={() => startEditBlog(blog)}
                        className="rounded-lg border border-orange/30 px-3 py-1.5 font-mono text-xs text-orange transition hover:bg-orange/10">
                        Edit
                      </button>
                      <button onClick={() => deleteBlog(blog.id)}
                        className="rounded-lg border border-crimson/30 px-3 py-1.5 font-mono text-xs text-crimson transition hover:bg-crimson/10">
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Media Tab */}
        {tab === 'media' && (
          <div className="glass-card rounded-2xl p-10 text-center">
            <p className="mb-2 text-4xl">🖼️</p>
            <h3 className="font-display text-lg font-bold text-bone">Media Manager</h3>
            <p className="mt-2 text-sm text-mute">
              Connect Supabase Storage to manage images and files. Use the cover_image URL field in Blog posts to reference hosted images.
            </p>
            <a href="https://supabase.com/docs/guides/storage" target="_blank" rel="noopener noreferrer"
              className="mt-5 inline-block rounded-xl border border-orange/40 px-5 py-2.5 font-mono text-xs uppercase tracking-wider2 text-orange transition hover:bg-orange/10">
              Supabase Storage Docs →
            </a>
          </div>
        )}
      </div>
    </motion.div>
  )
}
