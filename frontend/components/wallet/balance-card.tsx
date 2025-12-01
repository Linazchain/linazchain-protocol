'use client'

import { Eye, EyeOff, Send, Plus, InfoIcon } from 'lucide-react'
import { useState } from 'react'

export function BalanceCard() {
  const [showBalance, setShowBalance] = useState(true)
  const [showInfo, setShowInfo] = useState(false)

  const balance = 12458.75
  const usdValue = 12458.75 * 1.0

  return (
    <div className="card-primary relative">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="label-info mb-2">Total Balance</p>
          {showBalance ? (
            <h2 className="text-4xl font-bold mb-1">
              ${usdValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </h2>
          ) : (
            <h2 className="text-4xl font-bold mb-1">••••••</h2>
          )}
          <p className="text-slate-400 text-sm">{balance.toLocaleString()} LNC</p>
        </div>
        <button
          onClick={() => setShowBalance(!showBalance)}
          className="p-2 hover:bg-purple-500/10 rounded-lg transition-colors"
        >
          {showBalance ? <Eye size={20} /> : <EyeOff size={20} />}
        </button>
      </div>

      <button
        onClick={() => setShowInfo(!showInfo)}
        className="absolute top-4 right-14 p-2 hover:bg-purple-500/10 rounded-lg"
      >
        <InfoIcon size={16} className="text-slate-400" />
      </button>

      {showInfo && (
        <div className="mb-4 p-2 bg-purple-500/10 border border-purple-500/20 rounded text-xs">
          <p>Total LNC token balance across all connected chains via VAA (Veridium Autonomous Account)</p>
        </div>
      )}

      <div className="flex gap-3">
        <button className="flex-1 btn-primary flex items-center justify-center gap-2">
          <Send size={18} /> Send
        </button>
        <button className="flex-1 btn-secondary flex items-center justify-center gap-2">
          <Plus size={18} /> Receive
        </button>
      </div>
    </div>
  )
}
