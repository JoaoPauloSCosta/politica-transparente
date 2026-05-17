import * as React from "react";
import { 
  DocumentTextIcon, 
  ArrowDownTrayIcon, 
  BanknotesIcon, 
  CalculatorIcon, 
  DocumentIcon, 
  SparklesIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  FunnelIcon,
  MagnifyingGlassIcon,
  TruckIcon,
  BuildingStorefrontIcon,
  BriefcaseIcon
} from "@heroicons/react/24/outline";
import { BuildingOfficeIcon } from "@heroicons/react/24/solid";
import { Button } from "@/components/ui/Button";
import { SectionCard } from "@/components/domain/SectionCard";
import { Select } from "@/components/ui/Select";
import { Input } from "@/components/ui/Input";

export default function GastosParlamentaresPage({ params }: { params: { slug: string } }) {
  // Mock Data
  const mockPolitico = {
    name: "Luiz Inácio Lula da Silva",
    role: "Presidente da República",
    party: "PT",
    state: "SP",
    avatar: "https://scontent.fcgh2-1.fna.fbcdn.net/v/t39.30808-1/333950987_762609765283757_309073216575651148_n.jpg?stp=c102.282.1154.1154a_dst-jpg_s200x200_tt6&_nc_cat=1&ccb=1-7&_nc_sid=2d3e12&_nc_ohc=9Ujld9AMFqEQ7kNvwGt3gcQ&_nc_oc=AdqjXJ-_Hgk4BPJdtgzDZ74uWs1dlNj2LPGjt-FYXT58Twgyta41iAE5dOXh5AkICVuNSMvtNSBZnvIzLurg_L2R&_nc_zt=24&_nc_ht=scontent.fcgh2-1.fna&_nc_gid=F0WEwGw-TqlEURgowruayQ&_nc_ss=7d2a8&oh=00_Af6syCpzyzFWLJZtgHOTPzKgwFDDLEh1WgLJLVgB4I1M2w&oe=6A1000B0"
  };

  const chartMockData = [80, 70, 50, 40, 90, 60, 45, 85, 50, 45, 30, 55];
  const months = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 pb-12">
      
      {/* 1. Header Compacto do Político */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 flex flex-col md:flex-row md:items-center justify-between sticky top-0 z-20 shadow-sm">
        <div className="flex items-center gap-5">
          <div className="bg-[#1a1f33] rounded-lg p-2.5 hidden md:block">
            <BuildingOfficeIcon className="h-5 w-5 text-white" />
          </div>
          <div className="flex items-center gap-4 md:border-l md:pl-5 border-slate-200">
            <img src={mockPolitico.avatar} alt="Avatar" className="w-12 h-12 rounded-full border border-slate-100 object-cover" />
            <div>
              <h2 className="text-base font-bold text-slate-900 leading-tight">{mockPolitico.name}</h2>
              <p className="text-xs font-medium text-slate-500 mt-0.5">{mockPolitico.role} &bull; {mockPolitico.party}/{mockPolitico.state}</p>
            </div>
          </div>
        </div>
        <div className="mt-4 md:mt-0 flex items-center gap-3">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500 bg-slate-100 px-4 py-2 rounded-full">
            Ano Selecionado: 2026
          </div>
        </div>
      </header>

      <main className="max-w-[1400px] mx-auto px-6 mt-8 flex flex-col gap-8">
        
        {/* 2. Barra de Filtros Avançados (Toolbar Unificada) */}
        <div className="flex flex-wrap items-center bg-white p-1.5 rounded-xl border border-slate-200 shadow-[0_2px_10px_rgb(0,0,0,0.02)] gap-1 w-full max-w-full overflow-hidden">
          
          <div className="w-32">
            <Select className="bg-transparent border-none shadow-none focus-visible:ring-0 font-semibold text-slate-700">
              <option>Ano: 2026</option>
              <option>Ano: 2025</option>
            </Select>
          </div>
          
          <div className="h-6 w-px bg-slate-200 mx-1 hidden md:block"></div>
          
          <div className="w-48">
            <Select className="bg-transparent border-none shadow-none focus-visible:ring-0 font-semibold text-slate-700">
              <option>Todas Categorias</option>
              <option>Transporte</option>
              <option>Alimentação</option>
            </Select>
          </div>

          <div className="h-6 w-px bg-slate-200 mx-1 hidden md:block"></div>

          <div className="w-40">
            <Select className="bg-transparent border-none shadow-none focus-visible:ring-0 font-semibold text-slate-700">
              <option>Todos os Meses</option>
            </Select>
          </div>

          <div className="h-6 w-px bg-slate-200 mx-1 hidden md:block"></div>

          <div className="flex-1 min-w-[200px] relative flex items-center">
            <MagnifyingGlassIcon className="h-4 w-4 absolute left-3 text-slate-400" />
            <input 
              placeholder="Buscar fornecedor..." 
              className="w-full bg-transparent border-none shadow-none focus:outline-none focus:ring-0 text-sm font-semibold text-slate-700 pl-9 pr-3 h-10 placeholder:text-slate-400 placeholder:font-medium" 
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5 ml-auto pl-2 shrink-0">
            <Button variant="ghost" className="text-slate-500 hover:text-slate-800 hover:bg-slate-100 font-bold px-3 h-9 text-xs rounded-lg transition-colors">
              Limpar
            </Button>
            
            <div className="h-6 w-px bg-slate-200 mx-1 hidden sm:block"></div>
            
            <Button variant="ghost" className="text-slate-700 hover:bg-slate-100 font-bold px-3 h-9 text-xs rounded-lg gap-2 transition-colors">
              <DocumentTextIcon className="w-4 h-4" /> CSV
            </Button>
            <Button variant="ghost" className="text-slate-700 hover:bg-slate-100 font-bold px-3 h-9 text-xs rounded-lg gap-2 transition-colors">
              <DocumentIcon className="w-4 h-4" /> XLSX
            </Button>
            <Button className="bg-[#1a1f33] hover:bg-[#1a1f33]/90 text-white font-bold h-9 px-4 rounded-lg gap-2 shadow-sm text-xs transition-colors">
              <ArrowDownTrayIcon className="w-4 h-4" /> PDF
            </Button>
          </div>
        </div>

        {/* 3. KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          <SectionCard className="p-6 flex flex-col justify-between border-none shadow-[0_2px_15px_rgb(0,0,0,0.03)] hover:shadow-[0_4px_25px_rgb(0,0,0,0.06)] transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="bg-blue-50 p-3 rounded-xl">
                <BanknotesIcon className="w-6 h-6 text-blue-600" />
              </div>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Total Gasto (2026)</p>
              <h3 className="text-3xl font-bold text-slate-900 tracking-tight">R$ 82.450</h3>
              <p className="text-xs font-bold text-emerald-600 mt-2 flex items-center gap-1.5">
                <span className="bg-emerald-100 px-1.5 py-0.5 rounded-md">-12%</span> vs ano anterior
              </p>
            </div>
          </SectionCard>

          <SectionCard className="p-6 flex flex-col justify-between border-none shadow-[0_2px_15px_rgb(0,0,0,0.03)] hover:shadow-[0_4px_25px_rgb(0,0,0,0.06)] transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="bg-indigo-50 p-3 rounded-xl">
                <CalculatorIcon className="w-6 h-6 text-indigo-600" />
              </div>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Média Mensal</p>
              <h3 className="text-3xl font-bold text-slate-900 tracking-tight">R$ 6.870</h3>
              <p className="text-xs font-bold text-slate-500 mt-2">
                <span className="text-indigo-600">45%</span> da cota mensal
              </p>
            </div>
          </SectionCard>

          <SectionCard className="p-6 flex flex-col justify-between border-none shadow-[0_2px_15px_rgb(0,0,0,0.03)] hover:shadow-[0_4px_25px_rgb(0,0,0,0.06)] transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="bg-amber-50 p-3 rounded-xl">
                <TruckIcon className="w-6 h-6 text-amber-600" />
              </div>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Categoria Principal</p>
              <h3 className="text-2xl font-bold text-slate-900 tracking-tight truncate">Transporte</h3>
              <p className="text-xs font-bold text-amber-600 mt-2">R$ 32.500</p>
            </div>
          </SectionCard>

          <SectionCard className="p-6 flex flex-col justify-between border-none shadow-[0_2px_15px_rgb(0,0,0,0.03)] hover:shadow-[0_4px_25px_rgb(0,0,0,0.06)] transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div className="bg-rose-50 p-3 rounded-xl">
                <DocumentTextIcon className="w-6 h-6 text-rose-600" />
              </div>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Total de Notas</p>
              <h3 className="text-3xl font-bold text-slate-900 tracking-tight">128</h3>
              <p className="text-xs font-bold text-slate-500 mt-2 truncate">Maior vol: Transportes Silva</p>
            </div>
          </SectionCard>
        </div>

        {/* 4 e 9. Gráfico & IA */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <SectionCard className="p-8 lg:col-span-2 border-none shadow-[0_2px_15px_rgb(0,0,0,0.03)] flex flex-col">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="font-bold text-xl text-slate-900">Evolução de Gastos</h3>
                <p className="text-sm font-medium text-slate-500 mt-1">Visão mensal do ano de 2026</p>
              </div>
              <div className="flex items-center gap-4 text-xs font-bold text-slate-500">
                <span className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-slate-200"></div> Projeção</span>
                <span className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-full bg-[#1a1f33]"></div> Realizado</span>
              </div>
            </div>
            
            {/* Gráfico Mock */}
            <div className="flex-1 bg-white rounded-xl flex items-end justify-between pt-8 h-72 gap-2 md:gap-4 relative">
              {chartMockData.map((h, i) => (
                <div key={i} className="w-full flex flex-col items-center gap-3">
                  <div className="w-full max-w-[40px] bg-slate-100 rounded-t-md flex flex-col justify-end h-full">
                    <div className="bg-[#1a1f33] rounded-t-md w-full transition-all duration-500 hover:opacity-80 cursor-pointer" style={{ height: `${h}%` }}></div>
                  </div>
                  <span className="text-xs font-bold text-slate-400">{months[i]}</span>
                </div>
              ))}
            </div>
          </SectionCard>
          
          <SectionCard className="p-8 bg-[#1a1f33] text-white border-none shadow-xl flex flex-col relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-500/20 blur-3xl rounded-full"></div>
            
            <div className="flex items-center gap-3 mb-6 relative z-10">
              <div className="bg-white/10 p-2.5 rounded-xl border border-white/10">
                <SparklesIcon className="w-5 h-5 text-indigo-300" />
              </div>
              <h3 className="font-bold text-lg">Resumo Inteligente</h3>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed mb-4 relative z-10 font-medium">
              Analisando os dados deste ano, <strong className="text-white font-bold">41%</strong> do total gasto foi alocado em transporte, principalmente nos meses de março e setembro.
            </p>
            <p className="text-sm text-slate-300 leading-relaxed mb-auto relative z-10 font-medium">
              O fornecedor mais frequente é <strong className="text-white font-bold">'Transportes Silva LTDA'</strong>, representando 26% das notas emitidas. Existe um pico incomum no mês de junho que pode merecer verificação adicional.
            </p>
            <Button className="w-full mt-8 bg-white text-[#1a1f33] hover:bg-slate-100 font-bold shadow-md relative z-10 py-6">
              Gerar Relatório Detalhado
            </Button>
          </SectionCard>
        </div>

        {/* 5 e 6. Categorias e Fornecedores */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SectionCard className="p-8 border-none shadow-[0_2px_15px_rgb(0,0,0,0.03)]">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-lg text-slate-900">Gastos por Categoria</h3>
              <a href="#" className="text-sm font-bold text-blue-600 hover:underline">Ver todas</a>
            </div>
            <div className="space-y-5">
              {[
                { name: "Transporte", val: "32.500", pct: "41%", icon: TruckIcon, color: "text-amber-600", bg: "bg-amber-50" },
                { name: "Alimentação", val: "12.200", pct: "15%", icon: BuildingStorefrontIcon, color: "text-emerald-600", bg: "bg-emerald-50" },
                { name: "Escritório", val: "8.900", pct: "11%", icon: BriefcaseIcon, color: "text-indigo-600", bg: "bg-indigo-50" }
              ].map((cat, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer group">
                  <div className="flex items-center gap-4">
                    <div className={`${cat.bg} p-3 rounded-xl`}>
                      <cat.icon className={`w-5 h-5 ${cat.color}`} />
                    </div>
                    <div>
                      <p className="font-bold text-slate-800">{cat.name}</p>
                      <p className="text-xs font-medium text-slate-500 mt-0.5">{Math.floor(Math.random()*20 + 5)} notas fiscais</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-slate-900">R$ {cat.val}</p>
                    <p className="text-xs font-bold text-slate-400 mt-0.5">{cat.pct} do total</p>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
          
          <SectionCard className="p-8 border-none shadow-[0_2px_15px_rgb(0,0,0,0.03)]">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-lg text-slate-900">Top Fornecedores</h3>
              <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full bg-slate-100 text-slate-500"><ChevronRightIcon className="w-4 h-4" /></Button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100">
                  <tr>
                    <th className="pb-3 font-bold">Fornecedor</th>
                    <th className="pb-3 font-bold text-right">Total</th>
                    <th className="pb-3 font-bold text-right">Notas</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  <tr className="hover:bg-slate-50 transition-colors">
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center font-bold text-xs">TS</div>
                        <span className="font-bold text-slate-800">Transportes Silva LTDA</span>
                      </div>
                    </td>
                    <td className="py-4 font-bold text-slate-900 text-right">R$ 18.700</td>
                    <td className="py-4 font-medium text-slate-500 text-right">12</td>
                  </tr>
                  <tr className="hover:bg-slate-50 transition-colors">
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold text-xs">AO</div>
                        <span className="font-bold text-slate-800">Alimentos Oliveira</span>
                      </div>
                    </td>
                    <td className="py-4 font-bold text-slate-900 text-right">R$ 8.250</td>
                    <td className="py-4 font-medium text-slate-500 text-right">9</td>
                  </tr>
                  <tr className="hover:bg-slate-50 transition-colors">
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-xs">ET</div>
                        <span className="font-bold text-slate-800">Escritório Total</span>
                      </div>
                    </td>
                    <td className="py-4 font-bold text-slate-900 text-right">R$ 6.120</td>
                    <td className="py-4 font-medium text-slate-500 text-right">7</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </SectionCard>
        </div>

        {/* 7. Tabela de Despesas */}
        <SectionCard className="p-0 border-none shadow-[0_2px_15px_rgb(0,0,0,0.03)] overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white">
            <h3 className="font-bold text-lg text-slate-900">Tabela de Despesas</h3>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Input placeholder="Buscar na tabela..." className="w-64 bg-slate-50 border-none text-sm pl-9 shadow-none" />
                <MagnifyingGlassIcon className="h-4 w-4 absolute left-3 top-3 text-slate-400" />
              </div>
              <Button variant="outline" className="gap-2 font-bold text-slate-700 shadow-sm border-slate-200">
                <FunnelIcon className="w-4 h-4" /> Filtrar
              </Button>
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-slate-100">
                <tr>
                  <th className="px-6 py-4">Data</th>
                  <th className="px-6 py-4">Categoria</th>
                  <th className="px-6 py-4">Fornecedor</th>
                  <th className="px-6 py-4">Valor</th>
                  <th className="px-6 py-4 text-center">Doc</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                <tr className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-600">12 Mar 2026</td>
                  <td className="px-6 py-4"><span className="px-2.5 py-1 bg-amber-50 text-amber-700 rounded-md font-bold text-xs">Transporte</span></td>
                  <td className="px-6 py-4 font-bold text-slate-800">Transportes Silva LTDA</td>
                  <td className="px-6 py-4 font-bold text-slate-900">R$ 1.250,00</td>
                  <td className="px-6 py-4 text-center">
                    <button className="text-slate-400 hover:text-blue-600 transition-colors"><DocumentIcon className="h-5 w-5 mx-auto" /></button>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-600">10 Mar 2026</td>
                  <td className="px-6 py-4"><span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 rounded-md font-bold text-xs">Alimentação</span></td>
                  <td className="px-6 py-4 font-bold text-slate-800">Restaurante Central</td>
                  <td className="px-6 py-4 font-bold text-slate-900">R$ 340,50</td>
                  <td className="px-6 py-4 text-center">
                    <button className="text-slate-400 hover:text-blue-600 transition-colors"><DocumentIcon className="h-5 w-5 mx-auto" /></button>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50/80 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-600">05 Mar 2026</td>
                  <td className="px-6 py-4"><span className="px-2.5 py-1 bg-indigo-50 text-indigo-700 rounded-md font-bold text-xs">Escritório</span></td>
                  <td className="px-6 py-4 font-bold text-slate-800">Escritório Total</td>
                  <td className="px-6 py-4 font-bold text-slate-900">R$ 890,00</td>
                  <td className="px-6 py-4 text-center">
                    <button className="text-slate-400 hover:text-blue-600 transition-colors"><DocumentIcon className="h-5 w-5 mx-auto" /></button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          
          {/* Paginação */}
          <div className="p-4 border-t border-slate-100 flex items-center justify-between bg-white">
            <span className="text-sm font-medium text-slate-500">Mostrando 1 a 3 de 42 registros</span>
            <div className="flex gap-1">
              <Button variant="outline" size="icon" className="w-8 h-8 rounded-md"><ChevronLeftIcon className="w-4 h-4" /></Button>
              <Button variant="default" size="icon" className="w-8 h-8 rounded-md bg-[#1a1f33] text-white">1</Button>
              <Button variant="outline" size="icon" className="w-8 h-8 rounded-md font-medium">2</Button>
              <Button variant="outline" size="icon" className="w-8 h-8 rounded-md font-medium">3</Button>
              <Button variant="outline" size="icon" className="w-8 h-8 rounded-md"><ChevronRightIcon className="w-4 h-4" /></Button>
            </div>
          </div>
        </SectionCard>

        {/* 8. Linha do Tempo */}
        <SectionCard className="p-8 border-none shadow-[0_2px_15px_rgb(0,0,0,0.03)] mb-12">
          <h3 className="font-bold text-lg text-slate-900 mb-8">Eventos e Observações de Gastos</h3>
          <div className="relative border-l-2 border-slate-100 ml-3 space-y-8 pb-4">
            
            <div className="relative group">
              <div className="absolute -left-[21px] top-1 h-4 w-4 rounded-full bg-blue-500 border-[3px] border-white shadow-sm ring-2 ring-slate-100"></div>
              <div className="pl-6">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Setembro / 2026</span>
                <h4 className="text-base font-bold text-slate-900 mt-1">Reembolso Extraordinário</h4>
                <p className="text-sm text-slate-500 mt-1 font-medium">Lançamento atípico de R$ 15.000 em serviços gráficos detectado e analisado.</p>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute -left-[21px] top-1 h-4 w-4 rounded-full bg-amber-500 border-[3px] border-white shadow-sm ring-2 ring-slate-100"></div>
              <div className="pl-6">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Junho / 2026</span>
                <h4 className="text-base font-bold text-slate-900 mt-1">Aumento de Gastos com Alimentação</h4>
                <p className="text-sm text-slate-500 mt-1 font-medium">O volume de despesas com restaurantes subiu 40% comparado à média anual.</p>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute -left-[21px] top-1 h-4 w-4 rounded-full bg-[#1a1f33] border-[3px] border-white shadow-sm ring-2 ring-slate-100"></div>
              <div className="pl-6">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Março / 2026</span>
                <h4 className="text-base font-bold text-slate-900 mt-1">Pico de Despesas com Transporte</h4>
                <p className="text-sm text-slate-500 mt-1 font-medium">Locação concentrada de veículos durante período eleitoral estadual.</p>
              </div>
            </div>

          </div>
        </SectionCard>

      </main>
    </div>
  );
}
