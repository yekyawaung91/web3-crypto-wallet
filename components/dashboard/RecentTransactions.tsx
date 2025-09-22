'use client';

import React from 'react';
import { ExternalLink, ArrowUpRight, ArrowDownLeft, ArrowLeftRight, Clock } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';

const mockTransactions = [
  {
    id: '0x3456...7890',
    type: 'swap',
    token: 'UNI → ETH',
    amount: '50 → 0.125',
    usdValue: -2.5,
    status: 'pending',
    timestamp: '1 min ago',
    hash: '0x3456789012cdef34'
  },
  {
    id: '0x1234...5678',
    type: 'send',
    token: 'ETH',
    amount: '-0.5',
    usdValue: -1234.56,
    to: '0x742d35Cc...3a9F7A',
    status: 'completed',
    timestamp: '2 hours ago',
    hash: '0x1234567890abcdef'
  },
  {
    id: '0x2345...6789',
    type: 'receive',
    token: 'USDC',
    amount: '+250.00',
    usdValue: 250.00,
    from: '0x987fcdeb...4321ba',
    status: 'completed',
    timestamp: '5 hours ago',
    hash: '0x2345678901bcdef2'
  },
  {
    id: '0x3456...7890',
    type: 'swap',
    token: 'UNI → ETH',
    amount: '50 → 0.125',
    usdValue: -2.5,
    status: 'completed',
    timestamp: '1 day ago',
    hash: '0x3456789012cdef34'
  }
];

const getTransactionIcon = (type: string, status: string) => {
  if (status === 'pending') {
    return <Clock className="w-6 h-6 text-yellow-400 animate-pulse" />;
  }
  
  switch (type) {
    case 'send':
      return <ArrowUpRight className="w-6 h-6 text-red-400" />;
    case 'receive':
      return <ArrowDownLeft className="w-6 h-6 text-green-400" />;
    case 'swap':
      return <ArrowLeftRight className="w-6 h-6 text-blue-400" />;
    default:
      return <ArrowUpRight className="w-6 h-6" />;
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'completed':
      return 'text-green-400 bg-green-400/10';
    case 'pending':
      return 'text-yellow-400 bg-yellow-400/10';
    case 'failed':
      return 'text-red-400 bg-red-400/10';
    default:
      return 'text-muted-foreground bg-muted/10';
  }
};

export function RecentTransactions() {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(Math.abs(value));
  };

  return (
    <Card className="glass-card p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white dark:text-slate-300">Recent Transactions</h2>
        <Button variant="ghost" size="sm" className="text-purple-400 hover:text-purple-300">
          View All
        </Button>
      </div>

      <div className="space-y-4">
        {mockTransactions.map((tx) => (
          <div key={tx.id} className="flex items-center gap-4 p-4 glass rounded-lg hover:bg-white/5 transition-colors group">
            <div className="w-10 h-10 rounded-full bg-muted/20 flex items-center justify-center ">
              {getTransactionIcon(tx.type, tx.status)}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-semibold capitalize text-blue-200 dark:text-blue-400">{tx.type}</span>
                <span className="text-sm font-mono text-white dark:text-slate-300">
                  {tx.token}
                </span>
                <span className={`px-2 py-1 rounded-full text-xs capitalize text-white dark:text-slate-300 ${getStatusColor(tx.status)}`}>
                  {tx.status}
                </span>
              </div>
              
              <div className="flex items-center gap-2 text-sm text-white dark:text-slate-300">
                <span>{tx.timestamp}</span>
                <span>•</span>
                <span className="font-mono truncate">
                  {tx.type === 'send' ? `To: ${tx.to}` : 
                   tx.type === 'receive' ? `From: ${tx.from}` : 
                   'Swap Transaction'}
                </span>
              </div>
            </div>

            <div className="text-right flex-shrink-0">
              <div className={`font-semibold ${
                tx.type === 'receive' ? 'text-green-400' : 
                tx.type === 'send' ? 'text-red-400' : 
                'text-blue-400'
              }`}>
                {tx.amount}
              </div>
              <div className="text-sm text-white dark:text-slate-300">
                {formatCurrency(tx.usdValue)}
              </div>
            </div>

            <Button
              size="sm"
              variant="ghost"
              className="opacity-0 group-hover:opacity-100 transition-opacity hover:text-blue-600 
    dark:hover:text-blue-400 hover:bg-slate-800"
            >
              <ExternalLink className="w-4 h-4 text-white dark:text-blue-300" />
            </Button>
          </div>
        ))}
      </div>

      {mockTransactions.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted/20 flex items-center justify-center">
            <ArrowUpRight className="w-8 h-8 text-muted-foreground" />
          </div>
          <p className="text-muted-foreground">No transactions yet</p>
          <p className="text-sm text-muted-foreground mt-1">
            Your transaction history will appear here
          </p>
        </div>
      )}
    </Card>
  );
}