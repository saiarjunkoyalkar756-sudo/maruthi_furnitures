'use client'
import React, { createContext, useContext, useState, useEffect } from 'react'

export interface BranchStore {
  id: string
  name: string
  code: string
  role: 'HQ & Main Atelier' | 'Sub-Branch Showroom' | 'Regional Warehouse'
  city: string
  address: string
  phone: string
  email: string
  manager: string
  status: 'online' | 'synced'
  posTerminalId: string
  isMain: boolean
  openingTime: string
  closingTime: string
  totalCounters: number
  stockSharePct: number // % of overall stock
}

export interface StockTransfer {
  id: string
  transferCode: string
  sourceBranchId: string
  sourceBranchName: string
  destBranchId: string
  destBranchName: string
  productName: string
  quantity: number
  vehicleNumber: string
  driverName: string
  driverPhone: string
  notes: string
  status: 'Dispatched' | 'In Transit' | 'Received'
  timestamp: string
}

interface BranchContextType {
  branches: BranchStore[]
  currentBranch: string // 'all' or branch id ('parkal', 'siddipet', etc.)
  currentBranchInfo: BranchStore | null
  setCurrentBranch: (id: string) => void
  addBranch: (newBranch: Omit<BranchStore, 'id' | 'isMain' | 'status'>) => void
  transfers: StockTransfer[]
  createTransfer: (t: Omit<StockTransfer, 'id' | 'transferCode' | 'timestamp' | 'status'>) => StockTransfer
  updateTransferStatus: (id: string, status: 'Dispatched' | 'In Transit' | 'Received') => void
  isAdmin: boolean
}

const DEFAULT_BRANCHES: BranchStore[] = [
  {
    id: 'parkal',
    name: 'Parkal Main Branch & Headquarters',
    code: 'MF-PKL-01',
    role: 'HQ & Main Atelier',
    city: 'Parkal',
    address: 'Parkal-Huzurabad Road, Beside SVR Petrol Pump, Parkal - 506164, Telangana',
    phone: '+91 9866636335, +91 7396036335',
    email: 'maruthifurnitures01@gmail.com',
    manager: 'Alakanti Sai Nithin (Admin / Owner)',
    status: 'online',
    posTerminalId: 'TERMINAL-PKL-MAIN-01',
    isMain: true,
    openingTime: '09:30 AM',
    closingTime: '09:30 PM',
    totalCounters: 3,
    stockSharePct: 65,
  },
  {
    id: 'siddipet',
    name: 'Siddipet Sub-Branch Showroom',
    code: 'MF-SDP-02',
    role: 'Sub-Branch Showroom',
    city: 'Siddipet',
    address: 'Bypass Road, Mytri Vanam, Beside RS Metro Garden, Siddipet - 502103, Telangana',
    phone: '+91 9908267125',
    email: 'maruthifurnitures001@gmail.com',
    manager: 'Store In-Charge (Siddipet Sub-Branch)',
    status: 'online',
    posTerminalId: 'TERMINAL-SDP-SUB-01',
    isMain: false,
    openingTime: '09:30 AM',
    closingTime: '09:30 PM',
    totalCounters: 2,
    stockSharePct: 35,
  },
]

const DEFAULT_TRANSFERS: StockTransfer[] = [
  {
    id: 't-1',
    transferCode: 'IBT-2026-001',
    sourceBranchId: 'parkal',
    sourceBranchName: 'Parkal Main Branch & Headquarters',
    destBranchId: 'siddipet',
    destBranchName: 'Siddipet Sub-Branch Showroom',
    productName: 'Cool Xpert 55L Aero Tower Air Cooler',
    quantity: 12,
    vehicleNumber: 'TS 03 UB 4821',
    driverName: 'Ramesh Reddy',
    driverPhone: '+91 9848123456',
    notes: 'Seasonal summer inventory transfer from Central Depot to Siddipet store.',
    status: 'Received',
    timestamp: '2026-11-16 10:30 AM',
  },
  {
    id: 't-2',
    transferCode: 'IBT-2026-002',
    sourceBranchId: 'parkal',
    sourceBranchName: 'Parkal Main Branch & Headquarters',
    destBranchId: 'siddipet',
    destBranchName: 'Siddipet Sub-Branch Showroom',
    productName: 'Solid Seasoned CP Teak Floating Bed (King Size)',
    quantity: 4,
    vehicleNumber: 'TS 03 UB 4821',
    driverName: 'Ramesh Reddy',
    driverPhone: '+91 9848123456',
    notes: 'Direct client showroom booking requirement dispatch.',
    status: 'Received',
    timestamp: '2026-11-18 02:15 PM',
  },
  {
    id: 't-3',
    transferCode: 'IBT-2026-003',
    sourceBranchId: 'parkal',
    sourceBranchName: 'Parkal Main Branch & Headquarters',
    destBranchId: 'siddipet',
    destBranchName: 'Siddipet Sub-Branch Showroom',
    productName: 'Orthopedic Spine Care Rebonded Eurotop Mattress (75x72)',
    quantity: 6,
    vehicleNumber: 'TS 04 EC 9012',
    driverName: 'Suresh Goud',
    driverPhone: '+91 9701456789',
    notes: 'Weekly mattress restock replenishment dispatch.',
    status: 'In Transit',
    timestamp: '2026-11-20 09:45 AM',
  },
]

