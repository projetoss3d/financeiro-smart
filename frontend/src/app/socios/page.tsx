'use client'

import { useState } from 'react'
import {
  Users,
  Plus,
  ChevronLeft,
  Crown,
  TrendingUp,
  DollarSign,
  MoreVertical,
} from 'lucide-react'

const mockSocios = [
  {
    id: 1,
    nome: 'João Silva',
    tipo: 'operacional',
    participacao: 65,
    telefone: '(11) 99999-1111',
    email: 'joao@empresa.com',
    lucroMes: 8420,
    totalVendido: 28450,
  },
  {
    id: 2,
    nome: 'Maria Santos',
    tipo: 'operacional',
    participacao: 25,
    telefone: '(11) 99999-2222',
    email: 'maria@empresa.com',
    lucroMes: 3205,
    totalVendido: 12400,
  },
  {
    id: 3,
    nome: 'Pedro Costa',
    tipo: 'investidor',
    participacao: 10,
    telefone: '(11) 99999-3333',
    email: 'pedro@empresa.com',
    lucroMes: 1222.50,
    totalVendido: 4500,
  },
]

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value)
}

export default function SociosPage() {
  const [showDetails, setShowDetails] = useState<number | null>(null)

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-30">
        <div className="p-4">
          <div className="flex items-center gap-3 mb-4">
            <a href="/dashboard" className="p-2 -ml-2 rounded-lg hover:bg-slate-100">
              <ChevronLeft className="w-5 h-5 text-slate-600" />
            </a>
            <h1 className="font-semibold text-slate-900">Sócios</h1>
            <a href="/socios/novo" className="ml-auto btn btn-primary btn-sm">
              <Plus className="w-4 h-4" />
            </a>
          </div>

          {/* Summary */}
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-primary-50 rounded-xl p-3 text-center">
              <p className="text-xs text-primary-600 font-medium">Total Sócios</p>
              <p className="text-xl font-bold text-primary-700">{mockSocios.length}</p>
            </div>
            <div className="bg-success-50 rounded-xl p-3 text-center">
              <p className="text-xs text-success-600 font-medium">Lucro Total</p>
              <p className="text-lg font-bold text-success-700">{formatCurrency(12847.50)}</p>
            </div>
            <div className="bg-slate-50 rounded-xl p-3 text-center">
              <p className="text-xs text-slate-500 font-medium">Maior</p>
              <p className="text-lg font-bold text-slate-700">{mockSocios[0].nome.split(' ')[0]}</p>
            </div>
          </div>
        </div>
      </header>

      {/* List */}
      <div className="p-4 space-y-3">
        {mockSocios.map((socio) => (
          <div key={socio.id} className="card card-hover">
            <div
              className="flex items-center gap-3 cursor-pointer"
              onClick={() => setShowDetails(showDetails === socio.id ? null : socio.id)}
            >
              {/* Avatar */}
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                socio.tipo === 'operacional' ? 'bg-primary-100' : 'bg-amber-100'
              }`}>
                {socio.tipo === 'operacional' ? (
                  <Users className="w-6 h-6 text-primary-600" />
                ) : (
                  <Crown className="w-6 h-6 text-amber-600" />
                )}
              </div>

              {/* Info */}
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-semibold text-slate-900">{socio.nome}</p>
                  <span className={`badge ${socio.tipo === 'operacional' ? 'badge-info' : 'badge-warning'}`}>
                    {socio.tipo === 'operacional' ? 'Operacional' : 'Investidor'}
                  </span>
                </div>
                <p className="text-xs text-slate-500">{socio.participacao}% participação</p>
              </div>

              {/* Lucro */}
              <div className="text-right">
                <p className="font-bold text-success-600">{formatCurrency(socio.lucroMes)}</p>
                <p className="text-xs text-slate-500">este mês</p>
              </div>

              <button className="p-2 rounded-lg hover:bg-slate-100">
                <MoreVertical className="w-4 h-4 text-slate-400" />
              </button>
            </div>

            {/* Details expand */}
            {showDetails === socio.id && (
              <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-2 gap-3 animate-slide-up">
                <div className="bg-slate-50 rounded-xl p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <DollarSign className="w-4 h-4 text-slate-400" />
                    <span className="text-xs text-slate-500">Total Vendido</span>
                  </div>
                  <p className="font-semibold text-slate-900">{formatCurrency(socio.totalVendido)}</p>
                </div>
                <div className="bg-slate-50 rounded-xl p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <TrendingUp className="w-4 h-4 text-slate-400" />
                    <span className="text-xs text-slate-500">Lucro Líquido</span>
                  </div>
                  <p className="font-semibold text-slate-900">{formatCurrency(socio.lucroMes)}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-xs text-slate-500 mb-1">Contato</p>
                  <p className="text-sm text-slate-700">{socio.email}</p>
                  <p className="text-sm text-slate-700">{socio.telefone}</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* FAB */}
      <a
        href="/socios/novo"
        className="fixed bottom-6 right-6 w-14 h-14 bg-primary-600 rounded-full shadow-lg flex items-center justify-center lg:hidden"
      >
        <Plus className="w-6 h-6 text-white" />
      </a>
    </div>
  )
}