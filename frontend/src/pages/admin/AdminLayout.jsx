import { Link, Outlet, useLocation } from 'react-router-dom';
import { HiOutlineChartBar, HiOutlineCube, HiOutlineArchive, HiOutlineClipboardList, HiOutlineChartPie, HiOutlineBell, HiOutlineSearch } from 'react-icons/hi';

const sidebarLinks = [
  { icon: HiOutlineChartBar, label: 'Dashboard', path: '/admin' },
  { icon: HiOutlineCube, label: 'Inventory', path: '/admin/inventory' },
  { icon: HiOutlineArchive, label: 'Products', path: '/admin/products' },
  { icon: HiOutlineClipboardList, label: 'Purchase Orders', path: '/admin/purchase-orders' },
  { icon: HiOutlineChartPie, label: 'Analytics', path: '/admin/analytics' },
];

export default function AdminLayout() {
  const location = useLocation();

  return (
    <div className="flex h-screen bg-surface-light overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-border-light flex flex-col shrink-0">
        <div className="p-5 border-b border-border-light">
          <Link to="/admin" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-info flex items-center justify-center">
              <span className="text-white font-bold text-xs">IP</span>
            </div>
            <span className="text-lg font-bold text-text-dark-primary">InventoryPro</span>
          </Link>
        </div>

        <nav className="flex-1 p-3 space-y-1">
          {sidebarLinks.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link key={item.path} to={item.path} className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${isActive ? 'bg-info text-white' : 'text-text-dark-secondary hover:bg-gray-100'}`}>
                <item.icon className="w-5 h-5" /> {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-border-light space-y-2">
          <button className="w-full flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-white bg-info hover:bg-blue-600 transition-all">
            + New Product
          </button>
          <button className="w-full flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-text-dark-secondary border border-border-light hover:bg-gray-50 transition-all">
            ↓ Export Report
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-white border-b border-border-light flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center gap-4">
            <div className="relative">
              <HiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input placeholder="Search SKU or Product..." className="pl-9 pr-4 py-2 rounded-lg border border-border-light text-sm focus:outline-none focus:border-info w-72" />
            </div>
            <select className="rounded-lg border border-border-light px-3 py-2 text-sm focus:outline-none focus:border-info">
              <option>🏷️ All Brands</option>
              <option>FreshNaps</option>
              <option>Royal Marwadi</option>
            </select>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative"><HiOutlineBell className="w-5 h-5 text-gray-500" /><span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-error"></span></button>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-text-dark-primary">Admin User</span>
              <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-600">AU</div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-6 bg-gray-50">
          <Outlet />
        </main>

        <footer className="h-10 bg-white border-t border-border-light flex items-center justify-between px-6 text-xs text-gray-400 shrink-0">
          <span>© 2024 InventoryPro Admin. All rights reserved.</span>
          <div className="flex gap-4">
            <span>Support</span><span>System Status</span><span>API Docs</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
