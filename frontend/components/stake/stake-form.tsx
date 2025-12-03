'use client'

import { useState } from 'react'
import { TrendingUp, InfoIcon, Lock } from 'lucide-react'

export function StakeForm() {
  const [amount, setAmount] = useState('')
  const [showInfo, setShowInfo] = useState(false)

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">V-GOV Staking</h2>
        <button onClick={() => setShowInfo(!showInfo)} className="p-2 hover:bg-slate-800 rounded-lg">
          <InfoIcon size={16} className="text-slate-400" />
        </button>
      </div>

      {showInfo && (
        <div className="p-3 bg-linaz-primary/10 border border-linaz-primary/30 rounded-lg text-sm">
          <p className="font-semibold mb-2">V-GOV DAO Staking</p>
          <p className="text-slate-300">Stake LNC to earn rewards and participate in governance</p>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3">
        <div className="card-secondary">
          <p className="label-info mb-1">Staked</p>
          <p className="text-2xl font-bold">2,500</p>
          <p className="text-xs text-slate-400">LNC</p>
        </div>
        <div className="card-secondary">
          <p className="label-info mb-1">Rewards</p>
          <p className="text-2xl font-bold text-green-400">125.50</p>
          <p className="text-xs text-slate-400">LNC</p>
        </div>
      </div>

      <div className="card-primary space-y-4">
        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Amount to stake"
          className="w-full bg-slate-900 border border-slate-700 text-white py-3 px-4 rounded-lg"
        />
        <button disabled={!amount} className="w-full btn-primary disabled:opacity-50">
          <Lock size={18} className="inline mr-2" />
          Stake {amount || '0'} LNC
        </button>
      </div>
    </div>
  )
}
