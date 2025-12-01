'use client'

import { useState } from 'react'
import { TrendingUp, InfoIcon, Lock, Unlock } from 'lucide-react'

export function StakeForm() {
  const [activeTab, setActiveTab] = useState<'stake' | 'unstake'>('stake')
  const [amount, setAmount] = useState('')
  const [showInfo, setShowInfo] = useState(false)

  const lncBalance = 5000
  const stakedAmount = 2500
  const rewards = 125.50
  const apy = 12.5

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-xl font-semibold">V-GOV Staking</h2>
        <button
          onClick={() => setShowInfo(!showInfo)}
          className="p-2 hover:bg-slate-800 rounded-lg"
        >
          <InfoIcon size={16} className="text-slate-400" />
        </button>
      </div>

      {showInfo && (
        <div className="p-3 bg-linaz-primary/10 border border-linaz-primary/30 rounded-lg text-sm">
          <p className="font-semibold mb-2">V-GOV DAO Staking</p>
          <p className="text-slate-300">
            Stake LNC tokens to participate in governance and earn rewards. Your staked tokens give you voting power in protocol decisions.
          </p>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-3">
        <div className="card-secondary">
          <p className="label-info mb-1">Total Staked</p>
          <p className="text-2xl font-bold">{stakedAmount.toLocaleString()}</p>
          <p className="text-xs text-slate-400">LNC</p>
        </div>
        <div className="card-secondary">
          <p className="label-info mb-1">Pending Rewards</p>
          <p className="text-2xl font-bold text-green-400">{rewards.toFixed(2)}</p>
          <p className="text-xs text-slate-400">LNC</p>
        </div>
      </div>

      {/* APY Banner */}
      <div className="card-primary bg-gradient-to-r from-linaz-primary/20 to-linaz-accent/20">
        <div className="flex justify-between items-center">
          <div>
            <p className="label-info mb-1">Current APY</p>
            <p className="text-3xl font-bold text-linaz-primary">{apy}%</p>
          </div>
          <TrendingUp size={40} className="text-linaz-primary opacity-50" />
        </div>
      </div>

      {/* Stake/Unstake Tabs */}
      <div className="flex gap-2 p-1 bg-slate-900 rounded-lg">
        <button
          onClick={() => setActiveTab('stake')}
          className={`flex-1 py-2 rounded-md font-semibold transition-colors ${
            activeTab === 'stake'
              ? 'bg-linaz-primary text-white'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Stake
        </button>
        <button
          onClick={() => setActiveTab('unstake')}
          className={`flex-1 py-2 rounded-md font-semibold transition-colors ${
            activeTab === 'unstake'
              ? 'bg-linaz-primary text-white'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          Unstake
        </button>
      </div>     {/* Stake Form */}
      <div className="card-primary space-y-4">
        <div>
          <label className="label-info mb-2 block">
            {activeTab === 'stake' ? 'Amount to Stake' : 'Amount to Unstake'}
          </label>
          <div className="relative">
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full bg-slate-900 border border-slate-700 text-white py-3 px-4 rounded-lg"
            />
            <button
              onClick={() => setAmount((activeTab === 'stake' ? lncBalance : stakedAmount).toString())}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-linaz-primary text-sm font-semibold"
            >
              MAX
            </button>
          </div>
          <p className="text-xs text-slate-400 mt-2">
            Available: {activeTab === 'stake' ? lncBalance.toLocaleString() : stakedAmount.toLocaleString()} LNC
          </p>
        </div>

        {/* Action Button */}
        <button
          disabled={!amount}
          className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {activeTab === 'stake' ? (
            <>
              <Lock size={18} />
              Stake {amount || '0'} LNC
            </>
          ) : (
            <>
              <Unlock size={18} />
              Unstake {amount || '0'} LNC
            </>
          )}
        </button>

        {/* Info */}
        <div className="text-xs text-slate-400 space-y-1">
          {activeTab === 'stake' ? (
            <>
              <p>• Your staking position will earn {apy}% APY</p>
              <p>• Rewards are distributed daily</p>
              <p>• Unstaking has a 7-day cooldown period</p>
            </>
          ) : (
            <>
              <p>• 7-day cooldown period applies</p>
              <p>• You will stop earning rewards</p>
              <p>• Your voting power will decrease</p>
            </>
          )}
        </div>
      </div>

      {/* Claim Rewards */}
      {rewards > 0 && (
        <button className="w-full btn-secondary flex items-center justify-center gap-2">
          <TrendingUp size={18} />
          Claim {rewards.toFixed(2)} LNC Rewards
        </button>
      )}
    </div>
  )
}
