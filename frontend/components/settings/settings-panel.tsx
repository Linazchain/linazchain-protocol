'use client'

import { useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { CONTRACTS, NETWORK } from '@/lib/contracts'

export function SettingsPanel() {
  return (
    <div className="space-y-0">
      {/* Header */}
      <div className="p-4 border-b border-slate-800">
        <h1 className="text-2xl font-bold">Settings</h1>
      </div>

      {/* Settings List */}
      <div className="divide-y divide-slate-800">
        {/* General */}
        <SettingItem
          title="General"
          description="Currency conversion, primary currency, language and search engine."
        />

        {/* Security & Privacy */}
        <SettingItem
          title="Security & Privacy"
          description="Privacy settings, MetaMetrics, private key, and Secret Recovery Phrase."
        />

        {/* Advanced */}
        <SettingItem
          title="Advanced"
          description="Access developer features, reset account, setup testnets, state logs, IPFS gateway and custom RPC."
        />

        {/* Backup and sync */}
        <SettingItem
          title="Backup and sync"
          description="Back up your accounts and sync settings."
        />

        {/* Notifications */}
        <SettingItem
          title="Notifications"
          description="Manage your notifications"
        />

        {/* Contacts */}
        <SettingItem
          title="Contacts"
          description="Add, edit, remove, and manage your accounts."
        />

        {/* Buy & Sell Crypto */}
        <SettingItem
          title="Buy & Sell Crypto"
          description="Region & more..."
        />

        {/* Experimental */}
        <SettingItem
          title="Experimental"
          description="WalletConnect & more..."
        />

        {/* About Linazchain */}
        <SettingItem
          title="About Linazchain"
          description={`Version 1.0.0 • Network: ${NETWORK.name}`}
        />

        {/* Request a feature */}
        <button className="w-full p-4 text-left hover:bg-slate-900/50 transition-colors">
          <p className="font-semibold">Request a feature</p>
        </button>

        {/* Contact support */}
        <button className="w-full p-4 text-left hover:bg-slate-900/50 transition-colors">
          <p className="font-semibold">Contact support</p>
        </button>

        {/* Lock/Disconnect */}
        <button className="w-full p-4 text-left hover:bg-slate-900/50 transition-colors text-linaz-primary">
          <p className="font-semibold">Lock Wallet</p>
        </button>
      </div>

      {/* Contract Info Section */}
      <div className="p-4 mt-4">
        <div className="card-secondary space-y-2">
          <h3 className="label-info mb-3">DEPLOYED CONTRACTS</h3>
          <div className="space-y-2 text-xs">
            {Object.entries(CONTRACTS).map(([name, address]) => (
              <div key={name} className="flex justify-between items-center py-1">
                <span className="text-slate-400">{name}</span>
                <span className="text-slate-300 font-mono text-[10px]">
                  {address.slice(0, 6)}...{address.slice(-4)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function SettingItem({ 
  title, 
  description 
}: { 
  title: string
  description: string
}) {
  return (
    <button className="w-full p-4 text-left hover:bg-slate-900/50 transition-colors group">
      <div className="flex items-center justify-between">
        <div className="flex-1 pr-4">
          <p className="font-semibold mb-1">{title}</p>
          <p className="text-sm text-slate-400 leading-snug">{description}</p>
        </div>
        <ChevronRight 
          size={20} 
          className="text-slate-600 group-hover:text-slate-400 transition-colors flex-shrink-0" 
        />
      </div>
    </button>
  )
}
