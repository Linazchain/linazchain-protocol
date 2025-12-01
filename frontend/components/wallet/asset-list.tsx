'use client'

import { ChevronRight, InfoIcon } from 'lucide-react'
import { useState } from 'react'

interface Asset {
  id: string
  symbol: string
  name: string
  balance: number
  price: number
  change24h: number
  chain: string
}

const MOCK_ASSETS: Asset[] = [
  { id: '1', symbol: 'LNC', name: 'Lincoin', balance: 5000, price: 1.0, change24h: 2.5, chain: 'Linazchain' },
  { id: '2', symbol: 'ETH', name: 'Ethereum', balance: 1.5, price: 2300, change24h: 1.2, chain: 'Ethereum' },
  { id: '3', symbol: 'USDC', name: 'USD Coin', balance: 8000, price: 1.0, change24h: 0, chain: 'Multiple' },
  { id: '4', symbol: 'SOL', name: 'Solana', balance: 50, price: 140, change24h: -1.5, chain: 'Solana' },
]

export function AssetList() {
  const [selectedAsset, setSelectedAsset] = useState<string | null>(null)
  const [showInfo, setShowInfo] = useState(false)

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Your Assets</h3>
        <button
          onClick={() => setShowInfo(!showInfo)}
          className="p-1 hover:bg-slate-800 rounded"
        >
          <InfoIcon size={16} className="text-slate-400" />
        </button>
      </div>

      {showInfo && (
        <div className="mb-4 p-2 bg-purple-500/10 border border-purple-500/20 rounded text-xs">
          <p>All assets unified in your VAA wallet across 50+ blockchains</p>
        </div>
      )}

      <div className="space-y-2">
        {MOCK_ASSETS.map((asset) => (
          <div
            key={asset.id}
            onClick={() => setSelectedAsset(selectedAsset === asset.id ? null : asset.id)}
            className="card-secondary cursor-pointer hover:border-purple-500/40 transition-colors"
          >
            <div className="flex justify-between items-center">
              <div className="flex-1">
                <div className="flex justify-between mb-1">
                  <p className="font-semibold">{asset.symbol}</p>
                  <p className="font-semibold">${(asset.balance * asset.price).toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
                </div>
                <div className="flex justify-between text-xs text-slate-400">
                  <p>{asset.name}</p>
                  <p className={asset.change24h >= 0 ? 'text-green-400' : 'text-red-400'}>
                    {asset.change24h >= 0 ? '+' : ''}{asset.change24h.toFixed(1)}%
                  </p>
                </div>
              </div>
              <ChevronRight size={18} className="text-slate-600 ml-2" />
            </div>

            {selectedAsset === asset.id && (
              <div className="mt-3 pt-3 border-t border-slate-700 text-xs">
                <p className="mb-2"><span className="text-slate-400">Balance:</span> {asset.balance} {asset.symbol}</p>
                <p className="mb-2"><span className="text-slate-400">Price:</span> ${asset.price.toLocaleString()}</p>
                <p><span className="text-slate-400">Chain:</span> {asset.chain}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
