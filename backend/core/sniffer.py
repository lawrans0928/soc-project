from scapy.all import sniff, IP, TCP, UDP
from core.features import FeatureAggregator

class Sniffer:
    def __init__(self, iface="lo"):
        self.agg = FeatureAggregator()
        self.iface = iface

    def start(self, callback):
        def process(pkt):
            if IP in pkt:
                src = pkt[IP].src
                pkt_len = len(pkt)

                is_syn = False
                dport = None

                if TCP in pkt:
                    flags = pkt[TCP].flags
                    is_syn = flags & 0x02 != 0
                    dport = pkt[TCP].dport
                elif UDP in pkt:
                    dport = pkt[UDP].dport

                self.agg.add_packet(src, pkt_len, is_syn, dport)

                ready = self.agg.flush()
                if ready:
                    callback(ready)

        sniff(iface=self.iface, prn=process, store=False)