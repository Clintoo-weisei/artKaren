import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Palette, Ruler, Calendar, Heart } from 'lucide-react';
import PageHeader, { CTASection } from '@/components/PageHeader';
import { artworks } from '@/data/content';

export default function CustomDesigns() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    projectType: 'Stained Glass',
    budget: '$1,000 - $5,000',
    timeline: '3-6 months',
    description: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inspiration = artworks.filter((a) => a.status === 'commission' || a.status === 'available').slice(0, 4);

  const steps = [
    { icon: Palette, title: 'Share Your Vision', text: 'Tell us about your space, style, and the feeling you want the piece to evoke. Reference images welcome.' },
    { icon: Ruler, title: 'Design & Quote', text: 'We create concept sketches, color samples, and a detailed quote within two weeks of consultation.' },
    { icon: Calendar, title: 'Crafting Timeline', text: 'Most commissions take 8–16 weeks depending on complexity. We keep you updated throughout.' },
    { icon: Heart, title: 'Delivery & Install', text: 'We deliver and professionally install your piece, with a certificate of authenticity.' },
  ];

  const projectTypes = ['Stained Glass', 'Glass Sculpture', 'Custom Lighting', 'Tableware Set', 'Restoration', 'Other'];
  const budgets = ['Under $1,000', '$1,000 - $5,000', '$5,000 - $15,000', '$15,000+', 'Not sure yet'];
  const timelines = ['1-3 months', '3-6 months', '6-12 months', 'Flexible'];

  return (
    <>
      <PageHeader
        title="Custom Designs"
        subtitle="Commission a one-of-a-kind piece crafted exclusively for your space. From first sketch to final installation, we guide you through every step."
        image="https://images.pexels.com/photos/20590888/pexels-photo-20590888.jpeg?auto=compress&cs=tinysrgb&w=1920"
        breadcrumb="Custom Designs"
      />

      {/* How it works */}
      <section className="py-24 bg-ink-950">
        <div className="container-lux">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="eyebrow justify-center mb-4 inline-flex">
              <span className="w-8 h-px bg-gold-400 inline-block mr-2" />
              How Commissions Work
              <span className="w-8 h-px bg-gold-400 inline-block ml-2" />
            </span>
            <h2 className="section-title text-ink-50 text-balance">A collaborative journey</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <div
                key={i}
                className="glass-card p-8 text-center animate-fade-up"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="w-14 h-14 rounded-full bg-gold-400/10 border border-gold-400/30 flex items-center justify-center text-gold-400 mx-auto mb-5">
                  <step.icon size={24} />
                </div>
                <div className="font-display text-3xl text-gold-400/30 mb-3">{String(i + 1).padStart(2, '0')}</div>
                <h3 className="font-display text-xl text-ink-50 mb-3">{step.title}</h3>
                <p className="text-sm text-ink-400 leading-relaxed">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commission form */}
      <section className="py-24 bg-ink-900">
        <div className="container-lux">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left: info */}
            <div>
              <span className="eyebrow mb-4 block">
                <span className="w-8 h-px bg-gold-400 inline-block mr-2" />
                Start Your Commission
              </span>
              <h2 className="section-title text-ink-50 mb-6 text-balance">
                Let's design something extraordinary
              </h2>
              <p className="text-ink-300 text-lg leading-relaxed mb-8">
                Share your vision below and our design team will reach out within 48 hours to schedule a consultation. There's no obligation — just a conversation about what's possible.
              </p>

              <div className="space-y-5">
                {[
                  'Free initial consultation',
                  'Concept sketches within 2 weeks',
                  'Transparent pricing & timeline',
                  'Lifetime craftsmanship guarantee',
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-ink-200">
                    <span className="w-6 h-6 rounded-full bg-gold-400/10 border border-gold-400/30 flex items-center justify-center shrink-0">
                      <Check size={14} className="text-gold-400" />
                    </span>
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Right: form */}
            <div className="glass-card p-8">
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 animate-scale-in">
                  <div className="w-16 h-16 rounded-full bg-gold-400/10 border border-gold-400/30 flex items-center justify-center text-gold-400 mb-5">
                    <Check size={32} />
                  </div>
                  <h3 className="font-display text-2xl text-ink-50 mb-3">Thank you, {form.name || 'friend'}!</h3>
                  <p className="text-ink-400 max-w-sm mb-6">
                    Your commission request has been received. Our design team will reach out to you at {form.email || 'your email'} within 48 hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="btn-outline"
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wide text-ink-400 mb-2">Name</label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full bg-ink-950/50 border border-white/10 rounded-lg px-4 py-3 text-ink-100 text-sm focus:border-gold-400/50 focus:outline-none transition-colors"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wide text-ink-400 mb-2">Email</label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full bg-ink-950/50 border border-white/10 rounded-lg px-4 py-3 text-ink-100 text-sm focus:border-gold-400/50 focus:outline-none transition-colors"
                        placeholder="you@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wide text-ink-400 mb-2">Project Type</label>
                    <select
                      value={form.projectType}
                      onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                      className="w-full bg-ink-950/50 border border-white/10 rounded-lg px-4 py-3 text-ink-100 text-sm focus:border-gold-400/50 focus:outline-none transition-colors"
                    >
                      {projectTypes.map((t) => (
                        <option key={t} value={t} className="bg-ink-900">{t}</option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wide text-ink-400 mb-2">Budget Range</label>
                      <select
                        value={form.budget}
                        onChange={(e) => setForm({ ...form, budget: e.target.value })}
                        className="w-full bg-ink-950/50 border border-white/10 rounded-lg px-4 py-3 text-ink-100 text-sm focus:border-gold-400/50 focus:outline-none transition-colors"
                      >
                        {budgets.map((b) => (
                          <option key={b} value={b} className="bg-ink-900">{b}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wide text-ink-400 mb-2">Timeline</label>
                      <select
                        value={form.timeline}
                        onChange={(e) => setForm({ ...form, timeline: e.target.value })}
                        className="w-full bg-ink-950/50 border border-white/10 rounded-lg px-4 py-3 text-ink-100 text-sm focus:border-gold-400/50 focus:outline-none transition-colors"
                      >
                        {timelines.map((t) => (
                          <option key={t} value={t} className="bg-ink-900">{t}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wide text-ink-400 mb-2">Tell us about your vision</label>
                    <textarea
                      rows={4}
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                      className="w-full bg-ink-950/50 border border-white/10 rounded-lg px-4 py-3 text-ink-100 text-sm focus:border-gold-400/50 focus:outline-none transition-colors resize-none"
                      placeholder="Describe your space, the style you envision, any colors or themes..."
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full">
                    Submit Commission Request <ArrowRight size={18} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Inspiration */}
      <section className="py-24 bg-ink-950">
        <div className="container-lux">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="eyebrow justify-center mb-4 inline-flex">
              <span className="w-8 h-px bg-gold-400 inline-block mr-2" />
              Need Inspiration?
              <span className="w-8 h-px bg-gold-400 inline-block ml-2" />
            </span>
            <h2 className="section-title text-ink-50 text-balance">Past commissions</h2>
            <p className="text-ink-300 mt-4">A selection of pieces we've created for clients.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {inspiration.map((artwork, i) => (
              <Link
                key={artwork.id}
                to="/portfolio"
                className="group relative aspect-[3/4] rounded-2xl overflow-hidden block animate-fade-up"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <img
                  src={artwork.image}
                  alt={artwork.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-transparent" />
                <div className="absolute bottom-0 p-5">
                  <span className="text-xs text-gold-400 tracking-wide uppercase">{artwork.category}</span>
                  <h3 className="font-display text-lg text-ink-50 mt-1">{artwork.title}</h3>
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
