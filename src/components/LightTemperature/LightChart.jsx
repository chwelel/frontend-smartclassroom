// ==========================================
// src/components/lightTemperature/LightChart.jsx
// FULL REALTIME LIGHT GRAPH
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

export default function LightChart({ condition, sensorHistory = [] }) {
  const data = sensorHistory.map((item) => ({
    time: item.time,
    value: item.lux,
  }));

  return (
    <div className="lt-panel">
      <h3>☀ Grafik Pencahayaan Historis</h3>

      <ResponsiveContainer width="100%" height={250}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />

          <XAxis
            dataKey="time"
            tick={{ fill: "#6b7280", fontSize: 12 }}
          />

          <YAxis
            domain={[
              (dataMin) => Math.floor(dataMin - 50),
              (dataMax) => Math.ceil(dataMax + 50),
            ]}
            tick={{ fill: "#6b7280", fontSize: 12 }}
          />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="value"
            stroke="#f59e0b"
            strokeWidth={3}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>

      <div className="lt-chart-footer">
        <span>Zona Ideal: 250-350 Lux</span>
        <span>
          {condition === "dim"
            ? "❌ Sangat Rendah"
            : "✔ Nyaman"}
        </span>
      </div>
    </div>
  );
}