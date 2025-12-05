'use client'

import { BalanceCard } from './balance-card'
import { AssetList } from './asset-list'
import { TransactionHistory } from './transaction-history'
import { VNTManager } from './vnt-manager'
import { ACEStatus } from './ace-status'
import { GHVStatus } from './ghv-status'
import { InfoIcon, Shield, Zap, DollarSign } from 'lucide-react'
import { useState } from 'react'

export function Dashboard() {
  const [showInfo, setShowInfo] = useState(false)
  const [activeSection, setActiveSection] = useState<'assets' | 'vnt' | 'ace' | 'ghv'>('assets')

  return (
    <div className="p-4 max-w-md mx-auto">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Linazchain Wallet</h1>
          <p className="text-slate-400 text-sm">Universal State Executor</p>
        </div>
        <button
          onClick={() => setShowInfo(!showInfo)}
          className="p-2 hover:bg-slate-800 rounded-full transition-colors"
          title="About Linazchain"
        >
          <InfoIcon size={20} className="text-purple-500" />
        </button>
      </div>

      {/* Info Tooltip */}
      {showInfo && (
        <div className="mb-4 p-3 bg-purple-500/10 border border-purple-500/30 rounded-lg text-sm">
          <p className="font-semibold mb-2">Linazchain L3 Protocol</p>
          <p className="text-slate-300">
            The Universal State Executor connecting all blockchains with atomic finality guarantee. One wallet, all chains, zero complexity.
          </p>
        </div>
      )}

      <BalanceCard />
      
      {/* Section Tabs */}
      <div className="mt-6">
        <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
          <button
            onClick={() => setActiveSection('assets')}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              activeSection === 'assets' 
                ? 'bg-purple-500 text-white' 
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Assets
          </button>
          <button
            onClick={() => setActiveSection('vnt')}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              activeSection === 'vnt' 
                ? 'bg-purple-500 text-white' 
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Shield size={14} className="inline mr-1" />
            VNTs
          </button>
          <button
            onClick={() => setActiveSection('ace')}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              activeSection === 'ace' 
                ? 'bg-purple-500 text-white' 
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <Zap size={14} className="inline mr-1" />
            ACE
          </button>
          <button
            onClick={() => setActiveSection('ghv')}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
              activeSection === 'ghv' 
                ? 'bg-purple-500 text-white' 
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <DollarSign size={14} className="inline mr-1" />
            GHV
          </button>
        </div>

        {activeSection === 'assets' && (
          <>
            <AssetList />
            <div className="mt-6">
              <TransactionHistory />
            </div>
          </>
        )}
        
        {activeSection === 'vnt' && <VNTManager />}
        {activeSection === 'ace' && <ACEStatus />}
        {activeSection === 'ghv' && <GHVStatus />}
      </div>
    </div>
  )
}
