# 🚀 Quick Start Guide - Fraud Detection System

## In 3 Steps

### 1️⃣ Start Backend (Terminal 1)
```bash
cd fraud-detection-system/backend

# Windows
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python train_dummy_model.py  # Create test model
python app.py
```

**macOS/Linux:**
```bash
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python train_dummy_model.py
python app.py
```

✅ **Backend running on:** http://localhost:8000

---

### 2️⃣ Start Frontend (Terminal 2)
```bash
cd fraud-detection-system/frontend

npm install
npm run dev
```

✅ **Frontend running on:** http://localhost:3000

---

### 3️⃣ Open Browser
Go to: **http://localhost:3000**

Click "Random Data" → "Analyze Transaction" → View Results!

---

## 📊 Test the System

### Home Page Features
- Click "Random Data" to auto-fill form
- Click "Analyze Transaction"
- See fraud probability and risk level

### Dashboard Features
- View transaction statistics
- See risk distribution chart
- Check recent predictions

### API Testing
- Visit: http://localhost:8000/docs
- Try the `/predict` endpoint directly

---

## 🛠️ Troubleshooting

| Issue | Solution |
|-------|----------|
| Port already in use | Change port in run command |
| Module not found | Reinstall dependencies |
| Connection refused | Ensure both servers are running |
| API errors | Check browser console (F12) |

---

## 📁 Project Structure

```
fraud-detection-system/
├── backend/              # FastAPI + XGBoost
│   ├── app.py           # Main API
│   ├── requirements.txt  # Dependencies
│   └── train_dummy_model.py  # Create test model
│
└── frontend/            # Next.js 14
    ├── app/             # Pages
    ├── components/      # UI Components
    ├── lib/             # API integration
    └── styles/          # Tailwind CSS
```

---

**🎉 You're all set! Start analyzing transactions for fraud.**

For detailed setup guide, read: [SETUP_GUIDE.md](SETUP_GUIDE.md)
