'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

/* ============================================================
   BILLING LIST — Modern invoice management
   ============================================================ */

type Bill = {
  id: number
  billNumber: string
  customerName: string
  customerPhone: string
  total: number
  amountPaid: number
  status: 'paid' | 'partial' | 'pending'
  pricingType: 'retail' | 'wholesale'
  createdAt: string
}

const MOCK_BILLS: Bill[] = [
  { id: 1, billNumber: 'MF-2026-0042', customerName: 'Ramesh Kumar', customerPhone: '9908267125', total: 14500, amountPaid: 14500, status: 'paid', pricingType: 'retail', createdAt: '2026-01-15T10:30:00' },
  { id: 2, billNumber: 'MF-2026-0041', customerName: 'Srinivas Reddy', customerPhone: '9876543210', total: 8200, amountPaid: 5000, status: 'partial', pricingType: 'retail', createdAt: '2026-01-15T08:15:00' },
  { id: 3, billNumber: 'MF-2026-0040', customerName: 'Lakshmi Enterprises', customerPhone: '9123456789', total: 32000, amountPaid: 32000, status: 'paid', pricingType: 'wholesale', createdAt: '2026-01-14T16:45:00' },
  { id: 4, billNumber: 'MF-2026-0039', customerName: 'Walk-in Customer', customerPhone: '', total: 4500, amountPaid: 4500, status: 'paid', pricingType: 'retail', createdAt: '2026-01-14T14:20:00' },
  { id: 5, billNumber: 'MF-2026-0038', customerName: 'Anjali Furniture Mart', customerPhone: '9887766554', total: 18500, amountPaid: 0, status: 'pending', pricingType: 'wholesale', createdAt: '2026-01-13T18:00:00' },
  { id: 6, billNumber: 'MF-2026-0037', customerName: 'Venkat Rao', customerPhone: '9012345678', total: 6700, amountPaid: 6700, status: 'paid', pricingType: 'retail', createdAt: '2026-01-13T11:30:00' },
  { id: 7, billNumber: 'MF-2026-0036', customerName: 'Mahesh Traders', customerPhone: '9345678901', total: 24500, amountPaid: 15000, status: 'partial', pricingType: 'wholesale', createdAt: '2026-01-12T15:45:00' },
  { id: 8, billNumber: 'MF-2026-0035', customerName: 'Sai Krishna', customerPhone: '9786543210', total: 3000, amountPaid: 3000, status: 'paid', pricingType: 'retail', createdAt: '2026-01-12T09:00:00' },
]

const STATUS_FILTERS = [
  { key: 'all', label: 'All Bills' },
  { key: 'paid', label: 'Paid' },
  { key: 'partial', label: 'Partial' },
  { key: 'pending', label: 'Pending' },
]

