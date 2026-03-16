import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import { HiOutlineUser, HiOutlineClipboardList, HiOutlineLocationMarker, HiOutlineCreditCard, HiOutlineRefresh, HiOutlineLogout, HiOutlinePencil } from 'react-icons/hi';
import { selectActiveBrand } from '../../features/brand/brandSlice';
import { getBrandConfig } from '../../config/brandConfig';
import { logout, updateUser } from '../../features/auth/authSlice';
import authService from '../../services/authService';
import toast from 'react-hot-toast';

export default function ProfilePage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector(state => state.auth.user);
  const isAuthenticated = useSelector(state => state.auth.isAuthenticated);
  const activeBrand = useSelector(selectActiveBrand);
  const brandConfig = getBrandConfig(activeBrand);
  const [activeTab, setActiveTab] = useState('orders');
  const [editing, setEditing] = useState(false);
  const [profileForm, setProfileForm] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
  });

  // Redirect if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-text-primary mb-4">Please Login</h2>
        <p className="text-text-secondary mb-6">You need to login to view your profile.</p>
        <Link to="/login" className="px-8 py-3 rounded-lg text-white font-semibold inline-block" style={{ background: brandConfig.color }}>Sign In</Link>
      </div>
    );
  }

  const handleLogout = async () => {
    try { await authService.logout(); } catch { /* ignore */ }
    dispatch(logout());
    toast.success('Logged out');
    navigate('/');
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      const { data } = await authService.updateProfile(profileForm);
      dispatch(updateUser(data.data));
      toast.success('Profile updated!');
      setEditing(false);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed');
    }
  };

  const sidebarItems = [
    { icon: HiOutlineClipboardList, label: 'Order History', tab: 'orders' },
    { icon: HiOutlineUser, label: 'Profile Details', tab: 'profile' },
    { icon: HiOutlineLocationMarker, label: 'Saved Addresses', tab: 'addresses' },
    { icon: HiOutlineCreditCard, label: 'Payment Methods', tab: 'payments' },
    { icon: HiOutlineRefresh, label: 'Returns', tab: 'returns' },
  ];

  const dummyOrders = [
    { id: 'ORD-99210', date: 'Oct 12, 2023', brand: 'Royal Marwadi', brandColor: '#7c3aed', status: 'Delivered', total: 1240.00 },
    { id: 'ORD-98442', date: 'Sept 28, 2023', brand: 'FreshNaps', brandColor: '#22c55e', status: 'Shipped', total: 245.50 },
    { id: 'ORD-97115', date: 'Aug 15, 2023', brand: 'Royal Marwadi', brandColor: '#7c3aed', status: 'Delivered', total: 3200.00 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="text-sm text-text-muted mb-6">
        <Link to="/" className="hover:text-primary">HOME</Link> / <span className="text-text-primary">MY ACCOUNT</span>
      </div>

      <div className="grid md:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="md:col-span-1">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-14 h-14 rounded-full bg-surface-elevated border-2 flex items-center justify-center text-lg font-bold" style={{ borderColor: brandConfig.color, color: brandConfig.color }}>
              {user?.firstName?.[0] || 'U'}{user?.lastName?.[0] || ''}
            </div>
            <div>
              <h3 className="font-semibold text-text-primary">{user?.firstName} {user?.lastName}</h3>
              <p className="text-xs text-text-muted">{user?.role === 'admin' ? 'Admin' : 'Member'} • {user?.email}</p>
            </div>
          </div>

          <nav className="space-y-1">
            {sidebarItems.map((item) => (
              <button key={item.tab} onClick={() => setActiveTab(item.tab)} className={`flex items-center gap-3 px-4 py-3 rounded-lg text-sm w-full text-left transition-all ${activeTab === item.tab ? 'text-white font-medium' : 'text-text-secondary hover:text-text-primary hover:bg-surface-hover'}`} style={activeTab === item.tab ? { background: brandConfig.color } : {}}>
                <item.icon className="w-5 h-5" /> {item.label}
              </button>
            ))}
            {user?.role === 'admin' && (
              <Link to="/admin" className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-text-secondary hover:text-text-primary hover:bg-surface-hover w-full">
                📊 Admin Panel
              </Link>
            )}
            <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-error hover:bg-error/10 w-full text-left transition-all mt-4">
              <HiOutlineLogout className="w-5 h-5" /> Sign Out
            </button>
          </nav>

          {/* Loyalty */}
          <div className="mt-6 p-4 rounded-xl bg-surface-card border border-border-dark">
            <span className="font-semibold text-text-primary text-sm">🏆 Loyalty Points</span>
            <p className="text-2xl font-bold mt-1" style={{ color: brandConfig.color }}>{user?.loyaltyPoints || 0}</p>
            <p className="text-xs text-text-muted mt-1">Earn points on every purchase</p>
          </div>
        </div>

        {/* Main Content */}
        <div className="md:col-span-3">
          {/* Orders Tab */}
          {activeTab === 'orders' && (
            <div>
              <h2 className="text-2xl font-bold text-text-primary mb-2">Your Orders</h2>
              <p className="text-text-secondary mb-6">Track shipments and manage your purchases.</p>

              <div className="bg-surface-card rounded-xl border border-border-dark overflow-hidden">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border-dark">
                      <th className="text-left px-6 py-3 text-xs font-medium text-text-muted">Order ID</th>
                      <th className="text-left px-6 py-3 text-xs font-medium text-text-muted">Date</th>
                      <th className="text-left px-6 py-3 text-xs font-medium text-text-muted">Brand</th>
                      <th className="text-left px-6 py-3 text-xs font-medium text-text-muted">Status</th>
                      <th className="text-right px-6 py-3 text-xs font-medium text-text-muted">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dummyOrders.map((order) => (
                      <motion.tr key={order.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-b border-border-dark last:border-0 hover:bg-surface-hover transition-colors cursor-pointer" onClick={() => toast(`Order ${order.id} details coming soon`)}>
                        <td className="px-6 py-4 text-sm font-medium" style={{ color: brandConfig.color }}>{order.id}</td>
                        <td className="px-6 py-4 text-sm text-text-secondary">{order.date}</td>
                        <td className="px-6 py-4"><span className="px-3 py-1 rounded-full text-xs font-medium text-white" style={{ background: order.brandColor }}>{order.brand}</span></td>
                        <td className="px-6 py-4 text-sm"><span className={`font-medium ${order.status === 'Delivered' ? 'text-success' : 'text-info'}`}>{order.status}</span></td>
                        <td className="px-6 py-4 text-sm text-text-primary text-right font-medium">${order.total.toFixed(2)}</td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-text-primary">Profile Details</h2>
                <button onClick={() => setEditing(!editing)} className="flex items-center gap-2 text-sm font-medium" style={{ color: brandConfig.color }}>
                  <HiOutlinePencil className="w-4 h-4" /> {editing ? 'Cancel' : 'Edit'}
                </button>
              </div>
              <div className="bg-surface-card rounded-xl border border-border-dark p-6">
                {editing ? (
                  <form onSubmit={handleUpdateProfile} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-text-secondary mb-1">First Name</label>
                        <input value={profileForm.firstName} onChange={e => setProfileForm(f => ({ ...f, firstName: e.target.value }))} className="w-full bg-surface-elevated border border-border-dark rounded-lg px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:border-primary" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-text-secondary mb-1">Last Name</label>
                        <input value={profileForm.lastName} onChange={e => setProfileForm(f => ({ ...f, lastName: e.target.value }))} className="w-full bg-surface-elevated border border-border-dark rounded-lg px-4 py-2.5 text-sm text-text-primary focus:outline-none focus:border-primary" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-1">Email</label>
                      <input value={profileForm.email} disabled className="w-full bg-surface-elevated border border-border-dark rounded-lg px-4 py-2.5 text-sm text-text-muted" />
                    </div>
                    <button type="submit" className="px-6 py-2.5 rounded-lg text-white font-medium text-sm" style={{ background: brandConfig.color }}>Save Changes</button>
                  </form>
                ) : (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div><p className="text-xs text-text-muted">First Name</p><p className="font-medium text-text-primary">{user?.firstName}</p></div>
                      <div><p className="text-xs text-text-muted">Last Name</p><p className="font-medium text-text-primary">{user?.lastName}</p></div>
                    </div>
                    <div><p className="text-xs text-text-muted">Email</p><p className="font-medium text-text-primary">{user?.email}</p></div>
                    <div><p className="text-xs text-text-muted">Role</p><p className="font-medium text-text-primary capitalize">{user?.role}</p></div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Addresses Tab */}
          {activeTab === 'addresses' && (
            <div>
              <h2 className="text-2xl font-bold text-text-primary mb-6">Saved Addresses</h2>
              <div className="bg-surface-card rounded-xl border border-border-dark p-6 text-center text-text-muted">
                <p className="mb-4">No saved addresses yet.</p>
                <button onClick={() => toast('Address form coming soon!')} className="px-6 py-2.5 rounded-lg text-white font-medium text-sm" style={{ background: brandConfig.color }}>+ Add Address</button>
              </div>
            </div>
          )}

          {/* Payment Tab */}
          {activeTab === 'payments' && (
            <div>
              <h2 className="text-2xl font-bold text-text-primary mb-6">Payment Methods</h2>
              <div className="bg-surface-card rounded-xl border border-border-dark p-6 text-center text-text-muted">
                <p className="mb-4">Payment integration pending. No saved cards.</p>
                <button onClick={() => toast('Payment methods will be available after Stripe/Razorpay setup')} className="px-6 py-2.5 rounded-lg text-white font-medium text-sm" style={{ background: brandConfig.color }}>+ Add Payment Method</button>
              </div>
            </div>
          )}

          {/* Returns Tab */}
          {activeTab === 'returns' && (
            <div>
              <h2 className="text-2xl font-bold text-text-primary mb-6">Returns & Exchanges</h2>
              <div className="bg-surface-card rounded-xl border border-border-dark p-6 text-center text-text-muted">
                <p>No return requests. You can request a return within 100 nights of purchase.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
