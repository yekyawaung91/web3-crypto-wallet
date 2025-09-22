'use client';

import React from 'react';
import { Shield, Palette, Network, Bell, HelpCircle, LogOut } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Switch } from '../ui/switch';
import { useTheme } from '../providers/ThemeProvider';
import { useWallet } from '../providers/WalletProvider';

const settingsGroups = [
  {
    title: 'Appearance',
    icon: Palette,
    settings: [
      { id: 'theme', label: 'Dark Mode', description: 'Use dark theme interface' },
      { id: 'animations', label: 'Animations', description: 'Enable interface animations' },
    ]
  },
  {
    title: 'Security',
    icon: Shield,
    settings: [
      { id: 'biometric', label: 'Biometric Lock', description: 'Use fingerprint or face ID' },
      { id: 'autoLock', label: 'Auto Lock', description: 'Lock wallet after inactivity' },
    ]
  },
  {
    title: 'Notifications',
    icon: Bell,
    settings: [
      { id: 'txNotifications', label: 'Transaction Alerts', description: 'Get notified about transactions' },
      { id: 'priceAlerts', label: 'Price Alerts', description: 'Notify when prices change' },
    ]
  },
  {
    title: 'Network',
    icon: Network,
    settings: [
      { id: 'autoSwitch', label: 'Auto Switch Networks', description: 'Automatically switch when needed' },
      { id: 'testnet', label: 'Show Testnets', description: 'Display test networks' },
    ]
  }
];

export function Settings() {
  const { theme, toggleTheme } = useTheme();
  const { disconnectWallet, address } = useWallet();

  const [settingsState, setSettingsState] = React.useState({
    theme: theme === 'dark',
    animations: true,
    biometric: false,
    autoLock: true,
    txNotifications: true,
    priceAlerts: false,
    autoSwitch: true,
    testnet: false
  });

  const handleSettingChange = (id: string, value: boolean) => {
    setSettingsState(prev => ({ ...prev, [id]: value }));
    
    if (id === 'theme') {
      toggleTheme();
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-violet-500">Settings</h1>
        <p className="text-muted-foreground">Manage your wallet preferences and security</p>
      </div>

      {/* Account Info */}
      <Card className="glass-card p-6">
        <h2 className="text-xl font-bold mb-4">Account Information</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Connected Address</p>
              <p className="text-sm text-muted-foreground font-mono">
                {address?.slice(0, 6)}...{address?.slice(-4)}
              </p>
            </div>
            <Button variant="outline" size="sm" className="glass border-white/20">
              View Full Address
            </Button>
          </div>
        </div>
      </Card>

      {/* Settings Groups */}
      {settingsGroups.map((group) => {
        const Icon = group.icon;
        
        return (
          <Card key={group.title} className="glass-card p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
                <Icon className="w-5 h-5 text-purple-400" />
              </div>
              <h2 className="text-xl font-bold">{group.title}</h2>
            </div>
            
            <div className="space-y-4">
              {group.settings.map((setting) => (
                <div key={setting.id} className="flex items-center justify-between py-2">
                  <div className="flex-1">
                    <p className="font-medium">{setting.label}</p>
                    <p className="text-sm text-muted-foreground">{setting.description}</p>
                  </div>
                  <Switch
                    checked={settingsState[setting.id as keyof typeof settingsState]}
                    onCheckedChange={(checked) => handleSettingChange(setting.id, checked)}
                  />
                </div>
              ))}
            </div>
          </Card>
        );
      })}

      {/* Additional Actions */}
      <Card className="glass-card p-6">
        <h2 className="text-xl font-bold mb-4">Additional Actions</h2>
        <div className="space-y-3">
          <Button variant="ghost" className="w-full justify-start h-auto p-4">
            <HelpCircle className="w-5 h-5 mr-3" />
            <div className="text-left">
              <p className="font-medium">Help & Support</p>
              <p className="text-sm text-muted-foreground">Get help and view documentation</p>
            </div>
          </Button>
          
          <Button 
            variant="ghost" 
            className="w-full justify-start h-auto p-4 text-red-400 hover:bg-red-500/10"
            onClick={disconnectWallet}
          >
            <LogOut className="w-5 h-5 mr-3" />
            <div className="text-left">
              <p className="font-medium">Disconnect Wallet</p>
              <p className="text-sm text-muted-foreground">Sign out and disconnect your wallet</p>
            </div>
          </Button>
        </div>
      </Card>

      {/* Version Info */}
      <Card className="glass-card p-4 text-center">
        <p className="text-sm text-muted-foreground">
          CryptoWallet Pro v2.1.0
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          Built with ❤️ for the decentralized future
        </p>
      </Card>
    </div>
  );
}