'use client';

import React, { useState, useEffect } from 'react';
import { Section } from './Section';
import Image from 'next/image';

export const HeroSection: React.FC = () => {
  const [showScroll, setShowScroll] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setShowScroll(false);
      } else {
        setShowScroll(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Section fullHeight noPadding className="relative flex items-center bg-kashalot-dark overflow-hidden px-6">
      {/* 背景装饰 */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-kashalot-red/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -right-32 w-[600px] h-[600px] bg-kashalot-red/3 rounded-full blur-3xl"></div>
      </div>

      {/* 内容 */}
      <div className="relative z-10 w-full max-w-7xl mx-auto pt-16 md:pt-20 px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* 左侧内容 - 占7列 */}
          <div className="lg:col-span-7 relative">
            {/* 移动端背景 Logo */}
            <div className="absolute inset-0 flex items-center justify-center lg:hidden pointer-events-none">
              <div className="relative w-80 h-80 rotate-12 opacity-30">
                <div className="absolute inset-0 bg-kashalot-red rounded-3xl"></div>
                <div className="absolute inset-0 flex items-center justify-center p-12">
                  <Image
                    src="/images/logo.png"
                    alt="KASHALOT"
                    width={320}
                    height={320}
                    className="w-full h-full object-contain brightness-0 invert"
                  />
                </div>
              </div>
            </div>

            {/* 文字内容 */}
            <div className="relative z-10">
              <div className="inline-block px-3 py-1 bg-kashalot-red/10 border border-kashalot-red/20 rounded-full text-xs text-kashalot-red mb-3 md:mb-4">
                Sui Network • TEE Secured
              </div>

              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-2 md:mb-3 leading-tight">
                KASHALOT Protocol
              </h1>

              <p className="text-xs sm:text-sm md:text-base text-gray-400 mb-3 md:mb-4">
                Web3 TEE Trusted Burn Infrastructure & Deflationary Launch Platform
              </p>

              <div className="text-lg sm:text-xl md:text-2xl font-bold text-kashalot-red mb-4 md:mb-6">
                Deep Value. Absolute Scarcity.
              </div>

              <div className="flex flex-row gap-3 md:gap-4 mb-8 md:mb-12">
                <a
                  href="#about"
                  className="flex-1 px-4 md:px-6 py-2.5 md:py-3 bg-kashalot-red hover:bg-red-700 rounded-lg font-medium text-xs md:text-sm transition-all duration-300 hover:shadow-lg hover:shadow-kashalot-red/30 text-center"
                >
                  Explore Protocol
                </a>
                <a
                  href="#whitepaper"
                  className="flex-1 px-4 md:px-6 py-2.5 md:py-3 bg-transparent border-2 border-kashalot-red text-kashalot-red hover:bg-red-700 hover:border-red-700 hover:text-white rounded-lg font-medium text-xs md:text-sm transition-all duration-300 text-center hover:shadow-lg hover:shadow-kashalot-red/30"
                >
                  Documentation
                </a>
              </div>

              {/* Stats - 横向排列,紧凑设计,手机端优化 */}
              <div className="flex gap-4 sm:gap-6 flex-wrap">
                <div>
                  <div className="text-lg sm:text-xl font-bold text-kashalot-red mb-0.5">10M</div>
                  <div className="text-xs text-gray-400">Optimized Total Supply</div>
                </div>
                <div className="border-l-2 border-kashalot-red/40 pl-4 sm:pl-6">
                  <div className="text-lg sm:text-xl font-bold text-kashalot-red mb-0.5">20%</div>
                  <div className="text-xs text-gray-400">Fee → Perpetual Burn</div>
                </div>
                <div className="border-l-2 border-kashalot-red/40 pl-4 sm:pl-6">
                  <div className="text-lg sm:text-xl font-bold text-kashalot-red mb-0.5">TEE</div>
                  <div className="text-xs text-gray-400">Enforced Trust</div>
                </div>
              </div>
            </div>
          </div>

          {/* 右侧 Logo - 占5列，仅桌面端显示 */}
          <div className="hidden lg:flex lg:col-span-5 justify-center lg:justify-end">
            <div className="relative w-80 h-80 rotate-12">
              <div className="absolute inset-0 bg-kashalot-red rounded-3xl"></div>
              <div className="absolute inset-0 flex items-center justify-center p-12">
                <Image
                  src="/images/logo.png"
                  alt="KASHALOT"
                  width={320}
                  height={320}
                  className="w-full h-full object-contain brightness-0 invert"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 滚动提示 */}
      {showScroll && (
        <div className="absolute bottom-6 md:bottom-8 left-1/2 transform -translate-x-1/2 transition-opacity duration-500">
          <div className="flex flex-col items-center gap-2 text-gray-600 text-xs animate-bounce">
            <span className="hidden sm:inline">Scroll</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      )}
    </Section>
  );
};
