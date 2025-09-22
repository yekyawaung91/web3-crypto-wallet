'use client';

import React from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { Button } from '../ui/button';
import { useWallet } from '../providers/WalletProvider';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import Image from 'next/image';

const networks = [
  {
    id: 'ethereum',
    name: 'Ethereum',
    icon: 'eth.png',
    color: 'text-blue-400'
  },
  {
    id: 'solana',
    name: 'Solana',
    icon: 'sol.png',
    color: 'text-purple-400'
  },
  {
    id: 'binance',
    name: 'Binance',
    icon: 'bnb.png',
    color: 'text-yellow-400'
  },
  {
    id: 'Bitcoin',
    name: 'bitcoin',
    icon: 'btc.png',
    color: 'text-blue-300'
  }
];

export function NetworkSelector() {
  const { network, switchNetwork, isLoading } = useWallet();
  
  const currentNetwork = networks.find(n => n.id === network);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="outline" 
          className="glass border-white/20 hover:bg-white/10"
          disabled={isLoading}
        >
          <span className={`text-lg mr-2 ${currentNetwork?.color}`}>
            <Image src={`assets/icons/${currentNetwork?.icon}`} alt="" width={20} height={20}/>
          </span>
          <span>{currentNetwork?.name}</span>
          <ChevronDown className="w-4 h-4 ml-2" />
        </Button>
      </DropdownMenuTrigger>
      
      <DropdownMenuContent className="glass-card border-white/20 w-48">
        {networks.map((net) => (
          <DropdownMenuItem
            key={net.id}
            onClick={() => switchNetwork(net.id as any)}
            className="flex items-center gap-3 cursor-pointer hover:bg-white/10"
          >
            <span className={`text-lg ${net.color}`}>
              <Image src={`assets/icons/${net.icon}`} alt="" width={20} height={20}/>
            </span>
            <span className="flex-1">{net.name}</span>
            {network === net.id && (
              <Check className="w-4 h-4 text-green-400" />
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}