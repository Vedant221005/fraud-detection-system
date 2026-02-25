'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Badge } from './ui/Badge';
import { Progress } from './ui/Progress';
import { formatProbability } from '@/lib/utils';

interface ResultCardProps {
  fraudProbability: number;
  riskLevel: 'High' | 'Low';
  confidence: string;
  amount?: number;
  time?: number;
}

export default function ResultCard({
  fraudProbability,
  riskLevel,
  confidence,
  amount,
  time,
}: ResultCardProps) {
  const isHighRisk = riskLevel === 'High';
  const riskColor = isHighRisk ? 'text-red-400' : 'text-green-400';
  const riskBg = isHighRisk ? 'from-red-500/20 to-red-600/10' : 'from-green-500/20 to-green-600/10';
  const borderColor = isHighRisk ? 'border-red-500/30' : 'border-green-500/30';

  return (
    <Card className={`border-2 bg-gradient-to-br ${riskBg} ${borderColor}`}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className={riskColor}>Fraud Detection Result</CardTitle>
          <Badge variant={isHighRisk ? 'destructive' : 'success'}>
            {riskLevel} Risk
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Main Probability Display */}
        <div className="flex items-center justify-center">
          <div className="text-center">
            <div className="text-5xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
              {formatProbability(fraudProbability)}
            </div>
            <p className="text-sm text-gray-400 mt-2">Fraud Probability</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-400">Confidence Level</span>
            <span className="text-gray-300 capitalize font-medium">{confidence}</span>
          </div>
          <Progress
            value={fraudProbability}
            max={1}
            indicatorClassName={
              isHighRisk
                ? 'bg-gradient-to-r from-red-500 to-red-600'
                : 'bg-gradient-to-r from-green-500 to-green-600'
            }
          />
        </div>

        {/* Risk Assessment */}
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-lg bg-[#2d3748] p-4">
            <p className="text-xs text-gray-400 mb-1">Risk Level</p>
            <p className={`text-lg font-bold ${riskColor}`}>{riskLevel}</p>
          </div>
          <div className="rounded-lg bg-[#2d3748] p-4">
            <p className="text-xs text-gray-400 mb-1">Recommendation</p>
            <p className="text-lg font-bold text-blue-400">
              {isHighRisk ? '⚠ Review' : '✓ Safe'}
            </p>
          </div>
        </div>

        {/* Transaction Details */}
        {(amount !== undefined || time !== undefined) && (
          <div className="border-t border-[#2d3748] pt-4">
            <p className="text-xs text-gray-400 mb-3 uppercase font-semibold">Transaction Details</p>
            <div className="space-y-2 text-sm">
              {amount !== undefined && (
                <div className="flex justify-between">
                  <span className="text-gray-400">Amount:</span>
                  <span className="text-white font-medium">${amount.toFixed(2)}</span>
                </div>
              )}
              {time !== undefined && (
                <div className="flex justify-between">
                  <span className="text-gray-400">Time (seconds):</span>
                  <span className="text-white font-medium">{time.toFixed(0)}s</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Action Recommendations */}
        <div className={`rounded-lg border p-4 ${
          isHighRisk
            ? 'border-red-500/30 bg-red-500/5'
            : 'border-green-500/30 bg-green-500/5'
        }`}>
          <p className="text-xs font-semibold text-gray-400 mb-2">RECOMMENDATION</p>
          <p className={`text-sm ${riskColor}`}>
            {isHighRisk
              ? 'This transaction shows signs of fraudulent activity. Please verify with the cardholder immediately.'
              : 'This transaction appears legitimate. No action required.'}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
