import { Link } from 'react-router-dom';
import { Instagram, Facebook, Youtube, Mail, MapPin, Phone, ArrowUpRight } from 'lucide-react';
import { navLinks } from '@/data/content';
import { useSiteSettings, useServices } from '@/lib/hooks';

export default function Footer() {
  const { settings } = useSiteSettings();
  const { services } = useServices();

  const tagline = settings?.footer_tagline ?? 'Crafted with light, color, and patience.';
  const description = settings?.footer_description ?? 'A glass art studio crafting bespoke stained glass, sculpture, and lighting since 2000. Where light becomes art.';
  const address = settings?.contact_address ?? '14 Artisan Lane\nPortland, OR 97205';
  const phone = settings?.contact_phone ?? '(503) 555-0142';
  const email = settings?.contact_email ?? 'info@karenartstudios.com';
  const instagram = settings?.social_instagram ?? '#';
  const facebook = settings?.social_facebook ?? '#';
  const youtube = settings?.social_youtube ?? '#';

  return (
    <footer className="bg-ink-950 border-t border-white/[0.06] pt-20 pb-10">
      <div className="container-lux">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 mb-5">
              <span className="w-9 h-9 rounded-full border border-gold-400/50 flex items-center justify-center text-gold-400 font-display text-xl">
                K
              </span>
              <span className="font-display text-xl tracking-wide text-white">
                Karen<span className="text-gold-400">.</span>
              </span>
            </Link>
            <p className="text-ink-200 text-sm leading-relaxed max-w-xs">
              {description}
            </p>
            <div className="flex items-center gap-3 mt-6">
              {[
                { Icon: Instagram, url: instagram, label: 'Instagram' },
                { Icon: Facebook, url: facebook, label: 'Facebook' },
                { Icon: Youtube, url: youtube, label: 'YouTube' },
              ].map(({ Icon, url, label }, i) => (
                <a
                  key={i}
                  href={url}
                  target={url && url !== '#' ? '_blank' : undefined}
                  rel={url && url !== '#' ? 'noopener noreferrer' : undefined}
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-ink-300 hover:text-gold-400 hover:border-gold-400/50 transition-all duration-300"
                  aria-label={label}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm uppercase tracking-[0.2em] text-white font-semibold mb-5">Explore</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-ink-200 text-sm hover:text-gold-300 transition-colors duration-300 link-underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm uppercase tracking-[0.2em] text-white font-semibold mb-5">Services</h4>
            <ul className="space-y-3">
              {services.slice(0, 5).map((s) => (
                <li key={s.id}>
                  <Link to={`/services/${s.slug}`} className="text-ink-200 text-sm hover:text-gold-300 transition-colors duration-300">{s.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm uppercase tracking-[0.2em] text-white font-semibold mb-5">Visit Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-ink-200 text-sm">
                <MapPin size={16} className="mt-0.5 text-gold-400/70 shrink-0" />
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(address.replace(/\n/g, ', '))}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold-300 transition-colors duration-300"
                  style={{ whiteSpace: 'pre-line' }}
                >
                  {address}
                </a>
              </li>
              <li className="flex items-center gap-3 text-ink-200 text-sm">
                <Phone size={16} className="text-gold-400/70 shrink-0" />
                <a href={`tel:${phone.replace(/[^0-9+]/g, '')}`} className="hover:text-gold-300 transition-colors duration-300">{phone}</a>
              </li>
              <li className="flex items-center gap-3 text-ink-200 text-sm">
                <Mail size={16} className="text-gold-400/70 shrink-0" />
                <a href={`mailto:${email}`} className="hover:text-gold-300 transition-colors duration-300">{email}</a>
              </li>
            </ul>
            <Link to="/contact" className="btn-ghost mt-5 text-gold-400">
              Get in touch <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>

        <div className="border-t border-white/[0.06] pt-5 pb-2">
          <div className="flex flex-col md:flex-row items-center justify-between gap-2 text-center md:text-left">
            <p className="text-ink-300 text-[11px] tracking-wide">
              © {new Date().getFullYear()} Karen Mixed Arts. All rights reserved.
            </p>
            <p className="text-ink-300 text-[11px] tracking-wide">
              Developed by <span className="text-ink-100">Clinton Weisei</span>
            </p>
            <p className="text-ink-300 text-[11px] tracking-wide">
              {tagline}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
