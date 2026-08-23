import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import PageHeader, { CTASection } from '@/components/PageHeader';
import ArtworkCard from '@/components/ArtworkCard';
import { portfolioCategories } from '@/data/content';
import { useArtworks } from '@/lib/hooks';

export default function Portfolio() {
  const [category, setCategory] = useState('All');
  const { artworks, loading } = useArtworks();

  const filtered = useMemo(() => {
    if (category === 'All') return artworks;
    return artworks.filter((a) => a.category === category);
  }, [category, artworks]);

  return (
    <>
      <PageHeader
        title="Portfolio"
        subtitle="A curated selection of our work — stained glass, sculpture, lighting, and tableware crafted over the years."
        image="https://images.pexels.com/photos/3026207/pexels-photo-3026207.jpeg?auto=compress&cs=tinysrgb&w=1920"
        breadcrumb="Portfolio"
      />

      {/* Filter + Grid */}
      <section className="py-24 bg-ink-950">
        <div className="container-lux">
          {/* Filters */}
          <div className="flex flex-wrap items-center gap-3 mb-12">
            {portfolioCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium tracking-wide transition-all duration-300 ${
                  category === cat
                    ? 'bg-gold-400 text-ink-950'
                    : 'bg-ink-900 text-ink-300 border border-white/[0.06] hover:border-gold-400/30 hover:text-gold-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          {loading ? (
            <div className="text-center py-20 text-ink-400">Loading artworks...</div>
          ) : filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((artwork, i) => (
                <ArtworkCard key={artwork.id} artwork={artwork} index={i} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 text-ink-400">
              No pieces in this category yet.
            </div>
          )}

          {/* Back link */}
          <div className="mt-16 text-center">
            <Link to="/" className="btn-ghost text-gold-400">
              <ArrowLeft size={18} /> Back to Home
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
