import React from 'react';
import { 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles, 
  Server, 
  HelpCircle, 
  ArrowRight,
  TrendingUp,
  FileCheck2,
  Award
} from 'lucide-react';
import { 
  SLIDE6_IMPLANTACAO, 
  SLIDE7_MENSAL, 
  INVESTMENT_SUMMARY, 
  EXPECTED_RESULTS,
  PROPOSAL_META 
} from '../data/proposalData';

interface InvestmentSectionProps {
  onOpenAcceptModal: () => void;
}

export const InvestmentSection: React.FC<InvestmentSectionProps> = ({
  onOpenAcceptModal,
}) => {
  return (
    <section
      id="investimento"
      className="py-20 md:py-28 bg-[#0b101b] border-b border-slate-800/80 relative"
    >
      {/* Background radial glow */}
      <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-[750px] h-[350px] bg-amber-500/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Slides 6, 7 e 8 — Escopo e Investimento</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-slate-100">
            Escopo Integral & Investimento
          </h2>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Transparência total nos entregáveis de implantação e nos serviços contínuos de acompanhamento, hospedagem e evolução do agente inteligente.
          </p>
        </div>

        {/* 2 COLUMNS: SLIDE 6 (IMPLANTAÇÃO) & SLIDE 7 (PLANO MENSAL) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* SLIDE 6 — IMPLANTAÇÃO */}
          <div className="rounded-3xl bg-slate-900/80 border border-slate-800 p-6 sm:p-10 flex flex-col justify-between shadow-xl relative overflow-hidden group hover:border-amber-500/40 transition-all">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-bl-full pointer-events-none"></div>

            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div>
                  <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">
                    SLIDE 6 — IMPLANTAÇÃO
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-slate-100">
                    O que está incluído
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">
                  Entrega Completa
                </span>
              </div>

              {/* Items checklist */}
              <ul className="space-y-3.5 text-sm">
                {SLIDE6_IMPLANTACAO.map((item) => (
                  <li key={item.id} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-100 block">{item.title}</strong>
                      <span className="text-xs text-slate-400">{item.description}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Investment Price Box */}
            <div className="mt-8 pt-6 border-t border-slate-800/80 bg-slate-950/60 -mx-6 -mb-6 p-6 sm:-mx-10 sm:-mb-10 sm:p-8 rounded-b-3xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                INVESTIMENTO INICIAL (PROJETO ÚNICO)
              </p>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="font-serif text-3xl sm:text-4xl font-bold text-amber-400">
                  {INVESTMENT_SUMMARY.initial.valueFormatted}
                </span>
                <span className="text-xs text-slate-400">/ implantação integral</span>
              </div>
              <p className="text-xs text-slate-400 mt-2">
                {INVESTMENT_SUMMARY.initial.subtitle} — {INVESTMENT_SUMMARY.initial.paymentNote}.
              </p>
            </div>
          </div>

          {/* SLIDE 7 — PLANO MENSAL */}
          <div className="rounded-3xl bg-gradient-to-b from-slate-900 via-[#111827] to-slate-900 border border-amber-500/40 p-6 sm:p-10 flex flex-col justify-between shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-bl-full pointer-events-none"></div>

            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div>
                  <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                    SLIDE 7 — PLANO MENSAL
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-slate-100">
                    Manutenção e Evolução
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold">
                  Acompanhamento Contínuo
                </span>
              </div>

              {/* Items checklist */}
              <ul className="space-y-3.5 text-sm">
                {SLIDE7_MENSAL.map((item) => (
                  <li key={item.id} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-slate-100 block">{item.title}</strong>
                      <span className="text-xs text-slate-400">{item.description}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Investment Price Box */}
            <div className="mt-8 pt-6 border-t border-slate-800/80 bg-slate-950/90 -mx-6 -mb-6 p-6 sm:-mx-10 sm:-mb-10 sm:p-8 rounded-b-3xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                INVESTIMENTO MENSAL (MANUTENÇÃO & IA)
              </p>
              <div className="flex items-baseline gap-2 mt-1">
                <span className="font-serif text-3xl sm:text-4xl font-bold text-emerald-400">
                  {INVESTMENT_SUMMARY.monthly.valueFormatted}
                </span>
                <span className="text-xs text-slate-400">/ mês</span>
              </div>
              <p className="text-xs text-slate-400 mt-2">
                {INVESTMENT_SUMMARY.monthly.subtitle}. {INVESTMENT_SUMMARY.monthly.paymentNote}.
              </p>
            </div>
          </div>
        </div>

        {/* SLIDE 8 — RESULTADO ESPERADO */}
        <div className="rounded-3xl bg-gradient-to-r from-amber-500/10 via-slate-900/95 to-amber-500/10 border border-amber-500/40 p-6 sm:p-10 shadow-2xl space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider">
                  SLIDE 8 — SÍNTESE COMERCIAL
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-slate-100">
                  Resultado Esperado
                </h3>
              </div>
            </div>

            <div className="flex items-center gap-4 text-sm font-semibold">
              <div className="px-3.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800">
                <span className="text-slate-400 text-xs">Investimento Inicial: </span>
                <span className="text-amber-400">R$ 1.600,00</span>
              </div>
              <div className="px-3.5 py-1.5 rounded-xl bg-slate-900 border border-slate-800">
                <span className="text-slate-400 text-xs">Mensalidade: </span>
                <span className="text-emerald-400">R$ 299,00</span>
              </div>
            </div>
          </div>

          <p className="text-slate-200 text-base sm:text-lg font-serif font-medium">
            Uma presença digital profissional que:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {EXPECTED_RESULTS.map((result, index) => (
              <div
                key={index}
                className="p-4 rounded-xl bg-slate-950/80 border border-slate-800/80 flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <span className="text-sm sm:text-base text-slate-200">{result}</span>
              </div>
            ))}
          </div>

          {/* APPROVAL ACTION FOOTER */}
          <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3 text-xs text-slate-400">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <span>
                Proposta válida para aceite imediato. Todos os direitos reservados a <strong>{PROPOSAL_META.officeName}</strong>.
              </span>
            </div>

            <a
              href="https://wa.me/5514999062928?text=Ol%C3%A1!%20Aprovo%20a%20proposta%20comercial%20de%20Presen%C3%A7a%20Digital%20Inteligente%20da%20Dra.%20Giovanna%20Peleteiro."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-900 font-bold text-base shadow-xl shadow-amber-500/25 hover:shadow-amber-500/35 transition-all transform hover:-translate-y-0.5"
            >
              <FileCheck2 className="w-5 h-5" />
              <span>Aprovar Proposta Comercial</span>
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
