// ==========================================
// src/components/lightTemperature/TemperatureChart.jsx
// FULL REALTIME TEMPERATURE GRAPH
// ==========================================

import React from "react";
import {
  LineChart,
  Line,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export default function TemperatureChart({ condition, sensorHistory = [] }) {
  const color =
    condition === "hot"
      ? "#ef4444"
      : condition === "dim"
      ? "#10b981"
      : "#10b981";

  const data = sensorHistory.map((item) => ({
    time: item.time,
    value: item.temp,
  }));

  return (
    <div className="lt-panel">
      <h3>🌡 Grafik Suhu Historis</h3>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />

          <XAxis
            dataKey="time"
            tick={{ fill: "#6b7280", fontSize: 12 }}
          />

          <YAxis
            domain={[
              (dataMin) => Math.floor(dataMin - 3),
              (dataMax) => Math.ceil(dataMax + 3),
            ]}
            tick={{ fill: "#6b7280", fontSize: 12 }}
          />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={3}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>

      <div className="lt-chart-footer">
        <span>Zona Optimal: 24-26°C</span>
        <span>
          {condition === "hot" ? "❌ Meningkat" : "✔ Stabil"}
        </span>
      </div>
    </div>
  );
}