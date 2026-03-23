# SOC Threat Hunting Dashboard - Figma Wireframe Specification

## 📐 Frame Settings

**Desktop Frame**: 1440 x 1024px  
**Grid System**: 12 columns  
**Column Width**: 88px  
**Gutter**: 24px  
**Margins**: 32px (left/right), 0px (top/bottom)

---

## 🎨 Design Tokens

### Colors

| Token Name | Hex Value | Usage |
|------------|-----------|-------|
| bg-primary | #0B1020 | Main background |
| bg-card | #121A2B | Card backgrounds |
| primary | #00F5D4 | Accents, safe state, links |
| danger | #FF3B3B | Critical alerts, threats |
| warning | #FFC857 | Medium severity, warnings |
| text-primary | #E6EDF3 | Main text color |
| text-muted | #8B92A8 | Secondary text, labels |

### Typography

**Font Family**: Inter  
**Font Weights**: 400 (Regular), 500 (Medium), 600 (Semibold), 700 (Bold)

| Element | Size | Weight | Line Height | Color |
|---------|------|--------|-------------|-------|
| H1 (Page Title) | 32px | 600 | 48px | text-primary |
| H2 (Card Title) | 20px | 600 | 30px | text-primary |
| H3 (Section) | 18px | 600 | 27px | text-primary |
| Body | 14px | 400 | 21px | text-primary |
| Label | 12px | 500 | 18px | text-muted |
| Caption | 11px | 400 | 16px | text-muted |
| Mono (IP, Time) | 14px | 500 | 21px | primary |

### Spacing (8px Grid)

- **XXS**: 4px
- **XS**: 8px
- **S**: 12px
- **M**: 16px
- **L**: 24px
- **XL**: 32px
- **XXL**: 48px

### Border Radius

- **SM**: 6px (badges)
- **MD**: 8px (buttons)
- **LG**: 12px (small cards)
- **XL**: 16px (main cards)
- **Full**: 9999px (pills)

### Effects

