'use client';

import React from 'react';
import { Section } from './Section';
import { Shield, Users, PercentCircle, Lock, Banknote } from 'lucide-react';

export const ProjectIncentivesSection: React.FC = () => {
  return (
    <Section className="py-12 md:py-16 lg:py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 md:mb-12">
          <div className="inline-block px-3 py-1 bg-kashalot-red/10 border border-kashalot-red/20 rounded-full text-xs text-kashalot-red mb-3 md:mb-4">
            Why Projects Choose KASHALOT
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 md:mb-3 max-w-2xl">
            Trust + Capital Empowerment<br />
            Not Token Dilution
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 max-w-xl">
            Projects buy trust and community support—never receive $KSL tokens
          </p>
        </div>

        {/* What Projects Pay */}
        <div className="mb-5 md:mb-6">
          <h3 className="text-sm sm:text-base font-semibold mb-3 md:mb-4 text-gray-400">What Projects Pay</h3>
          <div className="grid md:grid-cols-2 gap-3 md:gap-4">
            <div className="p-4 sm:p-5 md:p-6 rounded-xl border border-kashalot-border bg-kashalot-gray/30 hover:border-kashalot-red/30 hover:scale-[1.02] transition-all duration-300">
              <div className="flex items-start gap-2 md:gap-3 mb-2 md:mb-3">
                <Lock className="w-6 h-6 md:w-7 md:h-7 text-kashalot-red" />
                <span className="px-2 py-0.5 bg-kashalot-red/10 border border-kashalot-red/20 rounded text-xs text-kashalot-red">
                  Integrity Cost
                </span>
              </div>
              <h4 className="text-xs sm:text-sm font-semibold mb-1 md:mb-2">TEE-Enforced Token Burn</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                Project commits value through verifiable token burn. TEE ensures the burn is real and immutable—a true integrity signal.
              </p>
            </div>

            <div className="p-4 sm:p-5 md:p-6 rounded-xl border border-kashalot-border bg-kashalot-gray/30 hover:border-kashalot-red/30 hover:scale-[1.02] transition-all duration-300">
              <div className="flex items-start gap-2 md:gap-3 mb-2 md:mb-3">
                <Banknote className="w-6 h-6 md:w-7 md:h-7 text-kashalot-red" />
                <span className="px-2 py-0.5 bg-kashalot-red/10 border border-kashalot-red/20 rounded text-xs text-kashalot-red">
                  Service Fee
                </span>
              </div>
              <h4 className="text-xs sm:text-sm font-semibold mb-1 md:mb-2">Competitive USDC/SUI Fee</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                Pay certification service fee in stablecoins (~1% of buyback). 20% funds $KSL burns, 80% sustains TEE operations.
              </p>
            </div>
          </div>
        </div>

        {/* What Projects Get - The Killer Features! */}
        <div className="mb-5 md:mb-6">
          <h3 className="text-sm sm:text-base font-semibold mb-3 md:mb-4 text-gray-400">What Projects Get — Irresistible Value</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
            <div className="p-4 sm:p-5 md:p-6 rounded-xl border border-kashalot-red/30 bg-kashalot-red/5 hover:border-kashalot-red/50 hover:scale-[1.02] transition-all duration-300 h-full">
              <div className="flex items-start gap-2 md:gap-3 mb-3 md:mb-4">
                <Shield className="w-6 h-6 md:w-8 md:h-8 text-kashalot-red" />
                <span className="px-2 py-0.5 bg-kashalot-red/20 border border-kashalot-red/30 rounded text-xs text-kashalot-red">
                  Trust Badge
                </span>
              </div>
              <h4 className="text-xs sm:text-sm font-semibold mb-1 md:mb-2">K-Cert Trust Certification</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                Receive the <span className="text-kashalot-red font-semibold">only TEE-verified burn certificate</span> in Web3. Permanent proof stored on Walrus. Instant credibility boost.
              </p>
            </div>

            <div className="p-4 sm:p-5 md:p-6 rounded-xl border border-kashalot-red/30 bg-kashalot-red/5 hover:border-kashalot-red/50 hover:scale-[1.02] transition-all duration-300 h-full">
              <div className="flex items-start gap-2 md:gap-3 mb-3 md:mb-4">
                <Users className="w-6 h-6 md:w-8 md:h-8 text-kashalot-red" />
                <span className="px-2 py-0.5 bg-kashalot-red/20 border border-kashalot-red/30 rounded text-xs text-kashalot-red">
                  Launch Support ⭐
                </span>
              </div>
              <h4 className="text-xs sm:text-sm font-semibold mb-1 md:mb-2">$KSL Community Launch Support</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                Access <span className="text-kashalot-red font-semibold">$KSL holder community</span> for liquidity. Launch program with buyback support. All settlement uses $KSL—creating immediate demand.
              </p>
            </div>

            <div className="p-4 sm:p-5 md:p-6 rounded-xl border border-kashalot-red/30 bg-kashalot-red/5 hover:border-kashalot-red/50 hover:scale-[1.02] transition-all duration-300 h-full">
              <div className="flex items-start gap-2 md:gap-3 mb-3 md:mb-4">
                <PercentCircle className="w-6 h-6 md:w-8 md:h-8 text-kashalot-red" />
                <span className="px-2 py-0.5 bg-kashalot-red/20 border border-kashalot-red/30 rounded text-xs text-kashalot-red">
                  Fee Exemption 💎
                </span>
              </div>
              <h4 className="text-xs sm:text-sm font-semibold mb-1 md:mb-2">LP Trading Fee Exemption</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                <span className="text-kashalot-red font-semibold">Zero trading fees</span> in $KSL/Project LP pairs on KASHALOT AMM. Incentivizes building $KSL as core trading pair—massive cost savings.
              </p>
            </div>
          </div>
        </div>

        {/* Zero Dilution Guarantee */}
        <div className="p-4 sm:p-5 md:p-6 rounded-xl border border-kashalot-border/30 bg-kashalot-dark/50">
          <div className="flex items-start gap-2 md:gap-3">
            <Lock className="w-5 h-5 md:w-6 md:h-6 text-kashalot-red flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs sm:text-sm font-semibold mb-1 md:mb-2">Zero Dilution Guarantee</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                Projects <span className="text-kashalot-red font-semibold">NEVER receive $KSL tokens</span>. No dilution risk for $KSL holders. Projects pay in stablecoins, earn trust and community support—not tokens.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};
