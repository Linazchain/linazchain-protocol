'use client'

import { ArrowUpRight, ArrowDownLeft, InfoIcon } from 'lucide-react'
import { useState } from 'react'

interface Transaction {
  id: string
  type: 'send' | 'receive' | 'swap' | 'stake'
  amount: string
  asset: string
  status: 'success' | 'pending' | 'failed'
  timestamp: string
  toFrom: string
}

const MOCK_TRANSACTIONS: Transaction[] = [
  { id: '1', type: 'send', amount: '100', asset: 'USDC', status: 'success', timestamp: '2 hours ago', toFrom: '0x742d...89Ab' },
  { id: '2', type: 'receive', amount: '50', asset: 'LNC', status: 'success', timestamp: '5 hours ago', toFrom: 'Exchange' },
  { id: '3', type: 'swap', amount: '1000', asset: 'USDC → SOL', status: 'pending', timestamp: '10 minutes ago', toFrom: 'DEX' },
  { id: '4', type: 'stake', amount: '5000', asset: 'LNC', status: 'success', timestamp: '1 day ago', toFrom: 'V-GOV DAO' },
]

export function TransactionHistory() {
  const [showInfo, setShowInfo] = useState(false)

  const getIcon = (type: Transaction['type']) => {
    switch (type) {
      case 'send':
      case 'swap':
        return <ArrowUpRight size={18} className="text-red-400" />
      case 'receive':
      case 'stake':
        return <ArrowDownLeft size={18} className="text-green-400" />
      default:
        return <ArrowUpRight size={18} />
    }
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Recent Transactions</h3>
        <button
          onClick={() => setShowInfo(!showInfo)}
          className="p-1 hover:bg-slate-800 rounded"
        >
          <InfoIcon size={16} className="text-slate-400" />
        </button>
      </div>

      {showInfo && (
        <div className="mb-4 p-2 bg-purple-500/10 border border-purple-500/20 rounded text-xs">
          <p>Complete transaction history with atomic finality guarantee by ACE</p>
        </div>
      )}

      <div className="space-y-2">
        {MOCK_TRANSACTIONS.map((tx) => (
          <div key={tx.id} className="card-secondary flex items-center gap-3">
            <div className="flex-shrink-0">
              {getIcon(tx.type)}
            </div>
            <div className="flex-1">
              <p className="font-semibold capitalize">{tx.type}</p>
              <p className="text-xs text-slate-400">{tx.toFrom}</p>
            </div>
            <div className="text-right">
              <p className="font-semibold">{tx.amount} {tx.asset}</p>
              <p className="text-xs text-slate-400">{tx.timestamp}</p>
            </div>
            <div className={`px-2 py-1 rounded text-xs font-semibold ${
              tx.status === 'success' ? 'bg-green-400/20 text-green-400' :
              tx.status === 'pending' ? 'bg-yellow-400/20 text-yellow-400' :
              'bg-red-400/20 text-red-400'
            }`}>
              {tx.status === 'pending' ? '⏳' : tx.status === 'success' ? '✓' : '✗'}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
