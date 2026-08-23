import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { useServices } from '@/lib/hooks';
import { CTASection } from '@/components/PageHeader';

export default function ServiceDetail() {
  const { id } = useParams<{ id: string }>();
  const { services, loading } = useServices();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-ink-950">
        <p className="text-ink-400">Loading...</p>
      </div>
    );
  }

  const service = services.find((s) => s.slug === id || s.id === id);

  if (!service) return <Navigate to="/services" replace />;

  const currentIndex = services.findIndex((s) => s.slug === id || s.id === id);
  const nextService = services[(currentIndex + 1) % services.length];

  return (
    <>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[420px] w-full overflow-hidden flex items-end">
        <div
          className="absolute inset-0 bg-cover bg-center animate-slow-zoom"
          style={{ backgroundImage: `url(${service.image})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/60 to-ink-950/30" />
        <div className="relative z-10 container-lux pb-16">
          <nav className="flex items-center gap-2 text-xs text-ink-400 mb-4 animate-fade-down">
            <Link to="/" className="hover:text-gold-300 transition-colors">Home</Link>
            <span className="text-ink-600">/</span>
            <Link to="/services" className="hover:text-gold-300 transition-colors">Services</Link>
            <span className="text-ink-600">/</span>
            <span className="text-gold-400">{service.title}</span>
          </nav>
          <h1 className="font-display text-5xl md:text-6xl font-light text-ink-50 mb-4 animate-fade-up text-balance">
            {service.title}
          </h1>
          <p className="text-lg text-ink-300 max-w-2xl animate-fade-up" style={{ animationDelay: '100ms' }}>
            {service.shortDescription}
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="py-24 bg-ink-950">
        <div className="container-lux">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <span className="eyebrow mb-4 block">
                <span className="w-8 h-px bg-gold-400 inline-block mr-2" />
                Overview
              </span>
              <h2 className="font-display text-3xl md:text-4xl text-ink-50 mb-6">
                The craft behind {service.title.toLowerCase()}
              </h2>
              <p className="text-ink-300 text-lg leading-relaxed mb-8">
                {service.description}
              </p>

              {/* Process */}
              <h3 className="font-display text-2xl text-ink-50 mb-6">Our Process</h3>
              <div className="space-y-6">
                {service.process.map((step, i) => (
                  <div key={i} className="flex gap-5 animate-fade-up" style={{ animationDelay: `${i * 80}ms` }}>
                    <div className="shrink-0">
                      <div className="w-12 h-12 rounded-full border border-gold-400/30 flex items-center justify-center text-gold-400 font-display text-lg">
                        {i + 1}
                      </div>
                    </div>
                    <div className="pt-1">
                      <h4 className="font-display text-xl text-ink-50 mb-1">{step.step}</h4>
                      <p className="text-ink-400 leading-relaxed">{step.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Features sidebar */}
            <aside className="lg:col-span-1">
              <div className="glass-card p-8 sticky top-28">
                <h3 className="font-display text-xl text-ink-50 mb-5">What's Included</h3>
                <ul className="space-y-4">
                  {service.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm text-ink-200">
                      <span className="w-5 h-5 rounded-full bg-gold-400/10 border border-gold-400/30 flex items-center justify-center shrink-0 mt-0.5">
                        <Check size={12} className="text-gold-400" />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="btn-primary w-full mt-8">
                  Commission this service
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Next service */}
      <section className="py-20 bg-ink-900 border-t border-white/[0.06]">
        <div className="container-lux">
          <Link
            to={`/services/${nextService.slug}`}
            className="group flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
          >
            <div>
              <span className="eyebrow mb-3 block">Next Service</span>
              <h3 className="font-display text-3xl md:text-4xl text-ink-50 group-hover:text-gold-300 transition-colors duration-300">
                {nextService.title}
              </h3>
            </div>
            <span className="w-14 h-14 rounded-full border border-gold-400/30 flex items-center justify-center text-gold-400 group-hover:bg-gold-400 group-hover:text-ink-950 transition-all duration-300">
              <ArrowRight size={22} />
            </span>
          </Link>
        </div>
      </section>

      <CTASection />
    </>
  );
}
