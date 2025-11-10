'use client';

import React, { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hover = true,
  glow = false
}) => {
  return (
    <div
      className={`
        bg-kashalot-gray border border-kashalot-border rounded-2xl p-6 md:p-8
        ${hover ? 'card-hover' : ''}
        ${glow ? 'card-glow' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
};

interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  number?: string;
}

export const FeatureCard: React.FC<FeatureCardProps> = ({
  icon,
  title,
  description,
  number
}) => {
  return (
    <Card>
      <div className="flex items-start gap-4">
        {number && (
          <div className="flex-shrink-0 w-12 h-12 bg-kashalot-dark rounded-lg flex items-center justify-center">
            <span className="text-xl font-bold text-kashalot-red">{number}</span>
          </div>
        )}
        <div className="flex-shrink-0 w-12 h-12 text-kashalot-red">
          {icon}
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-semibold mb-2">{title}</h3>
          <p className="text-gray-400">{description}</p>
        </div>
      </div>
    </Card>
  );
};

interface IconCardProps {
  icon: ReactNode;
  title: string;
  description: string;
}

export const IconCard: React.FC<IconCardProps> = ({ icon, title, description }) => {
  return (
    <Card>
      <div className="flex flex-col items-center text-center">
        <div className="w-16 h-16 mb-6 text-kashalot-red">
          {icon}
        </div>
        <h3 className="text-xl font-semibold mb-3">{title}</h3>
        <p className="text-gray-400">{description}</p>
      </div>
    </Card>
  );
};

interface NumberedCardProps {
  number: string;
  title: string;
  description: string;
}

export const NumberedCard: React.FC<NumberedCardProps> = ({ number, title, description }) => {
  return (
    <Card>
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-12 h-12 bg-kashalot-dark rounded-lg flex items-center justify-center">
          <span className="text-xl font-bold text-kashalot-red">{number}</span>
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-semibold mb-2">{title}</h3>
          <p className="text-gray-400">{description}</p>
        </div>
      </div>
    </Card>
  );
};
