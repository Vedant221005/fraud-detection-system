'use client';

import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/Card';

interface RiskChartProps {
  highRiskCount: number;
  lowRiskCount: number;
}

export default function RiskChart({ highRiskCount, lowRiskCount }: RiskChartProps) {
  const total = highRiskCount + lowRiskCount;
  
  const data = [
    {
      name: 'High Risk',
      value: highRiskCount,
      percentage: total > 0 ? ((highRiskCount / total) * 100).toFixed(1) : 0,
    },
    {
      name: 'Low Risk',
      value: lowRiskCount,
      percentage: total > 0 ? ((lowRiskCount / total) * 100).toFixed(1) : 0,
    },
  ];

  const colors = ['#ef4444', '#10b981'];

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#1a202c] border border-[#2d3748] rounded-lg p-3 shadow-lg">
          <p className="text-sm text-white font-medium">{payload[0].name}</p>
          <p className="text-sm text-gray-400">
            Count: <span className="text-white">{payload[0].value}</span>
          </p>
          <p className="text-sm text-gray-400">
            Percentage: <span className="text-white">{payload[0].payload.percentage}%</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="border-blue-500/20 bg-gradient-to-br from-[#1a202c] to-[#0f1419]">
      <CardHeader>
        <CardTitle>Risk Distribution</CardTitle>
        <CardDescription>
          Fraud detection results across all analyzed transactions
        </CardDescription>
      </CardHeader>
      <CardContent>
        {total === 0 ? (
          <div className="flex items-center justify-center h-64 text-gray-400">
            <p>No predictions yet. Analyze some transactions to see the chart.</p>
          </div>
        ) : (
          <>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percentage }) => `${name} (${percentage}%)`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {colors.map((color, index) => (
                    <Cell key={`cell-${index}`} fill={color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  wrapperStyle={{
                    paddingTop: '20px',
                    color: '#d1d5db',
                  }}
                  formatter={(value) => <span style={{ color: '#d1d5db' }}>{value}</span>}
                />
              </PieChart>
            </ResponsiveContainer>

            {/* Statistics */}
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-lg bg-red-500/10 border border-red-500/30 p-4 text-center">
                <p className="text-sm text-gray-400 mb-1">High Risk Transactions</p>
                <p className="text-2xl font-bold text-red-400">{highRiskCount}</p>
                <p className="text-xs text-gray-500 mt-1">
                  {total > 0 ? ((highRiskCount / total) * 100).toFixed(1) : 0}%
                </p>
              </div>
              <div className="rounded-lg bg-green-500/10 border border-green-500/30 p-4 text-center">
                <p className="text-sm text-gray-400 mb-1">Low Risk Transactions</p>
                <p className="text-2xl font-bold text-green-400">{lowRiskCount}</p>
                <p className="text-xs text-gray-500 mt-1">
                  {total > 0 ? ((lowRiskCount / total) * 100).toFixed(1) : 0}%
                </p>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
