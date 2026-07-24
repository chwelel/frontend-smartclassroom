import React from "react";
import "../../styles/lightTemperature/summaryCards.css";

export default function SummaryCards({
  condition,
  temperature,
  lux,
  seatCount,
}) {
  const config = {
    normal: {
      tempStatus: "Optimal (24-26°C)",
      lightStatus: "Ideal (250-350 Lux)",
      seatStatus: "Kursi Terisi",
    },
    hot: {
      tempStatus: "⚠ Terlalu Panas",
      lightStatus: "Normal (250-350 Lux)",
      seatStatus: "Kursi Terisi Menurun",
    },
    dim: {
      tempStatus: "Normal (24-26°C)",
      lightStatus: "⚠ Terlalu Redup",
      seatStatus: "Kehadiran Menurun",
    },
  };

  const status = config[condition];

  return (
    <div className="lt-summary-grid">
      {/* ===================================== */}
      {/* SUHU */}
      {/* ===================================== */}
      <div className={`lt-card temp-card ${condition}`}>
        <div className="lt-card-icon">🌡</div>

        <div className="lt-card-content">
          <h4>Suhu Ruangan</h4>
          <h2>{temperature?.toFixed(1)}°C</h2>
          <p>{status.tempStatus}</p>
        </div>
      </div>

      {/* ===================================== */}
      {/* CAHAYA */}
      {/* ===================================== */}
      <div className={`lt-card light-card ${condition}`}>
        <div className="lt-card-icon">☀</div>

        <div className="lt-card-content">
          <h4>Intensitas Cahaya</h4>
          <h2>{lux?.toFixed(0)} Lux</h2>
          <p>{status.lightStatus}</p>
        </div>
      </div>

      {/* ===================================== */}
      {/* POSISI KURSI */}
      {/* ===================================== */}
      <div className={`lt-card seat-card ${condition}`}>
        <div className="lt-card-icon">🪑</div>

        <div className="lt-card-content">
          <h4>Posisi Kursi</h4>
          <h2>{seatCount || 20}/32</h2>
          <p>{status.seatStatus}</p>
        </div>
      </div>
    </div>
  );
}