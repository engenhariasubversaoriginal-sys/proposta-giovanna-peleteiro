import React, { useState } from 'react';
import { 
  ExternalLink, 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle, 
  Sparkles, 
  Globe, 
  Smartphone,
  ShieldAlert,
  Award,
  Scale,
  MessageSquare
} from 'lucide-react';
import { BEFORE_AFTER_FEATURES, PROPOSAL_META } from '../data/proposalData';
import giovannaPortrait from '../assets/images/giovanna_peleteiro_portrait_1785445663151.jpg';

export const BeforeAfterSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'depois' | 'antes' | 'comparativo'>('depois');

  return (
    <section
      id="antes-depois"
      className="py-20 md:py-28 bg-[#0b101b] border-b border-slate-800/80 relative overflow-hidden"
    >
      {/* Background illumination */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-amber-500/10 rounded-full blur-[130px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Transformação Digital Real</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-slate-100 leading-tight">
            Antes vs. Depois: O Salto de Autoridade
          </h2>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Compare como o escritório era apresentado anteriormente por meio de link básico e veja o impacto da nova presença digital projetada sob medida para a <strong className="text-amber-200">Dra. Giovanna Peleteiro</strong>.
          </p>

          {/* Interactive Toggle Buttons */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            <button
              onClick={() => setActiveTab('antes')}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 ${
                activeTab === 'antes'
                  ? 'bg-red-500/20 text-red-300 border border-red-500/50 shadow-lg shadow-red-500/10'
                  : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              <AlertCircle className="w-4 h-4" />
              <span>1. Site Antes (Linktree)</span>
            </button>

            <button
              onClick={() => setActiveTab('depois')}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 ${
                activeTab === 'depois'
                  ? 'bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-slate-900 shadow-lg shadow-amber-500/25'
                  : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>2. Site Depois (Nova Landing Page)</span>
            </button>

            <button
              onClick={() => setActiveTab('comparativo')}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 ${
                activeTab === 'comparativo'
                  ? 'bg-slate-800 text-amber-300 border border-amber-500/40 shadow-lg'
                  : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              <Globe className="w-4 h-4" />
              <span>3. Tabela Comparativa</span>
            </button>
          </div>
        </div>

        {/* VIEW 1: ANTES (Linktree) */}
        {activeTab === 'antes' && (
          <div className="max-w-4xl mx-auto bg-slate-900/80 border border-red-500/30 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-red-400">
                    SITUAÇÃO ANTERIOR
                  </span>
                  <h3 className="font-serif text-xl font-bold text-slate-100">
                    Árvore Básica de Links (linktr.ee/peleteiroadv)
                  </h3>
                </div>
              </div>

              <a
                href={PROPOSAL_META.urls.antes}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-300 text-xs font-semibold border border-red-500/30 transition-all"
              >
                <span>Abrir Site Antes em Nova Aba</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Visual simulation card of Linktree */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3">
                  <div className="text-center pb-3 border-b border-slate-800">
                    <div className="w-12 h-12 rounded-full bg-slate-800 mx-auto mb-2 flex items-center justify-center text-slate-400 font-serif font-bold">
                      GP
                    </div>
                    <p className="font-semibold text-sm text-slate-200">@peleteiroadv</p>
                    <p className="text-xs text-slate-400">Links de contato</p>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full py-2.5 px-4 bg-slate-800/80 rounded-lg text-center text-xs font-medium text-slate-300 border border-slate-700">
                      WhatsApp Escritório
                    </div>
                    <div className="w-full py-2.5 px-4 bg-slate-800/80 rounded-lg text-center text-xs font-medium text-slate-300 border border-slate-700">
                      Instagram Profissional
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4 text-slate-300 text-sm">
                <div className="flex items-start gap-3">
                  <ShieldAlert className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-100 block">Ausência de Posicionamento Jurídico</strong>
                    <span>Não apresenta as áreas de atuação, histórico ou diferenciais da Dra. Giovanna.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <ShieldAlert className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-100 block">Sem Indexação no Google</strong>
                    <span>Páginas agregadoras de link não ranqueiam quando clientes pesquisam advogados na cidade.</span>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <ShieldAlert className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-slate-100 block">Sem Triagem Inicial</strong>
                    <span>O cliente entra no WhatsApp sem nenhum direcionamento ou coleta prévia de dados.</span>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => setActiveTab('depois')}
                    className="w-full py-3 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-900 font-bold text-sm transition-all flex items-center justify-center gap-2"
                  >
                    <span>Ver a Solução: Site Depois</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: DEPOIS (Novo Site Vercel) */}
        {activeTab === 'depois' && (
          <div className="max-w-5xl mx-auto bg-gradient-to-b from-slate-900/90 to-[#0f172a] border border-amber-500/40 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                    NOVA PRESENÇA DIGITAL PROFISSIONAL
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-100">
                    giovanna-peleteiro-adv.vercel.app
                  </h3>
                </div>
              </div>

              <a
                href={PROPOSAL_META.urls.depois}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-900 text-xs sm:text-sm font-bold shadow-md transition-all"
              >
                <span>Acessar Novo Site Ao Vivo</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            {/* Interactive Browser Frame Simulation */}
            <div className="rounded-xl border border-slate-800 bg-slate-950 overflow-hidden shadow-2xl">
              <div className="flex items-center gap-2 px-4 py-3 bg-slate-900/90 border-b border-slate-800">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-red-500/70"></span>
                  <span className="w-3 h-3 rounded-full bg-yellow-500/70"></span>
                  <span className="w-3 h-3 rounded-full bg-emerald-500/70"></span>
                </div>
                <div className="flex-1 max-w-xl mx-auto bg-slate-950 px-4 py-1.5 rounded-md text-xs text-slate-400 font-mono flex items-center justify-between border border-slate-800">
                  <span className="truncate">{PROPOSAL_META.urls.depois}</span>
                  <span className="text-emerald-400 font-semibold flex items-center gap-1 shrink-0">
                    <CheckCircle2 className="w-3 h-3" /> Seguro (SSL)
                  </span>
                </div>
              </div>

              {/* Faithful visual reproduction of the attached screenshot */}
              <div className="bg-[#0b1324] text-slate-100 relative overflow-hidden">
                {/* Embedded Navbar from Screenshot */}
                <div className="px-6 py-4 flex items-center justify-between border-b border-slate-800/80 bg-[#0a101d]">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
                      <Scale className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block font-serif font-bold text-base text-slate-100 leading-tight">
                        Giovanna Peleteiro
                      </span>
                      <span className="block text-[11px] text-amber-400 font-medium">
                        OAB/SP 478.559
                      </span>
                    </div>
                  </div>

                  <div className="hidden md:flex items-center gap-6 text-xs font-medium text-slate-300">
                    <span className="text-white font-semibold">Início</span>
                    <span className="hover:text-amber-300 transition-colors cursor-pointer">Áreas de atuação</span>
                    <span className="hover:text-amber-300 transition-colors cursor-pointer">Sobre</span>
                    <span className="hover:text-amber-300 transition-colors cursor-pointer">Atendimento</span>
                    <span className="hover:text-amber-300 transition-colors cursor-pointer">Contato</span>
                  </div>

                  <a
                    href={PROPOSAL_META.urls.depois}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold shadow-md transition-all"
                  >
                    <MessageSquare className="w-3.5 h-3.5 fill-white" />
                    <span>WhatsApp</span>
                  </a>
                </div>

                {/* Hero 2-Column Content */}
                <div className="p-6 sm:p-10 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative">
                  {/* Left Hero Text & Exact Buttons */}
                  <div className="lg:col-span-7 space-y-6">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/90 border border-amber-500/30 text-slate-300 text-xs font-medium">
                      <Award className="w-3.5 h-3.5 text-amber-400" />
                      <span>Giovanna Peleteiro — Advogada OAB/SP 478.559</span>
                    </div>

                    <h4 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-slate-100 leading-[1.18]">
                      Advocacia especializada, <span className="text-amber-400">atendimento humano</span> e orientação jurídica com responsabilidade
                    </h4>

                    <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl">
                      Atuação nas áreas de Direito das Famílias, Criminal, Cível e cobertura de saúde para pessoas com Transtorno do Espectro Autista.
                    </p>

                    {/* Exactly the same buttons requested by user */}
                    <div className="pt-2 flex flex-wrap items-center gap-4">
                      <a
                        href={PROPOSAL_META.urls.depois}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-sm sm:text-base shadow-lg shadow-emerald-500/20 transition-all"
                      >
                        <MessageSquare className="w-5 h-5 fill-white text-white" />
                        <span>Falar com a advogada pelo WhatsApp</span>
                      </a>

                      <a
                        href={PROPOSAL_META.urls.depois}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-800/90 hover:bg-slate-800 text-slate-200 font-semibold text-sm sm:text-base border border-slate-700 hover:border-slate-600 transition-all"
                      >
                        <span>Conhecer áreas de atuação →</span>
                      </a>
                    </div>
                  </div>

                  {/* Right Hero Photo Portrait from Screenshot */}
                  <div className="lg:col-span-5 flex justify-center">
                    <div className="relative w-full max-w-sm rounded-3xl overflow-hidden border border-slate-700/80 bg-slate-900 shadow-2xl shadow-black/60 transform hover:scale-[1.01] transition-transform">
                      <img
                        src={giovannaPortrait}
                        alt="Dra. Giovanna Peleteiro — Advocacia especializada"
                        className="w-full h-auto object-cover aspect-[4/5]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0b1324]/80 via-transparent to-transparent pointer-events-none"></div>
                    </div>
                  </div>

                  {/* Floating WhatsApp Circle Button inside Preview */}
                  <div className="absolute bottom-6 right-6 z-20">
                    <a
                      href={PROPOSAL_META.urls.depois}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-xl shadow-emerald-500/30 flex items-center justify-center transition-transform hover:scale-105"
                      aria-label="Falar pelo WhatsApp"
                    >
                      <MessageSquare className="w-7 h-7 fill-white text-white" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <span className="text-xs text-slate-400">
                Página responsiva programada para máxima velocidade e taxa de conversão.
              </span>
              <button
                onClick={() => setActiveTab('comparativo')}
                className="text-xs font-semibold text-amber-300 hover:text-amber-200 underline flex items-center gap-1"
              >
                <span>Ver tabela com todos os diferenciais</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* VIEW 3: TABELA COMPARATIVA */}
        {activeTab === 'comparativo' && (
          <div className="max-w-5xl mx-auto bg-slate-900/80 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="text-center pb-4 border-b border-slate-800">
              <h3 className="font-serif text-2xl font-bold text-slate-100">
                Comparativo Ponto a Ponto: Antes vs. Depois
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Entenda por que a mudança do Linktree para o novo Portal Jurídico multiplica as oportunidades do escritório.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-xs uppercase tracking-wider text-slate-400">
                    <th className="py-3 px-4">Critério Digital</th>
                    <th className="py-3 px-4 text-red-400">Antes (linktr.ee/peleteiroadv)</th>
                    <th className="py-3 px-4 text-amber-300 bg-amber-500/5">Depois (Novo Site Oficial)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80 text-sm">
                  {BEFORE_AFTER_FEATURES.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-800/40 transition-colors">
                      <td className="py-4 px-4 font-semibold text-slate-200">{row.feature}</td>
                      <td className="py-4 px-4 text-slate-400">{row.antes}</td>
                      <td className="py-4 px-4 text-slate-100 font-medium bg-amber-500/5">
                        <div className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{row.depois}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
