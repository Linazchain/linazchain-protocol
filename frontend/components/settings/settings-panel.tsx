'use client'

import { Shield, Bell, LogOut, InfoIcon } from 'lucide-react'
import { useState } from 'react'
import { CONTRACTS, NETWORK } from '@/lib/contracts'

export function SettingsPanel() {
  const [showInfo, setShowInfo] = useState(false)

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Settings</h2>
        <button onClick={() => setShowInfo(!showInfo)} className="p-2 hover:bg-slate-800 rounded-lg">
          <InfoIcon size={16} className="text-slate-400" />
        </button>
      </div>

      {showInfo && (
        <div className="p-3 bg-linaz-primary/10 border border-linaz-primary/30 rounded-lg text-sm">
          <p className="font-semibold mb-2">VAA Settings</p>
          <p className="text-slate-300">Configure your Veridium Autonomous Account</p>
        </div>
      )}

      <div className="card-primary space-y-3">
        <h3 className="font-semibold flex items-center gap-2">
          <Shield size={18} className="text-linaz-primary" />
          Account
        </h3>
        <div className="text-sm space-y-2">
          <div className="flex justify-between">
            <span className="text-slate-400">Network:</span>
            <span>{NETWORK.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Chain ID:</span>
            <span>{NETWORK.chainId}</span>
          </div>
        </div>
      </div>

      <div className="card-primary space-y-3">
        <h3 className="font-semibold flex items-center gap-2">
          <Bell size={18} className="text-linaz-primary" />
          Notifications
        </h3>
        <p className="text-sm text-slate-400">Receive alerts for transactions</p>
      </div>

      <div className="card-secondary space-y-2">
        <h3 className="label-info">Contracts</h3>
        <div className="space-y-1 text-xs">
          {Object.entries(CONTRACTS).slice(0, 3).map(([name, addr]) => (
            <div key={name} className="flex justify-between">
              <span className="text-slate-400">{name}:</span>
              <span className="font-mono">{addr.slice(0, 10)}...</span>
            </div>
          ))}
        </div>
      </div>

      <button className="w-full btn-secondary text-red-400">
        <LogOut size={18} className="inline mr-2" />
        Disconnect
      </button>
    </div>
  )
}
