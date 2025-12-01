'use client'

import { BalanceCard } from './balance-card'
import { AssetList } from './asset-list'
import { TransactionHistory } from './transaction-history'
import { InfoIcon } from 'lucide-react'
import { useState } from 'react'

export function Dashboard() {
  const [showInfo, setShowInfo] = useState(false)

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
      <div className="mt-6">
        <AssetList />
      </div>
      <div className="mt-6">
        <TransactionHistory />
      </div>
    </div>
  )
}
