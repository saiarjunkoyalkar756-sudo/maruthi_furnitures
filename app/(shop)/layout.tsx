import Sidebar from '@/components/Sidebar'
import PinLockModal from '@/components/PinLockModal'
import TopBar from '@/components/TopBar'
import { ThemeProvider } from '@/components/ThemeProvider'

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <div className="flex min-h-screen bg-[#F8FAFC] text-slate-900 font-sans antialiased">
        <PinLockModal />
        <Sidebar />
        <div className="flex-1 flex flex-col min-h-screen">
          <TopBar />
          <main className="flex-1 p-4 sm:p-6 max-w-[1400px] w-full mx-auto">
            {children}
          </main>
        </div>
      </div>
    </ThemeProvider>
  )
}
