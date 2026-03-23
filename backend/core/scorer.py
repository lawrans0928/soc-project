import math

def compute_threat_score(vec):
    """
    vec = [pps, avg_size, entropy, connections]

    Returns:
    {
        score: 0–100,
        level: low/medium/high/critical,
        reasons: [strings]
    }
    """

    pps, avg_size, entropy, connections = vec

    score = 0
    reasons = []

    # 🔹 1. Packets per second (most important)
    if pps > 150:
        score += 40
        reasons.append("Extremely high packet rate")
    elif pps > 80:
        score += 25
        reasons.append("High packet rate")
    elif pps > 40:
        score += 10
        reasons.append("Elevated traffic")

    # 🔹 2. Entropy (randomness → possible attack)
    if entropy > 0.8:
        score += 25
        reasons.append("High traffic randomness (entropy)")
    elif entropy > 0.6:
        score += 10
        reasons.append("Moderate entropy")

    # 🔹 3. Connection bursts
    if connections > 50:
        score += 20
        reasons.append("Connection burst detected")
    elif connections > 20:
        score += 10
        reasons.append("Increased connections")

    # 🔹 4. Packet size anomalies
    if avg_size > 120 or avg_size < 40:
        score += 10
        reasons.append("Abnormal packet size")

    # 🔹 Normalize (cap)
    score = min(100, int(score))

    # 🔹 Threat level
    if score >= 80:
        level = "critical"
    elif score >= 60:
        level = "high"
    elif score >= 30:
        level = "medium"
    else:
        level = "low"

    return {
        "score": score,
        "level": level,
        "reasons": reasons
    }