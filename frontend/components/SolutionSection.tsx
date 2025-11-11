'use client';

import React from 'react';
import { Section } from './Section';
import { Shield, Zap, Award } from 'lucide-react';

export const SolutionSection: React.FC = () => {
  const solutions = [
    {
      icon: Shield,
      number: '01',
      title: 'TEE Mandatory Execution',
      description: 'Nautilus TEE on Sui forces all value flows and burns. Zero tampering possible—not even by the team.',
      badge: 'Hardware-Backed'
    },
    {
      icon: Zap,
      number: '02',
      title: 'Zero Net Minting Model',
      description: 'Pure deflationary token captures all inflows. Every protocol fee → 20% forced burn.',
      badge: 'Deflationary'
    },
    {
      icon: Award,
      number: '03',
      title: "Sui's Only Trusted Burn Infrastructure",
      description: 'Hardware-backed "Value Absorption" engine with immutable proof on Walrus Protocol.',
      badge: 'Unique on Sui'
    }
  ];

  return (
    <Section className="py-12 md:py-16 lg:py-24 bg-kashalot-gray/30 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 md:mb-12">
          <div className="inline-block px-3 py-1 bg-kashalot-red/10 border border-kashalot-red/20 rounded-full text-xs text-kashalot-red mb-3 md:mb-4">
            The Predator Solution
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 md:mb-3 max-w-2xl">
            Hardware-Enforced<br />Value Capture
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 max-w-xl">
            TEE transforms empty promises into immutable protocol guarantees
          </p>
        </div>

        {/* Asymmetric layout: 01 on top left, 02 spans 2 rows on right, 03 on bottom left */}
        <div className="grid lg:grid-cols-3 gap-3 md:gap-4">
          {/* Card 01 - top left */}
          <div className="lg:col-span-2">
            <div className="p-4 sm:p-5 md:p-6 rounded-xl border border-kashalot-red/20 bg-kashalot-red/5 hover:border-kashalot-red/30 hover:scale-[1.02] transition-all duration-300 h-full">
              <div className="flex items-start gap-3 md:gap-4">
                <span className="text-base sm:text-lg font-bold text-kashalot-red flex-shrink-0">
                  {solutions[0].number}
                </span>
                <div className="flex-1">
                  <div className="flex items-start gap-2 md:gap-3 mb-2 md:mb-3">
                    {React.createElement(solutions[0].icon, { className: 'w-6 h-6 md:w-8 md:h-8 text-kashalot-red' })}
                    <span className="px-2 py-0.5 bg-kashalot-red/20 border border-kashalot-red/30 rounded text-xs text-kashalot-red">
                      {solutions[0].badge}
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-base font-semibold mb-1 md:mb-2">{solutions[0].title}</h3>
                  <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">{solutions[0].description}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Card 02 - spans 2 rows on right */}
          <div className="lg:row-span-2">
            <div className="p-4 sm:p-5 md:p-6 rounded-xl border border-kashalot-red/20 bg-kashalot-red/5 hover:border-kashalot-red/30 hover:scale-[1.02] transition-all duration-300 h-full flex flex-col">
              <div className="flex items-start gap-3 md:gap-4 flex-1">
                <span className="text-base sm:text-lg font-bold text-kashalot-red flex-shrink-0">
                  {solutions[1].number}
                </span>
                <div className="flex-1">
                  <div className="flex items-start gap-2 md:gap-3 mb-2 md:mb-3">
                    {React.createElement(solutions[1].icon, { className: 'w-6 h-6 md:w-8 md:h-8 text-kashalot-red' })}
                    <span className="px-2 py-0.5 bg-kashalot-red/20 border border-kashalot-red/30 rounded text-xs text-kashalot-red">
                      {solutions[1].badge}
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-base font-semibold mb-1 md:mb-2">{solutions[1].title}</h3>
                  <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">{solutions[1].description}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Card 03 - bottom left */}
          <div className="lg:col-span-2">
            <div className="p-4 sm:p-5 md:p-6 rounded-xl border border-kashalot-red/20 bg-kashalot-red/5 hover:border-kashalot-red/30 hover:scale-[1.02] transition-all duration-300 h-full">
              <div className="flex items-start gap-3 md:gap-4">
                <span className="text-base sm:text-lg font-bold text-kashalot-red flex-shrink-0">
                  {solutions[2].number}
                </span>
                <div className="flex-1">
                  <div className="flex items-start gap-2 md:gap-3 mb-2 md:mb-3">
                    {React.createElement(solutions[2].icon, { className: 'w-6 h-6 md:w-8 md:h-8 text-kashalot-red' })}
                    <span className="px-2 py-0.5 bg-kashalot-red/20 border border-kashalot-red/30 rounded text-xs text-kashalot-red">
                      {solutions[2].badge}
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-base font-semibold mb-1 md:mb-2">{solutions[2].title}</h3>
                  <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">{solutions[2].description}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};
