# SOC Threat Hunting Dashboard - Component Architecture

## 📁 Folder Structure

```
src/
├── app/
│   ├── components/
│   │   ├── StatusBar.tsx          # Top status bar with system status & alerts
│   │   ├── TrafficChart.tsx       # Main traffic monitoring with line chart
│   │   ├── AlertsPanel.tsx        # Scrollable alerts sidebar
│   │   ├── MalwarePanel.tsx       # Malware behavior analysis with area chart
│   │   ├── IPTable.tsx            # Attack source IP table
│   │   └── Timeline.tsx           # Horizontal threat timeline
│   ├── data/
│   │   └── mockData.ts            # Mock cybersecurity data & generators
│   ├── App.tsx                    # Main application container
│   └── ARCHITECTURE.md            # This file
├── styles/
│   ├── fonts.css                  # Inter font import
│   ├── theme.css                  # SOC dark theme CSS variables
│   └── index.css                  # Global styles
└── imports/                       # Auto-generated imports (if any)
```

---

## 🏗️ Component Hierarchy

```
App (Main Container)
├── StatusBar
│   ├── System Status Indicator (Normal/Under Attack)
│   ├── Live Clock Display
│   └── Notification Bell + Alert Count
│
├── Dashboard Grid Layout
│   ├── TrafficChart (8 cols)
│   │   ├── Recharts LineChart
│   │   ├── Traffic Metrics (Normal/Suspicious/Malicious)
│   │   └── Real-time Statistics Cards
│   │
│   ├── AlertsPanel (4 cols)
│   │   ├── Alert Items (scrollable)
│   │   ├── Severity Indicators
│   │   └── Alert Metadata
│   │
│   ├── MalwarePanel (6 cols)
│   │   ├── Recharts AreaChart
│   │   ├── CPU/File/Network Monitoring
│   │   └── Activity Statistics
│   │
│   ├── IPTable (6 cols)
│   │   ├── IP Address Table
│   │   ├── Country Flags
│   │   ├── Threat Level Badges
│   │   └── Attack Count Statistics
│   │
│   └── Timeline (Full Width)
│       ├── Timeline Events
│       ├── Severity Dots
│       └── Event Metadata
│
└── Bottom Stats Bar (Fixed)
    └── System-wide Statistics
```

---

## 🎨 Design System

### Color Palette (Cybersecurity Theme)

```css
--soc-bg-primary: #0B1020      /* Main background */
--soc-bg-card: #121A2B         /* Card backgrounds */
--soc-primary: #00F5D4         /* Accent/Safe state */
--soc-danger: #FF3B3B          /* Critical threats */
--soc-warning: #FFC857         /* Medium threats */
--soc-text: #E6EDF3            /* Primary text */
--soc-text-muted: #8B92A8      /* Secondary text */
```

### Typography

- **Font Family**: Inter (Google Fonts)
- **Weights**: 400 (Regular), 500 (Medium), 600 (Semibold), 700 (Bold)
- **Style**: Clean, modern, highly readable

### UI Style

- **Glassmorphism**: `backdrop-blur-sm` with semi-transparent backgrounds
- **Glow Effects**: Box shadows with color opacity (e.g., `rgba(0, 245, 212, 0.1)`)
- **Grid Background**: Repeating linear gradients for cybersecurity aesthetic
- **Rounded Corners**: `rounded-2xl` (1rem) for cards
- **Animations**: 
  - Pulse for status indicators
  - Hover scale transforms
  - Smooth transitions

---

## 📊 Data Flow

```
1. Data Generation (mockData.ts)
   ↓
2. State Management (App.tsx)
   - useState for trafficData, malwareData, systemStatus
   - useEffect for real-time simulation (5s intervals)
   ↓
3. Props Distribution
   ├── StatusBar ← systemStatus, alertCount
   ├── TrafficChart ← trafficData
   ├── AlertsPanel ← mockAlerts
   ├── MalwarePanel ← malwareData
   ├── IPTable ← mockIPThreats
   └── Timeline ← mockTimelineEvents
   ↓
4. UI Rendering
   - Recharts for data visualization
   - Dynamic styling based on severity/threat level
   - Real-time updates via state changes
```

---

## 🔄 State Management Strategy

### Current Implementation: Local State

- **Why**: Simple dashboard with minimal state complexity
- **Pattern**: React useState + useEffect hooks
- **Scope**: Component-level state in App.tsx

### Future Scalability: Context API or Zustand

For production-scale dashboards with:
- Multiple pages/views
- User authentication
- Real-time WebSocket connections
- Complex filtering/sorting

**Recommended**: Zustand for simplicity

```tsx
// Example Zustand store structure
interface DashboardStore {
  alerts: Alert[];
  trafficData: TrafficDataPoint[];
  systemStatus: 'normal' | 'under_attack';
  addAlert: (alert: Alert) => void;
  updateTrafficData: (data: TrafficDataPoint[]) => void;
  toggleSystemStatus: () => void;
}
```

---

## 🚀 Real-time Data Integration

### Current: Simulated Updates

```tsx
useEffect(() => {
  const interval = setInterval(() => {
    setTrafficData(generateTrafficData());
    setMalwareData(generateMalwareData());
  }, 5000);
  return () => clearInterval(interval);
}, []);
```

### Production: WebSocket Integration