const BranchContext = createContext<BranchContextType | undefined>(undefined)

export function BranchProvider({ children }: { children: React.ReactNode }) {
  const [branches, setBranches] = useState<BranchStore[]>(DEFAULT_BRANCHES)
  const [currentBranch, setCurrentBranchState] = useState<string>('all')
  const [transfers, setTransfers] = useState<StockTransfer[]>(DEFAULT_TRANSFERS)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    try {
      const savedBranches = localStorage.getItem('maruthi_branches_v1')
      if (savedBranches) {
        setBranches(JSON.parse(savedBranches))
      }
      const savedActive = localStorage.getItem('maruthi_active_branch_v1')
      if (savedActive) {
        setCurrentBranchState(savedActive)
      }
      const savedTransfers = localStorage.getItem('maruthi_transfers_v1')
      if (savedTransfers) {
        setTransfers(JSON.parse(savedTransfers))
      }
    } catch (e) {
      console.error('Error loading branch context from localStorage:', e)
    }
  }, [])

  const setCurrentBranch = (id: string) => {
    setCurrentBranchState(id)
    try {
      localStorage.setItem('maruthi_active_branch_v1', id)
    } catch (e) {
      console.error(e)
    }
  }

  const addBranch = (newBranchData: Omit<BranchStore, 'id' | 'isMain' | 'status'>) => {
    const id = newBranchData.name.toLowerCase().replace(/[^a-z0-9]/g, '_') + '_' + Date.now().toString().slice(-4)
    const newStore: BranchStore = {
      ...newBranchData,
      id,
      isMain: false,
      status: 'online',
    }
    const updated = [...branches, newStore]
    setBranches(updated)
    try {
      localStorage.setItem('maruthi_branches_v1', JSON.stringify(updated))
    } catch (e) {
      console.error(e)
    }
  }

  const createTransfer = (t: Omit<StockTransfer, 'id' | 'transferCode' | 'timestamp' | 'status'>): StockTransfer => {
    const transferCode = `IBT-${new Date().getFullYear()}-${String(transfers.length + 1).padStart(3, '0')}`
    const now = new Date()
    const timestamp = `${now.toISOString().slice(0, 10)} ${now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}`
    const newTransfer: StockTransfer = {
      ...t,
      id: `t-${Date.now()}`,
      transferCode,
      status: 'Dispatched',
      timestamp,
    }
    const updated = [newTransfer, ...transfers]
    setTransfers(updated)
    try {
      localStorage.setItem('maruthi_transfers_v1', JSON.stringify(updated))
    } catch (e) {
      console.error(e)
    }
    return newTransfer
  }

  const updateTransferStatus = (id: string, status: 'Dispatched' | 'In Transit' | 'Received') => {
    const updated = transfers.map((tr) => (tr.id === id ? { ...tr, status } : tr))
    setTransfers(updated)
    try {
      localStorage.setItem('maruthi_transfers_v1', JSON.stringify(updated))
    } catch (e) {
      console.error(e)
    }
  }

  const currentBranchInfo = branches.find((b) => b.id === currentBranch) || null

  return (
    <BranchContext.Provider
      value={{
        branches,
        currentBranch,
        currentBranchInfo,
        setCurrentBranch,
        addBranch,
        transfers,
        createTransfer,
        updateTransferStatus,
        isAdmin: true, // Main branch Admin has full master privileges
      }}
    >
      {children}
    </BranchContext.Provider>
  )
}

export function useBranch() {
  const context = useContext(BranchContext)
  if (!context) {
    throw new Error('useBranch must be used within a BranchProvider')
  }
  return context
}
