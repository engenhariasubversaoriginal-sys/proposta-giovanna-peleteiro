import React, { useState } from 'react';
import { 
  Bot, 
  Search, 
  Globe, 
  MessageSquare, 
  FileText, 
  CheckCircle2, 
  ArrowDown, 
  User, 
  RefreshCw, 
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import { SLIDE3_FLOW_STEPS } from '../data/proposalData';

export const SolutionSection: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<number>(0);

  const getStepIcon = (name: string) => {
    switch (name) {
      case 'Search':
        return <Search className="w-5 h-5 text-amber-400" />;
      case 'Globe':
        return <Globe className="w-5 h-5 text-amber-400" />;
      case 'MessageSquare':
        return <MessageSquare className="w-5 h-5 text-amber-400" />;
      case 'Bot':
        return <Bot className="w-5 h-5 text-amber-400" />;
      case 'FileText':
        return <FileText className="w-5 h-5 text-amber-400" />;
      default:
        return <CheckCircle2 className="w-5 h-5 text-amber-400" />;
    }
  };

  return (
    <section
      id="solucao-ia"
      className="py-20 md:py-28 bg-[#0b101b] border-b border-slate-800/80 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* SECTION 1: SLIDE 3 — A SOLUÇÃO */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Slide 3 — A Solução</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-slate-100">
            Site + WhatsApp Inteligente + IA
          </h2>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Como o novo ecossistema digital transforma o contato do cliente em um atendimento acolhedor, rápido e estruturado para o escritório.
          </p>
        </div>

        {/* FLUXO DE ATENDIMENTO GRID (Cliente procura no Google -> ... -> Encaminha) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {SLIDE3_FLOW_STEPS.map((step, idx) => (
            <div
              key={step.stepNumber}
              className="relative p-6 sm:p-8 rounded-2xl bg-slate-900/70 border border-slate-800 hover:border-amber-500/40 transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
                    {getStepIcon(step.iconName)}
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-800 text-amber-300/90 border border-slate-700">
                    Etapa 0{step.stepNumber}
                  </span>
                </div>

                <h3 className="font-serif text-xl font-bold text-slate-100 mb-2">
                  {step.title}
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                <span>Fase do Funil:</span>
                <span className="text-amber-400 font-semibold">{step.tag}</span>
              </div>
            </div>
          ))}
        </div>

        {/* SECTION 2: SLIDE 4 — EXEMPLO DE ATENDIMENTO */}
        <div className="max-w-4xl mx-auto rounded-3xl bg-gradient-to-b from-slate-900 to-[#0f172a] border border-amber-500/30 p-6 sm:p-10 shadow-2xl space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-800">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                SLIDE 4 — EXEMPLO PRÁTICO DE ATENDIMENTO
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-slate-100 mt-1">
                Simulação: Triagem Trabalhista Inicial
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold border border-emerald-500/30">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Atendimento em 5 Segundos</span>
            </span>
          </div>

          {/* SIMULATION CHAT MESSAGES */}
          <div className="space-y-6">
            {/* 1. Cliente Message */}
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 shrink-0">
                <User className="w-5 h-5" />
              </div>
              <div className="flex-1 bg-slate-800/90 rounded-2xl rounded-tl-sm p-5 border border-slate-700/80 space-y-1">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-semibold text-slate-200">Cliente em Potencial</span>
                  <span>WhatsApp — 21:05</span>
                </div>
                <p className="text-slate-100 text-sm sm:text-base font-medium">
                  "Boa noite. Fui demitido sem justa causa e gostaria de saber meus direitos."
                </p>
              </div>
            </div>

            {/* 2. Assistente Virtual AI Response */}
            <div className="flex items-start gap-4 justify-end">
              <div className="flex-1 max-w-2xl bg-gradient-to-br from-[#111827] via-slate-900 to-[#111827] rounded-2xl rounded-tr-sm p-6 border border-amber-500/40 shadow-xl space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse"></span>
                    <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                      Assistente Virtual — Giovanna Peleteiro Advocacia
                    </span>
                  </div>
                  <span className="text-xs text-slate-400">Resposta Imediata</span>
                </div>

                <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                  "Olá! Seja bem-vindo ao escritório da <strong>Dra. Giovanna Peleteiro</strong>.
                </p>

                <p className="text-slate-300 text-sm leading-relaxed">
                  Posso coletar algumas informações iniciais para agilizar seu atendimento?
                </p>

                {/* Question List */}
                <div className="space-y-2.5 pt-1">
                  <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-300 font-bold text-xs flex items-center justify-center shrink-0">
                      1
                    </span>
                    <span className="text-sm text-slate-200">
                      Em qual cidade ocorreu o vínculo empregatício?
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-300 font-bold text-xs flex items-center justify-center shrink-0">
                      2
                    </span>
                    <span className="text-sm text-slate-200">
                      Qual foi a data da demissão?
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-300 font-bold text-xs flex items-center justify-center shrink-0">
                      3
                    </span>
                    <span className="text-sm text-slate-200">
                      Houve registro em carteira?
                    </span>
                  </div>
                </div>

                {/* Final status banner */}
                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                  <span className="text-emerald-400 font-medium flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    Após a coleta, a conversa é encaminhada para análise da advogada.
                  </span>
                </div>
              </div>
              <div className="w-10 h-10 rounded-full bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
                <Bot className="w-5 h-5" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
