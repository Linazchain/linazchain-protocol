import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface SettingsState {
  theme: 'dark' | 'light'
  currency: 'USD' | 'EUR' | 'GBP'
  language: 'en' | 'es' | 'fr' | 'de'
  notifications: boolean
  biometric: boolean
  spendingLimit: number
  requireVNT: boolean
  defaultSlippage: number
  autoLock: number // in minutes
  hideBalances: boolean
  
  setTheme: (theme: 'dark' | 'light') => void
  setCurrency: (currency: 'USD' | 'EUR' | 'GBP') => void
  setLanguage: (language: 'en' | 'es' | 'fr' | 'de') => void
  setNotifications: (enabled: boolean) => void
  setBiometric: (enabled: boolean) => void
  setSpendingLimit: (limit: number) => void
  setRequireVNT: (require: boolean) => void
  setDefaultSlippage: (slippage: number) => void
  setAutoLock: (minutes: number) => void
  setHideBalances: (hide: boolean) => void
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      theme: 'dark',
      currency: 'USD',
      language: 'en',
      notifications: true,
      biometric: false,
      spendingLimit: 10000,
      requireVNT: true,
      defaultSlippage: 0.5,
      autoLock: 5,
      hideBalances: false,

      setTheme: (theme) => set({ theme }),
      setCurrency: (currency) => set({ currency }),
      setLanguage: (language) => set({ language }),
      setNotifications: (notifications) => set({ notifications }),
      setBiometric: (biometric) => set({ biometric }),
      setSpendingLimit: (spendingLimit) => set({ spendingLimit }),
      setRequireVNT: (requireVNT) => set({ requireVNT }),
      setDefaultSlippage: (defaultSlippage) => set({ defaultSlippage }),
      setAutoLock: (autoLock) => set({ autoLock }),
      setHideBalances: (hideBalances) => set({ hideBalances }),
    }),
    {
      name: 'settings-storage',
    }
  )
)
