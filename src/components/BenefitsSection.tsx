import React from 'react';
import { 
  Clock, 
  Award, 
  Zap, 
  FolderCheck, 
  TrendingUp, 
  CheckCircle2, 
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import { SLIDE5_BENEFITS } from '../data/proposalData';

export const BenefitsSection: React.FC = () => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Clock':
        return <Clock className="w-6 h-6 text-amber-400" />;
      case 'Award':
        return <Award className="w-6 h-6 text-amber-400" />;
      case 'Zap':
        return <Zap className="w-6 h-6 text-amber-400" />;
      case 'FolderCheck':
        return <FolderCheck className="w-6 h-6 text-amber-400" />;
      default:
        return <TrendingUp className="w-6 h-6 text-amber-400" />;
    }
  };

  return (
    <section className="py-20 md:py-28 bg-[#0f172a]/70 border-b border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Slide 5 — Valor Estratégico</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-slate-100">
            Benefícios para o Escritório
          </h2>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            A combinação entre um site de excelência e atendimento automatizado via inteligência artificial entrega resultados imediatos no dia a dia da advocacia.
          </p>
        </div>

        {/* 5 Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {SLIDE5_BENEFITS.map((benefit, idx) => (
            <div
              key={benefit.id}
              className={`p-6 sm:p-8 rounded-2xl bg-[#0b101b] border border-slate-800 hover:border-amber-500/40 transition-all flex flex-col justify-between group ${
                idx === 4 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {getIcon(benefit.iconName)}
                  </div>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-900 text-amber-300 border border-slate-800">
                    {benefit.metricLabel}
                  </span>
                </div>

                <h3 className="font-serif text-xl sm:text-2xl font-bold text-slate-100 mb-3">
                  {benefit.title}
                </h3>

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {benefit.description}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Benefício Confirmado</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
