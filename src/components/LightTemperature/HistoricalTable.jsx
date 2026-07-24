import React from "react";
import { historicalTableData } from "../../data/lightTemperatureDummyData";

export default function HistoricalTable({ condition = "normal" }) {
  // Safe fallback supaya tidak error jika condition undefined
  const tableData = historicalTableData?.[condition] || [];

  // Badge warna sesuai environment
  const getEnvironmentClass = (env) => {
    switch (env?.toLowerCase()) {
      case "optimal":
        return "env-optimal";
      case "panas":
        return "env-hot";
      case "peringatan":
        return "env-warning";
      case "redup":
        return "env-dim";
      default:
        return "";
    }
  };

  return (
    <div className="lt-panel lt-table-panel">
      <div className="lt-section-header">
        <h3>📋 Historical Data Table</h3>
        <p>Sensor & student activity logs</p>
      </div>

      <div className="lt-table-wrapper">
        <table className="lt-table">
          <thead>
            <tr>
              <th>Time</th>
              <th>Temperature</th>
              <th>Light Intensity</th>
              <th>Activity Level</th>
              <th>Focus Score</th>
              <th>Physical Status</th>
              <th>Environment</th>
            </tr>
          </thead>

          <tbody>
            {tableData.length > 0 ? (
              tableData.map((row, i) => (
                <tr key={i}>
                  <td>{row.time}</td>
                  <td>{row.temp}</td>
                  <td>{row.light}</td>
                  <td>{row.activity}</td>
                  <td>{row.focus}</td>
                  <td>{row.physical}</td>
                  <td>
                    <span
                      className={`lt-env-badge ${getEnvironmentClass(
                        row.environment
                      )}`}
                    >
                      {row.environment}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" style={{ textAlign: "center", padding: "20px" }}>
                  No historical data available
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}