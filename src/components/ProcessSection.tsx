import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function ProcessSection() {
  const steps = [
    { num: '01', title: 'Consultation', description: 'We begin with a conversation about your space, vision, and the role light will play. Every commission starts with understanding.' },
    { num: '02', title: 'Design', description: 'Our artists create full-scale drawings, color samples, and material palettes. We refine until the design feels right.' },
    { num: '03', title: 'Craft', description: 'Master artisans cut, blow, shape, and lead each piece by hand. This is where the design becomes glass.' },
    { num: '04', title: 'Install', description: 'We deliver and install with care, ensuring every piece is perfectly placed and protected for generations.' },
  ];

  return (
    <section className="py-24 bg-ink-950">
      <div className="container-lux">
        <div className="max-w-3xl mb-16">
          <span className="eyebrow mb-4 block">
            <span className="w-8 h-px bg-gold-400 inline-block mr-2" />
            Our Process
          </span>
          <h2 className="section-title text-white mb-6">From concept to installation</h2>
          <p className="text-ink-100 text-lg leading-relaxed">
            Every piece we create follows a time-honored process — one that balances artistic vision with technical precision.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.06] rounded-2xl overflow-hidden">
          {steps.map((step, i) => (
            <div
              key={i}
              className="bg-ink-900 p-8 group hover:bg-ink-800 transition-colors duration-500 animate-fade-up"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="font-display text-5xl text-gold-400/30 mb-6 group-hover:text-gold-400/60 transition-colors duration-500">
                {step.num}
              </div>
              <h3 className="font-display text-2xl text-white mb-3">{step.title}</h3>
              <p className="text-sm text-ink-200 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/custom-designs" className="btn-outline">
            Learn about custom designs <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
