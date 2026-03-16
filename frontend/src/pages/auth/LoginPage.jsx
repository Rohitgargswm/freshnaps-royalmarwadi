import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { loginStart, loginSuccess, loginFailure } from '../../features/auth/authSlice';
import authService from '../../services/authService';
import toast from 'react-hot-toast';

export default function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector(state => state.auth);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(loginStart());
    try {
      const { data } = await authService.login({ email, password });
      dispatch(loginSuccess(data.data));
      toast.success('Welcome back!');
      navigate('/');
    } catch (err) {
      const msg = err.response?.data?.message || 'Login failed';
      dispatch(loginFailure(msg));
      toast.error(msg);
    }
  };

  const handleDemoLogin = async (role) => {
    const creds = role === 'admin' ? { email: 'admin@brandbazaar.com', password: 'admin123' } : { email: 'john@example.com', password: 'password123' };
    dispatch(loginStart());
    try {
      const { data } = await authService.login(creds);
      dispatch(loginSuccess(data.data));
      toast.success(`Logged in as ${role}!`);
      navigate(role === 'admin' ? '/admin' : '/');
    } catch (err) {
      dispatch(loginFailure('Demo login failed — is the backend running?'));
      toast.error('Backend not available. Make sure to run: cd backend && npm run dev');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        <div className="bg-surface-card rounded-2xl border border-border-dark p-8">
          <div className="text-center mb-8">
            <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-lg">BB</span>
            </div>
            <h1 className="text-2xl font-bold text-text-primary">Welcome Back</h1>
            <p className="text-sm text-text-secondary mt-1">Sign in to your BrandBazaar account</p>
          </div>

          {error && <div className="mb-4 p-3 rounded-lg bg-error/10 border border-error/20 text-sm text-error">{error}</div>}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1.5">Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required className="w-full bg-surface-elevated border border-border-dark rounded-lg px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1.5">Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required className="w-full bg-surface-elevated border border-border-dark rounded-lg px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" />
            </div>
            <button type="submit" disabled={loading} className="w-full py-3 rounded-lg text-white font-semibold gradient-primary hover:opacity-90 transition-all disabled:opacity-50">
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="my-6 flex items-center gap-3">
            <div className="flex-1 h-px bg-border-dark" />
            <span className="text-xs text-text-muted">DEMO ACCOUNTS</span>
            <div className="flex-1 h-px bg-border-dark" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button onClick={() => handleDemoLogin('customer')} className="py-2.5 rounded-lg text-sm font-medium border border-freshnaps/30 text-freshnaps hover:bg-freshnaps/10 transition-all">Customer Demo</button>
            <button onClick={() => handleDemoLogin('admin')} className="py-2.5 rounded-lg text-sm font-medium border border-royal/30 text-royal hover:bg-royal/10 transition-all">Admin Demo</button>
          </div>

          <p className="text-center text-sm text-text-secondary mt-6">
            Don't have an account? <Link to="/register" className="text-primary font-medium hover:underline">Create one</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
