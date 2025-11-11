'use client';

import React from 'react';
import { Section } from './Section';
import { AlertTriangle, TrendingDown } from 'lucide-react';

export const ProblemSolutionSection: React.FC = () => {
  const items = [
    {
      icon: AlertTriangle,
      type: 'problem',
      number: '01',
      title: 'False Promises Everywhere',
      description: 'Fake buybacks, unverified burns, opaque RWA claims. Projects manipulate data without consequences.',
      stats: '90% Unverified'
    },
    {
      icon: TrendingDown,
      type: 'problem',
      number: '02',
      title: 'Capital Efficiency Breakdown',
      description: 'Real value (project funds, RWA yields) cannot flow into tokens credibly. Investors lose trust, liquidity dries up.',
      stats: 'Trust Crisis'
    }
  ];

  return (
    <Section id="about" className="py-12 md:py-16 lg:py-24 relative overflow-hidden px-4 sm:px-6">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-64 h-64 sm:w-96 sm:h-96 bg-red-900/5 rounded-full blur-3xl"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="mb-8 md:mb-12">
          <div className="inline-block px-3 py-1 bg-red-900/20 border border-red-800/30 rounded-full text-xs text-red-400 mb-3 md:mb-4">
            The Trust Crisis
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 md:mb-3 max-w-2xl">
            Why Projects and<br />Investors Are Trapped
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 max-w-xl">
            Web3's broken promise economy destroys trust and capital efficiency
          </p>
        </div>

        {/* Two problem cards with enhanced design */}
        <div className="grid lg:grid-cols-3 gap-3 md:gap-4">
          {items.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.number}
                className={index === 0 ? 'lg:col-span-2' : ''}
              >
                <div className="relative p-4 sm:p-5 md:p-6 rounded-xl border border-red-900/20 bg-gradient-to-br from-red-950/20 to-kashalot-gray/30 transition-all duration-300 hover:scale-[1.02] hover:border-red-800/40 h-full overflow-hidden group">
                  {/* Glow effect on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-red-900/0 to-red-900/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>

                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-3 md:mb-4">
                      <div className="flex items-start gap-3 md:gap-4">
                        <span className="text-base sm:text-lg font-bold text-red-500/60 flex-shrink-0">
                          {item.number}
                        </span>
                        <div>
                          <div className="flex items-center gap-2 md:gap-3 mb-2 md:mb-3">
                            <Icon className="w-5 h-5 md:w-6 md:h-6 text-red-500" />
                            <h3 className="text-sm sm:text-base font-semibold">{item.title}</h3>
                          </div>
                          <p className="text-xs sm:text-sm text-gray-400 leading-relaxed mb-2 md:mb-3">
                            {item.description}
                          </p>
                          <div className="inline-block px-2 md:px-3 py-0.5 md:py-1 bg-red-900/30 border border-red-800/30 rounded text-xs text-red-400 font-semibold">
                            {item.stats}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Impact statement */}
        <div className="mt-6 md:mt-8 p-4 sm:p-5 md:p-6 rounded-xl border border-red-900/20 bg-red-950/10">
          <div className="flex items-start gap-2 md:gap-3">
            <AlertTriangle className="w-4 h-4 md:w-5 md:h-5 text-red-500 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs sm:text-sm font-semibold text-red-400 mb-1">The Result</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                Without verifiable, hardware-enforced guarantees, both projects and investors remain trapped in a cycle of broken promises and lost value.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};
