'use client';

import React from 'react';
import { Section } from './Section';
import { LockKeyhole, Waves, Zap, Shield, BarChart3, CheckCircle } from 'lucide-react';

export const TechnologyStackSection: React.FC = () => {
  const technologies = [
    {
      icon: LockKeyhole,
      title: 'Nautilus TEE Enclave',
      description: 'AWS Nitro-based hardware isolation enforces buybacks, fee splits, and burns',
      badge: 'Hardware Trust',
      points: [
        'Zero tampering from any entity',
        'Cryptographic attestation',
        'Execution integrity guaranteed'
      ]
    },
    {
      icon: Waves,
      title: 'Walrus Protocol',
      description: 'Stores TEE-generated forced burn proofs and K-Cert states permanently',
      badge: 'Immutable Storage',
      points: [
        'On-chain destruction proofs',
        'Fully auditable by all',
        'Permanent verification'
      ]
    },
    {
      icon: Zap,
      title: 'Sui Network + Move',
      description: 'Object-oriented Move language for high-performance TEE validation',
      badge: 'High Performance',
      points: [
        'Cost-efficient validation',
        'Optimized scalability',
        'Enhanced security model'
      ]
    }
  ];

  return (
    <Section id="technology" className="py-16 md:py-24">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <div className="inline-block px-3 py-1 bg-kashalot-red/10 border border-kashalot-red/20 rounded-full text-xs text-kashalot-red mb-4">
            Technology Stack
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 max-w-2xl">
            Immutable Trust Engine
          </h2>
          <p className="text-sm text-gray-500 max-w-xl">
            Three layers enforce secure, transparent, and scalable token trust
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {technologies.map((tech, index) => {
            const Icon = tech.icon;
            return (
              <div key={index}>
                <div className="p-6 rounded-xl border border-kashalot-border bg-kashalot-gray/30 hover:border-kashalot-red/30 hover:scale-[1.02] transition-all duration-300 h-full">
                  <div className="flex items-start gap-3 mb-4">
                    <Icon className="w-8 h-8 text-kashalot-red" />
                    <span className="px-2 py-0.5 bg-kashalot-red/10 border border-kashalot-red/20 rounded text-xs text-kashalot-red">
                      {tech.badge}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold mb-2">{tech.title}</h3>
                  <p className="text-xs text-gray-500 mb-4 leading-relaxed">{tech.description}</p>
                  <ul className="space-y-2">
                    {tech.points.map((point, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-kashalot-red text-xs mt-0.5">•</span>
                        <span className="text-xs text-gray-500">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Info Cards */}
        <div className="mt-8 grid md:grid-cols-2 gap-4">
          <div className="p-6 rounded-xl border border-kashalot-red/30 bg-kashalot-red/5 hover:border-kashalot-red/50 hover:scale-[1.02] transition-all duration-300">
            <div className="flex items-start gap-3 mb-3">
              <Shield className="w-6 h-6 text-kashalot-red" />
              <span className="px-2 py-0.5 bg-kashalot-red/20 border border-kashalot-red/30 rounded text-xs text-kashalot-red">
                Security
              </span>
            </div>
            <h3 className="text-sm font-semibold mb-2">Hardware-Backed Security</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              TEE implementation in AWS Nitro Enclaves provides cryptographic attestation. No one—not even the protocol team—can tamper with operations.
            </p>
          </div>

          <div className="p-6 rounded-xl border border-kashalot-red/30 bg-kashalot-red/5 hover:border-kashalot-red/50 hover:scale-[1.02] transition-all duration-300">
            <div className="flex items-start gap-3 mb-3">
              <BarChart3 className="w-6 h-6 text-kashalot-red" />
              <span className="px-2 py-0.5 bg-kashalot-red/20 border border-kashalot-red/30 rounded text-xs text-kashalot-red">
                Transparency
              </span>
            </div>
            <h3 className="text-sm font-semibold mb-2">Transparent & Auditable</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Every burn event and fee distribution is permanently recorded on-chain through Walrus Protocol, creating an immutable audit trail.
            </p>
          </div>
        </div>

        {/* Tech Stack Visual */}
        <div className="mt-8 p-6 rounded-xl border border-kashalot-border/30 bg-kashalot-dark/50">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="text-center">
              <LockKeyhole className="w-6 h-6 text-gray-500 mx-auto mb-1" />
              <div className="text-xs text-gray-500">TEE</div>
            </div>
            <div className="text-kashalot-red text-xs">+</div>
            <div className="text-center">
              <Waves className="w-6 h-6 text-gray-500 mx-auto mb-1" />
              <div className="text-xs text-gray-500">Walrus</div>
            </div>
            <div className="text-kashalot-red text-xs">+</div>
            <div className="text-center">
              <Zap className="w-6 h-6 text-gray-500 mx-auto mb-1" />
              <div className="text-xs text-gray-500">Sui</div>
            </div>
            <div className="text-kashalot-red text-xs">=</div>
            <div className="text-center">
              <CheckCircle className="w-6 h-6 text-gray-500 mx-auto mb-1" />
              <div className="text-xs text-gray-500">Immutable Trust</div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};
