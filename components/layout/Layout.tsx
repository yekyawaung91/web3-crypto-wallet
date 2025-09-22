'use client';

import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { MobileNavigation } from './MobileNavigation';
import { Dashboard } from '../dashboard/Dashboard';
import { Transactions } from '../transactions/Transactions';
import { SendReceive } from '../send-receive/SendReceive';
import { Settings } from '../settings/Settings';
import { WalletConnection } from '../wallet/WalletConnection';
import { useWallet } from '../providers/WalletProvider';

export type ActiveTab = 'dashboard' | 'transactions' | 'send-receive' | 'settings';

export function Layout() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const { isConnected } = useWallet();

  const renderContent = () => {
    if (!isConnected) {
      return <WalletConnection />;
    }

    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'transactions':
        return <Transactions />;
      case 'send-receive':
        return <SendReceive />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-800 dark:from-slate-950 dark:via-purple-950 dark:to-slate-900">
      <div className="flex h-screen overflow-hidden">
        {/* Desktop Sidebar */}
        <div className="hidden lg:flex">
          <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>

        {/* Main Content */}
        <main className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 overflow-y-auto custom-scrollbar p-4 lg:p-6">
            {renderContent()}
          </div>
        </main>

        {/* Mobile Bottom Navigation */}
        <div className="lg:hidden">
          <MobileNavigation activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>
      </div>
    </div>
  );
}