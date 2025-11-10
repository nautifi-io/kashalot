'use client';

import React from 'react';
import { Section } from './Section';
import { XCircle, Shield, Flame, Globe, CheckCircle, Briefcase, Lock, DollarSign, Building2 } from 'lucide-react';

export const ExternalPredationSection: React.FC = () => {
  const features = [
    {
      icon: XCircle,
      title: 'Opaque Asset Proofs',
      description: 'Traditional RWA faces unreliable yield reporting',
      badge: 'Problem'
    },
    {
      icon: Shield,
      title: 'TEE-Enforced Transparency',
      description: 'End-to-end transparency and immutability in RWA investments',
      badge: 'Solution'
    },
    {
      icon: Flame,
      title: '20% Burn Protocol',
      description: 'RWA fees follow same 20:80 split as internal predation',
      badge: 'Deflationary'
    },
    {
      icon: Globe,
      title: 'Real-World Value Link',
      description: 'Traditional finance yields flow into crypto ecosystem',
      badge: 'Bridging'
    },
    {
      icon: CheckCircle,
      title: 'Credible Integration',
      description: 'Tackles Web3\'s toughest challenge—verifiable RWA yield',
      badge: 'Verified'
    }
  ];

  return (
    <Section className="py-16 md:py-24 bg-kashalot-gray/30">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <div className="inline-block px-3 py-1 bg-kashalot-red/10 border border-kashalot-red/20 rounded-full text-xs text-kashalot-red mb-4">
            External Predation
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 max-w-2xl">
            Trusted RWA Yield Anchoring
          </h2>
          <p className="text-sm text-gray-500 max-w-xl">
            TEE restores transparency and real-world value capture in RWA investments
          </p>
        </div>

        {/* First row: 2 cards (first takes 2 cols) */}
        <div className="grid lg:grid-cols-3 gap-4 mb-4">
          {features.slice(0, 2).map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className={index === 0 ? 'lg:col-span-2' : ''}
              >
                <div className={`
                  p-6 rounded-xl border transition-all duration-300 hover:scale-[1.02] h-full
                  ${feature.badge === 'Problem'
                    ? 'border-kashalot-border/50 bg-kashalot-dark/50'
                    : 'border-kashalot-border bg-kashalot-dark hover:border-kashalot-red/30'
                  }
                `}>
                  <div className="flex items-start gap-3 mb-4">
                    <Icon className={`w-8 h-8 ${feature.badge === 'Problem' ? 'text-gray-500' : 'text-kashalot-red'}`} />
                    <span className={`
                      px-2 py-0.5 border rounded text-xs
                      ${feature.badge === 'Problem'
                        ? 'bg-gray-500/10 border-gray-500/20 text-gray-500'
                        : 'bg-kashalot-red/10 border-kashalot-red/20 text-kashalot-red'
                      }
                    `}>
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
          {features.slice(2).map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index}>
                <div className={`
                  p-6 rounded-xl border transition-all duration-300 hover:scale-[1.02] h-full
                  ${feature.badge === 'Problem'
                    ? 'border-kashalot-border/50 bg-kashalot-dark/50'
                    : 'border-kashalot-border bg-kashalot-dark hover:border-kashalot-red/30'
                  }
                `}>
                  <div className="flex items-start gap-3 mb-4">
                    <Icon className={`w-8 h-8 ${feature.badge === 'Problem' ? 'text-gray-500' : 'text-kashalot-red'}`} />
                    <span className={`
                      px-2 py-0.5 border rounded text-xs
                      ${feature.badge === 'Problem'
                        ? 'bg-gray-500/10 border-gray-500/20 text-gray-500'
                        : 'bg-kashalot-red/10 border-kashalot-red/20 text-kashalot-red'
                      }
                    `}>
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

        {/* RWA Flow */}
        <div className="mt-12 p-6 rounded-xl border border-kashalot-red/30 bg-kashalot-red/5">
          <div className="flex items-center gap-3 mb-4">
            <Briefcase className="w-6 h-6 text-kashalot-red" />
            <span className="px-2 py-0.5 bg-kashalot-red/20 border border-kashalot-red/30 rounded text-xs text-kashalot-red">
              RWA Flow
            </span>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <Building2 className="w-5 h-5 text-gray-500 mx-auto mb-1" />
              <div className="text-xs text-gray-500">TradFi Assets</div>
            </div>
            <div className="text-center">
              <Lock className="w-5 h-5 text-gray-500 mx-auto mb-1" />
              <div className="text-xs text-gray-500">TEE Secured</div>
            </div>
            <div className="text-center">
              <DollarSign className="w-5 h-5 text-gray-500 mx-auto mb-1" />
              <div className="text-xs text-gray-500">Yield Generated</div>
            </div>
            <div className="text-center">
              <Flame className="w-5 h-5 text-gray-500 mx-auto mb-1" />
              <div className="text-xs text-gray-500">$KSL$ Burned</div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};
