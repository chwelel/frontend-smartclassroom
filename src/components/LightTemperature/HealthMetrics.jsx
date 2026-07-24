import React from "react";

export default function HealthMetrics({ condition }) {
  const metrics = {
    normal: [
      { label: "Produktivitas", value: 88, status: "Tinggi", color: "#22c55e" },
      { label: "Wellness Score", value: 85, status: "Baik", color: "#22c55e" },
      { label: "Durasi Duduk", value: 72, status: "Normal", color: "#3b82f6" },
    ],

    hot: [
      { label: "Produktivitas", value: 45, status: "Rendah", color: "#f97316" },
      { label: "Wellness Score", value: 42, status: "Peringatan", color: "#ef4444" },
      { label: "Tingkat Kelelahan", value: 78, status: "Tinggi", color: "#ef4444" },
    ],

    dim: [
      { label: "Produktivitas", value: 55, status: "Berkurang", color: "#eab308" },
      { label: "Wellness Score", value: 52, status: "Alert", color: "#eab308" },
      { label: "Ketegangan Mata", value: 76, status: "Tinggi", color: "#f97316" },
    ],
  };

  const currentMetrics = metrics[condition] || metrics.normal;

  return (
    <div className="lt-panel health-panel">
      <h3>Metrik Kesehatan</h3>

      {currentMetrics.map((metric, index) => (
        <div key={index} className="health-item">
          <div className="health-header">
            <span>{metric.label}</span>
            <span style={{ color: metric.color, fontWeight: 700 }}>
              {metric.status}
            </span>
          </div>

          <div className="health-bar-bg">
            <div
              className="health-bar-fill"
              style={{
                width: `${metric.value}%`,
                backgroundColor: metric.color,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}