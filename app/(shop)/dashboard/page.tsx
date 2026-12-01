'use client'

import Link from 'next/link'
import { AreaChart, DonutChart, BarChart, Sparkline } from '@/components/charts/Charts'

/* ============================================================
   SaaS-STYLE REVENUE DASHBOARD
   KPI cards + charts, modeled on modern SaaS analytics UIs
   ============================================================ */

const KPIS = [
  {
    label: 'Total Revenue', value: 'Rs 6,85,400', delta: '+12.5%', up: true,
    note: 'vs last month', icon: 'wallet', tint: 'bg-emerald-50 text-emerald-600',
    spark: [38, 42, 40, 46, 44, 50, 48, 55, 53, 60, 58, 66], color: '#10b981',
  },
  {
    label: 'Bills Today', value: '7', delta: '+3', up: true,
    note: 'Rs 45,200 collected', icon: 'receipt', tint: 'bg-sky-50 text-sky-600',
    spark: [3, 5, 4, 6, 5, 7, 6, 8, 7, 9, 8, 7], color: '#0ea5e9',
  },
  {
    label: 'Pending Dues', value: 'Rs 28,500', delta: '-8.2%', up: true,
    note: 'from 4 customers', icon: 'clock', tint: 'bg-amber-50 text-amber-600',
    spark: [52, 48, 50, 44, 46, 40, 42, 38, 36, 34, 33, 31], color: '#f59e0b',
  },
  {
    label: 'Low Stock', value: '4 items', delta: '2 critical', up: false,
    note: '29 products tracked', icon: 'alert', tint: 'bg-rose-50 text-rose-600',
    spark: [2, 3, 2, 4, 3, 5, 4, 4, 5, 4, 4, 4], color: '#f43f5e',
  },
]

const REVENUE = [42, 46, 44, 51, 48, 56, 53, 60, 57, 64, 68, 72]
const REVENUE_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const PAYMENTS = [
  { label: 'UPI', value: 63, color: '#10b981', amount: 'Rs 28,500' },
  { label: 'Cash', value: 28, color: '#0ea5e9', amount: 'Rs 12,700' },
  { label: 'Card', value: 9, color: '#f59e0b', amount: 'Rs 4,000' },
]

const WEEK = [
  { label: 'Mon', value: 38 }, { label: 'Tue', value: 52 }, { label: 'Wed', value: 44 },
  { label: 'Thu', value: 61 },
  { label: 'Fri', value: 55 }, { label: 'Sat', value: 72 }, { label: 'Sun', value: 45 },
]

const TOP_PRODUCTS = [
  { name: '75x36x5 32D (J) Mattress', sold: 18, pct: 90, revenue: 'Rs 2,70,000' },
  { name: 'P.C 48 Almirah (Mirror)', sold: 11, pct: 62, revenue: 'Rs 2,03,500' },
  { name: 'Cool Xpert Tower Cooler', sold: 14, pct: 55, revenue: 'Rs 96,600' },
  { name: 'Sofa Cushion 3+1+1 Set', sold: 9, pct: 40, revenue: 'Rs 54,000' },
  { name: '2.5ft Polish Double Door', sold: 7, pct: 30, revenue: 'Rs 45,500' },
]

const RECENT_BILLS = [
  { id: 1, number: 'MF-2026-0042', customer: 'Ramesh Kumar', total: 14500, status: 'paid', mode: 'UPI', time: '2 hrs ago' },
  { id: 2, number: 'MF-2026-0041', customer: 'Srinivas Reddy', total: 8200, status: 'partial', mode: 'Cash', time: '4 hrs ago' },
  { id: 3, number: 'MF-2026-0040', customer: 'Lakshmi Enterprises', total: 32000, status: 'paid', mode: 'UPI', time: '5 hrs ago' },
  { id: 4, number: 'MF-2026-0039', customer: 'Walk-in Customer', total: 4500, status: 'paid', mode: 'Card', time: '6 hrs ago' },
  { id: 5, number: 'MF-2026-0038', customer: 'Anjali Furniture Mart', total: 18500, status: 'pending', mode: 'Credit', time: 'Yesterday' },
]

