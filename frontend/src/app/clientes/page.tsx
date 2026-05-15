'use client'

import { useState } from 'react'
import {
  UserPlus,
  Plus,
  ChevronLeft,
  Phone,
  Mail,
  ShoppingCart,
  MoreVertical,
  Search,
} from 'lucide-react'

const mockClientes = [
  { id: 1, nome: 'Tech Corp', contato: '(11) 99999-0001', email: 'contato@techcorp.com', totalGerado: 12500, ultimaCompra: '2026-05-10', compras: 8 },
  { id: 2, nome: 'XPTO Móveis', contato: '(11) 99999-0002', email: 'vendas@xptomoveis.com', totalGerado: 8900, ultimaCompra: '2026-05-08', compras: 5 },
  { id: 3, nome: 'Design Pro', contato: '(11) 99999-0003', email: 'projetos@designpro.com', totalGerado: 5600, ultimaCompra: '2026-05-05', compras: 3 },
  { id: 4, nome: 'Startup XYZ', contato: '(11) 99999-0004', email: 'hello@startupxyz.com', totalGerado: 3200, ultimaCompra: '2026-04-28', compras: 2 },
]

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)
}

export default function ClientesPage() {
  const [searchTerm, setSearchTerm] = useState('')

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-30">
        <div className="p-4">
          <div className="flex items-center gap-3 mb-4">
            <a href="/dashboard" className="p-2 -ml-2 rounded-lg hover:bg-slate-100">
              <ChevronLeft className="w-5 h-5 text-slate-600" />
            </a>
            <h1 className="font-semibold text-slate-900">Clientes</h1>
            <a href="/clientes/novo" className="ml-auto btn btn-primary btn-sm">
              <Plus className="w-4 h-4" />
            </a>
          </div>

          {/* Summary */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-primary-50 rounded-xl p-3">
              <p className="text-xs text-primary-600 font-medium">Total Clientes</p>
              <p className="text-xl font-bold text-primary-700">{mockClientes.length}</p>
            </div>
            <div className="bg-success-50 rounded-xl p-3">
              <p className="text-xs text-success-600 font-medium">Receita Total</p>
              <p className="text-xl font-bold text-success-700">{formatCurrency(30200)}</p>
            </div>
          </div>

          {/* Search */}
          <div className="mt-4 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar clientes..."
              className="input pl-9"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </header>

      {/* List */}
      <div className="p-4 space-y-3 pb-24">
        {mockClientes.map((cliente) => (
          <div key={cliente.id} className="card card-hover">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                  <UserPlus className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <p className="font-semibold text-slate-900">{cliente.nome}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="flex items-center gap-1 text-xs text-slate-500">
                      <Phone className="w-3 h-3" />
                      {cliente.contato}
                    </span>
                  </div>
                  <span className="flex items-center gap-1 text-xs text-slate-500 mt-0.5">
                    <Mail className="w-3 h-3" />
                    {cliente.email}
                  </span>
                </div>
              </div>
              <button className="p-1 rounded hover:bg-slate-100">
                <MoreVertical className="w-4 h-4 text-slate-400" />
              </button>
            </div>

            <div className="mt-3 pt-3 border-t border-slate-100 grid grid-cols-3 gap-2">
              <div className="text-center">
                <p className="text-xs text-slate-500">Total Gerado</p>
                <p className="font-semibold text-success-600 text-sm">{formatCurrency(cliente.totalGerado)}</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-slate-500">Compras</p>
                <p className="font-semibold text-slate-700 text-sm">{cliente.compras}</p>
              </div>
              <div className="text-center">
                <p className="text-xs text-slate-500">Última Compra</p>
                <p className="font-semibold text-slate-700 text-sm">
                  {new Date(cliente.ultimaCompra).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* FAB */}
      <a
        href="/clientes/novo"
        className="fixed bottom-6 right-6 w-14 h-14 bg-primary-600 rounded-full shadow-lg flex items-center justify-center lg:hidden"
      >
        <Plus className="w-6 h-6 text-white" />
      </a>
    </div>
  )
}