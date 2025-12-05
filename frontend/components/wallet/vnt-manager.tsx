'use client'

import { useState } from 'react'
import { Tag, Plus, Search, Shield, Copy, Check, Trash2, InfoIcon } from 'lucide-react'

interface VNT {
  id: string
  name: string
  address: string
  chain: string
  isVerified: boolean
  created: Date
}

export function VNTManager() {
  const [vnts, setVnts] = useState<VNT[]>([
    { id: '1', name: "Mom's Savings", address: '0x742d35Cc6634C0532925a3b844Bc9e...', chain: 'Ethereum', isVerified: true, created: new Date('2024-01-15') },
    { id: '2', name: "Aave V3 ETH Pool", address: '0x87870Bca3F3fD6335C3F4ce8392D6...', chain: 'Polygon', isVerified: true, created: new Date('2024-01-20') },
    { id: '3', name: "Staking Contract", address: '0x3d9819210A31b4961b30EF54bE2ae...', chain: 'Linazchain', isVerified: true, created: new Date('2024-02-01') },
    { id: '4', name: "DEX Router", address: '0xE592427A0AEce92De3Edee1F18E01...', chain: 'Arbitrum', isVerified: false, created: new Date('2024-02-05') },
  ])
  
  const [showNewForm, setShowNewForm] = useState(false)
  const [newVNT, setNewVNT] = useState({ name: '', address: '', chain: 'Linazchain' })
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [search, setSearch] = useState('')

  const handleCreateVNT = () => {
    if (!newVNT.name || !newVNT.address) return
    
    const newVNTItem: VNT = {
      id: Date.now().toString(),
      name: newVNT.name,
      address: newVNT.address,
      chain: newVNT.chain,
      isVerified: true,
      created: new Date()
    }
    
    setVnts([newVNTItem, ...vnts])
    setNewVNT({ name: '', address: '', chain: 'Linazchain' })
    setShowNewForm(false)
  }

  const handleCopyAddress = (address: string, id: string) => {
    navigator.clipboard.writeText(address)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const filteredVNTs = vnts.filter(vnt => 
    vnt.name.toLowerCase().includes(search.toLowerCase()) ||
    vnt.address.toLowerCase().includes(search.toLowerCase()) ||
    vnt.chain.toLowerCase().includes(search.toLowerCase())
  )


  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Tag size={20} className="text-linaz-primary" />
            VNT Address Book
          </h3>
          <p className="text-sm text-slate-400">Verified Named Tokens - No more copy-paste errors</p>
        </div>
        <button
          onClick={() => setShowNewForm(!showNewForm)}
          className="p-2 bg-linaz-primary/20 hover:bg-linaz-primary/30 rounded-lg transition-colors"
        >
          <Plus size={20} className="text-linaz-primary" />
        </button>
      </div>

      {showNewForm && (
        <div className="card-primary space-y-3">
          <div>
            <label className="label-info mb-2 block">VNT Name</label>
            <input
              type="text"
              value={newVNT.name}
              onChange={(e) => setNewVNT({ ...newVNT, name: e.target.value })}
              placeholder="e.g., Mom's Wallet, DEX Contract"
              className="w-full bg-slate-900 border border-slate-700 text-white py-2 px-3 rounded-lg"
            />
          </div>
          
          <div>
            <label className="label-info mb-2 block">Address</label>
            <input
              type="text"
              value={newVNT.address}
              onChange={(e) => setNewVNT({ ...newVNT, address: e.target.value })}
              placeholder="0x..."
              className="w-full bg-slate-900 border border-slate-700 text-white py-2 px-3 rounded-lg font-mono text-sm"
            />
          </div>
          
          <div>
            <label className="label-info mb-2 block">Chain</label>
            <select
              value={newVNT.chain}
              onChange={(e) => setNewVNT({ ...newVNT, chain: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 text-white py-2 px-3 rounded-lg"
            >
              <option value="Linazchain">Linazchain</option>
              <option value="Ethereum">Ethereum</option>
              <option value="Polygon">Polygon</option>
              <option value="Arbitrum">Arbitrum</option>
              <option value="Solana">Solana</option>
              <option value="Bitcoin">Bitcoin</option>
            </select>
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleCreateVNT}
              disabled={!newVNT.name || !newVNT.address}
              className="flex-1 btn-primary disabled:opacity-50"
            >
              <Shield size={16} className="inline mr-2" />
              Create VNT
            </button>
            <button
              onClick={() => setShowNewForm(false)}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="relative">
        <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search VNTs..."
          className="w-full bg-slate-900 border border-slate-700 text-white py-2 px-10 rounded-lg"
        />
      </div>

      <div className="space-y-2">
        {filteredVNTs.map((vnt) => (
          <div key={vnt.id} className="card-secondary">
            <div className="flex justify-between items-start mb-2">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <Tag size={14} className="text-linaz-primary" />
                  <p className="font-semibold">{vnt.name}</p>
                  {vnt.isVerified && (
                    <span className="px-1.5 py-0.5 bg-green-400/20 text-green-400 text-[10px] font-bold rounded">
                      ✓ VERIFIED
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-400 font-mono truncate">
                  {vnt.address}
                </p>
              </div>
<div className="flex items-center gap-1">
                <button
                  onClick={() => handleCopyAddress(vnt.address, vnt.id)}
                  className="p-1 hover:bg-slate-700 rounded transition-colors"
                  title="Copy address"
                >
                  {copiedId === vnt.id ? (
                    <Check size={14} className="text-green-400" />
                  ) : (
                    <Copy size={14} className="text-slate-400" />
                  )}
                </button>
                <button
                  onClick={() => setVnts(vnts.filter(v => v.id !== vnt.id))}
                  className="p-1 hover:bg-red-400/20 rounded transition-colors"
                  title="Delete VNT"
                >
                  <Trash2 size={14} className="text-slate-400 hover:text-red-400" />
                </button>
              </div>
            </div>
            <div className="flex justify-between items-center text-xs text-slate-400">
              <span className="px-2 py-0.5 bg-slate-800 rounded">{vnt.chain}</span>
              <span>Added {vnt.created.toLocaleDateString()}</span>
            </div>
          </div>
        ))}
      </div>

      {filteredVNTs.length === 0 && (
        <div className="text-center py-8">
          <Tag size={32} className="mx-auto text-slate-600 mb-2" />
          <p className="text-slate-400">No VNTs found</p>
          <p className="text-sm text-slate-500 mt-1">Create your first VNT to eliminate address errors</p>
        </div>
      )}
    </div>
  )
}
