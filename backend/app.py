from core.alerter import send_telegram_alert
from core.scorer import compute_threat_score
from core.simulator import AttackSimulator
from core.responder import auto_response
from flask import Flask
import time
from flask_cors import CORS
from flask_socketio import SocketIO
from core.sniffer import Sniffer
from core.model import AnomalyModel
from core.store import update_traffic, update_ip, add_alert, traffic, alerts, ips


simulator = AttackSimulator()

app = Flask(__name__)
CORS(app)

# ✅ Use threading (stable, no eventlet issues)
socketio = SocketIO(
    app,
    cors_allowed_origins="*",
    async_mode="threading"
)

model = AnomalyModel()


def on_features(batch):

    # 🔥 merge simulator + real traffic
    simulated = simulator.generate()
    batch.update(simulated)

    total_pps = 0

    for ip, vec in batch.items():
        pps = vec[0]
        total_pps += pps

        # ✅ ML prediction
        status = model.predict(vec)

        # 🔥 threat scoring
        threat = compute_threat_score(vec)

        update_ip(ip, pps, threat["level"])

        # 🔥 ALERT
        if threat["score"] > 50:
            alert_msg = (
                f"🚨 SOC ALERT\n"
                f"IP: {ip}\n"
                f"Score: {threat['score']} ({threat['level']})\n"
                f"ML: {status}\n\n"
                f"Reasons:\n- " + "\n- ".join(threat["reasons"])
            )

            add_alert(ip, alert_msg, threat["level"])

            # 🔥 TELEGRAM (SAFE)
            try:
                send_telegram_alert(alert_msg)
            except Exception as e:
                print("Telegram error:", e)

    # ✅ AFTER LOOP
    update_traffic(total_pps)

    print("🔥 DATA:", batch)
    print("📡 EMITTING DATA...")

    socketio.emit("update", {
        "traffic": list(traffic),
        "alerts": list(alerts),
        "ips": ips
    })

def start_sniffer():
    try:
        print("🛰️ Starting packet sniffer...")
        sniffer = Sniffer(iface="\\Device\\NPF_Loopback")
        sniffer.start(on_features)
    except Exception as e:
        print("❌ Sniffer error:", e)


@app.route("/")
def home():
    return {"status": "running"}

@app.route("/simulate/start")
def start_attack():
    simulator.start()
    return {"status": "attack_started"}


@app.route("/simulate/stop")
def stop_attack():
    simulator.stop()
    return {"status": "attack_stopped"}


@socketio.on("connect")
def handle_connect():
    print("✅ Frontend connected")


@socketio.on("disconnect")
def handle_disconnect():
    print("❌ Frontend disconnected")


if __name__ == "__main__":
    print("🚀 Starting SOC Backend...")

    # ✅ Start sniffer in background safely
    socketio.start_background_task(start_sniffer)

    # ✅ Disable reloader (VERY IMPORTANT)
    socketio.run(
        app,
        host="127.0.0.1",
        port=5000,
        debug=False,
        use_reloader=False
    )