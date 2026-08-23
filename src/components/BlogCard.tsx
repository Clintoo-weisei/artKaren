import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { BlogPost } from '@/data/content';

export default function BlogCard({ post, index = 0, featured = false }: { post: BlogPost; index?: number; featured?: boolean }) {
  if (featured) {
    return (
      <Link
        to={`/blog/${post.slug}`}
        className="group relative overflow-hidden rounded-2xl block animate-fade-up"
        style={{ animationDelay: `${index * 80}ms` }}
      >
        <div className="relative aspect-[16/10] overflow-hidden">
          <img
            src={post.image}
            alt={post.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <span className="eyebrow text-gold-400 text-[10px] mb-3 block">{post.category}</span>
          <h3 className="font-display text-3xl md:text-4xl text-white mb-3 leading-tight group-hover:text-gold-200 transition-colors duration-300 drop-shadow-sm">
            {post.title}
          </h3>
          <p className="text-ink-100 max-w-xl mb-4">{post.excerpt}</p>
          <div className="flex items-center gap-4 text-xs text-ink-400">
            <span>{post.author}</span>
            <span className="w-1 h-1 rounded-full bg-ink-500" />
            <span>{post.date}</span>
            <span className="w-1 h-1 rounded-full bg-ink-500" />
            <span>{post.readTime}</span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group flex flex-col bg-ink-900 rounded-2xl overflow-hidden border border-white/[0.04] hover:border-gold-400/30 transition-all duration-500 animate-fade-up"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-ink-950/80 backdrop-blur-sm text-xs text-gold-300 tracking-wide border border-gold-400/20">
          {post.category}
        </div>
      </div>
      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-display text-xl text-white mb-2 leading-snug group-hover:text-gold-300 transition-colors duration-300">
          {post.title}
        </h3>
        <p className="text-sm text-ink-200 leading-relaxed mb-4 line-clamp-2">{post.excerpt}</p>
        <div className="mt-auto flex items-center justify-between text-xs text-ink-500">
          <span>{post.date}</span>
          <span className="flex items-center gap-1 text-gold-400 group-hover:gap-2 transition-all duration-300">
            Read <ArrowRight size={14} />
          </span>
        </div>
      </div>
    </Link>
  );
}
