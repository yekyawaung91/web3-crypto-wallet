'use client';

import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';

type WalletType = 'metamask' | 'walletconnect' | 'coinbase' | null;
type NetworkType = 'ethereum' | 'polygon' | 'bsc' | 'arbitrum';

interface WalletState {
  isConnected: boolean;
  address: string | null;
  balance: string;
  walletType: WalletType;
  network: NetworkType;
  isLoading: boolean;
}

interface WalletContextType extends WalletState {
  connectWallet: (type: WalletType) => Promise<void>;
  disconnectWallet: () => void;
  switchNetwork: (network: NetworkType) => Promise<void>;
  refreshBalance: () => Promise<void>;
}

const WalletContext = createContext<WalletContextType | null>(null);

const mockBalances = {
  ethereum: '2.5847',
  polygon: '1,234.56',
  bsc: '0.8923',
  arbitrum: '5.2341'
};

const networkConfigs = {
  ethereum: { name: 'Ethereum', symbol: 'ETH', chainId: 1 },
  polygon: { name: 'Polygon', symbol: 'MATIC', chainId: 137 },
  bsc: { name: 'BSC', symbol: 'BNB', chainId: 56 },
  arbitrum: { name: 'Arbitrum', symbol: 'ETH', chainId: 42161 }
};

export function WalletProvider({ children }: { children: ReactNode }) {
  const [walletState, setWalletState] = useState<WalletState>({
    isConnected: false,
    address: null,
    balance: '0',
    walletType: null,
    network: 'ethereum',
    isLoading: false
  });

  const connectWallet = useCallback(async (type: WalletType) => {
    if (!type) return;
    
    setWalletState(prev => ({ ...prev, isLoading: true }));
    
    // Simulate connection delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const mockAddress = '0x742d35Cc6638C0532C0BF2f4F7c4e5D0fE3a9F7A';
    
    setWalletState(prev => ({
      ...prev,
      isConnected: true,
      address: mockAddress,
      walletType: type,
      balance: mockBalances[prev.network],
      isLoading: false
    }));
  }, []);

  const disconnectWallet = useCallback(() => {
    setWalletState({
      isConnected: false,
      address: null,
      balance: '0',
      walletType: null,
      network: 'ethereum',
      isLoading: false
    });
  }, []);

  const switchNetwork = useCallback(async (network: NetworkType) => {
    setWalletState(prev => ({ ...prev, isLoading: true }));
    
    // Simulate network switch delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setWalletState(prev => ({
      ...prev,
      network,
      balance: mockBalances[network],
      isLoading: false
    }));
  }, []);

  const refreshBalance = useCallback(async () => {
    if (!walletState.isConnected) return;
    
    setWalletState(prev => ({ ...prev, isLoading: true }));
    
    // Simulate balance refresh delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setWalletState(prev => ({
      ...prev,
      balance: mockBalances[prev.network],
      isLoading: false
    }));
  }, [walletState.isConnected]);

  return (
    <WalletContext.Provider value={{
      ...walletState,
      connectWallet,
      disconnectWallet,
      switchNetwork,
      refreshBalance
    }}>
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
}