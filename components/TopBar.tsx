'use client'

import { useEffect, useState } from 'react'

export default function TopBar() {
  const [now, setNow] = useState(new Date())
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const timeStr = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true })
  const dateStr = now.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-sm">
      <div className="flex items-center justify-between h-16 px-4 sm:px-6">
        {/* Left: Page context */}
        <div className="flex items-center gap-3">
          <button className="lg:hidden p-2 rounded-lg hover:bg-slate-100">
            <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
          </button>
          <div>
            <div className="text-lg font-bold text-slate-900 hidden sm:block">Maruthi Furnitures</div>
            <div className="text-xs text-slate-400">POS & Retail ERP</div>
          </div>
        </div>

        {/* Right: Clock + Quick Actions */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Clock */}
          <div className="hidden md:flex flex-col items-end">
            <div className="text-sm font-bold text-slate-700 tabular-nums">{timeStr}</div>
            <div className="text-[10px] text-slate-400 font-medium">{dateStr}</div>
          </div>

          {/* New Bill Quick Action */}
          <a
            href="/billing/new"
            className="hidden sm:inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-all shadow-sm hover:shadow-md"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            New Bill
          </a>

          {/* Status indicator */}
          <div className="flex items-center gap-1.5 bg-green-50 border border-green-200 rounded-full px-3 py-1.5">
            <span className="inline-block w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-semibold text-green-700 hidden sm:inline">Online</span>
          </div>
        </div>
      </div>
    </header>
  )
}