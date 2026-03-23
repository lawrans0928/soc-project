import React from 'react';
import { Clock } from 'lucide-react';
interface TimelineEvent {
  id: string;
  event: string;
  severity: string;
  timestamp: string;
}

interface TimelineProps {
  events: TimelineEvent[];
}

export function Timeline({ events }: TimelineProps) {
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

  return (
    <div 
      className="p-6 rounded-2xl backdrop-blur-sm border"
      style={{
        background: 'linear-gradient(135deg, rgba(18, 26, 43, 0.6), rgba(18, 26, 43, 0.4))',
        borderColor: 'rgba(0, 245, 212, 0.15)',
        boxShadow: '0 8px 32px rgba(0, 245, 212, 0.1)'
      }}
    >
      <div className="flex items-center gap-3 mb-6">
        <Clock className="w-5 h-5" style={{ color: '#00F5D4' }} />
        <h2 className="text-xl font-semibold" style={{ color: '#E6EDF3' }}>
          Threat Timeline
        </h2>
        <span className="text-sm ml-auto" style={{ color: '#8B92A8' }}>Last hour</span>
      </div>

      <div className="relative">
        {/* Timeline line */}
        <div 
          className="absolute top-0 bottom-0 left-0 w-0.5"
          style={{ 
            background: 'linear-gradient(to bottom, rgba(0, 245, 212, 0.5), rgba(0, 245, 212, 0.1))'
          }}
        ></div>

        {/* Events */}
        <div className="space-y-4 pl-8">
          {events.map((event, index) => (
            <div 
              key={event.id}
              className="relative flex items-center gap-4 group"
            >
              {/* Timeline dot */}
              <div 
                className="absolute -left-[30px] w-4 h-4 rounded-full border-2 transition-all"
                style={{ 
                  backgroundColor: '#0B1020',
                  borderColor: getSeverityColor(event.severity),
                  boxShadow: `0 0 10px ${getSeverityColor(event.severity)}60`
                }}
              >
                <div 
                  className="absolute inset-1 rounded-full animate-pulse"
                  style={{ backgroundColor: getSeverityColor(event.severity) }}
                ></div>
              </div>

              {/* Event content */}
              <div 
                className="flex-1 flex items-center justify-between p-3 rounded-lg transition-all hover:scale-[1.02]"
                style={{ 
                  backgroundColor: 'rgba(18, 26, 43, 0.5)',
                  borderLeft: `2px solid ${getSeverityColor(event.severity)}40`
                }}
              >
                <div className="flex items-center gap-3">
                  <span 
                    className="font-mono text-sm font-semibold"
                    style={{ color: '#00F5D4' }}
                  >
                    {event.timestamp}
                  </span>
                  <span style={{ color: '#E6EDF3' }}>{event.event}</span>
                </div>
                <span 
                  className="px-2 py-1 rounded text-xs font-semibold uppercase"
                  style={{ 
                    backgroundColor: `${getSeverityColor(event.severity)}20`,
                    color: getSeverityColor(event.severity)
                  }}
                >
                  {event.severity}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
