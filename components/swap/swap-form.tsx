'use client'

import { useState } from 'react'
import { ArrowRightLeft, InfoIcon, ChevronDown, Settings } from 'lucide-react'

export function SwapForm() {
  const [fromAsset, setFromAsset] = useState('USDC')
  const [toAsset, setToAsset] = useState('SOL')
  const [fromAmount, setFromAmount] = useState('')
  const [toAmount, setToAmount] = useState('')
  const [showInfo, setShowInfo] = useState(false)
  const [slippage, setSlippage] = useState('0.5')

  const assets = [
    { symbol: 'LNC', balance: 5000, price: 1.0 },
    { symbol: 'ETH', balance: 1.5, price: 2300 },
    { symbol: 'USDC', balance: 8000, price: 1.0 },
    { symbol: 'SOL', balance: 50, price: 140 },
    { symbol: 'BTC', balance: 0.25, price: 42000 },
  ]

  const handleSwap = () => {
    const fromAssetData = assets.find(a => a.symbol === fromAsset)
    const toAssetData = assets.find(a => a.symbol === toAsset)
    
    if (fromAmount && fromAssetData && toAssetData) {
      const estimated = (parseFloat(fromAmount) * fromAssetData.price) / toAssetData.price
      setToAmount(estimated.toFixed(6))
    }
  }

  const switchAssets = () => {
    const temp = fromAsset
    setFromAsset(toAsset)
    setToAsset(temp)
    setFromAmount(toAmount)
    setToAmount(fromAmount)
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-xl font-semibold">Atomic Swap</h2>
        <button
          onClick={() => setShowInfo(!showInfo)}
          className="p-2 hover:bg-slate-800 rounded-lg"
        >
          <InfoIcon size={16} className="text-slate-400" />
        </button>
      </div>

      {showInfo && (
        <div className="p-3 bg-linaz-primary/10 border border-linaz-primary/30 rounded-lg text-sm">
          <p className="font-semibold mb-2">Atomic Swap Router (ASRE)</p>
          <p className="text-slate-300">
            ASRE finds the best rates across 50+ DEXs and executes atomic swaps with zero slippage risk. All-or-nothing guarantee.
          </p>
        </div>
      )}

      <div className="card-primary space-y-4">
        {/* From Asset */}
        <div>
          <label className="label-info mb-2 block">From</label>
          <div className="bg-slate-900 border border-slate-700 rounded-lg p-3">
            <div className="flex justify-between items-center mb-2">
              <div className="relative flex-1">
                <select
                  value={fromAsset}
                  onChange={(e) => setFromAsset(e.target.value)}
                  className="bg-transparent text-white text-lg font-semibold appearance-none cursor-pointer pr-8"
                >
                  {assets.map((asset) => (
                    <option key={asset.symbol} value={asset.symbol}>
                      {asset.symbol}
                    </option>
                  ))}
                </select>
                <ChevronDown size={18} className="absolute right-0 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              </div>
              <input
                type="number"
                value={fromAmount}
                onChange={(e) => {
                  setFromAmount(e.target.value)
                  handleSwap()
                }}
                placeholder="0.00"
                className="bg-transparent text-white text-right text-xl font-bold w-1/2 outline-none"
              />
            </div>
            <div className="flex justify-between text-xs text-slate-400">
              <span>Balance: {assets.find(a => a.symbol === fromAsset)?.balance}</span>
              <button
                onClick={() => {
                  const asset = assets.find(a => a.symbol === fromAsset)
                  if (asset) {
                    setFromAmount(asset.balance.toString())
                    handleSwap()
                  }
                }}
                className="text-linaz-primary font-semibold"
              >
                MAX
              </button>
            </div>
          </div>
        </div>
        {/* Swap Button */}
        <div className="flex justify-center">
          <button
            onClick={switchAssets}
            className="p-3 bg-slate-900 hover:bg-slate-800 rounded-full transition-colors"
          >
            <ArrowRightLeft size={20} className="text-linaz-primary" />
          </button>
        </div>

        {/* To Asset */}
        <div>
          <label className="label-info mb-2 block">To (Estimated)</label>
          <div className="bg-slate-900 border border-slate-700 rounded-lg p-3">
            <div className="flex justify-between items-center mb-2">
              <div className="relative flex-1">
                <select
                  value={toAsset}
                  onChange={(e) => setToAsset(e.target.value)}
                  className="bg-transparent text-white text-lg font-semibold appearance-none cursor-pointer pr-8"
                >
                  {assets.filter(a => a.symbol !== fromAsset).map((asset) => (
                    <option key={asset.symbol} value={asset.symbol}>
                      {asset.symbol}
                    </option>
                  ))}
                </select>
                <ChevronDown size={18} className="absolute right-0 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              </div>
              <div className="text-right text-xl font-bold text-white w-1/2">
                {toAmount || '0.00'}
              </div>
            </div>
            <div className="text-xs text-slate-400">
              Balance: {assets.find(a => a.symbol === toAsset)?.balance}
            </div>
          </div>
        </div>

        {/* Slippage Settings */}
        <div className="flex items-center justify-between p-3 bg-slate-900 rounded-lg">
          <div className="flex items-center gap-2">
            <Settings size={16} className="text-slate-400" />
            <span className="text-sm font-semibold">Slippage Tolerance</span>
          </div>
          <div className="flex gap-2">
            {['0.1', '0.5', '1.0'].map((value) => (
              <button
                key={value}
                onClick={() => setSlippage(value)}
                className={`px-3 py-1 rounded text-xs font-semibold transition-colors ${
                  slippage === value
                    ? 'bg-linaz-primary text-white'
                    : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                }`}
              >
                {value}%
              </button>
            ))}
          </div>
        </div>

        {/* Swap Details */}
        {fromAmount && toAmount && (
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-slate-400">
              <span>Rate</span>
              <span>1 {fromAsset} ≈ {(parseFloat(toAmount) / parseFloat(fromAmount)).toFixed(4)} {toAsset}</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Best Route</span>
              <span className="text-green-400">Uniswap V3 + 1inch</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Fee</span>
              <span>0.005 LNC</span>
            </div>
          </div>
        )}

        {/* Execute Swap */}
        <button
          disabled={!fromAmount || !toAmount}
          className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ArrowRightLeft size={18} />
          Swap {fromAmount || '0'} {fromAsset} for {toAmount || '0'} {toAsset}
        </button>

        <div className="text-xs text-slate-400 text-center">
          <p>Powered by ASRE - Atomic execution guarantee</p>
        </div>
      </div>
    </div>
  )
}
