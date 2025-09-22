'use client';

import React from 'react';
import { ExternalLink, ArrowUpRight, ArrowDownLeft, ArrowLeftRight, Clock, Copy, Check } from 'lucide-react';
import { Button } from '../ui/button';
import { useState } from 'react';

interface FiltersType {
  status: string;
  type: string;
  dateRange: string;
}

interface TransactionListProps {
  searchTerm: string;
  filters: FiltersType;
}

const mockTransactions = [
  {
    id: '0x1234567890abcdef1234567890abcdef12345678',
    type: 'send',
    token: 'ETH',
    amount: '-0.5',
    usdValue: -1234.56,
    to: '0x742d35Cc6638C0532C0BF2f4F7c4e5D0fE3a9F7A',
    status: 'completed',
    timestamp: '2024-01-15T10:30:00Z',
    gasUsed: '21000',
    gasPrice: '20',
    blockNumber: 18950000
  },
  {
    id: '0x2345678901bcdef22345678901bcdef223456789',
    type: 'receive',
    token: 'USDC',
    amount: '+250.00',
    usdValue: 250.00,
    from: '0x987fcdeb51a2bf43d87654321987fcdeb4321ba',
    status: 'completed',
    timestamp: '2024-01-14T15:45:00Z',
    gasUsed: '65000',
    gasPrice: '18',
    blockNumber: 18948500
  },
  {
    id: '0x3456789012cdef343456789012cdef3434567890',
    type: 'swap',
    token: 'UNI → ETH',
    amount: '50 → 0.125',
    usdValue: -2.5,
    status: 'pending',
    timestamp: '2024-01-14T09:15:00Z',
    gasUsed: '150000',
    gasPrice: '22',
    blockNumber: null
  },
  {
    id: '0x4567890123def4545678901234def454567890123',
    type: 'send',
    token: 'LINK',
    amount: '-25.5',
    usdValue: -340.50,
    to: '0x123456789abcdef123456789abcdef1234567890',
    status: 'failed',
    timestamp: '2024-01-13T14:20:00Z',
    gasUsed: '0',
    gasPrice: '25',
    blockNumber: 18945000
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

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <Button
      size="sm"
      variant="ghost"
      onClick={copyToClipboard}
      className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
    >
      {copied ? (
        <Check className="w-3 h-3 text-green-400" />
      ) : (
        <Copy className="w-3 h-3" />
      )}
    </Button>
  );
}

export function TransactionList({ searchTerm, filters }: TransactionListProps) {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(Math.abs(value));
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const truncateHash = (hash: string, start = 6, end = 4) => {
    return `${hash.slice(0, start)}...${hash.slice(-end)}`;
  };

  // Filter transactions based on search and filters
  const filteredTransactions = mockTransactions.filter(tx => {
    const matchesSearch = !searchTerm || 
      tx.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.token.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (tx.to && tx.to.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (tx.from && tx.from.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatus = filters.status === 'all' || tx.status === filters.status;
    const matchesType = filters.type === 'all' || tx.type === filters.type;

    return matchesSearch && matchesStatus && matchesType;
  });

  return (
    <div className="space-y-3">
      {filteredTransactions.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted/20 flex items-center justify-center">
            <ArrowUpRight className="w-8 h-8 text-muted-foreground" />
          </div>
          <p className="text-muted-foreground">No transactions found</p>
          <p className="text-sm text-muted-foreground mt-1">
            Try adjusting your search or filter criteria
          </p>
        </div>
      ) : (
        filteredTransactions.map((tx) => (
          <div key={tx.id} className="glass p-4 rounded-lg hover:bg-white/5 transition-colors group">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-muted/20 flex items-center justify-center flex-shrink-0">
                {getTransactionIcon(tx.type, tx.status)}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-semibold capitalize">{tx.type}</span>
                  <span className="text-sm font-mono text-muted-foreground">
                    {tx.token}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs capitalize ${getStatusColor(tx.status)}`}>
                    {tx.status}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-muted-foreground mb-2">
                  <div className="flex items-center gap-2 group/hash">
                    <span>Hash:</span>
                    <span className="font-mono">{truncateHash(tx.id)}</span>
                    <CopyButton text={tx.id} />
                  </div>
                  
                  {tx.blockNumber && (
                    <div>
                      <span>Block: </span>
                      <span className="font-mono">{tx.blockNumber.toLocaleString()}</span>
                    </div>
                  )}

                  <div className="flex items-center gap-2 group/address">
                    <span>
                      {tx.type === 'send' ? 'To:' : 
                       tx.type === 'receive' ? 'From:' : 
                       'Contract:'}
                    </span>
                    <span className="font-mono">
                      {truncateHash(tx.to || tx.from || '0x...', 6, 4)}
                    </span>
                    <CopyButton text={tx.to || tx.from || ''} />
                  </div>

                  <div>
                    <span>Gas: </span>
                    <span className="font-mono">{tx.gasUsed} @ {tx.gasPrice} gwei</span>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground">
                  {formatDate(tx.timestamp)}
                </p>
              </div>

              <div className="text-right flex-shrink-0">
                <div className={`font-semibold text-lg mb-1 ${
                  tx.type === 'receive' ? 'text-green-400' : 
                  tx.type === 'send' ? 'text-red-400' : 
                  'text-blue-400'
                }`}>
                  {tx.amount}
                </div>
                <div className="text-sm text-muted-foreground mb-2">
                  {formatCurrency(tx.usdValue)}
                </div>
                
                <Button
                  size="sm"
                  variant="ghost"
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <ExternalLink className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}