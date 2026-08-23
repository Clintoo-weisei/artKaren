import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { navLinks } from '@/data/content';
import { useTheme } from '@/lib/theme';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-gradient-to-r from-ink-950/95 via-ink-900/95 to-ink-950/95 backdrop-blur-xl border-b border-gold-400/20 py-3'
          : 'bg-gradient-to-b from-ink-950/60 to-transparent py-5'
      }`}
    >
      <nav className="container-lux flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group">
          <span className="w-9 h-9 rounded-full border border-gold-400/50 flex items-center justify-center text-gold-400 font-display text-xl group-hover:bg-gold-400 group-hover:text-ink-950 transition-all duration-300">
            K
          </span>
          <span className="font-display text-xl tracking-wide text-ink-50 drop-shadow-sm">
            Karen<span className="text-gold-400">.</span>
          </span>
        </Link>

        <ul className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.path}>
              <NavLink
                to={link.path}
                className={({ isActive }) =>
                  `px-4 py-2 text-sm font-medium tracking-wide transition-colors duration-300 ${
                    isActive ? 'text-gold-400' : 'text-ink-100 hover:text-gold-300'
                  }`
                }
                end={link.path === '/'}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <Link to="/contact" className="hidden lg:inline-flex btn-primary text-sm py-2.5 px-5">
          Commission a Piece
        </Link>

        <button
          onClick={toggleTheme}
          className="hidden lg:flex w-10 h-10 rounded-full border border-white/10 items-center justify-center text-ink-100 hover:text-gold-400 hover:border-gold-400/50 transition-all duration-300"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden text-ink-50 p-2"
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ${
          open ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="container-lux pt-4 pb-6 bg-gradient-to-b from-ink-950/98 to-ink-900/98 backdrop-blur-xl rounded-b-2xl border-b border-gold-400/20">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) =>
                    `block px-4 py-3 text-sm font-medium tracking-wide rounded-lg transition-colors ${
                      isActive ? 'text-gold-400 bg-white/5' : 'text-ink-100 hover:text-gold-300 hover:bg-white/5'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
            <li className="mt-2">
              <Link to="/contact" className="btn-primary w-full">
                Commission a Piece
              </Link>
            </li>
            <li className="mt-2">
              <button
                onClick={toggleTheme}
                className="w-full flex items-center justify-center gap-2 py-3 text-sm font-medium tracking-wide rounded-lg text-ink-100 hover:text-gold-300 hover:bg-white/5 transition-colors"
              >
                {theme === 'dark' ? <><Sun size={16} /> Light Mode</> : <><Moon size={16} /> Dark Mode</>}
              </button>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
