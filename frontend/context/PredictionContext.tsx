'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';

export interface PredictionData {
  id: string;
  timestamp: Date;
  fraud_probability: number;
  risk_level: 'High' | 'Low';
  confidence: string;
  formData?: {
    Time: number;
    Amount: number;
  };
}

interface PredictionContextType {
  predictions: PredictionData[];
  addPrediction: (prediction: Omit<PredictionData, 'id' | 'timestamp'> & { formData?: any }) => void;
  clearPredictions: () => void;
  getTotalPredictions: () => number;
  getHighRiskCount: () => number;
  getLowRiskCount: () => number;
}

const PredictionContext = createContext<PredictionContextType | undefined>(undefined);

export const PredictionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [predictions, setPredictions] = useState<PredictionData[]>([]);

  const addPrediction = useCallback((prediction: Omit<PredictionData, 'id' | 'timestamp'> & { formData?: any }) => {
    const newPrediction: PredictionData = {
      ...prediction,
      id: `pred_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: new Date(),
    };
    setPredictions(prev => [newPrediction, ...prev]);
  }, []);

  const clearPredictions = useCallback(() => {
    setPredictions([]);
  }, []);

  const getTotalPredictions = useCallback(() => predictions.length, [predictions]);

  const getHighRiskCount = useCallback(() => {
    return predictions.filter(p => p.risk_level === 'High').length;
  }, [predictions]);

  const getLowRiskCount = useCallback(() => {
    return predictions.filter(p => p.risk_level === 'Low').length;
  }, [predictions]);

  return (
    <PredictionContext.Provider
      value={{
        predictions,
        addPrediction,
        clearPredictions,
        getTotalPredictions,
        getHighRiskCount,
        getLowRiskCount,
      }}
    >
      {children}
    </PredictionContext.Provider>
  );
};

export const usePredictions = () => {
  const context = useContext(PredictionContext);
  if (!context) {
    throw new Error('usePredictions must be used within PredictionProvider');
  }
  return context;
};
