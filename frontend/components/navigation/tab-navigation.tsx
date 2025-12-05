'use client'

import { Wallet, Send, ArrowRightLeft, TrendingUp, Settings } from 'lucide-react'

interface TabNavigationProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

export function TabNavigation({ activeTab, onTabChange }: TabNavigationProps) {
  const tabs = [
    { id: 'wallet', label: 'Wallet', icon: Wallet },
    { id: 'send', label: 'Send', icon: Send },
    { id: 'swap', label: 'Swap', icon: ArrowRightLeft },
    { id: 'stake', label: 'Stake', icon: TrendingUp },
    { id: 'settings', label: 'Settings', icon: Settings },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-slate-900/95 backdrop-blur-lg border-t border-purple-500/20 flex justify-around items-center h-20 z-50">
      {tabs.map((tab) => {
        const Icon = tab.icon
        const isActive = activeTab === tab.id

        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex flex-col items-center justify-center py-2 px-2 transition-all ${
              isActive
                ? 'text-purple-500'
                : 'text-slate-400 hover:text-slate-300'
            }`}
          >
            <div className={`p-2 rounded-lg ${isActive ? 'bg-purple-500/20' : ''}`}>
              <Icon size={20} />
            </div>
            <span className="text-xs font-medium mt-1">{tab.label}</span>
          </button>
        )
      })}
    </nav>
  )
}
