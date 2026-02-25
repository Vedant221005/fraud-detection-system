# Fraud Detection Backend

FastAPI-based backend for credit card fraud detection using XGBoost machine learning model.

## Setup Instructions

### 1. Create Virtual Environment
```bash
python -m venv venv

# Windows
venv\Scripts\activate

# macOS/Linux
source venv/bin/activate
```

### 2. Install Dependencies
```bash
pip install -r requirements.txt
```

### 3. Prepare the Model
Option A: Use a pre-trained model
- Place your `fraud_model_xgb.pkl` in this directory

Option B: Create a dummy model for testing
```bash
python train_dummy_model.py
```

### 4. Run the Server
```bash
python app.py
```

Server will start at: `http://localhost:8000`

## API Endpoints

### Health Check
```
GET /health
```

### Feature Information
```
GET /features
```

### Single Prediction
```
POST /predict
Content-Type: application/json

{
  "Time": 0,
  "V1": -1.36, ... "V28": -0.07,
  "Amount": 149.62
}
```

### Batch Prediction
```
POST /predict-batch
Content-Type: application/json

[
  { "Time": 0, ..., "Amount": 100 },
  { "Time": 1, ..., "Amount": 200 }
]
```

### Interactive API Docs
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`

## Model Details

The model expects exactly 30 features:
- 1 Time feature
- 28 PCA components (V1-V28)
- 1 Amount feature

All features should be float values.

## Environment Variables

Optional:
- `DEBUG=true` - Enable debug mode with detailed error messages
- `CORS_ORIGINS=http://localhost:3000` - Specify CORS origins (default: all)

## Error Handling

The API returns appropriate HTTP status codes:
- `200` - Success
- `400` - Bad request (validation error)
- `500` - Server error

Error responses include detailed messages for debugging.

## Production Notes

For production deployment:
1. Use Gunicorn: `gunicorn -w 4 -k uvicorn.workers.UvicornWorker app:app`
2. Set specific CORS origins
3. Enable HTTPS
4. Add request logging
5. Set up monitoring alerts
6. Use environment variables for configuration
