import * as React from "react";
import { BuildingOfficeIcon } from "@heroicons/react/24/solid";
import { 
  CheckCircleIcon, 
  BanknotesIcon, 
  DocumentTextIcon, 
  CheckBadgeIcon,
  SparklesIcon,
  ScaleIcon,
  CheckIcon,
  XMarkIcon,
  MinusIcon,
  MagnifyingGlassIcon
} from "@heroicons/react/24/outline";
import { SectionCard } from "@/components/domain/SectionCard";

export default function CompararPoliticosPage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 pb-16">
      
      {/* 1. Header do Aplicativo */}
      <header className="w-full flex justify-center pt-8 pb-4 relative z-10">
        <div className="flex items-center gap-3 bg-white/90 backdrop-blur-sm border border-slate-200 shadow-sm rounded-full px-3 py-2">
          <div className="bg-[#1a1f33] rounded-[6px] p-1.5 flex items-center justify-center">
            <BuildingOfficeIcon className="h-4 w-4 text-white" />
          </div>
          <span className="text-sm font-semibold text-[#1a1f33] pr-3">Política Transparente</span>
        </div>
      </header>

      <main className="max-w-[1200px] mx-auto px-6 flex flex-col gap-12">
        
        {/* 2. Título da Página */}
        <div className="text-center mt-6">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-3 tracking-tight">Comparação de Políticos</h1>
          <p className="text-base md:text-lg text-slate-500 font-medium max-w-xl mx-auto">
            Compare indicadores, votos, gastos e históricos lado a lado.
          </p>
        </div>

        {/* 3. Seleção dos Políticos — Campo A e Campo B */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative mt-4">
           {/* Ícone VS no centro (apenas em telas grandes) */}
           <div className="hidden lg:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-[#1a1f33] rounded-full border-4 border-[#f8fafc] shadow-lg items-center justify-center z-10">
             <span className="text-base font-bold text-white tracking-widest">VS</span>
           </div>
           
           {/* Campo A */}
           <SectionCard className="p-8 border-none shadow-[0_4px_25px_rgb(0,0,0,0.04)] flex flex-col gap-6 relative overflow-hidden">
             <div className="absolute top-0 left-0 w-1 h-full bg-blue-600"></div>
             <div className="relative">
               <input 
                 placeholder="Buscar político A..." 
                 className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-600/20 font-medium text-slate-700 placeholder:text-slate-400 transition-all" 
               />
               <MagnifyingGlassIcon className="h-5 w-5 absolute left-3.5 top-3.5 text-slate-400" />
             </div>
             <div className="flex flex-col sm:flex-row items-center gap-6 mt-2">
               <img src="https://i.pravatar.cc/150?u=ana" alt="Ana Ribeiro" className="w-24 h-24 rounded-full border-4 border-slate-50 shadow-md object-cover" />
               <div className="text-center sm:text-left">
                 <h3 className="text-2xl font-bold text-slate-900">Ana Ribeiro</h3>
                 <p className="text-base font-semibold text-slate-600 mt-1">Deputada Federal</p>
                 <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mt-2 bg-slate-100 inline-block px-3 py-1 rounded-md">PSB &bull; RJ</p>
               </div>
             </div>
           </SectionCard>

           {/* Campo B */}
           <SectionCard className="p-8 border-none shadow-[0_4px_25px_rgb(0,0,0,0.04)] flex flex-col gap-6 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-1 h-full bg-slate-800"></div>
             <div className="relative">
               <input 
                 placeholder="Buscar político B..." 
                 className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-800/20 font-medium text-slate-700 placeholder:text-slate-400 transition-all" 
               />
               <MagnifyingGlassIcon className="h-5 w-5 absolute left-3.5 top-3.5 text-slate-400" />
             </div>
             <div className="flex flex-col sm:flex-row items-center gap-6 mt-2">
               <img src="https://i.pravatar.cc/150?u=carlos" alt="Carlos Mendes" className="w-24 h-24 rounded-full border-4 border-slate-50 shadow-md object-cover" />
               <div className="text-center sm:text-left">
                 <h3 className="text-2xl font-bold text-slate-900">Carlos Mendes</h3>
                 <p className="text-base font-semibold text-slate-600 mt-1">Senador</p>
                 <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mt-2 bg-slate-100 inline-block px-3 py-1 rounded-md">MDB &bull; MG</p>
               </div>
             </div>
           </SectionCard>
        </div>

        {/* 9. Resumo Inteligente (IA) */}
        <SectionCard className="p-8 bg-[#1a1f33] text-white border-none shadow-[0_10px_30px_rgba(26,31,51,0.2)] flex flex-col relative overflow-hidden mt-2">
          <div className="absolute -top-20 -right-10 w-64 h-64 bg-blue-500/20 blur-3xl rounded-full pointer-events-none"></div>
          <div className="flex items-center gap-3 mb-4 relative z-10">
            <div className="bg-white/10 p-2.5 rounded-xl border border-white/10">
              <SparklesIcon className="w-5 h-5 text-blue-300" />
            </div>
            <h3 className="font-bold text-lg">Resumo Inteligente (IA)</h3>
          </div>
          <p className="text-base text-slate-300 leading-relaxed relative z-10 font-medium md:max-w-4xl">
            &ldquo;A política <strong className="text-white font-bold">Ana Ribeiro</strong> possui maior presença e o triplo de aprovações de projetos legislativos, enquanto o político <strong className="text-white font-bold">Carlos Mendes</strong> apresenta gastos anuais significativamente mais controlados. Votações indicam divergências severas em pautas econômicas e administrativas entre os dois perfis.&rdquo;
          </p>
        </SectionCard>

        {/* 4. KPIs Lado a Lado */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
           
           {/* KPI 1 - Presença */}
           <SectionCard className="p-6 border-none shadow-[0_2px_15px_rgb(0,0,0,0.03)] flex flex-col">
             <div className="flex items-center justify-center gap-2 mb-8 bg-slate-50 py-2 rounded-lg">
               <CheckCircleIcon className="w-5 h-5 text-slate-500" />
               <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Presença</h4>
             </div>
             <div className="flex justify-between items-center relative h-full">
               <div className="text-center w-full relative">
                 <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full shadow-sm">Maior</span>
                 <p className="text-3xl font-bold text-emerald-600 mt-2">87%</p>
                 <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 mt-2 block">Ana Ribeiro</span>
               </div>
               <div className="w-px h-16 bg-slate-200 mx-2"></div>
               <div className="text-center w-full relative">
                 <p className="text-3xl font-bold text-slate-700 mt-2">78%</p>
                 <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mt-2 block">Carlos Mendes</span>
               </div>
             </div>
           </SectionCard>

           {/* KPI 2 - Gastos */}
           <SectionCard className="p-6 border-none shadow-[0_2px_15px_rgb(0,0,0,0.03)] flex flex-col">
             <div className="flex items-center justify-center gap-2 mb-8 bg-slate-50 py-2 rounded-lg">
               <BanknotesIcon className="w-5 h-5 text-slate-500" />
               <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Gastos no Ano</h4>
             </div>
             <div className="flex justify-between items-center relative h-full">
               <div className="text-center w-full relative">
                 <p className="text-2xl font-bold text-slate-700 mt-2">82.4k</p>
                 <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 mt-2 block">Ana Ribeiro</span>
               </div>
               <div className="w-px h-16 bg-slate-200 mx-2"></div>
               <div className="text-center w-full relative">
                 <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full shadow-sm">Menor</span>
                 <p className="text-2xl font-bold text-emerald-600 mt-2">64.3k</p>
                 <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mt-2 block">Carlos Mendes</span>
               </div>
             </div>
           </SectionCard>

           {/* KPI 3 - Projetos Apresentados */}
           <SectionCard className="p-6 border-none shadow-[0_2px_15px_rgb(0,0,0,0.03)] flex flex-col">
             <div className="flex items-center justify-center gap-2 mb-8 bg-slate-50 py-2 rounded-lg">
               <DocumentTextIcon className="w-5 h-5 text-slate-500" />
               <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Proj. Apresentados</h4>
             </div>
             <div className="flex justify-between items-center relative h-full">
               <div className="text-center w-full relative">
                 <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full shadow-sm">Mais</span>
                 <p className="text-3xl font-bold text-emerald-600 mt-2">12</p>
                 <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 mt-2 block">Ana Ribeiro</span>
               </div>
               <div className="w-px h-16 bg-slate-200 mx-2"></div>
               <div className="text-center w-full relative">
                 <p className="text-3xl font-bold text-slate-700 mt-2">7</p>
                 <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mt-2 block">Carlos Mendes</span>
               </div>
             </div>
           </SectionCard>

           {/* KPI 4 - Projetos Aprovados */}
           <SectionCard className="p-6 border-none shadow-[0_2px_15px_rgb(0,0,0,0.03)] flex flex-col">
             <div className="flex items-center justify-center gap-2 mb-8 bg-slate-50 py-2 rounded-lg">
               <CheckBadgeIcon className="w-5 h-5 text-slate-500" />
               <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Proj. Aprovados</h4>
             </div>
             <div className="flex justify-between items-center relative h-full">
               <div className="text-center w-full relative">
                 <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full shadow-sm">Líder</span>
                 <p className="text-3xl font-bold text-emerald-600 mt-2">5</p>
                 <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 mt-2 block">Ana Ribeiro</span>
               </div>
               <div className="w-px h-16 bg-slate-200 mx-2"></div>
               <div className="text-center w-full relative">
                 <p className="text-3xl font-bold text-slate-700 mt-2">2</p>
                 <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mt-2 block">Carlos Mendes</span>
               </div>
             </div>
           </SectionCard>

        </div>

        {/* 5 e 6. Gráficos Comparativos */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Gastos por Categoria */}
          <SectionCard className="p-8 border-none shadow-[0_2px_15px_rgb(0,0,0,0.03)]">
            <h3 className="font-bold text-lg text-slate-900 mb-8">Gastos por Categoria</h3>
            <div className="space-y-7">
              {[
                { cat: 'Transporte', valA: '32.500', valB: '28.800', wA: '80%', wB: '70%' },
                { cat: 'Alimentação', valA: '12.200', valB: '9.500', wA: '40%', wB: '30%' },
                { cat: 'Escritório', valA: '8.900', valB: '6.700', wA: '25%', wB: '18%' },
                { cat: 'Serviços', valA: '5.400', valB: '4.800', wA: '15%', wB: '12%' },
              ].map((item, i) => (
                 <div key={i} className="space-y-3">
                   <div className="flex justify-between text-sm font-bold text-slate-800">
                     <span>{item.cat}</span>
                   </div>
                   <div className="space-y-1.5">
                     <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden flex relative">
                        <div className="bg-blue-600 h-full rounded-r-full absolute top-0 left-0 transition-all duration-700" style={{ width: item.wA }}></div>
                     </div>
                     <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden flex relative">
                        <div className="bg-slate-700 h-full rounded-r-full absolute top-0 left-0 transition-all duration-700" style={{ width: item.wB }}></div>
                     </div>
                   </div>
                   <div className="flex justify-between text-[11px] font-bold tracking-wider uppercase pt-1">
                      <span className="text-blue-600">Ana: R$ {item.valA}</span>
                      <span className="text-slate-600">Carlos: R$ {item.valB}</span>
                   </div>
                 </div>
              ))}
            </div>
          </SectionCard>

          {/* Presença Mensal */}
          <SectionCard className="p-8 border-none shadow-[0_2px_15px_rgb(0,0,0,0.03)] flex flex-col">
            <h3 className="font-bold text-lg text-slate-900 mb-8">Presença Mensal (Evolução)</h3>
            <div className="flex-1 w-full bg-slate-50 rounded-2xl border border-slate-100 flex flex-col items-center justify-center relative min-h-[300px] shadow-inner">
               <ScaleIcon className="w-12 h-12 text-slate-300 mb-4" />
               <p className="text-sm font-bold text-slate-400">Gráfico de Linhas (A vs B)</p>
               <div className="flex items-center gap-6 mt-4">
                 <span className="flex items-center gap-2 text-xs font-bold text-slate-500"><div className="w-3 h-3 rounded-full bg-blue-600"></div> Ana Ribeiro</span>
                 <span className="flex items-center gap-2 text-xs font-bold text-slate-500"><div className="w-3 h-3 rounded-full bg-slate-700"></div> Carlos Mendes</span>
               </div>
            </div>
          </SectionCard>
        </div>

        {/* 7 e 8. Projetos de Lei e Votações */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Projetos Coluna A */}
          <SectionCard className="p-8 border-none shadow-[0_2px_15px_rgb(0,0,0,0.03)] bg-blue-50/30">
            <div className="flex items-center gap-4 mb-6 border-b border-slate-200 pb-4">
              <img src="https://i.pravatar.cc/150?u=ana" className="w-10 h-10 rounded-full border-2 border-white shadow-sm" />
              <h3 className="font-bold text-slate-900">Projetos de Lei (A)</h3>
            </div>
            <div className="space-y-4">
              <div className="p-5 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 bg-amber-100 px-2.5 py-1 rounded-md">Em Tramitação</span>
                <p className="font-bold text-slate-900 mt-3 text-base">PL 123/2024</p>
                <p className="text-sm text-slate-500 font-medium mt-1">&ldquo;Transparência Digital&rdquo;</p>
              </div>
              <div className="p-5 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-md">Aprovado</span>
                <p className="font-bold text-slate-900 mt-3 text-base">PL 982/2023</p>
                <p className="text-sm text-slate-500 font-medium mt-1">&ldquo;Programa de Inclusão Vocacional&rdquo;</p>
              </div>
            </div>
          </SectionCard>

          {/* Projetos Coluna B */}
          <SectionCard className="p-8 border-none shadow-[0_2px_15px_rgb(0,0,0,0.03)] bg-slate-50">
            <div className="flex items-center gap-4 mb-6 border-b border-slate-200 pb-4">
              <img src="https://i.pravatar.cc/150?u=carlos" className="w-10 h-10 rounded-full border-2 border-white shadow-sm" />
              <h3 className="font-bold text-slate-900">Projetos de Lei (B)</h3>
            </div>
            <div className="space-y-4">
              <div className="p-5 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-600 bg-slate-200 px-2.5 py-1 rounded-md">Arquivado</span>
                <p className="font-bold text-slate-900 mt-3 text-base">PL 511/2024</p>
                <p className="text-sm text-slate-500 font-medium mt-1">&ldquo;Reforma Administrativa Municipal&rdquo;</p>
              </div>
              <div className="p-5 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 bg-amber-100 px-2.5 py-1 rounded-md">Em Tramitação</span>
                <p className="font-bold text-slate-900 mt-3 text-base">PL 202/2023</p>
                <p className="text-sm text-slate-500 font-medium mt-1">&ldquo;Auxílio a Microempreendedores&rdquo;</p>
              </div>
            </div>
          </SectionCard>

          {/* Votações cruzadas */}
          <SectionCard className="p-8 border-none shadow-xl bg-slate-900 text-white flex flex-col relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-slate-800 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
            
            <h3 className="font-bold text-xl mb-8 relative z-10">Alinhamento de Votos</h3>
            
            <div className="flex-1 flex flex-col justify-center gap-5 relative z-10">
              <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="bg-emerald-500/20 p-2.5 rounded-xl"><CheckIcon className="w-5 h-5 text-emerald-400" /></div>
                  <span className="font-bold text-slate-200">Votos Iguais</span>
                </div>
                <span className="text-2xl font-bold text-emerald-400">15</span>
              </div>

              <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="bg-red-500/20 p-2.5 rounded-xl"><XMarkIcon className="w-5 h-5 text-red-400" /></div>
                  <span className="font-bold text-slate-200">Divergentes</span>
                </div>
                <span className="text-2xl font-bold text-red-400">4</span>
              </div>

              <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="bg-slate-500/30 p-2.5 rounded-xl"><MinusIcon className="w-5 h-5 text-slate-300" /></div>
                  <span className="font-bold text-slate-200">Ausências</span>
                </div>
                <span className="text-2xl font-bold text-slate-400">6</span>
              </div>
            </div>
          </SectionCard>

        </div>

      </main>
    </div>
  );
}
