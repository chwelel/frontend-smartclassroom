import React, { useEffect, useState } from "react";

import NormalDashboard from "./NormalDashboard";
import HotDashboard from "./HotDashboard";
import DimDashboard from "./DimDashboard";

import {
  fetchLatestSensorData,
  fetchSensorHistory,
} from "../../services/lightTemperatureService";

export default function LightTemperatureDashboard() {
  const [sensorData, setSensorData] = useState({
    temperature: 25,
    lux: 300,
    activity: 75,
  });

  const [sensorHistory, setSensorHistory] = useState([]);

  const [condition, setCondition] = useState("normal");

  useEffect(() => {
    const loadSensor = async () => {
      try {
        // latest realtime
        const latest = await fetchLatestSensorData();

        // historical realtime
        const history = await fetchSensorHistory();

        if (latest) {
          const temp = latest.temp;
          const lux = latest.lux;

          setSensorData({
            temperature: temp,
            lux: lux,
            activity:
              temp > 28
                ? 52
                : lux < 100
                ? 55
                : 88,
          });

          if (temp > 28) {
            setCondition("hot");
          } else if (lux < 100) {
            setCondition("dim");
          } else {
            setCondition("normal");
          }
        }

        if (history && history.length > 0) {
          setSensorHistory(history.reverse());
        }
      } catch (error) {
        console.error("Sensor fetch error:", error);
      }
    };

    loadSensor();

    const interval = setInterval(loadSensor, 3000);

    return () => clearInterval(interval);
  }, []);

  switch (condition) {
    case "hot":
      return (
        <HotDashboard
          sensorData={sensorData}
          sensorHistory={sensorHistory}
        />
      );

    case "dim":
      return (
        <DimDashboard
          sensorData={sensorData}
          sensorHistory={sensorHistory}
        />
      );

    default:
      return (
        <NormalDashboard
          sensorData={sensorData}
          sensorHistory={sensorHistory}
        />
      );
  }
}