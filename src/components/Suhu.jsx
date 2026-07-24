import React, { useState, useEffect } from 'react';
import './Suhu.css';

export default function Suhu() {
  const [temperature, setTemperature] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("http://127.0.0.1:8000/api/attendance/sensor-data/");
        const data = await res.json();

        if (data.length > 0) {
          setTemperature(data[0].temp);
        }
      } catch (err) {
        console.error("Error fetch suhu:", err);
      }
    };

    // 🔥 FETCH PERTAMA (INI YANG KURANG TADI)
    fetchData();

    // 🔁 REALTIME UPDATE
    const interval = setInterval(fetchData, 2000);

    return () => clearInterval(interval);
  }, []);

  const displayTemp = temperature !== null
    ? `${Math.round(temperature)} °C`
    : '-';

  return (
    <div className="suhu-card">
      <div className="suhu-header">
        <h3 className="suhu-title">Suhu</h3>
      </div>

      <div className="suhu-content">
        <svg 
          className="suhu-icon" 
          width="24" 
          height="24" 
          viewBox="0 0 24 24" 
          fill="none"
        >
          <path 
            d="M14 14.76V3.5C14 2.67 13.33 2 12.5 2C11.67 2 11 2.67 11 3.5V14.76C9.78 15.37 9 16.62 9 18C9 20.21 10.79 22 13 22C15.21 22 17 20.21 17 18C17 16.62 16.22 15.37 15 14.76H14Z" 
            fill="currentColor"
          />
        </svg>

        <div className="suhu-value">{displayTemp}</div>
      </div>
    </div>
  );
}