import { motion } from 'framer-motion';
import { HiOutlineCube, HiOutlineExclamation, HiOutlineTruck, HiOutlineChartBar } from 'react-icons/hi';

const stats = [
  { label: 'TOTAL SKUS', value: '1,248', change: '+12 this week', color: '#22c55e', icon: HiOutlineCube },
  { label: 'LOW STOCK ALERTS', value: '42', change: '8 critical', color: '#f59e0b', icon: HiOutlineExclamation },
  { label: 'IN-TRANSIT ITEMS', value: '850', change: '3 shipments', color: '#3b82f6', icon: HiOutlineTruck },
  { label: 'STOCK VALUATION', value: '$142.5k', change: '+5.2%', color: '#7c3aed', icon: HiOutlineChartBar },
];

export default function AdminDashboard() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-text-dark-primary">Dashboard</h1>
        <p className="text-text-dark-secondary">Overview of inventory and operations for FreshNaps & Royal Marwadi.</p>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-8">
        {stats.map((stat, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-white rounded-xl border border-border-light p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-gray-500 tracking-wider">{stat.label}</span>
              <stat.icon className="w-5 h-5" style={{ color: stat.color }} />
            </div>
            <p className="text-2xl font-bold text-text-dark-primary">{stat.value}</p>
            <p className="text-xs mt-1" style={{ color: stat.color }}>{stat.change}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-border-light p-6">
          <h3 className="text-lg font-semibold text-text-dark-primary mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {['Stock updated: FN-HDC-KING +50 units', 'New PO created: PO-1003 for Heritage Woodcraft', 'Low stock alert: RM-MSD-6NS (3 units)', 'Order ORD-99215 shipped'].map((activity, i) => (
              <div key={i} className="flex items-center gap-3 text-sm text-text-dark-secondary py-2 border-b border-border-light last:border-0">
                <div className="w-2 h-2 rounded-full bg-info shrink-0"></div>
                {activity}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-border-light p-6">
          <h3 className="text-lg font-semibold text-text-dark-primary mb-4">Top Selling Products</h3>
          <div className="space-y-3">
            {[
              { name: 'Hybrid Dream Cloud Mattress', brand: 'FreshNaps', units: 156, color: '#22c55e' },
              { name: 'Maharaja Dining Set', brand: 'Royal Marwadi', units: 90, color: '#7c3aed' },
              { name: 'Cool-Gel Memory Pillow', brand: 'FreshNaps', units: 89, color: '#22c55e' },
              { name: 'Imperial Velvet Chairs', brand: 'Royal Marwadi', units: 45, color: '#7c3aed' },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-border-light last:border-0">
                <div>
                  <p className="text-sm font-medium text-text-dark-primary">{item.name}</p>
                  <p className="text-xs" style={{ color: item.color }}>{item.brand}</p>
                </div>
                <span className="text-sm font-semibold text-text-dark-primary">{item.units} sold</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
