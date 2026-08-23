import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useBlogPost, useBlogPosts } from '@/lib/hooks';
import { CTASection } from '@/components/PageHeader';

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const { post, loading } = useBlogPost(slug);
  const { posts } = useBlogPosts();

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-ink-950">
        <p className="text-ink-400">Loading article...</p>
      </div>
    );
  }

  if (!post) return <Navigate to="/blog" replace />;

  const related = posts.filter((p) => p.slug !== slug).slice(0, 2);

  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[420px] w-full overflow-hidden flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center animate-slow-zoom"
          style={{ backgroundImage: `url(${post.image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/60 to-ink-950/30" />
        <div className="relative z-10 container-lux pb-16">
          <nav className="flex items-center gap-2 text-xs text-ink-400 mb-4 animate-fade-down">
            <Link to="/" className="hover:text-gold-300 transition-colors">Home</Link>
            <span className="text-ink-600">/</span>
            <Link to="/blog" className="hover:text-gold-300 transition-colors">Blog</Link>
            <span className="text-ink-600">/</span>
            <span className="text-gold-400">{post.category}</span>
          </nav>
          <span className="eyebrow mb-4 block animate-fade-up">{post.category}</span>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-light text-ink-50 mb-6 max-w-4xl leading-tight animate-fade-up text-balance">
            {post.title}
          </h1>
          <div className="flex items-center gap-4 text-sm text-ink-300 animate-fade-up" style={{ animationDelay: '100ms' }}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-400 to-ember-500 flex items-center justify-center text-ink-950 font-display text-lg">
                {post.author.charAt(0)}
              </div>
              <div>
                <div className="text-ink-100">{post.author}</div>
                <div className="text-xs text-ink-400">{post.authorRole}</div>
              </div>
            </div>
            <span className="w-1 h-1 rounded-full bg-ink-500" />
            <span>{post.date}</span>
            <span className="w-1 h-1 rounded-full bg-ink-500" />
            <span>{post.readTime}</span>
          </div>
        </div>
      </section>

      {/* Article body */}
      <section className="py-24 bg-ink-950">
        <div className="container-lux">
          <div className="max-w-3xl mx-auto">
            <p className="text-xl text-ink-200 leading-relaxed font-display italic mb-12 border-l-2 border-gold-400/40 pl-6">
              {post.excerpt}
            </p>
            {post.content.map((paragraph, i) => (
              <p
                key={i}
                className="text-ink-300 text-lg leading-relaxed mb-6 animate-fade-up"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                {paragraph}
              </p>
            ))}

            {/* Share / back */}
            <div className="mt-12 pt-8 border-t border-white/[0.06] flex items-center justify-between">
              <Link to="/blog" className="btn-ghost text-gold-400">
                <ArrowLeft size={18} /> All articles
              </Link>
              <div className="flex items-center gap-2 text-sm text-ink-400">
                <span>Share:</span>
                {['Twitter', 'Facebook', 'Email'].map((s) => (
                  <button
                    key={s}
                    className="px-3 py-1.5 rounded-full border border-white/10 text-xs hover:border-gold-400/30 hover:text-gold-300 transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      <section className="py-20 bg-ink-900 border-t border-white/[0.06]">
        <div className="container-lux">
          <h2 className="font-display text-2xl text-ink-50 mb-8">Continue reading</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {related.map((p, i) => (
              <Link
                key={p.id}
                to={`/blog/${p.slug}`}
                className="group flex gap-5 bg-ink-950 rounded-2xl overflow-hidden border border-white/[0.04] hover:border-gold-400/30 transition-all duration-500 animate-fade-up"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className="w-32 h-32 shrink-0 overflow-hidden">
                  <img src={p.image} alt={p.title} loading="lazy" className="w-full h-full object-cover" />
                </div>
                <div className="py-4 pr-4 flex flex-col justify-center">
                  <span className="text-xs text-gold-400 tracking-wide uppercase mb-1">{p.category}</span>
                  <h3 className="font-display text-lg text-ink-50 group-hover:text-gold-300 transition-colors leading-snug mb-2">
                    {p.title}
                  </h3>
                  <span className="text-xs text-ink-500 flex items-center gap-1">
                    Read <ArrowRight size={12} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
