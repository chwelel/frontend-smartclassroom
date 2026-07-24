import React, { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import "./StatistikPengenalan.css";
import { STATISTICS_VOICE_DATA, STATISTICS_FACE_DATA } from "../utils/mockData";

// Register Chart.js
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function StatistikPengenalan() {
  const [sensorData, setSensorData] = useState([]);

  // 🔥 Fetch data dari Django API
  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const res = await fetch("http://127.0.0.1:8000/api/attendance/sensor-data/");
        const data = await res.json();
        setSensorData(data);
      } catch (err) {
        console.error("Error fetch sensor:", err);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  // 🔥 Data sensor (reverse biar urutan waktu bener)
  const sensorLabels = sensorData.map((d) => d.time).reverse();
  const tempData = sensorData.map((d) => d.temp).reverse();
  const luxData = sensorData.map((d) => d.lux).reverse();

  const chartData = {
    labels: sensorData.length > 0 ? sensorLabels : STATISTICS_FACE_DATA.labels,
    datasets: [
      // ✅ DATA LAMA (TIDAK DIHAPUS)
      {
        label: "Wajah",
        data: STATISTICS_FACE_DATA.data,
        borderColor: "#3b82f6",
        backgroundColor: "rgba(59, 130, 246, 0.1)",
        borderWidth: 2,
        tension: 0.4,
        fill: true,
        pointRadius: 4,
      },
      {
        label: "Suara",
        data: STATISTICS_VOICE_DATA.data,
        borderColor: "#f97316",
        backgroundColor: "rgba(249, 115, 22, 0.1)",
        borderWidth: 2,
        tension: 0.4,
        fill: true,
        pointRadius: 4,
      },

      // 🔥 DATA BARU (SENSOR)
      {
        label: "Suhu (°C)",
        data: tempData,
        borderColor: "#10b981",
        backgroundColor: "rgba(16, 185, 129, 0.1)",
        borderWidth: 2,
        tension: 0.4,
        fill: true,
        pointRadius: 3,
      },
      {
        label: "Cahaya (Lux)",
        data: luxData,
        borderColor: "#eab308",
        backgroundColor: "rgba(234, 179, 8, 0.1)",
        borderWidth: 2,
        tension: 0.4,
        fill: true,
        pointRadius: 3,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: "top",
        align: "end",
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
    interaction: {
      mode: "index",
      intersect: false,
    },
  };

  return (
    <div className="statistik-pengenalan-card">
      <div className="statistik-pengenalan-header">
        <h3 className="statistik-pengenalan-title">
          Statistik Pengenalan Wajah, Suara, dan Sensor
        </h3>
      </div>

      <div className="chart-container">
        <Line data={chartData} options={chartOptions} />
      </div>
    </div>
  );
}