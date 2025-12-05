'use client'

import { useState, useEffect } from 'react'
import { ArrowRightLeft, InfoIcon, ChevronDown, Settings, Zap, Shield } from 'lucide-react'
import { useSettingsStore } from '@/store/settings-store'

export function SwapForm() {
  const [fromAsset, setFromAsset] = useState('USDC')
  const [toAsset, setToAsset] = useState('SOL')
  const [fromAmount, setFromAmount] = useState('')
  const [toAmount, setToAmount] = useState('')
  const [showInfo, setShowInfo] = useState(false)
  const [showAdvanced, setShowAdvanced] = useState(false)
  const [route, setRoute] = useState<string>('')
  const [loading, setLoading] = useState(false)
  
  const { defaultSlippage, setDefaultSlippage } = useSettingsStore()
  const [slippage, setSlippage] = useState(defaultSlippage.toString())
  const [deadline, setDeadline] = useState('20') // minutes

  const assets = [
    { symbol: 'LNC', balance: 5000, price: 1.0, chain: 'Linazchain' },
    { symbol: 'ETH', balance: 1.5, price: 2300, chain: 'Ethereum' },
    { symbol: 'USDC', balance: 8000, price: 1.0, chain: 'Polygon' },
    { symbol: 'SOL', balance: 50, price: 140, chain: 'Solana' },
    { symbol: 'BTC', balance: 0.25, price: 42000, chain: 'Bitcoin' },
  ]

  // Mock ASRE route finding
  const findBestRoute = () => {
    const routes = [
      'USDC → ETH → SOL (Best Price)',
      'USDC → LNC → SOL (Lowest Fees)',
      'USDC → SOL (Direct)',
    ]
    return routes[Math.floor(Math.random() * routes.length)]
  }

  const handleSwap = () => {
    const fromAssetData = assets.find(a => a.symbol === fromAsset)
    const toAssetData = assets.find(a => a.symbol === toAsset)

    if (fromAmount && fromAssetData && toAssetData) {
      const estimated = (parseFloat(fromAmount) * fromAssetData.price) / toAssetData.price
      setToAmount(estimated.toFixed(6))
      setRoute(findBestRoute())
    }
  }

  const switchAssets = () => {
    const temp = fromAsset
    setFromAsset(toAsset)
    setToAsset(temp)
    setFromAmount(toAmount)
    setToAmount(fromAmount)
    setRoute('')
  }

  const executeAtomicSwap = async () => {
    setLoading(true)
    // Simulate ASRE execution
    await new Promise(resolve => setTimeout(resolve, 2000))
    setLoading(false)
    alert('Atomic swap executed successfully! Guaranteed by ACE.')
  }

  useEffect(() => {
    handleSwap()
  }, [fromAmount, fromAsset, toAsset])
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-2">
        <div>
          <h2 className="text-xl font-semibold">Atomic Swap</h2>
          <p className="text-sm text-slate-400">Powered by ASRE & ACE</p>
        </div>
        <button
          onClick={() => setShowInfo(!showInfo)}
          className="p-2 hover:bg-slate-800 rounded-lg"
        >
          <InfoIcon size={16} className="text-slate-400" />
        </button>
      </div>

      {showInfo && (
        <div className="p-3 bg-linaz-primary/10 border border-linaz-primary/30 rounded-lg text-sm">
          <div className="flex items-start gap-2 mb-2">
            <Zap size={16} className="text-linaz-primary mt-0.5" />
            <div>
              <p className="font-semibold">Atomic Swap Router Engine (ASRE)</p>
              <p className="text-slate-300">
                Finds optimal routes across 50+ DEXs with zero slippage risk. Backed by ACE atomic guarantees.
              </p>
            </div>
          </div>
          <div className="flex items-start gap-2 mt-2">
            <Shield size={16} className="text-green-400 mt-0.5" />
            <p className="text-slate-300">
              <span className="font-semibold">100% Success or 100% Refund</span> guaranteed by the Atomic Commitment Engine
            </p>
          </div>
        </div>
      )}

      <div className="card-primary space-y-4">
        {/* From Asset */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="label-info">From</label>
            <span className="text-xs text-slate-400">
Balance: {assets.find(a => a.symbol === fromAsset)?.balance} {fromAsset}
            </span>
          </div>
          <div className="bg-slate-900 border border-slate-700 rounded-lg p-3">
            <div className="flex justify-between items-center mb-2">
              <div className="relative flex-1">
                <select
                  value={fromAsset}
                  onChange={(e) => setFromAsset(e.target.value)}
                  className="bg-transparent text-white text-lg font-semibold appearance-none cursor-pointer pr-8 w-full"
                >
                  {assets.map((asset) => (
                    <option key={asset.symbol} value={asset.symbol}>
                      {asset.symbol} ({asset.chain})
                    </option>
                  ))}
                </select>
                <ChevronDown size={18} className="absolute right-0 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
              </div>
              <input
                type="number"
                value={fromAmount}
                onChange={(e) => setFromAmount(e.target.value)}
                placeholder="0.00"
                className="bg-transparent text-white text-right text-xl font-bold w-1/2 outline-none"
                step="0.000001"
              />
            </div>
            <div className="flex justify-between text-xs text-slate-400">
              <span>Chain: {assets.find(a => a.symbol === fromAsset)?.chain}</span>
              <button
                onClick={() => {
                  const asset = assets.find(a => a.symbol === fromAsset)
                  if (asset) {
                    setFromAmount(asset.balance.toString())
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
            className="p-3 bg-slate-900 hover:bg-slate-800 rounded-full transition-colors relative -my-3 z-10"
          >
            <ArrowRightLeft size={20} className="text-linaz-primary" />
          </button>
        </div>

        {/* To Asset */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="label-info">To (Estimated)</label>
            <span className="text-xs text-slate-400">
              Balance: {assets.find(a => a.symbol === toAsset)?.balance} {toAsset}
            </span>
          </div>
          <div className="bg-slate-900 border border-slate-700 rounded-lg p-3">
            <div className="flex justify-between items-center mb-2">
              <div className="relative flex-1">
                <select
                  value={toAsset}
                  onChange={(e) => setToAsset(e.target.value)}
                  className="bg-transparent text-white text-lg font-semibold appearance-none cursor-pointer pr-8 w-full"
                >
                  {assets.filter(a => a.symbol !== fromAsset).map((asset) => (
                    <option key={asset.symbol} value={asset.symbol}>
                      {asset.symbol} ({asset.chain})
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
              Chain: {assets.find(a => a.symbol === toAsset)?.chain}
            </div>
          </div>
        </div>
        {/* Route Info */}
        {route && (
          <div className="p-3 bg-linaz-primary/5 border border-linaz-primary/20 rounded-lg">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-slate-400">ASRE Route</span>
              <span className="text-xs text-green-400 font-semibold">✓ Optimized</span>
            </div>
            <p className="text-sm font-medium">{route}</p>
            <div className="flex items-center justify-between mt-2 text-xs text-slate-400">
              <span>Fee: 0.3% + 0.005 LNC</span>
              <span>ACE Guarantee: Active</span>
            </div>
          </div>
        )}

        {/* Advanced Settings */}
        <div className="space-y-3">
          <button
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="flex items-center justify-between w-full p-3 bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors"
          >
            <div className="flex items-center gap-2">
              <Settings size={16} className="text-slate-400" />
              <span className="text-sm font-semibold">Advanced Settings</span>
            </div>
            <ChevronDown 
              size={16} 
              className={`text-slate-400 transition-transform ${showAdvanced ? 'rotate-180' : ''}`}
            />
          </button>

          {showAdvanced && (
            <div className="space-y-3 p-3 bg-slate-900/50 rounded-lg">
              <div>
                <label className="text-sm text-slate-400 mb-2 block">Slippage Tolerance</label>
                <div className="flex gap-2">
                  {['0.1', '0.5', '1.0', 'Custom'].map((value) => (
                    <button
                      key={value}
                      onClick={() => {
                        if (value !== 'Custom') setSlippage(value)
                      }}
                      className={`px-3 py-1.5 rounded text-xs font-semibold ${
                        slippage === value || (value === 'Custom' && !['0.1', '0.5', '1.0'].includes(slippage))
                          ? 'bg-linaz-primary text-white'
                          : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      {value === 'Custom' ? 'Custom' : `${value}%`}
                    </button>
                  ))}
                </div>
                {!['0.1', '0.5', '1.0'].includes(slippage) && (
                  <div className="mt-2 relative">
                    <input
                      type="number"
                      value={slippage}
                      onChange={(e) => setSlippage(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 text-white py-1.5 px-3 rounded text-sm"
                      placeholder="Custom %"
                      step="0.1"
                      min="0"
                      max="100"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">%</span>
                  </div>
                )}
              </div>

              <div>
                <label className="text-sm text-slate-400 mb-2 block">Transaction Deadline</label>
                <div className="relative">
                  <input
                    type="number"
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 text-white py-1.5 px-3 pr-10 rounded text-sm"
                    placeholder="Minutes"
                    min="1"
                    max="60"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">minutes</span>
                </div>
              </div>
            </div>
          )}
        </div>

        <button
          onClick={executeAtomicSwap}
          disabled={!fromAmount || !toAmount || loading}
          className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
              Processing via ACE...
            </>
          ) : (
            <>
              <ArrowRightLeft size={18} />
              Execute Atomic Swap
            </>
          )}
        </button>
      </div>
    </div>
  )
}
