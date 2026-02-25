# Credit Card Fraud Detection System - Complete Setup Guide

## 📚 Table of Contents
1. [Prerequisites](#prerequisites)
2. [Backend Setup](#backend-setup)
3. [Frontend Setup](#frontend-setup)
4. [Running Both Services](#running-both-services)
5. [Testing the Application](#testing-the-application)
6. [Troubleshooting](#troubleshooting)

---

## Prerequisites

Before you begin, ensure you have the following installed:

### System Requirements
- **OS**: Windows, macOS, or Linux
- **RAM**: 4GB minimum (8GB recommended)
- **Disk Space**: 2GB minimum

### Required Software
1. **Python 3.10+**
   - Download from [python.org](https://www.python.org/downloads/)
   - Verify: Open terminal/cmd, run `python --version`

2. **Node.js 18+ & npm**
   - Download from [nodejs.org](https://nodejs.org/)
   - Verify: Open terminal/cmd, run `node --version` and `npm --version`

3. **Git** (optional, for version control)
   - Download from [git-scm.com](https://git-scm.com/)

---

## Backend Setup

### Step 1: Navigate to Backend Directory
```bash
cd fraud-detection-system/backend
```

### Step 2: Create Python Virtual Environment

**Windows:**
```bash
python -m venv venv
venv\Scripts\activate
```

**macOS/Linux:**
```bash
python3 -m venv venv
source venv/bin/activate
```

You should see `(venv)` in your terminal prompt.

### Step 3: Install Dependencies
```bash
pip install --upgrade pip
pip install -r requirements.txt
```

This installs:
- FastAPI - Web framework
- Uvicorn - ASGI server
- XGBoost - ML model
- Pydantic - Data validation
- JobLib - Model serialization
- And other required packages

### Step 4: Prepare ML Model

**Option A: Use a Pre-trained Model**
If you have a trained model file:
1. Copy your `fraud_model_xgb.pkl` to `backend/` directory
2. Skip to Step 5

**Option B: Create a Dummy Model for Testing**
```bash
python train_dummy_model.py
```

Output: `✓ Dummy model saved as 'fraud_model_xgb.pkl'`

This creates a synthetic model useful for testing the application.

### Step 5: Start Backend Server
```bash
python app.py
```

Expected output:
```
INFO:     Uvicorn running on http://0.0.0.0:8000
INFO:     Application startup complete
```

### Verify Backend is Running
Open browser and visit:
- http://localhost:8000 - Root endpoint
- http://localhost:8000/docs - Interactive API documentation (Swagger UI)
- http://localhost:8000/health - Health check

Keep this terminal open with the server running!

---

## Frontend Setup

### Step 1: Open New Terminal/Command Prompt
Do NOT close the backend terminal. Open a new terminal window.

### Step 2: Navigate to Frontend Directory
```bash
cd fraud-detection-system/frontend
```

### Step 3: Install Dependencies
```bash
npm install
```

This installs:
- Next.js - React framework
- React & React-DOM - UI library
- Tailwind CSS - Styling
- TypeScript - Type safety
- Recharts - Charts library
- And other required packages

This may take 2-5 minutes depending on internet speed.

### Step 4: Verify Environment Configuration
Check if `.env.local` exists in frontend directory:
```
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

If not, create it with the content above.

### Step 5: Start Frontend Development Server
```bash
npm run dev
```

Expected output:
```
> fraud-detection-frontend@1.0.0 dev
  ▲ Next.js 14.0.0
  - Local:        http://localhost:3000
```

---

## Running Both Services

You should now have **2 terminal windows/tabs open**:

**Terminal 1 (Backend):**
```
cd fraud-detection-system/backend
source venv/bin/activate  # (or venv\Scripts\activate on Windows)
python app.py
# Running on http://localhost:8000
```

**Terminal 2 (Frontend):**
```
cd fraud-detection-system/frontend
npm run dev
# Running on http://localhost:3000
```

---

## Testing the Application

### Access the Application
1. Open web browser
2. Go to `http://localhost:3000`

### Test Fraud Detection

#### Method 1: Using Web Interface
1. **Home Page**: Click "Random Data" button to auto-fill form
2. **Analyze**: Click "Analyze Transaction" button
3. **View Result**: See fraud probability and risk assessment
4. **Dashboard**: Click "Dashboard" to see statistics

#### Method 2: Using API Documentation
1. Go to `http://localhost:8000/docs` (Swagger UI)
2. Find "POST /predict" endpoint
3. Click "Try it out"
4. Paste sample transaction (use "Example Value" button)
5. Click "Execute"

#### Sample Transaction Data
```json
{
  "Time": 0,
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
```

### Verify All Features Work

- [x] Home page loads
- [x] Form submits successfully
- [x] Result card displays
- [x] Dashboard shows statistics
- [x] Navbar navigation works
- [x] API health check passes

---

## Troubleshooting

### Backend Issues

#### "ModuleNotFoundError: No module named 'fastapi'"
**Solution:**
```bash
# Ensure venv is activated
venv\Scripts\activate  # Windows
source venv/bin/activate  # macOS/Linux

# Reinstall dependencies
pip install -r requirements.txt
```

#### "Port 8000 already in use"
**Solution:**
```bash
# Change port in app.py (last line):
if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8001)  # Change to 8001
```

Or close other applications using port 8000.

#### "Model file not found"
**Solution:**
```bash
# Create dummy model for testing
python train_dummy_model.py

# Or add your model file to backend directory
# Place fraud_model_xgb.pkl in fraud-detection-system/backend/
```

#### Backend crashes on startup
**Solution:**
```bash
# Reinstall dependencies
pip install --upgrade pip
pip install -r requirements.txt --force-reinstall

# Run with debug output
DEBUG=true python app.py
```

### Frontend Issues

#### "npm: command not found"
**Solution:**
- Ensure Node.js is installed: `node --version`
- Restart terminal after installing Node.js
- Use absolute path: `/usr/local/bin/npm install`

#### "Cannot find module '@/lib/api'"
**Solution:**
```bash
# Delete node_modules and reinstall
rmdir /s node_modules  # Windows
rm -rf node_modules  # macOS/Linux

npm install
```

#### "API request fails (CORS error)"
**Solution:**
1. Ensure backend is running on `http://localhost:8000`
2. Check `.env.local`:
```
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```
3. Restart frontend: `npm run dev`

#### "Port 3000 already in use"
**Solution:**
```bash
npm run dev -- -p 3001  # Use port 3001 instead
```

### General Issues

#### "TypeError: Cannot read property 'fraud_probability' of undefined"
**Solution:**
- Wait for backend to fully start before making requests
- Check API response in browser DevTools (F12 > Network tab)
- Verify all 30 features are provided in request

#### "Connection refused" error
**Solution:**
Ensure both services are running:
1. Backend terminal: Check for `Application startup complete`
2. Frontend terminal: Check for `ready - started server on 0.0.0.0:3000`

If still failing:
```bash
# Check if ports are listening
netstat -an | grep 8000  # macOS/Linux
netstat -ano | findstr :8000  # Windows

# If not listening, restart services
```

#### "Build fails with memory error"
**Solution:**
```bash
# Increase Node.js memory
NODE_OPTIONS=--max_old_space_size=4096 npm run build
```

---

## Next Steps

### 1. Replace Dummy Model
If using the dummy model, replace it with your trained XGBoost model:
```bash
# In backend directory
# Remove old model
rm fraud_model_xgb.pkl

# Copy your model
cp /path/to/your/fraud_model_xgb.pkl .

# Restart backend
python app.py
```

### 2. Customize the Application
- Update colors in `frontend/styles/globals.css`
- Modify thresholds in `backend/app.py` (line: `threshold = 0.3`)
- Add your organization's branding

### 3. Deploy to Production
**Backend:**
- Use Gunicorn: `pip install gunicorn`
- Deploy to AWS EC2, Heroku, or DigitalOcean
- Set environment variables for security

**Frontend:**
- Build: `npm run build`
- Deploy to Vercel: `npm install -g vercel && vercel`
- Or deploy to Netlify, AWS S3+CloudFront

### 4. Monitor and Log
Add logging and monitoring:
- Backend: Use Python logging module
- Frontend: Use Sentry or similar service
- Monitor API response times

---

## Useful Commands

### Backend
```bash
# Activate virtual environment
source venv/bin/activate  # macOS/Linux
venv\Scripts\activate  # Windows

# Deactivate
deactivate

# Update dependencies
pip install --upgrade -r requirements.txt

# View installed packages
pip list

# Create requirements.txt
pip freeze > requirements.txt
```

### Frontend
```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Check for issues
npm run lint

# Clear Next.js cache
rm -rf .next

# Update dependencies
npm update
npm audit fix
```

---

## Performance Tips

### Backend Optimization
- Use Gunicorn with multiple workers
- Enable model caching
- Use connection pooling for databases
- Monitor memory usage with resource profiler

### Frontend Optimization
- Enable image optimization
- Use Next.js static generation where possible
- Minimize JavaScript bundles
- Enable compression on server

---

## Support & Resources

### Documentation
- [FastAPI Docs](https://fastapi.tiangolo.com/)
- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/)
- [XGBoost Guide](https://xgboost.readthedocs.io/)

### Community Help
- [FastAPI Discussions](https://github.com/tiangolo/fastapi/discussions)
- [Next.js Discussions](https://github.com/vercel/next.js/discussions)
- [Stack Overflow](https://stackoverflow.com/) - Tag: fastapi, next.js

### Common Issues
Check the application's GitHub issues or documentation for solutions.

---

## Summary

You've successfully set up a complete fraud detection system:
- ✅ FastAPI backend with XGBoost ML model
- ✅ Next.js frontend with modern UI
- ✅ Real-time fraud probability predictions
- ✅ Risk assessment and analytics dashboard
- ✅ API integration and state management

**Happy fraud detecting! 🚀**

For questions or issues, refer to the README files in backend/ and frontend/ directories.
