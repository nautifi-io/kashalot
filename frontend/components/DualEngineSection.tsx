'use client';

import React from 'react';
import { Section } from './Section';
import { Flame, Settings, Briefcase, RefreshCw, DollarSign, TrendingUp, Zap } from 'lucide-react';

export const DualEngineSection: React.FC = () => {
  return (
    <Section className="py-16 md:py-24 bg-kashalot-gray/30">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <div className="inline-block px-3 py-1 bg-kashalot-red/10 border border-kashalot-red/20 rounded-full text-xs text-kashalot-red mb-4">
            Dual Engine
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 max-w-2xl">
            Deflation and Empowerment Flywheel
          </h2>
          <p className="text-sm text-gray-500 max-w-xl">
            Interlocking mechanisms driving trust, scarcity, and cash flow
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Internal Predation */}
          <div className="lg:col-span-2">
            <div className="p-6 rounded-xl border border-kashalot-border bg-kashalot-dark hover:border-kashalot-red/30 hover:scale-[1.02] transition-all duration-300 h-full">
              <div className="flex items-start gap-3 mb-4">
                <Flame className="w-8 h-8 text-kashalot-red" />
                <span className="px-2 py-0.5 bg-kashalot-red/10 border border-kashalot-red/20 rounded text-xs text-kashalot-red">
                  Engine 1
                </span>
              </div>
              <h3 className="text-lg font-bold mb-2">Internal Predation</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                TEE-enforced project buybacks and burns generate trust certificates (K-Cert) and certify service fees, driving token deflation through mandatory protocol actions.
              </p>
            </div>
          </div>

          {/* K-Cert & $KSL$ Flywheel */}
          <div>
            <div className="p-6 rounded-xl border border-kashalot-red/30 bg-kashalot-red/5 hover:border-kashalot-red/50 hover:scale-[1.02] transition-all duration-300 h-full">
              <div className="flex items-start gap-3 mb-4">
                <Settings className="w-8 h-8 text-kashalot-red" />
                <span className="px-2 py-0.5 bg-kashalot-red/20 border border-kashalot-red/30 rounded text-xs text-kashalot-red">
                  Core
                </span>
              </div>
              <h3 className="text-lg font-bold mb-2">K-Cert & $KSL$</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                K-Cert as trust product, $KSL$ as cash flow anchor. Together, burns and inflows compound scarcity.
              </p>
            </div>
          </div>

          {/* External Predation */}
          <div className="md:col-span-2 lg:col-span-3">
            <div className="p-6 rounded-xl border border-kashalot-border bg-kashalot-dark hover:border-kashalot-red/30 hover:scale-[1.02] transition-all duration-300">
              <div className="flex items-start gap-3 mb-4">
                <Briefcase className="w-8 h-8 text-kashalot-red" />
                <span className="px-2 py-0.5 bg-kashalot-red/10 border border-kashalot-red/20 rounded text-xs text-kashalot-red">
                  Engine 2
                </span>
              </div>
              <h3 className="text-lg font-bold mb-2">External Predation</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Real-world financial yields enter via RWA bridging, secured by TEE, creating a parallel deflationary revenue stream that links traditional finance returns into the crypto ecosystem.
              </p>
            </div>
          </div>
        </div>

        {/* Flow visualization */}
        <div className="mt-12 p-6 rounded-xl border border-kashalot-border/30 bg-kashalot-dark/50">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="text-center">
              <RefreshCw className="w-6 h-6 text-gray-500 mx-auto mb-1" />
              <div className="text-xs text-gray-500">Continuous</div>
            </div>
            <div className="text-kashalot-red">→</div>
            <div className="text-center">
              <DollarSign className="w-6 h-6 text-gray-500 mx-auto mb-1" />
              <div className="text-xs text-gray-500">Buyback</div>
            </div>
            <div className="text-kashalot-red">→</div>
            <div className="text-center">
              <Flame className="w-6 h-6 text-gray-500 mx-auto mb-1" />
              <div className="text-xs text-gray-500">Burn</div>
            </div>
            <div className="text-kashalot-red">→</div>
            <div className="text-center">
              <TrendingUp className="w-6 h-6 text-gray-500 mx-auto mb-1" />
              <div className="text-xs text-gray-500">Scarcity</div>
            </div>
            <div className="text-kashalot-red">→</div>
            <div className="text-center">
              <Zap className="w-6 h-6 text-gray-500 mx-auto mb-1" />
              <div className="text-xs text-gray-500">Value</div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};
