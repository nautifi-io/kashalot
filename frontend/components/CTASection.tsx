'use client';

import React from 'react';
import { Section } from './Section';
import { ExternalLink } from 'lucide-react';

export const CTASection: React.FC = () => {
  return (
    <Section className="py-16 md:py-24 bg-kashalot-gray/30">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
          Proof of Real Fucking Return.
        </h2>
        <p className="text-sm text-gray-500 mb-8 max-w-2xl mx-auto">
          Join the value predator ecosystem. Hardware-enforced trust, extreme scarcity, and continuous deflation.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a
            href="#"
            className="px-8 py-4 bg-kashalot-red hover:bg-red-700 rounded-lg font-semibold text-base transition-all duration-300 hover:shadow-lg hover:shadow-kashalot-red/30 flex items-center justify-center gap-2"
          >
            Launch App
            <ExternalLink className="w-4 h-4" />
          </a>
          <a
            href="#"
            className="px-8 py-4 bg-transparent border-2 border-kashalot-red hover:bg-kashalot-red/10 rounded-lg font-semibold text-base transition-all duration-300 flex items-center justify-center gap-2"
          >
            Read Documentation
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {/* Social Links Placeholder */}
        <div className="flex gap-6 justify-center text-gray-500 text-sm">
          <a href="#" className="hover:text-kashalot-red transition-colors">Twitter</a>
          <a href="#" className="hover:text-kashalot-red transition-colors">Discord</a>
          <a href="#" className="hover:text-kashalot-red transition-colors">Telegram</a>
          <a href="#" className="hover:text-kashalot-red transition-colors">GitHub</a>
        </div>
      </div>
    </Section>
  );
};
