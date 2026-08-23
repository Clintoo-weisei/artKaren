import { Link } from 'react-router-dom';
import { ArrowRight, type LucideIcon } from 'lucide-react';
import type { Service } from '@/data/content';

const iconMap: Record<string, LucideIcon> = {};

export default function ServiceCard({ service, index = 0 }: { service: Service; index?: number }) {
  return (
    <article
      className="group relative overflow-hidden rounded-2xl bg-ink-900 border border-white/[0.04] hover:border-gold-400/30 transition-all duration-500 animate-fade-up"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={service.image}
          alt={service.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent" />
        <div className="absolute top-4 left-4 w-11 h-11 rounded-full bg-ink-950/70 backdrop-blur-sm border border-gold-400/30 flex items-center justify-center text-gold-400">
          <span className="font-display text-lg">{index + 1}</span>
        </div>
      </div>
      <div className="p-6">
        <h3 className="font-display text-2xl text-white mb-2 group-hover:text-gold-300 transition-colors duration-300">
          {service.title}
        </h3>
        <p className="text-sm text-ink-200 leading-relaxed mb-5">{service.shortDescription}</p>
        <Link
          to={`/services/${service.slug}`}
          className="inline-flex items-center gap-2 text-sm text-gold-400 hover:text-gold-300 transition-colors group/link"
        >
          Explore service
          <ArrowRight size={15} className="group-hover/link:translate-x-1 transition-transform" />
        </Link>
      </div>
    </article>
  );
}

export { iconMap };
