# Machine Condition Monitoring

## Problem Statement

This project monitors machine vibration and temperature readings to detect abnormal machine conditions. It helps supervisors identify warning conditions early and schedule maintenance before machine failure.

## Technologies Used

- React (Vite)
- HTML
- CSS
- JavaScript
- JSON
- ESP32 Simulation (Wokwi)

## Features

- Search Machine ID
- Filter by Alert Status
- Dashboard Cards
- Machine Condition Table
- Loading State
- Error Handling
- No Records Found
- Responsive User Interface

## Dataset Fields

- reading_id
- machine_id
- vibration
- temperature
- alert_flag
- recorded_at

## Edge Cases Included

- Missing vibration value (`null`)
- Similar Machine IDs (`M001` and `M001A`)
- Unrelated record (`UNRELATED`)

## How to Run

1. Install dependencies

```bash
npm install
```

2. Start the application

```bash
npm run dev
```

3. Open your browser and visit

```
http://localhost:5173
```

## Project Structure

```
machine-monitoring/
│
├── public/
│   └── machineData.json
│
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
│
├── README.md
├── package.json
└── vite.config.js
```

## Author

**Subashree B**

Prince Shri Venkateswara Padmavathy Engineering College

Department of Computer Science and Engineering