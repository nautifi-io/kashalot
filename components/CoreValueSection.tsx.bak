'use client';

import React from 'react';
import { Section, SectionTitle } from './Section';
import { Card } from './Card';

export const CoreValueSection: React.FC = () => {
  const pillars = [
    {
      number: '1',
      icon: (
        <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      title: 'Absolute Trust via TEE-Enforced Certification',
      points: [
        'K-Cert certification ensures all buyback, burn, and RWA bridging operations are immutable and transparent',
        'Trusted Execution Environment (TEE) on Sui technology guarantees verifiable and tamper-proof protocol actions'
      ]
    },
    {
      number: '2',
      icon: (
        <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'Cash Flow Engine Driving Deflation',
      points: [
        '20% of all service fees plus RWA yields are allocated to repurchasing and burning $KSL$, sustaining buying pressure',
        'Continuous buyback mechanism strengthens token value through persistent demand and deflationary pressure'
      ]
    },
    {
      number: '3',
      icon: (
        <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      ),
      title: 'Extreme Scarcity with Capped Supply',
      points: [
        'Total $KSL$ supply capped at 1 million, roughly 1/21 of Bitcoin\'s supply',
        'Scarcity makes $KSL$ one of the rarest Web3 tokens, amplifying potential value from sustained deflation'
      ]
    }
  ];

  return (
    <Section id="features">
      <SectionTitle centered>
        Core Value Proposition:<br />
        Trust, Cash Flow, and Scarcity
      </SectionTitle>
      <p className="text-center text-gray-400 text-lg mb-16 max-w-3xl mx-auto">
        KASHALOT's foundation built on immutable trust, continuous buyback, and extreme token rarity
      </p>

      <div className="space-y-8">
        {pillars.map((pillar) => (
          <Card key={pillar.number} className="overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Icon and Number */}
              <div className="lg:col-span-2 flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-kashalot-dark rounded-lg flex items-center justify-center">
                  <span className="text-xl font-bold text-kashalot-red">{pillar.number}</span>
                </div>
                <div className="w-12 h-12 text-kashalot-red flex-shrink-0">
                  {pillar.icon}
                </div>
              </div>

              {/* Content */}
              <div className="lg:col-span-10">
                <h3 className="text-2xl font-bold mb-4">{pillar.title}</h3>
                <ul className="space-y-3">
                  {pillar.points.map((point, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-kashalot-red mt-1.5">•</span>
                      <span className="text-gray-400">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
};
