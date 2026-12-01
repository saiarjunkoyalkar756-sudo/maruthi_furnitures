'use client'

import Link from 'next/link'
import { AreaChart, DonutChart, BarChart, Sparkline } from '@/components/charts/Charts'

/* ============================================================
   SaaS Revenue Dashboard — Dribbble-grade analytics layout
   ============================================================ */

const KPIS = [
  {
    label: 'Total Revenue', value: 'Rs 6,85,400', delta: '+12.5%', up: true,
    note: 'vs last month', tint: 'bg-emerald-50 text-emerald-600',
    spark: [38, 42, 40, 46, 44, 50, 48, 55, 53, 60, 58, 66], color: '#10b981',
    icon: 'M3 7a2 2 0 012-2h12a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V7zm13 4h4',
  },
  {
    label: 'Bills Today', value: '7', delta: '+3', up: true,
    note: 'Rs 45,200 collected', tint: 'bg-sky-50 text-sky-600',
    spark: [3, 5, 4, 6, 5, 7, 6, 8, 7, 9, 8, 7], color: '#0ea5e9',
    icon: 'M9 12h6m-6 4h4m4 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.6a1 1 0 01.7.3l5.4 5.4a1 1 0 01.3.7V19a2 2 0 01-2 2z',
  },
  {
    label: 'Pending Dues', value: 'Rs 28,500', delta: '-8.2%', up: true,
    note: 'from 4 customers', tint: 'bg-amber-50 text-amber-600',
    spark: [52, 48, 50, 44, 46, 40, 42, 38, 36, 34, 33, 31], color: '#f59e0b',
    icon: 'M12 8v4l2.5 2.5M12 3a9 9 0 100 18 9 9 0 000-18z',
  },
  {
    label: 'Low Stock', value: '4 items', delta: '2 critical', up: false,
    note: '29 products tracked', tint: 'bg-rose-50 text-rose-600',
    spark: [2, 3, 2, 4, 3, 5, 4, 4, 5, 4, 4, 4], color: '#f43f5e',
    icon: 'M12 9v4m0 4h.01M10.3 3.9L2.6 17a2 2 0 001.7 3h15.4a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z',
  },
]

const REVENUE = [42, 46, 44, 51, 48, 56, 53, 60, 57, 64, 68, 72]
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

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

const RECENT = [
  { id: 1, number: 'MF-2026-0042', customer: 'Ramesh Kumar', total: 14500, status: 'paid', mode: 'UPI', time: '2 hrs ago', hue: 'bg-emerald-100 text-emerald-700' },
  { id: 2, number: 'MF-2026-0041', customer: 'Srinivas Reddy', total: 8200, status: 'partial', mode: 'Cash', time: '4 hrs ago', hue: 'bg-amber-100 text-amber-700' },
  { id: 3, number: 'MF-2026-0040', customer: 'Lakshmi Enterprises', total: 32000, status: 'paid', mode: 'UPI', time: '5 hrs ago', hue: 'bg-sky-100 text-sky-700' },
  { id: 4, number: 'MF-2026-0039', customer: 'Walk-in Customer', total: 4500, status: 'paid', mode: 'Card', time: '6 hrs ago', hue: 'bg-violet-100 text-violet-700' },
  { id: 5, number: 'MF-2026-0038', customer: 'Anjali Furniture Mart', total: 18500, status: 'pending', mode: 'Credit', time: 'Yesterday', hue: 'bg-rose-100 text-rose-700' },
]

const LOW_STOCK = [
  { name: '72x48x6 R/B Regular', stock: 2, cat: 'Mattress' },
  { name: 'P.C 48 Almirah (Mirror)', stock: 3, cat: 'Almirah' },
  { name: '2.5ft Special Beeding', stock: 2, cat: 'Dressing' },
  { name: 'Sofa Cushion 75x48', stock: 1, cat: 'Sofa' },
]

const EXPENSES = [
  { label: 'Rent', value: 15000, pct: 42 },
  { label: 'Freight', value: 4800, pct: 26 },
  { label: 'Utilities', value: 2400, pct: 18 },
]

function initials(name: string) {
  return name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase()
}

