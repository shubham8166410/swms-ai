'use client';

import { useState } from 'react';
import { TRADES } from '@/lib/constants/trades';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

interface StepTradeProps {
  onSelect: (tradeId: string) => void;
}

export function StepTrade({ onSelect }: StepTradeProps) {
  const [customTrade, setCustomTrade] = useState('');
  const [showCustom, setShowCustom] = useState(false);

  const standardTrades = TRADES.filter((t) => t.id !== 'other');

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">What&apos;s your trade?</h2>
      <p className="text-gray-500 mb-6">Select your trade to get a tailored SWMS.</p>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
        {standardTrades.map((trade) => (
          <Card
            key={trade.id}
            onClick={() => onSelect(trade.id)}
            className="p-4 flex flex-col items-center gap-2 text-center"
          >
            <span className="text-3xl">{trade.emoji}</span>
            <span className="text-sm font-medium text-gray-800">{trade.label}</span>
          </Card>
        ))}
        <Card
          onClick={() => setShowCustom(true)}
          className="p-4 flex flex-col items-center gap-2 text-center"
        >
          <span className="text-3xl">🛠️</span>
          <span className="text-sm font-medium text-gray-800">Other</span>
        </Card>
      </div>

      {showCustom && (
        <div className="mt-4 space-y-3">
          <input
            type="text"
            value={customTrade}
            onChange={(e) => setCustomTrade(e.target.value)}
            placeholder="Enter your trade (e.g. Glazier, Insulator)"
            className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 text-base focus:border-orange-500 focus:outline-none"
            autoFocus
          />
          <Button
            variant="primary"
            size="lg"
            className="w-full"
            disabled={customTrade.trim().length < 2}
            onClick={() => onSelect(customTrade.trim().toLowerCase())}
          >
            Continue
          </Button>
        </div>
      )}
    </div>
  );
}