const LOW_STOCK = [
  { name: '72x48x6 R/B Regular', stock: 2, cat: 'Mattress' },
  { name: 'P.C 48 Almirah (Mirror)', stock: 3, cat: 'Almirah' },
  { name: '2.5ft Special Beeding', stock: 2, cat: 'Dressing' },
  { name: 'Sofa Cushion 75x48', stock: 1, cat: 'Sofa' },
]

function KpiIcon({ name, tint }: { name: string; tint: string }) {
  const paths: Record<string, string> = {
    wallet: 'M3 7a2 2 0 012-2h12a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V7zm13 4h4',
    receipt: 'M9 12h6m-6 4h4m4 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.6a1 1 0 01.7.3l5.4 5.4a1 1 0 01.3.7V19a2 2 0 01-2 2z',
    clock: 'M12 8v4l2.5 2.5M12 3a9 9 0 100 18 9 9 0 000-18z',
    alert: 'M12 9v4m0 4h.01M10.3 3.9L2.6 17a2 2 0 001.7 3h15.4a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z',
  }
  return (
    <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${tint}`}>
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d={paths[name]} /></svg>
    </div>
  )
}

export default function DashboardPage() {
  const net = 685400 - 215300

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Revenue Overview</h1>
          <p className="text-sm text-slate-500 mt-1">Tuesday, 15 January · Siddipet showroom performance</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="pos-btn bg-white border border-slate-200 text-slate-600 hover:bg-slate-50">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M12 4v12m0 0l-4-4m4 4l4-4" /></svg>
            Export
          </button>
          <Link href="/billing/new" className="pos-btn pos-btn-primary" style={{ backgroundColor: '#059669' }}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
            Create Bill
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {KPIS.map(k => (
          <div key={k.label} className="bg-white rounded-2xl border border-slate-200/80 p-5 hover:shadow-md hover:shadow-slate-200/50 transition-all">
            <div className="flex items-start justify-between mb-3">
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wide pt-1">{k.label}</div>
              <KpiIcon name={k.icon} tint={k.tint} />
            </div>
            <div className="text-2xl font-bold text-slate-900">{k.value}</div>
            <div className="flex items-center justify-between mt-3">
              <div className="flex items-center gap-2 text-[11px]">
                <span className={`inline-flex items-center gap-1 font-bold px-1.5 py-0.5 rounded-md ${k.up ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                  {k.up ? '▲' : '▼'} {k.delta}
                </span>
                <span className="text-slate-400">{k.note}</span>
              </div>
              <Sparkline data={k.spark} color={k.color} width={72} height={28} />
            </div>
          </div>
        ))}
      </div>

      {/* Revenue chart + Payments donut */}
      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h3 className="font-bold text-slate-900">Revenue Analytics</h3>
              <p className="text-xs text-slate-400 mt-0.5">Monthly collections, last 12 months</p>
            </div>
            <div className="flex gap-1.5">
              {['1M', '6M', '1Y'].map(p => (
                <button key={p} className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-colors ${p === '1Y' ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'}`}>{p}</button>
              ))}
            </div>
          </div>
          <AreaChart data={REVENUE} color="#10b981" height={230} labels={REVENUE_LABELS} />
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 flex flex-col">
          <h3 className="font-bold text-slate-900">Payment Methods</h3>
          <p className="text-xs text-slate-400 mt-0.5 mb-5">Today's collection split</p>
          <div className="flex-1 flex items-center justify-center">
            <DonutChart segments={PAYMENTS} centerValue="Rs 45.2k" centerLabel="Collected" />
          </div>
          <div className="mt-5 space-y-2.5">
            {PAYMENTS.map(p => (
              <div key={p.label} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 text-slate-600">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: p.color }} />
                  {p.label}
                </span>
                <span className="flex items-center gap-3">
                  <span className="text-xs text-slate-400">{p.value}%</span>
                  <span className="font-semibold text-slate-900 w-20 text-right">{p.amount}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Weekly bars + Top products */}
      <div className="grid lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h3 className="font-bold text-slate-900">Weekly Sales</h3>
              <p className="text-xs text-slate-400 mt-0.5">Bills per day, this week</p>
            </div>
            <span className="badge badge-paid">+18% vs last week</span>
          </div>
          <BarChart data={WEEK} maxPx={120} />
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6">
          <div className="flex items-start justify-between mb-5">
            <div>
              <h3 className="font-bold text-slate-900">Top Products</h3>
              <p className="text-xs text-slate-400 mt-0.5">Best sellers this month</p>
            </div>
            <Link href="/products" className="text-xs font-semibold text-emerald-600 hover:text-emerald-700">View all →</Link>
          </div>
          <div className="space-y-4">
            {TOP_PRODUCTS.map(p => (
              <div key={p.name}>
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <span className="text-slate-700 font-medium truncate pr-3">{p.name}</span>
                  <span className="text-slate-900 font-bold whitespace-nowrap">{p.revenue}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600" style={{ width: p.pct + '%' }} />
                  </div>
                  <span className="text-[10px] font-semibold text-slate-400 w-9 text-right">{p.sold} sold</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent bills + Low stock */}
      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 overflow-hidden">
          <div className="flex items-center justify-between p-5 sm:px-6 border-b border-slate-100">
            <div>
              <h3 className="font-bold text-slate-900">Recent Transactions</h3>
              <p className="text-xs text-slate-400 mt-0.5">Latest 5 bills</p>
            </div>
            <Link href="/billing" className="text-xs font-semibold text-emerald-600 hover:text-emerald-700">View all →</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="pos-table">
              <thead>
                <tr>
                  <th>Bill</th><th>Customer</th><th>Mode</th><th>Amount</th><th>Status</th><th>Time</th>
                </tr>
              </thead>
              <tbody>
                {RECENT_BILLS.map(b => (
                  <tr key={b.id}>
                    <td><Link href={'/billing/' + b.id} className="font-semibold text-emerald-700 hover:underline">{b.number}</Link></td>
                    <td className="font-medium text-slate-800">{b.customer}</td>
                    <td><span className="text-xs text-slate-500">{b.mode}</span></td>
                    <td className="font-bold">Rs {b.total.toLocaleString('en-IN')}</td>
                    <td>
                      <span className={`badge ${b.status === 'paid' ? 'badge-paid' : b.status === 'partial' ? 'badge-partial' : 'badge-pending'}`}>
                        {b.status === 'paid' ? 'Paid' : b.status === 'partial' ? 'Partial' : 'Pending'}
                      </span>
                    </td>
                    <td className="text-xs text-slate-400 whitespace-nowrap">{b.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden">
          <div className="p-5 border-b border-slate-100">
            <h3 className="font-bold text-slate-900">Stock Alerts</h3>
            <p className="text-xs text-slate-400 mt-0.5">Below minimum threshold</p>
          </div>
          <div className="p-4 space-y-2.5">
            {LOW_STOCK.map(item => (
              <div key={item.name} className="flex items-center justify-between p-3 rounded-xl border border-amber-100 bg-amber-50/60">
                <div className="min-w-0 pr-2">
                  <div className="text-[13px] font-semibold text-slate-800 truncate">{item.name}</div>
                  <div className="text-[10px] uppercase tracking-wide text-slate-400 mt-0.5">{item.cat}</div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-base font-bold text-amber-600">{item.stock}</div>
                  <div className="text-[9px] text-slate-400">in stock</div>
                </div>
              </div>
            ))}
            <Link href="/products" className="block text-center text-xs font-semibold text-emerald-600 hover:text-emerald-700 pt-2">Manage inventory →</Link>
          </div>

          <div className="p-4 border-t border-slate-100">
            <div className="rounded-xl bg-slate-900 p-4 text-white">
              <div className="text-[10px] font-bold uppercase tracking-widest text-emerald-400 mb-1">Net Profit (Month)</div>
              <div className="text-2xl font-bold">Rs {net.toLocaleString('en-IN')}</div>
              <div className="text-[11px] text-slate-400 mt-1">68.6% margin after expenses</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
