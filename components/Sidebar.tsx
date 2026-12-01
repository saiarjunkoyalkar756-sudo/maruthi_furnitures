'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

const GROUPS = [
  {
    title: 'Main',
    items: [
      { href: '/dashboard', label: 'Dashboard', icon: 'M3 12l9-9 9 9M5 10v10a1 1 0 001 1h4v-6h4v6h4a1 1 0 001-1V10' },
      { href: '/billing', label: 'Billing', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.6a1 1 0 01.7.3l5.4 5.4a1 1 0 01.3.7V19a2 2 0 01-2 2z' },
      { href: '/products', label: 'Products', icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4' },
      { href: '/customers', label: 'Customers', icon: 'M17 20h5v-2a3 3 0 00-5.4-1.8M17 20H7m10 0v-2c0-.7-.1-1.3-.4-1.9M7 20H2v-2a3 3 0 015.4-1.8M7 20v-2c0-.7.1-1.3.4-1.9m0 0a5 5 0 019.2 0M15 7a3 3 0 11-6 0 3 3 0 016 0z' },
    ],
  },
  {
    title: 'Finance',
    items: [
      { href: '/expenses', label: 'Expenses', icon: 'M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z' },
      { href: '/reports', label: 'Reports', icon: 'M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.6a1 1 0 01.7.3l5.4 5.4a1 1 0 01.3.7V19a2 2 0 01-2 2z' },
      { href: '/quotations', label: 'Quotations', icon: 'M8 7h8m-8 4h8m-8 4h5m4 6H7a2 2 0 01-2-2V5a2 2 0 012-2h5.6a1 1 0 01.7.3l5.4 5.4a1 1 0 01.3.7V19a2 2 0 01-2 2z' },
    ],
  },
  {
    title: 'General',
    items: [
      { href: '/offers', label: 'Offers', icon: 'M11 5.9V19.2a1.8 1.8 0 01-3.4.6l-2.1-6.1M18 13a3 3 0 100-6M5.8 8.5A4.2 4.2 0 0010 4.1c0-.3 0-.7-.1-1C9.1 3 7.7 3 7.7 3H4.5a1 1 0 00-1 1v3.5c0 .3.1.6.2.8.7-.5 1.6-.8 2.1-.8z' },
      { href: '/settings', label: 'Settings', icon: 'M10.3 4.3c.4-1.8 3-1.8 3.4 0a1.7 1.7 0 002.6 1.1c1.5-1 3.3.8 2.4 2.4a1.7 1.7 0 001 2.5c1.8.5 1.8 3 0 3.4a1.7 1.7 0 00-1 2.6c1 1.5-.9 3.3-2.4 2.4a1.7 1.7 0 00-2.6 1c-.4 1.8-3 1.8-3.4 0a1.7 1.7 0 00-2.6-1c-1.5.9-3.3-.9-2.4-2.4a1.7 1.7 0 00-1-2.6c-1.8-.4-1.8-3 0-3.4a1.7 1.7 0 001-2.5c-.9-1.6.9-3.4 2.4-2.4 1 .6 2.3.1 2.6-1.1zM15 12a3 3 0 11-6 0 3 3 0 016 0z' },
    ],
  },
]

export default function Sidebar() {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)

  return (
    <>
      <aside className={`fixed top-0 left-0 z-40 h-screen bg-white border-r border-slate-200/70 flex flex-col transition-all duration-300 ${collapsed ? 'w-[80px]' : 'w-[264px]'}`}>
        {/* Logo */}
        <div className={`flex items-center px-4 h-[72px] border-b border-slate-100 shrink-0 ${collapsed ? 'justify-center' : 'gap-3'}`}>
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold shrink-0 shadow-md shadow-indigo-600/25">M</div>
          {!collapsed && (
            <div className="animate-fade-in min-w-0">
              <div className="font-bold text-[15px] text-slate-900 leading-none">Maruthi POS</div>
              <div className="text-[10px] text-slate-400 mt-1">Analytics Suite</div>
            </div>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className={`p-1.5 rounded-lg hover:bg-slate-100 text-slate-400 transition-colors hidden lg:block ${collapsed ? '' : 'ml-auto'}`}
          >
            <svg className={`w-4 h-4 transition-transform ${collapsed ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
          </button>
        </div>

        {/* Grouped nav */}
        <nav className="flex-1 overflow-y-auto py-5 px-3 space-y-6">
          {GROUPS.map(group => (
            <div key={group.title}>
              {!collapsed && <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400/80 px-3 pb-2">{group.title}</div>}
              <div className="space-y-1">
                {group.items.map(item => {
                  const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      title={collapsed ? item.label : undefined}
                      className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                        isActive
                          ? 'bg-indigo-50 text-indigo-700'
                          : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                      } ${collapsed ? 'justify-center' : ''}`}
                    >
                      {isActive && <span className="absolute left-0 top-1/2 -translate-y-1/2 -ml-3 w-1 h-5 rounded-r-full bg-indigo-600" />}
                      <svg className={`w-[18px] h-[18px] shrink-0 ${isActive ? 'text-indigo-600' : ''}`} fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
                      </svg>
                      {!collapsed && <span className="animate-fade-in">{item.label}</span>}
                    </Link>
                  )
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Upgrade card */}
        {!collapsed && (
          <div className="mx-3 mb-3 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 p-4 text-white relative overflow-hidden">
            <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full bg-white/10" />
            <div className="relative">
              <div className="text-sm font-bold mb-1">Upgrade to Pro</div>
              <div className="text-[11px] text-indigo-100/80 leading-snug mb-3">Unlock GST reports &amp; bulk exports.</div>
              <button className="w-full bg-white text-indigo-700 text-xs font-bold py-2 rounded-lg hover:bg-indigo-50 transition-colors">Upgrade now</button>
            </div>
          </div>
        )}

        {/* User */}
        <div className="border-t border-slate-100 p-3 shrink-0">
          <div className={`flex items-center gap-3 ${collapsed ? 'justify-center' : ''}`}>
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-slate-200 to-slate-300 border border-white shadow-sm flex items-center justify-center text-slate-600 text-xs font-bold shrink-0">AS</div>
            {!collapsed && (
              <div className="flex-1 min-w-0 animate-fade-in">
                <div className="text-sm font-semibold text-slate-900 truncate">Admin</div>
                <div className="text-[10px] text-slate-400">Proprietor</div>
              </div>
            )}
          </div>
          {!collapsed && (
            <a href="/api/auth/logout" className="mt-2 flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-all animate-fade-in">
              <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
              <span>Logout</span>
            </a>
          )}
        </div>
      </aside>

      <div className={`shrink-0 transition-all duration-300 ${collapsed ? 'w-[80px]' : 'w-[264px]'}`} />
    </>
  )
}
