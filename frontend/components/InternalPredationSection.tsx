'use client';

import React from 'react';
import { Section } from './Section';
import { Lock, Banknote, Flame, Settings, CheckCircle, Rocket, BarChart3, Target } from 'lucide-react';

export const InternalPredationSection: React.FC = () => {
  const features = [
    {
      icon: Lock,
      title: 'No Direct Token Allocation',
      description: 'Projects never receive $KSL$ tokens directly',
      badge: 'Zero Dilution'
    },
    {
      icon: Banknote,
      title: 'Competitive USDC/SUI Fees',
      description: 'Projects pay certification fees in stablecoins',
      badge: 'Fair Pricing'
    },
    {
      icon: Flame,
      title: '20% Burn Allocation',
      description: 'Fee portion fuels $KSL$ buyback and permanent burn',
      badge: 'Deflationary'
    },
    {
      icon: Settings,
      title: '80% TEE Operations',
      description: 'Remaining fees sustain node infrastructure and security',
      badge: 'Sustainable'
    },
    {
      icon: CheckCircle,
      title: 'K-Cert Trust Badge',
      description: 'Projects earn trust certification for transparency',
      badge: 'Verified'
    },
    {
      icon: Rocket,
      title: 'Liquidity Launch Support',
      description: 'Community support and zero trading fees in core pool',
      badge: 'Boosted'
    }
  ];

  return (
    <Section className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <div className="inline-block px-3 py-1 bg-kashalot-red/10 border border-kashalot-red/20 rounded-full text-xs text-kashalot-red mb-4">
            Internal Predation
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 max-w-2xl">
            Deflation Platform & Project Incentives
          </h2>
          <p className="text-sm text-gray-500 max-w-xl">
            Cost structure drives trust, deflation, and protocol alignment
          </p>
        </div>

        {/* First row: 3 cards (first takes 2 cols) */}
        <div className="grid lg:grid-cols-4 gap-4 mb-4">
          {features.slice(0, 3).map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className={index === 0 ? 'lg:col-span-2' : ''}
              >
                <div className="p-6 rounded-xl border border-kashalot-border bg-kashalot-gray/30 hover:border-kashalot-red/30 hover:scale-[1.02] transition-all duration-300 h-full">
                  <div className="flex items-start gap-3 mb-4">
                    <Icon className="w-8 h-8 text-kashalot-red" />
                    <span className="px-2 py-0.5 bg-kashalot-red/10 border border-kashalot-red/20 rounded text-xs text-kashalot-red">
                      {feature.badge}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold mb-2">{feature.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Second row: 3 cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.slice(3).map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index}>
                <div className="p-6 rounded-xl border border-kashalot-border bg-kashalot-gray/30 hover:border-kashalot-red/30 hover:scale-[1.02] transition-all duration-300 h-full">
                  <div className="flex items-start gap-3 mb-4">
                    <Icon className="w-8 h-8 text-kashalot-red" />
                    <span className="px-2 py-0.5 bg-kashalot-red/10 border border-kashalot-red/20 rounded text-xs text-kashalot-red">
                      {feature.badge}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold mb-2">{feature.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Fee Split Visualization */}
        <div className="mt-12 grid md:grid-cols-2 gap-6">
          <div className="p-6 rounded-xl border border-kashalot-red/30 bg-kashalot-red/5">
            <div className="flex items-center gap-3 mb-3">
              <BarChart3 className="w-6 h-6 text-kashalot-red" />
              <span className="px-2 py-0.5 bg-kashalot-red/20 border border-kashalot-red/30 rounded text-xs text-kashalot-red">
                Fee Split
              </span>
            </div>
            <div className="text-3xl font-bold text-kashalot-red mb-1">20:80</div>
            <p className="text-xs text-gray-500">Burn allocation vs operational costs</p>
          </div>

          <div className="p-6 rounded-xl border border-kashalot-border bg-kashalot-dark">
            <div className="flex items-center gap-3 mb-3">
              <Target className="w-6 h-6 text-kashalot-red" />
              <span className="px-2 py-0.5 bg-kashalot-red/10 border border-kashalot-red/20 rounded text-xs text-kashalot-red">
                Alignment
              </span>
            </div>
            <div className="text-3xl font-bold text-kashalot-red mb-1">100%</div>
            <p className="text-xs text-gray-500">Projects incentivized to support scarcity</p>
          </div>
        </div>
      </div>
    </Section>
  );
};
