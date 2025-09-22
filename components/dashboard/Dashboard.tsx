'use client';

import React from 'react';
import { PortfolioOverview } from './PortfolioOverview';
import { TokenBalances } from './TokenBalances';
import { RecentTransactions } from './RecentTransactions';
import { QuickActions } from './QuickActions';
import { NetworkSelector } from './NetworkSelector';

export function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-violet-500">Dashboard</h1>
          <p className="text-muted-foreground dark:text-violet-300">Manage your crypto portfolio</p>
        </div>
        <NetworkSelector />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <PortfolioOverview />
          <RecentTransactions />
        </div>
        
        <div className="space-y-6">
          <QuickActions />
          <TokenBalances />
        </div>
      </div>
    </div>
  );
}