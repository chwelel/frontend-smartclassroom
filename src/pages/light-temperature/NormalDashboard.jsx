// ==========================================
// NORMAL DASHBOARD (UPDATED REALTIME)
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

export default function NormalDashboard({
  sensorData,
  sensorHistory,
}) {
  return (
    <div className="lt-dashboard normal-theme">
      <AnalyticsHeader />

      <SummaryCards
        condition="normal"
        temperature={sensorData.temperature}
        lux={sensorData.lux}
        activity={sensorData.activity}
      />

      <div className="lt-chart-grid">
        <TemperatureChart
          condition="normal"
          sensorHistory={sensorHistory}
        />
        <LightChart
          condition="normal"
          sensorHistory={sensorHistory}
        />
      </div>

      <div className="lt-activity-grid">
        <StudentActivityChart condition="normal" />
        <HealthMetrics condition="normal" />
      </div>

      <HistoricalTable condition="normal" />

      <div className="lt-bottom-grid">
        <ComfortStatusCard condition="normal" />
        <AIRecommendationPanel condition="normal" />
      </div>
    </div>
  );
}