**Card Glow (Outer Shadow)**
- X: 0, Y: 8, Blur: 32
- Color: primary (#00F5D4) at 10% opacity

**Card Background**
- Fill: Linear gradient 135° 
  - Stop 1: bg-card (#121A2B) at 60% opacity
  - Stop 2: bg-card (#121A2B) at 40% opacity
- Blur: 8px (backdrop blur)

**Border**
- Color: primary (#00F5D4) at 15% opacity
- Width: 1px

---

## 📏 Layout Structure (1440x1024px)

### 1. Top Status Bar
**Position**: x: 0, y: 0  
**Size**: 1440 x 70px  
**Auto Layout**: Horizontal, space-between  
**Padding**: 32px horizontal, 0px vertical  
**Background**: Linear gradient (horizontal)
  - bg-card (#121A2B) at 90% → 70% opacity
**Border Bottom**: primary at 10% opacity, 1px

#### Left Section (System Status)
**Auto Layout**: Horizontal, 16px gap  
**Items**:
- Icon (Shield or ShieldAlert): 24x24px
- Text Group:
  - Label: "System Status" (12px, text-muted)
  - Status: "NORMAL OPERATIONS" or "UNDER ATTACK" (16px, semibold)
  - Status Dot: 8x8px circle with pulse animation

#### Center Section (Clock)
**Auto Layout**: Vertical, centered, 4px gap  
**Items**:
- Time: "14:32:15" (28px, semibold, tabular nums, text-primary)
- Date: "Tuesday, March 17, 2026" (11px, text-muted)

#### Right Section (Alerts)
**Auto Layout**: Horizontal, 24px gap  
**Items**:
- Stats Group (text-right):
  - Label: "Active Alerts" (12px, text-muted)
  - Count: "8" (20px, semibold, text-primary)
- Bell Icon: 24x24px with badge
  - Badge: 20x20px circle, danger bg, white text

---

### 2. Main Content Area
**Position**: x: 32, y: 70  
**Size**: 1376 x 906px  
**Padding**: 32px all sides  
**Gap**: 24px between sections

---

### 3. Top Grid Section (Traffic + Alerts)
**Auto Layout**: Horizontal, 24px gap  
**Size**: 1376 x 420px

#### Traffic Chart Card (8 columns)
**Position**: Column 1-8  
**Size**: 928 x 420px  
**Padding**: 24px  
**Border Radius**: 16px  
**Background**: Card gradient + blur  
**Border**: primary at 15% opacity  
**Shadow**: Card glow effect

**Header Section** (Auto Layout: horizontal, space-between)
- Left: Icon (24x24) + Title "Network Traffic Monitoring" (20px)
- Right: Badge "Real-time • Last 24h" (12px, primary bg 10%)

**Chart Area**
- Position: Below header, 16px gap
- Size: 880 x 240px
- Type: Line chart with 3 series
- Grid: Horizontal lines only, dashed
- X-Axis: 24 time labels (hourly)
- Y-Axis: 0-800 range
- Lines:
  - Normal: primary (#00F5D4), 2px stroke
  - Suspicious: warning (#FFC857), 2px stroke
  - Malicious: danger (#FF3B3B), 2px stroke

**Statistics Cards** (Below chart, 24px gap)
- Auto Layout: Horizontal, 16px gap
- 3 cards: 288px each
- Each card:
  - Padding: 12px
  - Border Radius: 8px
  - Background: Respective color at 5% opacity
  - Label: 11px, text-muted
  - Value: 28px, semibold, respective color
  - Unit: 11px, text-muted

#### Alerts Panel Card (4 columns)
**Position**: Column 9-12  
**Size**: 424 x 420px  
**Padding**: 24px  
**Border Radius**: 16px  
**Background**: Card gradient + blur

**Header** (Auto Layout: horizontal, space-between)
- Title: "Active Alerts" (20px)
- Badge: "8 Active" (danger bg 20%, 12px)

**Alert List** (Scrollable, 24px gap)
- Max Height: 340px
- Overflow: Auto scroll
- Custom scrollbar: primary at 30%

**Alert Item** (Auto Layout: horizontal, 12px gap)
- Padding: 16px
- Border Radius: 8px
- Background: bg-card at 50%
- Border Left: 3px solid (severity color)
- Border: severity color at 25% opacity

Content Structure:
- Icon: 16x16px (severity icon)
- Text Group:
  - Type: 14px, semibold, text-primary
  - Severity Badge: 11px, uppercase, severity bg
  - Description: 12px, text-muted
  - Footer: Source IP (mono, primary) + Timestamp (12px, text-muted)

---

### 4. Middle Grid Section (Malware + IP Table)
**Auto Layout**: Horizontal, 24px gap  
**Size**: 1376 x 360px

#### Malware Behavior Panel (6 columns)
**Size**: 676 x 360px  
**Padding**: 24px  
**Border Radius**: 16px

**Header**
- Icon (Bug): 20x20px, danger color
- Title: "Malware Behavior Analysis" (20px)
- Status Indicator: 8px pulse dot + "Monitoring" label

**Chart Area**
- Size: 628 x 200px
- Type: Area chart, stacked
- 3 series: CPU, File Ops, Network Calls
- Gradient fills with respective colors

**Stats Cards** (3 columns, 16px gap)
- Each: 200px width
- Value: 20px, semibold
- Label: 11px, text-muted

#### IP Table Card (6 columns)
**Size**: 676 x 360px  
**Padding**: 24px  
**Border Radius**: 16px

**Header**
- Icon (Globe): 20x20px, primary
- Title: "Top Attack Sources" (20px)
- Icon (TrendingUp): 20x20px, danger

**Table**
- Border: primary at 10%
- Border Radius: 8px

**Table Header**
- Background: bg-card at 80%
- Padding: 12px
- Text: 11px, semibold, uppercase, text-muted

**Table Rows**
- Padding: 12px
- Alternate bg: bg-card at 30% / transparent
- Border top: primary at 5%
- Hover: Scale 1.01

Columns:
1. IP Address: 200px, mono font, primary
2. Origin: 80px, centered, 28px emoji
3. Attacks: 100px, right-aligned, semibold
4. Threat: 100px, centered, badge
5. Last Seen: 120px, right-aligned, text-muted

**Summary Card** (Below table, 24px gap)
- Padding: 12px
- Background: danger at 10%
- Label + Total value

---

### 5. Bottom Section (Timeline)
**Position**: Below middle section, 24px gap  
**Size**: 1376 x 200px  
**Padding**: 24px  
**Border Radius**: 16px

**Header**
- Icon (Clock): 20x20px, primary
- Title: "Threat Timeline" (20px)
- Time Range: "Last hour" (text-muted, right)

**Timeline Structure**
- Vertical line: 2px, left-aligned, gradient (primary fade)
- Events: Auto layout vertical, 16px gap

**Event Item**
- Dot: 16x16px circle, border 2px (severity color), center pulse dot 8x8px
- Dot Position: -32px from left edge
- Content Card:
  - Padding: 12px
  - Border Left: 2px solid (severity color at 40%)
  - Background: bg-card at 50%
  - Auto Layout: horizontal, space-between
  - Timestamp: Mono, 14px, primary
  - Event Name: 14px, text-primary
  - Severity Badge: 11px, uppercase

---

### 6. Bottom Stats Bar
**Position**: x: 0, y: 976  
**Size**: 1440 x 48px  
**Auto Layout**: Horizontal, space-around  
**Background**: bg-card at 90%, blur 8px  
**Border Top**: primary at 10%, 1px

**Stat Item** (4 total)
- Auto Layout: Horizontal, 8px gap
- Label: 11px, text-muted
- Value: 16px, semibold (color varies)

Stats:
1. Total Events Today: primary
2. Active Threats: danger
3. Blocked Attacks: warning
4. System Health: primary

---

## 🎭 Component States

### Hover States
- Cards: Scale 1.02, border opacity +5%
- Buttons: Brightness 110%
- Table Rows: Background opacity +10%

### Active States
- Selected Alert: Border glow, shadow increase
- Selected Filter: Background opacity +20%

### Loading States
- Skeleton screens with shimmer effect
- Pulse animation on placeholders

### Error States
- Red border, danger background at 10%
- Error icon + message

---

## 🎨 Background Pattern

**Main Background** (#0B1020)
- Radial Gradient 1: 20% 50%, primary at 3%, fade to transparent
- Radial Gradient 2: 80% 80%, danger at 3%, fade to transparent
- Grid Pattern (Vertical): 40px repeat, primary at 3%
- Grid Pattern (Horizontal): 40px repeat, primary at 3%

---

## ✨ Animations

### Pulse (Status Indicators)
- Duration: 2s
- Easing: Ease-in-out
- Repeat: Infinite
- Scale: 1 → 1.2 → 1
- Opacity: 1 → 0.5 → 1

### Hover Scale
- Duration: 200ms
- Easing: Ease-out
- Transform: Scale 1 → 1.02

### Fade In (Page Load)
- Duration: 500ms
- Easing: Ease-out
- Opacity: 0 → 1

### Data Update (Charts)
- Duration: 800ms
- Easing: Ease-in-out
- Smooth line transitions

---

## 📱 Responsive Breakpoints

| Breakpoint | Width | Grid Columns | Layout Changes |
|------------|-------|--------------|----------------|
| Desktop | 1440px+ | 12 | Default layout |
| Laptop | 1024-1439px | 12 | Reduced gaps (16px) |
| Tablet | 768-1023px | 8 | Stack middle section |
| Mobile | <768px | 4 | Single column layout |

---

## 🔍 Visual Hierarchy

### Primary Focus
1. System Status (Top left)
2. Traffic Chart (Largest card)
3. Active Alerts (Right panel)

### Secondary Focus
4. Malware Analysis
5. IP Threats Table

### Tertiary Focus
6. Timeline
7. Bottom Stats

**Visual Weight**: Achieved through:
- Size (Traffic Chart = 2x other cards)
- Color (Critical alerts = bright red)
- Motion (Pulse animations on threats)
- Position (F-pattern reading flow)

---

## 🎯 Interaction Patterns

### Click Actions
- Alert Item → Expand details modal
- IP Address → Show IP details drawer
- Timeline Event → Jump to related alert
- Chart Legend → Toggle series visibility

### Hover Tooltips
- Chart Data Points → Show exact values
- Icons → Show action labels
- Badges → Show full severity description
- Stats → Show trend percentage

### Keyboard Navigation
- Tab: Navigate between cards
- Arrow Keys: Navigate within lists
- Enter: Activate selected item
- Esc: Close modals/drawers

---

**Pixel-perfect specifications for Figma implementation** 🎨
**Ready for handoff to development** 🚀
