import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity } from 'lucide-react';
// import type { TrafficDataPoint } from '../data/mockData'; --- IGNORE ---
interface TrafficDataPoint {
  time: string;
  normal: number;
  suspicious: number;
  malicious: number;
}

interface TrafficChartProps {
  data: TrafficDataPoint[];
}

const LEGEND_ITEMS = [
  { key: 'normal',     label: 'Normal Traffic', color: '#00F5D4' },
  { key: 'suspicious', label: 'Suspicious',     color: '#FFC857' },
  { key: 'malicious',  label: 'Malicious',      color: '#FF3B3B' },
];

export function TrafficChart({ data }: TrafficChartProps) {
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
        <div className="flex items-center gap-3">
          <Activity className="w-5 h-5" style={{ color: '#00F5D4' }} />
          <h2 className="text-xl font-semibold" style={{ color: '#E6EDF3' }}>
            Network Traffic Monitoring
          </h2>
        </div>
        <div className="text-sm px-3 py-1 rounded-lg" style={{ 
          backgroundColor: 'rgba(0, 245, 212, 0.1)',
          color: '#00F5D4'
        }}>
          Real-time • Last 24h
        </div>
      </div>

      {/* Custom legend rendered outside Recharts to avoid internal key conflicts */}
      <div className="flex items-center gap-6 mb-4">
        {LEGEND_ITEMS.map(item => (
          <div key={item.key} className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full inline-block" style={{ backgroundColor: item.color }} />
            <span className="text-xs" style={{ color: '#8B92A8' }}>{item.label}</span>
          </div>
        ))}
      </div>

      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
          <CartesianGrid 
            strokeDasharray="3 3" 
            stroke="rgba(139, 146, 168, 0.1)" 
            vertical={false}
          />
          <XAxis 
            dataKey="time" 
            stroke="#8B92A8"
            tick={{ fill: '#8B92A8', fontSize: 12 }}
          />
          <YAxis 
            stroke="#8B92A8"
            tick={{ fill: '#8B92A8', fontSize: 12 }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#121A2B',
              border: '1px solid rgba(0, 245, 212, 0.2)',
              borderRadius: '8px',
              color: '#E6EDF3'
            }}
          />
          <Line 
            type="monotone" 
            dataKey="normal" 
            stroke="#00F5D4" 
            strokeWidth={2}
            dot={false}
            name="Normal Traffic"
            isAnimationActive={false}
          />
          <Line 
            type="monotone" 
            dataKey="suspicious" 
            stroke="#FFC857" 
            strokeWidth={2}
            dot={false}
            name="Suspicious"
            isAnimationActive={false}
          />
          <Line 
            type="monotone" 
            dataKey="malicious" 
            stroke="#FF3B3B" 
            strokeWidth={2}
            dot={false}
            name="Malicious"
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>

      <div className="grid grid-cols-3 gap-4 mt-6">
        <div className="p-3 rounded-lg" style={{ backgroundColor: 'rgba(0, 245, 212, 0.05)' }}>
          <div className="text-xs" style={{ color: '#8B92A8' }}>Normal Traffic</div>
          <div className="text-2xl font-semibold mt-1" style={{ color: '#00F5D4' }}>
            {data[data.length - 1]?.normal || 0}
          </div>
          <div className="text-xs mt-1" style={{ color: '#8B92A8' }}>requests/min</div>
        </div>
        <div className="p-3 rounded-lg" style={{ backgroundColor: 'rgba(255, 200, 87, 0.05)' }}>
          <div className="text-xs" style={{ color: '#8B92A8' }}>Suspicious</div>
          <div className="text-2xl font-semibold mt-1" style={{ color: '#FFC857' }}>
            {data[data.length - 1]?.suspicious || 0}
          </div>
          <div className="text-xs mt-1" style={{ color: '#8B92A8' }}>flags raised</div>
        </div>
        <div className="p-3 rounded-lg" style={{ backgroundColor: 'rgba(255, 59, 59, 0.05)' }}>
          <div className="text-xs" style={{ color: '#8B92A8' }}>Malicious</div>
          <div className="text-2xl font-semibold mt-1" style={{ color: '#FF3B3B' }}>
            {data[data.length - 1]?.malicious || 0}
          </div>
          <div className="text-xs mt-1" style={{ color: '#8B92A8' }}>threats blocked</div>
        </div>
      </div>
    </div>
  );
}