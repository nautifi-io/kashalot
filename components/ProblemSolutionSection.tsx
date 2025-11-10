'use client';

import React from 'react';
import { Section, SectionTitle } from './Section';
import { NumberedCard } from './Card';

export const ProblemSolutionSection: React.FC = () => {
  const problems = [
    {
      number: '1',
      title: 'Rampant false promises',
      description: 'in Web3 buybacks, token burns, and RWA claims undermine trust'
    },
    {
      number: '2',
      title: 'Inefficient capital flows',
      description: 'hinder true value injection from project funds and real-world assets'
    }
  ];

  const solutions = [
    {
      number: '3',
      title: 'Nautilus Trusted Execution Environment on Sui',
      description: 'enforces transparent, mandatory token burns and value flows'
    },
    {
      number: '4',
      title: 'Zero net minting, fully deflationary $KSL$ token',
      description: 'irrevocably captures inflows by forced burns'
    },
    {
      number: '5',
      title: 'KASHALOT is unique',
      description: 'as the only hardware-backed "value absorption and forced burn" infrastructure on Sui'
    }
  ];

  return (
    <Section id="about">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        {/* Left side - Problem */}
        <div>
          <SectionTitle>
            Restoring Trust and<br />
            Liquidity through<br />
            Verifiable Deflation
          </SectionTitle>
          <p className="text-gray-400 text-lg mb-8">
            KASHALOT's hardware-backed TEE enforces authentic value flows and token burns on Sui
          </p>
        </div>

        {/* Right side - Problems and Solutions */}
        <div>
          <div className="space-y-4 mb-8">
            {problems.map((problem) => (
              <NumberedCard
                key={problem.number}
                number={problem.number}
                title={problem.title}
                description={problem.description}
              />
            ))}
          </div>

          <div className="space-y-4">
            {solutions.map((solution) => (
              <NumberedCard
                key={solution.number}
                number={solution.number}
                title={solution.title}
                description={solution.description}
              />
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
};
