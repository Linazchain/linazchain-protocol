'use client'

import { useState } from 'react'
import { Send, InfoIcon, ChevronDown } from 'lucide-react'
import { CONTRACTS } from '@/lib/contracts'

export function SendForm() {
  const [recipient, setRecipient] = useState('')
  const [amount, setAmount] = useState('')
  const [selectedAsset, setSelectedAsset] = useState('LNC')
  const [showInfo, setShowInfo] = useState(false)
  const [useVNT, setUseVNT] = useState(false)
  const [vntName, setVntName] = useState('')

  const assets = [
    { symbol: 'LNC', balance: 5000 },
    { symbol: 'ETH', balance: 1.5 },
    { symbol: 'USDC', balance: 8000 },
    { symbol: 'SOL', balance: 50 },
  ]

  const handleSend = async () => {
    console.log('Sending:', { recipient, amount, selectedAsset, useVNT, vntName })
    // Will integrate with smart contracts
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-xl font-semibold">Send Tokens</h2>
        <button
          onClick={() => setShowInfo(!showInfo)}
          className="p-2 hover:bg-slate-800 rounded-lg"
        >
          <InfoIcon size={16} className="text-slate-400" />
        </button>
      </div>

      {showInfo && (
        <div className="p-3 bg-linaz-primary/10 border border-linaz-primary/30 rounded-lg text-sm">
          <p className="font-semibold mb-2">Atomic Cross-Chain Sending</p>
          <p className="text-slate-300">
            Send to any address on any supported chain. The Atomic Commitment Engine (ACE) guarantees delivery or full rollback.
          </p>
        </div>
      )}

      <div className="card-primary space-y-4">
        {/* Asset Selection */}
        <div>
          <label className="label-info mb-2 block">Select Asset</label>
          <div className="relative">
            <select
              value={selectedAsset}
              onChange={(e) => setSelectedAsset(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 text-white py-3 px-4 rounded-lg appearance-none cursor-pointer"
            >
              {assets.map((asset) => (
                <option key={asset.symbol} value={asset.symbol}>
                  {asset.symbol} - Balance: {asset.balance}
                </option>
              ))}
            </select>
            <ChevronDown size={20} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>
        </div>
       {/* Amount */}
        <div>
          <label className="label-info mb-2 block">Amount</label>
          <div className="relative">
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full bg-slate-900 border border-slate-700 text-white py-3 px-4 rounded-lg"
            />
            <button
              onClick={() => {
                const asset = assets.find(a => a.symbol === selectedAsset)
                if (asset) setAmount(asset.balance.toString())
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-linaz-primary text-sm font-semibold"
            >
              MAX
            </button>
          </div>
        </div>

        {/* VNT Toggle */}
        <div className="flex items-center justify-between p-3 bg-slate-900 rounded-lg">
          <div>
            <p className="font-semibold text-sm">Use VNT Address</p>
            <p className="text-xs text-slate-400">Send to verified named token</p>
          </div>
          <button
            onClick={() => setUseVNT(!useVNT)}
            className={`w-12 h-6 rounded-full transition-colors ${
              useVNT ? 'bg-linaz-primary' : 'bg-slate-700'
            }`}
          >
            <div
              className={`w-5 h-5 bg-white rounded-full transition-transform ${
                useVNT ? 'translate-x-6' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        {/* Recipient */}
        <div>
          <label className="label-info mb-2 block">
            {useVNT ? 'VNT Name' : 'Recipient Address'}
          </label>
          {useVNT ? (
            <input
              type="text"
              value={vntName}
              onChange={(e) => setVntName(e.target.value)}
              placeholder="@username"
              className="w-full bg-slate-900 border border-slate-700 text-white py-3 px-4 rounded-lg"
            />
          ) : (
            <input
              type="text"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              placeholder="0x..."
              className="w-full bg-slate-900 border border-slate-700 text-white py-3 px-4 rounded-lg"
            />
          )}
        </div>

        {/* Send Button */}
        <button
          onClick={handleSend}
          disabled={!amount || (!recipient && !vntName)}
          className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Send size={18} />
          Send {amount} {selectedAsset}
        </button>

        {/* Fee Info */}
        <div className="text-xs text-slate-400 text-center">
          <p>Estimated Fee: 0.005 LNC</p>
          <p>Powered by ACE - Atomic finality guaranteed</p>
        </div>
      </div>
    </div>
  )
}
