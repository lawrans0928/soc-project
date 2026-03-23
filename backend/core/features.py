import time
from collections import defaultdict

WINDOW = 2  # seconds

class FeatureWindow:
    def __init__(self):
        self.reset()

    def reset(self):
        self.start = time.time()
        self.count = 0
        self.bytes = 0
        self.syn = 0
        self.ports = set()

    def add(self, pkt_len, is_syn, dport):
        self.count += 1
        self.bytes += pkt_len
        if is_syn:
            self.syn += 1
        if dport:
            self.ports.add(dport)

    def ready(self):
        return (time.time() - self.start) >= WINDOW

    def vector(self):
        if self.count == 0:
            return [0, 0, 0, 0]

        pps = self.count / WINDOW
        avg_size = self.bytes / self.count
        syn_ratio = self.syn / self.count
        uniq_ports = len(self.ports)

        return [pps, avg_size, syn_ratio, uniq_ports]


class FeatureAggregator:
    def __init__(self):
        self.windows = defaultdict(FeatureWindow)

    def add_packet(self, ip, pkt_len, is_syn, dport):
        self.windows[ip].add(pkt_len, is_syn, dport)

    def flush(self):
        ready = {}
        for ip, win in list(self.windows.items()):
            if win.ready():
                ready[ip] = win.vector()
                self.windows[ip] = FeatureWindow()
        return ready