import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface Transaction {
  id: string
  type: 'send' | 'receive' | 'swap' | 'stake'
  from: string
  to: string
  amount: string
  asset: string
  status: 'pending' | 'success' | 'failed'
  timestamp: number
  hash?: string
  chain: string
}

interface TransactionState {
  transactions: Transaction[]
  addTransaction: (tx: Transaction) => void
  updateTransaction: (id: string, updates: Partial<Transaction>) => void
  getTransactions: (limit?: number) => Transaction[]
}

export const useTransactionStore = create<TransactionState>()(
  persist(
    (set, get) => ({
      transactions: [],

      addTransaction: (tx: Transaction) => set((state) => ({
        transactions: [tx, ...state.transactions],
      })),

      updateTransaction: (id: string, updates: Partial<Transaction>) => set((state) => ({
        transactions: state.transactions.map((tx) =>
          tx.id === id ? { ...tx, ...updates } : tx
        ),
      })),

      getTransactions: (limit = 10) => {
        const transactions = get().transactions
        return transactions.slice(0, limit)
      },
    }),
    {
      name: 'transaction-storage',
    }
  )
)
