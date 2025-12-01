import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface WalletState {
  address: string | null
  balance: number
  chainId: number
  isConnected: boolean
  
  connect: (address: string) => void
  disconnect: () => void
  setBalance: (balance: number) => void
  setChainId: (chainId: number) => void
}

export const useWalletStore = create<WalletState>()(
  persist(
    (set) => ({
      address: null,
      balance: 0,
      chainId: 80002,
      isConnected: false,

      connect: (address: string) => set({
        address,
        isConnected: true,
      }),

      disconnect: () => set({
        address: null,
        isConnected: false,
      }),

      setBalance: (balance: number) => set({ balance }),
      setChainId: (chainId: number) => set({ chainId }),
    }),
    {
      name: 'wallet-storage',
    }
  )
)
