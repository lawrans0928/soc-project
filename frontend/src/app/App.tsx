import React, { useState, useEffect } from 'react';
import { StatusBar } from './components/StatusBar';
import { TrafficChart } from './components/TrafficChart';
import { AlertsPanel } from './components/AlertsPanel';
import { MalwarePanel } from './components/MalwarePanel';
import { IPTable } from './components/IPTable';
import { Timeline } from './components/Timeline';
import { subscribeToUpdates } from '../services/api';

// ✅ TYPES
interface AlertType {
  id: string;
  type: string;
  severity: string;
  description: string;
  source: string;
  timestamp: string;
}

interface BackendData {
  traffic: [number, number][];
  alerts: AlertType[];
  ips: Record<string, any>;
}

function App() {

  const [targetIP, setTargetIP] = useState<string>("");
  const [systemStatus, setSystemStatus] = useState<'normal' | 'under_attack'>('normal');

  const [alerts, setAlerts] = useState<AlertType[]>([]);
  const [trafficData, setTrafficData] = useState<any[]>([]);
  const [ipData, setIpData] = useState<any[]>([]);
  const [malwareData, setMalwareData] = useState<any[]>([]);

  useEffect(() => {
    subscribeToUpdates((data: BackendData) => {

      // 🔥 FIXED TRAFFIC (THIS IS THE KEY CHANGE)
      const formattedTraffic = (data.traffic || []).map((t) => {
        const value = Math.max(10, t[1] * 5);

        return {
          time: new Date(t[0] * 1000).toLocaleTimeString(),

          // ✅ MATCHES TrafficChart keys
          normal: value,
          suspicious: value > 80 ? value * 0.5 : value * 0.2,
          malicious: value > 120 ? value * 0.7 : value * 0.05
        };
      });

      console.log("📈 GRAPH DATA:", formattedTraffic);

      setTrafficData(formattedTraffic);

      // ✅ ALERTS
      setAlerts(data.alerts || []);

      // ✅ IP TABLE
      const ips = Object.entries(data.ips || {}).map(([ip, val]: any) => ({
        ip,
        attacks: Math.floor((val.pps || 0) * 10),
        threat_level: val.status === "anomaly" ? "critical" : "low",
        country: "US",
        lastSeen: val.last_seen || "now"
      }));

      setIpData(ips);

      // ✅ MALWARE PANEL (derived)
      const malware = formattedTraffic.map((t) => ({
        time: t.time,
        cpu: Math.min(100, t.normal),
        fileOps: Math.floor(t.normal / 2),
        networkCalls: Math.floor(t.normal / 3)
      }));

      setMalwareData(malware);

      // ✅ SYSTEM STATUS
      const hasAttack = (data.alerts || []).some((a) => a.severity === "critical");
      setSystemStatus(hasAttack ? "under_attack" : "normal");

    });
  }, []);

  return (
    <div className="h-screen overflow-hidden" style={{ backgroundColor: '#0B1020', color: '#E6EDF3' }}>

      {/* INPUT */}
      <div style={{ padding: "10px" }}>
        <input
          type="text"
          placeholder="Enter IP to monitor (e.g. 192.168.1.10)"
          value={targetIP}
          onChange={(e) => setTargetIP(e.target.value)}
          style={{
            padding: "8px",
            borderRadius: "8px",
            border: "1px solid #444",
            width: "300px"
          }}
        />
      </div>

      {/* STATUS */}
      <StatusBar systemStatus={systemStatus} alertCount={alerts.length} />

      <div className="p-8 overflow-y-auto" style={{ height: 'calc(100vh - 48px - 48px)' }}>

        <div className="grid grid-cols-12 gap-6 mb-6">
          <div className="col-span-8">
            <TrafficChart data={trafficData} />
          </div>

          <div className="col-span-4">
            <AlertsPanel 
              alerts={alerts} 
              targetIP={targetIP} 
              systemStatus={systemStatus} 
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 mb-6">
          <MalwarePanel data={malwareData} targetIP={targetIP} />
          <IPTable threats={ipData} targetIP={targetIP} />
        </div>

        <Timeline events={[]} />

      </div>
    </div>
  );
}

export default App;