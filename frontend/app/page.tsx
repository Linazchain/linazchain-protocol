'use client'

import { Dashboard } from '@/components/wallet/dashboard'
import { SendForm } from '@/components/send/send-form'
import { SwapForm } from '@/components/swap/swap-form'
import { StakeForm } from '@/components/stake/stake-form'
import { SettingsPanel } from '@/components/settings/settings-panel'
import { TabNavigation } from '@/components/navigation/tab-navigation'
import { useState } from 'react'

export default function Home() {
  const [activeTab, setActiveTab] = useState('wallet')

  return (
    <div className="min-h-screen bg-linaz-darker flex flex-col">
      <div className="flex-1 overflow-y-auto pb-24">
        <div className="p-4 max-w-md mx-auto">
          {activeTab === 'wallet' && <Dashboard />}
          {activeTab === 'send' && <SendForm />}
          {activeTab === 'swap' && <SwapForm />}
          {activeTab === 'stake' && <StakeForm />}
          {activeTab === 'settings' && <SettingsPanel />}
        </div>
      </div>

      <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  )
}
