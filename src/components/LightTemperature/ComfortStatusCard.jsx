import React from "react";
import { FaCheckCircle, FaExclamationTriangle, FaExclamationCircle } from "react-icons/fa";

export default function ComfortStatusCard({ condition }) {
  const config = {
    normal: {
      title: "OPTIMAL",
      subtitle: "Lingkungan pembelajaran ideal tercapai",
      icon: <FaCheckCircle size={36} />,
      className: "comfort-card normal",
      productivity: 88,
      wellness: 85,
      productivityLabel: "Tinggi",
      wellnessLabel: "Baik",
    },
    hot: {
      title: "TERLALU PANAS",
      subtitle: "Suhu ruangan melebihi batas optimal",
      icon: <FaExclamationTriangle size={36} />,
      className: "comfort-card hot",
      productivity: 45,
      wellness: 38,
      productivityLabel: "Rendah",
      wellnessLabel: "Peringatan",
    },
    dim: {
      title: "TERLALU REDUP",
      subtitle: "Pencahayaan tidak memadai untuk pembelajaran",
      icon: <FaExclamationCircle size={36} />,
      className: "comfort-card dim",
      productivity: 65,
      wellness: 58,
      productivityLabel: "Berkurang",
      wellnessLabel: "Alert",
    },
  };

  const data = config[condition] || config.normal;

  return (
    <div className={data.className}>
      <div className="comfort-header">
        <div className="comfort-icon">{data.icon}</div>
        <h3>Status Kenyamanan</h3>
      </div>

      <h2>{data.title}</h2>
      <p>{data.subtitle}</p>

      <div className="comfort-divider"></div>

      <div className="comfort-metric">
        <div className="metric-row">
          <span>Produktivitas</span>
          <span>{data.productivityLabel}</span>
        </div>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${data.productivity}%` }}
          ></div>
        </div>
      </div>

      <div className="comfort-metric">
        <div className="metric-row">
          <span>Wellness Score</span>
          <span>{data.wellnessLabel}</span>
        </div>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${data.wellness}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
}