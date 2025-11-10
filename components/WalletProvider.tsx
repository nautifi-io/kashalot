'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';

interface WalletContextType {
  connected: boolean;
  address: string | null;
  connect: () => Promise<void>;
  disconnect: () => void;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error('useWallet must be used within WalletProvider');
  }
  return context;
};

interface WalletProviderProps {
  children: ReactNode;
}

export const WalletProvider: React.FC<WalletProviderProps> = ({ children }) => {
  const [connected, setConnected] = useState(false);
  const [address, setAddress] = useState<string | null>(null);

  const connect = useCallback(async () => {
    try {
      // This is a placeholder for actual Sui wallet integration
      // In production, you would use @mysten/dapp-kit hooks like:
      // const { mutate: connect } = useConnectWallet();

      // Simulating wallet connection
      console.log('Connecting to Sui wallet...');

      // For demo purposes, simulate a successful connection
      setTimeout(() => {
        const mockAddress = '0x' + Math.random().toString(16).substr(2, 40);
        setAddress(mockAddress);
        setConnected(true);
        console.log('Wallet connected:', mockAddress);
      }, 500);
    } catch (error) {
      console.error('Failed to connect wallet:', error);
    }
  }, []);

  const disconnect = useCallback(() => {
    setConnected(false);
    setAddress(null);
    console.log('Wallet disconnected');
  }, []);

  const value = {
    connected,
    address,
    connect,
    disconnect,
  };

  return <WalletContext.Provider value={value}>{children}</WalletContext.Provider>;
};
