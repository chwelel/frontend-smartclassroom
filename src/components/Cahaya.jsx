import React, { useState, useEffect } from 'react';
import './Cahaya.css';

export default function Cahaya() {
  const [lux, setLux] = useState(null);

  useEffect(() => {
    const interval = setInterval(async () => {
      try {
        const res = await fetch("http://127.0.0.1:8000/api/attendance/sensor-data/");
        const data = await res.json();

        if (data.length > 0) {
          setLux(data[0].lux);
        }
      } catch (err) {
        console.error("Error fetch cahaya:", err);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const displayLux = lux !== null 
    ? `${Math.round(lux)} Lux` 
    : '-';

  return (
    <div className="cahaya-card">
      <div className="cahaya-header">
        <h3 className="cahaya-title">Cahaya</h3>
      </div>

      <div className="cahaya-content">
        <svg 
          className="cahaya-icon" 
          width="24" 
          height="24" 
          viewBox="0 0 24 24" 
          fill="none"
        >
          <path 
            d="M12 7C9.24 7 7 9.24 7 12C7 14.76 9.24 17 12 17C14.76 17 17 14.76 17 12C17 9.24 14.76 7 12 7Z" 
            fill="currentColor"
          />
        </svg>

        <div className="cahaya-value">{displayLux}</div>
      </div>
    </div>
  );
}