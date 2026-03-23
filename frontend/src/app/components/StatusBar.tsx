import React, { useState, useEffect } from 'react';
import { Bell, Shield, ShieldAlert } from 'lucide-react';

interface StatusBarProps {
  systemStatus: 'normal' | 'under_attack';
  alertCount: number;
}

export function StatusBar({ systemStatus, alertCount }: StatusBarProps) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div 
      className="h-[70px] px-8 flex items-center justify-between backdrop-blur-md border-b"
      style={{
        background: 'linear-gradient(to right, rgba(18, 26, 43, 0.9), rgba(18, 26, 43, 0.7))',
        borderColor: 'rgba(0, 245, 212, 0.1)'
      }}
    >
      {/* Left: System Status */}
      <div className="flex items-center gap-4">
        {systemStatus === 'normal' ? (
          <>
            <Shield 
              className="w-6 h-6" 
              style={{ color: '#00F5D4' }}
            />
            <div>
              <div className="text-sm" style={{ color: '#8B92A8' }}>System Status</div>
              <div 
                className="font-semibold flex items-center gap-2"
                style={{ color: '#00F5D4' }}
              >
                NORMAL OPERATIONS
                <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: '#00F5D4' }}></span>
              </div>
            </div>
          </>
        ) : (
          <>
            <ShieldAlert 
              className="w-6 h-6 animate-pulse" 
              style={{ color: '#FF3B3B' }}
            />
            <div>
              <div className="text-sm" style={{ color: '#8B92A8' }}>System Status</div>
              <div 
                className="font-semibold flex items-center gap-2"
                style={{ color: '#FF3B3B' }}
              >
                UNDER ATTACK
                <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: '#FF3B3B' }}></span>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Center: Live Clock */}
      <div className="text-center">
        <div 
          className="text-2xl font-semibold tracking-wider tabular-nums"
          style={{ color: '#E6EDF3' }}
        >
          {formatTime(currentTime)}
        </div>
        <div className="text-xs" style={{ color: '#8B92A8' }}>
          {formatDate(currentTime)}
        </div>
      </div>

      {/* Right: Notifications */}
      <div className="flex items-center gap-6">
        <div className="text-right">
          <div className="text-sm" style={{ color: '#8B92A8' }}>Active Alerts</div>
          <div className="text-xl font-semibold" style={{ color: '#E6EDF3' }}>
            {alertCount}
          </div>
        </div>
        <div className="relative">
          <Bell 
            className="w-6 h-6" 
            style={{ color: '#FFC857' }}
          />
          {alertCount > 0 && (
            <span 
              className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-xs flex items-center justify-center font-semibold"
              style={{ 
                backgroundColor: '#FF3B3B',
                color: '#E6EDF3'
              }}
            >
              {alertCount > 9 ? '9+' : alertCount}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
