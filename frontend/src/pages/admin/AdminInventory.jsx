import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineCube, HiOutlineExclamation, HiOutlineTruck, HiOutlineChartBar, HiOutlinePlus, HiOutlineDownload, HiOutlineFilter, HiOutlineViewGrid, HiViewList } from 'react-icons/hi';

const stats = [
  { label: 'TOTAL SKUS', value: '1,248', change: '+12 this week', color: '#22c55e', icon: HiOutlineCube },
  { label: 'LOW STOCK ALERTS', value: '42', change: '8 critical', color: '#f59e0b', icon: HiOutlineExclamation },
  { label: 'IN-TRANSIT ITEMS', value: '850', change: '3 shipments', color: '#3b82f6', icon: HiOutlineTruck },
  { label: 'STOCK VALUATION', value: '$142.5k', change: '+5.2%', color: '#7c3aed', icon: HiOutlineChartBar },
];

const inventoryData = [
  { sku: 'FN-B\nED-X\nL-001', name: 'Luxury Orthopedic Pet Bed', id: '#1293', brand: 'FreshNaps', brandColor: '#22c55e', category: 'Bedding', variants: 4, stock: 124, stockStatus: 'ok', reserved: 12, incoming: '+50', price: '$89.99', status: 'ACTIVE' },
  { sku: 'RM-C\nHW-S\nTK-02', name: 'Premium Yak Cheese Chews', id: '#2293', brand: 'Royal Marwadi', brandColor: '#7c3aed', category: 'Treats', variants: 2, stock: 15, stockStatus: 'critical', reserved: 5, incoming: '+200', price: '$14.50', status: 'ACTIVE' },
  { sku: 'FN-CL\nY-TG\nR-09', name: 'Interactive Plush Tiger', id: '#3293', brand: 'FreshNaps', brandColor: '#22c55e', category: 'Toys', variants: 1, stock: 42, stockStatus: 'low', reserved: 0, incoming: '-', price: '$19.99', status: 'ACTIVE' },
  { sku: 'RM-C\nLR-LT\nH-05', name: 'Handcrafted Leather Collar', id: '#4293', brand: 'Royal Marwadi', brandColor: '#7c3aed', category: 'Accessories', variants: 6, stock: 88, stockStatus: 'ok', reserved: 8, incoming: '-', price: '$45.00', status: 'ACTIVE' },
  { sku: 'FN-B\nWL-S\nLV-01', name: 'Stainless Steel Slow Feeder', id: '#5293', brand: 'FreshNaps', brandColor: '#22c55e', category: 'Feeding', variants: 3, stock: 0, stockStatus: 'critical', reserved: 0, incoming: '+100', price: '$24.99', status: 'DRAFT' },
  { sku: 'RM-H\nNS-A\nDJ-12', name: 'Adjustable Tactical Harness', id: '#6293', brand: 'Royal Marwadi', brandColor: '#7c3aed', category: 'Gear', variants: 5, stock: 67, stockStatus: 'ok', reserved: 14, incoming: '+25', price: '$55.00', status: 'ACTIVE' },
  { sku: 'FN-G\nOM-S\nHP-04', name: 'Lavender Calming Shampoo', id: '#7293', brand: 'FreshNaps', brandColor: '#22c55e', category: 'Grooming', variants: 2, stock: 12, stockStatus: 'low', reserved: 2, incoming: '+48', price: '$12.99', status: 'ACTIVE' },
  { sku: 'RM-T\nRT-BE\nEF-01', name: 'Dehydrated Beef Liver Bites', id: '#8293', brand: 'Royal Marwadi', brandColor: '#7c3aed', category: 'Treats', variants: 1, stock: 210, stockStatus: 'ok', reserved: 25, incoming: '-', price: '$9.99', status: 'ARCHIVE' },
];

function StockBar({ stock, status }) {
  const color = status === 'critical' ? '#ef4444' : status === 'low' ? '#f59e0b' : '#22c55e';
  const width = Math.min(100, (stock / 200) * 100);
  return (
    <div>
      <span className="text-xs font-medium">{stock} UNITS</span>
      <div className="w-16 h-1.5 bg-gray-100 rounded-full mt-1">
        <div className="h-full rounded-full" style={{ width: `${width}%`, background: color }}></div>
      </div>
      {status !== 'ok' && <span className="text-[10px] font-bold uppercase" style={{ color }}>{status === 'critical' ? 'CRITICAL STOCK' : 'LOW STOCK'}</span>}
    </div>
  );
}

