// ==========================================
// DIM DASHBOARD (UPDATED REALTIME)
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

export default function DimDashboard({
  sensorData,
  sensorHistory,
}) {
  return (
    <div className="lt-dashboard dim-theme">
      <AnalyticsHeader />

      <div className="lt-alert-banner dim-alert">
        ⚠ Peringatan: Pencahayaan Ruangan Redup
        <span>
          Intensitas cahaya di bawah standar.
          Tingkatkan pencahayaan untuk kenyamanan visual.
        </span>
      </div>

      <SummaryCards
        condition="dim"
        temperature={sensorData.temperature}
        lux={sensorData.lux}
        activity={sensorData.activity}
      />

      <div className="lt-chart-grid">
        <TemperatureChart
          condition="dim"
          sensorHistory={sensorHistory}
        />
        <LightChart
          condition="dim"
          sensorHistory={sensorHistory}
        />
      </div>

      <div className="lt-activity-grid">
        <StudentActivityChart condition="dim" />
        <HealthMetrics condition="dim" />
      </div>

      <HistoricalTable condition="dim" />

      <div className="lt-bottom-grid">
        <ComfortStatusCard condition="dim" />
        <AIRecommendationPanel condition="dim" />
      </div>
    </div>
  );
}