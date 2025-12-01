'use client'

import { Dashboard } from '@/components/wallet/dashboard'
import { TabNavigation } from '@/components/navigation/tab-navigation'
import { useState } from 'react'

export default function Home() {
  const [activeTab, setActiveTab] = useState('wallet')

  return (
    <div className="h-screen bg-black flex flex-col">
      <div className="flex-1 overflow-y-auto pb-20">
        {activeTab === 'wallet' && <Dashboard />}
        {activeTab === 'send' && <SendPage />}
        {activeTab === 'swap' && <SwapPage />}
        {activeTab === 'stake' && <StakePage />}
        {activeTab === 'settings' && <SettingsPage />}
      </div>

      <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  )
}

function SendPage() {
  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Send</h1>
      <div className="card-primary">
        <p className="text-slate-400">Send transaction interface - Coming soon</p>
        <p className="text-sm text-slate-500 mt-2">Connect your wallet to send tokens across chains</p>
      </div>
    </div>
  )
}

function SwapPage() {
  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Swap</h1>
      <div className="card-primary">
        <p className="text-slate-400">Atomic Swap Router (ASRE) - Coming soon</p>
        <p className="text-sm text-slate-500 mt-2">Swap tokens across multiple DEXs with best rates</p>
      </div>
    </div>
  )
}

function StakePage() {
  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Stake</h1>
      <div className="card-primary">
        <p className="text-slate-400">V-GOV DAO Staking - Coming soon</p>
        <p className="text-sm text-slate-500 mt-2">Stake LNC tokens and participate in governance</p>
      </div>
    </div>
  )
}

function SettingsPage() {
  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Settings</h1>
      <div className="card-primary space-y-4">
        <div>
          <h3 className="font-semibold mb-2">Account</h3>
          <p className="text-sm text-slate-400">Manage your VAA settings</p>
        </div>
        <div>
          <h3 className="font-semibold mb-2">Security</h3>
          <p className="text-sm text-slate-400">Biometric & VNT verification</p>
        </div>
        <div>
          <h3 className="font-semibold mb-2">Network</h3>
          <p className="text-sm text-slate-400">Polygon Amoy Testnet</p>
        </div>
      </div>
    </div>
  )
}
