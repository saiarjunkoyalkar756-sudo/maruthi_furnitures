'use client'
import { useState, useMemo } from 'react'
import Link from 'next/link'
import { useBranch, BranchStore, StockTransfer } from '@/components/BranchContext'
import {
  IconBuildingStore,
  IconTransfer,
  IconPackage,
  IconReceipt,
  IconPrinter,
  IconPlus,
  IconTruck,
  IconCheck,
} from '@/components/Icons'

export default function BranchesPage() {
  const {
    branches,
    currentBranch,
    setCurrentBranch,
    addBranch,
    transfers,
    createTransfer,
    updateTransferStatus,
    isAdmin,
  } = useBranch()

  const [showAddBranchModal, setShowAddBranchModal] = useState(false)
  const [showTransferModal, setShowTransferModal] = useState(false)
  const [selectedTransferForPrint, setSelectedTransferForPrint] = useState<StockTransfer | null>(null)

  // New Branch Form
  const [newBranchName, setNewBranchName] = useState('')
  const [newBranchCode, setNewBranchCode] = useState('')
  const [newBranchRole, setNewBranchRole] = useState<'Sub-Branch Showroom' | 'Regional Warehouse'>('Sub-Branch Showroom')
  const [newBranchCity, setNewBranchCity] = useState('')
  const [newBranchAddress, setNewBranchAddress] = useState('')
  const [newBranchPhone, setNewBranchPhone] = useState('')
  const [newBranchEmail, setNewBranchEmail] = useState('')
  const [newBranchManager, setNewBranchManager] = useState('')
  const [newBranchCounters, setNewBranchCounters] = useState('2')
  const [newBranchStockPct, setNewBranchStockPct] = useState('25')

  // New Transfer Form
  const [transferSource, setTransferSource] = useState('parkal')
  const [transferDest, setTransferDest] = useState('siddipet')
  const [transferProduct, setTransferProduct] = useState('Cool Xpert 55L Aero Tower Air Cooler')
  const [transferQty, setTransferQty] = useState('10')
  const [transferVehicle, setTransferVehicle] = useState('TS 03 UB 4821')
  const [transferDriver, setTransferDriver] = useState('Ramesh Reddy')
  const [transferDriverPhone, setTransferDriverPhone] = useState('+91 9848123456')
  const [transferNotes, setTransferNotes] = useState('Stock replenishment for weekend demand.')

  const handleCreateBranch = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newBranchName.trim()) return alert('Please enter store branch name')

    addBranch({
      name: newBranchName.trim(),
      code: newBranchCode.trim() || `MF-${newBranchCity.toUpperCase().slice(0, 3)}-0${branches.length + 1}`,
      role: newBranchRole,
      city: newBranchCity.trim() || 'Telangana',
      address: newBranchAddress.trim(),
      phone: newBranchPhone.trim(),
      email: newBranchEmail.trim(),
      manager: newBranchManager.trim(),
      posTerminalId: `TERMINAL-${newBranchCode || 'SUB'}-01`,
      openingTime: '09:30 AM',
      closingTime: '09:30 PM',
      totalCounters: parseInt(newBranchCounters) || 2,
      stockSharePct: parseInt(newBranchStockPct) || 20,
    })

    setShowAddBranchModal(false)
    setNewBranchName('')
    setNewBranchCode('')
    setNewBranchAddress('')
    setNewBranchPhone('')
    setNewBranchEmail('')
    setNewBranchManager('')
  }

  const handleCreateTransfer = (e: React.FormEvent) => {
    e.preventDefault()
    const qty = parseInt(transferQty)
    if (!qty || qty <= 0) return alert('Please enter valid quantity')
    if (transferSource === transferDest) return alert('Source and destination cannot be the same store')

    const src = branches.find((b) => b.id === transferSource)
    const dst = branches.find((b) => b.id === transferDest)

    const created = createTransfer({
      sourceBranchId: transferSource,
      sourceBranchName: src?.name || 'Parkal Main Branch',
      destBranchId: transferDest,
      destBranchName: dst?.name || 'Siddipet Branch',
      productName: transferProduct,
      quantity: qty,
      vehicleNumber: transferVehicle,
      driverName: transferDriver,
      driverPhone: transferDriverPhone,
      notes: transferNotes,
    })

    setShowTransferModal(false)
    setSelectedTransferForPrint(created)
  }

  const printTransferGatePass = (tr: StockTransfer) => {
    const win = window.open('', '_blank', 'width=900,height=750')
    if (!win) return alert('Please allow popups for printing')

    win.document.write(`
<!DOCTYPE html>
<html>
<head>
  <title>Inter-Branch Stock Transfer Challan & Gate Pass — ${tr.transferCode}</title>
  <style>
    @page { size: A4 portrait; margin: 15mm; }
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; color: #1e293b; margin: 0; padding: 20px; line-height: 1.5; font-size: 13px; }
    .border-box { border: 2px solid #0f172a; padding: 24px; border-radius: 8px; }
    .header { text-align: center; border-bottom: 2px solid #e2e8f0; padding-bottom: 16px; margin-bottom: 20px; }
    .company { font-size: 20px; font-weight: 800; letter-spacing: -0.5px; text-transform: uppercase; color: #0f172a; }
    .title { font-size: 14px; font-weight: 700; color: #047857; text-transform: uppercase; margin-top: 4px; letter-spacing: 1px; }
    .meta-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 20px; font-size: 12px; }
    .meta-card { background: #f8fafc; border: 1px solid #e2e8f0; padding: 12px; border-radius: 6px; }
    .meta-title { font-weight: 700; text-transform: uppercase; color: #64748b; font-size: 10px; margin-bottom: 6px; }
    table { width: 100%; border-collapse: collapse; margin-bottom: 24px; }
    th { background: #0f172a; color: #ffffff; text-align: left; padding: 10px 12px; font-size: 11px; text-transform: uppercase; }
    td { padding: 12px; border-bottom: 1px solid #e2e8f0; font-size: 13px; }
    .sign-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 20px; margin-top: 48px; text-align: center; font-size: 11px; }
    .sign-line { border-top: 1px dashed #64748b; padding-top: 8px; font-weight: 600; color: #334155; }
    .badge { display: inline-block; padding: 3px 8px; background: #e0f2fe; color: #0369a1; border-radius: 4px; font-weight: bold; font-size: 11px; }
    @media print { button { display: none; } }
  </style>
</head>
<body>
  <div class="border-box">
    <div class="header">
      <div class="company">MARUTHI FURNITURES &amp; MATTRESSES ENTERPRISE</div>
      <div class="title">OFFICIAL INTER-BRANCH STOCK TRANSFER CHALLAN &amp; GATE PASS</div>
      <div style="font-size: 11px; color: #64748b; margin-top: 4px;">Admin Headquarters: Parkal-Huzurabad Road, Beside SVR Petrol Pump, Parkal - 506164 • +91 9866636335</div>
    </div>

    <div class="meta-grid">
      <div class="meta-card">
        <div class="meta-title">TRANSFER VOUCHER DETAILS</div>
        <div><strong>Transfer Ref:</strong> ${tr.transferCode}</div>
        <div><strong>Dispatch Date:</strong> ${tr.timestamp}</div>
        <div><strong>Movement Type:</strong> Inter-Branch Depot Transfer</div>
        <div><strong>Status:</strong> <span class="badge">${tr.status}</span></div>
      </div>

      <div class="meta-card">
        <div class="meta-title">LOGISTICS &amp; VEHICLE AUTHORIZATION</div>
        <div><strong>Vehicle Reg. No:</strong> ${tr.vehicleNumber}</div>
        <div><strong>Designated Driver:</strong> ${tr.driverName}</div>
        <div><strong>Driver Contact:</strong> ${tr.driverPhone}</div>
        <div><strong>Security Check:</strong> Gate Pass Verified</div>
      </div>
    </div>

    <div class="meta-grid">
      <div class="meta-card" style="border-left: 4px solid #059669;">
        <div class="meta-title">DISPATCH ORIGIN (SOURCE STORE)</div>
        <div style="font-size: 14px; font-weight: 700; color: #065f46;">${tr.sourceBranchName}</div>
        <div style="font-size: 11px; color: #475569; margin-top: 2px;">Warehouse Terminal Clearance Approved</div>
      </div>

      <div class="meta-card" style="border-left: 4px solid #0284c7;">
        <div class="meta-title">RECEIVING DESTINATION (TARGET STORE)</div>
        <div style="font-size: 14px; font-weight: 700; color: #075985;">${tr.destBranchName}</div>
        <div style="font-size: 11px; color: #475569; margin-top: 2px;">Inward Stock Acceptance Terminal</div>
      </div>
    </div>

    <table>
      <thead>
        <tr>
          <th style="width: 50px;">#</th>
          <th>Material / Product Description</th>
          <th style="width: 120px; text-align: center;">Unit of Measure</th>
          <th style="width: 100px; text-align: right;">Quantity</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>1</td>
          <td>
            <strong>${tr.productName}</strong>
            <div style="font-size: 11px; color: #64748b; margin-top: 2px;">Notes: ${tr.notes}</div>
          </td>
          <td style="text-align: center;">Piece / Set</td>
          <td style="text-align: right; font-size: 15px; font-weight: 800; color: #0f172a;">${tr.quantity}</td>
        </tr>
      </tbody>
    </table>

    <div style="background: #f1f5f9; padding: 12px; border-radius: 6px; font-size: 11px; color: #475569;">
      <strong>Transfer Compliance Terms:</strong> Goods dispatched under internal transit are the proprietary inventory of Maruthi Furnitures. Driver must verify physically before exiting gate. Receiving store manager must verify physical condition within 4 hours of arrival and stamp acknowledgment.
    </div>

    <div class="sign-grid">
      <div>
        <div style="height: 40px;"></div>
        <div class="sign-line">Dispatch Officer (Source Store)</div>
      </div>
      <div>
        <div style="height: 40px;"></div>
        <div class="sign-line">Transporter / Driver Signature</div>
      </div>
      <div>
        <div style="height: 40px;"></div>
        <div class="sign-line">Receiving Store Seal &amp; Incharge</div>
      </div>
    </div>
  </div>

  <script>window.onload = function() { setTimeout(function() { window.print(); }, 300); }<\/script>
</body>
</html>
    `)
    win.document.close()
  }

  return (
    <div className="space-y-8 select-none">
      {/* Top Banner: Master Admin Access */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-emerald-950 text-white rounded-2xl p-6 shadow-md border border-slate-700/60 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-amber-400/20 text-amber-300 border border-amber-400/40">
              👑 MASTER HEADQUARTERS ADMIN
            </span>
            <span className="text-xs font-mono text-emerald-300/80">
              All Sub-Branches & Stores Unlocked
            </span>
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight">
            Multi-Branch Stores & Regional Outlets Command Center
          </h1>
          <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
            As Master Administrator from the Parkal Headquarters, you possess unrestricted real-time visibility, POS terminal switching, stock dispatch, and consolidated audit access across all retail branch stores.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setShowTransferModal(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-sm"
          >
            <IconTransfer className="w-4 h-4" />
            <span>Inter-Branch Stock Transfer</span>
          </button>
          <button
            onClick={() => setShowAddBranchModal(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/20 transition-all"
          >
            <IconPlus className="w-4 h-4" />
            <span>Register Sub-Branch</span>
          </button>
        </div>
      </div>

      {/* Network KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Total Store Outlets</span>
            <IconBuildingStore className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="mt-2 text-2xl font-bold text-slate-900">{branches.length} Stores</div>
          <div className="mt-1 text-[11px] text-emerald-700 font-medium">100% Online & Synced</div>
        </div>

        <div className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Active Terminal View</span>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          </div>
          <div className="mt-2 text-xl font-bold text-slate-900 truncate">
            {currentBranch === 'all' ? 'All Stores (Consolidated)' : branches.find((b) => b.id === currentBranch)?.city || 'Parkal'}
          </div>
          <div className="mt-1 text-[11px] text-slate-500">
            {currentBranch === 'all' ? 'Master Audit Scope' : 'Single Store Filter Active'}
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Inter-Branch Transits</span>
            <IconTruck className="w-4 h-4 text-sky-600" />
          </div>
          <div className="mt-2 text-2xl font-bold text-slate-900">{transfers.length} Transfers</div>
          <div className="mt-1 text-[11px] text-sky-700 font-medium">Gate Pass Protected</div>
        </div>

        <div className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Consolidated Revenue</span>
            <IconReceipt className="w-4 h-4 text-amber-600" />
          </div>
          <div className="mt-2 text-2xl font-bold text-slate-900">₹18,45,000</div>
          <div className="mt-1 text-[11px] text-slate-500">Parkal + Sub-Branches</div>
        </div>
      </div>

      {/* Branch Stores Deep-Dive Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900">
            Live Retail Branch Stores ({branches.length})
          </h2>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-500">Quick Filter:</span>
            <button
              onClick={() => setCurrentBranch('all')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                currentBranch === 'all'
                  ? 'bg-slate-900 text-white shadow-2xs'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              All Stores (HQ View)
            </button>
            {branches.map((b) => (
              <button
                key={b.id}
                onClick={() => setCurrentBranch(b.id)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                  currentBranch === b.id
                    ? 'bg-emerald-700 text-white shadow-2xs'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                {b.city}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {branches.map((b) => {
            const isSelected = currentBranch === b.id || currentBranch === 'all'
            return (
              <div
                key={b.id}
                className={`bg-white rounded-2xl border transition-all duration-200 p-6 flex flex-col justify-between ${
                  currentBranch === b.id
                    ? 'border-emerald-600 ring-2 ring-emerald-600/20 shadow-md'
                    : 'border-slate-200/90 shadow-xs hover:border-slate-300'
                }`}
              >
                <div className="space-y-4">
                  {/* Top Bar of Card */}
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                          {b.code}
                        </span>
                        {b.isMain ? (
                          <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-200">
                            ⭐ HQ & Central Atelier
                          </span>
                        ) : (
                          <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-sky-100 text-sky-800 border border-sky-200">
                            Sub-Branch Showroom
                          </span>
                        )}
                        <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          Online
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 mt-2">{b.name}</h3>
                      <div className="text-xs text-slate-500 mt-0.5">{b.address}</div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-[10px] font-mono text-slate-400 block">Stock Share</span>
                      <span className="text-lg font-bold text-slate-900">{b.stockSharePct}%</span>
                    </div>
                  </div>

                  {/* Contact & Manager Details */}
                  <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50/80 p-3.5 rounded-xl border border-slate-100 font-mono">
                    <div>
                      <span className="text-slate-400 block text-[10px]">STORE MANAGER</span>
                      <span className="font-semibold text-slate-800">{b.manager}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">PHONE & WHATSAPP</span>
                      <span className="font-semibold text-slate-800">{b.phone.split(',')[0]}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">POS TERMINAL ID</span>
                      <span className="font-semibold text-slate-800">{b.posTerminalId}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">HOURS & COUNTERS</span>
                      <span className="font-semibold text-slate-800">
                        {b.openingTime} - {b.closingTime} ({b.totalCounters} Regs)
                      </span>
                    </div>
                  </div>

                  {/* Financial Metrics */}
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                      <span className="text-[10px] text-slate-500 uppercase block font-semibold">Today's Sales</span>
                      <span className="text-sm font-bold text-slate-900">
                        {b.id === 'parkal' ? '₹1,42,500' : '₹88,200'}
                      </span>
                    </div>
                    <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                      <span className="text-[10px] text-slate-500 uppercase block font-semibold">Invoices</span>
                      <span className="text-sm font-bold text-slate-900">
                        {b.id === 'parkal' ? '6 Orders' : '4 Orders'}
                      </span>
                    </div>
                    <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                      <span className="text-[10px] text-slate-500 uppercase block font-semibold">Cash Drawer</span>
                      <span className="text-sm font-bold text-emerald-800">
                        {b.id === 'parkal' ? '₹48,000' : '₹32,000'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Link
                      href="/products"
                      className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                    >
                      <IconPackage className="w-3.5 h-3.5 text-slate-500" />
                      <span>Stock</span>
                    </Link>
                    <Link
                      href="/billing"
                      className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                    >
                      <IconReceipt className="w-3.5 h-3.5 text-slate-500" />
                      <span>Ledger</span>
                    </Link>
                  </div>

                  <button
                    onClick={() => {
                      setCurrentBranch(b.id)
                      alert(`Switched POS context to: ${b.name}`)
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                      currentBranch === b.id
                        ? 'bg-emerald-800 text-white shadow-2xs'
                        : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                    }`}
                  >
                    <span>{currentBranch === b.id ? '✓ Current Terminal' : 'Access Store Terminal'}</span>
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Inter-Branch Logistics & Stock Movement */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <IconTransfer className="w-5 h-5 text-emerald-600" />
              <span>Inter-Branch Stock Movement & Gate Pass Register</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Official audit log of material dispatches between Parkal Headquarters and Sub-Branches.
            </p>
          </div>

          <button
            onClick={() => setShowTransferModal(true)}
            className="px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-200/70 flex items-center gap-1.5 transition-colors"
          >
            <IconPlus className="w-3.5 h-3.5" />
            <span>New Stock Dispatch</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                <th className="py-3 px-3">Pass Code</th>
                <th className="py-3 px-3">Source Store</th>
                <th className="py-3 px-3">Destination Store</th>
                <th className="py-3 px-3">Product Item</th>
                <th className="py-3 px-3 text-right">Qty</th>
                <th className="py-3 px-3">Vehicle & Driver</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3 text-right">Gate Pass</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {transfers.map((tr) => (
                <tr key={tr.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3 px-3 font-mono font-bold text-slate-900">{tr.transferCode}</td>
                  <td className="py-3 px-3 font-semibold text-slate-800">{tr.sourceBranchName.split(' ')[0]} HQ</td>
                  <td className="py-3 px-3 font-semibold text-slate-800">{tr.destBranchName.split(' ')[0]} Branch</td>
                  <td className="py-3 px-3 text-slate-800 max-w-xs truncate">{tr.productName}</td>
                  <td className="py-3 px-3 text-right font-bold text-slate-900">{tr.quantity}</td>
                  <td className="py-3 px-3 font-mono text-slate-600">
                    <div>{tr.vehicleNumber}</div>
                    <div className="text-[10px] text-slate-400">{tr.driverName}</div>
                  </td>
                  <td className="py-3 px-3">
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        tr.status === 'Received'
                          ? 'bg-emerald-100 text-emerald-800'
                          : tr.status === 'In Transit'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-sky-100 text-sky-800'
                      }`}
                    >
                      {tr.status}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right">
                    <button
                      onClick={() => printTransferGatePass(tr)}
                      title="Print Official Gate Pass"
                      className="p-1.5 text-slate-500 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg border border-transparent hover:border-emerald-200 transition-all inline-flex items-center gap-1"
                    >
                      <IconPrinter className="w-4 h-4" />
                      <span className="text-[11px] font-semibold">Print</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal: Register Sub-Branch */}
      {showAddBranchModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">
                Register New Sub-Branch Store
              </h3>
              <button
                onClick={() => setShowAddBranchModal(false)}
                className="text-slate-400 hover:text-slate-700 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateBranch} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2">
                  <label className="block text-slate-600 font-semibold mb-1">Branch Store Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Huzurabad Branch Showroom"
                    value={newBranchName}
                    onChange={(e) => setNewBranchName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 font-semibold mb-1">Branch Code</label>
                  <input
                    type="text"
                    placeholder="e.g. MF-HZB-03"
                    value={newBranchCode}
                    onChange={(e) => setNewBranchCode(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-emerald-500 uppercase"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 font-semibold mb-1">Store City</label>
                  <input
                    type="text"
                    placeholder="e.g. Huzurabad"
                    value={newBranchCity}
                    onChange={(e) => setNewBranchCity(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-slate-600 font-semibold mb-1">Full Showroom Address</label>
                  <input
                    type="text"
                    placeholder="e.g. Main Road, Opp Bus Stand, Huzurabad - 505468"
                    value={newBranchAddress}
                    onChange={(e) => setNewBranchAddress(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 font-semibold mb-1">Store Contact Phone</label>
                  <input
                    type="text"
                    placeholder="e.g. +91 9848012345"
                    value={newBranchPhone}
                    onChange={(e) => setNewBranchPhone(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-600 font-semibold mb-1">Store In-Charge / Manager</label>
                  <input
                    type="text"
                    placeholder="e.g. Srikanth Rao"
                    value={newBranchManager}
                    onChange={(e) => setNewBranchManager(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddBranchModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold"
                >
                  Save &amp; Activate Branch
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: New Stock Transfer */}
      {showTransferModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">
                Dispatch Inter-Branch Stock &amp; Gate Pass
              </h3>
              <button
                onClick={() => setShowTransferModal(false)}
                className="text-slate-400 hover:text-slate-700 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateTransfer} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-600 font-semibold mb-1">Source Store (Dispatch)</label>
                  <select
                    value={transferSource}
                    onChange={(e) => setTransferSource(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 font-semibold"
                  >
                    {branches.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-slate-600 font-semibold mb-1">Destination Store (Inward)</label>
                  <select
                    value={transferDest}
                    onChange={(e) => setTransferDest(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 font-semibold"
                  >
                    {branches.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-span-2">
                  <label className="block text-slate-600 font-semibold mb-1">Product Description</label>
                  <input
                    type="text"
                    required
                    value={transferProduct}
                    onChange={(e) => setTransferProduct(e.target.value)}
                    placeholder="e.g. Cool Xpert 55L Aero Tower Cooler / Teak Cot"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300"
                  />
                </div>

                <div>
                  <label className="block text-slate-600 font-semibold mb-1">Quantity (Units)</label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={transferQty}
                    onChange={(e) => setTransferQty(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 font-bold"
                  />
                </div>

                <div>
                  <label className="block text-slate-600 font-semibold mb-1">Vehicle Reg. No</label>
                  <input
                    type="text"
                    required
                    value={transferVehicle}
                    onChange={(e) => setTransferVehicle(e.target.value)}
                    placeholder="e.g. TS 03 UB 4821"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 uppercase"
                  />
                </div>

                <div>
                  <label className="block text-slate-600 font-semibold mb-1">Driver Name</label>
                  <input
                    type="text"
                    required
                    value={transferDriver}
                    onChange={(e) => setTransferDriver(e.target.value)}
                    placeholder="e.g. Ramesh Reddy"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300"
                  />
                </div>

                <div>
                  <label className="block text-slate-600 font-semibold mb-1">Driver Mobile Number</label>
                  <input
                    type="text"
                    required
                    value={transferDriverPhone}
                    onChange={(e) => setTransferDriverPhone(e.target.value)}
                    placeholder="e.g. +91 9848123456"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300"
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-slate-600 font-semibold mb-1">Dispatch Remarks</label>
                  <input
                    type="text"
                    value={transferNotes}
                    onChange={(e) => setTransferNotes(e.target.value)}
                    placeholder="e.g. Stock replenishment for customer reservations"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowTransferModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold flex items-center gap-1.5"
                >
                  <IconPrinter className="w-4 h-4" />
                  <span>Dispatch &amp; Generate Gate Pass</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
