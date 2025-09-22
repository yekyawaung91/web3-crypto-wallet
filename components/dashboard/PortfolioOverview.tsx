'use client';

import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, Percent } from 'lucide-react';
import { Card } from '../ui/card';
import { useWallet } from '../providers/WalletProvider';

const mockPortfolioData = {
  totalValue: 23847.65,
  change24h: 5.67,
  changePercent: 0.024,
  isPositive: true
};

export function PortfolioOverview() {
  const { balance, network, isLoading } = useWallet();
  
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(value);
  };

  return (
    <Card className="glass-card p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white dark:text-slate-300">Portfolio Overview</h2>
        <div className="flex items-center gap-2 text-white dark:text-slate-300">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          Live
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Total Portfolio Value */}
        <div className="md:col-span-2">
          <div className="mb-2">
            <span className="text-sm text-white dark:text-slate-300">Total Portfolio Value</span>
          </div>
          {isLoading ? (
            <div className="animate-pulse">
              <div className="h-10 w-48 bg-muted rounded mb-2" />
              <div className="h-6 w-32 bg-muted rounded" />
            </div>
          ) : (
            <>
              <div className="text-4xl font-bold mb-2 text-white dark:text-slate-300">
                {formatCurrency(mockPortfolioData.totalValue)}
              </div>
              <div className={`flex items-center gap-2 text-lg ${
                mockPortfolioData.isPositive ? 'text-green-400' : 'text-red-400'
              }`}>
                {mockPortfolioData.isPositive ? (
                  <TrendingUp className="w-5 h-5" />
                ) : (
                  <TrendingDown className="w-5 h-5" />
                )}
                <span>
                  +{formatCurrency(mockPortfolioData.change24h)} 
                  ({(mockPortfolioData.changePercent * 100).toFixed(2)}%)
                </span>
                <span className="text-sm text-white dark:text-slate-300">24h</span>
              </div>
            </>
          )}
        </div>

        {/* Quick Stats */}
        <div className="space-y-4">
          <div className="glass p-4 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="text-sm text-white dark:text-slate-300">24h Volume</p>
                <p className="font-semibold text-white dark:text-slate-300">{formatCurrency(1234.56)}</p>
              </div>
            </div>
          </div>
          
          <div className="glass p-4 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
                <Percent className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <p className="text-sm text-white dark:text-slate-300">Success Rate</p>
                <p className="font-semibold text-green-400">98.5%</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mini Chart Placeholder */}
      <div className="mt-6 h-32 glass rounded-lg flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-2 rounded-full crypto-gradient animate-pulse-slow flex items-center justify-center">
            <TrendingUp className="w-8 h-8 text-white" />
          </div>
          <p className="text-sm text-white dark:text-slate-300">Portfolio chart coming soon</p>
        </div>
      </div>
    </Card>
  );
}