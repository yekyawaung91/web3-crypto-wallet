'use client';

import React, { useState } from 'react';
import { Send, Download } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import { SendForm } from './SendForm';
import { ReceiveForm } from './ReceiveForm';

export function SendReceive() {
  const [activeTab, setActiveTab] = useState<'send' | 'receive'>('send');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-violet-500">Send & Receive</h1>
        <p className="text-muted-foreground">Transfer crypto securely and easily</p>
      </div>

      <div className="max-w-2xl mx-auto">
        <Card className="glass-card p-6">
          {/* Tab Navigation */}
          <div className="flex mb-8">
            <div className="flex bg-muted/10 rounded-lg p-1 w-full">
              <button
                onClick={() => setActiveTab('send')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg transition-all ${
                  activeTab === 'send'
                    ? 'bg-gradient-to-r from-red-500/20 to-pink-500/20 text-red-400 border border-red-500/30'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Send className="w-5 h-5" />
                <span className="font-medium">Send</span>
              </button>
              
              <button
                onClick={() => setActiveTab('receive')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg transition-all ${
                  activeTab === 'receive'
                    ? 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-400 border border-green-500/30'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Download className="w-5 h-5" />
                <span className="font-medium">Receive</span>
              </button>
            </div>
          </div>

          {/* Tab Content */}
          {activeTab === 'send' ? <SendForm /> : <ReceiveForm />}
        </Card>
      </div>
    </div>
  );
}