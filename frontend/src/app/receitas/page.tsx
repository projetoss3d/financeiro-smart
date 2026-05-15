'use client'

import { useState } from 'react'
import {
  DollarSign,
  Plus,
  Filter,
  Search,
  ArrowUpRight,
  ArrowDownRight,
  MoreVertical,
  ChevronLeft,
  Calendar,
} from 'lucide-react'

const mockReceitas = [
  { id: 1, descricao: 'Projeto móvel planejado - Cliente XPTO', valor: 4500, tipo: 'Móveis Planejados', socio: 'João Silva', data: '2026-05-14', custoDireto: 2800 },
  { id: 2, descricao: 'Impressão 3D - 50 peças', valor: 1200, tipo: 'Impressão 3D', socio: 'Maria Santos', data: '2026-05-13', custoDireto: 450 },
  { id: 3, descricao: 'Render 3D fachada comercial', valor: 800, tipo: 'Projetos 3D', socio: 'João Silva', data: '2026-05-12', custoDireto: 0 },
  { id: 4, descricao: 'Campanha Instagram - Tech Corp', valor: 2500, tipo: 'Social Media', socio: 'Pedro Costa', data: '2026-05-10', custoDireto: 0 },
  { id: 5, descricao: 'Impressão 3D - protótipo', valor: 350, tipo: 'Impressão 3D', socio: 'Maria Santos', data: '2026-05-08', custoDireto: 120 },
]

const tiposServico = ['Todos', 'Impressão 3D', 'Projetos 3D', 'Móveis Planejados', 'Social Media']
const socios = ['Todos', 'João Silva', 'Maria Santos', 'Pedro Costa']

export default function ReceitasPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filtroTipo, setFiltroTipo] = useState('Todos')
  const [filtroSocio, setFiltroSocio] = useState('Todos')
  const [showFiltros, setShowFiltros] = useState(false)

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value)
  }

  const totalReceitas = mockReceitas.reduce((acc, r) => acc + r.valor, 0)
  const totalLucro = mockReceitas.reduce((acc, r) => acc + (r.valor - (r.custoDireto || 0)), 0)

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-30">
        <div className="p-4">
          <div className="flex items-center gap-3 mb-4">
            <a href="/dashboard" className="p-2 -ml-2 rounded-lg hover:bg-slate-100">
              <ChevronLeft className="w-5 h-5 text-slate-600" />
            </a>
            <h1 className="font-semibold text-slate-900">Receitas</h1>
          </div>

          {/* Summary */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-success-50 rounded-xl p-3">
              <p className="text-xs text-success-600 font-medium">Total Recebido</p>
              <p className="text-lg font-bold text-success-700">{formatCurrency(totalReceitas)}</p>
            </div>
            <div className="bg-primary-50 rounded-xl p-3">
              <p className="text-xs text-primary-600 font-medium">Lucro Bruto</p>
              <p className="text-lg font-bold text-primary-700">{formatCurrency(totalLucro)}</p>
            </div>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="px-4 pb-4 flex gap-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar receitas..."
              className="input pl-9"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button
            onClick={() => setShowFiltros(!showFiltros)}
            className={`btn btn-secondary ${showFiltros ? 'bg-primary-50 text-primary-600' : ''}`}
          >
            <Filter className="w-4 h-4" />
          </button>
          <a href="/receitas/novo" className="btn btn-primary">
            <Plus className="w-4 h-4" />
          </a>
        </div>

        {/* Filters */}
        {showFiltros && (
          <div className="px-4 pb-4 space-y-3 border-t border-slate-100 pt-3 animate-slide-up">
            <div>
              <label className="label">Tipo de Serviço</label>
              <select
                className="input"
                value={filtroTipo}
                onChange={(e) => setFiltroTipo(e.target.value)}
              >
                {tiposServico.map((tipo) => (
                  <option key={tipo} value={tipo}>{tipo}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label">Sócio</label>
              <select
                className="input"
                value={filtroSocio}
                onChange={(e) => setFiltroSocio(e.target.value)}
              >
                {socios.map((socio) => (
                  <option key={socio} value={socio}>{socio}</option>
                ))}
              </select>
            </div>
          </div>
        )}
      </header>

      {/* List */}
      <div className="p-4 space-y-3 pb-24">
        {mockReceitas.map((receita) => (
          <div key={receita.id} className="card card-hover">
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <p className="font-medium text-slate-900 text-sm">{receita.descricao}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="badge badge-success">{receita.tipo}</span>
                  <span className="text-xs text-slate-500">{receita.socio}</span>
                </div>
              </div>
              <button className="p-1 rounded hover:bg-slate-100">
                <MoreVertical className="w-4 h-4 text-slate-400" />
              </button>
            </div>
            <div className="flex items-end justify-between">
              <div className="flex items-center gap-1 text-xs text-slate-500">
                <Calendar className="w-3 h-3" />
                {new Date(receita.data).toLocaleDateString('pt-BR')}
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-success-600">{formatCurrency(receita.valor)}</p>
                {receita.custoDireto > 0 && (
                  <p className="text-xs text-slate-500">
                    Lucro: {formatCurrency(receita.valor - receita.custoDireto)}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* FAB Mobile */}
      <a
        href="/receitas/novo"
        className="fixed bottom-6 right-6 w-14 h-14 bg-primary-600 rounded-full shadow-lg flex items-center justify-center lg:hidden"
      >
        <Plus className="w-6 h-6 text-white" />
      </a>
    </div>
  )
}