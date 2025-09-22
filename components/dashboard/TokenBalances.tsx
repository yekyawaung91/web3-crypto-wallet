'use client';

import React from 'react';
import { Plus, TrendingUp, TrendingDown } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { useWallet } from '../providers/WalletProvider';
import Image from 'next/image';

const mockTokens = [
  {
    symbol: 'ETH',
    name: 'Ethereum',
    balance: '2.5847',
    usdValue: 4234.56,
    change: 2.34,
    isPositive: true,
    icon: 'eth.png'
  },
  {
    symbol: 'USDC',
    name: 'USD Coin',
    balance: '1,250.00',
    usdValue: 1250.00,
    change: 0.01,
    isPositive: true,
    icon: 'usdc.png'
  },
  {
    symbol: 'LINK',
    name: 'Chainlink',
    balance: '84.32',
    usdValue: 892.15,
    change: -1.23,
    isPositive: false,
    icon: 'link.png'
  },
  {
    symbol: 'UNI',
    name: 'Uniswap',
    balance: '15.67',
    usdValue: 156.78,
    change: 5.67,
    isPositive: true,
    icon: 'uni.png'
  }
];

export function TokenBalances() {
  const { network, isLoading } = useWallet();
  
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(value);
  };

  return (
    <Card className="glass-card p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white dark:text-slate-300">Token Balances</h2>
        <Button size="sm" className="bg-purple-500/20 hover:bg-purple-500/30 text-purple-400 border-purple-500/30">
          <Plus className="w-4 h-4 mr-2" />
          Add Token
        </Button>
      </div>

      <div className="space-y-3">
        {isLoading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="animate-pulse glass p-4 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-muted rounded-full" />
                <div className="flex-1">
                  <div className="h-4 w-16 bg-muted rounded mb-2" />
                  <div className="h-3 w-24 bg-muted rounded" />
                </div>
                <div className="text-right">
                  <div className="h-4 w-20 bg-muted rounded mb-2" />
                  <div className="h-3 w-16 bg-muted rounded" />
                </div>
              </div>
            </div>
          ))
        ) : (
          mockTokens.map((token, index) => (
            <div key={token.symbol} className="glass p-4 rounded-lg hover:bg-white/5 transition-colors cursor-pointer group">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center text-lg">
                  <Image src={`assets/icons/${token.icon}`} alt="" width={40} height={40}/>
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-white dark:text-slate-300">{token.symbol}</span>
                    <span className="text-xs text-purple-300 dark:text-purple-400 truncate">{token.name}</span>
                  </div>
                  <p className="text-sm font-mono text-white dark:text-slate-300">
                    {token.balance}
                  </p>
                </div>
                
                <div className="text-right">
                  <p className="font-semibold text-white dark:text-slate-300">{formatCurrency(token.usdValue)}</p>
                  <div className={`flex items-center gap-1 text-sm ${
                    token.isPositive ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {token.isPositive ? (
                      <TrendingUp className="w-3 h-3" />
                    ) : (
                      <TrendingDown className="w-3 h-3" />
                    )}
                    <span>{Math.abs(token.change).toFixed(2)}%</span>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="mt-4 pt-4 border-t border-white/10">
        <div className="flex justify-between text-sm">
          <span className="text-white dark:text-slate-300">Total Balance</span>
          <span className="font-semibold text-white dark:text-slate-300">
            {formatCurrency(mockTokens.reduce((sum, token) => sum + token.usdValue, 0))}
          </span>
        </div>
      </div>
    </Card>
  );
}