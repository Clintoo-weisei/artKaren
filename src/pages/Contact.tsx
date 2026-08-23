import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Check } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { useSiteSettings } from '@/lib/hooks';

export default function Contact() {
  const { settings } = useSiteSettings();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const address = settings?.contact_address ?? '14 Artisan Lane\nPortland, OR 97205';
  const phone = settings?.contact_phone ?? '(503) 555-0142';
  const email = settings?.contact_email ?? 'hello@karenmixedarts.studio';

  const contactInfo = [
    { icon: MapPin, label: 'Studio Address', value: address },
    { icon: Phone, label: 'Phone', value: phone },
    { icon: Mail, label: 'Email', value: email },
    { icon: Clock, label: 'Studio Hours', value: 'Tuesday – Saturday\n10am – 6pm' },
  ];

  return (
    <>
      <PageHeader
        title="Contact Us"
        subtitle="Have a question, a commission idea, or want to visit the studio? We'd love to hear from you."
        image="https://images.pexels.com/photos/19840855/pexels-photo-19840855.jpeg?auto=compress&cs=tinysrgb&w=1920"
        breadcrumb="Contact"
      />

      {/* Contact info cards */}
      <section className="py-24 bg-ink-950">
        <div className="container-lux">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((info, i) => (
              <div
                key={i}
                className="glass-card p-8 text-center animate-fade-up"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className="w-12 h-12 rounded-full bg-gold-400/10 border border-gold-400/30 flex items-center justify-center text-gold-400 mx-auto mb-4">
                  <info.icon size={20} />
                </div>
                <h3 className="text-sm uppercase tracking-wide text-ink-400 mb-2">{info.label}</h3>
                <p className="text-ink-100 whitespace-pre-line text-sm leading-relaxed">{info.value}</p>
              </div>
            ))}
          </div>

          {/* Form + Map */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form */}
            <div className="glass-card p-8">
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16 animate-scale-in">
                  <div className="w-16 h-16 rounded-full bg-gold-400/10 border border-gold-400/30 flex items-center justify-center text-gold-400 mb-5">
                    <Check size={32} />
                  </div>
                  <h3 className="font-display text-2xl text-ink-50 mb-3">Message sent!</h3>
                  <p className="text-ink-400 max-w-sm mb-6">
                    Thank you for reaching out, {form.name || 'friend'}. We'll get back to you within 48 hours.
                  </p>
                  <button onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }); }} className="btn-outline">
                    Send another message
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="font-display text-3xl text-ink-50 mb-2">Send a message</h2>
                  <p className="text-ink-400 text-sm mb-8">We typically respond within 48 hours.</p>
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
                      <label className="block text-xs uppercase tracking-wide text-ink-400 mb-2">Subject</label>
                      <input
                        type="text"
                        required
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        className="w-full bg-ink-950/50 border border-white/10 rounded-lg px-4 py-3 text-ink-100 text-sm focus:border-gold-400/50 focus:outline-none transition-colors"
                        placeholder="What's this about?"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wide text-ink-400 mb-2">Message</label>
                      <textarea
                        rows={5}
                        required
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="w-full bg-ink-950/50 border border-white/10 rounded-lg px-4 py-3 text-ink-100 text-sm focus:border-gold-400/50 focus:outline-none transition-colors resize-none"
                        placeholder="Tell us more..."
                      />
                    </div>
                    <button type="submit" className="btn-primary w-full">
                      Send Message <Send size={18} />
                    </button>
                  </form>
                </>
              )}
            </div>

            {/* Map placeholder + FAQ */}
            <div className="space-y-6">
              {/* Map */}
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/[0.06]">
                <div className="absolute inset-0 bg-gradient-to-br from-ink-900 to-ink-950 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="text-gold-400/60 mx-auto mb-3" size={48} />
                    <p className="text-ink-300 font-display text-lg">{address.split('\n')[0]}</p>
                    <p className="text-ink-500 text-sm">{address.split('\n')[1] ?? ''}</p>
                  </div>
                </div>
                {/* Decorative grid lines */}
                <div className="absolute inset-0 opacity-10" style={{
                  backgroundImage: 'linear-gradient(rgba(201,143,58,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(201,143,58,0.3) 1px, transparent 1px)',
                  backgroundSize: '40px 40px',
                }} />
              </div>

              {/* FAQ */}
              <div className="glass-card p-8">
                <h3 className="font-display text-xl text-ink-50 mb-5">Frequently Asked</h3>
                <div className="space-y-4">
                  {[
                    { q: 'Do you ship internationally?', a: 'Yes, we ship our smaller pieces worldwide. Large installations are delivered and installed by our team within the continental US.' },
                    { q: 'How long does a commission take?', a: 'Most commissions take 8–16 weeks from design approval to delivery, depending on complexity and scale.' },
                    { q: 'Can I visit the studio?', a: 'Absolutely. Visits are by appointment, Tuesday through Saturday. Use the form above or call us to schedule.' },
                  ].map((faq, i) => (
                    <div key={i} className="border-b border-white/[0.06] pb-4 last:border-0 last:pb-0">
                      <h4 className="text-sm font-medium text-ink-100 mb-1">{faq.q}</h4>
                      <p className="text-sm text-ink-400 leading-relaxed">{faq.a}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
