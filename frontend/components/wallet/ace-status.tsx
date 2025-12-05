'use client'

import { useState, useEffect } from 'react'
import { Shield, Zap, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react'

interface ACETransaction {
  id: string
  description: string
  status: 'pending' | 'executing' | 'success' | 'failed' | 'rolled-back'
  steps: number
  completedSteps: number
  estimatedTime: number // seconds
  createdAt: Date
}

export function ACEStatus() {
  const [transactions, setTransactions] = useState<ACETransaction[]>([
    { 
      id: '1', 
      description: 'Swap 1000 USDC to SOL', 
      status: 'executing', 
      steps: 4, 
      completedSteps: 2,
      estimatedTime: 45,
      createdAt: new Date(Date.now() - 30000) // 30 seconds ago
    },
    { 
      id: '2', 
      description: 'Bridge BTC to Ethereum', 
      status: 'success', 
      steps: 3, 
      completedSteps: 3,
      estimatedTime: 0,
      createdAt: new Date(Date.now() - 120000) // 2 minutes ago
    },
    { 
      id: '3', 
      description: 'Stake 5000 LNC', 
      status: 'pending', 
      steps: 2, 
      completedSteps: 0,
      estimatedTime: 30,
      createdAt: new Date(Date.now() - 10000) // 10 seconds ago
    },
  ])

  const getStatusIcon = (status: ACETransaction['status']) => {
    switch (status) {
      case 'pending':
        return <Clock size={16} className="text-yellow-400" />
      case 'executing':
        return <Zap size={16} className="text-linaz-primary animate-pulse" />
      case 'success':
        return <CheckCircle size={16} className="text-green-400" />
      case 'failed':
      case 'rolled-back':
        return <XCircle size={16} className="text-red-400" />
      default:
        return <AlertCircle size={16} className="text-slate-400" />
    }
  }

  const getStatusColor = (status: ACETransaction['status']) => {
    switch (status) {
      case 'pending': return 'bg-yellow-400/20 text-yellow-400'
      case 'executing': return 'bg-linaz-primary/20 text-linaz-primary'
      case 'success': return 'bg-green-400/20 text-green-400'
      case 'failed':
      case 'rolled-back': return 'bg-red-400/20 text-red-400'
      default: return 'bg-slate-400/20 text-slate-400'
    }
  }

return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Shield size={20} className="text-linaz-primary" />
          <h3 className="text-lg font-semibold">ACE Transactions</h3>
        </div>
        <div className="text-xs px-2 py-1 bg-linaz-primary/20 text-linaz-primary rounded">
          {transactions.filter(t => t.status === 'executing' || t.status === 'pending').length} Active
        </div>
      </div>

      <div className="space-y-3">
        {transactions.map((tx) => (
          <div key={tx.id} className="card-secondary">
            <div className="flex justify-between items-start mb-3">
              <div className="flex-1">
                <p className="font-semibold mb-1">{tx.description}</p>
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded text-xs font-semibold ${getStatusColor(tx.status)}`}>
                    {tx.status.toUpperCase()}
                  </span>
                  <span className="text-xs text-slate-400">
                    {tx.completedSteps}/{tx.steps} steps
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                {getStatusIcon(tx.status)}
              </div>
            </div>

            {/* Progress bar */}
            <div className="mb-2">
              <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full ${
                    tx.status === 'success' ? 'bg-green-400' :
                    tx.status === 'failed' || tx.status === 'rolled-back' ? 'bg-red-400' :
                    'bg-linaz-primary'
                  }`}
                  style={{ width: `${(tx.completedSteps / tx.steps) * 100}%` }}
                />
              </div>
            </div>

            <div className="flex justify-between items-center text-xs text-slate-400">
              <div className="flex items-center gap-1">
                <Clock size={12} />
                <span>
                  {tx.status === 'executing' ? `${tx.estimatedTime}s remaining` : 
                   tx.status === 'pending' ? 'Waiting for confirmation' :
                   'Completed'}
                </span>
              </div>
              <span>
                {Math.floor((Date.now() - tx.createdAt.getTime()) / 1000)}s ago
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="p-3 bg-linaz-primary/5 border border-linaz-primary/20 rounded-lg">
        <div className="flex items-start gap-2">
          <Shield size={16} className="text-linaz-primary mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-semibold mb-1">Atomic Commitment Engine</p>
            <p className="text-xs text-slate-400">
              Guarantees 100% success or 100% rollback. All multi-chain transactions are executed atomically with zero stuck funds risk.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
