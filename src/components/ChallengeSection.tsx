import React from 'react';
import { 
  AlertTriangle, 
  Search, 
  Clock, 
  HelpCircle, 
  TrendingDown, 
  ShieldAlert
} from 'lucide-react';
import { SLIDE2_CHALLENGES } from '../data/proposalData';

export const ChallengeSection: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Search':
        return <Search className="w-5 h-5 text-amber-400" />;
      case 'Clock':
        return <Clock className="w-5 h-5 text-amber-400" />;
      case 'HelpCircle':
        return <HelpCircle className="w-5 h-5 text-amber-400" />;
      default:
        return <AlertTriangle className="w-5 h-5 text-amber-400" />;
    }
  };

  return (
    <section
      id="desafio"
      className="py-20 md:py-24 bg-[#0f172a]/60 border-b border-slate-800/80 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300 text-xs font-semibold uppercase tracking-wider">
            <span>Slide 2 — Diagnóstico Jurídico</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-100">
            O Desafio Atual no Atendimento de Clientes
          </h2>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Muitos potenciais clientes com demandas jurídicas urgentes apresentam 4 padrões de comportamento que exigem resposta imediata:
          </p>
        </div>

        {/* 4 Challenges Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-12">
          {SLIDE2_CHALLENGES.map((challenge, index) => (
            <div
              key={challenge.id}
              className="group p-6 sm:p-8 rounded-2xl bg-[#0b101b]/80 border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-slate-800/90 border border-slate-700 flex items-center justify-center text-amber-400">
                      {getIcon(challenge.icon)}
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-amber-400/90 uppercase tracking-wider">
                        Ponto de Atenção #{index + 1}
                      </span>
                      <h3 className="font-serif text-xl font-bold text-slate-100">
                        {challenge.title}
                      </h3>
                    </div>
                  </div>

                  <span className="text-2xl sm:text-3xl font-bold font-serif text-amber-400/90">
                    {challenge.stat}
                  </span>
                </div>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {challenge.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs font-medium text-slate-400">
                <span>Impacto Prático:</span>
                <span className="text-slate-300 font-semibold">{challenge.statLabel}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Impact Banner ("Isso pode gerar perda de oportunidades...") */}
        <div className="max-w-4xl mx-auto p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-amber-500/10 via-slate-900/90 to-amber-500/10 border border-amber-500/30 flex flex-col sm:flex-row items-center gap-6">
          <div className="w-14 h-14 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center shrink-0">
            <TrendingDown className="w-7 h-7 text-amber-400" />
          </div>

          <div className="space-y-1.5 text-center sm:text-left">
            <div className="inline-flex items-center gap-2 text-amber-400 font-semibold text-sm">
              <ShieldAlert className="w-4 h-4" />
              <span>Conclusão do Diagnóstico Operacional</span>
            </div>
            <p className="text-slate-100 font-serif text-lg sm:text-xl font-medium">
              Isso pode gerar perda de oportunidades e aumento da carga operacional.
            </p>
            <p className="text-slate-400 text-sm">
              Sem atendimento automatizado 24h e triagem inicial inteligente, o tempo da advogada é consumido em conversas repetitivas enquanto novos clientes podem desistir por demora.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
