# 🛸 AEGIS – Autonomous Exploration for Gathering Increased Science

> **NASA-inspired AI system** for autonomous planetary exploration. Full-stack simulation with mission control dashboard + Arduino rover mimic.

[![NASA](https://img.shields.io/badge/NASA-Inspired-0B3D91?style=flat-square)](https://www.nasa.gov)
[![Full Stack](https://img.shields.io/badge/Full%20Stack-React%20%2B%20Node.js-61DAFB?style=flat-square)](https://react.dev)
[![Arduino](https://img.shields.io/badge/Arduino-Rover%20Mimic-00979D?style=flat-square)](https://www.arduino.cc)

---

## 📸 Screenshot

![AEGIS Mission Control Dashboard](./assets/image.png)

*Mission Control interface: rover status, identified targets, science data, mission summary, and AEGIS decision log.*

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Project Structure](#-project-structure)
- [Quick Start](#-quick-start)
- [Implementation](#-implementation)
- [API Reference](#-api-reference)
- [Arduino Rover](#-arduino-rover)
- [Features](#-features)
- [Assets](#-assets)
- [User Stories](#-user-stories)
- [Tech Stack](#-tech-stack)
- [License](#-license)

---

## 🌟 Overview

**AEGIS** (Autonomous Exploration for Gathering Increased Science) is an AI-powered system used on NASA's Perseverance rover to autonomously collect scientific data during planetary exploration—without waiting for Earth commands.

This project provides:

| Component | Description |
|-----------|-------------|
| 🖥️ **Web Dashboard** | Mission control UI with rover status, targets, and science data |
| ⚡ **REST API** | Backend simulation of AEGIS AI logic |
| 🤖 **Arduino Rover** | Physical rover mimic with LEDs, servo, and Serial output |

### 🎯 Core Capabilities

- 🔍 **Identify** – Scientifically interesting targets (rocks, minerals, geological features)
- 📊 **Prioritize** – Targets ranked by scientific value, distance, and resources
- 🧪 **Collect** – Autonomous spectrometer/camera data collection
- 🔄 **Adapt** – Real-time decisions without Earth intervention

---

## 📁 Project Structure

```
aegis/
├── 📄 README.md                 # This file
├── 📄 USER_STORY.md             # User stories & acceptance criteria
├── 📄 package.json              # Root scripts
├── 📂 assets/                   # Screenshots & media
│   └── image.png                # Mission Control dashboard screenshot
│
├── 📂 backend/                  # Node.js + Express API
│   ├── package.json
│   ├── server.js                # Express app, CORS, routes
│   ├── routes/
│   │   ├── mission.js           # Status, summary, decisions, mode
│   │   ├── targets.js           # List targets, trigger scan
│   │   └── science.js           # Data, collect, priorities
│   └── data/
│       └── simulator.js         # AEGIS AI simulation logic
│
├── 📂 frontend/                 # React + Vite dashboard
│   ├── package.json
│   ├── vite.config.js           # Proxy /api → backend:3001
│   ├── index.html
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── index.css
│       ├── App.css
│       ├── api/client.js        # API fetch wrapper
│       └── components/
│           ├── RoverStatus.jsx   # Rover state, power, mode toggle
│           ├── TargetList.jsx    # Scan & collect targets
│           ├── ScienceData.jsx   # Collected science records
│           └── MissionControl.jsx # Summary & decision log
│
└── 📂 arduino/                  # Physical rover mimic
    ├── README.md                # Wiring & hardware guide
    └── aegis_rover/
        └── aegis_rover.ino      # Arduino sketch
```

---

## 🚀 Quick Start

### 📌 Prerequisites

- **Node.js** 18+
- **npm** or yarn

### 1️⃣ Install Dependencies

```bash
cd aegis
npm run install:all
```

### 2️⃣ Start Backend

```bash
npm run backend
```

✅ Backend runs at **http://localhost:3001**

### 3️⃣ Start Frontend

```bash
npm run frontend
```

✅ Frontend runs at **http://localhost:5173**

### 4️⃣ Open Dashboard

Navigate to **http://localhost:5173** to view the Mission Control Dashboard.

> 💡 **Tip:** Run backend and frontend in separate terminals.

---

## ⚙️ Implementation

### 🔧 Backend (`backend/`)

| File | Purpose |
|------|---------|
| `server.js` | Express app, CORS, route mounting, health check, seed targets on startup |
| `data/simulator.js` | In-memory rover state, target types, scan/collect logic, decision log |
| `routes/mission.js` | `GET /status`, `GET /summary`, `GET /decisions`, `PUT /mode` |
| `routes/targets.js` | `GET /`, `POST /scan` |
| `routes/science.js` | `GET /data`, `GET /priorities`, `POST /collect/:targetId` |

**Simulator Logic:**
- Target types: `basalt`, `clay`, `sulfate`, `iron_oxide`, `carbonate`, `silicate`
- Minerals: `olivine`, `pyroxene`, `plagioclase`, `hematite`, `gypsum`, `jarosite`, `calcite`, `chloride`
- Priority: high (confidence ≥85%), medium (≥70%), low otherwise
- Instruments: PIXL, SHERLOC

### 🎨 Frontend (`frontend/`)

| Component | Purpose |
|-----------|---------|
| `RoverStatus` | Power bar, position, heading, mode toggle (Science ↔ Efficiency), targets/data counts |
| `TargetList` | "Scan for Targets" button, target cards with confidence/distance/value, "Collect Data" |
| `ScienceData` | List of collected records with spectra, instruments, timestamps |
| `MissionControl` | Mission summary (sol, targets, efficiency), AEGIS decision log |

**API Client:** `fetch` wrapper for all endpoints, uses Vite proxy (`/api` → `localhost:3001`).

---

## 📡 API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/health` | Health check |
| `GET` | `/api/mission/status` | Rover status, power, position, targets, data count |
| `GET` | `/api/mission/summary` | Sol, targets, efficiency score |
| `GET` | `/api/mission/decisions` | AEGIS decision log |
| `PUT` | `/api/mission/mode` | Set mode: `science_driven` \| `efficiency_driven` |
| `GET` | `/api/targets` | List identified targets |
| `POST` | `/api/targets/scan` | Trigger new target scan |
| `GET` | `/api/science/data` | Collected science data |
| `GET` | `/api/science/priorities` | Downlink priority queue |
| `POST` | `/api/science/collect/:targetId` | Collect data from target |

### Example Response: `GET /api/mission/status`

```json
{
  "id": "PERSEVERANCE-AEGIS",
  "status": "active",
  "position": { "x": 18.4447, "y": 77.4508 },
  "heading": 45,
  "power": 87,
  "sol": 1427,
  "mode": "science_driven",
  "targetsIdentified": 5,
  "dataCollected": 2
}
```

---

## 🤖 Arduino Rover

Physical rover mimic with LEDs, servo, and Serial output. See [arduino/README.md](./arduino/README.md) for full details.

### 🔌 Hardware

| Component | Qty | Notes |
|-----------|-----|-------|
| Arduino Uno/Nano | 1 | Or compatible |
| LED (Green) | 1 | Power/status |
| LED (Blue) | 2 | Mode, Scanning |
| LED (Red) | 1 | Collecting |
| 220Ω Resistor | 4 | One per LED |
| SG90 Servo | 1 | Instrument arm |
| Push Button | 1 | Trigger scan |
| Potentiometer 10k | 1 | Optional – power |

### 🔗 Wiring

| Arduino | Component |
|---------|-----------|
| D2 | LED Power (Green) → 220Ω → GND |
| D3 | LED Mode (Blue) → 220Ω → GND |
| D4 | LED Scanning (Blue) → 220Ω → GND |
| D5 | LED Collect (Red) → 220Ω → GND |
| D6 | Button → GND |
| D9 | Servo signal |
| A0 | Potentiometer (optional) |

### 🎮 Behavior

| Action | Result |
|--------|--------|
| 👆 Short press | Trigger scan |
| ⏱️ Long press (2s) | Toggle Science ↔ Efficiency mode |
| 🤖 Auto | Scan every 30s when idle |

### 📥 Upload

1. Open `arduino/aegis_rover/aegis_rover.ino` in Arduino IDE
2. Select board (Uno/Nano) and port
3. Upload
4. Open Serial Monitor at 9600 baud

---

## ✨ Features

| Feature | Web | Arduino |
|---------|-----|---------|
| 🚗 Rover status (power, position, heading) | ✅ | ✅ (Serial) |
| 🔄 Mode toggle (Science / Efficiency) | ✅ | ✅ |
| 🔍 Target identification | ✅ | ✅ (simulated) |
| 📊 Target prioritization (high/medium/low) | ✅ | ✅ |
| 🧪 Science data collection | ✅ | ✅ |
| 📋 Decision log | ✅ | ✅ (Serial) |
| 📈 Mission summary & metrics | ✅ | — |
| ⚡ Real-time dashboard updates | ✅ | — |

---

## 📁 Assets

| File | Description |
|------|-------------|
| `assets/image.png` | Screenshot of the Mission Control dashboard: rover status, targets, science data, mission summary, decision log |

---

## 📖 User Stories

See [USER_STORY.md](./USER_STORY.md) for:

- 📋 7 user stories with acceptance criteria
- 👤 Personas (Mission Scientist, Planner, Ground Controller, etc.)
- ⚙️ Technical constraints & success metrics

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, Vite, CSS |
| Backend | Node.js, Express |
| Data | In-memory simulation |
| Hardware | Arduino (C++) |

---

## 📜 License

Educational project inspired by NASA's AEGIS system. Not affiliated with NASA.
