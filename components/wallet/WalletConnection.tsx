'use client';

import React from 'react';
import { Wallet, Shield, Zap, Globe } from 'lucide-react';
import { useWallet } from '../providers/WalletProvider';
import { Button } from '../ui/button';
import { Card } from '../ui/card';

const walletOptions = [
  {
    id: 'metamask',
    name: 'MetaMask',
    description: 'Connect using browser extension',
    icon: '🦊',
    popular: true
  },
  {
    id: 'walletconnect',
    name: 'WalletConnect',
    description: 'Scan with mobile wallet',
    icon: '📱',
    popular: false
  },
  {
    id: 'coinbase',
    name: 'Coinbase Wallet',
    description: 'Connect with Coinbase',
    icon: '🔵',
    popular: false
  }
];

const features = [
  {
    icon: Shield,
    title: 'Secure & Private',
    description: 'Your keys, your crypto. We never store your private keys.'
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Execute transactions quickly across multiple networks.'
  },
  {
    icon: Globe,
    title: 'Multi-Chain',
    description: 'Support for Ethereum, Polygon, BSC, and more.'
  }
];

export function WalletConnection() {
  const { connectWallet, isLoading } = useWallet();

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-12">
          <div className="w-20 h-20 mx-auto mb-6 rounded-2xl crypto-gradient flex items-center justify-center">
            <Wallet className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gradient">CryptoWallet Pro</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Connect your wallet to access decentralized finance, manage your crypto portfolio, 
            and interact with Web3 applications securely.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Wallet Options */}
          <Card className="glass-card p-8">
            <h2 className="text-2xl font-bold mb-6">Connect Wallet</h2>
            <div className="space-y-4">
              {walletOptions.map((wallet) => (
                <button
                  key={wallet.id}
                  onClick={() => connectWallet(wallet.id as any)}
                  disabled={isLoading}
                  className="w-full p-4 rounded-xl border border-white/10 hover:border-purple-500/50 hover:bg-white/5 transition-all duration-200 text-left group disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <div className="flex items-center gap-4">
                    <div className="text-3xl">{wallet.icon}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold group-hover:text-purple-400 transition-colors">
                          {wallet.name}
                        </span>
                        {wallet.popular && (
                          <span className="px-2 py-1 text-xs bg-purple-500/20 text-purple-400 rounded-full">
                            Popular
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{wallet.description}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {isLoading && (
              <div className="mt-6 p-4 glass rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="animate-spin w-5 h-5 border-2 border-purple-500 border-t-transparent rounded-full" />
                  <span className="text-sm">Connecting wallet...</span>
                </div>
              </div>
            )}
          </Card>

          {/* Features */}
          <Card className="glass-card p-8">
            <h2 className="text-2xl font-bold mb-6">Why Choose Us</h2>
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Security Notice */}
        <Card className="glass-card p-6 border-yellow-500/30">
          <div className="flex items-start gap-3">
            <Shield className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-yellow-400 mb-2">Security Notice</h3>
              <p className="text-sm text-muted-foreground">
                Always verify you're on the correct website before connecting your wallet. 
                We'll never ask for your seed phrase or private keys.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}