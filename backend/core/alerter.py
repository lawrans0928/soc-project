import requests
import os
import time
from dotenv import load_dotenv

load_dotenv()

TOKEN = os.getenv("TELEGRAM_TOKEN")
CHAT_ID = os.getenv("TELEGRAM_CHAT_ID")

# 🔥 simple cooldown (avoid spam)
last_sent = 0
COOLDOWN = 10  # seconds

def send_telegram_alert(message):
    global last_sent

    if not TOKEN or not CHAT_ID:
        print("⚠️ Telegram not configured")
        return

    if time.time() - last_sent < COOLDOWN:
        return

    last_sent = time.time()

    url = f"https://api.telegram.org/bot{TOKEN}/sendMessage"

    try:
        requests.post(url, data={
            "chat_id": CHAT_ID,
            "text": message
        })
    except Exception as e:
        print("Telegram error:", e)