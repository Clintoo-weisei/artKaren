import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { Artwork } from '@/data/content';

type Props = {
  artwork: Artwork;
  index?: number;
};

export default function ArtworkCard({ artwork, index = 0 }: Props) {
  const statusBadge = {
    available: 'bg-teal-500/20 text-teal-300 border-teal-500/30',
    sold: 'bg-ember-500/20 text-ember-300 border-ember-500/30',
    commission: 'bg-gold-500/20 text-gold-300 border-gold-500/30',
  };

  return (
    <article
      className="group relative overflow-hidden rounded-2xl bg-ink-900 animate-fade-up"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={artwork.image}
          alt={artwork.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/20 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />
        <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-medium tracking-wide border backdrop-blur-sm capitalize ${statusBadge[artwork.status]}`}>
          {artwork.status}
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <span className="eyebrow text-gold-400 text-[10px] mb-2 block">{artwork.category}</span>
          <h3 className="font-display text-2xl text-white mb-1 drop-shadow-sm">{artwork.title}</h3>
          <p className="text-sm text-ink-100 line-clamp-2 mb-3">{artwork.description}</p>
          <div className="flex items-center justify-between">
            <div className="text-xs text-ink-400">
              {artwork.year} · {artwork.dimensions}
            </div>
            {artwork.price && (
              <div className="text-gold-400 font-medium text-sm">{artwork.price}</div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function ArtworkCardWide({ artwork, index = 0 }: Props) {
  return (
    <Link
      to="/portfolio"
      className="group relative overflow-hidden rounded-2xl bg-ink-900 block animate-fade-up"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="relative aspect-[3/2] overflow-hidden">
        <img
          src={artwork.image}
          alt={artwork.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 flex items-end justify-between">
          <div>
            <span className="eyebrow text-gold-400 text-[10px] mb-1 block">{artwork.category}</span>
            <h3 className="font-display text-2xl text-white drop-shadow-sm">{artwork.title}</h3>
          </div>
          <span className="w-10 h-10 rounded-full bg-gold-400 text-ink-950 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-0 translate-x-4">
            <ArrowRight size={18} />
          </span>
        </div>
      </div>
    </Link>
  );
}
