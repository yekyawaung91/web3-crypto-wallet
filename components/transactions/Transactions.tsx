'use client';

import React, { useState } from 'react';
import { Search, Filter, Download, ExternalLink } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { TransactionList } from './TransactionList';
import { TransactionFilters } from './TransactionFilters';

export function Transactions() {
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    status: 'all',
    type: 'all',
    dateRange: 'all'
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-violet-500">Transactions</h1>
          <p className="text-muted-foreground">View and manage your transaction history</p>
        </div>
        
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="glass border-white/20">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            className="glass border-white/20"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter className="w-4 h-4 mr-2" />
            Filters
          </Button>
        </div>
      </div>

      <Card className="glass-card p-6">
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search transactions by hash, address, or token..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 glass border-white/20"
            />
          </div>
        </div>

        {showFilters && (
          <TransactionFilters 
            filters={filters} 
            onFiltersChange={setFilters}
          />
        )}

        <TransactionList 
          searchTerm={searchTerm} 
          filters={filters}
        />
      </Card>
    </div>
  );
}