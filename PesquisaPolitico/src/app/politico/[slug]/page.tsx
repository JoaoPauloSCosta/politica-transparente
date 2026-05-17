import { 
  BuildingOfficeIcon, 
  DocumentTextIcon, 
  CheckCircleIcon, 
  XCircleIcon, 
  MinusCircleIcon 
} from "@heroicons/react/24/solid";
import { ShareIcon, UserPlusIcon } from "@heroicons/react/24/outline";
import { Button } from "@/components/ui/Button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/Tabs";
import { SectionCard } from "@/components/domain/SectionCard";

export default function PoliticoPerfilPage({ params }: { params: { slug: string } }) {
  // Mock data for the profile layout
  const mockProfile = {
    name: "Luiz Inácio Lula da Silva",
    role: "Presidente da República",
    party: "PT",
    state: "SP",
    summary: "Líder político brasileiro com longa trajetória pública, destacando-se em iniciativas sociais, desenvolvimento econômico e políticas de inclusão.",
    avatar: "https://scontent.fcgh2-1.fna.fbcdn.net/v/t39.30808-1/333950987_762609765283757_309073216575651148_n.jpg?stp=c102.282.1154.1154a_dst-jpg_s200x200_tt6&_nc_cat=1&ccb=1-7&_nc_sid=2d3e12&_nc_ohc=9Ujld9AMFqEQ7kNvwGt3gcQ&_nc_oc=AdqjXJ-_Hgk4BPJdtgzDZ74uWs1dlNj2LPGjt-FYXT58Twgyta41iAE5dOXh5AkICVuNSMvtNSBZnvIzLurg_L2R&_nc_zt=24&_nc_ht=scontent.fcgh2-1.fna&_nc_gid=F0WEwGw-TqlEURgowruayQ&_nc_ss=7d2a8&oh=00_Af6syCpzyzFWLJZtgHOTPzKgwFDDLEh1WgLJLVgB4I1M2w&oe=6A1000B0",
  };

  return (
    <div className="min-h-screen bg-[#f5f7f9] flex flex-col items-center">
      
      {/* App Header Minimalista */}
      <header className="w-full flex justify-center pt-8 pb-4 relative z-10">
        <div className="flex items-center gap-3 bg-white/90 backdrop-blur-sm border border-slate-200 shadow-sm rounded-full px-3 py-2">
          <div className="bg-[#1a1f33] rounded-[6px] p-1.5 flex items-center justify-center">
            <BuildingOfficeIcon className="h-4 w-4 text-white" />
          </div>
          <span className="text-sm font-semibold text-[#1a1f33] pr-3">Política Transparente</span>
        </div>
      </header>

      <main className="w-full max-w-5xl px-4 py-8 flex flex-col gap-8">
        
        {/* Hero Section */}
        <SectionCard className="flex flex-col md:flex-row items-center md:items-start gap-8 p-8 border-none shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
          <img 
            src={mockProfile.avatar} 
            alt={mockProfile.name} 
            className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover shadow-sm border-4 border-white bg-slate-100"
          />
          <div className="flex-1 text-center md:text-left flex flex-col items-center md:items-start">
            <h1 className="text-3xl font-bold text-slate-900 mb-1">{mockProfile.name}</h1>
            <p className="text-lg font-semibold text-slate-700 mb-1">{mockProfile.role}</p>
            <p className="text-sm font-medium text-slate-400 mb-4">{mockProfile.party} &bull; {mockProfile.state}</p>
            
            <p className="text-sm text-slate-600 max-w-2xl leading-relaxed mb-6 font-medium">
              &ldquo;{mockProfile.summary}&rdquo;
            </p>
            
            <div className="flex gap-3">
              <Button variant="ghost" className="gap-2 rounded-full border border-slate-200 hover:bg-slate-50 font-semibold text-slate-700">
                <UserPlusIcon className="h-4 w-4" />
                Seguir
              </Button>
              <Button variant="outline" className="gap-2 rounded-full font-semibold text-slate-700">
                <ShareIcon className="h-4 w-4" />
                Compartilhar
              </Button>
            </div>
          </div>
        </SectionCard>

        {/* Tabs Section */}
        <div className="w-full">
          <Tabs defaultValue="atuacao" className="w-full">
            <TabsList className="w-full flex flex-wrap justify-start h-auto bg-transparent gap-2 mb-6 p-0 border-b border-slate-200 rounded-none pb-3">
              <TabsTrigger value="atuacao" className="rounded-full px-5 py-2 data-[state=active]:bg-[#1a1f33] data-[state=active]:text-white data-[state=active]:shadow-md">Atuação</TabsTrigger>
              <TabsTrigger value="gastos" className="rounded-full px-5 py-2 data-[state=active]:bg-[#1a1f33] data-[state=active]:text-white data-[state=active]:shadow-md">Gastos Parlamentares</TabsTrigger>
              <TabsTrigger value="votacoes" className="rounded-full px-5 py-2 data-[state=active]:bg-[#1a1f33] data-[state=active]:text-white data-[state=active]:shadow-md">Votações</TabsTrigger>
              <TabsTrigger value="projetos" className="rounded-full px-5 py-2 data-[state=active]:bg-[#1a1f33] data-[state=active]:text-white data-[state=active]:shadow-md">Projetos de Lei</TabsTrigger>
              <TabsTrigger value="noticias" className="rounded-full px-5 py-2 data-[state=active]:bg-[#1a1f33] data-[state=active]:text-white data-[state=active]:shadow-md">Notícias</TabsTrigger>
              <TabsTrigger value="linha" className="rounded-full px-5 py-2 data-[state=active]:bg-[#1a1f33] data-[state=active]:text-white data-[state=active]:shadow-md">Linha do Tempo</TabsTrigger>
            </TabsList>

            <TabsContent value="atuacao" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <SectionCard className="p-6 text-center border-none shadow-[0_2px_10px_rgb(0,0,0,0.02)]">
                  <p className="text-4xl font-bold text-emerald-600 tracking-tight">87%</p>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mt-2">Presença</p>
                </SectionCard>
                <SectionCard className="p-6 text-center border-none shadow-[0_2px_10px_rgb(0,0,0,0.02)]">
                  <p className="text-4xl font-bold text-slate-700 tracking-tight">12</p>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mt-2">Faltas Justificadas</p>
                </SectionCard>
                <SectionCard className="p-6 text-center border-none shadow-[0_2px_10px_rgb(0,0,0,0.02)]">
                  <p className="text-4xl font-bold text-red-500 tracking-tight">3</p>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mt-2">Faltas Injustificadas</p>
                </SectionCard>
              </div>

              <SectionCard className="p-8 border-none shadow-[0_4px_20px_rgb(0,0,0,0.03)]">
                <h3 className="text-lg font-bold text-[#1a1f33] mb-5">Mandatos</h3>
                <div className="space-y-3">
                  <div className="p-4 border border-slate-100 rounded-xl bg-slate-50/50 hover:bg-slate-50 transition-colors">
                    <p className="font-bold text-[#1a1f33]">Deputado Federal</p>
                    <p className="text-sm font-medium text-slate-500 mt-0.5">2019–2022 &bull; PT &bull; SP</p>
                  </div>
                  <div className="p-4 border border-slate-100 rounded-xl bg-slate-50/50 hover:bg-slate-50 transition-colors">
                    <p className="font-bold text-[#1a1f33]">Senador</p>
                    <p className="text-sm font-medium text-slate-500 mt-0.5">2015–2018 &bull; PT &bull; SP</p>
                  </div>
                  <div className="p-4 border border-slate-100 rounded-xl bg-slate-50/50 hover:bg-slate-50 transition-colors">
                    <p className="font-bold text-[#1a1f33]">Prefeito</p>
                    <p className="text-sm font-medium text-slate-500 mt-0.5">2010–2014 &bull; PT &bull; SP</p>
                  </div>
                </div>
              </SectionCard>
            </TabsContent>

            <TabsContent value="gastos">
              <SectionCard className="p-8 border-none shadow-[0_4px_20px_rgb(0,0,0,0.03)]">
                <h3 className="text-lg font-bold text-[#1a1f33] mb-6">Resumo de Gastos Anuais</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-8">
                  {/* Mock chart placeholder */}
                  <div className="bg-slate-50 rounded-2xl h-56 border border-slate-100 flex items-center justify-center">
                    <span className="text-sm font-bold tracking-widest text-slate-300 uppercase">Gráfico de Distribuição</span>
                  </div>
                  <div className="flex flex-col justify-center space-y-4">
                    <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                      <span className="text-sm font-medium text-slate-600">Transporte</span>
                      <span className="font-bold text-slate-900">R$ 32.500</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                      <span className="text-sm font-medium text-slate-600">Alimentação</span>
                      <span className="font-bold text-slate-900">R$ 12.200</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                      <span className="text-sm font-medium text-slate-600">Escritório</span>
                      <span className="font-bold text-slate-900">R$ 8.900</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-slate-600">Serviços</span>
                      <span className="font-bold text-slate-900">R$ 5.400</span>
                    </div>
                  </div>
                </div>

                <div className="overflow-x-auto rounded-xl border border-slate-100">
                  <table className="w-full text-left text-sm text-slate-600">
                    <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-100">
                      <tr>
                        <th className="px-5 py-4">Data</th>
                        <th className="px-5 py-4">Categoria</th>
                        <th className="px-5 py-4">Fornecedor</th>
                        <th className="px-5 py-4">Valor</th>
                        <th className="px-5 py-4 text-center">Doc</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {[1, 2, 3, 4, 5].map((item) => (
                        <tr key={item} className="hover:bg-slate-50/50 transition-colors">
                          <td className="px-5 py-4">1{item}/05/2026</td>
                          <td className="px-5 py-4 font-medium">Transporte Aéreo</td>
                          <td className="px-5 py-4 font-bold text-slate-800">CIA Aérea S.A.</td>
                          <td className="px-5 py-4">R$ 1.250,00</td>
                          <td className="px-5 py-4 text-center">
                            <button className="text-slate-400 hover:text-blue-600 transition-colors"><DocumentTextIcon className="h-5 w-5 mx-auto" /></button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </SectionCard>
            </TabsContent>

            <TabsContent value="votacoes" className="space-y-4">
              <SectionCard className="p-5 flex flex-col md:flex-row md:items-center gap-4 border-none shadow-[0_2px_10px_rgb(0,0,0,0.02)]">
                <div className="flex items-center gap-3 w-40 shrink-0">
                  <CheckCircleIcon className="h-7 w-7 text-emerald-500" />
                  <span className="font-bold text-emerald-600 text-sm tracking-wide uppercase">Aprova</span>
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-900">PL 458/2023</h4>
                  <p className="text-sm font-medium text-slate-500 mt-0.5">Reforma Tributária</p>
                </div>
              </SectionCard>
              <SectionCard className="p-5 flex flex-col md:flex-row md:items-center gap-4 border-none shadow-[0_2px_10px_rgb(0,0,0,0.02)]">
                <div className="flex items-center gap-3 w-40 shrink-0">
                  <XCircleIcon className="h-7 w-7 text-red-500" />
                  <span className="font-bold text-red-600 text-sm tracking-wide uppercase">Rejeita</span>
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-900">PEC 12/2024</h4>
                  <p className="text-sm font-medium text-slate-500 mt-0.5">Militarização das Escolas</p>
                </div>
              </SectionCard>
              <SectionCard className="p-5 flex flex-col md:flex-row md:items-center gap-4 border-none shadow-[0_2px_10px_rgb(0,0,0,0.02)]">
                <div className="flex items-center gap-3 w-40 shrink-0">
                  <MinusCircleIcon className="h-7 w-7 text-slate-300" />
                  <span className="font-bold text-slate-500 text-sm tracking-wide uppercase">Ausente</span>
                </div>
                <div>
                  <h4 className="text-base font-bold text-slate-900">MPV 902/2023</h4>
                  <p className="text-sm font-medium text-slate-500 mt-0.5">Fomento à Cultura</p>
                </div>
              </SectionCard>
            </TabsContent>

            <TabsContent value="projetos">
              <SectionCard className="p-8 border-none shadow-[0_4px_20px_rgb(0,0,0,0.03)] overflow-x-auto">
                <table className="w-full text-left text-sm text-slate-600">
                  <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-100">
                    <tr>
                      <th className="px-5 py-4">Número</th>
                      <th className="px-5 py-4">Ano</th>
                      <th className="px-5 py-4">Tipo</th>
                      <th className="px-5 py-4">Ementa</th>
                      <th className="px-5 py-4">Situação</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-5 py-4 font-bold text-slate-800">PL 102</td>
                      <td className="px-5 py-4 font-medium">2025</td>
                      <td className="px-5 py-4 font-medium">Projeto de Lei</td>
                      <td className="px-5 py-4 max-w-xs truncate">Regulamentação de IA no Governo Federal</td>
                      <td className="px-5 py-4"><span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-bold uppercase tracking-wider">Em tramitação</span></td>
                    </tr>
                    <tr className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-5 py-4 font-bold text-slate-800">PEC 45</td>
                      <td className="px-5 py-4 font-medium">2024</td>
                      <td className="px-5 py-4 font-medium">Emenda</td>
                      <td className="px-5 py-4 max-w-xs truncate">Alteração de prazos eleitorais</td>
                      <td className="px-5 py-4"><span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold uppercase tracking-wider">Aprovado</span></td>
                    </tr>
                    <tr className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-5 py-4 font-bold text-slate-800">PL 98</td>
                      <td className="px-5 py-4 font-medium">2023</td>
                      <td className="px-5 py-4 font-medium">Projeto de Lei</td>
                      <td className="px-5 py-4 max-w-xs truncate">Incentivo ao esporte nas escolas públicas</td>
                      <td className="px-5 py-4"><span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-bold uppercase tracking-wider">Arquivado</span></td>
                    </tr>
                  </tbody>
                </table>
              </SectionCard>
            </TabsContent>

            <TabsContent value="noticias" className="space-y-4">
              {[1, 2, 3].map((idx) => (
                <SectionCard key={idx} className="p-6 flex flex-col gap-2 border-none shadow-[0_2px_10px_rgb(0,0,0,0.02)] hover:shadow-[0_4px_20px_rgb(0,0,0,0.06)] transition-shadow">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold tracking-widest uppercase text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md">Fonte: G1</span>
                    <span className="text-xs font-medium text-slate-400">02/05/2026</span>
                  </div>
                  <h4 className="text-lg font-bold text-[#1a1f33] mt-2 hover:text-blue-600 cursor-pointer transition-colors leading-tight">
                    Lula anuncia novo programa habitacional federal
                  </h4>
                  <p className="text-sm font-medium text-slate-500 line-clamp-2 mt-1">
                    Iniciativa visa construir mais de 1 milhão de moradias populares até o fim do mandato, com foco em regiões metropolitanas e subsídios focados na classe C.
                  </p>
                </SectionCard>
              ))}
            </TabsContent>

            <TabsContent value="linha">
              <SectionCard className="p-10 border-none shadow-[0_4px_20px_rgb(0,0,0,0.03)]">
                <div className="relative border-l-2 border-slate-100 ml-4 space-y-10 pb-4">
                  
                  <div className="relative group">
                    <div className="absolute -left-[25px] top-1 h-5 w-5 rounded-full bg-[#1a1f33] border-4 border-white shadow-sm transition-transform group-hover:scale-125"></div>
                    <div className="pl-8">
                      <span className="text-sm font-bold text-blue-600">2026</span>
                      <h4 className="text-lg font-bold text-[#1a1f33] mt-1">Eleito Presidente da República</h4>
                    </div>
                  </div>

                  <div className="relative group">
                    <div className="absolute -left-[25px] top-1 h-5 w-5 rounded-full bg-slate-300 border-4 border-white shadow-sm transition-transform group-hover:scale-125"></div>
                    <div className="pl-8">
                      <span className="text-sm font-bold text-slate-400">2022</span>
                      <h4 className="text-base font-bold text-slate-700 mt-1">Eleito Deputado Federal</h4>
                    </div>
                  </div>

                  <div className="relative group">
                    <div className="absolute -left-[25px] top-1 h-5 w-5 rounded-full bg-slate-300 border-4 border-white shadow-sm transition-transform group-hover:scale-125"></div>
                    <div className="pl-8">
                      <span className="text-sm font-bold text-slate-400">2018</span>
                      <h4 className="text-base font-bold text-slate-700 mt-1">Lançamento de programa social</h4>
                    </div>
                  </div>

                  <div className="relative group">
                    <div className="absolute -left-[25px] top-1 h-5 w-5 rounded-full bg-slate-300 border-4 border-white shadow-sm transition-transform group-hover:scale-125"></div>
                    <div className="pl-8">
                      <span className="text-sm font-bold text-slate-400">2015</span>
                      <h4 className="text-base font-bold text-slate-700 mt-1">Início do mandato de Senador</h4>
                    </div>
                  </div>

                  <div className="relative group">
                    <div className="absolute -left-[25px] top-1 h-5 w-5 rounded-full bg-slate-300 border-4 border-white shadow-sm transition-transform group-hover:scale-125"></div>
                    <div className="pl-8">
                      <span className="text-sm font-bold text-slate-400">2010</span>
                      <h4 className="text-base font-bold text-slate-700 mt-1">Eleito Prefeito</h4>
                    </div>
                  </div>

                </div>
              </SectionCard>
            </TabsContent>

          </Tabs>
        </div>
      </main>
    </div>
  );
}
