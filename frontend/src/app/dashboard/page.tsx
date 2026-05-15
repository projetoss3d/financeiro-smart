'use client'

import { useState } from 'react'
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  Wallet,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  BarChart3,
  Receipt,
  Settings,
  LogOut,
  Menu,
  X,
} from 'lucide-react'

// Mock data - will come from API
const mockData = {
  lucroMes: 12847.50,
  lucroAnterior: 9842.30,
  faturamentoMes: 45200,
  despesasMes: 32352.50,
  margemLucro: 28.4,
  totalSocios: 3,
  totalClientes: 24,
  alertas: 2,
}

const alertas = [
  { id: 1, tipo: 'warning', mensagem: 'Despesa com marketing 32% acima da média' },
  { id: 2, tipo: 'danger', mensagem: 'Fluxo de caixa negativo projetado para junho' },
]

const topSocios = [
  { nome: 'João Silva', lucro: 8420.00, participacao: 65 },
  { nome: 'Maria Santos', lucro: 3205.00, participacao: 25 },
  { nome: 'Pedro Costa', lucro: 1222.50, participacao: 10 },
]

const topServicos = [
  { nome: 'Impressão 3D', valor: 18500, percentual: 41 },
  { nome: 'Projetos 3D', valor: 12400, percentual: 27 },
  { nome: 'Móveis Planejados', valor: 9800, percentual: 22 },
  { nome: 'Social Media', valor: 4500, percentual: 10 },
]

const gastosPorCategoria = [
  { nome: 'Material', valor: 15200 },
  { nome: 'Marketing', valor: 8200 },
  { nome: 'Ferramentas', valor: 4500 },
  { nome: 'Energia', valor: 2800 },
  { nome: 'Transporte', valor: 1652.50 },
]

