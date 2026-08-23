import { useState, useEffect, useRef, type ReactNode } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogOut, LayoutGrid, Image, FileText, Plus, Pencil, Trash2, X, Upload, ExternalLink, Check, Sliders, Quote, BarChart3, Settings, Home, Wrench } from 'lucide-react';
import { useAuth } from '@/lib/auth';
import { supabase, STORAGE_BUCKET } from '@/lib/supabase';
import type { Artwork, BlogPost, HeroSlide, Testimonial, StudioStat, SiteSettings, Service, HomeSection } from '@/data/content';

export default function AdminDashboard() {
  const { user, loading, signOut } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState<'overview' | 'artworks' | 'blog' | 'slides' | 'testimonials' | 'stats' | 'services' | 'home' | 'settings'>('overview');

  useEffect(() => {
    if (!loading && !user) navigate('/admin');
  }, [user, loading, navigate]);

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-ink-950"><p className="text-ink-400">Loading...</p></div>;
  }
  if (!user) return null;

  return (
    <div className="min-h-screen bg-ink-950">
      <header className="border-b border-white/[0.06] bg-ink-900/50 backdrop-blur-xl sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-full border border-gold-400/50 flex items-center justify-center text-gold-400 font-display text-xl">K</span>
            <div>
              <div className="font-display text-lg text-ink-50">Karen Mixed Arts</div>
              <div className="text-xs text-ink-500">Admin Dashboard</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/" className="btn-ghost text-sm text-ink-300"><ExternalLink size={16} /> View Site</Link>
            <button onClick={signOut} className="btn-ghost text-sm text-ember-400"><LogOut size={16} /> Sign Out</button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col lg:flex-row gap-8">
        <aside className="lg:w-56 shrink-0">
          <nav className="flex lg:flex-col gap-1 flex-wrap">
            {[
              { id: 'overview', label: 'Overview', icon: LayoutGrid },
              { id: 'artworks', label: 'Artworks', icon: Image },
              { id: 'blog', label: 'Blog Posts', icon: FileText },
              { id: 'slides', label: 'Hero Slides', icon: Sliders },
              { id: 'testimonials', label: 'Testimonials', icon: Quote },
              { id: 'services', label: 'Services', icon: Wrench },
              { id: 'home', label: 'Home Sections', icon: Home },
              { id: 'stats', label: 'Statistics', icon: BarChart3 },
              { id: 'settings', label: 'Site Settings', icon: Settings },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setTab(item.id as typeof tab)}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  tab === item.id ? 'bg-gold-400/10 text-gold-400 border border-gold-400/20' : 'text-ink-300 hover:text-gold-300 hover:bg-white/5 border border-transparent'
                }`}
              >
                <item.icon size={18} /> {item.label}
              </button>
            ))}
          </nav>
        </aside>

        <div className="flex-1 min-w-0">
          {tab === 'overview' && <OverviewPanel />}
          {tab === 'artworks' && <ArtworksPanel />}
          {tab === 'blog' && <BlogPanel />}
          {tab === 'slides' && <SlidesPanel />}
          {tab === 'testimonials' && <TestimonialsPanel />}
          {tab === 'stats' && <StatsPanel />}
          {tab === 'services' && <ServicesPanel />}
          {tab === 'home' && <HomeSectionsPanel />}
          {tab === 'settings' && <SettingsPanel />}
        </div>
      </div>
    </div>
  );
}

function OverviewPanel() {
  const [counts, setCounts] = useState({ artworks: 0, blog: 0, slides: 0, testimonials: 0, services: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCounts() {
      const [a, b, s, t, sv] = await Promise.all([
        supabase.from('artworks').select('id', { count: 'exact', head: true }),
        supabase.from('blog_posts').select('id', { count: 'exact', head: true }),
        supabase.from('hero_slides').select('id', { count: 'exact', head: true }),
        supabase.from('testimonials').select('id', { count: 'exact', head: true }),
        supabase.from('services').select('id', { count: 'exact', head: true }),
      ]);
      setCounts({ artworks: a.count ?? 0, blog: b.count ?? 0, slides: s.count ?? 0, testimonials: t.count ?? 0, services: sv.count ?? 0 });
      setLoading(false);
    }
    fetchCounts();
  }, []);

  if (loading) return <p className="text-ink-400">Loading...</p>;

  return (
    <div>
      <h1 className="font-display text-3xl text-ink-50 mb-2">Welcome to your dashboard</h1>
      <p className="text-ink-400 mb-8">Manage everything on your website from here — artworks, blog, hero slider, testimonials, statistics, and site settings.</p>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Artworks', value: counts.artworks, icon: Image, color: 'text-gold-400' },
          { label: 'Blog Posts', value: counts.blog, icon: FileText, color: 'text-teal-400' },
          { label: 'Hero Slides', value: counts.slides, icon: Sliders, color: 'text-sage-400' },
          { label: 'Testimonials', value: counts.testimonials, icon: Quote, color: 'text-ember-400' },
        ].map((stat, i) => (
          <div key={i} className="glass-card p-6">
            <stat.icon size={24} className={`${stat.color} mb-3`} />
            <div className="font-display text-3xl text-ink-50">{stat.value}</div>
            <div className="text-sm text-ink-400">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="glass-card p-6">
        <h2 className="font-display text-xl text-ink-50 mb-4">What you can manage</h2>
        <ul className="space-y-2 text-sm text-ink-300">
          <li className="flex items-center gap-2"><Image size={16} className="text-gold-400" /> Add, edit, and remove portfolio artworks</li>
          <li className="flex items-center gap-2"><FileText size={16} className="text-teal-400" /> Write and publish blog posts</li>
          <li className="flex items-center gap-2"><Sliders size={16} className="text-sage-400" /> Change the hero slider images and text</li>
          <li className="flex items-center gap-2"><Quote size={16} className="text-ember-400" /> Manage client testimonials</li>
          <li className="flex items-center gap-2"><BarChart3 size={16} className="text-gold-400" /> Edit studio statistics</li>
          <li className="flex items-center gap-2"><Settings size={16} className="text-ink-300" /> Update contact info, footer text, and social links</li>
        </ul>
      </div>
    </div>
  );
}

/* ========== Artworks Panel ========== */

function ArtworksPanel() {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Artwork | null>(null);
  const [showForm, setShowForm] = useState(false);

  async function fetchArtworks() {
    setLoading(true);
    const { data } = await supabase.from('artworks').select('*').order('sort_order', { ascending: true });
    setArtworks((data ?? []) as Artwork[]);
    setLoading(false);
  }

  useEffect(() => { fetchArtworks(); }, []);

  async function handleDelete(id: string) {
    if (!confirm('Delete this artwork? This cannot be undone.')) return;
    await supabase.from('artworks').delete().eq('id', id);
    fetchArtworks();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl text-ink-50">Artworks</h1>
        <button onClick={() => { setEditing(null); setShowForm(true); }} className="btn-primary text-sm py-2.5"><Plus size={16} /> Add Artwork</button>
      </div>

      {showForm && <ArtworkForm artwork={editing} onClose={() => { setShowForm(false); setEditing(null); }} onSaved={() => { setShowForm(false); setEditing(null); fetchArtworks(); }} />}

      {loading ? <p className="text-ink-400">Loading...</p> : artworks.length === 0 ? <p className="text-ink-400">No artworks yet. Click "Add Artwork" to create your first one.</p> : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {artworks.map((a) => (
            <div key={a.id} className="glass-card overflow-hidden">
              <div className="relative aspect-[4/3] overflow-hidden">
                {a.image && <img src={a.image} alt={a.title} className="w-full h-full object-cover" />}
                <div className={`absolute top-2 right-2 px-2 py-0.5 rounded-full text-xs capitalize ${a.status === 'available' ? 'bg-teal-500/20 text-teal-300' : a.status === 'sold' ? 'bg-ember-500/20 text-ember-300' : 'bg-gold-500/20 text-gold-300'}`}>{a.status}</div>
              </div>
              <div className="p-4">
                <div className="text-xs text-gold-400 tracking-wide uppercase mb-1">{a.category}</div>
                <h3 className="font-display text-lg text-ink-50 mb-1">{a.title}</h3>
                <p className="text-sm text-ink-400 line-clamp-2 mb-3">{a.description}</p>
                <div className="flex items-center gap-2">
                  <button onClick={() => { setEditing(a); setShowForm(true); }} className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-white/5 text-ink-200 text-sm hover:bg-white/10 transition-colors"><Pencil size={14} /> Edit</button>
                  <button onClick={() => handleDelete(a.id)} className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-ember-500/10 text-ember-400 text-sm hover:bg-ember-500/20 transition-colors"><Trash2 size={14} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ArtworkForm({ artwork, onClose, onSaved }: { artwork: Artwork | null; onClose: () => void; onSaved: () => void }) {
  const [form, setForm] = useState({
    title: artwork?.title ?? '', category: artwork?.category ?? 'Stained Glass', image: artwork?.image ?? '',
    description: artwork?.description ?? '', year: artwork?.year ?? '', medium: artwork?.medium ?? '',
    dimensions: artwork?.dimensions ?? '', price: artwork?.price ?? '', status: artwork?.status ?? 'available', sort_order: artwork?.sort_order ?? 0,
  });
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  async function handleUpload(file: File) {
    setUploading(true); setError(null);
    const ext = file.name.split('.').pop();
    const fileName = `${Date.now()}.${ext}`;
    const { error: upErr } = await supabase.storage.from(STORAGE_BUCKET).upload(fileName, file);
    if (upErr) { setError(upErr.message); setUploading(false); return; }
    const { data: pub } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(fileName);
    setForm(f => ({ ...f, image: pub.publicUrl }));
    setUploading(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault(); setSaving(true); setError(null);
    const payload = { ...form, sort_order: Number(form.sort_order) };
    const result = artwork ? await supabase.from('artworks').update(payload).eq('id', artwork.id) : await supabase.from('artworks').insert(payload);
    setSaving(false);
    if (result.error) { setError(result.error.message); return; }
    onSaved();
  }

  return (
    <Modal title={artwork ? 'Edit Artwork' : 'Add Artwork'} onClose={onClose} error={error} onSubmit={handleSubmit} saving={saving} submitLabel={artwork ? 'Save Changes' : 'Create Artwork'}>
      <ImageUpload label="Artwork Image" image={form.image} uploading={uploading} fileRef={fileRef} onUpload={handleUpload} onUrlChange={v => setForm(f => ({ ...f, image: v }))} onClear={() => setForm(f => ({ ...f, image: '' }))} aspect="4/3" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Title" value={form.title} onChange={v => setForm(f => ({ ...f, title: v }))} required />
        <SelectField label="Category" value={form.category} onChange={v => setForm(f => ({ ...f, category: v }))} options={['Stained Glass', 'Sculpture', 'Lighting', 'Tableware']} />
      </div>
      <AreaField label="Description" value={form.description} onChange={v => setForm(f => ({ ...f, description: v }))} />
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <Field label="Year" value={form.year} onChange={v => setForm(f => ({ ...f, year: v }))} />
        <Field label="Medium" value={form.medium} onChange={v => setForm(f => ({ ...f, medium: v }))} />
        <Field label="Dimensions" value={form.dimensions} onChange={v => setForm(f => ({ ...f, dimensions: v }))} />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <Field label="Price" value={form.price} onChange={v => setForm(f => ({ ...f, price: v }))} />
        <SelectField label="Status" value={form.status} onChange={v => setForm(f => ({ ...f, status: v as 'available' | 'sold' | 'commission' }))} options={['available', 'sold', 'commission']} />
        <Field label="Sort Order" value={String(form.sort_order)} onChange={v => setForm(f => ({ ...f, sort_order: Number(v) }))} />
      </div>
    </Modal>
  );
}

/* ========== Blog Panel ========== */

function BlogPanel() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<BlogPost | null>(null);
  const [showForm, setShowForm] = useState(false);

  async function fetchPosts() {
    setLoading(true);
    const { data } = await supabase.from('blog_posts').select('*').order('created_at', { ascending: false });
    const mapped = (data ?? []).map((p: Record<string, unknown>) => ({
      ...p, content: Array.isArray(p.content) ? (p.content as string[]) : [], authorRole: (p.author_role as string) ?? '', readTime: (p.read_time as string) ?? '',
    })) as BlogPost[];
    setPosts(mapped); setLoading(false);
  }

  useEffect(() => { fetchPosts(); }, []);

  async function handleDelete(id: string) {
    if (!confirm('Delete this blog post? This cannot be undone.')) return;
    await supabase.from('blog_posts').delete().eq('id', id);
    fetchPosts();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl text-ink-50">Blog Posts</h1>
        <button onClick={() => { setEditing(null); setShowForm(true); }} className="btn-primary text-sm py-2.5"><Plus size={16} /> New Post</button>
      </div>

      {showForm && <BlogForm post={editing} onClose={() => { setShowForm(false); setEditing(null); }} onSaved={() => { setShowForm(false); setEditing(null); fetchPosts(); }} />}

      {loading ? <p className="text-ink-400">Loading...</p> : posts.length === 0 ? <p className="text-ink-400">No blog posts yet. Click "New Post" to write your first article.</p> : (
        <div className="space-y-3">
          {posts.map((p) => (
            <div key={p.id} className="glass-card p-4 flex items-center gap-4">
              <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0">{p.image && <img src={p.image} alt={p.title} className="w-full h-full object-cover" />}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs text-gold-400 tracking-wide uppercase">{p.category}</span>
                  {p.published ? <span className="text-xs text-teal-400 flex items-center gap-1"><Check size={10} /> Published</span> : <span className="text-xs text-ink-500">Draft</span>}
                </div>
                <h3 className="font-display text-lg text-ink-50 truncate">{p.title}</h3>
                <p className="text-sm text-ink-400 truncate">{p.excerpt}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button onClick={() => { setEditing(p); setShowForm(true); }} className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-white/5 text-ink-200 text-sm hover:bg-white/10 transition-colors"><Pencil size={14} /> Edit</button>
                <button onClick={() => handleDelete(p.id)} className="flex items-center justify-center py-2 px-3 rounded-lg bg-ember-500/10 text-ember-400 text-sm hover:bg-ember-500/20 transition-colors"><Trash2 size={14} /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function BlogForm({ post, onClose, onSaved }: { post: BlogPost | null; onClose: () => void; onSaved: () => void }) {
  const [form, setForm] = useState({
    title: post?.title ?? '', slug: post?.slug ?? '', excerpt: post?.excerpt ?? '', content: (post?.content ?? ['']).join('\n\n'),
    image: post?.image ?? '', author: post?.author ?? 'Karen Mitchell', author_role: post?.authorRole ?? 'Founder & Master Artisan',
    date: post?.date ?? new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
    read_time: post?.readTime ?? '5 min read', category: post?.category ?? 'Craft', published: post?.published ?? true,
  });
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  function slugify(s: string) { return s.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-'); }

  async function handleUpload(file: File) {
    setUploading(true); setError(null);
    const ext = file.name.split('.').pop();
    const fileName = `${Date.now()}.${ext}`;
    const { error: upErr } = await supabase.storage.from(STORAGE_BUCKET).upload(fileName, file);
    if (upErr) { setError(upErr.message); setUploading(false); return; }
    const { data: pub } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(fileName);
    setForm(f => ({ ...f, image: pub.publicUrl }));
    setUploading(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault(); setSaving(true); setError(null);
    const slug = form.slug || slugify(form.title);
    const contentArr = form.content.split('\n\n').map(p => p.trim()).filter(Boolean);
    const payload = { slug, title: form.title, excerpt: form.excerpt, content: contentArr, image: form.image, author: form.author, author_role: form.author_role, date: form.date, read_time: form.read_time, category: form.category, published: form.published };
    const result = post ? await supabase.from('blog_posts').update(payload).eq('id', post.id) : await supabase.from('blog_posts').insert(payload);
    setSaving(false);
    if (result.error) { setError(result.error.message); return; }
    onSaved();
  }

  return (
    <Modal title={post ? 'Edit Post' : 'New Blog Post'} onClose={onClose} error={error} onSubmit={handleSubmit} saving={saving} submitLabel={post ? 'Save Changes' : 'Publish Post'}>
      <ImageUpload label="Hero Image" image={form.image} uploading={uploading} fileRef={fileRef} onUpload={handleUpload} onUrlChange={v => setForm(f => ({ ...f, image: v }))} onClear={() => setForm(f => ({ ...f, image: '' }))} aspect="16/8" />
      <Field label="Title" value={form.title} onChange={v => setForm(f => ({ ...f, title: v, slug: f.slug || slugify(v) }))} required />
      <Field label="Slug (URL)" value={form.slug} onChange={v => setForm(f => ({ ...f, slug: v }))} required />
      <AreaField label="Excerpt" value={form.excerpt} onChange={v => setForm(f => ({ ...f, excerpt: v }))} />
      <div>
        <label className="block text-xs uppercase tracking-wide text-ink-400 mb-2">Content (separate paragraphs with a blank line)</label>
        <textarea rows={8} value={form.content} onChange={(e) => setForm(f => ({ ...f, content: e.target.value }))} className="w-full bg-ink-950/50 border border-white/10 rounded-lg px-4 py-3 text-ink-100 text-sm focus:border-gold-400/50 focus:outline-none resize-y" placeholder="Write your article here..." />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <Field label="Author" value={form.author} onChange={v => setForm(f => ({ ...f, author: v }))} />
        <Field label="Author Role" value={form.author_role} onChange={v => setForm(f => ({ ...f, author_role: v }))} />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <Field label="Date" value={form.date} onChange={v => setForm(f => ({ ...f, date: v }))} />
        <Field label="Read Time" value={form.read_time} onChange={v => setForm(f => ({ ...f, read_time: v }))} />
        <SelectField label="Category" value={form.category} onChange={v => setForm(f => ({ ...f, category: v }))} options={['Craft', 'Studio Life', 'Heritage', 'Philosophy', 'News']} />
      </div>
      <label className="flex items-center gap-3 cursor-pointer">
        <input type="checkbox" checked={form.published} onChange={(e) => setForm(f => ({ ...f, published: e.target.checked }))} className="w-4 h-4 accent-gold-400" />
        <span className="text-sm text-ink-200">Published (visible on the website)</span>
      </label>
    </Modal>
  );
}

/* ========== Slides Panel ========== */

function SlidesPanel() {
  const [slides, setSlides] = useState<HeroSlide[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<HeroSlide | null>(null);
  const [showForm, setShowForm] = useState(false);

  async function fetchSlides() {
    setLoading(true);
    const { data } = await supabase.from('hero_slides').select('*').order('sort_order', { ascending: true });
    setSlides((data ?? []) as HeroSlide[]);
    setLoading(false);
  }

  useEffect(() => { fetchSlides(); }, []);

  async function handleDelete(id: string) {
    if (!confirm('Delete this slide?')) return;
    await supabase.from('hero_slides').delete().eq('id', id);
    fetchSlides();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl text-ink-50">Hero Slides</h1>
          <p className="text-sm text-ink-400 mt-1">These are the rotating images at the top of your homepage.</p>
        </div>
        <button onClick={() => { setEditing(null); setShowForm(true); }} className="btn-primary text-sm py-2.5"><Plus size={16} /> Add Slide</button>
      </div>

      {showForm && <SlideForm slide={editing} onClose={() => { setShowForm(false); setEditing(null); }} onSaved={() => { setShowForm(false); setEditing(null); fetchSlides(); }} />}

      {loading ? <p className="text-ink-400">Loading...</p> : slides.length === 0 ? <p className="text-ink-400">No slides yet. Click "Add Slide" to add one.</p> : (
        <div className="space-y-3">
          {slides.map((s) => (
            <div key={s.id} className="glass-card p-4 flex items-center gap-4">
              <div className="w-24 h-16 rounded-lg overflow-hidden shrink-0">{s.image && <img src={s.image} alt={s.title} className="w-full h-full object-cover" />}</div>
              <div className="flex-1 min-w-0">
                <div className="text-xs text-gold-400 tracking-wide uppercase mb-1">{s.category}</div>
                <h3 className="font-display text-lg text-ink-50 truncate">{s.title}</h3>
                <p className="text-sm text-ink-400 truncate">{s.subtitle}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button onClick={() => { setEditing(s); setShowForm(true); }} className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-white/5 text-ink-200 text-sm hover:bg-white/10 transition-colors"><Pencil size={14} /> Edit</button>
                <button onClick={() => handleDelete(s.id)} className="flex items-center justify-center py-2 px-3 rounded-lg bg-ember-500/10 text-ember-400 text-sm hover:bg-ember-500/20 transition-colors"><Trash2 size={14} /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function SlideForm({ slide, onClose, onSaved }: { slide: HeroSlide | null; onClose: () => void; onSaved: () => void }) {
  const [form, setForm] = useState({
    image: slide?.image ?? '', title: slide?.title ?? '', subtitle: slide?.subtitle ?? '', category: slide?.category ?? 'Stained Glass', sort_order: slide?.sort_order ?? 0,
  });
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  async function handleUpload(file: File) {
    setUploading(true); setError(null);
    const ext = file.name.split('.').pop();
    const fileName = `${Date.now()}.${ext}`;
    const { error: upErr } = await supabase.storage.from(STORAGE_BUCKET).upload(fileName, file);
    if (upErr) { setError(upErr.message); setUploading(false); return; }
    const { data: pub } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(fileName);
    setForm(f => ({ ...f, image: pub.publicUrl }));
    setUploading(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault(); setSaving(true); setError(null);
    const payload = { ...form, sort_order: Number(form.sort_order) };
    const result = slide ? await supabase.from('hero_slides').update(payload).eq('id', slide.id) : await supabase.from('hero_slides').insert(payload);
    setSaving(false);
    if (result.error) { setError(result.error.message); return; }
    onSaved();
  }

  return (
    <Modal title={slide ? 'Edit Slide' : 'Add Slide'} onClose={onClose} error={error} onSubmit={handleSubmit} saving={saving} submitLabel={slide ? 'Save Changes' : 'Create Slide'}>
      <ImageUpload label="Slide Background Image" image={form.image} uploading={uploading} fileRef={fileRef} onUpload={handleUpload} onUrlChange={v => setForm(f => ({ ...f, image: v }))} onClear={() => setForm(f => ({ ...f, image: '' }))} aspect="16/9" />
      <Field label="Title" value={form.title} onChange={v => setForm(f => ({ ...f, title: v }))} required />
      <AreaField label="Subtitle" value={form.subtitle} onChange={v => setForm(f => ({ ...f, subtitle: v }))} />
      <div className="grid grid-cols-2 gap-4">
        <Field label="Category Label" value={form.category} onChange={v => setForm(f => ({ ...f, category: v }))} />
        <Field label="Sort Order" value={String(form.sort_order)} onChange={v => setForm(f => ({ ...f, sort_order: Number(v) }))} />
      </div>
    </Modal>
  );
}

/* ========== Testimonials Panel ========== */

function TestimonialsPanel() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Testimonial | null>(null);
  const [showForm, setShowForm] = useState(false);

  async function fetchTestimonials() {
    setLoading(true);
    const { data } = await supabase.from('testimonials').select('*').order('sort_order', { ascending: true });
    setTestimonials((data ?? []) as Testimonial[]);
    setLoading(false);
  }

  useEffect(() => { fetchTestimonials(); }, []);

  async function handleDelete(id: string) {
    if (!confirm('Delete this testimonial?')) return;
    await supabase.from('testimonials').delete().eq('id', id);
    fetchTestimonials();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl text-ink-50">Testimonials</h1>
          <p className="text-sm text-ink-400 mt-1">Client quotes shown on your homepage.</p>
        </div>
        <button onClick={() => { setEditing(null); setShowForm(true); }} className="btn-primary text-sm py-2.5"><Plus size={16} /> Add Testimonial</button>
      </div>

      {showForm && <TestimonialForm testimonial={editing} onClose={() => { setShowForm(false); setEditing(null); }} onSaved={() => { setShowForm(false); setEditing(null); fetchTestimonials(); }} />}

      {loading ? <p className="text-ink-400">Loading...</p> : testimonials.length === 0 ? <p className="text-ink-400">No testimonials yet.</p> : (
        <div className="space-y-3">
          {testimonials.map((t) => (
            <div key={t.id} className="glass-card p-4 flex items-start gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-display text-lg text-ink-50">{t.name}</h3>
                  <span className="text-xs text-gold-400">{t.rating} stars</span>
                </div>
                <p className="text-sm text-ink-400 mb-1">{t.role}</p>
                <p className="text-sm text-ink-300 line-clamp-2">{t.quote}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button onClick={() => { setEditing(t); setShowForm(true); }} className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-white/5 text-ink-200 text-sm hover:bg-white/10 transition-colors"><Pencil size={14} /> Edit</button>
                <button onClick={() => handleDelete(t.id)} className="flex items-center justify-center py-2 px-3 rounded-lg bg-ember-500/10 text-ember-400 text-sm hover:bg-ember-500/20 transition-colors"><Trash2 size={14} /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function TestimonialForm({ testimonial, onClose, onSaved }: { testimonial: Testimonial | null; onClose: () => void; onSaved: () => void }) {
  const [form, setForm] = useState({
    name: testimonial?.name ?? '', role: testimonial?.role ?? '', quote: testimonial?.quote ?? '', rating: testimonial?.rating ?? 5, sort_order: testimonial?.sort_order ?? 0,
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault(); setSaving(true); setError(null);
    const payload = { ...form, rating: Number(form.rating), sort_order: Number(form.sort_order) };
    const result = testimonial ? await supabase.from('testimonials').update(payload).eq('id', testimonial.id) : await supabase.from('testimonials').insert(payload);
    setSaving(false);
    if (result.error) { setError(result.error.message); return; }
    onSaved();
  }

  return (
    <Modal title={testimonial ? 'Edit Testimonial' : 'Add Testimonial'} onClose={onClose} error={error} onSubmit={handleSubmit} saving={saving} submitLabel={testimonial ? 'Save Changes' : 'Create Testimonial'}>
      <Field label="Client Name" value={form.name} onChange={v => setForm(f => ({ ...f, name: v }))} required />
      <Field label="Role / Title" value={form.role} onChange={v => setForm(f => ({ ...f, role: v }))} />
      <AreaField label="Quote" value={form.quote} onChange={v => setForm(f => ({ ...f, quote: v }))} />
      <div className="grid grid-cols-2 gap-4">
        <SelectField label="Rating" value={String(form.rating)} onChange={v => setForm(f => ({ ...f, rating: Number(v) }))} options={['5', '4', '3', '2', '1']} />
        <Field label="Sort Order" value={String(form.sort_order)} onChange={v => setForm(f => ({ ...f, sort_order: Number(v) }))} />
      </div>
    </Modal>
  );
}

/* ========== Stats Panel ========== */

function StatsPanel() {
  const [stats, setStats] = useState<StudioStat[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<StudioStat | null>(null);
  const [showForm, setShowForm] = useState(false);

  async function fetchStats() {
    setLoading(true);
    const { data } = await supabase.from('studio_stats').select('*').order('sort_order', { ascending: true });
    setStats((data ?? []) as StudioStat[]);
    setLoading(false);
  }

  useEffect(() => { fetchStats(); }, []);

  async function handleDelete(id: string) {
    if (!confirm('Delete this statistic?')) return;
    await supabase.from('studio_stats').delete().eq('id', id);
    fetchStats();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl text-ink-50">Studio Statistics</h1>
          <p className="text-sm text-ink-400 mt-1">The numbers shown on your homepage and about page.</p>
        </div>
        <button onClick={() => { setEditing(null); setShowForm(true); }} className="btn-primary text-sm py-2.5"><Plus size={16} /> Add Stat</button>
      </div>

      {showForm && <StatForm stat={editing} onClose={() => { setShowForm(false); setEditing(null); }} onSaved={() => { setShowForm(false); setEditing(null); fetchStats(); }} />}

      {loading ? <p className="text-ink-400">Loading...</p> : stats.length === 0 ? <p className="text-ink-400">No stats yet.</p> : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div key={s.id} className="glass-card p-6">
              <div className="font-display text-3xl text-gold-400 mb-1">{s.value}</div>
              <div className="text-sm text-ink-400 mb-3">{s.label}</div>
              <div className="flex items-center gap-2">
                <button onClick={() => { setEditing(s); setShowForm(true); }} className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-white/5 text-ink-200 text-sm hover:bg-white/10 transition-colors"><Pencil size={14} /> Edit</button>
                <button onClick={() => handleDelete(s.id)} className="flex items-center justify-center py-2 px-3 rounded-lg bg-ember-500/10 text-ember-400 text-sm hover:bg-ember-500/20 transition-colors"><Trash2 size={14} /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function StatForm({ stat, onClose, onSaved }: { stat: StudioStat | null; onClose: () => void; onSaved: () => void }) {
  const [form, setForm] = useState({ value: stat?.value ?? '', label: stat?.label ?? '', sort_order: stat?.sort_order ?? 0 });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault(); setSaving(true); setError(null);
    const payload = { ...form, sort_order: Number(form.sort_order) };
    const result = stat ? await supabase.from('studio_stats').update(payload).eq('id', stat.id) : await supabase.from('studio_stats').insert(payload);
    setSaving(false);
    if (result.error) { setError(result.error.message); return; }
    onSaved();
  }

  return (
    <Modal title={stat ? 'Edit Stat' : 'Add Stat'} onClose={onClose} error={error} onSubmit={handleSubmit} saving={saving} submitLabel={stat ? 'Save Changes' : 'Create Stat'}>
      <Field label="Value (e.g. 25+)" value={form.value} onChange={v => setForm(f => ({ ...f, value: v }))} required />
      <Field label="Label (e.g. Years of Craft)" value={form.label} onChange={v => setForm(f => ({ ...f, label: v }))} required />
      <Field label="Sort Order" value={String(form.sort_order)} onChange={v => setForm(f => ({ ...f, sort_order: Number(v) }))} />
    </Modal>
  );
}

/* ========== Services Panel ========== */

function ServicesPanel() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Service | null>(null);
  const [showForm, setShowForm] = useState(false);

  async function fetchServices() {
    setLoading(true);
    const { data } = await supabase.from('services').select('*').order('sort_order', { ascending: true });
    const mapped = (data ?? []).map((s: Record<string, unknown>) => ({
      ...s,
      shortDescription: (s.short_description as string) ?? '',
      features: Array.isArray(s.features) ? (s.features as string[]) : [],
      process: Array.isArray(s.process) ? (s.process as { step: string; detail: string }[]) : [],
    })) as Service[];
    setServices(mapped);
    setLoading(false);
  }

  useEffect(() => { fetchServices(); }, []);

  async function handleDelete(id: string) {
    if (!confirm('Delete this service? This cannot be undone.')) return;
    await supabase.from('services').delete().eq('id', id);
    fetchServices();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl text-ink-50">Services</h1>
          <p className="text-sm text-ink-400 mt-1">Manage the "What We Do" section on your homepage and services page.</p>
        </div>
        <button onClick={() => { setEditing(null); setShowForm(true); }} className="btn-primary text-sm py-2.5"><Plus size={16} /> Add Service</button>
      </div>

      {showForm && <ServiceForm service={editing} onClose={() => { setShowForm(false); setEditing(null); }} onSaved={() => { setShowForm(false); setEditing(null); fetchServices(); }} />}

      {loading ? <p className="text-ink-400">Loading...</p> : services.length === 0 ? <p className="text-ink-400">No services yet. Click "Add Service" to create one.</p> : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((s) => (
            <div key={s.id} className="glass-card overflow-hidden">
              <div className="relative aspect-[16/10] overflow-hidden">
                {s.image && <img src={s.image} alt={s.title} className="w-full h-full object-cover" />}
              </div>
              <div className="p-4">
                <h3 className="font-display text-lg text-ink-50 mb-1">{s.title}</h3>
                <p className="text-sm text-ink-400 line-clamp-2 mb-3">{s.shortDescription}</p>
                <div className="flex items-center gap-2">
                  <button onClick={() => { setEditing(s); setShowForm(true); }} className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-white/5 text-ink-200 text-sm hover:bg-white/10 transition-colors"><Pencil size={14} /> Edit</button>
                  <button onClick={() => handleDelete(s.id)} className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-ember-500/10 text-ember-400 text-sm hover:bg-ember-500/20 transition-colors"><Trash2 size={14} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function ServiceForm({ service, onClose, onSaved }: { service: Service | null; onClose: () => void; onSaved: () => void }) {
  const [form, setForm] = useState({
    title: service?.title ?? '', slug: service?.slug ?? '', short_description: service?.shortDescription ?? '',
    description: service?.description ?? '', image: service?.image ?? '', icon: service?.icon ?? '',
    features: (service?.features ?? []).join('\n'), process: (service?.process ?? []).map(p => `${p.step}|${p.detail}`).join('\n'),
    sort_order: service?.sort_order ?? 0,
  });
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  function slugify(s: string) { return s.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-'); }

  async function handleUpload(file: File) {
    setUploading(true); setError(null);
    const ext = file.name.split('.').pop();
    const fileName = `${Date.now()}.${ext}`;
    const { error: upErr } = await supabase.storage.from(STORAGE_BUCKET).upload(fileName, file);
    if (upErr) { setError(upErr.message); setUploading(false); return; }
    const { data: pub } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(fileName);
    setForm(f => ({ ...f, image: pub.publicUrl }));
    setUploading(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault(); setSaving(true); setError(null);
    const slug = form.slug || slugify(form.title);
    const featuresArr = form.features.split('\n').map(f => f.trim()).filter(Boolean);
    const processArr = form.process.split('\n').map(p => p.trim()).filter(Boolean).map(p => {
      const [step, ...rest] = p.split('|');
      return { step: step.trim(), detail: rest.join('|').trim() };
    });
    const payload = { slug, title: form.title, short_description: form.short_description, description: form.description, image: form.image, icon: form.icon, features: featuresArr, process: processArr, sort_order: Number(form.sort_order) };
    const result = service ? await supabase.from('services').update(payload).eq('id', service.id) : await supabase.from('services').insert(payload);
    setSaving(false);
    if (result.error) { setError(result.error.message); return; }
    onSaved();
  }

  return (
    <Modal title={service ? 'Edit Service' : 'Add Service'} onClose={onClose} error={error} onSubmit={handleSubmit} saving={saving} submitLabel={service ? 'Save Changes' : 'Create Service'}>
      <ImageUpload label="Service Image" image={form.image} uploading={uploading} fileRef={fileRef} onUpload={handleUpload} onUrlChange={v => setForm(f => ({ ...f, image: v }))} onClear={() => setForm(f => ({ ...f, image: '' }))} aspect="16/10" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Title" value={form.title} onChange={v => setForm(f => ({ ...f, title: v, slug: f.slug || slugify(v) }))} required />
        <Field label="Slug (URL)" value={form.slug} onChange={v => setForm(f => ({ ...f, slug: v }))} required />
      </div>
      <Field label="Short Description" value={form.short_description} onChange={v => setForm(f => ({ ...f, short_description: v }))} />
      <AreaField label="Full Description" value={form.description} onChange={v => setForm(f => ({ ...f, description: v }))} />
      <div>
        <label className="block text-xs uppercase tracking-wide text-ink-400 mb-2">Features (one per line)</label>
        <textarea rows={5} value={form.features} onChange={(e) => setForm(f => ({ ...f, features: e.target.value }))} className="w-full bg-ink-950/50 border border-white/10 rounded-lg px-4 py-3 text-ink-100 text-sm focus:border-gold-400/50 focus:outline-none resize-y" placeholder="Custom design consultation&#10;Hand-cut and leaded construction" />
      </div>
      <div>
        <label className="block text-xs uppercase tracking-wide text-ink-400 mb-2">Process Steps (one per line, format: Step|Detail)</label>
        <textarea rows={5} value={form.process} onChange={(e) => setForm(f => ({ ...f, process: e.target.value }))} className="w-full bg-ink-950/50 border border-white/10 rounded-lg px-4 py-3 text-ink-100 text-sm focus:border-gold-400/50 focus:outline-none resize-y" placeholder="Consultation|We discuss your vision and space.&#10;Design|Full-scale cartoons are created." />
      </div>
      <Field label="Sort Order" value={String(form.sort_order)} onChange={v => setForm(f => ({ ...f, sort_order: Number(v) }))} />
    </Modal>
  );
}

/* ========== Home Sections Panel ========== */

function HomeSectionsPanel() {
  const [section, setSection] = useState<HomeSection | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const fileRefs = useRef<Record<string, HTMLInputElement | null>>({});

  useEffect(() => {
    async function fetchSection() {
      const { data } = await supabase.from('home_sections').select('*').eq('id', 'studio_intro').maybeSingle();
      setSection(data as HomeSection | null);
      setLoading(false);
    }
    fetchSection();
  }, []);

  async function handleUpload(file: File, field: string) {
    setError(null);
    const ext = file.name.split('.').pop();
    const fileName = `${Date.now()}.${ext}`;
    const { error: upErr } = await supabase.storage.from(STORAGE_BUCKET).upload(fileName, file);
    if (upErr) { setError(upErr.message); return; }
    const { data: pub } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(fileName);
    setSection(s => s ? { ...s, [field]: pub.publicUrl } : s);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault(); setSaving(true); setError(null); setSaved(false);
    if (!section) return;
    const payload = { ...section, updated_at: new Date().toISOString() };
    const result = await supabase.from('home_sections').upsert(payload);
    setSaving(false);
    if (result.error) { setError(result.error.message); return; }
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  if (loading) return <p className="text-ink-400">Loading...</p>;

  const s = section ?? {
    id: 'studio_intro', eyebrow: '', title: '', paragraph_1: '', paragraph_2: '',
    image_1: '', image_2: '', image_3: '', image_4: '', button_text: '', button_link: '',
  };

  const imageFields = [
    { key: 'image_1', label: 'Image 1 (tall)', aspect: '3/4' },
    { key: 'image_2', label: 'Image 2 (square)', aspect: '1/1' },
    { key: 'image_3', label: 'Image 3 (square)', aspect: '1/1' },
    { key: 'image_4', label: 'Image 4 (tall)', aspect: '3/4' },
  ];

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-display text-2xl text-ink-50">Home: Studio Section</h1>
        <p className="text-sm text-ink-400 mt-1">Edit the "Studio" intro section that appears just below the hero slider on your homepage.</p>
      </div>

      {error && <div className="mb-4 px-4 py-3 rounded-lg bg-ember-500/10 border border-ember-500/30 text-ember-300 text-sm">{error}</div>}
      {saved && <div className="mb-4 px-4 py-3 rounded-lg bg-teal-500/10 border border-teal-500/30 text-teal-300 text-sm flex items-center gap-2"><Check size={16} /> Section saved successfully!</div>}

      <form onSubmit={handleSubmit} className="glass-card p-6 md:p-8 space-y-6">
        <Field label="Eyebrow Label" value={s.eyebrow} onChange={v => setSection(sec => sec ? { ...sec, eyebrow: v } : sec)} />
        <Field label="Title" value={s.title} onChange={v => setSection(sec => sec ? { ...sec, title: v } : sec)} />
        <AreaField label="Paragraph 1" value={s.paragraph_1} onChange={v => setSection(sec => sec ? { ...sec, paragraph_1: v } : sec)} />
        <AreaField label="Paragraph 2" value={s.paragraph_2} onChange={v => setSection(sec => sec ? { ...sec, paragraph_2: v } : sec)} />

        <div>
          <h2 className="font-display text-lg text-gold-400 mb-4">Images</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {imageFields.map(({ key, label, aspect }) => (
              <div key={key}>
                <label className="block text-xs uppercase tracking-wide text-ink-400 mb-2">{label}</label>
                {s[key as keyof HomeSection] ? (
                  <div className="relative rounded-lg overflow-hidden mb-2" style={{ aspectRatio: aspect.replace('/', ' / ') }}>
                    <img src={s[key as keyof HomeSection] as string} alt={label} className="w-full h-full object-cover" />
                    <button type="button" onClick={() => setSection(sec => sec ? { ...sec, [key]: '' } : sec)} className="absolute top-2 right-2 w-7 h-7 rounded-full bg-ink-950/80 flex items-center justify-center text-ink-100 hover:text-ember-400"><X size={14} /></button>
                  </div>
                ) : (
                  <div onClick={() => fileRefs.current[key]?.click()} className="border-2 border-dashed border-white/10 rounded-lg p-4 text-center cursor-pointer hover:border-gold-400/30 transition-colors" style={{ aspectRatio: aspect.replace('/', ' / ') }}>
                    <Upload size={20} className="text-ink-500 mx-auto" />
                  </div>
                )}
                <input ref={(el) => { fileRefs.current[key] = el; }} type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleUpload(f, key); }} />
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Button Text" value={s.button_text} onChange={v => setSection(sec => sec ? { ...sec, button_text: v } : sec)} />
          <Field label="Button Link" value={s.button_link} onChange={v => setSection(sec => sec ? { ...sec, button_link: v } : sec)} />
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button type="submit" disabled={saving} className="btn-primary disabled:opacity-50">
            {saving ? 'Saving...' : 'Save Section'}
          </button>
        </div>
      </form>
    </div>
  );
}

/* ========== Settings Panel ========== */

function SettingsPanel() {
  const [form, setForm] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    async function fetchSettings() {
      const { data } = await supabase.from('site_settings').select('*').eq('id', 'singleton').maybeSingle();
      setForm(data as SiteSettings | null);
      setLoading(false);
    }
    fetchSettings();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault(); setSaving(true); setError(null); setSaved(false);
    if (!form) return;
    const payload = { ...form, updated_at: new Date().toISOString() };
    const result = await supabase.from('site_settings').upsert(payload);
    setSaving(false);
    if (result.error) { setError(result.error.message); return; }
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  if (loading) return <p className="text-ink-400">Loading...</p>;

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-display text-2xl text-ink-50">Site Settings</h1>
        <p className="text-sm text-ink-400 mt-1">Update your contact info, footer text, and social media links. These appear across your website.</p>
      </div>

      {error && <div className="mb-4 px-4 py-3 rounded-lg bg-ember-500/10 border border-ember-500/30 text-ember-300 text-sm">{error}</div>}
      {saved && <div className="mb-4 px-4 py-3 rounded-lg bg-teal-500/10 border border-teal-500/30 text-teal-300 text-sm flex items-center gap-2"><Check size={16} /> Settings saved successfully!</div>}

      <form onSubmit={handleSubmit} className="glass-card p-6 md:p-8 space-y-6">
        <div>
          <h2 className="font-display text-lg text-gold-400 mb-4">Footer</h2>
          <div className="space-y-4">
            <Field label="Footer Tagline" value={form?.footer_tagline ?? ''} onChange={v => setForm(f => f ? { ...f, footer_tagline: v } : f)} />
            <AreaField label="Footer Description" value={form?.footer_description ?? ''} onChange={v => setForm(f => f ? { ...f, footer_description: v } : f)} />
          </div>
        </div>

        <div>
          <h2 className="font-display text-lg text-gold-400 mb-4">Contact Information</h2>
          <div className="space-y-4">
            <AreaField label="Studio Address" value={form?.contact_address ?? ''} onChange={v => setForm(f => f ? { ...f, contact_address: v } : f)} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Phone Number" value={form?.contact_phone ?? ''} onChange={v => setForm(f => f ? { ...f, contact_phone: v } : f)} />
              <Field label="Email Address" value={form?.contact_email ?? ''} onChange={v => setForm(f => f ? { ...f, contact_email: v } : f)} />
            </div>
          </div>
        </div>

        <div>
          <h2 className="font-display text-lg text-gold-400 mb-4">Social Media Links</h2>
          <div className="space-y-4">
            <Field label="Instagram URL" value={form?.social_instagram ?? ''} onChange={v => setForm(f => f ? { ...f, social_instagram: v } : f)} />
            <Field label="Facebook URL" value={form?.social_facebook ?? ''} onChange={v => setForm(f => f ? { ...f, social_facebook: v } : f)} />
            <Field label="YouTube URL" value={form?.social_youtube ?? ''} onChange={v => setForm(f => f ? { ...f, social_youtube: v } : f)} />
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button type="submit" disabled={saving} className="btn-primary disabled:opacity-50">
            {saving ? 'Saving...' : 'Save Settings'}
          </button>
        </div>
      </form>
    </div>
  );
}

/* ========== Shared Components ========== */

function Modal({ title, onClose, error, onSubmit, saving, submitLabel, children }: {
  title: string; onClose: () => void; error: string | null; onSubmit: (e: React.FormEvent) => void; saving: boolean; submitLabel: string; children: ReactNode;
}) {
  return (
    <div className="fixed inset-0 z-50 bg-ink-950/80 backdrop-blur-sm flex items-start justify-center overflow-y-auto p-4 py-8">
      <div className="glass-card w-full max-w-2xl p-6 md:p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl text-ink-50">{title}</h2>
          <button onClick={onClose} className="text-ink-400 hover:text-ink-100 transition-colors"><X size={22} /></button>
        </div>
        {error && <div className="mb-4 px-4 py-3 rounded-lg bg-ember-500/10 border border-ember-500/30 text-ember-300 text-sm">{error}</div>}
        <form onSubmit={onSubmit} className="space-y-4">
          {children}
          <div className="flex items-center gap-3 pt-2">
            <button type="submit" disabled={saving} className="btn-primary disabled:opacity-50">{saving ? 'Saving...' : submitLabel}</button>
            <button type="button" onClick={onClose} className="btn-ghost text-ink-300">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

function ImageUpload({ label, image, uploading, fileRef, onUpload, onUrlChange, onClear, aspect }: {
  label: string; image: string; uploading: boolean; fileRef: React.RefObject<HTMLInputElement>;
  onUpload: (file: File) => void; onUrlChange: (v: string) => void; onClear: () => void; aspect: string;
}) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-wide text-ink-400 mb-2">{label}</label>
      {image ? (
        <div className="relative rounded-lg overflow-hidden mb-2" style={{ aspectRatio: aspect.replace('/', ' / ') }}>
          <img src={image} alt="Preview" className="w-full h-full object-cover" />
          <button type="button" onClick={onClear} className="absolute top-2 right-2 w-8 h-8 rounded-full bg-ink-950/80 flex items-center justify-center text-ink-100 hover:text-ember-400"><X size={16} /></button>
        </div>
      ) : (
        <div onClick={() => fileRef.current?.click()} className="border-2 border-dashed border-white/10 rounded-lg p-8 text-center cursor-pointer hover:border-gold-400/30 transition-colors">
          <Upload size={28} className="text-ink-500 mx-auto mb-2" />
          <p className="text-sm text-ink-400">{uploading ? 'Uploading...' : 'Click to upload from your computer'}</p>
          <p className="text-xs text-ink-600 mt-1">PNG, JPG, WEBP</p>
        </div>
      )}
      <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) onUpload(f); }} />
      <input type="url" value={image} onChange={(e) => onUrlChange(e.target.value)} className="w-full mt-2 bg-ink-950/50 border border-white/10 rounded-lg px-3 py-2 text-ink-100 text-xs focus:border-gold-400/50 focus:outline-none" placeholder="Or paste an image URL" />
    </div>
  );
}

function Field({ label, value, onChange, required }: { label: string; value: string; onChange: (v: string) => void; required?: boolean }) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-wide text-ink-400 mb-2">{label}{required && ' *'}</label>
      <input type="text" required={required} value={value} onChange={(e) => onChange(e.target.value)} className="w-full bg-ink-950/50 border border-white/10 rounded-lg px-3 py-2.5 text-ink-100 text-sm focus:border-gold-400/50 focus:outline-none transition-colors" />
    </div>
  );
}

function AreaField({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-wide text-ink-400 mb-2">{label}</label>
      <textarea rows={3} value={value} onChange={(e) => onChange(e.target.value)} className="w-full bg-ink-950/50 border border-white/10 rounded-lg px-3 py-2.5 text-ink-100 text-sm focus:border-gold-400/50 focus:outline-none resize-y transition-colors" />
    </div>
  );
}

function SelectField({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: string[] }) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-wide text-ink-400 mb-2">{label}</label>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="w-full bg-ink-950/50 border border-white/10 rounded-lg px-3 py-2.5 text-ink-100 text-sm focus:border-gold-400/50 focus:outline-none transition-colors">
        {options.map(o => <option key={o} value={o} className="bg-ink-900">{o}</option>)}
      </select>
    </div>
  );
}
