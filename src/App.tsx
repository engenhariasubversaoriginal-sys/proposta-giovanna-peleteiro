/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ChallengeSection } from './components/ChallengeSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { SolutionSection } from './components/SolutionSection';
import { WhatsappTestSection } from './components/WhatsappTestSection';
import { BenefitsSection } from './components/BenefitsSection';
import { InvestmentSection } from './components/InvestmentSection';
import { Footer } from './components/Footer';
import { AcceptProposalModal } from './components/AcceptProposalModal';

export default function App() {
  const [isAcceptModalOpen, setIsAcceptModalOpen] = useState<boolean>(false);

  const handleOpenAcceptModal = () => {
    setIsAcceptModalOpen(true);
  };

  const handleCloseAcceptModal = () => {
    setIsAcceptModalOpen(false);
  };

  const scrollToBeforeAfter = () => {
    const el = document.getElementById('antes-depois');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToWhatsappTest = () => {
    const el = document.getElementById('teste-whatsapp');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0b101b] text-slate-100 flex flex-col font-sans selection:bg-amber-500/30 selection:text-amber-200">
      {/* Top sticky navbar */}
      <Navbar onOpenAcceptModal={handleOpenAcceptModal} />

      {/* Main presentation stream */}
      <main className="flex-grow">
        {/* Slide 1 — Apresentação */}
        <HeroSection
          onScrollToBeforeAfter={scrollToBeforeAfter}
          onScrollToWhatsappTest={scrollToWhatsappTest}
        />

        {/* Slide 2 — O Desafio Atual */}
        <ChallengeSection />

        {/* Seção com botão clicável para Antes (Linktree) e Depois (Novo Vercel) */}
        <BeforeAfterSection />

        {/* Slide 3 e 4 — A Solução + Exemplo interativo de Atendimento */}
        <SolutionSection />

        {/* Seção com chamada pra ação para testar no WhatsApp 14 99813-8679 */}
        <WhatsappTestSection />

        {/* Slide 5 — Benefícios para o Escritório */}
        <BenefitsSection />

        {/* Slide 6, 7 e 8 — O que está incluído, Investimento Inicial e Mensalidade */}
        <InvestmentSection onOpenAcceptModal={handleOpenAcceptModal} />
      </main>

      {/* Institutional Footer */}
      <Footer />

      {/* Acceptance Modal Dialog */}
      <AcceptProposalModal
        isOpen={isAcceptModalOpen}
        onClose={handleCloseAcceptModal}
      />
    </div>
  );
}
