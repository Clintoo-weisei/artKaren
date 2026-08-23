import { Link } from 'react-router-dom';
import { ArrowRight, Award, Users, Sparkles } from 'lucide-react';
import PageHeader, { CTASection } from '@/components/PageHeader';
import { useStudioStats, useSiteSettings } from '@/lib/hooks';

export default function About() {
  const { stats: studioStats } = useStudioStats();
  const { settings } = useSiteSettings();
  const contactAddress = settings?.contact_address ?? '14 Artisan Lane, Portland, OR 97205';
  const contactPhone = settings?.contact_phone ?? '(503) 555-0142';
  const contactEmail = settings?.contact_email ?? 'hello@karenmixedarts.studio';
  const team = [
    {
      name: 'Elena Vasquez',
      role: 'Master Artisan & Founder',
      bio: 'Karen founded Karen Mixed Arts in 2000 after training in traditional stained glass at the Centro Vetrate Artistiche in Florence. Her work bridges classical technique and contemporary design.',
      image: 'https://images.pexels.com/photos/38037230/pexels-photo-38037230.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      name: 'Marco Bianchi',
      role: 'Hot Shop Director',
      bio: 'A third-generation glassblower from Murano, Marco brings 30 years of furnace experience to the studio. He oversees all blown and sculptural work.',
      image: 'https://images.pexels.com/photos/7519287/pexels-photo-7519287.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      name: 'Sofia Romano',
      role: 'Design Lead',
      bio: 'Sofia leads our design team, translating client visions into technical drawings and color studies. She trained at the Royal College of Art in London.',
      image: 'https://images.pexels.com/photos/7221108/pexels-photo-7221108.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
    {
      name: 'James Chen',
      role: 'Restoration Specialist',
      bio: 'James is our resident historian and restoration expert, with a master’s in conservation from NYU. He has restored windows dating back to the 1800s.',
      image: 'https://images.pexels.com/photos/32661578/pexels-photo-32661578.jpeg?auto=compress&cs=tinysrgb&w=800',
    },
  ];

  const values = [
    { icon: Sparkles, title: 'Artistry First', text: 'We are artists before we are technicians. Every piece must move the viewer, not just fill a space.' },
    { icon: Award, title: 'Uncompromising Quality', text: 'We use the finest materials and time-tested techniques. Our work is built to last for centuries.' },
    { icon: Users, title: 'Collaborative Spirit', text: 'We see every commission as a collaboration between our artisans and our clients. Your vision leads.' },
  ];

  return (
    <>
      <PageHeader
        title="Our Story"
        subtitle="A quarter century of transforming glass and light into objects of beauty and meaning."
        image="https://images.pexels.com/photos/36845237/pexels-photo-36845237.jpeg?auto=compress&cs=tinysrgb&w=1920"
        breadcrumb="About"
      />

      {/* Story */}
      <section className="py-24 bg-ink-950">
        <div className="container-lux">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              <img
                src="https://images.pexels.com/photos/7518812/pexels-photo-7518812.jpeg?auto=compress&cs=tinysrgb&w=1000"
                alt="Artisan at work in the studio"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <span className="eyebrow mb-4 block">
                <span className="w-8 h-px bg-gold-400 inline-block mr-2" />
                Founded in 2000
              </span>
              <h2 className="section-title text-ink-50 mb-6 text-balance">
                A studio born from passion
              </h2>
              <div className="space-y-4 text-ink-300 leading-relaxed">
                <p>
                  Karen Mixed Arts began as a single furnace in a converted warehouse in Portland. Karen Mitchell, fresh from a decade of training in Florence and Murano, had a simple vision: to create a studio where ancient glassmaking techniques could meet contemporary art and architecture.
                </p>
                <p>
                  Over 25 years, we've grown from a one-person workshop to a team of eight master artisans, but our philosophy has never changed. We believe glass is a living material — one that carries light, color, and emotion in a way no other medium can.
                </p>
                <p>
                  Today, our work is found in private homes, churches, galleries, and public spaces across the country. We've restored 19th-century windows and created cutting-edge contemporary installations. But every piece, regardless of scale, is made by hand — one cut, one blow, one lead at a time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-ink-900 border-y border-white/[0.06]">
        <div className="container-lux">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {studioStats.map((stat, i) => (
              <div key={i} className="text-center animate-fade-up" style={{ animationDelay: `${i * 80}ms` }}>
                <div className="font-display text-4xl md:text-5xl text-gold-400 mb-2">{stat.value}</div>
                <div className="text-sm text-ink-400 tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-ink-950">
        <div className="container-lux">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="eyebrow justify-center mb-4 inline-flex">
              <span className="w-8 h-px bg-gold-400 inline-block mr-2" />
              What We Believe
              <span className="w-8 h-px bg-gold-400 inline-block ml-2" />
            </span>
            <h2 className="section-title text-ink-50 text-balance">Our values</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, i) => (
              <div key={i} className="glass-card p-8 text-center animate-fade-up" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="w-14 h-14 rounded-full border border-gold-400/30 flex items-center justify-center text-gold-400 mx-auto mb-5">
                  <value.icon size={24} />
                </div>
                <h3 className="font-display text-2xl text-ink-50 mb-3">{value.title}</h3>
                <p className="text-ink-400 leading-relaxed">{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-ink-900">
        <div className="container-lux">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="eyebrow justify-center mb-4 inline-flex">
              <span className="w-8 h-px bg-gold-400 inline-block mr-2" />
              The Artisans
              <span className="w-8 h-px bg-gold-400 inline-block ml-2" />
            </span>
            <h2 className="section-title text-ink-50 text-balance">Meet the team</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <div key={i} className="group animate-fade-up" style={{ animationDelay: `${i * 80}ms` }}>
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden mb-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 to-transparent" />
                </div>
                <h3 className="font-display text-xl text-ink-50 mb-1">{member.name}</h3>
                <p className="text-sm text-gold-400 mb-3">{member.role}</p>
                <p className="text-sm text-ink-400 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Studio space */}
      <section className="py-24 bg-ink-950">
        <div className="container-lux">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="eyebrow mb-4 block">
                <span className="w-8 h-px bg-gold-400 inline-block mr-2" />
                Visit the Studio
              </span>
              <h2 className="section-title text-ink-50 mb-6 text-balance">
                Our workshop is open to visitors
              </h2>
              <p className="text-ink-300 text-lg leading-relaxed mb-8">
                We welcome visitors by appointment. Come watch our artisans at work, see finished pieces in person, and discuss your commission ideas face to face.
              </p>
              <div className="space-y-4 mb-8">
                {[
                  { label: 'Address', value: contactAddress },
                  { label: 'Hours', value: 'Tuesday – Saturday, 10am – 6pm' },
                  { label: 'Phone', value: contactPhone },
                  { label: 'Email', value: contactEmail },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <span className="text-xs uppercase tracking-wide text-gold-400 w-20 shrink-0 pt-1">{item.label}</span>
                    <span className="text-ink-200">{item.value}</span>
                  </div>
                ))}
              </div>
              <Link to="/contact" className="btn-primary">
                Schedule a Visit <ArrowRight size={18} />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/34667373/pexels-photo-34667373.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Studio interior"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[3/4] rounded-2xl overflow-hidden mt-8">
                <img
                  src="https://images.pexels.com/photos/7519888/pexels-photo-7519888.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Glass blowing in progress"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
