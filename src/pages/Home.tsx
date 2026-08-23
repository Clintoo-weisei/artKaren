import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Award, Leaf } from 'lucide-react';
import HeroSlider from '@/components/HeroSlider';
import ArtworkCard from '@/components/ArtworkCard';
import ServiceCard from '@/components/ServiceCard';
import BlogCard from '@/components/BlogCard';
import TestimonialCard from '@/components/TestimonialCard';
import ProcessSection from '@/components/ProcessSection';
import { CTASection } from '@/components/PageHeader';
import { useArtworks, useBlogPosts, useTestimonials, useStudioStats, useServices, useHomeSection } from '@/lib/hooks';
import { portfolioCategories } from '@/data/content';

export default function Home() {
  const { artworks } = useArtworks();
  const { posts } = useBlogPosts();
  const { testimonials } = useTestimonials();
  const { stats: studioStats } = useStudioStats();
  const { services } = useServices();
  const { section: studioIntro } = useHomeSection('studio_intro');
  const featuredServices = services.slice(0, 3);
  const featuredPosts = posts.slice(0, 3);

  return (
    <>
      <HeroSlider />

      {/* Intro / About snippet */}
      <section className="py-24 bg-ink-950 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-10">
          <div
            className="w-full h-full bg-cover bg-center"
            style={{ backgroundImage: `url(${studioIntro?.image_1 ?? 'https://images.pexels.com/photos/7780123/pexels-photo-7780123.jpeg?auto=compress&cs=tinysrgb&w=1200'})` }}
          />
        </div>
        <div className="container-lux relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="eyebrow mb-4 block">
                <span className="w-8 h-px bg-gold-400 inline-block mr-2" />
                {studioIntro?.eyebrow ?? 'The Studio'}
              </span>
              <h2 className="section-title text-white mb-6 text-balance">
                {studioIntro?.title ?? 'Where molten glass becomes lasting art'}
              </h2>
              <p className="text-ink-300 text-lg leading-relaxed mb-6">
                {studioIntro?.paragraph_1 ?? 'For over 25 years, Karen Mixed Arts has been a sanctuary for the ancient craft of glassmaking. Our artisans blend time-honored techniques with contemporary vision, creating pieces that capture light and tell stories.'}
              </p>
              <p className="text-ink-400 leading-relaxed mb-8">
                {studioIntro?.paragraph_2 ?? 'From bespoke stained glass windows to hand-blown sculptures and Murano-inspired chandeliers, every piece that leaves our studio carries the mark of individual craftsmanship — no two are ever alike.'}
              </p>
              <Link to={studioIntro?.button_link ?? '/about'} className="btn-outline">
                {studioIntro?.button_text ?? 'Our Story'} <ArrowRight size={18} />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
                  <img
                    src={studioIntro?.image_1 ?? 'https://images.pexels.com/photos/7519287/pexels-photo-7519287.jpeg?auto=compress&cs=tinysrgb&w=800'}
                    alt="Artisan at work"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="relative aspect-square rounded-2xl overflow-hidden">
                  <img
                    src={studioIntro?.image_2 ?? 'https://images.pexels.com/photos/942322/pexels-photo-942322.jpeg?auto=compress&cs=tinysrgb&w=800'}
                    alt="Stained glass texture"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="relative aspect-square rounded-2xl overflow-hidden">
                  <img
                    src={studioIntro?.image_3 ?? 'https://images.pexels.com/photos/6775410/pexels-photo-6775410.jpeg?auto=compress&cs=tinysrgb&w=800'}
                    alt="Glass vase"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden">
                  <img
                    src={studioIntro?.image_4 ?? 'https://images.pexels.com/photos/7518810/pexels-photo-7518810.jpeg?auto=compress&cs=tinysrgb&w=800'}
                    alt="Glass blowing tools"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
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

      {/* Featured Portfolio — grouped by category */}
      <section className="py-24 bg-ink-950">
        <div className="container-lux">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <span className="eyebrow mb-4 block">
                <span className="w-8 h-px bg-gold-400 inline-block mr-2" />
                Recycled Glass Collection
              </span>
              <h2 className="section-title text-white text-balance">
                A gallery of recycled light and color
              </h2>
            </div>
            <Link to="/portfolio" className="btn-ghost text-gold-400">
              View all works <ArrowRight size={18} />
            </Link>
          </div>

          {portfolioCategories.filter(c => c !== 'All').map((category, catIdx) => {
            const categoryArtworks = artworks.filter(a => a.category === category);
            if (categoryArtworks.length === 0) return null;
            return (
              <div key={category} className="mb-14 last:mb-0">
                <h3 className="font-display text-2xl text-gold-400 mb-6 animate-fade-up" style={{ animationDelay: `${catIdx * 60}ms` }}>
                  {category}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categoryArtworks.map((artwork, i) => (
                    <ArtworkCard key={artwork.id} artwork={artwork} index={i} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Custom Design section */}
      <section className="py-20 bg-ink-900 border-y border-white/[0.06]">
        <div className="container-lux text-center">
          <span className="eyebrow justify-center mb-4 inline-flex">
            <span className="w-8 h-px bg-gold-400 inline-block mr-2" />
            Bespoke Commissions
            <span className="w-8 h-px bg-gold-400 inline-block ml-2" />
          </span>
          <h2 className="section-title text-white mb-4 text-balance">
            Custom Design
          </h2>
          <p className="text-ink-400 max-w-xl mx-auto mb-8">
            Have a vision for recycled glass furniture, decor, or an architectural feature? We collaborate with you to bring it to life from reclaimed materials.
          </p>
          <Link to="/custom-designs" className="btn-primary">
            Start a Custom Project <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Services preview */}
      <section className="py-24 bg-ink-900">
        <div className="container-lux">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="eyebrow justify-center mb-4 inline-flex">
              <span className="w-8 h-px bg-gold-400 inline-block mr-2" />
              What We Do
              <span className="w-8 h-px bg-gold-400 inline-block ml-2" />
            </span>
            <h2 className="section-title text-white text-balance">
              Recycled craft for every space and story
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredServices.map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/services" className="btn-outline">
              All Services <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Process */}
      <ProcessSection />

      {/* Values strip */}
      <section className="py-24 bg-ink-900">
        <div className="container-lux">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Sparkles, title: 'Bespoke by Nature', text: 'Every piece is designed and crafted individually from recycled glass. No catalogs, no repetition — only one-of-a-kind reclaimed art.' },
              { icon: Award, title: 'Master Craftsmanship', text: 'Our artisans train for years in traditional and contemporary techniques, transforming reclaimed glass into museum-quality results.' },
              { icon: Leaf, title: 'Sustainable by Design', text: 'Recycled glass endures for centuries. We create sustainable pieces meant to be passed through generations.' },
            ].map((value, i) => (
              <div key={i} className="text-center animate-fade-up" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="w-14 h-14 rounded-full border border-gold-400/30 flex items-center justify-center text-gold-400 mx-auto mb-5">
                  <value.icon size={24} />
                </div>
                <h3 className="font-display text-2xl text-white mb-3">{value.title}</h3>
                <p className="text-ink-400 leading-relaxed max-w-sm mx-auto">{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-ink-950">
        <div className="container-lux">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="eyebrow justify-center mb-4 inline-flex">
              <span className="w-8 h-px bg-gold-400 inline-block mr-2" />
              Client Stories
              <span className="w-8 h-px bg-gold-400 inline-block ml-2" />
            </span>
            <h2 className="section-title text-white text-balance">
              Trusted by collectors and architects
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.map((t, i) => (
              <TestimonialCard key={t.id} testimonial={t} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Blog preview */}
      <section className="py-24 bg-ink-900">
        <div className="container-lux">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <span className="eyebrow mb-4 block">
                <span className="w-8 h-px bg-gold-400 inline-block mr-2" />
                From the Studio Journal
              </span>
              <h2 className="section-title text-white text-balance">
                Recycled glass stories, craft, and philosophy
              </h2>
            </div>
            <Link to="/blog" className="btn-ghost text-gold-400">
              All articles <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredPosts.map((post, i) => (
              <BlogCard key={post.id} post={post} index={i} />
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
