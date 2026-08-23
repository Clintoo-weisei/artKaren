import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-ink-950 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-10 bg-cover bg-center animate-slow-zoom"
        style={{ backgroundImage: 'url(https://images.pexels.com/photos/34191923/pexels-photo-34191923.jpeg?auto=compress&cs=tinysrgb&w=1920)' }}
      />
      <div className="absolute inset-0 bg-ink-950/80" />
      <div className="relative z-10 text-center px-6">
        <span className="font-display text-[120px] md:text-[180px] leading-none text-gold-400/30 block">
          404
        </span>
        <h1 className="font-display text-3xl md:text-4xl text-ink-50 mb-4 -mt-4">
          This page slipped through the cracks
        </h1>
        <p className="text-ink-400 mb-8 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved. Let's get you back to the light.
        </p>
        <Link to="/" className="btn-primary">
          Back to Home
        </Link>
      </div>
    </section>
  );
}
