'use client'

import { useState } from 'react'
import {
  Receipt,
  Plus,
  Filter,
  Search,
  MoreVertical,
  ChevronLeft,
  Calendar,
  AlertTriangle,
  Repeat,
} from 'lucide-react'

const mockDespesas = [
  { id: 1, descricao: 'Filamento PLA 1kg', valor: 280, categoria: 'Material', tipo: 'variável', recorrente: false, data: '2026-05-14' },
  { id: 2, descricao: 'Adobe Creative Cloud', valor: 239.90, categoria: 'Assinaturas', tipo: 'fixo', recorrente: true, data: '2026-05-01' },
  { id: 3, descricao: 'Uber - entrega cliente', valor: 45.50, categoria: 'Transporte', tipo: 'variável', recorrente: false, data: '2026-05-13' },
  { id: 4, descricao: 'Anúncio Google Ads', valor: 500, categoria: 'Marketing', tipo: 'variável', recorrente: true, data: '2026-05-10' },
  { id: 5, descricao: 'Conta de energia', valor: 380, categoria: 'Energia', tipo: 'fixo', recorrente: true, data: '2026-05-05' },
  { id: 6, descricao: 'Bico de impressão reposição', valor: 85, categoria: 'Ferramentas', tipo: 'variável', recorrente: false, data: '2026-05-08' },
]

const categorias = ['Todos', 'Material', 'Ferramentas', 'Marketing', 'Transporte', 'Assinaturas', 'Energia']
const tipos = ['Todos', 'Fixo', 'Variável']
const situacoes = ['Todos', 'Recorrentes', 'Não recorrentes']

export default function DespesasPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filtroCategoria, setFiltroCategoria] = useState('Todos')
  const [filtroTipo, setFiltroTipo] = useState('Todos')
  const [filtroSituacao, setFiltroSituacao] = useState('Todos')
  const [showFiltros, setShowFiltros] = useState(false)

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value)
  }

  const totalDespesas = mockDespesas.reduce((acc, d) => acc + d.valor, 0)
  const despesasFixas = mockDespesas.filter((d) => d.tipo === 'fixo').reduce((acc, d) => acc + d.valor, 0)
  const despesasVariaveis = mockDespesas.filter((d) => d.tipo === 'variável').reduce((acc, d) => acc + d.valor, 0)

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-30">
        <div className="p-4">
          <div className="flex items-center gap-3 mb-4">
            <a href="/dashboard" className="p-2 -ml-2 rounded-lg hover:bg-slate-100">
              <ChevronLeft className="w-5 h-5 text-slate-600" />
            </a>
            <h1 className="font-semibold text-slate-900">Despesas</h1>
          </div>

          {/* Summary */}
          <div className="space-y-2">
            <div className="bg-danger-50 rounded-xl p-3">
              <p className="text-xs text-danger-600 font-medium">Total de Despesas</p>
              <p className="text-lg font-bold text-danger-700">{formatCurrency(totalDespesas)}</p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-slate-50 rounded-xl p-3">
                <p className="text-xs text-slate-500">Fixas</p>
                <p className="text-sm font-semibold text-slate-700">{formatCurrency(despesasFixas)}</p>
              </div>
              <div className="bg-slate-50 rounded-xl p-3">
                <p className="text-xs text-slate-500">Variáveis</p>
                <p className="text-sm font-semibold text-slate-700">{formatCurrency(despesasVariaveis)}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="px-4 pb-4 flex gap-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Buscar despesas..."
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
          <a href="/despesas/novo" className="btn btn-danger">
            <Plus className="w-4 h-4" />
          </a>
        </div>

        {/* Filters */}
        {showFiltros && (
          <div className="px-4 pb-4 space-y-3 border-t border-slate-100 pt-3 animate-slide-up">
            <div>
              <label className="label">Categoria</label>
              <select className="input" value={filtroCategoria} onChange={(e) => setFiltroCategoria(e.target.value)}>
                {categorias.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="label">Tipo</label>
                <select className="input" value={filtroTipo} onChange={(e) => setFiltroTipo(e.target.value)}>
                  {tipos.map((tipo) => <option key={tipo} value={tipo}>{tipo}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Situação</label>
                <select className="input" value={filtroSituacao} onChange={(e) => setFiltroSituacao(e.target.value)}>
                  {situacoes.map((sit) => <option key={sit} value={sit}>{sit}</option>)}
                </select>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* List */}
      <div className="p-4 space-y-3 pb-24">
        {mockDespesas.map((despesa) => (
          <div key={despesa.id} className="card card-hover">
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <p className="font-medium text-slate-900 text-sm">{despesa.descricao}</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="badge badge-slate">{despesa.categoria}</span>
                  <span className={`badge ${despesa.tipo === 'fixo' ? 'badge-info' : 'badge-warning'}`}>
                    {despesa.tipo}
                  </span>
                  {despesa.recorrente && (
                    <Repeat className="w-3 h-3 text-primary-500" />
                  )}
                </div>
              </div>
              <button className="p-1 rounded hover:bg-slate-100">
                <MoreVertical className="w-4 h-4 text-slate-400" />
              </button>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1 text-xs text-slate-500">
                <Calendar className="w-3 h-3" />
                {new Date(despesa.data).toLocaleDateString('pt-BR')}
              </div>
              <p className="text-lg font-bold text-danger-500">-{formatCurrency(despesa.valor)}</p>
            </div>
          </div>
        ))}
      </div>

      {/* FAB Mobile */}
      <a
        href="/despesas/novo"
        className="fixed bottom-6 right-6 w-14 h-14 bg-danger-500 rounded-full shadow-lg flex items-center justify-center lg:hidden"
      >
        <Plus className="w-6 h-6 text-white" />
      </a>
    </div>
  )
}