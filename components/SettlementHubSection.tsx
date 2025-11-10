'use client';

import React from 'react';
import { Section } from './Section';
import { Layers, PercentCircle, TrendingUp, Rocket, DollarSign, Network, ArrowRight } from 'lucide-react';

export const SettlementHubSection: React.FC = () => {
  return (
    <Section className="py-12 md:py-16 lg:py-24 bg-kashalot-gray/30 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 md:mb-12">
          <div className="inline-block px-3 py-1 bg-kashalot-red/10 border border-kashalot-red/20 rounded-full text-xs text-kashalot-red mb-3 md:mb-4">
            Settlement Hub
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 md:mb-3 max-w-2xl">
            $KSL: The Ecosystem Settlement Core
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 max-w-xl">
            From token to value exchange hub — the only core for all settlement in KASHALOT ecosystem
          </p>
        </div>

        {/* Strategic Positioning Banner */}
        <div className="mb-6 md:mb-8 p-4 sm:p-5 md:p-6 rounded-xl border border-kashalot-red/30 bg-kashalot-red/5">
          <div className="flex items-start gap-2 md:gap-3 mb-2 md:mb-3">
            <Layers className="w-5 h-5 md:w-6 md:h-6 text-kashalot-red flex-shrink-0" />
            <span className="px-2 py-0.5 bg-kashalot-red/20 border border-kashalot-red/30 rounded text-xs text-kashalot-red">
              Strategic Positioning
            </span>
          </div>
          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
            $KSL is the <span className="text-kashalot-red font-semibold">only core</span> for all value exchange and settlement in the KASHALOT ecosystem. Projects anchor liquidity around $KSL, creating powerful network effects.
          </p>
        </div>

        {/* LP Fee Exemption - The Killer Feature */}
        <div className="mb-5 md:mb-6">
          <h3 className="text-base sm:text-lg font-bold mb-3 md:mb-4 flex items-center gap-2">
            <PercentCircle className="w-4 h-4 md:w-5 md:h-5 text-kashalot-red" />
            LP Fee Exemption — The Killer Feature
          </h3>
          <div className="grid md:grid-cols-2 gap-3 md:gap-4">
            <div className="p-4 sm:p-5 md:p-6 rounded-xl border border-kashalot-border bg-kashalot-dark hover:border-kashalot-red/30 hover:scale-[1.02] transition-all duration-300">
              <div className="flex items-start gap-2 md:gap-3 mb-3 md:mb-4">
                <ArrowRight className="w-6 h-6 md:w-8 md:h-8 text-kashalot-red" />
                <span className="px-2 py-0.5 bg-kashalot-red/10 border border-kashalot-red/20 rounded text-xs text-kashalot-red">
                  Mechanism
                </span>
              </div>
              <h4 className="text-xs sm:text-sm font-semibold mb-1 md:mb-2">How It Works</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                K-Cert projects build <span className="text-kashalot-red font-semibold">$KSL/ProjectToken LP</span> in KASHALOT AMM and receive <span className="text-kashalot-red font-semibold">trading fee exemption</span> (or ultra-low rates).
              </p>
            </div>

            <div className="p-4 sm:p-5 md:p-6 rounded-xl border border-kashalot-red/30 bg-kashalot-red/5 hover:border-kashalot-red/50 hover:scale-[1.02] transition-all duration-300">
              <div className="flex items-start gap-2 md:gap-3 mb-3 md:mb-4">
                <TrendingUp className="w-6 h-6 md:w-8 md:h-8 text-kashalot-red" />
                <span className="px-2 py-0.5 bg-kashalot-red/20 border border-kashalot-red/30 rounded text-xs text-kashalot-red">
                  Result
                </span>
              </div>
              <h4 className="text-xs sm:text-sm font-semibold mb-1 md:mb-2">The Outcome</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                Projects <span className="text-kashalot-red font-semibold">anchor liquidity around $KSL</span>, forcing $KSL as the core settlement asset. This creates powerful <span className="text-kashalot-red font-semibold">network effects</span>.
              </p>
            </div>
          </div>
        </div>

        {/* Settlement Dominance - 3 Buy Pressure Sources */}
        <div className="mb-6 md:mb-8">
          <h3 className="text-base sm:text-lg font-bold mb-3 md:mb-4 flex items-center gap-2">
            <DollarSign className="w-4 h-4 md:w-5 md:h-5 text-kashalot-red" />
            Settlement Dominance — Continuous Buy Pressure
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
            <div className="p-4 sm:p-5 md:p-6 rounded-xl border border-kashalot-border bg-kashalot-gray/30 hover:border-kashalot-red/30 hover:scale-[1.02] transition-all duration-300 h-full">
              <div className="flex items-start gap-2 md:gap-3 mb-3 md:mb-4">
                <Rocket className="w-6 h-6 md:w-8 md:h-8 text-kashalot-red" />
                <span className="px-2 py-0.5 bg-kashalot-red/10 border border-kashalot-red/20 rounded text-xs text-kashalot-red">
                  Source 1
                </span>
              </div>
              <h4 className="text-xs sm:text-sm font-semibold mb-1 md:mb-2">Launch Support Settlement</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                All buyback support for new launches settles through $KSL, creating continuous buying pressure from project launches.
              </p>
            </div>

            <div className="p-4 sm:p-5 md:p-6 rounded-xl border border-kashalot-border bg-kashalot-gray/30 hover:border-kashalot-red/30 hover:scale-[1.02] transition-all duration-300 h-full">
              <div className="flex items-start gap-2 md:gap-3 mb-3 md:mb-4">
                <DollarSign className="w-6 h-6 md:w-8 md:h-8 text-kashalot-red" />
                <span className="px-2 py-0.5 bg-kashalot-red/10 border border-kashalot-red/20 rounded text-xs text-kashalot-red">
                  Source 2
                </span>
              </div>
              <h4 className="text-xs sm:text-sm font-semibold mb-1 md:mb-2">RWA Yield Settlement</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                RWA burn operations use $KSL as settlement, channeling traditional finance value flows directly into $KSL.
              </p>
            </div>

            <div className="p-4 sm:p-5 md:p-6 rounded-xl border border-kashalot-border bg-kashalot-gray/30 hover:border-kashalot-red/30 hover:scale-[1.02] transition-all duration-300 h-full">
              <div className="flex items-start gap-2 md:gap-3 mb-3 md:mb-4">
                <Network className="w-6 h-6 md:w-8 md:h-8 text-kashalot-red" />
                <span className="px-2 py-0.5 bg-kashalot-red/10 border border-kashalot-red/20 rounded text-xs text-kashalot-red">
                  Source 3
                </span>
              </div>
              <h4 className="text-xs sm:text-sm font-semibold mb-1 md:mb-2">Cross-Project Trading</h4>
              <p className="text-xs text-gray-500 leading-relaxed">
                All K-Cert projects interconnected via $KSL pairs. $KSL becomes the base currency for the certified ecosystem.
              </p>
            </div>
          </div>
        </div>

        {/* Network Effect Flow */}
        <div className="p-4 sm:p-5 md:p-6 rounded-xl border border-kashalot-border/30 bg-kashalot-dark/50">
          <div className="flex items-center justify-between gap-2 sm:gap-3 flex-wrap text-center">
            <div className="flex-1 min-w-[70px] sm:min-w-[80px]">
              <div className="text-xs text-gray-500 mb-1">Projects Build</div>
              <div className="text-xs font-semibold text-kashalot-red">$KSL LPs</div>
            </div>
            <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 text-kashalot-red flex-shrink-0" />
            <div className="flex-1 min-w-[70px] sm:min-w-[80px]">
              <div className="text-xs text-gray-500 mb-1">Get Fee</div>
              <div className="text-xs font-semibold text-kashalot-red">Exemption</div>
            </div>
            <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 text-kashalot-red flex-shrink-0" />
            <div className="flex-1 min-w-[70px] sm:min-w-[80px]">
              <div className="text-xs text-gray-500 mb-1">More</div>
              <div className="text-xs font-semibold text-kashalot-red">Projects</div>
            </div>
            <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 text-kashalot-red flex-shrink-0" />
            <div className="flex-1 min-w-[70px] sm:min-w-[80px]">
              <div className="text-xs text-gray-500 mb-1">Network</div>
              <div className="text-xs font-semibold text-kashalot-red">Effect</div>
            </div>
            <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 text-kashalot-red flex-shrink-0" />
            <div className="flex-1 min-w-[70px] sm:min-w-[80px]">
              <div className="text-xs text-gray-500 mb-1">$KSL Demand</div>
              <div className="text-xs font-semibold text-kashalot-red">↑</div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};
