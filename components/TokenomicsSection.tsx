'use client';

import React from 'react';
import { Section } from './Section';
import { TrendingUp, Vote, Gift, Flame } from 'lucide-react';

export const TokenomicsSection: React.FC = () => {
  return (
    <Section id="tokenomics" className="py-12 md:py-16 lg:py-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 md:mb-12">
          <div className="inline-block px-3 py-1 bg-kashalot-red/10 border border-kashalot-red/20 rounded-full text-xs text-kashalot-red mb-3 md:mb-4">
            Tokenomics
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 md:mb-3 max-w-2xl">
            $KSL Holder Returns
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 max-w-xl">
            Triple value capture from scarcity, governance, and ecosystem growth
          </p>
        </div>

        {/* Three value capture cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4 mb-6 md:mb-8">
          <div className="p-4 sm:p-5 md:p-6 rounded-xl border border-kashalot-border bg-kashalot-gray/30 hover:border-kashalot-red/30 hover:scale-[1.02] transition-all duration-300 h-full">
            <div className="flex items-start gap-2 md:gap-3 mb-3 md:mb-4">
              <TrendingUp className="w-6 h-6 md:w-8 md:h-8 text-kashalot-red" />
              <span className="px-2 py-0.5 bg-kashalot-red/10 border border-kashalot-red/20 rounded text-xs text-kashalot-red">
                Appreciation
              </span>
            </div>
            <h3 className="text-sm sm:text-base font-semibold mb-1 md:mb-2">Asset Appreciation</h3>
            <p className="text-xs text-gray-500 leading-relaxed mb-3 md:mb-4">
              10M optimized supply (about 10/21 of Bitcoin) combined with forced 20% burn from all protocol fees keeps deflationary pressure intact while expanding liquidity.
            </p>
            <div className="flex items-center gap-2">
              <Flame className="w-4 h-4 text-kashalot-red" />
              <span className="text-xs text-kashalot-red font-semibold">Continuous Burn Pressure</span>
            </div>
          </div>

          <div className="p-4 sm:p-5 md:p-6 rounded-xl border border-kashalot-border bg-kashalot-gray/30 hover:border-kashalot-red/30 hover:scale-[1.02] transition-all duration-300 h-full">
            <div className="flex items-start gap-2 md:gap-3 mb-3 md:mb-4">
              <Vote className="w-6 h-6 md:w-8 md:h-8 text-kashalot-red" />
              <span className="px-2 py-0.5 bg-kashalot-red/10 border border-kashalot-red/20 rounded text-xs text-kashalot-red">
                Governance
              </span>
            </div>
            <h3 className="text-sm sm:text-base font-semibold mb-1 md:mb-2">Governance Rights</h3>
            <p className="text-xs text-gray-500 leading-relaxed mb-3 md:mb-4">
              Vote on protocol parameters including certification fee rates, launch program criteria, and ecosystem development priorities.
            </p>
            <div className="flex items-center gap-2">
              <Vote className="w-4 h-4 text-kashalot-red" />
              <span className="text-xs text-kashalot-red font-semibold">Shape Protocol Future</span>
            </div>
          </div>

          <div className="p-4 sm:p-5 md:p-6 rounded-xl border border-kashalot-border bg-kashalot-gray/30 hover:border-kashalot-red/30 hover:scale-[1.02] transition-all duration-300 h-full">
            <div className="flex items-start gap-2 md:gap-3 mb-3 md:mb-4">
              <Gift className="w-6 h-6 md:w-8 md:h-8 text-kashalot-red" />
              <span className="px-2 py-0.5 bg-kashalot-red/10 border border-kashalot-red/20 rounded text-xs text-kashalot-red">
                Airdrops
              </span>
            </div>
            <h3 className="text-sm sm:text-base font-semibold mb-1 md:mb-2">Ecosystem Airdrops</h3>
            <p className="text-xs text-gray-500 leading-relaxed mb-3 md:mb-4">
              Receive token drops from K-Cert project launches, early access to certified projects, and exclusive community member perks.
            </p>
            <div className="flex items-center gap-2">
              <Gift className="w-4 h-4 text-kashalot-red" />
              <span className="text-xs text-kashalot-red font-semibold">Early Access Benefits</span>
            </div>
          </div>
        </div>

        {/* Key Tokenomics Data */}
        <div className="grid md:grid-cols-3 gap-3 md:gap-4">
          <div className="p-4 sm:p-5 md:p-6 rounded-xl border border-kashalot-red/30 bg-kashalot-red/5">
            <div className="text-xs text-gray-500 mb-1">Total Supply</div>
            <div className="text-2xl sm:text-3xl font-bold text-kashalot-red mb-1 md:mb-2">10,000,000</div>
            <div className="text-xs text-gray-500">Fixed Forever (Zero Net Minting)</div>
          </div>

          <div className="p-4 sm:p-5 md:p-6 rounded-xl border border-kashalot-red/30 bg-kashalot-red/5">
            <div className="text-xs text-gray-500 mb-1">Burn Rate</div>
            <div className="text-2xl sm:text-3xl font-bold text-kashalot-red mb-1 md:mb-2">20%</div>
            <div className="text-xs text-gray-500">Of all protocol revenue → Perpetual burn</div>
          </div>

          <div className="p-4 sm:p-5 md:p-6 rounded-xl border border-kashalot-red/30 bg-kashalot-red/5">
            <div className="text-xs text-gray-500 mb-1">Scarcity Ratio</div>
            <div className="text-2xl sm:text-3xl font-bold text-kashalot-red mb-1 md:mb-2">10/21</div>
            <div className="text-xs text-gray-500">Of Bitcoin supply (21M BTC)</div>
          </div>
        </div>
      </div>
    </Section>
  );
};
