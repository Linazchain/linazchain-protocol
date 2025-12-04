'use client'

import { useState } from 'react'
import { ArrowLeft, User, Scan, ChevronDown, Info } from 'lucide-react'

export function SendForm() {
  const [step, setStep] = useState<'method' | 'form'>('method')
  const [sendMethod, setSendMethod] = useState<'user' | 'onchain'>('onchain')
  const [recipient, setRecipient] = useState('')
  const [amount, setAmount] = useState('')
  const [selectedAsset, setSelectedAsset] = useState('LNC')
  const [network, setNetwork] = useState('auto')

  const assets = [
    { symbol: 'LNC', balance: 5000 },
    { symbol: 'USDT', balance: 8000 },
    { symbol: 'ETH', balance: 1.5 },
    { symbol: 'SOL', balance: 50 },
  ]

  const currentAsset = assets.find(a => a.symbol === selectedAsset)

  if (step === 'method') {
    return (
      <div className="space-y-6 pt-4">
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => {
              setSendMethod('user')
              setStep('form')
            }}
            className="card-primary hover:border-linaz-primary/40 transition-all h-36 flex flex-col justify-between"
          >
            <User size={32} className="text-linaz-primary" />
            <div className="text-left">
              <p className="font-semibold text-base mb-1">Send to Linazchain</p>
              <p className="text-sm text-slate-400">user</p>
            </div>
          </button>

          <button
            onClick={() => {
              setSendMethod('onchain')
              setStep('form')
            }}
            className="card-primary hover:border-linaz-primary/40 transition-all h-36 flex flex-col justify-between"
          >
            <div className="text-linaz-primary">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="text-left">
              <p className="font-semibold text-base">Send On-Chain</p>
            </div>
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen -mx-4 -mt-4">
      {/* Fixed Header */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-slate-800 bg-linaz-darker">
        <button onClick={() => setStep('method')} className="p-2 -ml-2">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl font-semibold">Send {selectedAsset}</h1>
        <div className="flex gap-1">
          <button className="p-2">
            <User size={22} />
          </button>
          <button className="p-2">
            <Scan size={22} />
          </button>
        </div>
      </div>
      {/* Scrollable Content */}
      <div className="flex-1 px-4 py-6 space-y-6 overflow-y-auto">
        {/* Address */}
        <div>
          <label className="text-sm text-slate-400 mb-3 block">Address</label>
          <div className="relative">
            <input
              type="text"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              placeholder="Long press to paste"
              className="w-full bg-slate-800 text-white py-4 px-4 pr-20 rounded-xl border-none outline-none text-base placeholder:text-slate-500"
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
              <button className="p-2 hover:bg-slate-700 rounded-lg transition-colors">
                <User size={20} className="text-slate-400" />
              </button>
              <button className="p-2 hover:bg-slate-700 rounded-lg transition-colors">
                <Scan size={20} className="text-slate-400" />
              </button>
            </div>
          </div>
        </div>

        {/* Network */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <label className="text-sm text-slate-400">Network</label>
            <Info size={16} className="text-slate-500" />
          </div>
          <div className="relative">
            <select
              value={network}
              onChange={(e) => setNetwork(e.target.value)}
              className="w-full bg-slate-800 text-white py-4 px-4 rounded-xl border-none outline-none appearance-none cursor-pointer text-base"
            >
              <option value="auto">Automatically match the network</option>
              <option value="ethereum">Ethereum</option>
              <option value="polygon">Polygon Amoy</option>
              <option value="arbitrum">Arbitrum</option>
            </select>
            <ChevronDown size={20} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>
        </div>

        {/* Amount */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <label className="text-sm text-slate-400">Withdraw Amount</label>
            <Info size={16} className="text-slate-500" />
          </div>
          <div className="bg-slate-800 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <input
                type="text"
                inputMode="decimal"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0"
                className="bg-transparent text-white outline-none flex-1 text-2xl font-medium placeholder:text-slate-600"
              />
              <div className="flex items-center gap-3 ml-4">
                <span className="text-base font-semibold">{selectedAsset}</span>
                <button 
                  onClick={() => currentAsset && setAmount(currentAsset.balance.toString())}
                  className="text-linaz-primary text-sm font-bold"
                >
                  Max
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Available</span>
              <span className="text-slate-300">{currentAsset?.balance.toLocaleString()} {selectedAsset}</span>
            </div>
          </div>
        </div>

        {/* Warnings */}
        <div className="space-y-3 text-xs text-slate-400 pt-2">
          <p>* Do not withdraw directly to a crowdfund or ICO. We will not credit your account with tokens from that sale.</p>
          <p>* Do not transact with Sanctioned Entities. <span className="text-linaz-primary">Learn more</span></p>
        </div>
      </div>

      {/* Fixed Bottom */}
      <div className="px-4 py-4 border-t border-slate-800 bg-linaz-darker">
        <div className="mb-4">
          <div className="flex items-baseline justify-between mb-2">
            <span className="text-sm text-slate-400">Receive amount</span>
            <div className="text-right">
              <span className="text-2xl font-bold text-linaz-primary">{amount || '0.00'}</span>
              <span className="text-lg font-bold text-linaz-primary ml-2">{selectedAsset}</span>
            </div>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-500">Network fee</span>
            <span className="text-slate-400">0.005 LNC</span>
          </div>
        </div>
        <button
          disabled={!recipient || !amount}
          className="w-full btn-primary py-4 text-base font-semibold disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Continue
        </button>
      </div>
    </div>
  )
}
