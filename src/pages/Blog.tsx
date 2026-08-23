import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageHeader, { CTASection } from '@/components/PageHeader';
import BlogCard from '@/components/BlogCard';
import { useBlogPosts } from '@/lib/hooks';

export default function Blog() {
  const { posts, loading } = useBlogPosts();
  const [featured, ...rest] = posts;

  return (
    <>
      <PageHeader
        title="Studio Journal"
        subtitle="Stories, craft notes, and philosophy from the artisans behind Karen Mixed Arts."
        image="https://images.pexels.com/photos/7780123/pexels-photo-7780123.jpeg?auto=compress&cs=tinysrgb&w=1920"
        breadcrumb="Blog"
      />

      {/* Featured post */}
      <section className="py-24 bg-ink-950">
        <div className="container-lux">
          {loading ? (
            <div className="text-center py-20 text-ink-400">Loading articles...</div>
          ) : featured ? (
            <BlogCard post={featured} index={0} featured />
          ) : (
            <div className="text-center py-20 text-ink-400">No articles published yet.</div>
          )}
        </div>
      </section>

      {/* All posts */}
      <section className="py-24 bg-ink-900">
        <div className="container-lux">
          <div className="flex items-center justify-between mb-12">
            <h2 className="font-display text-3xl text-ink-50">All Articles</h2>
            <span className="text-sm text-ink-400">{posts.length} articles</span>
          </div>

          {loading ? (
            <div className="text-center py-20 text-ink-400">Loading...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {rest.map((post, i) => (
                <BlogCard key={post.id} post={post} index={i} />
              ))}
            </div>
          )}

          <div className="text-center mt-16">
            <Link to="/" className="btn-ghost text-gold-400">
              <ArrowRight size={18} className="rotate-180" /> Back to Home
            </Link>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
