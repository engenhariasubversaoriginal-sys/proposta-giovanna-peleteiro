import React, { useState } from 'react';
import { 
  X, 
  CheckCircle2, 
  FileText, 
  Scale, 
  ShieldCheck, 
  ArrowRight,
  Sparkles,
  User,
  Mail,
  Phone
} from 'lucide-react';
import { PROPOSAL_META, INVESTMENT_SUMMARY } from '../data/proposalData';

interface AcceptProposalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AcceptProposalModal: React.FC<AcceptProposalModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [name, setName] = useState('Dra. Giovanna Peleteiro');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const resetAndClose = () => {
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-lg rounded-3xl bg-[#0f172a] border border-amber-500/40 shadow-2xl overflow-hidden text-slate-100">
        {/* Header bar */}
        <div className="px-6 py-5 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-slate-100">
                Aprovação da Proposta
              </h3>
              <p className="text-xs text-amber-400">
                {PROPOSAL_META.officeName} • {PROPOSAL_META.code}
              </p>
            </div>
          </div>
          <button
            onClick={resetAndClose}
            aria-label="Fechar janela modal de aprovação"
            className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:text-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal body */}
        <div className="p-6 sm:p-8 space-y-6">
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-400">
                  <span>Resumo do Investimento</span>
                  <span className="text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Condições Aprovadas
                  </span>
                </div>
                <div className="flex justify-between items-baseline text-sm pt-1">
                  <span className="text-slate-300">Implantação Digital & IA (Único):</span>
                  <span className="font-bold text-amber-400 text-base">
                    {INVESTMENT_SUMMARY.initial.valueFormatted}
                  </span>
                </div>
                <div className="flex justify-between items-baseline text-sm">
                  <span className="text-slate-300">Plano Mensal (Manutenção & IA):</span>
                  <span className="font-bold text-emerald-400 text-base">
                    {INVESTMENT_SUMMARY.monthly.valueFormatted}
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">
                    Responsável Legal pela Aprovação
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:border-amber-400 transition-colors"
                      placeholder="Nome completo da advogada ou responsável"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">
                    E-mail Profissional para Contrato e Cronograma
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:border-amber-400 transition-colors"
                      placeholder="contato@giovannapeleteiro.adv.br"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">
                    WhatsApp para Início de Implantação
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:border-amber-400 transition-colors"
                      placeholder="(14) 99813-8679"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-bold text-base transition-all flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Confirmar Aceite e Iniciar Implantação</span>
                </button>
              </div>
            </form>
          ) : (
            <div className="text-center py-6 space-y-6">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <h4 className="font-serif text-2xl font-bold text-slate-100">
                  Proposta Aprovada com Sucesso!
                </h4>
                <p className="text-slate-300 text-sm max-w-sm mx-auto">
                  Agradecemos a confiança, <strong>{name}</strong>! O cronograma de implantação do novo site e do Agente de IA foi inicializado.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-left text-xs text-slate-300 space-y-1.5">
                <p className="font-semibold text-amber-300">Próximos passos programados:</p>
                <p>1. Envio do contrato e briefing para o e-mail cadastrado.</p>
                <p>2. Configuração personalizada do Agente de IA para WhatsApp.</p>
                <p>3. Publicação do domínio definitivo do escritório.</p>
              </div>

              <button
                onClick={resetAndClose}
                className="w-full py-3.5 px-6 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 font-semibold text-sm transition-all"
              >
                Voltar para a Apresentação
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
