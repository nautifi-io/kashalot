'use client';

import React from 'react';
import { Section, SectionTitle } from './Section';
import { Card } from './Card';

export const ExternalPredationSection: React.FC = () => {
  const features = [
    {
      icon: (
        <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      ),
      title: 'Traditional RWA solutions face opaque asset proofs',
      description: 'and unreliable yield reporting, undermining trust'
    },
    {
      icon: (
        <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      title: 'KASHALOT employs TEE',
      description: 'to enforce end-to-end transparency and immutability in RWA investments and revenue sharing'
    },
    {
      icon: (
        <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: 'Protocol service fees from RWA operations',
      description: 'follow a 20% burn and 80% operational split, mirroring internal predation'
    },
    {
      icon: (
        <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
      title: 'This second deflationary source enhances',
      description: '$KSL$\'s value by directly linking real-world financial returns into the crypto ecosystem'
    },
    {
      icon: (
        <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'KASHALOT\'s solution tackles Web3\'s toughest challenge',
      description: 'credible, verifiable integration of real-world asset yield'
    }
  ];

  return (
    <Section className="bg-kashalot-gray/30">
      <SectionTitle centered>
        External Predation Engine:<br />
        Trusted RWA Yield Anchoring
      </SectionTitle>
      <p className="text-center text-gray-400 text-lg mb-16 max-w-3xl mx-auto">
        Leveraging TEE to restore transparency, immutability, and real-world value capture in RWA investments and fee flows.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.slice(0, 3).map((feature, index) => (
          <Card key={index}>
            <div className="w-12 h-12 text-kashalot-red mb-4">
              {feature.icon}
            </div>
            <h3 className="text-lg font-semibold mb-3">{feature.title}</h3>
            <p className="text-gray-400 text-sm">{feature.description}</p>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 max-w-4xl mx-auto">
        {features.slice(3).map((feature, index) => (
          <Card key={index}>
            <div className="w-12 h-12 text-kashalot-red mb-4">
              {feature.icon}
            </div>
            <h3 className="text-lg font-semibold mb-3">{feature.title}</h3>
            <p className="text-gray-400 text-sm">{feature.description}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
};
