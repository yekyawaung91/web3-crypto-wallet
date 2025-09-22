'use client';

import React from 'react';
import { 
  LayoutDashboard, 
  ArrowUpDown, 
  History, 
  Settings
} from 'lucide-react';
import { ActiveTab } from './Layout';
import { useWallet } from '../providers/WalletProvider';

interface MobileNavigationProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', icon: History },
  { id: 'send-receive', label: 'Send', icon: ArrowUpDown },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function MobileNavigation({ activeTab, setActiveTab }: MobileNavigationProps) {
  const { isConnected } = useWallet();

  if (!isConnected) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 glass-card m-4 mt-0 rounded-t-2xl border-t">
      <nav className="flex items-center justify-around py-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as ActiveTab)}
              className={`flex flex-col items-center gap-1 px-4 py-3 rounded-lg transition-all duration-200 min-w-0 ${
                isActive
                  ? 'text-purple-400'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-purple-400' : ''}`} />
              <span className="text-xs font-medium truncate">{item.label}</span>
              {isActive && (
                <div className="w-1 h-1 rounded-full bg-purple-400" />
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
}