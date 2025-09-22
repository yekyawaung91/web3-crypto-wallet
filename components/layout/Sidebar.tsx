'use client';

import React from 'react';
import { 
  LayoutDashboard, 
  ArrowUpDown, 
  History, 
  Settings, 
  Wallet,
  Sun,
  Moon,
  LogOut
} from 'lucide-react';
import { ActiveTab } from './Layout';
import { useWallet } from '../providers/WalletProvider';
import { useTheme } from '../providers/ThemeProvider';

interface SidebarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
}

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', icon: History },
  { id: 'send-receive', label: 'Send & Receive', icon: ArrowUpDown },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const { isConnected, address, disconnectWallet } = useWallet();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="w-64 h-full glass-card m-4 mr-0 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg crypto-gradient flex items-center justify-center">
            <Wallet className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold text-gradient">CryptoWallet</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <div className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as ActiveTab)}
                disabled={!isConnected}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-500/20 to-blue-500/20 text-purple-400 border border-purple-500/30'
                    : isConnected 
                      ? 'hover:bg-white/10 text-muted-foreground hover:text-foreground'
                      : 'text-muted-foreground/50 cursor-not-allowed'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-purple-400' : ''}`} />
                <span className="font-medium">{item.label}</span>
                {isActive && (
                  <div className="ml-auto w-2 h-2 rounded-full bg-purple-400" />
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* User Info & Actions */}
      {isConnected && (
        <div className="p-4 border-t border-white/10 space-y-3">
          <div className="px-4 py-3 glass rounded-lg">
            <p className="text-xs text-blue-200 dark:text-blue-400 mb-1">Connected Address</p>
            <p className="text-sm font-mono text-white dark:text-slate-300">
              {address?.slice(0, 6)}...{address?.slice(-4)}
            </p>
          </div>
          
          <div className="flex gap-2">
            <button
              onClick={toggleTheme}
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors text-sm"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            
            <button
              onClick={disconnectWallet}
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg hover:bg-red-500/20 hover:text-red-400 transition-colors text-sm text-muted-foreground"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}