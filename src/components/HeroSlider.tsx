import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useHeroSlides } from '@/lib/hooks';

export default function HeroSlider() {
  const { slides, loading } = useHeroSlides();
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prev = useCallback(() => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (isPaused || slides.length === 0) return;
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next, isPaused, slides.length]);

  if (loading || slides.length === 0) {
    return (
      <section className="relative h-[70vh] min-h-[480px] w-full bg-ink-950 flex items-center justify-center">
        <div className="animate-pulse text-ink-500 text-sm tracking-wide">Loading...</div>
      </section>
    );
  }

  const activeSlide = slides[current];
  const total = slides.length;

  return (
    <section
      className="relative h-[70vh] min-h-[500px] w-full overflow-hidden bg-ink-950"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Image side — right half on desktop, full bg on mobile */}
      <div className="absolute inset-0 lg:left-[42%]">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-all duration-1000 ${
              index === current ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
            }`}
          >
            <div
              className={`absolute inset-0 bg-cover bg-center ${index === current ? 'animate-slow-zoom' : ''}`}
              style={{ backgroundImage: `url(${slide.image})` }}
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/20 to-transparent lg:from-ink-950/60 lg:via-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/60 via-transparent to-transparent" />
      </div>

      {/* Content side — left on desktop, overlay on mobile */}
      <div className="relative z-20 h-full flex items-center">
        <div className="container-lux w-full">
          <div className="max-w-xl lg:max-w-[40%]">
            {/* Slide counter */}
            <div className="flex items-center gap-3 mb-6">
              <span className="font-display text-5xl text-gold-400/40 font-light">
                {String(current + 1).padStart(2, '0')}
              </span>
              <span className="text-ink-500 text-sm tracking-wide">/ {String(total).padStart(2, '0')}</span>
              <span className="flex-1 h-px bg-white/10 mx-2" />
            </div>

            {slides.map((slide, index) => (
              <div
                key={slide.id}
                className={`transition-all duration-700 ${
                  index === current
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-6 pointer-events-none absolute'
                }`}
              >
                <span className="eyebrow mb-5 block">
                  <span className="w-8 h-px bg-gold-400 inline-block mr-2" />
                  {slide.category}
                </span>
                <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-light text-white leading-[1.08] mb-5 text-balance drop-shadow-lg">
                  {slide.title}
                </h1>
                <p className="text-base md:text-lg text-ink-100 leading-relaxed mb-8 max-w-md">
                  {slide.subtitle}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <Link to="/portfolio" className="btn-primary">
                    View Portfolio <ArrowRight size={18} />
                  </Link>
                  <Link to="/custom-designs" className="btn-ghost text-white">
                    Custom Designs <ArrowUpRight size={16} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom controls */}
      <div className="absolute bottom-8 left-0 right-0 z-20">
        <div className="container-lux flex items-center justify-between">
          {/* Progress dots */}
          <div className="flex items-center gap-2.5">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrent(index)}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  index === current ? 'w-10 bg-gold-400' : 'w-4 bg-white/25 hover:bg-white/40'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Arrow controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={prev}
              className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center text-ink-100 hover:bg-gold-400 hover:text-ink-950 hover:border-gold-400 transition-all duration-300"
              aria-label="Previous slide"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
            <button
              onClick={next}
              className="w-11 h-11 rounded-full border border-white/15 flex items-center justify-center text-ink-100 hover:bg-gold-400 hover:text-ink-950 hover:border-gold-400 transition-all duration-300"
              aria-label="Next slide"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
