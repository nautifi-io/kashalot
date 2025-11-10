'use client';

import {
  Header,
  Footer,
  HeroSection,
  ProblemSolutionSection,
  CoreValueSection,
  DualEngineSection,
  InternalPredationSection,
  ExternalPredationSection,
  TechnologyStackSection,
  WalletProvider,
  useWallet,
} from '@/components';

function HomeContent() {
  const { connected, connect } = useWallet();

  return (
    <main className="min-h-screen bg-kashalot-dark text-white">
      <Header onConnectWallet={connect} walletConnected={connected} />

      <HeroSection />
      <ProblemSolutionSection />
      <CoreValueSection />
      <DualEngineSection />
      <InternalPredationSection />
      <ExternalPredationSection />
      <TechnologyStackSection />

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
