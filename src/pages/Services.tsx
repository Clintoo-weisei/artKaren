import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import PageHeader, { CTASection } from '@/components/PageHeader';
import ServiceCard from '@/components/ServiceCard';
import { useServices } from '@/lib/hooks';

export default function Services() {
  const { services, loading } = useServices();

  return (
    <>
      <PageHeader
        title="Our Services"
        subtitle="From stained glass windows to hand-blown sculpture, custom lighting to restoration — explore the full range of our craft."
        image="https://images.pexels.com/photos/220990/pexels-photo-220990.jpeg?auto=compress&cs=tinysrgb&w=1920"
        breadcrumb="Services"
      />

      {/* Services grid */}
      <section className="py-24 bg-ink-950">
        <div className="container-lux">
          {loading ? (
            <p className="text-ink-400 text-center">Loading services...</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service, i) => (
                <ServiceCard key={service.id} service={service} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Detailed services */}
      <section className="py-24 bg-ink-900">
        <div className="container-lux space-y-24">
          {services.map((service, i) => (
            <div
              key={service.id}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                i % 2 === 1 ? 'lg:[direction:rtl]' : ''
              }`}
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden [direction:ltr]">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="[direction:ltr]">
                <span className="font-display text-6xl text-gold-400/20 block mb-2">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display text-3xl md:text-4xl text-ink-50 mb-4">{service.title}</h3>
                <p className="text-ink-300 leading-relaxed mb-6">{service.description}</p>
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm text-ink-200">
                      <span className="w-5 h-5 rounded-full bg-gold-400/10 border border-gold-400/30 flex items-center justify-center shrink-0">
                        <Check size={12} className="text-gold-400" />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link to={`/services/${service.slug}`} className="btn-outline">
                  Learn more <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTASection />
    </>
  );
}
