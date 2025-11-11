'use client';

import React, { ReactNode } from 'react';

interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  fullHeight?: boolean;
  noPadding?: boolean;
}

export const Section: React.FC<SectionProps> = ({
  id,
  children,
  className = '',
  fullHeight = false,
  noPadding = false
}) => {
  return (
    <section
      id={id}
      className={`${fullHeight ? 'min-h-screen' : 'py-20 md:py-32'} ${noPadding ? '' : 'px-6'} ${className}`}
    >
      <div className="container mx-auto max-w-7xl">
        {children}
      </div>
    </section>
  );
};

interface SectionTitleProps {
  children: ReactNode;
  subtitle?: string;
  centered?: boolean;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  children,
  subtitle,
  centered = false
}) => {
  return (
    <div className={`mb-16 ${centered ? 'text-center' : ''}`}>
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
        {children}
      </h2>
      {subtitle && (
        <p className="text-gray-400 text-lg md:text-xl max-w-3xl ${centered ? 'mx-auto' : ''}">
          {subtitle}
        </p>
      )}
    </div>
  );
};
