import clsx, { type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatProbability(probability: number): string {
  return `${(probability * 100).toFixed(2)}%`;
}

export function getRiskColor(riskLevel: string): string {
  return riskLevel === 'High' ? 'text-red-400' : 'text-green-400';
}

export function getRiskBgColor(riskLevel: string): string {
  return riskLevel === 'High' ? 'bg-red-500/20' : 'bg-green-500/20';
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function generateRandomTransaction() {
  return {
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
  };
}
