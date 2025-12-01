'use client'

import { useState } from 'react'
import { 
  Shield, 
  Bell, 
  Globe, 
  Lock, 
  Eye, 
  Download,
  LogOut,
  ChevronRight,
  InfoIcon 
} from 'lucide-react'
import { useWalletStore } from '@/store/wallet-store'
import { CONTRACTS, NETWORK } from '@/lib/contracts'

export function SettingsPanel() {
  const { address, disconnect } = useWalletStore()
  const [notifications, setNotifications] = useState(true)
  const [biometric, setBiometric] = useState(false)
  const [vntRequired, setVntRequired] = useState(true)
  const [showInfo, setShowInfo] = useState(false)

  const handleExportKeys = () => {
    console.log('Exporting private keys...')
    alert('In production, this would securely export your keys')
  }

  const handleDisconnect = () => {
    disconnect()
    alert('Wallet disconnected')
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-xl font-semibold">Settings</h2>
        <button
          onClick={() => setShowInfo(!showInfo)}
          className="p-2 hover:bg-slate-800 rounded-lg"
        >
          <InfoIcon size={16} className="text-slate-400" />
        </button>
      </div>

      {showInfo && (
        <div className="p-3 bg-linaz-primary/10 border border-linaz-primary/30 rounded-lg text-sm">
          <p className="font-semibold mb-2">Veridium Autonomous Account (VAA)</p>
          <p className="text-slate-300">
            Your VAA is a smart contract wallet with social recovery, spending limits, and multi-chain support.
          </p>
        </div>
      )}

      {/* Account Section */}
      <div className="card-primary space-y-3">
        <h3 className="font-semibold flex items-center gap-2">
          <Shield size={18} className="text-linaz-primary" />
          Account
        </h3>
        
        <div className="space-y-2">
          <div className="flex justify-between items-center py-2">
            <div>
              <p className="text-sm font-semibold">Wallet Address</p>
              <p className="text-xs text-slate-400">
                {address ? `${address.slice(0, 6)}...${address.slice(-4)}` : '0x742d...89Ab'}
              </p>
            </div>
            <button className="p-2 hover:bg-slate-800 rounded-lg">
              <Eye size={16} className="text-slate-400" />
            </button>
          </div>

          <div className="flex justify-between items-center py-2">
            <div>
              <p className="text-sm font-semibold">Network</p>
              <p className="text-xs text-slate-400">{NETWORK.name}</p>
            </div>
            <ChevronRight size={16} className="text-slate-400" />
          </div>
        </div>
      </div>
      {/* Security Section */}
      <div className="card-primary space-y-3">
        <h3 className="font-semibold flex items-center gap-2">
          <Lock size={18} className="text-linaz-primary" />
          Security
        </h3>

        <div className="space-y-3">
          {/* Biometric Auth */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold">Biometric Authentication</p>
              <p className="text-xs text-slate-400">Use fingerprint/Face ID</p>
            </div>
            <button
              onClick={() => setBiometric(!biometric)}
              className={`w-12 h-6 rounded-full transition-colors ${
                biometric ? 'bg-linaz-primary' : 'bg-slate-700'
              }`}
            >
              <div
                className={`w-5 h-5 bg-white rounded-full transition-transform ${
                  biometric ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {/* VNT Requirement */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold">Require VNT for Large Transfers</p>
              <p className="text-xs text-slate-400">High-value tx verification</p>
            </div>
            <button
              onClick={() => setVntRequired(!vntRequired)}
              className={`w-12 h-6 rounded-full transition-colors ${
                vntRequired ? 'bg-linaz-primary' : 'bg-slate-700'
              }`}
            >
              <div
                className={`w-5 h-5 bg-white rounded-full transition-transform ${
                  vntRequired ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {/* Export Keys */}
          <button
            onClick={handleExportKeys}
            className="w-full flex items-center justify-between py-3 px-4 bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors"
          >
            <div className="flex items-center gap-3">
              <Download size={18} className="text-slate-400" />
              <span className="text-sm font-semibold">Export Private Keys</span>
            </div>
            <ChevronRight size={16} className="text-slate-400" />
          </button>
        </div>
      </div>
      {/* Preferences Section */}
      <div className="card-primary space-y-3">
        <h3 className="font-semibold flex items-center gap-2">
          <Globe size={18} className="text-linaz-primary" />
          Preferences
        </h3>

        <div className="space-y-3">
          {/* Notifications */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Bell size={18} className="text-slate-400" />
              <div>
                <p className="text-sm font-semibold">Notifications</p>
                <p className="text-xs text-slate-400">Transaction alerts</p>
              </div>
            </div>
            <button
              onClick={() => setNotifications(!notifications)}
              className={`w-12 h-6 rounded-full transition-colors ${
                notifications ? 'bg-linaz-primary' : 'bg-slate-700'
              }`}
            >
              <div
                className={`w-5 h-5 bg-white rounded-full transition-transform ${
                  notifications ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {/* Currency */}
          <button className="w-full flex items-center justify-between py-3 px-4 bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors">
            <div>
              <p className="text-sm font-semibold">Currency</p>
              <p className="text-xs text-slate-400">USD</p>
            </div>
            <ChevronRight size={16} className="text-slate-400" />
          </button>

          {/* Language */}
          <button className="w-full flex items-center justify-between py-3 px-4 bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors">
            <div>
              <p className="text-sm font-semibold">Language</p>
              <p className="text-xs text-slate-400">English</p>
            </div>
            <ChevronRight size={16} className="text-slate-400" />
          </button>
        </div>
      </div>

      {/* Contract Addresses */}
      <div className="card-secondary space-y-2">
        <h3 className="label-info">Deployed Contracts</h3>
        <div className="space-y-1 text-xs">
          {Object.entries(CONTRACTS).map(([name, address]) => (
            <div key={name} className="flex justify-between">
              <span className="text-slate-400">{name}:</span>
              <span className="text-slate-300 font-mono">{address.slice(0, 10)}...</span>
            </div>
          ))}
        </div>
      </div>

      {/* Disconnect */}
      <button
        onClick={handleDisconnect}
        className="w-full btn-secondary flex items-center justify-center gap-2 text-red-400 hover:bg-red-900/20"
      >
        <LogOut size={18} />
        Disconnect Wallet
      </button>

      {/* Version */}
      <p className="text-center text-xs text-slate-500">
        Linazchain Wallet v1.0.0
      </p>
    </div>
  )
}
