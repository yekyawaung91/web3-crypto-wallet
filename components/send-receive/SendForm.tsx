'use client';

import React, { useState } from 'react';
import { AlertCircle, ArrowRight, CheckCircle, Loader2 } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card } from '../ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { useWallet } from '../providers/WalletProvider';

const mockTokens = [
  { symbol: 'ETH', name: 'Ethereum', balance: '2.5847', icon: '⟠' },
  { symbol: 'USDC', name: 'USD Coin', balance: '1250.00', icon: '💰' },
  { symbol: 'LINK', name: 'Chainlink', balance: '84.32', icon: '🔗' },
  { symbol: 'UNI', name: 'Uniswap', balance: '15.67', icon: '🦄' }
];

export function SendForm() {
  const { address, balance, network } = useWallet();
  const [formData, setFormData] = useState({
    recipient: '',
    amount: '',
    token: 'ETH'
  });
  const [isValidating, setIsValidating] = useState(false);
  const [isValid, setIsValid] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [gasEstimate, setGasEstimate] = useState<string | null>(null);

  const selectedToken = mockTokens.find(t => t.symbol === formData.token);

  const validateAddress = async (address: string) => {
    setIsValidating(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const isValidAddress = /^0x[a-fA-F0-9]{40}$/.test(address);
    setIsValid(isValidAddress);
    setIsValidating(false);
    
    if (!isValidAddress && address.length > 0) {
      setErrors(prev => ({ ...prev, recipient: 'Invalid Ethereum address' }));
    } else {
      setErrors(prev => ({ ...prev, recipient: '' }));
    }
  };

  const estimateGas = async () => {
    if (formData.amount && formData.recipient && isValid) {
      await new Promise(resolve => setTimeout(resolve, 500));
      setGasEstimate('0.003');
    }
  };

  React.useEffect(() => {
    if (formData.recipient) {
      validateAddress(formData.recipient);
    }
  }, [formData.recipient]);

  React.useEffect(() => {
    estimateGas();
  }, [formData.amount, formData.recipient, isValid]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Sending transaction:', formData);
  };

  const setMaxAmount = () => {
    if (selectedToken) {
      setFormData(prev => ({ ...prev, amount: selectedToken.balance }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Token Selection */}
      <div>
        <Label htmlFor="token">Token</Label>
        <Select value={formData.token} onValueChange={(value) => setFormData(prev => ({ ...prev, token: value }))}>
          <SelectTrigger className="glass border-white/20">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="glass-card border-white/20">
            {mockTokens.map((token) => (
              <SelectItem key={token.symbol} value={token.symbol}>
                <div className="flex items-center gap-3">
                  <span className="text-lg">{token.icon}</span>
                  <div>
                    <span className="font-medium">{token.symbol}</span>
                    <span className="text-sm text-muted-foreground ml-2">
                      Balance: {token.balance}
                    </span>
                  </div>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Recipient Address */}
      <div>
        <Label htmlFor="recipient">Recipient Address</Label>
        <div className="relative">
          <Input
            id="recipient"
            placeholder="0x..."
            value={formData.recipient}
            onChange={(e) => setFormData(prev => ({ ...prev, recipient: e.target.value }))}
            className={`glass border-white/20 pr-10 font-mono ${
              errors.recipient ? 'border-red-500/50' : isValid ? 'border-green-500/50' : ''
            }`}
          />
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
            {isValidating ? (
              <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
            ) : isValid ? (
              <CheckCircle className="w-4 h-4 text-green-400" />
            ) : errors.recipient ? (
              <AlertCircle className="w-4 h-4 text-red-400" />
            ) : null}
          </div>
        </div>
        {errors.recipient && (
          <p className="text-sm text-red-400 mt-2">{errors.recipient}</p>
        )}
      </div>

      {/* Amount */}
      <div>
        <div className="flex justify-between items-center mb-2">
          <Label htmlFor="amount">Amount</Label>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={setMaxAmount}
            className="text-purple-400 hover:text-purple-300 h-auto p-0"
          >
            Max: {selectedToken?.balance} {selectedToken?.symbol}
          </Button>
        </div>
        <Input
          id="amount"
          placeholder="0.0"
          value={formData.amount}
          onChange={(e) => setFormData(prev => ({ ...prev, amount: e.target.value }))}
          className="glass border-white/20 text-lg"
        />
        {formData.amount && selectedToken && (
          <p className="text-sm text-muted-foreground mt-2">
            ≈ ${(parseFloat(formData.amount) * 2500).toFixed(2)} USD
          </p>
        )}
      </div>

      {/* Transaction Summary */}
      {gasEstimate && formData.amount && formData.recipient && isValid && (
        <Card className="glass p-4 border-white/10">
          <h3 className="font-semibold mb-3">Transaction Summary</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Amount:</span>
              <span>{formData.amount} {formData.token}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Network Fee:</span>
              <span>{gasEstimate} ETH (~$7.50)</span>
            </div>
            <div className="border-t border-white/10 pt-2 flex justify-between font-semibold">
              <span>Total Cost:</span>
              <span>
                {formData.token === 'ETH' 
                  ? (parseFloat(formData.amount) + parseFloat(gasEstimate)).toFixed(6)
                  : formData.amount
                } {formData.token}
                {formData.token !== 'ETH' && <span className="text-muted-foreground"> + {gasEstimate} ETH</span>}
              </span>
            </div>
          </div>
        </Card>
      )}

      {/* Submit Button */}
      <Button 
        type="submit" 
        className="w-full bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600"
        disabled={!formData.amount || !formData.recipient || !isValid}
      >
        <ArrowRight className="w-4 h-4 mr-2" />
        Send {formData.token}
      </Button>
    </form>
  );
}