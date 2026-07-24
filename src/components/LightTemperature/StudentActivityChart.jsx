import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

export default function StudentActivityChart({ condition }) {

  const productivityHistory = {
    normal: [
      { time: "08:00", value: 88 },
      { time: "10:00", value: 91 },
      { time: "12:00", value: 87 },
      { time: "14:00", value: 93 },
      { time: "16:00", value: 89 },
    ],

    hot: [
      { time: "08:00", value: 76 },
      { time: "10:00", value: 70 },
      { time: "12:00", value: 64 },
      { time: "14:00", value: 57 },
      { time: "16:00", value: 52 },
    ],

    dim: [
      { time: "08:00", value: 72 },
      { time: "10:00", value: 66 },
      { time: "12:00", value: 60 },
      { time: "14:00", value: 55 },
      { time: "16:00", value: 50 },
    ],
  };

  const color =
    condition === "normal"
      ? "#3b82f6"
      : condition === "hot"
      ? "#f97316"
      : "#f59e0b";

  const title =
    condition === "normal"
      ? "📊 Produktivitas Mahasiswa"
      : condition === "hot"
      ? "📊 Produktivitas Mahasiswa - Penurunan Fokus"
      : "📊 Produktivitas Mahasiswa - Inaktif";

  const statusText =
    condition === "normal"
      ? "✔ Produktivitas Stabil"
      : condition === "hot"
      ? "⚠ Produktivitas Menurun"
      : "⚠ Fokus Menurun";

  return (
    <div className="lt-panel">
      <h3>{title}</h3>

      <ResponsiveContainer width="100%" height={260}>
        <BarChart
          data={productivityHistory[condition]}
          barCategoryGap="8%"
        >
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="#e5e7eb"
          />

          <XAxis
            dataKey="time"
            tick={{ fontSize: 13 }}
            axisLine={false}
            tickLine={false}
          />

          <YAxis
            domain={[0, 100]}
            tick={{ fontSize: 13 }}
            axisLine={false}
            tickLine={false}
          />

          <Tooltip
            formatter={(value) => [`${value}%`, "Produktivitas"]}
          />

          <Bar
            dataKey="value"
            fill={color}
            radius={[6, 6, 0, 0]}
            barSize={90}
          />
        </BarChart>
      </ResponsiveContainer>

      <div className="lt-chart-footer">
        <span>Produktivitas Mahasiswa / 2 Jam</span>
        <span>{statusText}</span>
      </div>
    </div>
  );
}