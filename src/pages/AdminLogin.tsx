import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Mail, ArrowRight, ArrowLeft } from 'lucide-react';
import { useAuth } from '@/lib/auth';

export default function AdminLogin() {
  const { signIn, signUp } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const result = mode === 'login'
      ? await signIn(email, password)
      : await signUp(email, password);

    setLoading(false);

    if (result.error) {
      setError(result.error);
      return;
    }

    if (mode === 'register') {
      setError('Account created! You can now log in.');
      setMode('login');
      return;
    }

    navigate('/admin/dashboard');
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-ink-950 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-10 bg-cover bg-center animate-slow-zoom"
        style={{ backgroundImage: 'url(https://images.pexels.com/photos/7780123/pexels-photo-7780123.jpeg?auto=compress&cs=tinysrgb&w=1920)' }}
      />
      <div className="absolute inset-0 bg-ink-950/80" />

      <div className="relative z-10 w-full max-w-md px-6">
        <Link to="/" className="inline-flex items-center gap-2 text-ink-400 hover:text-gold-300 transition-colors mb-8 text-sm">
          <ArrowLeft size={16} /> Back to website
        </Link>

        <div className="glass-card p-8">
          <div className="flex items-center gap-2.5 mb-8">
            <span className="w-10 h-10 rounded-full border border-gold-400/50 flex items-center justify-center text-gold-400 font-display text-xl">
              K
            </span>
            <div>
              <div className="font-display text-xl text-ink-50">Karen Mixed Arts</div>
              <div className="text-xs text-ink-400 tracking-wide">Admin Panel</div>
            </div>
          </div>

          <h1 className="font-display text-3xl text-ink-50 mb-2">
            {mode === 'login' ? 'Welcome back' : 'Create account'}
          </h1>
          <p className="text-sm text-ink-400 mb-8">
            {mode === 'login'
              ? 'Sign in to manage your artworks and blog posts.'
              : 'Set up your admin account to get started.'}
          </p>

          {error && (
            <div className="mb-4 px-4 py-3 rounded-lg bg-ember-500/10 border border-ember-500/30 text-ember-300 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs uppercase tracking-wide text-ink-400 mb-2">Email</label>
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-500" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-ink-950/50 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-ink-100 text-sm focus:border-gold-400/50 focus:outline-none transition-colors"
                  placeholder="admin@example.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wide text-ink-400 mb-2">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-500" />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-ink-950/50 border border-white/10 rounded-lg pl-10 pr-4 py-3 text-ink-100 text-sm focus:border-gold-400/50 focus:outline-none transition-colors"
                  placeholder="At least 6 characters"
                />
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed">
              {loading ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}
              {!loading && <ArrowRight size={18} />}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-ink-400">
            {mode === 'login' ? (
              <>Don't have an account?{' '}
                <button onClick={() => { setMode('register'); setError(null); }} className="text-gold-400 hover:text-gold-300 transition-colors">
                  Register
                </button>
              </>
            ) : (
              <>Already have an account?{' '}
                <button onClick={() => { setMode('login'); setError(null); }} className="text-gold-400 hover:text-gold-300 transition-colors">
                  Sign in
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
