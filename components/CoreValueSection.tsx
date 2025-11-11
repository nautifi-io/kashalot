'use client';

import React from 'react';
import { Section } from './Section';
import { Shield, DollarSign, Gem, Flame, Zap } from 'lucide-react';

export const CoreValueSection: React.FC = () => {
  const pillars = [
    {
      icon: Shield,
      title: 'TEE-Enforced Trust',
      description: 'Hardware-backed certification ensures immutable and transparent protocol actions',
      badge: 'Absolute Trust'
    },
    {
      icon: DollarSign,
      title: 'Cash Flow Engine',
      description: '20% fees + RWA yields fuel continuous buyback and burn',
      badge: 'Deflation'
    },
    {
      icon: Gem,
      title: 'Extreme Scarcity',
      description: '10M optimized supply—balanced liquidity and scarcity',
      badge: 'Rarity'
    },
    {
      icon: Flame,
      title: 'Zero Net Minting',
      description: 'Fully deflationary token captures all value inflows',
      badge: 'Burn Only'
    },
    {
      icon: Zap,
      title: 'Sustained Demand',
      description: 'Continuous buyback mechanism strengthens token value',
      badge: 'Buying Pressure'
    }
  ];

  return (
    <Section id="features" className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <div className="inline-block px-3 py-1 bg-kashalot-red/10 border border-kashalot-red/20 rounded-full text-xs text-kashalot-red mb-4">
            Core Value
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 max-w-2xl">
            Trust, Cash Flow, Scarcity
          </h2>
          <p className="text-sm text-gray-500 max-w-xl">
            Three pillars powering immutable trust and extreme token rarity
          </p>
        </div>

        {/* 第一行: 2个卡片,第1个占2格 */}
        <div className="grid lg:grid-cols-3 gap-4 mb-4">
          {pillars.slice(0, 2).map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <div key={index} className={index === 0 ? 'lg:col-span-2' : ''}>
                <div className="p-6 rounded-xl border border-kashalot-border bg-kashalot-gray/30 hover:border-kashalot-red/30 hover:scale-[1.02] transition-all duration-300 h-full">
                  <div className="flex items-start gap-4 mb-4">
                    <Icon className="w-8 h-8 text-kashalot-red" />
                    <span className="px-2 py-0.5 bg-kashalot-red/10 border border-kashalot-red/20 rounded text-xs text-kashalot-red">
                      {pillar.badge}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold mb-2">{pillar.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{pillar.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* 第二行: 3个卡片 */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {pillars.slice(2).map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <div key={index}>
                <div className="p-6 rounded-xl border border-kashalot-border bg-kashalot-gray/30 hover:border-kashalot-red/30 hover:scale-[1.02] transition-all duration-300 h-full">
                  <div className="flex items-start gap-4 mb-4">
                    <Icon className="w-8 h-8 text-kashalot-red" />
                    <span className="px-2 py-0.5 bg-kashalot-red/10 border border-kashalot-red/20 rounded text-xs text-kashalot-red">
                      {pillar.badge}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold mb-2">{pillar.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{pillar.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
};
