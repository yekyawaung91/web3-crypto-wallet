'use client';

import React, { useState } from 'react';
import { Copy, Check, QrCode, Share } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { useWallet } from '../providers/WalletProvider';

export function ReceiveForm() {
  const { address, network } = useWallet();
  const [copied, setCopied] = useState(false);
  const [customAmount, setCustomAmount] = useState('');

  const copyToClipboard = async () => {
    if (address) {
      try {
        await navigator.clipboard.writeText(address);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.error('Failed to copy:', err);
      }
    }
  };

  const shareAddress = async () => {
    if (navigator.share && address) {
      try {
        await navigator.share({
          title: 'My Wallet Address',
          text: 'Send crypto to this address:',
          url: address,
        });
      } catch (err) {
        console.error('Error sharing:', err);
      }
    }
  };

  const generatePaymentLink = () => {
    const amount = customAmount ? `?amount=${customAmount}` : '';
    return `https://wallet.example.com/pay/${address}${amount}`;
  };

  return (
    <div className="space-y-6">
      {/* Wallet Address */}
      <Card className="glass p-6 text-center border-white/10">
        <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-purple-500 via-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center">
          <QrCode className="w-16 h-16 text-white" />
        </div>
        
        <h3 className="text-lg font-semibold mb-2">Your {network.toUpperCase()} Address</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Share this address to receive payments
        </p>
        
        <div className="relative mb-4">
          <Input
            value={address || ''}
            readOnly
            className="glass border-white/20 font-mono text-center pr-16"
          />
          <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex gap-1">
            <Button
              size="sm"
              variant="ghost"
              onClick={copyToClipboard}
              className="h-8 w-8 p-0"
            >
              {copied ? (
                <Check className="w-4 h-4 text-green-400" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
            </Button>
           {typeof navigator !== "undefined" && "share" in navigator && (
              <Button
                size="sm"
                variant="ghost"
                onClick={shareAddress}
                className="h-8 w-8 p-0"
              >
                <Share className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
        
        <div className="flex gap-2">
          <Button onClick={copyToClipboard} className="flex-1" variant="outline">
            {copied ? (
              <>
                <Check className="w-4 h-4 mr-2" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 mr-2" />
                Copy Address
              </>
            )}
          </Button>
        </div>
      </Card>

      {/* Payment Request */}
      <Card className="glass p-6 border-white/10">
        <h3 className="text-lg font-semibold mb-4">Create Payment Request</h3>
        
        <div className="space-y-4">
          <div>
            <Label htmlFor="request-amount">Amount (Optional)</Label>
            <Input
              id="request-amount"
              placeholder="0.0"
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
              className="glass border-white/20"
            />
          </div>
          
          {customAmount && (
            <div className="glass p-4 rounded-lg">
              <p className="text-sm text-muted-foreground mb-2">Payment Link:</p>
              <div className="relative">
                <Input
                  value={generatePaymentLink()}
                  readOnly
                  className="glass border-white/20 font-mono text-xs pr-10"
                />
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => navigator.clipboard.writeText(generatePaymentLink())}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0"
                >
                  <Copy className="w-3 h-3" />
                </Button>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Security Notice */}
      <Card className="glass p-4 border-yellow-500/30">
        <div className="flex gap-3">
          <div className="w-6 h-6 rounded-full bg-yellow-500/20 flex items-center justify-center flex-shrink-0">
            <span className="text-yellow-400 text-sm">!</span>
          </div>
          <div>
            <h4 className="font-medium text-yellow-400 mb-1">Security Tips</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Only share your address with trusted senders</li>
              <li>• Double-check the network matches the sender`s network</li>
              <li>• Small test transactions are recommended for large amounts</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}