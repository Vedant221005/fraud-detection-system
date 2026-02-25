const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

export interface Transaction {
  Time: number;
  V1: number;
  V2: number;
  V3: number;
  V4: number;
  V5: number;
  V6: number;
  V7: number;
  V8: number;
  V9: number;
  V10: number;
  V11: number;
  V12: number;
  V13: number;
  V14: number;
  V15: number;
  V16: number;
  V17: number;
  V18: number;
  V19: number;
  V20: number;
  V21: number;
  V22: number;
  V23: number;
  V24: number;
  V25: number;
  V26: number;
  V27: number;
  V28: number;
  Amount: number;
}

export interface PredictionResponse {
  fraud_probability: number;
  risk_level: 'High' | 'Low';
  confidence: string;
}

/**
 * Main prediction endpoint
 * Predicts fraud for a single transaction
 */
export async function predictFraud(transaction: Transaction): Promise<PredictionResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/predict`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(transaction),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Prediction failed');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Prediction API error:', error);
    throw error;
  }
}

/**
 * Health check endpoint
 * Verifies API is running and model is loaded
 */
export async function checkHealth() {
  try {
    const response = await fetch(`${API_BASE_URL}/health`);
    if (!response.ok) {
      throw new Error('Health check failed');
    }
    return await response.json();
  } catch (error) {
    console.error('Health check error:', error);
    throw error;
  }
}

/**
 * Get feature information
 */
export async function getFeatures() {
  try {
    const response = await fetch(`${API_BASE_URL}/features`);
    if (!response.ok) {
      throw new Error('Failed to fetch features');
    }
    return await response.json();
  } catch (error) {
    console.error('Features API error:', error);
    throw error;
  }
}

/**
 * Batch prediction endpoint
 * Predicts fraud for multiple transactions
 */
export async function predictBatch(transactions: Transaction[]) {
  try {
    const response = await fetch(`${API_BASE_URL}/predict-batch`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(transactions),
    });

    if (!response.ok) {
      throw new Error('Batch prediction failed');
    }

    return await response.json();
  } catch (error) {
    console.error('Batch prediction API error:', error);
    throw error;
  }
}
