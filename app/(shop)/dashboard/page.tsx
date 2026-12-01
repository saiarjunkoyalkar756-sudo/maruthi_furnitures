'use client'

import Link from 'next/link'
import { AreaChart, DonutChart, GroupedBarChart, Sparkline } from '@/components/charts/Charts'

/* ============================================================
   Fintech Analytics Dashboard — replicates the reference shot:
   pastel KPI cards, dual-series income/expense area chart,
   balance donut, grouped money-flow bars, avatar transactions
   ============================================================ */

const INK = '#101828'

const KPIS = [
  {
    label: 'Total Balance', value: 'Rs 8,24,900', delta: '+8.2%', up: true,
    note: 'All accounts combined', tint: 'bg-indigo-50 text-indigo-600 ring-indigo-100',
    spark: [52, 55, 54, 58, 57, 61, 60, 64, 63, 68, 70, 74], color: '#6172F3',
    icon: 'M3 7a2 2 0 012-2h12a2 2 0 012 2v10a2 2 0 01-2 2H5a2 2 0 01-2-2V7zm13 4h4',
  },
  {
    label: 'Total Income', value: 'Rs 6,85,400', delta: '+12.5%', up: true,
    note: 'Sales this month', tint: 'bg-green-50 text-green-600 ring-green-100',
    spark: [38, 42, 40, 46, 44, 50, 48, 55, 53, 60, 58, 66], color: '#12B76A',
    icon: 'M7 14l5-5 5 5M7 9l5-5 5 5M4 21h16a1 1 0 001-1v-4H3v4a1 1 0 001 1z',
  },
  {
    label: 'Total Expenses', value: 'Rs 2,15,300', delta: '-4.1%', up: true,
    note: 'Rent, freight, utilities', tint: 'bg-orange-50 text-orange-600 ring-orange-100',
    spark: [48, 46, 47, 44, 45, 42, 43, 40, 41, 39, 38, 37], color: '#F79009',
    icon: 'M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z',
  },
  {
    label: 'Pending Dues', value: 'Rs 28,500', delta: '-8.2%', up: true,
    note: 'From 4 customers', tint: 'bg-sky-50 text-sky-600 ring-sky-100',
    spark: [52, 48, 50, 44, 46, 40, 42, 38, 36, 34, 33, 31], color: '#2E90FA',
    icon: 'M12 8v4l2.5 2.5M12 3a9 9 0 100 18 9 9 0 000-18z',
  },
]

const INCOME = [42, 46, 44, 51, 48, 56, 53, 60, 57, 64, 68, 72]
const EXPENSES = [28, 30, 26, 33, 30, 36, 32, 38, 35, 41, 44, 46]
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const BALANCE_SEGMENTS = [
  { label: 'Income', value: 62, color: '#12B76A', amount: 'Rs 6,85,400' },
  { label: 'Expenses', value: 30, color: '#F79009', amount: 'Rs 2,15,300' },
  { label: 'Dues', value: 8, color: '#6172F3', amount: 'Rs 28,500' },
]

const WEEK_LABELS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const FLOW = [
  { color: '#6172F3', values: [38, 52, 44, 61, 55, 72, 45] },
  { color: '#E0EAFF', values: [18, 24, 20, 28, 25, 34, 22] },
]

const RECENT = [
  { id: 1, number: 'MF-2026-0042', customer: 'Ramesh Kumar', total: 14500, status: 'paid', mode: 'UPI', date: '15 Jan, 10:30', hue: 'bg-indigo-50 text-indigo-700' },
  { id: 2, number: 'MF-2026-0041', customer: 'Srinivas Reddy', total: 8200, status: 'partial', mode: 'Cash', date: '15 Jan, 08:15', hue: 'bg-amber-50 text-amber-700' },
  { id: 3, number: 'MF-2026-0040', customer: 'Lakshmi Enterprises', total: 32000, status: 'paid', mode: 'UPI', date: '14 Jan, 16:45', hue: 'bg-sky-50 text-sky-700' },
  { id: 4, number: 'MF-2026-0039', customer: 'Walk-in Customer', total: 4500, status: 'paid', mode: 'Card', date: '14 Jan, 14:20', hue: 'bg-violet-50 text-violet-700' },
  { id: 5, number: 'MF-2026-0038', customer: 'Anjali Furniture Mart', total: 18500, status: 'pending', mode: 'Credit', date: '13 Jan, 18:00', hue: 'bg-rose-50 text-rose-700' },
]

