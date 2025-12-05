'use client'

import { useState, useEffect } from 'react'
import { TrendingUp, TrendingDown, DollarSign, Shield, AlertTriangle, BarChart3 } from 'lucide-react'

export function GHVStatus() {
  const [ghvStats, setGhvStats] = useState({
    totalCollateral: 1250000,
    l1GasCoverage: 45, // days
    l2GasCoverage: 90, // days
    dailyVolume: 250000,
    reserveHealth: 95, // percentage
    lastStressTest: '2024-01-15',
  })

  const [gasPrices, setGasPrices] = useState([
    { chain: 'Ethereum', current: 45, change: 2.5 },
    { chain: 'Polygon', current: 0.2, change: -0.5 },
    { chain: 'Arbitrum', current: 0.15, change: 0.1 },
    { chain: 'Optimism', current: 0.12, change: -0.2 },
  ])

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Shield size={20} className="text-green-400" />
          <h3 className="text-lg font-semibold">Gas Hedging Vault</h3>
        </div>
        <div className={`px-2 py-1 rounded text-xs font-bold ${
          ghvStats.reserveHealth > 90 ? 'bg-green-400/20 text-green-400' :
          ghvStats.reserveHealth > 70 ? 'bg-yellow-400/20 text-yellow-400' :
          'bg-red-400/20 text-red-400'
        }`}>
          {ghvStats.reserveHealth}% Healthy
        </div>
      </div>

      {/* Main Stats */}
      <div className="grid grid-cols-2 gap-3">
        <div className="card-secondary">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign size={16} className="text-green-400" />
            <p className="label-info">Total Collateral</p>
          </div>
          <p className="text-2xl font-bold">${(ghvStats.totalCollateral).toLocaleString()}</p>
          <p className="text-xs text-slate-400">In LNC & Stable Assets</p>
        </div>

        <div className="card-secondary">
          <div className="flex items-center gap-2 mb-2">
            <Shield size={16} className="text-linaz-primary" />
            <p className="label-info">L1 Gas Coverage</p>
          </div>
          <p className="text-2xl font-bold">{ghvStats.l1GasCoverage}</p>
          <p className="text-xs text-slate-400">Days of buffer</p>
        </div>
      </div>
      {/* Gas Price Monitor */}
      <div className="card-primary">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <BarChart3 size={18} className="text-linaz-primary" />
            <h4 className="font-semibold">Live Gas Prices</h4>
          </div>
          <span className="text-xs text-slate-400">GHV Absorbed</span>
        </div>

        <div className="space-y-3">
          {gasPrices.map((gas) => (
            <div key={gas.chain} className="flex justify-between items-center">
              <div>
                <p className="font-medium text-sm">{gas.chain}</p>
                <p className="text-xs text-slate-400">Mainnet</p>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-2">
                  <p className="font-bold">${gas.current.toFixed(2)}</p>
                  <div className={`flex items-center ${gas.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {gas.change >= 0 ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                    <span className="text-xs font-bold">{Math.abs(gas.change)}%</span>
                  </div>
                </div>
                <p className="text-xs text-slate-400">per transaction</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 pt-4 border-t border-slate-800">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-400">Your Fixed Fee</span>
            <span className="font-bold text-green-400">$1.00</span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Regardless of gas volatility, you always pay $1 per transaction
          </p>
        </div>
      </div>

      {/* Health Indicators */}
      <div className="card-secondary space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle size={16} className="text-yellow-400" />
            <span className="text-sm font-medium">Stress Test Results</span>
          </div>
          <span className="text-xs text-green-400 font-bold">PASSED</span>
        </div>
        
        <div className="space-y-2">
          <div>
            <div className="flex justify-between text-xs text-slate-400 mb-1">
              <span>Liquidity Buffer</span>
              <span>{ghvStats.l2GasCoverage} days</span>
            </div>
            <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-green-400 rounded-full" 
                style={{ width: `${Math.min(ghvStats.l2GasCoverage, 100)}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs text-slate-400 mb-1">
              <span>Daily Volume Coverage</span>
              <span>${ghvStats.dailyVolume.toLocaleString()}</span>
            </div>
            <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-linaz-primary rounded-full" 
                style={{ width: `${Math.min((ghvStats.dailyVolume / 1000000) * 100, 100)}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
