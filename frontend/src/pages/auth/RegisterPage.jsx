import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { loginSuccess } from '../../features/auth/authSlice';
import authService from '../../services/authService';
import toast from 'react-hot-toast';

export default function RegisterPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await authService.register(form);
      dispatch(loginSuccess(data.data));
      toast.success('Account created!');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        <div className="bg-surface-card rounded-2xl border border-border-dark p-8">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-text-primary">Create Account</h1>
            <p className="text-sm text-text-secondary mt-1">Join BrandBazaar for exclusive deals</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-1.5">First Name</label>
                <input type="text" value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} required className="w-full bg-surface-elevated border border-border-dark rounded-lg px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:border-primary" />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-1.5">Last Name</label>
                <input type="text" value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} required className="w-full bg-surface-elevated border border-border-dark rounded-lg px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:border-primary" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1.5">Email</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required className="w-full bg-surface-elevated border border-border-dark rounded-lg px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:border-primary" />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1.5">Password</label>
              <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required minLength={6} className="w-full bg-surface-elevated border border-border-dark rounded-lg px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:border-primary" />
            </div>
            <button type="submit" disabled={loading} className="w-full py-3 rounded-lg text-white font-semibold gradient-primary hover:opacity-90 disabled:opacity-50">{loading ? 'Creating...' : 'Create Account'}</button>
          </form>
          <p className="text-center text-sm text-text-secondary mt-6">Already have an account? <Link to="/login" className="text-primary font-medium hover:underline">Sign In</Link></p>
        </div>
      </motion.div>
    </div>
  );
}
