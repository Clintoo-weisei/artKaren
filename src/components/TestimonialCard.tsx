import { Star, Quote } from 'lucide-react';
import type { Testimonial } from '@/data/content';

export default function TestimonialCard({ testimonial, index = 0 }: { testimonial: Testimonial; index?: number }) {
  return (
    <figure
      className="glass-card p-8 flex flex-col animate-fade-up"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <Quote className="text-gold-400/40 mb-4" size={32} />
      <blockquote className="text-white leading-relaxed mb-6 flex-1">
        “{testimonial.quote}”
      </blockquote>
      <div className="flex items-center gap-1 mb-4">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} size={14} className="text-gold-400 fill-gold-400" />
        ))}
      </div>
      <figcaption className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-400 to-ember-500 flex items-center justify-center text-ink-950 font-display text-lg">
          {testimonial.name.charAt(0)}
        </div>
        <div>
          <div className="text-sm font-medium text-white">{testimonial.name}</div>
          <div className="text-xs text-ink-200">{testimonial.role}</div>
        </div>
      </figcaption>
    </figure>
  );
}
