import React from 'react';
import { Scale, ArrowUp, ExternalLink } from 'lucide-react';
import { PROPOSAL_META } from '../data/proposalData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0b101b] border-t border-slate-800 text-slate-400 text-xs sm:text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-12 border-b border-slate-800/80">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Scale className="w-5 h-5" />
              </div>
              <div>
                <span className="block font-serif text-lg font-bold text-slate-100">
                  {PROPOSAL_META.officeName}
                </span>
                <span className="block text-xs text-amber-400">
                  {PROPOSAL_META.title}
                </span>
              </div>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              Transformando o atendimento jurídico com tecnologia, presença digital confiável e inteligência artificial 24 horas por dia.
            </p>
          </div>

          {/* Links e Referências */}
          <div className="space-y-3">
            <h4 className="font-semibold text-slate-200 uppercase tracking-wider text-xs">
              Links da Proposta
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#apresentacao" className="hover:text-amber-300 transition-colors">
                  Slide 1 — Apresentação Executiva
                </a>
              </li>
              <li>
                <a href="#desafio" className="hover:text-amber-300 transition-colors">
                  Slide 2 — O Desafio Atual no Atendimento
                </a>
              </li>
              <li>
                <a href="#antes-depois" className="hover:text-amber-300 transition-colors flex items-center gap-1">
                  <span>Comparativo: Antes vs. Depois</span>
                  <ExternalLink className="w-3 h-3 text-amber-400" />
                </a>
              </li>
              <li>
                <a href="#solucao-ia" className="hover:text-amber-300 transition-colors">
                  Slide 3 & 4 — A Solução + Simulação IA
                </a>
              </li>
              <li>
                <a href="#teste-whatsapp" className="hover:text-amber-300 transition-colors">
                  Testar Agente IA no WhatsApp (14 99813-8679)
                </a>
              </li>
              <li>
                <a href="#investimento" className="hover:text-amber-300 transition-colors">
                  Slide 6, 7 & 8 — Investimento & Plano Mensal
                </a>
              </li>
            </ul>
          </div>

          {/* Sites Analisados */}
          <div className="space-y-3">
            <h4 className="font-semibold text-slate-200 uppercase tracking-wider text-xs">
              Páginas de Referência
            </h4>
            <div className="space-y-2 text-xs">
              <a
                href={PROPOSAL_META.urls.antes}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-3 rounded-lg bg-slate-900/80 border border-slate-800 hover:border-red-500/30 transition-all text-slate-300"
              >
                <span className="block text-slate-500 text-[10px] uppercase font-semibold">
                  Site Antes
                </span>
                <span className="truncate block font-mono text-red-300">
                  {PROPOSAL_META.urls.antes}
                </span>
              </a>

              <a
                href={PROPOSAL_META.urls.depois}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-3 rounded-lg bg-slate-900/80 border border-slate-800 hover:border-amber-500/30 transition-all text-slate-300"
              >
                <span className="block text-amber-400 text-[10px] uppercase font-semibold">
                  Site Depois (Nova Presença)
                </span>
                <span className="truncate block font-mono text-emerald-300">
                  {PROPOSAL_META.urls.depois}
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>
            © 2026 {PROPOSAL_META.officeName} — Todos os direitos reservados. Proposta Confidencial.
          </p>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-slate-400 hover:text-amber-300 transition-colors"
          >
            <span>Voltar ao topo</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
