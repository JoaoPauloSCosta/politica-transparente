import { SearchInput } from "@/components/domain/SearchInput";
import { CardPoliticoRecente } from "@/components/domain/CardPoliticoRecente";
import { ShieldCheckIcon } from "@heroicons/react/24/outline";
import { BuildingOfficeIcon } from "@heroicons/react/24/solid";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col relative bg-[#f8fafc] overflow-hidden">
      
      {/* Background Gradients - Reproduzindo o glow suave do design */}
      <div className="absolute top-[-10%] right-[-5%] w-[800px] h-[600px] bg-purple-200/30 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-100/40 blur-[120px] rounded-full pointer-events-none" />

      {/* Header Minimalista */}
      <header className="w-full flex justify-center pt-8 relative z-10">
        <div className="flex items-center gap-3 bg-white/90 backdrop-blur-sm border border-slate-200 shadow-sm rounded-full px-3 py-2">
          <div className="bg-[#1a1f33] rounded-[6px] p-1.5 flex items-center justify-center">
            <BuildingOfficeIcon className="h-4 w-4 text-white" />
          </div>
          <span className="text-sm font-semibold text-[#1a1f33] pr-3">Política Transparente</span>
        </div>
      </header>

      {/* Main Content - Centralizado */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 w-full max-w-5xl mx-auto relative z-10 -mt-10">
        
        {/* Títulos */}
        <div className="text-center mb-10">
          <h1 className="text-[40px] md:text-[48px] font-bold text-[#1a1f33] tracking-tight mb-4">
            Busque um político pelo nome
          </h1>
          <p className="text-[17px] text-slate-500 max-w-2xl mx-auto font-medium">
            Dados 100% públicos de fontes oficiais unificados em um único lugar.
          </p>
        </div>

        {/* Search Bar */}
        <div className="w-full flex justify-center mb-16">
          <SearchInput />
        </div>

        {/* Pesquisas Recentes */}
        <div className="w-full max-w-4xl flex flex-col items-center">
          <h3 className="text-[11px] font-bold tracking-[0.15em] text-slate-400 uppercase mb-6">
            Pesquisas Recentes
          </h3>
          <div className="flex flex-wrap justify-center gap-4 w-full">
            <CardPoliticoRecente 
              name="Carlos Mendes"
              role="Senador"
              state="MG"
              avatarUrl="https://i.pravatar.cc/150?u=carlos"
            />
            <CardPoliticoRecente 
              name="Ana Ribeiro"
              role="Deputada Federal"
              state="RJ"
              avatarUrl="https://i.pravatar.cc/150?u=ana"
            />
            <CardPoliticoRecente 
              name="Roberto Almeida"
              role="Governador"
              state="SP"
              avatarUrl="https://i.pravatar.cc/150?u=roberto"
            />
          </div>
        </div>
      </main>

      {/* Rodapé Institucional */}
      <footer className="w-full py-8 border-t border-slate-200 bg-white/40 relative z-10">
        <div className="container mx-auto flex flex-col items-center justify-center px-4 opacity-80">
          <ShieldCheckIcon className="h-6 w-6 text-slate-400 mb-3" />
          <p className="text-xs font-medium text-slate-500 text-center max-w-xl">
            Dados provenientes de APIs oficiais da Câmara, Senado, TSE e Portal da Transparência.
          </p>
          <p className="text-[10px] text-slate-400 mt-1 text-center">
            Plataforma independente de transparência governamental.
          </p>
        </div>
      </footer>

    </div>
  );
}