export default function DashboardPage() {
  return (
    <div className="space-y-5 animate-fade-in">
      {/* ===== Welcome banner ===== */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-700 via-emerald-600 to-teal-500 p-6 sm:p-8 text-white">
        <div className="absolute -top-10 -right-10 w-48 h-48 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute -bottom-14 right-32 w-40 h-40 rounded-full bg-emerald-300/20 blur-2xl" />
        <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-widest text-emerald-200 mb-1">Tuesday, 15 January</div>
            <h1 className="text-2xl sm:text-3xl font-bold">Good evening, Admin</h1>
            <p className="text-sm text-emerald-50/80 mt-1">Here is what is happening at the Siddipet showroom today.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                ['Collected today', 'Rs 45,200'],
                ['Bills', '7'],
                ['Dues', 'Rs 28,500'],
              ].map(([k, v]) => (
                <span key={k} className="inline-flex items-center gap-2 bg-white/15 backdrop-blur px-3.5 py-1.5 rounded-full text-xs">
                  <span className="text-emerald-100/80">{k}</span>
                  <span className="font-bold">{v}</span>
                </span>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <button className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/25 text-white text-sm font-semibold px-5 py-3 rounded-xl transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M12 4v12m0 0l-4-4m4 4l4-4" /></svg>
              Export
            </button>
            <Link href="/billing/new" className="inline-flex items-center gap-2 bg-white text-emerald-700 hover:bg-emerald-50 text-sm font-bold px-5 py-3 rounded-xl shadow-lg transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.4" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
              New Bill
            </Link>
          </div>
        </div>
      </div>

      {/* ===== KPI cards ===== */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {KPIS.map(k => (
          <div key={k.label} className="group bg-white rounded-2xl border border-slate-200/80 p-5 hover:border-emerald-200 hover:shadow-lg hover:shadow-emerald-100/40 transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{k.label}</span>
              <span className={`w-9 h-9 rounded-xl flex items-center justify-center ${k.tint}`}>
                <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d={k.icon} /></svg>
              </span>
            </div>
            <div className="text-[26px] leading-none font-bold text-slate-900 tracking-tight">{k.value}</div>
            <div className="mt-4 flex items-end justify-between gap-2">
              <div className="space-y-1">
                <span className={`inline-flex items-center gap-1 text-[11px] font-bold px-1.5 py-0.5 rounded-md ${k.up ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                  {k.up ? '▲' : '▼'} {k.delta}
                </span>
                <div className="text-[11px] text-slate-400">{k.note}</div>
              </div>
              <Sparkline data={k.spark} color={k.color} width={82} height={30} />
            </div>
          </div>
        ))}
      </div>

      {/* ===== Revenue + Payments ===== */}
      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
            <div>
              <h3 className="font-bold text-slate-900 text-lg">Revenue Analytics</h3>
              <div className="flex items-center gap-3 mt-1.5">
                <span className="text-2xl font-bold text-slate-900">Rs 68.5k</span>
                <span className="text-emerald-600">avg / month</span>
                <span className="badge badge-paid">▲ 12.5%</span>
              </div>
            </div>
            <div className="flex gap-1.5 bg-slate-50 p-1 rounded-xl">
              {['1M', '6M', '1Y'].map(p => (
                <button key={p} className={`px-3.5 py-1.5 rounded-lg text-[11px] font-bold transition-all ${p === '1Y' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-400 hover:text-slate-600'}`}>{p}</button>
              ))}
            </div>
          </div>
          <AreaChart data={REVENUE} color="#10b981" height={248} labels={MONTHS} />
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 flex flex-col">
          <h3 className="font-bold text-slate-900 text-lg">Payment Methods</h3>
          <p className="text-xs text-slate-400 mt-0.5 mb-4">Today's collection split</p>
          <div className="flex-1 flex items-center justify-center py-2">
            <DonutChart segments={PAYMENTS} centerValue="Rs 45.2k" centerLabel="Collected" />
          </div>
          <div className="mt-4 space-y-3">
            {PAYMENTS.map(p => (
              <div key={p.label} className="flex items-center justify-between">
                <span className="flex items-center gap-2.5 text-sm text-slate-600">
                  <span className="w-2.5 h-2.5 rounded-full ring-4 ring-white" style={{ backgroundColor: p.color }} />
                  {p.label}
                </span>
                <span className="flex items-center gap-3">
                  <span className="text-xs font-semibold text-slate-400">{p.value}%</span>
                  <span className="text-sm font-bold text-slate-900 w-[76px] text-right">{p.amount}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ===== Weekly + Top products ===== */}
      <div className="grid lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3 className="font-bold text-slate-900 text-lg">Weekly Sales</h3>
              <p className="text-xs text-slate-400 mt-0.5">Bills per day this week</p>
            </div>
            <span className="badge badge-paid">▲ 18% vs last week</span>
          </div>
          <BarChart data={WEEK} maxPx={118} activeIndex={5} />
        </div>

        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6">
          <div className="flex items-start justify-between mb-5">
            <div>
              <h3 className="font-bold text-slate-900 text-lg">Top Products</h3>
              <p className="text-xs text-slate-400 mt-0.5">Best sellers this month</p>
            </div>
            <Link href="/products" className="text-xs font-bold text-emerald-600 hover:text-emerald-700">View all →</Link>
          </div>
          <div className="space-y-4">
            {TOP_PRODUCTS.map((p, i) => (
              <div key={p.name} className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center text-[11px] font-bold text-slate-400 shrink-0">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-3 mb-1.5">
                    <span className="text-[13px] font-semibold text-slate-700 truncate">{p.name}</span>
                    <span className="text-[13px] font-bold text-slate-900 whitespace-nowrap">{p.revenue}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                      <div className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-emerald-600" style={{ width: p.pct + '%' }} />
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 w-11 text-right">{p.sold} sold</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ===== Transactions + side column ===== */}
      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200/80 overflow-hidden">
          <div className="flex items-center justify-between p-5 sm:px-6 border-b border-slate-100">
            <div>
              <h3 className="font-bold text-slate-900 text-lg">Recent Transactions</h3>
              <p className="text-xs text-slate-400 mt-0.5">Latest 5 bills</p>
            </div>
            <Link href="/billing" className="text-xs font-bold text-emerald-600 hover:text-emerald-700">View all →</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="pos-table">
              <thead>
                <tr>
                  <th>Customer</th><th>Bill</th><th>Mode</th><th>Amount</th><th>Status</th><th>Time</th>
                </tr>
              </thead>
              <tbody>
                {RECENT.map(b => (
                  <tr key={b.id}>
                    <td>
                      <div className="flex items-center gap-3">
                        <span className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${b.hue}`}>{initials(b.customer)}</span>
                        <span className="font-semibold text-slate-800 whitespace-nowrap">{b.customer}</span>
                      </div>
                    </td>
                    <td><Link href={'/billing/' + b.id} className="font-semibold text-emerald-700 hover:underline whitespace-nowrap">{b.number}</Link></td>
                    <td><span className="text-xs font-medium text-slate-500 bg-slate-50 px-2 py-1 rounded-md">{b.mode}</span></td>
                    <td className="font-bold whitespace-nowrap">Rs {b.total.toLocaleString('en-IN')}</td>
                    <td>
                      <span className={`badge ${b.status === 'paid' ? 'badge-paid' : b.status === 'partial' ? 'badge-partial' : 'badge-pending'}`}>
                        {b.status === 'paid' ? '● Paid' : b.status === 'partial' ? '● Partial' : '● Pending'}
                      </span>
                    </td>
                    <td className="text-xs text-slate-400 whitespace-nowrap">{b.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-4">
          {/* Stock alerts */}
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-bold text-slate-900 text-lg">Stock Alerts</h3>
                <p className="text-xs text-slate-400 mt-0.5">Below threshold</p>
              </div>
              <span className="badge badge-pending">4</span>
            </div>
            <div className="space-y-2">
              {LOW_STOCK.map(item => (
                <div key={item.name} className="flex items-center justify-between p-2.5 rounded-xl border border-amber-100 bg-amber-50/60">
                  <div className="min-w-0 pr-2">
                    <div className="text-[12px] font-semibold text-slate-800 truncate">{item.name}</div>
                    <div className="text-[9px] uppercase tracking-wide text-slate-400 mt-0.5">{item.cat}</div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-sm font-bold text-amber-600">{item.stock}</div>
                    <div className="text-[9px] text-slate-400">left</div>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/products" className="block text-center text-xs font-bold text-emerald-600 hover:text-emerald-700 pt-3">Manage inventory →</Link>
          </div>

          {/* Profit + expenses */}
          <div className="bg-slate-900 rounded-2xl p-5 text-white relative overflow-hidden">
            <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full bg-emerald-500/20 blur-xl" />
            <div className="relative">
              <div className="text-[10px] font-bold uppercase tracking-widest text-emerald-400 mb-1">Net Profit · Month</div>
              <div className="text-3xl font-bold tracking-tight">Rs 4,70,100</div>
              <div className="text-[11px] text-slate-400 mt-1">68.6% margin after expenses</div>
              <div className="mt-4 space-y-2.5">
                {EXPENSES.map(e => (
                  <div key={e.label}>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-slate-400">{e.label}</span>
                      <span className="font-semibold text-slate-200">Rs {e.value.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="h-1 rounded-full bg-white/10 overflow-hidden">
                      <div className="h-full rounded-full bg-emerald-400/80" style={{ width: e.pct + '%' }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
