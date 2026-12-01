'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

/* ============================================================
   DASHBOARD — Modern analytics overview
   ============================================================ */

type Stats = {
  todayRevenue: number
  todayBills: number
  totalProducts: number
  lowStockCount: number
  totalCustomers: number
  pendingDues: number
  monthRevenue: number
  monthExpenses: number
}

const MOCK_STATS: Stats = {
  todayRevenue: 45200,
  todayBills: 7,
  totalProducts: 29,
  lowStockCount: 4,
  totalCustomers: 156,
  pendingDues: 28500,
  monthRevenue: 685400,
  monthExpenses: 215300,
}

const RECENT_BILLS = [
  { id: 1, number: 'MF-2026-0042', customer: 'Ramesh Kumar', total: 14500, status: 'paid', time: '2 hrs ago' },
  { id: 2, number: 'MF-2026-0041', customer: 'Srinivas Reddy', total: 8200, status: 'partial', time: '4 hrs ago' },
  { id: 3, number: 'MF-2026-0040', customer: 'Lakshmi Enterprises', total: 32000, status: 'paid', time: '5 hrs ago' },
  { id: 4, number: 'MF-2026-0039', customer: 'Walk-in Customer', total: 4500, status: 'paid', time: '6 hrs ago' },
  { id: 5, number: 'MF-2026-0038', customer: 'Anjali Furniture', total: 18500, status: 'pending', time: 'Yesterday' },
]

const LOW_STOCK = [
  { name: '72x48x6" R/B Regular', stock: 2, category: 'Mattress' },
  { name: 'P.C 48 Almirah (Mirror)', stock: 3, category: 'Almirah' },
  { name: '2½ Feet Special Beeding', stock: 2, category: 'Dressing' },
  { name: 'Sofa Cushion 75x48', stock: 1, category: 'Sofa' },
]

