import time
import random

class AttackSimulator:
    def __init__(self):
        self.active = False
        self.attack_ips = [
            "192.168.1.200",
            "10.0.0.5",
            "172.16.0.9"
        ]

    def start(self):
        print("⚡ Attack simulation STARTED")
        self.active = True

    def stop(self):
        print("🛑 Attack simulation STOPPED")
        self.active = False

    def generate(self):
        """
        Returns simulated batch similar to sniffer output:
        { ip: [pps, avg_size, entropy, connections] }
        """
        if not self.active:
            return {}

        batch = {}
        for ip in self.attack_ips:
            pps = random.randint(120, 300)  # 🔥 high traffic
            avg_size = random.uniform(80, 150)
            entropy = random.uniform(0.7, 1.0)
            connections = random.randint(20, 80)

            batch[ip] = [pps, avg_size, entropy, connections]

        return batch