import React from 'react';
import { Scale, CheckCircle2, FileText, ArrowRight } from 'lucide-react';
import { PROPOSAL_META } from '../data/proposalData';

interface NavbarProps {
  onOpenAcceptModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAcceptModal }) => {
  return (
    <header className="sticky top-0 z-40 bg-[#0b101b]/90 backdrop-blur-md border-b border-slate-800/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Legal Logo */}
          <a
            href="#apresentacao"
            className="flex items-center gap-3.5 group focus:outline-none"
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500/20 to-amber-700/20 border border-amber-500/30 flex items-center justify-center text-amber-400 group-hover:border-amber-400/60 transition-all">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <span className="block font-serif text-lg font-semibold tracking-wide text-slate-100 group-hover:text-amber-200 transition-colors">
                {PROPOSAL_META.officeName}
              </span>
              <span className="block text-xs text-amber-400/80 font-medium tracking-wider uppercase">
                Proposta Comercial Nº 2026/07
              </span>
            </div>
          </a>

          {/* Navigation links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-300">
            <a
              href="#apresentacao"
              className="hover:text-amber-300 transition-colors py-2"
            >
              Apresentação
            </a>
            <a
              href="#desafio"
              className="hover:text-amber-300 transition-colors py-2"
            >
              O Desafio
            </a>
            <a
              href="#antes-depois"
              className="hover:text-amber-300 transition-colors py-2 font-semibold text-amber-300/90 flex items-center gap-1.5"
            >
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
              Antes vs. Depois
            </a>
            <a
              href="#solucao-ia"
              className="hover:text-amber-300 transition-colors py-2"
            >
              Solução & IA
            </a>
            <a
              href="#teste-whatsapp"
              className="hover:text-amber-300 transition-colors py-2"
            >
              Testar no WhatsApp
            </a>
            <a
              href="#investimento"
              className="hover:text-amber-300 transition-colors py-2"
            >
              Investimento
            </a>
          </nav>

          {/* Action Button */}
          <div className="flex items-center gap-3">
            <a
              href="#investimento"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-slate-300 bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 hover:border-slate-600 transition-all"
            >
              <FileText className="w-4 h-4 text-amber-400" />
              <span>Resumo</span>
            </a>

            <a
              href="https://wa.me/5514999062928?text=Ol%C3%A1!%20Aprovo%20a%20proposta%20comercial%20de%20Presen%C3%A7a%20Digital%20Inteligente%20da%20Dra.%20Giovanna%20Peleteiro."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-slate-900 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:from-amber-300 hover:to-amber-400 shadow-md shadow-amber-500/20 hover:shadow-amber-500/30 transition-all transform active:scale-95"
            >
              <CheckCircle2 className="w-4 h-4 text-slate-900" />
              <span>Aprovar Proposta</span>
              <ArrowRight className="w-4 h-4 hidden md:inline" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};
