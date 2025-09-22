'use client';

import React from 'react';
import { Send, Download, ArrowUpDown, QrCode } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';

const actions = [
  {
    id: 'send',
    label: 'Send',
    icon: Send,
    color: 'from-blue-500 to-cyan-500',
    description: 'Send crypto to another wallet'
  },
  {
    id: 'receive',
    label: 'Receive',
    icon: Download,
    color: 'from-green-500 to-emerald-500',
    description: 'Receive crypto payments'
  },
  {
    id: 'swap',
    label: 'Swap',
    icon: ArrowUpDown,
    color: 'from-purple-500 to-pink-500',
    description: 'Exchange tokens instantly'
  },
  {
    id: 'qr',
    label: 'QR Code',
    icon: QrCode,
    color: 'from-orange-500 to-red-500',
    description: 'Share your wallet address'
  }
];

export function QuickActions() {
  return (
    <Card className="glass-card p-6">
      <h2 className="text-xl font-bold mb-6 text-white dark:text-slate-300">Quick Actions</h2>
      
      <div className="grid grid-cols-2 gap-3">
        {actions.map((action) => {
          const Icon = action.icon;
          
          return (
            <Button
              key={action.id}
              variant="ghost"
              className="h-auto p-4 flex flex-col items-center gap-3 hover:bg-white/10 group"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${action.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <div className="text-center">
                <p className="font-semibold text-sm text-blue-200 dark:text-blue-400">{action.label}</p>
                <p className="text-xs text-white dark:text-slate-300 mt-1 hidden sm:block">
                  {action.description}
                </p>
              </div>
            </Button>
          );
        })}
      </div>
    </Card>
  );
}