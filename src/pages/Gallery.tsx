import { useState, useMemo, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, X, ChevronLeft, ChevronRight } from 'lucide-react';
import PageHeader, { CTASection } from '@/components/PageHeader';
import { useArtworks, useBlogPosts, useServices } from '@/lib/hooks';

type GalleryItem = {
  id: string;
  image: string;
  title: string;
  category: string;
  source: 'Artwork' | 'Blog' | 'Service';
  link: string;
};

export default function Gallery() {
  const { artworks } = useArtworks();
  const { posts } = useBlogPosts();
  const { services } = useServices();
  const [filter, setFilter] = useState('All');
  const [lightbox, setLightbox] = useState<number | null>(null);

  const items: GalleryItem[] = useMemo(() => {
    const artItems: GalleryItem[] = artworks.map((a) => ({
      id: `art-${a.id}`,
      image: a.image,
      title: a.title,
      category: a.category,
      source: 'Artwork',
      link: '/portfolio',
    }));
    const blogItems: GalleryItem[] = posts.map((p) => ({
      id: `blog-${p.id}`,
      image: p.image,
      title: p.title,
      category: p.category,
      source: 'Blog',
      link: `/blog/${p.slug}`,
    }));
    const serviceItems: GalleryItem[] = services.map((s) => ({
      id: `svc-${s.id}`,
      image: s.image,
      title: s.title,
      category: s.title,
      source: 'Service',
      link: `/services/${s.slug}`,
    }));
    return [...artItems, ...serviceItems, ...blogItems];
  }, [artworks, posts, services]);

  const categories = useMemo(() => {
    const cats = new Set(items.map((i) => i.source));
    return ['All', ...Array.from(cats)];
  }, [items]);

  const filtered = useMemo(() => {
    if (filter === 'All') return items;
    return items.filter((i) => i.source === filter);
  }, [filter, items]);

  const closeLightbox = useCallback(() => setLightbox(null), []);

  const nextImage = useCallback(() => {
    setLightbox((prev) => (prev === null ? prev : (prev + 1) % filtered.length));
  }, [filtered.length]);

  const prevImage = useCallback(() => {
    setLightbox((prev) => (prev === null ? prev : (prev - 1 + filtered.length) % filtered.length));
  }, [filtered.length]);

  useEffect(() => {
    if (lightbox === null) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [lightbox, closeLightbox, nextImage, prevImage]);

  return (
    <>
      <PageHeader
        title="Gallery"
        subtitle="Every image from our studio — artworks, services, and stories — gathered in one place."
        image="https://images.pexels.com/photos/31291737/pexels-photo-31291737.jpeg?auto=compress&cs=tinysrgb&w=1920"
        breadcrumb="Gallery"
      />

      <section className="py-24 bg-ink-950">
        <div className="container-lux">
          {/* Filters */}
          <div className="flex flex-wrap items-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium tracking-wide transition-all duration-300 ${
                  filter === cat
                    ? 'bg-gold-400 text-ink-950'
                    : 'bg-ink-900 text-ink-300 border border-white/[0.06] hover:border-gold-400/30 hover:text-gold-300'
                }`}
              >
                {cat}
              </button>
            ))}
            <span className="text-ink-500 text-sm ml-auto">{filtered.length} images</span>
          </div>

          {/* Masonry grid */}
          {filtered.length > 0 ? (
            <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
              {filtered.map((item, i) => (
                <button
                  key={item.id}
                  onClick={() => setLightbox(i)}
                  className="group relative w-full overflow-hidden rounded-2xl break-inside-avoid block animate-fade-up"
                  style={{ animationDelay: `${(i % 6) * 60}ms` }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/10 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 text-left translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-gold-400 font-medium block mb-1">
                      {item.source}
                    </span>
                    <h3 className="font-display text-xl text-ink-50 leading-tight">{item.title}</h3>
                  </div>
                  <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-ink-950/70 backdrop-blur-sm border border-white/10 flex items-center justify-center text-ink-100 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <ArrowLeft size={16} className="rotate-45" />
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 text-ink-400">No images yet.</div>
          )}

          <div className="mt-16 text-center">
            <Link to="/" className="btn-ghost text-gold-400">
              <ArrowLeft size={18} /> Back to Home
            </Link>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && filtered[lightbox] && (
        <div
          className="fixed inset-0 z-50 bg-ink-950/95 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 w-11 h-11 rounded-full border border-white/15 flex items-center justify-center text-ink-100 hover:text-gold-400 hover:border-gold-400/50 transition-all duration-300 z-10"
            aria-label="Close"
          >
            <X size={22} />
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); prevImage(); }}
            className="absolute left-4 md:left-8 w-12 h-12 rounded-full border border-white/15 flex items-center justify-center text-ink-100 hover:bg-gold-400 hover:text-ink-950 hover:border-gold-400 transition-all duration-300 z-10"
            aria-label="Previous"
          >
            <ChevronLeft size={22} />
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); nextImage(); }}
            className="absolute right-4 md:right-8 w-12 h-12 rounded-full border border-white/15 flex items-center justify-center text-ink-100 hover:bg-gold-400 hover:text-ink-950 hover:border-gold-400 transition-all duration-300 z-10"
            aria-label="Next"
          >
            <ChevronRight size={22} />
          </button>

          <div className="max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={filtered[lightbox].image}
              alt={filtered[lightbox].title}
              className="w-full max-h-[75vh] object-contain rounded-2xl"
            />
            <div className="mt-5 text-center">
              <span className="text-[10px] uppercase tracking-[0.25em] text-gold-400 font-medium">
                {filtered[lightbox].source}
              </span>
              <h3 className="font-display text-2xl text-ink-50 mt-1">{filtered[lightbox].title}</h3>
              <Link
                to={filtered[lightbox].link}
                onClick={closeLightbox}
                className="inline-flex items-center gap-2 mt-3 text-sm text-gold-400 hover:text-gold-300 transition-colors"
              >
                View full page <ArrowLeft size={14} className="rotate-180" />
              </Link>
            </div>
          </div>
        </div>
      )}

      <CTASection />
    </>
  );
}
