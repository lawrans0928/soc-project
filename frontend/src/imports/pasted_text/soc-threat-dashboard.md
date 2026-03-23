Act as a Senior UI/UX Designer + Staff Frontend Engineer (15+ years experience).

Design and build a production-ready AI-Powered SOC Threat Hunting Dashboard.

Your output must include THREE SECTIONS ONLY:

Figma Wireframe (exact layout)

React + Tailwind Code

Component Architecture

Do NOT skip any section. Be precise, structured, and implementation-ready.

📌 PROJECT CONTEXT

Build a real-time cybersecurity SOC dashboard that monitors logs, detects threats using ML, and visualizes them clearly.

The UI must feel like:

Splunk

IBM QRadar

CrowdStrike Falcon

Focus heavily on visual clarity, real-time feedback, and alert visibility.

🎨 DESIGN SYSTEM

Theme: Dark (mandatory)

Colors:

Background: #0B1020

Card: #121A2B

Primary: #00F5D4

Danger: #FF3B3B

Warning: #FFC857

Text: #E6EDF3

Typography:

Font: Inter

Style: clean, modern, readable

UI Style:

Glassmorphism

Soft glow

Subtle grid background

Rounded cards (xl)

Smooth hover + pulse animations

🧩 SECTION 1: FIGMA WIREFRAME (VERY DETAILED)

Provide a frame-by-frame layout description using:

Desktop frame size (1440x1024)

12-column grid

Exact spacing (padding, margins)

Component placement (pixel-level clarity)

Must include:

1. Top Status Bar (Full Width)

Height: ~70px

Left: System Status (Normal / Under Attack)

Center: Live clock

Right: Notification bell + alert count

2. Main Grid Layout (Below Header)

Split layout:

LEFT (8 columns):

Traffic Monitoring Panel (Hero)

Large line chart

Title + legend

RIGHT (4 columns):

Alerts Panel (scrollable)

3. Bottom Section (Full Width Split)

LEFT:

Malware Behavior Panel

CPU graph

File activity

RIGHT:

Attack Source / IP Table

4. Bottom Strip

Threat Timeline (horizontal)

Include:

Spacing system (8px grid)

Card padding

Border radius

Visual hierarchy notes

💻 SECTION 2: REACT + TAILWIND CODE

Requirements:

Use React (functional components)

Tailwind CSS only

Clean, modular code

Must include components:

Navbar / StatusBar

TrafficChart (use recharts or chart.js)

AlertsPanel

MalwarePanel

IPTable

Timeline

Include:

Dummy data (realistic cybersecurity logs)

State simulation (normal vs attack)

Conditional styling (red alerts, spikes)

Animations (pulse, glow)

Structure:

App.jsx (main layout)

Separate components

Clean props usage

🧱 SECTION 3: COMPONENT ARCHITECTURE (PRO LEVEL)

Provide:

Folder Structure

Example:
src/
├── components/
├── pages/
├── hooks/
├── services/
├── utils/
├── data/

Component Hierarchy Tree

Example:
App
├── StatusBar
├── Dashboard
│ ├── TrafficChart
│ ├── AlertsPanel
│ ├── MalwarePanel
│ ├── IPTable
│ └── Timeline

State Management Strategy

Local state vs global

Suggested: Zustand / Context API

Real-time simulation approach

Data Flow

Log ingestion → ML detection → UI update

Scalability Notes

WebSocket integration (future)

API-ready structure

Performance considerations

⚠️ STRICT RULES

No vague explanations

No missing sections

No basic beginner-level output

Everything must be real-world, production-level

Focus on clarity + visual hierarchy

🎯 GOAL

The result should be:

Directly usable for Figma design

Immediately implementable in React

Strong enough for hackathons / demos / portfolio