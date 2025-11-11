'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface HeaderProps {
  onConnectWallet?: () => void;
  walletConnected?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onConnectWallet, walletConnected }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#features', label: 'Features' },
    { href: '#technology', label: 'Technology' },
    { href: '#tokenomics', label: 'Tokenomics' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || mobileMenuOpen ? 'bg-kashalot-dark/95 backdrop-blur-lg border-b border-kashalot-border' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 bg-kashalot-red rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform p-2">
              <Image
                src="/images/logo.png"
                alt="KASHALOT"
                width={40}
                height={40}
                className="w-full h-full object-contain brightness-0 invert"
              />
            </div>
            <span className="text-xl font-bold">KASHALOT</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-gray-300 hover:text-white transition-colors relative group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-kashalot-red group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </nav>

          {/* Wallet Connect Button */}
          <div className="flex items-center space-x-4">
            <button
              onClick={onConnectWallet}
              className="hidden md:block px-6 py-2.5 bg-kashalot-red hover:bg-red-700 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-kashalot-red/50"
            >
              {walletConnected ? 'Connected' : 'Connect Wallet'}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-kashalot-gray rounded-lg transition-colors"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {mobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-kashalot-border pt-4">
            <nav className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <button
                onClick={() => {
                  onConnectWallet?.();
                  setMobileMenuOpen(false);
                }}
                className="px-6 py-2.5 bg-kashalot-red hover:bg-red-700 rounded-lg font-semibold transition-colors text-left"
              >
                {walletConnected ? 'Connected' : 'Connect Wallet'}
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};
