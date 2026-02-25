# Credit Card Fraud Detection Web Application

A full-stack machine learning-powered web application for detecting credit card fraud in real-time using advanced analysis and risk assessment.

## 🎯 Features

- **Real-time Fraud Detection**: Analyze transactions instantly using XGBoost ML model
- **Risk Assessment**: Get instant risk probability and recommendations
- **Dashboard Analytics**: View fraud detection statistics and trends
- **Modern UI**: Dark fintech-themed interface with Tailwind CSS and shadcn/ui components
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **RESTful API**: FastAPI backend with comprehensive error handling
- **State Management**: React Context for efficient prediction history tracking

## 🏗️ Architecture

```
User Browser (Next.js 14)
    ↓
[REST API - FastAPI]
    ↓
[XGBoost ML Model]
```

## 📋 Tech Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **UI Components**: Custom shadcn/ui components
- **Charts**: Recharts for data visualization
- **State Management**: React Context API
- **Language**: TypeScript

### Backend
- **Framework**: FastAPI
- **ML Model**: XGBoost
- **Serialization**: JobLib
- **CORS**: Enabled for frontend communication
- **Validation**: Pydantic models

## 📁 Project Structure

```
fraud-detection-system/
│
├── backend/
│   ├── app.py                 # FastAPI application
│   ├── requirements.txt       # Python dependencies
│   ├── train_dummy_model.py  # Script to create test model
│   └── fraud_model_xgb.pkl   # Pre-trained XGBoost model (add your model here)
│
└── frontend/
    ├── app/
    │   ├── page.tsx          # Home page with prediction form
    │   ├── dashboard/
    │   │   └── page.tsx      # Dashboard with analytics
    │   └── layout.tsx        # Root layout
    │
    ├── components/
    │   ├── ui/               # Reusable UI components
    │   │   ├── Card.tsx
    │   │   ├── Button.tsx
    │   │   ├── Input.tsx
    │   │   ├── Progress.tsx
    │   │   └── Badge.tsx
    │   ├── Navbar.tsx        # Navigation component
    │   ├── TransactionForm.tsx # Fraud analysis form
    │   ├── ResultCard.tsx    # Prediction result display
    │   └── RiskChart.tsx     # Risk distribution chart
    │
    ├── context/
    │   └── PredictionContext.tsx # State management
    │
    ├── lib/
    │   ├── api.ts            # API integration
    │   └── utils.ts          # Utility functions
    │
    ├── styles/
    │   ├── globals.css       # Global styles
    │   └── components.css    # Component-specific styles
    │
    ├── package.json
    ├── tsconfig.json
    ├── tailwind.config.js
    ├── next.config.js
    └── .env.local           # Environment variables
```

## 🚀 Quick Start

### Prerequisites
- Python 3.10+
- Node.js 18+ (for npm)
- pip (Python package manager)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create a Python virtual environment:
```bash
python -m venv venv

# On Windows:
venv\Scripts\activate

# On macOS/Linux:
source venv/bin/activate
```

3. Install Python dependencies:
```bash
pip install -r requirements.txt
```

4. Create a dummy XGBoost model for testing (optional):
```bash
python train_dummy_model.py
```
This creates `fraud_model_xgb.pkl` for testing. Replace with your pre-trained model if available.

5. Start the FastAPI server:
```bash
python app.py
```

The API will be available at `http://localhost:8000`

**API Endpoints:**
- `GET /` - Root endpoint
- `GET /health` - Health check
- `GET /features` - Get feature information
- `POST /predict` - Single transaction prediction
- `POST /predict-batch` - Batch predictions
- `GET /docs` - Interactive API documentation (Swagger UI)

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env.local` file (if not already created):
```bash
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

4. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

## 📊 API Specification

### POST /predict
Predict fraud for a single transaction.

**Request Body:**
```json
{
  "Time": 0.0,
  "V1": -1.36,
  "V2": -0.07,
  "V3": 2.54,
  ...
  "V28": -0.07,
  "Amount": 149.62
}
```

**Response:**
```json
{
  "fraud_probability": 0.15,
  "risk_level": "Low",
  "confidence": "high"
}
```

### Risk Levels
- **High**: fraud_probability ≥ 0.3
- **Low**: fraud_probability < 0.3

## 🎨 UI Features

### Home Page
- Transaction form with 30 PCA features
- Real-time fraud probability display
- Risk assessment badge
- Progress bar visualization
- Quick action recommendations
- Random data generator for testing

### Dashboard
- Total predictions count
- High/Low risk transaction counts
- Risk distribution pie chart
- Recent predictions feed
- Confidence distribution stats
- Statistical summary (average, highest risk)

## 🔐 Security Notes

⚠️ **For Production:**
1. Set specific CORS origins instead of "*"
2. Enable HTTPS
3. Add authentication/authorization
4. Use environment variables for sensitive data
5. Implement rate limiting
6. Add request validation and sanitization

## 📝 Using Your Own Model

1. Train your XGBoost model
2. Save it as `fraud_model_xgb.pkl` in the backend directory:
```python
import joblib
joblib.dump(your_model, "fraud_model_xgb.pkl")
```
3. Ensure feature order matches training data
4. Restart the FastAPI server

## 🧪 Testing

### Manual Testing via Swagger UI
1. Go to `http://localhost:8000/docs`
2. Click on `/predict` endpoint
3. Click "Try it out"
4. Paste sample transaction data
5. Click "Execute"

### Using cURL
```bash
curl -X POST "http://localhost:8000/predict" \
  -H "Content-Type: application/json" \
  -d '{
    "Time": 0,
    "V1": -1.3598, "V2": -0.0728, "V3": 2.5363, "V4": 1.3782,
    "V5": -0.3383, "V6": 0.4624, "V7": 0.2396, "V8": 0.0987,
    "V9": 0.3638, "V10": 0.0908, "V11": -0.5516, "V12": -0.6178,
    "V13": -0.9914, "V14": -0.3112, "V15": 1.4682, "V16": -0.4704,
    "V17": 0.2080, "V18": 0.0258, "V19": 0.4040, "V20": 0.2514,
    "V21": -0.0831, "V22": -0.0510, "V23": -0.0201, "V24": 0.0916,
    "V25": -0.0769, "V26": -0.4137, "V27": 0.0871, "V28": -0.0701,
    "Amount": 149.62
  }'
```

## 🚢 Production Deployment

### Deploy Backend (FastAPI)
- Use Gunicorn or Uvicorn server
- Deploy to AWS EC2, Heroku, or similar
- Use PostgreSQL for database (if needed)
- Set up monitoring and logging

### Deploy Frontend (Next.js)
- Build: `npm run build`
- Deploy to Vercel, Netlify, or AWS S3
- Set up CDN for static assets

## 📚 Additional Resources

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/)
- [XGBoost Documentation](https://xgboost.readthedocs.io/)
- [Recharts Documentation](https://recharts.org/)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit pull requests or open issues.

## 📄 License

This project is open source and available under the MIT License.

## 📧 Support

For issues, questions, or suggestions, please open an issue in the repository.

---

**Made with ❤️ for secure financial transactions**
