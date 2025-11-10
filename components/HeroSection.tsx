'use client';

import React from 'react';
import { Section } from './Section';

export const HeroSection: React.FC = () => {
  return (
    <Section fullHeight noPadding className="relative flex items-center justify-center bg-kashalot-dark overflow-hidden px-6">
      {/* Background gradient effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-kashalot-red/10 via-transparent to-transparent"></div>

      {/* Animated background elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-kashalot-red/5 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-kashalot-red/5 rounded-full blur-3xl animate-pulse delay-1000"></div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-5xl mx-auto">
        {/* Logo/Icon */}
        <div className="mb-8 flex justify-center">
          <div className="relative">
            {/* Large K logo shape - simplified geometric design */}
            <div className="w-32 h-32 md:w-48 md:h-48 relative">
              <div className="absolute inset-0 bg-gradient-to-br from-kashalot-red to-red-700 transform rotate-12 rounded-2xl opacity-80"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-6xl md:text-8xl font-bold text-white">K</span>
              </div>
            </div>
          </div>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6">
          KASHALOT Protocol
        </h1>

        <p className="text-2xl md:text-4xl lg:text-5xl font-bold mb-6">
          <span className="text-gradient">Deep Value Meets</span>
          <br />
          <span className="text-gradient">Absolute Scarcity</span>
        </p>

        <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto">
          Web3 TEE-Enforced Token Burn & Deflationary Infrastructure
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#about"
            className="px-8 py-4 bg-kashalot-red hover:bg-red-700 rounded-lg font-bold text-lg transition-all duration-300 hover:shadow-xl hover:shadow-kashalot-red/50 hover:scale-105"
          >
            Explore Protocol
          </a>
          <a
            href="#whitepaper"
            className="px-8 py-4 bg-transparent border-2 border-kashalot-red hover:bg-kashalot-red/10 rounded-lg font-bold text-lg transition-all duration-300"
          >
            Read Whitepaper
          </a>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="p-6 bg-kashalot-gray/50 backdrop-blur-sm rounded-xl border border-kashalot-border">
            <div className="text-3xl md:text-4xl font-bold text-kashalot-red mb-2">1M</div>
            <div className="text-gray-400">Total Supply</div>
          </div>
          <div className="p-6 bg-kashalot-gray/50 backdrop-blur-sm rounded-xl border border-kashalot-border">
            <div className="text-3xl md:text-4xl font-bold text-kashalot-red mb-2">20%</div>
            <div className="text-gray-400">Burn Rate</div>
          </div>
          <div className="p-6 bg-kashalot-gray/50 backdrop-blur-sm rounded-xl border border-kashalot-border">
            <div className="text-3xl md:text-4xl font-bold text-kashalot-red mb-2">TEE</div>
            <div className="text-gray-400">Secured</div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg
            className="w-6 h-6 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </Section>
  );
};