const LOW_STOCK = [
  { name: '72x48x6 R/B Regular', stock: 2, cat: 'Mattress' },
  { name: 'P.C 48 Almirah (Mirror)', stock: 3, cat: 'Almirah' },
  { name: '2.5ft Special Beeding', stock: 2, cat: 'Dressing' },
  { name: 'Sofa Cushion 75x48', stock: 1, cat: 'Sofa' },
]

const QUICK_ACTIONS = [
  { label: 'New Bill', href: '/billing/new', icon: 'M9 12h6m-6 4h4m4 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.6a1 1 0 01.7.3l5.4 5.4a1 1 0 01.3.7V19a2 2 0 01-2 2z', tint: 'bg-indigo-50 text-indigo-600' },
  { label: 'Add Product', href: '/products', icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4', tint: 'bg-green-50 text-green-600' },
  { label: 'Add Expense', href: '/expenses', icon: 'M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z', tint: 'bg-orange-50 text-orange-600' },
  { label: 'Broadcast', href: '/offers', icon: 'M11 5.9V19.2a1.8 1.8 0 01-3.4.6l-2.1-6.1M18 13a3 3 0 100-6M5.8 8.5A4.2 4.2 0 0010 4.1c0-.3 0-.7-.1-1C9.1 3 7.7 3 7.7 3H4.5a1 1 0 00-1 1v3.5c0 .3.1.6.2.8.7-.5 1.6-.8 2.1-.8z', tint: 'bg-violet-50 text-violet-600' },
]

const EXPENSES_BREAKDOWN = [
  { label: 'Shop Rent', value: 15000, pct: 42 },
  { label: 'Freight & Transport', value: 4800, pct: 26 },
  { label: 'Utilities', value: 2400, pct: 18 },
]

function initials(name: string) {
  return name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase()
}

export default function DashboardPage() {
  return (
    <div className="space-y-5 animate-fade-in">
      {/* ===== Page header ===== */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-[22px] font-bold text-slate-900" style={{ color: INK }}>Analytics Overview</h1>
          <p className="text-sm text-slate-500 mt-1">Track sales, cash flow and inventory health.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="inline-flex items-center gap-2 bg-white border border-slate-200 text-sm font-semibold text-slate-600 px-4 py-2.5 rounded-xl hover:bg-slate-50 transition-colors">
            This month
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
          </button>
          <button className="inline-flex items-center gap-2 bg-white border border-slate-200 text-sm font-semibold text-slate-600 px-4 py-2.5 rounded-xl hover:bg-slate-50 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M12 4v12m0 0l-4-4m4 4l4-4" /></svg>
            Export
          </button>
        </div>
      </div>

      {/* ===== KPI cards (pastel fintech style) ===== */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {KPIS.map(k => (
          <div key={k.label} className="bg-white rounded-[20px] border border-slate-200/70 p-5 hover:shadow-lg hover:shadow-slate-200/60 hover:-translate-y-0.5 transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <span className={`w-10 h-10 rounded-xl flex items-center justify-center ring-4 ${k.tint}`}>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d={k.icon} /></svg>
              </span>
              <span className={`inline-flex items-center gap-1 text-[11px] font-bold px-2 py-1 rounded-lg ${k.up ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                {k.up ? '↑' : '↓'} {k.delta}
              </span>
            </div>
            <div className="text-[22px] leading-none font-bold text-slate-900 tracking-tight">{k.value}</div>
            <div className="text-xs text-slate-400 mt-2">{k.label} · {k.note}</div>
            <div className="mt-3"><Sparkline data={k.spark} color={k.color} width={140} height={36} /></div>
          </div>
        ))}
      </div>

      {/* ===== Income vs Expenses chart + Balance donut ===== */}
      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-white rounded-[20px] border border-slate-200/70 p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4 mb-2">
            <div>
              <h3 className="font-bold text-slate-900 text-lg">Income Analytics</h3>
              <p className="text-xs text-slate-400 mt-0.5">Monthly collections vs operating expenses</p>
            </div>
            <div className="flex gap-1.5 bg-slate-50 p-1 rounded-xl">
              {['1M', '6M', '1Y'].map(p => (
                <button key={p} className={`px-3.5 py-1.5 rounded-lg text-[11px] font-bold transition-all ${p === '1Y' ? 'bg-white shadow-sm text-slate-900' : 'text-slate-400 hover:text-slate-600'}`}>{p}</button>
              ))}
            </div>
          </div>

          {/* legend */}
          <div className="flex items-center gap-5 mb-1">
            <span className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <span className="w-2.5 h-2.5 rounded-full bg-green-500" /> Income
            </span>
            <span className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <span className="w-2.5 h-2.5 rounded-full bg-orange-400" /> Expenses
            </span>
          </div>

          <AreaChart
            series={[
              { data: INCOME, color: '#12B76A' },
              { data: EXPENSES, color: '#F79009' },
            ]}
            labels={MONTHS}
            height={300}
          />
        </div>

        <div className="bg-white rounded-[20px] border border-slate-200/70 p-5 sm:p-6 flex flex-col">
          <h3 className="font-bold text-slate-900 text-lg">Total Balance</h3>
          <p className="text-xs text-slate-400 mt-0.5 mb-2">Where your money sits</p>
          <div className="flex-1 flex items-center justify-center py-3">
            <DonutChart segments={BALANCE_SEGMENTS} centerValue="Rs 4.7L" centerLabel="Net Savings" />
          </div>
          <div className="mt-2 space-y-3">
            {BALANCE_SEGMENTS.map(p => (
              <div key={p.label} className="flex items-center justify-between">
                <span className="flex items-center gap-2.5 text-sm text-slate-600">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: p.color }} />
                  {p.label}
                </span>
                <span className="flex items-center gap-3">
                  <span className="text-xs font-semibold text-slate-400">{p.value}%</span>
                  <span className="text-sm font-bold text-slate-900 w-[80px] text-right">{p.amount}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ===== Money flow + Quick actions ===== */}
      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-white rounded-[20px] border border-slate-200/70 p-5 sm:p-6">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="font-bold text-slate-900 text-lg">Money Flow</h3>
              <p className="text-xs text-slate-400 mt-0.5">Bills raised vs expenses, this week</p>
            </div>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-2 text-xs font-medium text-slate-500"><span className="w-2.5 h-2.5 rounded-full bg-indigo-500" /> Bills</span>
              <span className="flex items-center gap-2 text-xs font-medium text-slate-500"><span className="w-2.5 h-2.5 rounded-full bg-indigo-200" /> Expenses</span>
            </div>
          </div>
          <GroupedBarChart labels={WEEK_LABELS} series={FLOW} height={150} />
        </div>

        <div className="bg-white rounded-[20px] border border-slate-200/70 p-5 sm:p-6">
          <h3 className="font-bold text-slate-900 text-lg">Quick Actions</h3>
          <p className="text-xs text-slate-400 mt-0.5 mb-4">Jump straight in</p>
          <div className="grid grid-cols-2 gap-3">
            {QUICK_ACTIONS.map(a => (
              <Link key={a.label} href={a.href} className="flex flex-col items-center gap-2 rounded-2xl border border-slate-100 hover:border-indigo-200 hover:bg-indigo-50/40 p-4 transition-all">
                <span className={`w-10 h-10 rounded-xl flex items-center justify-center ${a.tint}`}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d={a.icon} /></svg>
                </span>
                <span className="text-xs font-semibold text-slate-700 text-center">{a.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* ===== Transactions + right column ===== */}
      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-white rounded-[20px] border border-slate-200/70 overflow-hidden">
          <div className="flex items-center justify-between p-5 sm:px-6 border-b border-slate-100">
            <div>
              <h3 className="font-bold text-slate-900 text-lg">Recent Transactions</h3>
              <p className="text-xs text-slate-400 mt-0.5">Latest billing activity</p>
            </div>
            <Link href="/billing" className="text-xs font-bold text-indigo-600 hover:text-indigo-700">View all →</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="pos-table">
              <thead>
                <tr>
                  <th>Customer</th><th>Bill</th><th>Date</th><th>Amount</th><th>Status</th>
                </tr>
              </thead>
              <tbody>
                {RECENT.map(b => (
                  <tr key={b.id}>
                    <td>
                      <div className="flex items-center gap-3">
                        <span className={`w-9 h-9 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${b.hue}`}>{initials(b.customer)}</span>
                        <div>
                          <div className="font-semibold text-slate-800 whitespace-nowrap">{b.customer}</div>
                          <div className="text-[11px] text-slate-400">{b.mode}</div>
                        </div>
                      </div>
                    </td>
                    <td><Link href={'/billing/' + b.id} className="font-semibold text-indigo-600 hover:underline whitespace-nowrap">{b.number}</Link></td>
                    <td className="text-xs text-slate-400 whitespace-nowrap">{b.date}</td>
                    <td className="font-bold whitespace-nowrap">Rs {b.total.toLocaleString('en-IN')}</td>
                    <td>
                      <span className={`badge ${b.status === 'paid' ? 'badge-paid' : b.status === 'partial' ? 'badge-partial' : 'badge-pending'}`}>
                        ● {b.status === 'paid' ? 'Completed' : b.status === 'partial' ? 'Partial' : 'Pending'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-4">
          {/* Stock alerts */}
          <div className="bg-white rounded-[20px] border border-slate-200/70 p-5">
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-bold text-slate-900 text-lg">Stock Alerts</h3>
                <p className="text-xs text-slate-400 mt-0.5">Below reorder level</p>
              </div>
              <span className="badge badge-pending">4</span>
            </div>
            <div className="space-y-2">
              {LOW_STOCK.map(item => (
                <div key={item.name} className="flex items-center justify-between p-3 rounded-xl border border-orange-100 bg-orange-50/50">
                  <div className="min-w-0 pr-2">
                    <div className="text-[12px] font-semibold text-slate-800 truncate">{item.name}</div>
                    <div className="text-[9px] uppercase tracking-wide text-slate-400 mt-0.5">{item.cat}</div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-sm font-bold text-orange-500">{item.stock}</div>
                    <div className="text-[9px] text-slate-400">left</div>
                  </div>
                </div>
              ))}
            </div>
            <Link href="/products" className="block text-center text-xs font-bold text-indigo-600 hover:text-indigo-700 pt-3">Manage inventory →</Link>
          </div>

          {/* Net profit */}
          <div className="rounded-[20px] bg-gradient-to-br from-slate-900 to-slate-800 p-5 text-white relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-indigo-500/25 blur-2xl" />
            <div className="relative">
              <div className="text-[10px] font-bold uppercase tracking-widest text-indigo-300 mb-1">Net Profit · January</div>
              <div className="text-3xl font-bold tracking-tight">Rs 4,70,100</div>
              <div className="text-[11px] text-slate-400 mt-1">68.6% margin · after all expenses</div>
              <div className="mt-4 space-y-2.5">
                {EXPENSES_BREAKDOWN.map(e => (
                  <div key={e.label}>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-slate-400">{e.label}</span>
                      <span className="font-semibold text-slate-200">Rs {e.value.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <div className="h-full rounded-full bg-indigo-400" style={{ width: e.pct + '%' }} />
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
