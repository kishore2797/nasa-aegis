# 🤖 AEGIS Rover – Arduino Mimic

Arduino code that mimics NASA's AEGIS rover behavior for autonomous planetary exploration.

---

## 📋 Table of Contents

- [Hardware Requirements](#-hardware-requirements)
- [Wiring](#-wiring)
- [Behavior](#-behavior)
- [Serial Output](#-serial-output)
- [Installation](#-installation)
- [Integration with Web Dashboard](#-integration-with-web-dashboard)

---

## 🔧 Hardware Requirements

| Component | Qty | Notes |
|-----------|-----|-------|
| Arduino Uno or Nano | 1 | Or compatible |
| LED (Green) | 1 | Power/status |
| LED (Blue) | 1 | Mode indicator |
| LED (Blue) | 1 | Scanning indicator |
| LED (Red) | 1 | Collecting indicator |
| 220Ω Resistor | 4 | One per LED |
| SG90 Servo | 1 | Instrument arm (PIXL/SHERLOC) |
| Push Button | 1 | Trigger scan |
| Potentiometer 10k | 1 | Optional – power simulation |

---

## 🔌 Wiring

```
Arduino    Component
-------    --------
D2         LED Power (Green) → 220Ω → GND
D3         LED Mode (Blue) → 220Ω → GND
D4         LED Scanning (Blue) → 220Ω → GND
D5         LED Collect (Red) → 220Ω → GND
D6         Button → GND (internal pullup)
D9         Servo signal (orange)
A0         Potentiometer middle pin (optional)
5V         Servo +, Potentiometer +
GND        Servo -, Potentiometer -, LEDs
```

### Pin Summary

| Pin | Type | Function |
|-----|------|----------|
| D2 | Output | Power LED |
| D3 | Output | Mode LED |
| D4 | Output | Scanning LED |
| D5 | Output | Collect LED |
| D6 | Input | Scan button |
| D9 | PWM | Servo |
| A0 | Analog | Power potentiometer |

---

## 🎮 Behavior

| Action | Result |
|--------|--------|
| **Short press** button | Triggers scan for targets |
| **Long press** (2 sec) | Toggle mode: Science ↔ Efficiency |
| **Auto scan** | Every 30 seconds when idle |

### LED States

| LED | State | Meaning |
|-----|-------|---------|
| 🟢 Green (Power) | Solid | OK |
| 🟢 Green (Power) | Off | Low power |
| 🔵 Blue (Mode) | Solid | Science-driven |
| 🔵 Blue (Mode) | Blink | Efficiency-driven |
| 🔵 Blue (Scanning) | Fast blink | Target identification in progress |
| 🔴 Red (Collect) | On | Data collection in progress |

### Servo Positions

| Angle | State |
|-------|-------|
| 90° | Stowed/neutral |
| 45–135° | Scanning (pans during target search) |
| 120° | Deployed for science collection |

---

## 📟 Serial Output

Open **Serial Monitor at 9600 baud** to see:

| Message | When |
|---------|------|
| `=== AEGIS ROVER INIT ===` | Startup |
| `SCAN_INITIATED` | Start of target search |
| `TARGETS_IDENTIFIED` | Found targets (type, confidence, priority) |
| `COLLECTION_COMPLETE` | Science data collected |
| `MODE_CHANGE` | Mode switch |

---

## 📥 Installation

1. Open `aegis_rover/aegis_rover.ino` in Arduino IDE
2. Select board (Uno/Nano) and port
3. Click **Upload**
4. Open Serial Monitor at 9600 baud

---

## 🔗 Integration with Web Dashboard

The Arduino runs **standalone** by default. For integration with the AEGIS web dashboard:

- Use **Serial** over USB + Node.js (`serialport` package) to forward rover status to the backend
- Or use **ESP32/ESP8266** with WiFi to POST status to `http://localhost:3001/api/mission/status`
