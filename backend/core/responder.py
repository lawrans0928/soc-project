import time

blocked_ips = set()

def auto_response(ip, severity):
    """
    Real-world safe response system
    (prints actions instead of modifying firewall)
    """

    if severity == "critical" and ip not in blocked_ips:
        blocked_ips.add(ip)

        print(f"🚫 [AUTO-RESPONSE] Blocking IP: {ip}")
        print(f"📡 Action: Traffic dropped / rate limited")
        print(f"🕒 Time: {time.strftime('%H:%M:%S')}")

    elif severity == "high":
        print(f"⚠️ [AUTO-RESPONSE] Monitoring IP: {ip}")

    else:
        print(f"✅ [AUTO-RESPONSE] Normal traffic: {ip}")