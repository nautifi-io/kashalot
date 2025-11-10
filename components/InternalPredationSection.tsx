'use client';

import React from 'react';
import { Section, SectionTitle } from './Section';
import { Card } from './Card';

export const InternalPredationSection: React.FC = () => {
  const features = [
    {
      image: '🔥',
      title: 'Projects never receive $KSL$ tokens directly',
      description: 'trust and capital empowerment arise from TEE-enforced buyback and burn commitments'
    },
    {
      image: '💰',
      title: 'Projects pay competitive USDC/SUI certification fees',
      description: '20% of fees funnel into $KSL$ token repurchases and burns to guarantee deflation'
    },
    {
      image: '📊',
      title: 'Remaining 80% of fees sustain TEE node operations',
      description: 'ensuring trust and platform security'
    },
    {
      image: '💎',
      title: 'Projects gain K-Cert trust',
      description: 'liquidity launch support from the $KSL$ community, and exemption from trading fees in $KSL$ core AMM pool'
    },
    {
      image: '🚀',
      title: 'This aligned framework incentivizes projects',
      description: 'to support token scarcity and enhance $KSL$ liquidity dynamics'
    }
  ];

  return (
    <Section>
      <SectionTitle centered>
        Internal Predation Engine:<br />
        Deflation Platform & Project Incentives
      </SectionTitle>
      <p className="text-center text-gray-400 text-lg mb-16 max-w-3xl mx-auto">
        How cost structure drives trust, deflation, and protocol alignment
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {features.map((feature, index) => (
          <Card key={index} className="text-center">
            <div className="text-5xl mb-4">{feature.image}</div>
            <h3 className="font-semibold mb-3 text-base">{feature.title}</h3>
            <p className="text-gray-400 text-sm">{feature.description}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
};
