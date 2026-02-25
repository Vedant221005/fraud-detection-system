'use client';

import React, { useState } from 'react';
import TransactionForm from '@/components/TransactionForm';
import ResultCard from '@/components/ResultCard';
import { usePredictions } from '@/context/PredictionContext';

interface Prediction {
  fraud_probability: number;
  risk_level: 'High' | 'Low';
  confidence: string;
  formData?: {
    Time: number;
    Amount: number;
  };
}

export default function HomePage() {
  const [latestPrediction, setLatestPrediction] = useState<Prediction | null>(null);

  const handlePrediction = (prediction: Prediction) => {
    setLatestPrediction(prediction);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-[#0f1419] via-[#1a1f2e] to-[#0f1419] py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 bg-clip-text text-transparent mb-4">
            Fraud Detection Engine
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Advanced machine learning-powered system to detect and prevent credit card fraud in real-time
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-1">
            <div className="sticky top-20">
              <TransactionForm onPrediction={handlePrediction} />
            </div>
          </div>

          {/* Result Section */}
          <div className="lg:col-span-2">
            {latestPrediction ? (
              <div className="space-y-6">
                <ResultCard
                  fraudProbability={latestPrediction.fraud_probability}
                  riskLevel={latestPrediction.risk_level}
                  confidence={latestPrediction.confidence}
                  amount={latestPrediction.formData?.Amount}
                  time={latestPrediction.formData?.Time}
                />

                {/* Quick Tips */}
                <div className="rounded-xl border border-blue-500/20 bg-gradient-to-br from-blue-500/10 to-blue-600/5 p-6">
                  <h3 className="text-lg font-semibold text-white mb-3">How It Works</h3>
                  <ul className="space-y-2 text-sm text-gray-400">
                    <li className="flex gap-2">
                      <span className="text-blue-400">→</span>
                      <span><strong>Enter</strong> transaction details or use random data</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-blue-400">→</span>
                      <span><strong>Analyze</strong> the transaction with our ML model</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-blue-400">→</span>
                      <span><strong>Review</strong> fraud probability and risk assessment</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-blue-400">→</span>
                      <span><strong>Check</strong> dashboard for historical data</span>
                    </li>
                  </ul>
                </div>
              </div>
            ) : (
              <div className="rounded-xl border-2 border-dashed border-[#2d3748] bg-[#1a202c]/50 p-12 text-center">
                <div className="mb-4 text-4xl">🔍</div>
                <h2 className="text-xl font-semibold text-white mb-2">Ready to Detect Fraud?</h2>
                <p className="text-gray-400 mb-6">
                  Fill in the transaction form on the left to get started. The model will instantly analyze
                  the transaction and provide a fraud probability score.
                </p>
                <p className="text-sm text-gray-500">
                  Tip: Click "Random Data" to auto-fill the form with test values
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
