import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

type Props = {
  title: string;
  subtitle: string;
  image: string;
  breadcrumb: string;
};

export default function PageHeader({ title, subtitle, image, breadcrumb }: Props) {
  return (
    <section className="relative h-[55vh] min-h-[400px] w-full overflow-hidden flex items-end">
      <div
        className="absolute inset-0 bg-cover bg-center animate-slow-zoom"
        style={{ backgroundImage: `url(${image})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/60 to-ink-950/40" />
      <div className="relative z-10 container-lux pb-16">
        <nav className="flex items-center gap-2 text-xs text-ink-400 mb-4 animate-fade-down">
          <Link to="/" className="hover:text-gold-300 transition-colors">Home</Link>
          <span className="text-ink-600">/</span>
          <span className="text-gold-400">{breadcrumb}</span>
        </nav>
        <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-light text-white leading-tight mb-4 animate-fade-up text-balance drop-shadow-lg">
          {title}
        </h1>
        <p className="text-lg text-ink-100 max-w-2xl animate-fade-up" style={{ animationDelay: '100ms' }}>
          {subtitle}
        </p>
      </div>
    </section>
  );
}

export function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-ink-900 via-ink-950 to-ink-900" />
      <div
        className="absolute inset-0 opacity-20 bg-cover bg-center"
        style={{ backgroundImage: 'url(https://images.pexels.com/photos/942322/pexels-photo-942322.jpeg?auto=compress&cs=tinysrgb&w=1920)' }}
      />
      <div className="absolute inset-0 bg-ink-950/70" />
      <div className="relative z-10 container-lux text-center">
        <span className="eyebrow justify-center mb-4 inline-flex">
          <span className="w-8 h-px bg-gold-400 inline-block mr-2" />
          Let's Create Together
          <span className="w-8 h-px bg-gold-400 inline-block ml-2" />
        </span>
        <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6 text-balance drop-shadow-sm">
          Have a vision in mind?
        </h2>
        <p className="text-ink-100 text-lg max-w-xl mx-auto mb-8">
          From a single recycled glass panel to a full architectural installation, we bring your vision to life in reclaimed glass and light.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link to="/contact" className="btn-primary">
            Start a Commission <ArrowRight size={18} />
          </Link>
          <Link to="/portfolio" className="btn-outline">
            View Portfolio
          </Link>
        </div>
      </div>
    </section>
  );
}
