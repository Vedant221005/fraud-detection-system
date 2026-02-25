'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import RiskChart from '@/components/RiskChart';
import { usePredictions } from '@/context/PredictionContext';
import Link from 'next/link';

export default function DashboardPage() {
  const predictions = usePredictions();
  const totalPredictions = predictions.getTotalPredictions();
  const highRiskCount = predictions.getHighRiskCount();
  const lowRiskCount = predictions.getLowRiskCount();

  const allPredictions = predictions.predictions;

  const recentPredictions = allPredictions.slice(0, 5);

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-b from-[#0f1419] via-[#1a1f2e] to-[#0f1419] py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent mb-2">
            Dashboard
          </h1>
          <p className="text-gray-400">Real-time fraud detection analytics and statistics</p>
        </div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Total Predictions */}
          <Card className="border-blue-500/20 bg-gradient-to-br from-blue-500/10 to-blue-600/5">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-400">Total Predictions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-white">{totalPredictions}</div>
              <p className="text-xs text-gray-400 mt-2">Transactions analyzed</p>
            </CardContent>
          </Card>

          {/* High Risk Count */}
          <Card className="border-red-500/20 bg-gradient-to-br from-red-500/10 to-red-600/5">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-400">High Risk</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-red-400">{highRiskCount}</div>
              <p className="text-xs text-gray-400 mt-2">
                {totalPredictions > 0 ? ((highRiskCount / totalPredictions) * 100).toFixed(1) : 0}% of total
              </p>
            </CardContent>
          </Card>

          {/* Low Risk Count */}
          <Card className="border-green-500/20 bg-gradient-to-br from-green-500/10 to-green-600/5">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-400">Low Risk</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-green-400">{lowRiskCount}</div>
              <p className="text-xs text-gray-400 mt-2">
                {totalPredictions > 0 ? ((lowRiskCount / totalPredictions) * 100).toFixed(1) : 0}% of total
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Chart and Recent Predictions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Risk Distribution Chart */}
          <div className="lg:col-span-2">
            <RiskChart highRiskCount={highRiskCount} lowRiskCount={lowRiskCount} />
          </div>

          {/* Recent Predictions */}
          <div>
            <Card className="border-blue-500/20 bg-gradient-to-br from-[#1a202c] to-[#0f1419] h-full">
              <CardHeader>
                <CardTitle>Recent Predictions</CardTitle>
                <CardDescription>Last 5 analyzed transactions</CardDescription>
              </CardHeader>
              <CardContent>
                {recentPredictions.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-gray-400 text-sm mb-4">No predictions yet</p>
                    <Link href="/">
                      <Button size="sm">Analyze Transaction</Button>
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {recentPredictions.map((pred) => (
                      <div
                        key={pred.id}
                        className="rounded-lg bg-[#2d3748] border border-[#3d4758] p-3"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-white truncate">
                              ${pred.formData?.Amount?.toFixed(2) || 'N/A'}
                            </p>
                            <p className="text-xs text-gray-500">
                              {pred.timestamp.toLocaleTimeString()}
                            </p>
                          </div>
                          <div
                            className={`flex-shrink-0 px-2 py-1 rounded-full text-xs font-semibold ${
                              pred.risk_level === 'High'
                                ? 'bg-red-500/20 text-red-400'
                                : 'bg-green-500/20 text-green-400'
                            }`}
                          >
                            {pred.risk_level}
                          </div>
                        </div>
                        <div className="mt-2 w-full bg-[#1a202c] rounded-full h-1">
                          <div
                            className={`h-full rounded-full ${
                              pred.risk_level === 'High'
                                ? 'bg-red-500'
                                : 'bg-green-500'
                            }`}
                            style={{ width: `${pred.fraud_probability * 100}%` }}
                          ></div>
                        </div>
                        <p className="text-xs text-gray-400 mt-2">
                          {(pred.fraud_probability * 100).toFixed(1)}% fraud probability
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Additional Stats */}
        {totalPredictions > 0 && (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Confidence Distribution */}
            <Card className="border-blue-500/20 bg-gradient-to-br from-[#1a202c] to-[#0f1419]">
              <CardHeader>
                <CardTitle>Prediction Confidence</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {['high', 'medium', 'low'].map((level) => {
                    const count = allPredictions.filter(
                      (p) => p.confidence === level
                    ).length;
                    const percentage = totalPredictions > 0 ? ((count / totalPredictions) * 100).toFixed(1) : 0;
                    return (
                      <div key={level}>
                        <div className="flex justify-between mb-1">
                          <span className="capitalize text-sm text-gray-400">{level}</span>
                          <span className="text-sm text-white font-medium">{count} ({percentage}%)</span>
                        </div>
                        <div className="w-full bg-[#2d3748] rounded-full h-2">
                          <div
                            className="bg-blue-500 rounded-full h-2"
                            style={{ width: `${parseFloat(percentage as string)}%` }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Average Fraud Probability */}
            <Card className="border-blue-500/20 bg-gradient-to-br from-[#1a202c] to-[#0f1419]">
              <CardHeader>
                <CardTitle>Statistical Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-gray-400 mb-1">Average Fraud Probability</p>
                    <p className="text-2xl font-bold text-blue-400">
                      {totalPredictions > 0
                        ? (
                            (allPredictions.reduce(
                              (sum, p) => sum + p.fraud_probability,
                              0
                            ) / totalPredictions) * 100
                          ).toFixed(2)
                        : 'N/A'}
                      %
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 mb-1">Highest Risk Score</p>
                    <p className="text-2xl font-bold text-red-400">
                      {totalPredictions > 0
                        ? (
                            Math.max(
                              ...allPredictions.map((p) => p.fraud_probability)
                            ) * 100
                          ).toFixed(2)
                        : 'N/A'}
                      %
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
