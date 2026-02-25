"""
FastAPI backend for Credit Card Fraud Detection
Loads XGBoost model and provides prediction endpoint
"""

import os
import joblib
import logging
from typing import Optional
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import numpy as np

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Initialize FastAPI app
app = FastAPI(
    title="Fraud Detection API",
    description="Credit Card Fraud Detection using XGBoost",
    version="1.0.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify exact origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ============ MODELS ============

class Transaction(BaseModel):
    """Pydantic model for transaction data"""
    Time: float
    V1: float
    V2: float
    V3: float
    V4: float
    V5: float
    V6: float
    V7: float
    V8: float
    V9: float
    V10: float
    V11: float
    V12: float
    V13: float
    V14: float
    V15: float
    V16: float
    V17: float
    V18: float
    V19: float
    V20: float
    V21: float
    V22: float
    V23: float
    V24: float
    V25: float
    V26: float
    V27: float
    V28: float
    Amount: float

    class Config:
        json_schema_extra = {
            "example": {
                "Time": 0.0,
                "V1": -1.3598071336738,
                "V2": -0.0727811733098497,
                "V3": 2.53634673796914,
                "V4": 1.37815522427443,
                "V5": -0.338320769942518,
                "V6": 0.462388777649519,
                "V7": 0.239598554061257,
                "V8": 0.0986979012610507,
                "V9": 0.363786969611213,
                "V10": 0.09079671538285143,
                "V11": -0.551599533260037,
                "V12": -0.617800855762348,
                "V13": -0.991389847235408,
                "V14": -0.311169353699143,
                "V15": 1.46817697209427,
                "V16": -0.470400525259478,
                "V17": 0.207971241803295,
                "V18": 0.0257905801985743,
                "V19": 0.403992960255733,
                "V20": 0.251412098239705,
                "V21": -0.083067812528651,
                "V22": -0.0509595992073339,
                "V23": -0.0200803441267057,
                "V24": 0.0915884806226907,
                "V25": -0.0769092834266471,
                "V26": -0.413677936891289,
                "V27": 0.0871292675612482,
                "V28": -0.0700619409095148,
                "Amount": 149.62
            }
        }


class PredictionResponse(BaseModel):
    """Response model for fraud prediction"""
    fraud_probability: float
    risk_level: str
    confidence: str

    class Config:
        json_schema_extra = {
            "example": {
                "fraud_probability": 0.15,
                "risk_level": "Low",
                "confidence": "high"
            }
        }


class HealthResponse(BaseModel):
    """Health check response"""
    status: str
    model_loaded: bool


# ============ GLOBAL MODEL ============

# Global variable to store loaded model
model = None


def load_model():
    """Load XGBoost model from disk"""
    global model
    try:
        model_path = os.path.join(os.path.dirname(__file__), "fraud_model_xgb.pkl")
        
        if not os.path.exists(model_path):
            logger.warning(f"Model file not found at {model_path}")
            logger.info("Using dummy model for demonstration")
            # Return None to indicate dummy mode
            return None
            
        model = joblib.load(model_path)
        logger.info(f"Model loaded successfully from {model_path}")
        return model
    except Exception as e:
        logger.error(f"Error loading model: {e}")
        raise


@app.on_event("startup")
async def startup_event():
    """Load model on application startup"""
    load_model()
    logger.info("Application startup complete")


# ============ ENDPOINTS ============

@app.get("/", tags=["Root"])
def read_root():
    """Root endpoint"""
    return {
        "message": "Credit Card Fraud Detection API",
        "version": "1.0.0",
        "docs": "/docs"
    }


@app.get("/health", response_model=HealthResponse, tags=["Health"])
def health_check():
    """Health check endpoint"""
    return HealthResponse(
        status="healthy",
        model_loaded=model is not None
    )


@app.post("/predict", response_model=PredictionResponse, tags=["Predictions"])
def predict_fraud(transaction: Transaction) -> PredictionResponse:
    """
    Predict fraud probability for a transaction
    
    Args:
        transaction: Transaction data with 30 features
        
    Returns:
        PredictionResponse with fraud_probability and risk_level
    """
    try:
        # Validate input
        if transaction.Amount < 0:
            raise ValueError("Amount cannot be negative")
        
        # Prepare features in correct order
        features = np.array([[
            transaction.Time,
            transaction.V1, transaction.V2, transaction.V3, transaction.V4,
            transaction.V5, transaction.V6, transaction.V7, transaction.V8,
            transaction.V9, transaction.V10, transaction.V11, transaction.V12,
            transaction.V13, transaction.V14, transaction.V15, transaction.V16,
            transaction.V17, transaction.V18, transaction.V19, transaction.V20,
            transaction.V21, transaction.V22, transaction.V23, transaction.V24,
            transaction.V25, transaction.V26, transaction.V27, transaction.V28,
            transaction.Amount
        ]])
        
        # Use dummy prediction if model not loaded
        if model is None:
            logger.warning("Model not loaded, using random prediction")
            fraud_probability = np.random.random()
        else:
            # Get probability prediction
            fraud_probability = float(model.predict_proba(features)[0][1])
        
        # Determine risk level
        threshold = 0.3
        risk_level = "High" if fraud_probability >= threshold else "Low"
        
        # Determine confidence
        confidence_score = abs(fraud_probability - 0.5) * 2
        confidence = "high" if confidence_score > 0.6 else "medium" if confidence_score > 0.3 else "low"
        
        logger.info(f"Prediction: fraud_prob={fraud_probability:.4f}, risk={risk_level}")
        
        return PredictionResponse(
            fraud_probability=round(fraud_probability, 4),
            risk_level=risk_level,
            confidence=confidence
        )
        
    except Exception as e:
        logger.error(f"Prediction error: {str(e)}")
        raise HTTPException(
            status_code=400,
            detail=f"Error processing transaction: {str(e)}"
        )


@app.post("/predict-batch", tags=["Predictions"])
async def predict_batch(transactions: list[Transaction]):
    """
    Batch prediction endpoint
    
    Args:
        transactions: List of transactions
        
    Returns:
        List of predictions
    """
    try:
        predictions = []
        for transaction in transactions:
            # Prepare features
            features = np.array([[
                transaction.Time,
                transaction.V1, transaction.V2, transaction.V3, transaction.V4,
                transaction.V5, transaction.V6, transaction.V7, transaction.V8,
                transaction.V9, transaction.V10, transaction.V11, transaction.V12,
                transaction.V13, transaction.V14, transaction.V15, transaction.V16,
                transaction.V17, transaction.V18, transaction.V19, transaction.V20,
                transaction.V21, transaction.V22, transaction.V23, transaction.V24,
                transaction.V25, transaction.V26, transaction.V27, transaction.V28,
                transaction.Amount
            ]])
            
            # Get prediction
            if model is None:
                fraud_probability = np.random.random()
            else:
                fraud_probability = float(model.predict_proba(features)[0][1])
            
            threshold = 0.3
            risk_level = "High" if fraud_probability >= threshold else "Low"
            
            predictions.append({
                "fraud_probability": round(fraud_probability, 4),
                "risk_level": risk_level
            })
        
        return {
            "total": len(predictions),
            "predictions": predictions
        }
        
    except Exception as e:
        logger.error(f"Batch prediction error: {str(e)}")
        raise HTTPException(
            status_code=400,
            detail=f"Error processing batch: {str(e)}"
        )


@app.get("/features", tags=["Info"])
def get_features_info():
    """Get information about required features"""
    return {
        "total_features": 30,
        "features": [
            "Time", "V1", "V2", "V3", "V4", "V5", "V6", "V7", "V8", "V9",
            "V10", "V11", "V12", "V13", "V14", "V15", "V16", "V17", "V18", "V19",
            "V20", "V21", "V22", "V23", "V24", "V25", "V26", "V27", "V28", "Amount"
        ],
        "description": "All features are floating point numbers. Time and V1-V28 are PCA components, Amount is transaction amount."
    }


@app.exception_handler(Exception)
async def global_exception_handler(request, exc):
    """Global exception handler"""
    logger.error(f"Unhandled exception: {str(exc)}")
    return {
        "error": "Internal server error",
        "detail": str(exc) if os.getenv("DEBUG") else "An error occurred"
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        app,
        host="0.0.0.0",
        port=8000,
        log_level="info"
    )