function StatCard({ title, value, icon: Icon, trend, trendValue }: {
  title: string
  value: string
  icon: any
  trend?: 'up' | 'down'
  trendValue?: string
}) {
  return (
    <div className="card card-hover">
      <div className="flex items-start justify-between mb-3">
        <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center">
          <Icon className="w-5 h-5 text-primary-600" />
        </div>
        {trend && (
          <div className={`flex items-center gap-1 text-xs font-medium ${trend === 'up' ? 'text-success-500' : 'text-danger-500'}`}>
            {trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
            {trendValue}
          </div>
        )}
      </div>
      <p className="text-xs text-slate-500 mb-1">{title}</p>
      <p className="text-xl font-bold text-slate-900">{value}</p>
    </div>
  )
}

function Sidebar({ open, onClose }: { open: boolean; onClose: () => void }) {
  const menuItems = [
    { icon: BarChart3, label: 'Dashboard', active: true, href: '/dashboard' },
    { icon: DollarSign, label: 'Receitas', href: '/receitas' },
    { icon: Receipt, label: 'Despesas', href: '/despesas' },
    { icon: Users, label: 'Sócios', href: '/socios' },
    { icon: Wallet, label: 'Clientes', href: '/clientes' },
    { icon: Settings, label: 'Configurações', href: '/config' },
  ]

  return (
    <>
      {/* Overlay mobile */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50
        w-64 bg-white border-r border-slate-100
        transform transition-transform duration-300 ease-in-out
        ${open ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        lg:transform-none
        flex flex-col
      `}>
        {/* Header */}
        <div className="p-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-slate-900">Financeiro</h1>
              <p className="text-xs text-slate-500">Smart</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 space-y-1">
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`
                flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
                transition-colors
                ${item.active
                  ? 'bg-primary-50 text-primary-700'
                  : 'text-slate-600 hover:bg-slate-50'}
              `}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </a>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-3 border-t border-slate-100">
          <button className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-red-50 hover:text-red-600 w-full">
            <LogOut className="w-5 h-5" />
            Sair
          </button>
        </div>
      </aside>
    </>
  )
}

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value)
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Content */}
      <main className="flex-1">
        {/* Header mobile */}
        <header className="lg:hidden bg-white border-b border-slate-100 p-4 flex items-center justify-between sticky top-0 z-30">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 rounded-lg hover:bg-slate-100"
          >
            <Menu className="w-5 h-5 text-slate-600" />
          </button>
          <h1 className="font-semibold text-slate-900">Dashboard</h1>
          <div className="w-9" />
        </header>

        {/* Content */}
        <div className="p-4 lg:p-6 space-y-6">
          {/* Welcome */}
          <div className="animate-slide-up">
            <h2 className="text-xl lg:text-2xl font-bold text-slate-900">
              Olá, João 👋
            </h2>
            <p className="text-slate-500 text-sm mt-1">
              Resumo financeiro de Maio/2026
            </p>
          </div>

          {/* KPI Cards */}
          <div className="grid-stats">
            <StatCard
              title="Lucro do Mês"
              value={formatCurrency(mockData.lucroMes)}
              icon={TrendingUp}
              trend="up"
              trendValue="+30.5%"
            />
            <StatCard
              title="Faturamento"
              value={formatCurrency(mockData.faturamentoMes)}
              icon={DollarSign}
              trend="up"
              trendValue="+12.3%"
            />
            <StatCard
              title="Despesas"
              value={formatCurrency(mockData.despesasMes)}
              icon={TrendingDown}
              trend="down"
              trendValue="-8.2%"
            />
            <StatCard
              title="Margem de Lucro"
              value={`${mockData.margemLucro}%`}
              icon={BarChart3}
            />
          </div>

          {/* Alerts */}
          {alertas.length > 0 && (
            <div className="space-y-2">
              {alertas.map((alerta) => (
                <div
                  key={alerta.id}
                  className={`card flex items-start gap-3 ${
                    alerta.tipo === 'danger'
                      ? 'bg-red-50 border-red-100'
                      : 'bg-amber-50 border-amber-100'
                  }`}
                >
                  <AlertTriangle
                    className={`w-5 h-5 mt-0.5 ${
                      alerta.tipo === 'danger' ? 'text-red-500' : 'text-amber-500'
                    }`}
                  />
                  <p className={`text-sm ${
                    alerta.tipo === 'danger' ? 'text-red-700' : 'text-amber-700'
                  }`}>
                    {alerta.mensagem}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Main Grid */}
          <div className="grid lg:grid-cols-2 gap-4 lg:gap-6">
            {/* Lucro por Sócio */}
            <div className="card">
              <h3 className="font-semibold text-slate-900 mb-4">
                Distribuição de Lucro
              </h3>
              <div className="space-y-4">
                {topSocios.map((socio) => (
                  <div key={socio.nome}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="font-medium text-slate-700">{socio.nome}</span>
                      <span className="text-slate-600">{formatCurrency(socio.lucro)}</span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary-500 rounded-full transition-all duration-500"
                        style={{ width: `${socio.participacao}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <a
                href="/socios"
                className="text-primary-600 text-sm font-medium mt-4 inline-block hover:underline"
              >
                Ver detalhes →
              </a>
            </div>

            {/* Faturamento por Serviço */}
            <div className="card">
              <h3 className="font-semibold text-slate-900 mb-4">
                Faturamento por Área
              </h3>
              <div className="space-y-3">
                {topServicos.map((servico, index) => (
                  <div key={servico.nome} className="flex items-center gap-3">
                    <div className="flex-1">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-slate-700">{servico.nome}</span>
                        <span className="text-slate-600">{formatCurrency(servico.valor)}</span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            index === 0 ? 'bg-primary-500' :
                            index === 1 ? 'bg-primary-400' :
                            index === 2 ? 'bg-primary-300' : 'bg-primary-200'
                          }`}
                          style={{ width: `${servico.percentual}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <a
                href="/receitas"
                className="text-primary-600 text-sm font-medium mt-4 inline-block hover:underline"
              >
                Ver todas →
              </a>
            </div>

            {/* Gastos por Categoria */}
            <div className="card">
              <h3 className="font-semibold text-slate-900 mb-4">
                Despesas por Categoria
              </h3>
              <div className="space-y-3">
                {gastosPorCategoria.map((cat) => (
                  <div key={cat.nome} className="flex items-center justify-between">
                    <span className="text-sm text-slate-700">{cat.nome}</span>
                    <span className="text-sm font-medium text-danger-500">
                      -{formatCurrency(cat.valor)}
                    </span>
                  </div>
                ))}
              </div>
              <a
                href="/despesas"
                className="text-primary-600 text-sm font-medium mt-4 inline-block hover:underline"
              >
                Ver todas →
              </a>
            </div>

            {/* Quick Actions */}
            <div className="card">
              <h3 className="font-semibold text-slate-900 mb-4">
                Ações Rápidas
              </h3>
              <div className="grid grid-cols-2 gap-2">
                <a href="/receitas/novo" className="btn btn-primary btn-sm">
                  + Receita
                </a>
                <a href="/despesas/novo" className="btn btn-secondary btn-sm">
                  + Despesa
                </a>
                <a href="/clientes/novo" className="btn btn-secondary btn-sm">
                  + Cliente
                </a>
                <a href="/socios/novo" className="btn btn-secondary btn-sm">
                  + Sócio
                </a>
              </div>
            </div>
          </div>

          {/* Q&A Section - Diferencial */}
          <div className="card bg-gradient-to-br from-primary-600 to-primary-700 border-0">
            <h3 className="font-semibold text-white mb-4">
              💡 Análise Inteligente
            </h3>
            <div className="space-y-3 text-primary-50">
              <p className="text-sm">
                <span className="font-semibold text-white">↗️ Sim, você está lucrando!</span>{' '}
                Seu lucro de {formatCurrency(mockData.lucroMes)} representa {mockData.margemLucro}% do faturamento.
              </p>
              <p className="text-sm">
                <span className="font-semibold text-white">🏆 Área destaque:</span>{' '}
                Impressão 3D é responsável por 41% do faturamento.
              </p>
              <p className="text-sm">
                <span className="font-semibold text-white">👤 Sócio destaque:</span>{' '}
                João Silva contribuiu com 65% do lucro.
              </p>
              <p className="text-sm">
                <span className="font-semibold text-white">📅 Projeção:</span>{' '}
                Mantendo o ritmo, você deve fechar o mês com ~{formatCurrency(mockData.lucroMes * 1.1)}.
              </p>
            </div>
          </div>

          {/* Mobile Actions - Fixed Bottom */}
          <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-100 lg:hidden">
            <div className="flex gap-2">
              <a href="/receitas/novo" className="btn btn-primary flex-1">
                + Receita
              </a>
              <a href="/despesas/novo" className="btn btn-danger flex-1">
                + Despesa
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}