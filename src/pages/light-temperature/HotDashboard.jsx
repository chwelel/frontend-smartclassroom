// ==========================================
// HOT DASHBOARD (UPDATED REALTIME)
// ==========================================
import React from "react";
import "../../styles/lightTemperature/lightTemperatureDashboard.css";

import AnalyticsHeader from "../../components/LightTemperature/AnalyticsHeader";
import SummaryCards from "../../components/LightTemperature/SummaryCards";
import TemperatureChart from "../../components/LightTemperature/TemperatureChart";
import LightChart from "../../components/LightTemperature/LightChart";
import StudentActivityChart from "../../components/LightTemperature/StudentActivityChart";
import HealthMetrics from "../../components/LightTemperature/HealthMetrics";
import HistoricalTable from "../../components/LightTemperature/HistoricalTable";
import ComfortStatusCard from "../../components/LightTemperature/ComfortStatusCard";
import AIRecommendationPanel from "../../components/LightTemperature/AIRecommendationPanel";

export default function HotDashboard({
  sensorData,
  sensorHistory,
}) {
  return (
    <div className="lt-dashboard hot-theme">
      <AnalyticsHeader />

      <div className="lt-alert-banner hot-alert">
        ⚠ Peringatan: Suhu Ruangan Tinggi
        <span>
          Kondisi tidak optimal untuk pembelajaran.
          Segera sesuaikan pengaturan AC.
        </span>
      </div>

      <SummaryCards
        condition="hot"
        temperature={sensorData.temperature}
        lux={sensorData.lux}
        activity={sensorData.activity}
      />

      <div className="lt-chart-grid">
        <TemperatureChart
          condition="hot"
          sensorHistory={sensorHistory}
        />
        <LightChart
          condition="hot"
          sensorHistory={sensorHistory}
        />
      </div>

      <div className="lt-activity-grid">
        <StudentActivityChart condition="hot" />
        <HealthMetrics condition="hot" />
      </div>

      <HistoricalTable condition="hot" />

      <div className="lt-bottom-grid">
        <ComfortStatusCard condition="hot" />
        <AIRecommendationPanel condition="hot" />
      </div>
    </div>
  );
}