function StatCard({ label, value, sub, icon, color, link }: { label: string; value: string; sub?: string; icon: string; color: string; link?: string }) {
  const content = (
    <div className="pos-card p-5 hover:shadow-md transition-all">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wide">{label}</div>
          <div className="text-2xl font-bold text-slate-900 mt-2">{value}</div>
          {sub && <div className="text-xs text-slate-400 mt-1">{sub}</div>}
        </div>
        <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center text-2xl shrink-0`}>{icon}</div>
      </div>
    </div>
  )
  return link ? <Link href={link}>{content}</Link> : content
}

export default function DashboardPage() {
  const [stats] = useState<Stats>(MOCK_STATS)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate data fetch
    const timer = setTimeout(() => setLoading(false), 300)
    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-slate-400 text-sm">Loading dashboard...</div>
      </div>
    )
  }

  const netProfit = stats.monthRevenue - stats.monthExpenses
  const marginPct = ((netProfit / stats.monthRevenue) * 100).toFixed(1)

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-sm text-slate-500 mt-1">Business overview & analytics</p>
        </div>
        <Link
          href="/billing/new"
          className="pos-btn pos-btn-primary shadow-sm"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          Create Bill
        </Link>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Today's Revenue" value={`₹${stats.todayRevenue.toLocaleString('en-IN')}`} sub={`${stats.todayBills} bills today`} icon="💰" color="bg-green-100" link="/billing" />
        <StatCard label="Month Revenue" value={`₹${stats.monthRevenue.toLocaleString('en-IN')}`} sub={`Expenses: ₹${stats.monthExpenses.toLocaleString('en-IN')}`} icon="📊" color="bg-blue-100" link="/reports" />
        <StatCard label="Pending Dues" value={`₹${stats.pendingDues.toLocaleString('en-IN')}`} sub={`${stats.totalCustomers} customers`} icon="⏳" color="bg-amber-100" link="/customers" />
        <StatCard label="Low Stock Alert" value={`${stats.lowStockCount} items`} sub={`${stats.totalProducts} total products`} icon="⚠️" color="bg-orange-100" link="/products" />
      </div>

      {/* Secondary Row */}
      <div className="grid lg:grid-cols-3 gap-4">
        {/* Net Profit Card */}
        <div className="pos-card p-5">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wide">Net Profit (This Month)</div>
          <div className="text-3xl font-bold text-green-600 mt-2">₹{netProfit.toLocaleString('en-IN')}</div>
          <div className="flex items-center gap-2 mt-3">
            <span className="badge badge-paid">{marginPct}% Margin</span>
            <span className="text-xs text-slate-400">After all expenses</span>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="pos-card p-5">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-3">Quick Actions</div>
          <div className="grid grid-cols-2 gap-2">
            <Link href="/billing/new" className="pos-btn bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs">🧾 New Bill</Link>
            <Link href="/products" className="pos-btn bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs">📦 Products</Link>
            <Link href="/customers" className="pos-btn bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs">👥 Customers</Link>
            <Link href="/expenses" className="pos-btn bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs">💸 Expenses</Link>
            <Link href="/quotations" className="pos-btn bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs">📋 Quotation</Link>
            <Link href="/reports" className="pos-btn bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs">📊 Reports</Link>
          </div>
        </div>

        {/* Payment Modes Today */}
        <div className="pos-card p-5">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-3">Today's Payments</div>
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 text-slate-600"><span className="w-2 h-2 rounded-full bg-green-500" /> UPI / Digital</span>
              <span className="font-semibold text-slate-900">₹28,500</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 text-slate-600"><span className="w-2 h-2 rounded-full bg-blue-500" /> Cash</span>
              <span className="font-semibold text-slate-900">₹12,700</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 text-slate-600"><span className="w-2 h-2 rounded-full bg-amber-500" /> Card</span>
              <span className="font-semibold text-slate-900">₹4,000</span>
            </div>
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs text-slate-400 font-medium">Total Collected</span>
              <span className="font-bold text-slate-900">₹45,200</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Bills + Low Stock */}
      <div className="grid lg:grid-cols-3 gap-4">
        {/* Recent Bills */}
        <div className="lg:col-span-2 pos-card overflow-hidden">
          <div className="flex items-center justify-between p-5 border-b border-slate-100">
            <div>
              <h3 className="font-bold text-base text-slate-900">Recent Bills</h3>
              <p className="text-xs text-slate-400 mt-0.5">Latest transactions</p>
            </div>
            <Link href="/billing" className="text-sm font-semibold text-amber-700 hover:text-amber-600">View All →</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="pos-table">
              <thead>
                <tr>
                  <th>Bill No.</th>
                  <th>Customer</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Time</th>
                </tr>
              </thead>
              <tbody>
                {RECENT_BILLS.map(bill => (
                  <tr key={bill.id}>
                    <td><Link href={`/billing/${bill.id}`} className="font-semibold text-amber-700 hover:underline">{bill.number}</Link></td>
                    <td className="font-medium">{bill.customer}</td>
                    <td className="font-bold">₹{bill.total.toLocaleString('en-IN')}</td>
                    <td>
                      <span className={`badge ${bill.status === 'paid' ? 'badge-paid' : bill.status === 'partial' ? 'badge-partial' : 'badge-pending'}`}>
                        {bill.status === 'paid' ? '✓ Paid' : bill.status === 'partial' ? '◐ Partial' : '✗ Pending'}
                      </span>
                    </td>
                    <td className="text-xs text-slate-400">{bill.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Low Stock Alert */}
        <div className="pos-card overflow-hidden">
          <div className="p-5 border-b border-slate-100">
            <h3 className="font-bold text-base text-slate-900">Low Stock Alert</h3>
            <p className="text-xs text-slate-400 mt-0.5">Items below threshold</p>
          </div>
          <div className="p-4 space-y-3">
            {LOW_STOCK.map(item => (
              <div key={item.name} className="flex items-center justify-between p-3 bg-orange-50 rounded-xl border border-orange-100">
                <div>
                  <div className="text-sm font-semibold text-slate-900">{item.name}</div>
                  <div className="text-xs text-slate-400 mt-0.5">{item.category}</div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-orange-600">{item.stock}</div>
                  <div className="text-[10px] text-slate-400">in stock</div>
                </div>
              </div>
            ))}
            <Link href="/products" className="block text-center text-sm font-semibold text-amber-700 hover:text-amber-600 pt-2">Manage Inventory →</Link>
          </div>
        </div>
      </div>
    </div>
  )
}