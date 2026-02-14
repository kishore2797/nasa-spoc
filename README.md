# 🌍 SPOC – Soil Property and Object Classification

> **NASA-inspired** AI for classifying soil types and surface objects on Mars. Enables rovers to prioritize sampling and understand terrain composition in real-time.

[![NASA](https://img.shields.io/badge/NASA-Inspired-0B3D91?style=flat-square)](https://www.nasa.gov)
[![Full Stack](https://img.shields.io/badge/Full%20Stack-React%20%2B%20Node.js-61DAFB?style=flat-square)](https://react.dev)
[![Arduino](https://img.shields.io/badge/Arduino-Sensor%20Mimic-00979D?style=flat-square)](https://www.arduino.cc)

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Project Structure](#-project-structure)
- [Quick Start](#-quick-start)
- [Implementation](#-implementation)
- [API Reference](#-api-reference)
- [Arduino](#-arduino)
- [Features](#-features)
- [User Stories](#-user-stories)
- [Tech Stack](#-tech-stack)
- [License](#-license)

---

## 🌟 Overview

**SPOC** (Soil Property and Object Classification) helps Mars rovers classify soil (regolith, sand, dust, cemented, rocky) and objects (rock, pebble, outcrop, crater)—guiding sampling and navigation decisions.

| Component | Description |
|-----------|-------------|
| 🖥️ **Web Dashboard** | Classification results, soil type, object type, confidence |
| ⚡ **REST API** | Classify samples, get history |
| 🤖 **Arduino** | Soil/object classification sensor simulation |

### 🎯 Core Capabilities

- 🌱 **Soil Classification** – Regolith, sand, dust, cemented, rocky
- 🪨 **Object Classification** – Rock, pebble, outcrop, crater, bedrock
- 📊 **Confidence Scores** – Per-class confidence (0–100%)
- ⚡ **Real-Time** – From camera/spectrometer data

---

## 📁 Project Structure

```
spoc/
├── 📄 README.md
├── 📄 USER_STORY.md
├── 📄 package.json
├── 📂 backend/
│   ├── server.js
│   ├── routes/spoc.js
│   └── data/spoc.js         # Classification logic
├── 📂 frontend/
│   └── src/App.jsx          # Classify button, results
└── 📂 arduino/
    └── spoc_sensor/         # Soil/object LED simulation
        └── spoc_sensor.ino
```

---

## 🚀 Quick Start

### 📌 Prerequisites

- **Node.js** 18+

### 1️⃣ Install

```bash
cd spoc
npm run install:all
```

### 2️⃣ Start Backend

```bash
npm run backend
```

✅ API at **http://localhost:3007**

### 3️⃣ Start Frontend

```bash
npm run frontend
```

✅ Dashboard at **http://localhost:5179**

### 4️⃣ Use

| Action | Result |
|--------|--------|
| 🔬 **Classify Sample** | Run soil + object classification |

---

## ⚙️ Implementation

### 🔧 Backend

| File | Purpose |
|------|---------|
| `data/spoc.js` | Soil types, object types, classification with confidence |
| `routes/spoc.js` | `GET /classifications`, `POST /classify` |

### 🎨 Frontend

- **Classify Sample** button
- **Results** – Soil type, object type, confidence %

---

## 📡 API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/spoc/classifications` | All classification records |
| `POST` | `/api/spoc/classify` | Run classification (optional body: `{ imageId }`) |

---

## 🤖 Arduino

Soil/object sensor simulation in `arduino/spoc_sensor/`:

| Component | Purpose |
|-----------|---------|
| LED Soil | Soil classification indicator |
| LED Object | Object classification indicator |
| Button | Trigger classification |

**Wiring:** D2–D3 → LEDs, D6 → Button

---

## ✨ Features

| Feature | Status |
|---------|--------|
| Soil classification | ✅ |
| Object classification | ✅ |
| Confidence scores | ✅ |
| Classification history | ✅ |
| Arduino sensor mimic | ✅ |

---

## 📖 User Stories

See [USER_STORY.md](./USER_STORY.md) for soil/object classification and dashboard requirements.

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React 18, Vite |
| Backend | Node.js, Express |
| Hardware | Arduino (C++) |

---

## 📜 License

Educational project inspired by NASA's SPOC. Not affiliated with NASA.
