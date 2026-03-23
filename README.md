# AI-Powered SOC Monitoring System

## 📌 Overview
A lightweight Security Operations Center (SOC) system that monitors network activity, detects anomalies, and sends real-time alerts. Designed for students, researchers, and small-scale cybersecurity labs.

**Created and Developed by LAWRANCE**
---
## Features
- Real-time network monitoring  
- AI-based anomaly detection  
- Interactive dashboard (charts & metrics)  
- Telegram alert integration  
- Local SOC lab simulation  
---
## Architecture
Frontend (React) → Backend (Python/Flask) → Monitoring Engine → ML Detection → Alert System
 ---
## Tech Stack
- Frontend: React + Tailwind
- Backend: Python,  Flask  
- Tools: Telegram Bot API ,dotenv(for api key) 
---
## Setup
```bash
#  git clone https://github.com/LAWRANS0928/soc-project.git
cd soc-project

# Backend
pip install -r requirements.txt
python app.py

# Frontend
cd frontend
npm install
npm run dev
.