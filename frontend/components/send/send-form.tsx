'use client'

import { useState } from 'react'
import { ArrowLeft, QrCode, User, Scan, ChevronDown, Info } from 'lucide-react'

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
      <div className="space-y-6">
        {/* Method Selection Cards */}
        <div className="grid grid-cols-2 gap-4">
          {/* Send to Linazchain user (VNT) */}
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

          {/* Send On-Chain */}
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
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <button onClick={() => setStep('method')} className="p-2 hover:bg-slate-800 rounded-lg">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl font-bold">Send {selectedAsset}</h1>
        <div className="flex gap-2">
          <button className="p-2 hover:bg-slate-800 rounded-lg">
            <User size={20} className="text-slate-400" />
          </button>
          <button className="p-2 hover:bg-slate-800 rounded-lg">
            <Scan size={20} className="text-slate-400" />
          </button>
        </div>
      </div>

      {/* Form */}
      <div className="space-y-4">
        {/* Address Input */}
        <div>
          <label className="label-info mb-2 block">Address</label>
          <div className="relative">
            <input
              type="text"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              placeholder="Long press to paste"
              className="w-full bg-slate-900 border border-slate-700 text-white py-4 px-4 pr-24 rounded-lg"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-2">
              <button className="p-2 hover:bg-slate-700 rounded-lg">
                <User size={18} className="text-slate-400" />
              </button>
              <button className="p-2 hover:bg-slate-700 rounded-lg">
                <Scan size={18} className="text-slate-400" />
              </button>
            </div>
          </div>
        </div>
        {/* Network Selection */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <label className="label-info">Network</label>
            <Info size={14} className="text-slate-500" />
          </div>
          <div className="relative">
            <select
              value={network}
              onChange={(e) => setNetwork(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 text-white py-4 px-4 rounded-lg appearance-none cursor-pointer"
            >
              <option value="auto">Automatically match the network</option>
              <option value="ethereum">Ethereum</option>
              <option value="polygon">Polygon Amoy</option>
              <option value="arbitrum">Arbitrum</option>
            </select>
            <ChevronDown size={20} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>
        </div>

        {/* Amount Input */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <label className="label-info">Withdraw Amount</label>
            <Info size={14} className="text-slate-500" />
          </div>
          <div className="card-primary">
            <div className="flex items-center justify-between mb-3">
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Minimum 0"
                className="bg-transparent text-2xl font-bold text-white outline-none flex-1"
              />
              <div className="flex items-center gap-3">
                <span className="text-xl font-bold text-linaz-primary">{selectedAsset}</span>
                <button 
                  onClick={() => currentAsset && setAmount(currentAsset.balance.toString())}
                  className="text-linaz-primary text-sm font-bold hover:text-purple-400"
                >
                  Max
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">Available</span>
              <span className="text-white">{currentAsset?.balance.toLocaleString()} {selectedAsset}</span>
            </div>
          </div>
        </div>

        {/* Warnings */}
        <div className="card-secondary space-y-2 text-xs text-slate-400">
          <p>* Do not withdraw directly to a crowdfund or ICO. We will not credit your account with tokens from that sale.</p>
          <p>* Do not transact with Sanctioned Entities. <span className="text-linaz-primary cursor-pointer hover:underline">Learn more</span></p>
        </div>
      </div>

      {/* Bottom Summary */}
      <div className="card-primary mt-6">
        <div className="mb-4">
          <div className="flex items-baseline justify-between mb-2">
            <span className="text-sm text-slate-400">Receive amount</span>
            <span className="text-3xl font-bold text-linaz-primary">{amount || '0.00'} {selectedAsset}</span>
          </div>
          <div className="flex items-center justify-between text-sm text-slate-400">
            <span>Network fee</span>
            <span>0.005 LNC</span>
          </div>
        </div>
        <button
          disabled={!recipient || !amount}
          className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Continue
        </button>
      </div>
    </div>
  )
}
