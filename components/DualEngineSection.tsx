'use client';

import React from 'react';
import { Section, SectionTitle } from './Section';

export const DualEngineSection: React.FC = () => {
  return (
    <Section className="bg-kashalot-gray/30">
      <SectionTitle centered>
        Dual Engine Model:<br />
        Deflation and Empowerment Flywheel
      </SectionTitle>
      <p className="text-center text-gray-400 text-lg mb-16 max-w-3xl mx-auto">
        Interlocking mechanisms driving trust, scarcity, and cash flow
      </p>

      {/* Flywheel Visualization */}
      <div className="relative max-w-5xl mx-auto">
        {/* Center Circle */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
          <div className="w-48 h-48 bg-kashalot-dark border-4 border-kashalot-red rounded-full flex items-center justify-center">
            <div className="text-center">
              <svg className="w-16 h-16 mx-auto mb-2 text-kashalot-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              <div className="font-bold text-sm">K-Cert & $KSL$</div>
              <div className="text-xs text-gray-400">Flywheel</div>
            </div>
          </div>
        </div>

        {/* Three Circles arranged in a triangle */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-32 pb-32">
          {/* Top Left - Internal Predation */}
          <div className="md:col-span-2 flex justify-center">
            <div className="max-w-md w-full">
              <div className="bg-kashalot-gray border border-kashalot-border rounded-2xl p-8 text-center card-hover">
                <div className="w-20 h-20 mx-auto mb-4 bg-kashalot-red/10 rounded-full flex items-center justify-center">
                  <svg className="w-10 h-10 text-kashalot-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3">Internal Predation</h3>
                <p className="text-gray-400 text-sm">
                  TEE-enforced project buybacks and burns generate trust certificates ("K-Cert") and certify service fees, driving token deflation.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Left - External Predation */}
          <div className="flex justify-center md:justify-end">
            <div className="max-w-md w-full">
              <div className="bg-kashalot-gray border border-kashalot-border rounded-2xl p-8 text-center card-hover">
                <div className="w-20 h-20 mx-auto mb-4 bg-kashalot-red/10 rounded-full flex items-center justify-center">
                  <svg className="w-10 h-10 text-kashalot-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3">External Predation</h3>
                <p className="text-gray-400 text-sm">
                  Real-world financial yields enter via RWA bridging, secured by TEE, creating a parallel deflationary revenue stream.
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Right - K-Cert & $KSL$ */}
          <div className="flex justify-center md:justify-start">
            <div className="max-w-md w-full">
              <div className="bg-kashalot-gray border border-kashalot-border rounded-2xl p-8 text-center card-hover">
                <div className="w-20 h-20 mx-auto mb-4 bg-kashalot-red/10 rounded-full flex items-center justify-center">
                  <svg className="w-10 h-10 text-kashalot-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-3">K-Cert & $KSL$ Flywheel</h3>
                <p className="text-gray-400 text-sm">
                  K-Cert acts as a trust product, while $KSL$ anchors protocol cash flow. Together, enforced burns and trusted inflows compound scarcity and empowerment.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Connection lines - visual only */}
        <div className="absolute inset-0 pointer-events-none hidden md:block">
          <svg className="w-full h-full" viewBox="0 0 800 600" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="400" cy="300" r="200" stroke="url(#gradient)" strokeWidth="2" strokeDasharray="4 4" opacity="0.3"/>
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#DC2626" />
                <stop offset="100%" stopColor="#DC2626" stopOpacity="0.3" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
    </Section>
  );
};