export default function BillingPage() {
  const [bills, setBills] = useState<Bill[]>(MOCK_BILLS)
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 300)
    return () => clearTimeout(timer)
  }, [])

  const filtered = bills.filter(b => {
    const matchesSearch = !search ||
      b.billNumber.toLowerCase().includes(search.toLowerCase()) ||
      b.customerName.toLowerCase().includes(search.toLowerCase()) ||
      b.customerPhone.includes(search)
    const matchesStatus = statusFilter === 'all' || b.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const totalRevenue = filtered.reduce((sum, b) => sum + b.total, 0)
  const totalCollected = filtered.reduce((sum, b) => sum + b.amountPaid, 0)
  const totalDues = totalRevenue - totalCollected

  if (loading) {
    return <div className="flex items-center justify-center h-96 text-slate-400 text-sm">Loading bills...</div>
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Billing</h1>
          <p className="text-sm text-slate-500 mt-1">Manage invoices, payments & receipts</p>
        </div>
        <Link href="/billing/new" className="pos-btn pos-btn-primary shadow-sm">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          Create New Bill
        </Link>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-4">
        <div className="pos-card p-4">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wide">Total Revenue</div>
          <div className="text-xl font-bold text-slate-900 mt-1">₹{totalRevenue.toLocaleString('en-IN')}</div>
          <div className="text-xs text-slate-400 mt-0.5">{filtered.length} bills</div>
        </div>
        <div className="pos-card p-4">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wide">Collected</div>
          <div className="text-xl font-bold text-green-600 mt-1">₹{totalCollected.toLocaleString('en-IN')}</div>
          <div className="text-xs text-slate-400 mt-0.5">Received payments</div>
        </div>
        <div className="pos-card p-4">
          <div className="text-xs font-bold text-slate-500 uppercase tracking-wide">Pending Dues</div>
          <div className="text-xl font-bold text-amber-600 mt-1">₹{totalDues.toLocaleString('en-IN')}</div>
          <div className="text-xs text-slate-400 mt-0.5">Outstanding balance</div>
        </div>
      </div>

      {/* Toolbar: Search + Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          <input
            type="text"
            placeholder="Search by bill number, customer name, or phone..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 ring-theme focus:border-transparent bg-white"
          />
        </div>
        <div className="flex items-center gap-2">
          {STATUS_FILTERS.map(f => (
            <button
              key={f.key}
              onClick={() => setStatusFilter(f.key)}
              className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                statusFilter === f.key
                  ? 'bg-slate-900 text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-400'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Bills Table */}
      <div className="pos-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="pos-table">
            <thead>
              <tr>
                <th>Bill No.</th>
                <th>Customer</th>
                <th>Type</th>
                <th>Total</th>
                <th>Paid</th>
                <th>Balance</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={9} className="text-center py-12 text-slate-400">
                    No bills found. <Link href="/billing/new" className="text-amber-700 font-semibold hover:underline">Create a new bill →</Link>
                  </td>
                </tr>
              ) : (
                filtered.map(bill => {
                  const balance = bill.total - bill.amountPaid
                  return (
                    <tr key={bill.id} className="animate-slide-in">
                      <td>
                        <Link href={`/billing/${bill.id}`} className="font-semibold text-amber-700 hover:underline">
                          {bill.billNumber}
                        </Link>
                      </td>
                      <td>
                        <div className="font-medium text-slate-900">{bill.customerName}</div>
                        {bill.customerPhone && <div className="text-xs text-slate-400">{bill.customerPhone}</div>}
                      </td>
                      <td>
                        <span className={`badge ${bill.pricingType === 'wholesale' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                          {bill.pricingType === 'wholesale' ? '🏢 Wholesale' : '🛍️ Retail'}
                        </span>
                      </td>
                      <td className="font-bold">₹{bill.total.toLocaleString('en-IN')}</td>
                      <td className="text-green-600 font-semibold">₹{bill.amountPaid.toLocaleString('en-IN')}</td>
                      <td className={balance > 0 ? 'text-amber-600 font-semibold' : 'text-slate-400'}>
                        {balance > 0 ? `₹${balance.toLocaleString('en-IN')}` : '—'}
                      </td>
                      <td>
                        <span className={`badge ${bill.status === 'paid' ? 'badge-paid' : bill.status === 'partial' ? 'badge-partial' : 'badge-pending'}`}>
                          {bill.status === 'paid' ? '✓ Paid' : bill.status === 'partial' ? '◐ Partial' : '✗ Pending'}
                        </span>
                      </td>
                      <td className="text-xs text-slate-400">
                        {new Date(bill.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                      </td>
                      <td>
                        <div className="flex items-center gap-2">
                          <Link
                            href={`/billing/${bill.id}`}
                            className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 hover:text-slate-700 transition-colors"
                            title="View / Print"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                          </Link>
                          {bill.customerPhone && (
                            <a
n                              href={`https://wa.me/91${bill.customerPhone}?text=${encodeURIComponent(`Hello ${bill.customerName}, your bill ${bill.billNumber} for ₹${bill.total} is ${bill.status}.`)}`}
                              target="_blank"
                              className="p-1.5 rounded-lg hover:bg-green-50 text-slate-500 hover:text-green-600 transition-colors"
                              title="Send on WhatsApp"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                            </a>
                          )}
                        </div>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}