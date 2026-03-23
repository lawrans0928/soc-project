import React from 'react';
import { AlertTriangle, AlertCircle, Info, XCircle } from 'lucide-react';

interface Alert {
  id: string;
  type: string;
  severity: string;
  description: string;
  source: string;
  timestamp: string;
}

interface AlertsPanelProps {
  alerts: Alert[];
  targetIP: string;
  systemStatus: string;
}

export function AlertsPanel({ alerts, targetIP, systemStatus }: AlertsPanelProps) {
  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical':
        return <XCircle className="w-4 h-4" />;
      case 'high':
        return <AlertTriangle className="w-4 h-4" />;
      case 'medium':
        return <AlertCircle className="w-4 h-4" />;
      default:
        return <Info className="w-4 h-4" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return '#FF3B3B';
      case 'high':
        return '#FFC857';
      case 'medium':
        return '#00F5D4';
      default:
        return '#8B92A8';
    }
  };

  // 🔥 Added dynamic alerts (NO CHANGE to your structure)
  const dynamicAlerts: Alert[] = [];

  if (targetIP) {
    dynamicAlerts.push({
      id: "monitor",
      type: "Monitoring",
      severity: "medium",
      description: `Tracking IP: ${targetIP}`,
      source: targetIP,
      timestamp: "Now"
    });
  }

  if (systemStatus === "under_attack") {
    dynamicAlerts.push({
      id: "attack",
      type: "DDoS / Malware Detected",
      severity: "critical",
      description: `Suspicious activity detected for ${targetIP}`,
      source: targetIP,
      timestamp: "Now"
    });
  }

  const allAlerts = [...dynamicAlerts, ...alerts];

  return (
    <div 
      className="p-6 rounded-2xl backdrop-blur-sm border h-full"
      style={{
        background: 'linear-gradient(135deg, rgba(18, 26, 43, 0.6), rgba(18, 26, 43, 0.4))',
        borderColor: 'rgba(0, 245, 212, 0.15)',
        boxShadow: '0 8px 32px rgba(0, 245, 212, 0.1)'
      }}
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold" style={{ color: '#E6EDF3' }}>
          Active Alerts
        </h2>
        <span 
          className="px-3 py-1 rounded-full text-xs font-semibold"
          style={{ 
            backgroundColor: 'rgba(255, 59, 59, 0.2)',
            color: '#FF3B3B'
          }}
        >
          {allAlerts.length} Active
        </span>
      </div>

      <div className="space-y-3 max-h-[calc(100vh-280px)] overflow-x-auto pr-2 custom-scrollbar">
        {allAlerts.map((alert) => (
          <div
            key={alert.id}
            className="p-4 rounded-lg border transition-all hover:scale-[1.02] cursor-pointer"
            style={{
              backgroundColor: 'rgba(18, 26, 43, 0.5)',
              borderColor: `${getSeverityColor(alert.severity)}40`,
              borderLeft: `3px solid ${getSeverityColor(alert.severity)}`
            }}
          >
            <div className="flex items-start gap-3">
              <div style={{ color: getSeverityColor(alert.severity) }}>
                {getSeverityIcon(alert.severity)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span 
                    className="font-semibold text-sm"
                    style={{ color: '#E6EDF3' }}
                  >
                    {alert.type}
                  </span>
                  <span 
                    className="text-xs uppercase px-2 py-0.5 rounded"
                    style={{ 
                      backgroundColor: `${getSeverityColor(alert.severity)}20`,
                      color: getSeverityColor(alert.severity)
                    }}
                  >
                    {alert.severity}
                  </span>
                </div>
                <p 
                  className="text-xs mb-2"
                  style={{ color: '#8B92A8' }}
                >
                  {alert.description}
                </p>
                <div className="flex items-center justify-between text-xs">
                  <span style={{ color: '#8B92A8' }}>
                    Source: <span style={{ color: '#00F5D4' }}>{alert.source}</span>
                  </span>
                  <span style={{ color: '#8B92A8' }}>
                    {alert.timestamp}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(18, 26, 43, 0.3);
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(0, 245, 212, 0.3);
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(0, 245, 212, 0.5);
        }
      `}</style>
    </div>
  );
}