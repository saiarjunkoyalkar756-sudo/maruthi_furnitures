'use client'
import { useEffect, useState, useRef } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { IconPlus, IconReceipt, IconBuildingStore } from './Icons'
import { useTheme, THEMES, ThemeId } from './ThemeProvider'
import { useBranch } from './BranchContext'

export default function TopBar() {
  const pathname = usePathname()
  const router = useRouter()
  const { theme, setTheme, themeInfo } = useTheme()
  const { branches, currentBranch, currentBranchInfo, setCurrentBranch } = useBranch()

  const [showThemeMenu, setShowThemeMenu] = useState(false)
  const [showBranchMenu, setShowBranchMenu] = useState(false)
  const [loggingOut, setLoggingOut] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const branchMenuRef = useRef<HTMLDivElement>(null)

  const handleLogout = async () => {
    setLoggingOut(true)
    try {
      await fetch('/api/auth/logout', { method: 'POST' })
    } catch (e) {
      console.error(e)
    }
    localStorage.removeItem('maruthi_user')
    document.cookie = 'maruthi_auth_token=; Max-Age=0; path=/;'
    document.cookie = 'maruthi_session=; Max-Age=0; path=/;'
    router.push('/login')
    router.refresh()
  }

  const [time, setTime] = useState('')
  const [date, setDate] = useState('')

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setTime(
        now.toLocaleTimeString('en-IN', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        })
      )
      setDate(
        now.toLocaleDateString('en-IN', {
          weekday: 'short',
          day: '2-digit',
          month: 'short',
        })
      )
    }
    updateTime()
    const timer = setInterval(updateTime, 1000)
    return () => clearInterval(timer)
  }, [])

  // Close dropdowns on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setShowThemeMenu(false)
      }
      if (branchMenuRef.current && !branchMenuRef.current.contains(e.target as Node)) {
        setShowBranchMenu(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const getPageTitle = (p: string) => {
    if (p === '/dashboard') return 'Dashboard Overview'
    if (p.startsWith('/branches')) return 'Multi-Branch Stores Command'
    if (p.startsWith('/billing/new')) return 'Point of Sale (POS Register)'
    if (p.startsWith('/billing')) return 'Invoices & Ledger'
    if (p.startsWith('/quotations')) return 'Estimates & Quotations'
    if (p.startsWith('/products')) return 'Inventory & Stock Catalog'
    if (p.startsWith('/customers')) return 'Customer Khata Ledger'
    if (p.startsWith('/expenses')) return 'Shop Expenses & Margin'
    if (p.startsWith('/reports')) return 'Business Reports & P&L'
    if (p.startsWith('/offers')) return 'WhatsApp Offers & Broadcast'
    return 'Maruthi Furnitures'
  }

  return (
    <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-sm border-b border-zinc-200/90 px-6 py-2.5 flex items-center justify-between select-none">
      {/* Page Title & Branch Switcher */}
      <div className="flex items-center gap-3">
        <h1 className="text-sm font-bold text-zinc-900 tracking-tight">
          {getPageTitle(pathname)}
        </h1>

        {/* Executive Multi-Branch Dropdown Selector */}
        <div className="relative" ref={branchMenuRef}>
          <button
            type="button"
            onClick={() => setShowBranchMenu(!showBranchMenu)}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 hover:bg-emerald-100/80 text-emerald-900 border border-emerald-200/80 transition-all shadow-2xs"
            title="Switch Branch Store Context"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-bold">
              {currentBranch === 'all'
                ? 'All Stores (Consolidated HQ)'
                : currentBranchInfo?.name || 'Parkal Main Branch'}
            </span>
            <svg
              className={`w-3 h-3 text-emerald-700 transition-transform ${showBranchMenu ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {showBranchMenu && (
            <div className="absolute left-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-zinc-200 p-2 z-50 animate-in fade-in zoom-in-95">
              <div className="px-3 py-2 border-b border-zinc-100 flex items-center justify-between">
                <div>
                  <div className="text-[11px] font-bold text-zinc-900 uppercase tracking-wider flex items-center gap-1.5">
                    <span>👑 Master Admin Store Switcher</span>
                  </div>
                  <div className="text-[10px] text-zinc-400">
                    Switch active store view or monitor all stores
                  </div>
                </div>
              </div>

              <div className="py-1.5 space-y-1">
                {/* Consolidated Option */}
                <button
                  type="button"
                  onClick={() => {
                    setCurrentBranch('all')
                    setShowBranchMenu(false)
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-left transition-colors ${currentBranch === 'all'
                      ? 'bg-slate-900 text-white'
                      : 'hover:bg-zinc-50 text-zinc-800'
                    }`}
                >
                  <div className="flex items-center gap-2">
                    <IconBuildingStore className="w-4 h-4 text-emerald-500" />
                    <div>
                      <div>All Stores &amp; Branches</div>
                      <div className={`text-[10px] ${currentBranch === 'all' ? 'text-slate-300' : 'text-zinc-400'}`}>
                        Consolidated Enterprise Scope
                      </div>
                    </div>
                  </div>
                  <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded ${currentBranch === 'all' ? 'bg-white/20 text-white' : 'bg-zinc-100 text-zinc-600'
                    }`}>
                    HQ VIEW
                  </span>
                </button>

                {/* Individual Branches */}
                {branches.map((b) => {
                  const isSelected = currentBranch === b.id
                  return (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => {
                        setCurrentBranch(b.id)
                        setShowBranchMenu(false)
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-left transition-colors ${isSelected
                          ? 'bg-emerald-700 text-white'
                          : 'hover:bg-zinc-50 text-zinc-800'
                        }`}
                    >
                      <div>
                        <div className="font-bold flex items-center gap-1.5">
                          <span>{b.name}</span>
                          {b.isMain && (
                            <span className={`text-[9px] px-1 py-0.2 rounded font-extrabold ${isSelected ? 'bg-white/20 text-white' : 'bg-emerald-100 text-emerald-800'
                              }`}>
                              MAIN HQ
                            </span>
                          )}
                        </div>
                        <div className={`text-[10px] truncate max-w-[200px] ${isSelected ? 'text-emerald-100' : 'text-zinc-400'
                          }`}>
                          {b.city} &bull; {b.posTerminalId}
                        </div>
                      </div>
                      <span className={`text-[10px] font-mono ${isSelected ? 'text-emerald-200' : 'text-zinc-400'}`}>
                        {b.stockSharePct}% Stock
                      </span>
                    </button>
                  )
                })}
              </div>

              <div className="pt-2 border-t border-zinc-100 px-1">
                <Link
                  href="/branches"
                  onClick={() => setShowBranchMenu(false)}
                  className="w-full py-1.5 px-3 rounded-lg bg-zinc-50 hover:bg-zinc-100 text-zinc-700 text-[11px] font-bold flex items-center justify-between transition-colors"
                >
                  <span>Open Branch Stores Console</span>
                  <span className="text-zinc-400">&rarr;</span>
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* Master Admin Indicator Pill */}
        <span className="hidden md:inline-flex items-center gap-1 text-[10px] font-bold text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200/80">
          👑 HQ Admin Access Unlocked
        </span>
      </div>

      {/* Right Controls: Theme Switcher, Clock & New Sale */}
      <div className="flex items-center gap-3">
        {/* Live IST Clock */}
        <div className="hidden lg:flex items-center gap-2 text-xs text-zinc-500 font-mono bg-zinc-50 px-3 py-1 rounded-full border border-zinc-200/70">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>{date}</span>
          <span>&bull;</span>
          <span className="font-semibold text-zinc-800">{time}</span>
        </div>

        {/* Theme Switcher Pill & Dropdown */}
        <div className="relative" ref={menuRef}>
          <button
            type="button"
            onClick={() => setShowThemeMenu(!showThemeMenu)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-zinc-200 bg-white hover:bg-zinc-50 text-xs font-semibold text-zinc-700 shadow-2xs transition-colors"
            title="Switch Software Theme Color"
          >
            <span
              className="w-3 h-3 rounded-full border border-black/10 shadow-2xs shrink-0"
              style={{ backgroundColor: themeInfo.color }}
            />
            <span className="hidden sm:inline text-zinc-800">{themeInfo.name}</span>
            <svg
              className={`w-3.5 h-3.5 text-zinc-400 transition-transform ${showThemeMenu ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {/* Theme Dropdown Menu */}
          {showThemeMenu && (
            <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-zinc-200 p-2 z-50 animate-in fade-in zoom-in-95">
              <div className="px-3 py-2 border-b border-zinc-100">
                <div className="text-[11px] font-bold text-zinc-900 uppercase tracking-wider">
                  Software Theme Color
                </div>
                <div className="text-[10px] text-zinc-400">Choose your showroom visual style</div>
              </div>

              <div className="space-y-1 py-1.5">
                {THEMES.map((t) => {
                  const isSelected = theme === t.id
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => {
                        setTheme(t.id as ThemeId)
                        setShowThemeMenu(false)
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold text-left transition-colors ${isSelected
                          ? 'bg-zinc-100 text-zinc-900'
                          : 'hover:bg-zinc-50 text-zinc-700'
                        }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-black/10 shrink-0"
                          style={{ backgroundColor: t.color }}
                        />
                        <span>{t.name}</span>
                      </div>
                      {isSelected && (
                        <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
                          Active
                        </span>
                      )}
                    </button>
                  )
                })}
              </div>
            </div>
          )}
        </div>

        {/* Quick New Sale Button */}
        <Link
          href="/billing/new"
          style={{ backgroundColor: 'var(--theme-primary)' }}
          className="flex items-center gap-1.5 text-white text-xs font-bold px-3.5 py-1.5 rounded-xl shadow-xs hover:opacity-95 transition-opacity"
        >
          <IconPlus className="w-3.5 h-3.5" />
          <span>New Bill</span>
        </Link>
      </div>
    </header>
  )
}
