'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/Card';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { predictFraud, Transaction } from '@/lib/api';
import { usePredictions } from '@/context/PredictionContext';
import { cn } from '@/lib/utils';

interface TransactionFormProps {
  onPrediction?: (prediction: any) => void;
}

export default function TransactionForm({ onPrediction }: TransactionFormProps) {
  const { addPrediction } = usePredictions();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    Time: 0,
    V1: 0, V2: 0, V3: 0, V4: 0, V5: 0, V6: 0, V7: 0, V8: 0, V9: 0,
    V10: 0, V11: 0, V12: 0, V13: 0, V14: 0, V15: 0, V16: 0, V17: 0, V18: 0, V19: 0,
    V20: 0, V21: 0, V22: 0, V23: 0, V24: 0, V25: 0, V26: 0, V27: 0, V28: 0,
    Amount: 0,
  });

  const [showAllFields, setShowAllFields] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: parseFloat(value) || 0,
    }));
  };

  const handleRandomFill = () => {
    setFormData({
      Time: Math.random() * 172800,
      V1: (Math.random() - 0.5) * 10,
      V2: (Math.random() - 0.5) * 10,
      V3: (Math.random() - 0.5) * 10,
      V4: (Math.random() - 0.5) * 10,
      V5: (Math.random() - 0.5) * 10,
      V6: (Math.random() - 0.5) * 10,
      V7: (Math.random() - 0.5) * 10,
      V8: (Math.random() - 0.5) * 10,
      V9: (Math.random() - 0.5) * 10,
      V10: (Math.random() - 0.5) * 10,
      V11: (Math.random() - 0.5) * 10,
      V12: (Math.random() - 0.5) * 10,
      V13: (Math.random() - 0.5) * 10,
      V14: (Math.random() - 0.5) * 10,
      V15: (Math.random() - 0.5) * 10,
      V16: (Math.random() - 0.5) * 10,
      V17: (Math.random() - 0.5) * 10,
      V18: (Math.random() - 0.5) * 10,
      V19: (Math.random() - 0.5) * 10,
      V20: (Math.random() - 0.5) * 10,
      V21: (Math.random() - 0.5) * 10,
      V22: (Math.random() - 0.5) * 10,
      V23: (Math.random() - 0.5) * 10,
      V24: (Math.random() - 0.5) * 10,
      V25: (Math.random() - 0.5) * 10,
      V26: (Math.random() - 0.5) * 10,
      V27: (Math.random() - 0.5) * 10,
      V28: (Math.random() - 0.5) * 10,
      Amount: Math.random() * 2500,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const prediction = await predictFraud(formData as Transaction);
      
      addPrediction({
        fraud_probability: prediction.fraud_probability,
        risk_level: prediction.risk_level,
        confidence: prediction.confidence,
        formData: {
          Time: formData.Time,
          Amount: formData.Amount,
        },
      });

      onPrediction?.(prediction);
      setSuccess(true);

      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Prediction failed');
    } finally {
      setLoading(false);
    }
  };

  const visibleFields = ['Time', 'Amount', 'V1', 'V2', 'V3', 'V4', 'V5'] as const;

  return (
    <Card className="border-blue-500/20 bg-gradient-to-br from-[#1a202c] to-[#0f1419]">
      <CardHeader>
        <CardTitle>Transaction Analysis</CardTitle>
        <CardDescription>
          Enter transaction details to check for fraud probability
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Always visible fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Time <span className="text-red-400">*</span>
              </label>
              <Input
                type="number"
                name="Time"
                value={formData.Time}
                onChange={handleInputChange}
                step="0.01"
                placeholder="Transaction time"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Amount (USD) <span className="text-red-400">*</span>
              </label>
              <Input
                type="number"
                name="Amount"
                value={formData.Amount}
                onChange={handleInputChange}
                step="0.01"
                placeholder="Transaction amount"
                required
              />
            </div>
          </div>

          {/* PCA Features (V1-V28) */}
          <div className={cn(
            'space-y-4 rounded-lg border border-[#2d3748] p-4 bg-[#2d3748]/30',
            'transition-all duration-300 ease-in-out'
          )}>
            <button
              type="button"
              onClick={() => setShowAllFields(!showAllFields)}
              className="w-full text-left text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors duration-200"
            >
              {showAllFields ? '▼ Hide PCA Features (V1-V28)' : '▶ Show PCA Features (V1-V28)'}
            </button>

            {showAllFields && (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 pt-2">
                {Array.from({ length: 28 }, (_, i) => `V${i + 1}` as const).map(field => (
                  <div key={field}>
                    <label className="block text-xs font-medium text-gray-400 mb-1">
                      {field}
                    </label>
                    <Input
                      type="number"
                      name={field}
                      value={formData[field as keyof typeof formData]}
                      onChange={handleInputChange}
                      step="0.01"
                      placeholder="0"
                      className="h-8 text-xs"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Messages */}
          {error && (
            <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3">
              <p className="text-sm text-red-400">{error}</p>
            </div>
          )}

          {success && (
            <div className="rounded-lg border border-green-500/30 bg-green-500/10 p-3">
              <p className="text-sm text-green-400">✓ Prediction completed!</p>
            </div>
          )}

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <Button
              type="submit"
              disabled={loading}
              className="flex-1"
            >
              {loading ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-gray-300 border-t-white"></div>
                  Analyzing...
                </>
              ) : (
                'Analyze Transaction'
              )}
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={handleRandomFill}
              disabled={loading}
            >
              Random Data
            </Button>
          </div>

          <p className="text-xs text-gray-500 text-center">
            All 30 features are required for accurate prediction
          </p>
        </form>
      </CardContent>
    </Card>
  );
}
