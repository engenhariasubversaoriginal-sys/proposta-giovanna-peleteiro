import React from 'react';
import { 
  Globe, 
  MessageSquare, 
  Bot, 
  Search, 
  ShieldCheck, 
  Scale, 
  ArrowDown, 
  Sparkles, 
  CheckCircle,
  ExternalLink
} from 'lucide-react';
import { PROPOSAL_META, SLIDE1_HIGHLIGHTS } from '../data/proposalData';

interface HeroSectionProps {
  onScrollToBeforeAfter: () => void;
  onScrollToWhatsappTest: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onScrollToBeforeAfter,
  onScrollToWhatsappTest,
}) => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Globe':
        return <Globe className="w-5 h-5 text-amber-400" />;
      case 'MessageSquare':
        return <MessageSquare className="w-5 h-5 text-amber-400" />;
      case 'Bot':
        return <Bot className="w-5 h-5 text-amber-400" />;
      case 'Search':
        return <Search className="w-5 h-5 text-amber-400" />;
      default:
        return <ShieldCheck className="w-5 h-5 text-amber-400" />;
    }
  };

  return (
    <section
      id="apresentacao"
      className="relative pt-12 pb-20 md:pt-16 md:pb-28 overflow-hidden bg-gradient-to-b from-[#0b101b] via-[#0f172a] to-[#0b101b] border-b border-slate-800/80"
    >
      {/* Subtle ambient lighting effect */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-amber-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Executive Header Banner */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10 pb-6 border-b border-slate-800/80">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs sm:text-sm font-semibold">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Slide 1 — Apresentação Executiva</span>
          </div>

          <div className="flex items-center gap-3 text-xs sm:text-sm font-medium text-slate-400">
            <span className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              Proposta confidencial elaborada para:
            </span>
            <span className="text-amber-200 font-semibold bg-slate-800/80 px-2.5 py-1 rounded border border-slate-700">
              {PROPOSAL_META.clientName}
            </span>
          </div>
        </div>

        {/* Main Title Area */}
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 text-amber-400/90 text-sm md:text-base font-semibold tracking-wider uppercase">
            <Scale className="w-4 h-4" />
            <span>{PROPOSAL_META.officeName}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-slate-100 leading-tight">
            {PROPOSAL_META.title}
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl text-slate-300 font-light max-w-3xl mx-auto leading-relaxed">
            {PROPOSAL_META.subtitle}
          </p>

          {/* Quick Action Buttons */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onScrollToBeforeAfter}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-900 font-semibold text-sm sm:text-base shadow-lg shadow-amber-500/20 hover:shadow-amber-500/30 transition-all transform hover:-translate-y-0.5"
            >
              <span>Ver Comparativo Antes & Depois</span>
              <ExternalLink className="w-4 h-4" />
            </button>

            <button
              onClick={onScrollToWhatsappTest}
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-slate-800/90 hover:bg-slate-800 text-slate-200 font-semibold text-sm sm:text-base border border-slate-700 hover:border-amber-500/40 transition-all"
            >
              <Bot className="w-4 h-4 text-amber-400" />
              <span>Testar Agente IA no WhatsApp</span>
            </button>
          </div>
        </div>

        {/* Deliverables Highlights (Proposta para implantação de:) */}
        <div className="mt-16 pt-8 border-t border-slate-800/80">
          <div className="text-center mb-8">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Proposta integral para implantação dos 5 pilares estratégicos
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {SLIDE1_HIGHLIGHTS.map((item) => (
              <div
                key={item.id}
                className="group p-5 rounded-xl bg-slate-900/60 hover:bg-slate-900/90 border border-slate-800/80 hover:border-amber-500/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    {getIcon(item.icon)}
                  </div>
                  <h3 className="font-serif text-base font-semibold text-slate-100 group-hover:text-amber-200 transition-colors mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between text-xs text-amber-400/80 font-medium">
                  <span>Pilar #{item.id}</span>
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="mt-12 flex justify-center">
          <a
            href="#desafio"
            aria-label="Rolar para ver O Desafio Atual"
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-400 hover:text-amber-300 transition-colors"
          >
            <span>Conheça o Desafio Atual do Escritório</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce text-amber-400" />
          </a>
        </div>
      </div>
    </section>
  );
};
