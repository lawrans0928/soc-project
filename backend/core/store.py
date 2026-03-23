from collections import deque
import time
import json
import os
import uuid  # ✅ NEW

traffic = deque(maxlen=100)
alerts = deque(maxlen=100)
ips = {}

# 🔥 FILE PATHS
LOG_FILE = "data/logs.json"
ALERT_FILE = "data/alerts.json"

# 🔥 ENSURE DATA FOLDER
os.makedirs("data", exist_ok=True)

# 🔥 CREATE FILES IF NOT EXISTS
if not os.path.exists(LOG_FILE):
    open(LOG_FILE, "w").close()

if not os.path.exists(ALERT_FILE):
    open(ALERT_FILE, "w").close()


# ✅ TRAFFIC
def update_traffic(total_pps):
    entry = (time.time(), total_pps)
    traffic.append(entry)

    with open(LOG_FILE, "a") as f:
        f.write(json.dumps({
            "time": entry[0],
            "traffic": entry[1]
        }) + "\n")


# ✅ IP DATA
def update_ip(ip, pps, status):
    ips[ip] = {
        "pps": pps,
        "status": status,
        "last_seen": time.strftime("%H:%M:%S")
    }


# ✅ ALERTS (FIXED)
def add_alert(ip, kind, severity):
    alert = {
        "id": str(uuid.uuid4()),  # ✅ UNIQUE ID (FIX)
        "type": kind,
        "severity": severity,
        "description": f"{kind} detected",
        "source": ip,
        "timestamp": time.strftime("%H:%M:%S")
    }
    print("🆔 ALERT ID:", alert["id"])

    alerts.appendleft(alert)

    # 🔥 SAVE TO FILE
    with open(ALERT_FILE, "a") as f:
        f.write(json.dumps(alert) + "\n")