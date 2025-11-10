'use client';

import React from 'react';
import { Section, SectionTitle } from './Section';
import { Card } from './Card';

export const TechnologyStackSection: React.FC = () => {
  const technologies = [
    {
      title: 'Nautilus TEE Enclave',
      icon: (
        <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
        </svg>
      ),
      points: [
        'Based on AWS Nitro technology enforcing buybacks, 20:80 fee splits, and token burns',
        'Hardware isolation prevents tampering from any entity, ensuring execution integrity'
      ]
    },
    {
      title: 'Walrus Protocol',
      icon: (
        <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      points: [
        'Stores TEE-generated "forced burn proofs" and K-Cert states permanently on-chain',
        'Ensures destruction proofs are immutable and fully auditable by all participants'
      ]
    },
    {
      title: 'Sui Network with Move Language',
      icon: (
        <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      points: [
        'Employs object-oriented Move programming paradigm for high-performance TEE validation',
        'Delivers cost-efficient validation and settlement, optimizing protocol scalability and security'
      ]
    }
  ];

  return (
    <Section id="technology">
      <SectionTitle centered>
        Core Technology Stack:<br />
        Immutable Trust Engine
      </SectionTitle>
      <p className="text-center text-gray-400 text-lg mb-16 max-w-3xl mx-auto">
        Three layers enforce secure, transparent, and scalable token trust
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {technologies.map((tech, index) => (
          <Card key={index}>
            <div className="w-16 h-16 text-kashalot-red mb-6">
              {tech.icon}
            </div>
            <h3 className="text-2xl font-bold mb-6">{tech.title}</h3>
            <ul className="space-y-4">
              {tech.points.map((point, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-kashalot-red mt-1.5">•</span>
                  <span className="text-gray-400 text-sm">{point}</span>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>

      {/* Additional Info Section */}
      <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="bg-kashalot-red/5 border-kashalot-red/20">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <svg className="w-6 h-6 text-kashalot-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            Hardware-Backed Security
          </h3>
          <p className="text-gray-400">
            Our TEE implementation runs in AWS Nitro Enclaves, providing cryptographic attestation that no one—not even the protocol team—can tamper with burn operations or fee distributions.
          </p>
        </Card>

        <Card className="bg-kashalot-red/5 border-kashalot-red/20">
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <svg className="w-6 h-6 text-kashalot-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
            Transparent & Auditable
          </h3>
          <p className="text-gray-400">
            Every burn event and fee distribution is permanently recorded on-chain through Walrus Protocol, creating an immutable audit trail that anyone can verify.
          </p>
        </Card>
      </div>
    </Section>
  );
};