```tsx
// Example WebSocket pattern
useEffect(() => {
  const ws = new WebSocket('wss://soc-api.example.com/stream');
  
  ws.onmessage = (event) => {
    const data = JSON.parse(event.data);
    
    switch(data.type) {
      case 'NEW_ALERT':
        setAlerts(prev => [data.payload, ...prev]);
        break;
      case 'TRAFFIC_UPDATE':
        setTrafficData(data.payload);
        break;
      case 'MALWARE_DETECTED':
        setMalwareData(data.payload);
        break;
    }
  };
  
  return () => ws.close();
}, []);
```

### API-Ready Structure

```tsx
// services/api.ts
export const fetchAlerts = async () => {
  const response = await fetch('/api/v1/alerts');
  return response.json();
};

export const fetchTrafficData = async (timeRange: string) => {
  const response = await fetch(`/api/v1/traffic?range=${timeRange}`);
  return response.json();
};
```

---

## ⚡ Performance Considerations

### Optimizations Implemented

1. **Memoization**: Use React.memo for complex components
   ```tsx
   export const TrafficChart = React.memo(({ data }) => { ... });
   ```

2. **Virtual Scrolling**: For long alert lists (react-window)
   ```tsx
   import { FixedSizeList } from 'react-window';
   ```

3. **Data Throttling**: Limit update frequency
   ```tsx
   const throttledUpdate = useCallback(
     throttle((data) => setTrafficData(data), 1000),
     []
   );
   ```

4. **Chart Performance**: Recharts with `isAnimationActive={false}` for large datasets

### Future Optimizations

- **Code Splitting**: Lazy load chart components
- **Service Workers**: Cache static assets
- **IndexedDB**: Store historical threat data
- **WebGL Charts**: For extremely large datasets (use Victory or D3)

---

## 🔐 Security Considerations

### Current Implementation

- Client-side only (no sensitive data exposure)
- Mock data simulation
- No authentication required

### Production Requirements

1. **Authentication**: JWT tokens or OAuth 2.0
2. **Authorization**: Role-based access control (RBAC)
3. **Data Encryption**: HTTPS only, encrypted WebSocket (WSS)
4. **Rate Limiting**: Prevent API abuse
5. **Audit Logging**: Track all security events
6. **Content Security Policy**: Prevent XSS attacks

---

## 📦 Dependencies

### Core Libraries

- **React**: UI framework
- **Recharts**: Data visualization
- **Lucide React**: Icon library
- **Tailwind CSS v4**: Styling framework

### Production Additions

- **Zustand** or **Redux Toolkit**: State management
- **React Query**: Server state management
- **Socket.io-client**: WebSocket connections
- **date-fns**: Date/time utilities
- **react-window**: Virtual scrolling

---

## 🧪 Testing Strategy

### Unit Tests (Jest + React Testing Library)

```tsx
describe('AlertsPanel', () => {
  it('renders correct number of alerts', () => {
    const alerts = mockAlerts.slice(0, 3);
    render(<AlertsPanel alerts={alerts} />);
    expect(screen.getAllByRole('listitem')).toHaveLength(3);
  });
});
```

### Integration Tests

- Test data flow from API → State → UI
- Verify real-time updates
- Check error handling

### E2E Tests (Playwright/Cypress)

- User workflows
- Alert interactions
- Filter/search functionality

---

## 🎯 Key Features Implemented

1. ✅ **Real-time Traffic Monitoring**: Line chart with 3 data series
2. ✅ **Active Alerts Panel**: Scrollable, severity-coded alerts
3. ✅ **Malware Behavior Analysis**: Area chart with CPU/File/Network metrics
4. ✅ **Attack Source Tracking**: IP table with country flags & threat levels
5. ✅ **Threat Timeline**: Visual event timeline with severity indicators
6. ✅ **System Status Bar**: Live clock, status indicator, alert notifications
7. ✅ **Glassmorphism UI**: Modern cybersecurity aesthetic
8. ✅ **Responsive Grid Layout**: 12-column responsive design
9. ✅ **Smooth Animations**: Pulse, hover, scale effects
10. ✅ **Dark Theme**: Optimized for SOC operations

---

## 🔮 Future Enhancements

### Phase 1: Core Features
- [ ] Advanced filtering (severity, time range, source)
- [ ] Alert acknowledgment system
- [ ] Export reports (PDF/CSV)
- [ ] Custom dashboard layouts

### Phase 2: AI/ML Integration
- [ ] Anomaly detection algorithms
- [ ] Predictive threat modeling
- [ ] Auto-remediation suggestions
- [ ] Natural language query interface

### Phase 3: Collaboration
- [ ] Multi-user support
- [ ] Real-time comments on alerts
- [ ] Incident response workflows
- [ ] Integration with ticketing systems (Jira, ServiceNow)

---

## 📐 Figma Wireframe Specifications

### Layout Grid
- **Frame Size**: 1440x1024px (desktop)
- **Grid**: 12 columns, 24px gutters
- **Margins**: 32px left/right

### Spacing System (8px Grid)
- **Padding**: 8px, 16px, 24px, 32px
- **Gaps**: 16px (small), 24px (medium), 32px (large)
- **Card Padding**: 24px

### Component Dimensions
- **StatusBar**: 1440x70px
- **TrafficChart**: ~960x400px (8 cols)
- **AlertsPanel**: ~432x400px (4 cols)
- **MalwarePanel**: ~672x320px (6 cols)
- **IPTable**: ~672x320px (6 cols)
- **Timeline**: 1376x180px (full width minus margins)

### Border Radius
- **Cards**: 16px (rounded-2xl)
- **Buttons**: 8px (rounded-lg)
- **Badges**: 6px (rounded)

---

**Built with precision for production-ready SOC operations** 🛡️
