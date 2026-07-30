import React from 'react';
import { 
  MessageSquare, 
  Bot, 
  Mic, 
  CheckCircle2, 
  Sparkles, 
  Info, 
  ExternalLink,
  ShieldCheck,
  Send
} from 'lucide-react';
import { PROPOSAL_META } from '../data/proposalData';

export const WhatsappTestSection: React.FC = () => {
  const whatsappUrl = `https://wa.me/${PROPOSAL_META.whatsappTestNumber}?text=Ol%C3%A1!%20Gostaria%20de%20testar%20o%20Assistente%20de%20IA%20do%20escrit%C3%B3rio%20Dra.%20Giovanna%20Peleteiro.`;

  return (
    <section
      id="teste-whatsapp"
      className="py-20 md:py-28 bg-[#0f172a] border-b border-slate-800/80 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
            <Bot className="w-3.5 h-3.5" />
            <span>Demonstração Interativa — Inteligência Artificial</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-slate-100">
            Teste o Agente de IA no WhatsApp
          </h2>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Experimente em tempo real a receptividade da tecnologia que fará a triagem de admissão dos clientes do escritório.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* LEFT COLUMN: Professional Notice & Action */}
          <div className="lg:col-span-6 space-y-6">
            {/* Professional Disclaimer Box */}
            <div className="p-6 sm:p-8 rounded-2xl bg-[#0b101b] border border-amber-500/30 shadow-xl space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                  <Info className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-lg sm:text-xl font-bold text-slate-100">
                    Aviso Profissional sobre o Ambiente de Testes
                  </h3>
                  <span className="text-xs text-amber-400 font-semibold uppercase tracking-wider">
                    Fase de Demonstração Tecnológica
                  </span>
                </div>
              </div>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Informamos que, nesta demonstração, <strong className="text-amber-200">o robô ainda não está configurado com as diretrizes específicas</strong> do escritório da Dra. Giovanna Peleteiro, atuando em modo de teste geral.
              </p>

              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2 text-sm text-slate-300">
                <div className="flex items-start gap-2.5">
                  <Mic className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>Compreensão Multimodal:</strong> O agente já consegue entender e transcrever <strong>áudios de voz e mensagens de texto</strong> enviadas pelo WhatsApp instantaneamente.
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>Após a Configuração Definitiva:</strong> O robô dará <strong>informações muito mais específicas do cliente</strong>, coletando dados da causa jurídica com terminologia apropriada e respeitando o Código de Ética.
                  </span>
                </div>
              </div>
            </div>

            {/* Direct Test Button */}
            <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-emerald-500/10 via-slate-900 to-slate-900 border border-emerald-500/30 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                    CANAL DE TESTE DIRETO
                  </p>
                  <p className="text-xl sm:text-2xl font-bold font-serif text-slate-100">
                    {PROPOSAL_META.whatsappFormatted}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  Online agora
                </span>
              </div>

              <p className="text-slate-300 text-sm">
                Clica no botão abaixo para iniciar uma conversa de teste diretamente do seu celular ou WhatsApp Web:
              </p>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 px-6 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-base transition-all flex items-center justify-center gap-2.5 shadow-lg shadow-emerald-500/20 transform hover:-translate-y-0.5"
              >
                <MessageSquare className="w-5 h-5" />
                <span>Testar o Agente de IA no WhatsApp</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <p className="text-center text-xs text-slate-400">
                Envie um áudio ou uma mensagem de texto e veja a velocidade de interpretação.
              </p>
            </div>
          </div>

          {/* RIGHT COLUMN: WhatsApp Interactive Preview Card */}
          <div className="lg:col-span-6">
            <div className="max-w-md mx-auto rounded-3xl overflow-hidden border border-slate-800 bg-[#0b101b] shadow-2xl">
              {/* WhatsApp UI Top Bar */}
              <div className="bg-[#075e54] px-4 py-3.5 flex items-center justify-between text-slate-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-700 border border-emerald-400/40 flex items-center justify-center font-serif font-bold text-sm">
                    IA
                  </div>
                  <div>
                    <p className="font-semibold text-sm">IA Giovanna Peleteiro (Demo)</p>
                    <p className="text-[11px] text-emerald-200">Online 24h • Entende áudios e textos</p>
                  </div>
                </div>
                <span className="text-xs bg-black/20 px-2.5 py-1 rounded-full text-emerald-100 font-medium">
                  Modo Teste
                </span>
              </div>

              {/* Chat Simulation Area */}
              <div className="p-4 sm:p-6 space-y-4 bg-[#0b141a] min-h-[360px] flex flex-col justify-end text-sm">
                {/* User Message (Audio demonstration) */}
                <div className="flex justify-end">
                  <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-[#005c4b] p-3 text-slate-100 shadow-md space-y-1.5">
                    <div className="flex items-center gap-2 text-xs text-emerald-200">
                      <Mic className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
                      <span>Mensagem de voz (0:18)</span>
                    </div>
                    <p className="text-xs text-slate-200 italic">
                      "Olá, gostaria de agendar um atendimento na advocacia e saber como funciona..."
                    </p>
                    <p className="text-[10px] text-emerald-200/80 text-right">20:14</p>
                  </div>
                </div>

                {/* Assistant Message */}
                <div className="flex justify-start">
                  <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-[#202c33] p-3.5 text-slate-100 shadow-md space-y-2">
                    <div className="flex items-center justify-between border-b border-slate-700/60 pb-1.5">
                      <span className="text-xs font-semibold text-amber-400">Assistente Virtual IA</span>
                      <span className="text-[10px] text-slate-400">Resposta em 3s</span>
                    </div>
                    <p className="text-xs sm:text-sm leading-relaxed text-slate-200">
                      Olá! Seja bem-vindo ao ambiente de atendimento do escritório da <strong>Dra. Giovanna Peleteiro</strong>.
                    </p>
                    <p className="text-xs text-slate-300">
                      Ouvi seu áudio! Posso coletar algumas informações iniciais para a advogada analisar o seu caso?
                    </p>
                    <div className="p-2 rounded bg-[#111b21] border border-slate-700/80 text-xs text-amber-300">
                      ✨ Nota: Após configuração definitiva, o robô fará as perguntas específicas da área (Trabalhista, Família ou Cível).
                    </div>
                    <p className="text-[10px] text-slate-400 text-right">20:14</p>
                  </div>
                </div>
              </div>

              {/* Chat Input Footer simulation */}
              <div className="bg-[#202c33] px-4 py-3 flex items-center gap-3 border-t border-slate-800">
                <div className="flex-1 bg-[#2a3942] rounded-full px-4 py-2 text-xs text-slate-400 flex items-center justify-between">
                  <span>Envie uma mensagem no WhatsApp...</span>
                  <Mic className="w-4 h-4 text-slate-400" />
                </div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-[#00a884] hover:bg-[#008f6f] flex items-center justify-center text-slate-950 transition-colors"
                >
                  <Send className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