export default function AdminInventory() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-text-dark-primary">Inventory Management</h1>
          <p className="text-text-dark-secondary">Manage and track stock levels for FreshNaps and Royal Marwadi SKUs.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border-light text-sm font-medium text-text-dark-secondary hover:bg-gray-50"><HiOutlineDownload className="w-4 h-4" /> Export CSV</button>
          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-info text-white text-sm font-medium hover:bg-blue-600"><HiOutlinePlus className="w-4 h-4" /> Add New Product</button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {stats.map((stat, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="bg-white rounded-xl border border-border-light p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-semibold text-gray-500 tracking-wider">{stat.label}</span>
              <stat.icon className="w-4 h-4" style={{ color: stat.color }} />
            </div>
            <p className="text-xl font-bold text-text-dark-primary">{stat.value}</p>
            <p className="text-xs" style={{ color: stat.color }}>{stat.change}</p>
          </motion.div>
        ))}
      </div>

      {/* Filter Bar */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <input placeholder="Quick search by SKU or Name..." className="w-72 rounded-lg border border-border-light px-4 py-2 text-sm focus:outline-none focus:border-info" />
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border-light text-sm text-text-dark-secondary hover:bg-gray-50">
            <HiOutlineFilter className="w-4 h-4" /> Filters <span className="ml-1 px-1.5 py-0.5 rounded bg-info text-white text-[10px] font-bold">3</span>
          </button>
        </div>
        <div className="flex items-center gap-3">
          <select className="rounded-lg border border-border-light px-3 py-2 text-sm focus:outline-none">
            <option>Sort: Last Updated</option>
            <option>Price: High to Low</option>
            <option>Stock: Low to High</option>
          </select>
          <div className="flex rounded-lg border border-border-light overflow-hidden">
            <button className="p-2 bg-info text-white"><HiOutlineViewGrid className="w-4 h-4" /></button>
            <button className="p-2 text-gray-400"><HiViewList className="w-4 h-4" /></button>
          </div>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-white rounded-xl border border-border-light overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border-light bg-gray-50">
              <th className="text-left px-4 py-3"><input type="checkbox" /></th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500">SKU ↕</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500">PRODUCT NAME</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500">BRAND</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500">CATEGORY</th>
              <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500">VARIANTS</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500">STOCK LEVEL</th>
              <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500">RESERVED</th>
              <th className="text-center px-4 py-3 text-xs font-semibold text-gray-500">INCOMING</th>
              <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500">PRICE</th>
              <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500">STATUS</th>
            </tr>
          </thead>
          <tbody>
            {inventoryData.map((item, i) => (
              <tr key={i} className="border-b border-border-light hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3"><input type="checkbox" /></td>
                <td className="px-4 py-3 text-xs text-gray-500 font-mono whitespace-pre-line">{item.sku}</td>
                <td className="px-4 py-3">
                  <p className="font-medium text-text-dark-primary">{item.name}</p>
                  <p className="text-xs text-gray-400">ID: {item.id}</p>
                </td>
                <td className="px-4 py-3 text-xs" style={{ color: item.brandColor }}>{item.brand}</td>
                <td className="px-4 py-3 text-xs text-gray-500">{item.category}</td>
                <td className="px-4 py-3 text-center text-xs">{item.variants}</td>
                <td className="px-4 py-3"><StockBar stock={item.stock} status={item.stockStatus} /></td>
                <td className="px-4 py-3 text-center text-xs">{item.reserved}</td>
                <td className="px-4 py-3 text-center text-xs" style={{ color: item.incoming !== '-' ? '#22c55e' : 'inherit' }}>{item.incoming}</td>
                <td className="px-4 py-3 text-right text-xs font-medium">{item.price}</td>
                <td className="px-4 py-3 text-right">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${item.status === 'ACTIVE' ? 'bg-green-50 text-green-600' : item.status === 'DRAFT' ? 'bg-orange-50 text-orange-600' : 'bg-red-50 text-red-600'}`}>
                    ● {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex items-center justify-between px-4 py-3 border-t border-border-light text-xs text-gray-500">
          <span>Showing 1-8 of 1,248 products</span>
          <div className="flex items-center gap-1">
            <button className="px-3 py-1 rounded border border-border-light hover:bg-gray-50">‹</button>
            <button className="px-3 py-1 rounded bg-info text-white font-bold">1</button>
            <button className="px-3 py-1 rounded border border-border-light hover:bg-gray-50">2</button>
            <button className="px-3 py-1 rounded border border-border-light hover:bg-gray-50">3</button>
            <span>...</span>
            <button className="px-3 py-1 rounded border border-border-light hover:bg-gray-50">156</button>
            <button className="px-3 py-1 rounded border border-border-light hover:bg-gray-50">›</button>
          </div>
        </div>
      </div>
    </div>
  );
}
