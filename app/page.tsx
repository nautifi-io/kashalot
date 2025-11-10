'use client';

import {
  Header,
  Footer,
  HeroSection,
  ProblemSolutionSection,
  SolutionSection,
  CoreValueSection,
  DualEngineSection,
  ProjectIncentivesSection,
  SettlementHubSection,
  ExternalPredationSection,
  TechnologyStackSection,
  TokenomicsSection,
  CTASection,
  WalletProvider,
  useWallet,
} from '@/components';

function HomeContent() {
  const { connected, connect } = useWallet();

  return (
    <main className="min-h-screen bg-kashalot-dark text-white">
      <Header onConnectWallet={connect} walletConnected={connected} />

      {/* 1. Hero - Deep Value. Absolute Scarcity. */}
      <HeroSection />

      {/* 2. Problem - Trust Crisis */}
      <ProblemSolutionSection />

      {/* 3. Solution - The Predator Solution */}
      <SolutionSection />

      {/* 4. Core Value - 3 Pillars */}
      <CoreValueSection />

      {/* 5. Dual Engine - Internal + External Predation */}
      <DualEngineSection />

      {/* 6. Project Incentives - Why Projects Choose Us */}
      <ProjectIncentivesSection />

      {/* 7. Settlement Hub - $KSL Core (MOST IMPORTANT!) */}
      <SettlementHubSection />

      {/* 8. External Predation - RWA */}
      <ExternalPredationSection />

      {/* 9. Technology Stack */}
      <TechnologyStackSection />

      {/* 10. Tokenomics - Holder Returns */}
      <TokenomicsSection />

      {/* 11. CTA */}
      <CTASection />

      <Footer />
    </main>
  );
}

export default function Home() {
  return (
    <WalletProvider>
      <HomeContent />
    </WalletProvider>
  );
}
