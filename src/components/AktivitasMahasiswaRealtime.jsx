import React, { useEffect, useState } from "react";
import "./AktivitasMahasiswa.css";

export default function AktivitasMahasiswaRealtime() {

  const [activities, setActivities] = useState([]);

  useEffect(() => {

    fetch("http://127.0.0.1:8000/api/attendance/student-activities/")
      .then((res) => res.json())
      .then((data) => {
        setActivities(data);
      });

  }, []);

  return (

    <div className="aktivitas-page">

      {/* HEADER */}
      <div className="aktivitas-header">

        <div className="aktivitas-title">

          <div className="title-icon">
            📊
          </div>

          <div>

            <h1>
              Aktivitas Mahasiswa
            </h1>

            <p>
              Monitoring realtime aktivitas mahasiswa
              menggunakan Smart CCTV AI Detection
            </p>

          </div>

        </div>

        <div className="aktivitas-header-right">

          <div className="live-badge">
            LIVE
          </div>

        </div>

      </div>

      {/* TOP STATS */}
      <div className="top-layout">

        <div className="aktivitas-top-stats">

          <div className="stat-card modern-card fokus">

            <div className="stat-content">

              <div className="stat-icon blue">
                🎯
              </div>

              <h3>Fokus</h3>

              <div className="stat-percent">
                42%
              </div>

              <span>Mahasiswa fokus belajar</span>

            </div>

            <div className="stat-line blue-line"></div>

          </div>

          <div className="stat-card modern-card kurang-fokus">

            <div className="stat-content">

              <div className="stat-icon yellow">
                😵
              </div>

              <h3>Kurang Fokus</h3>

              <div className="stat-percent yellow-text">
                28%
              </div>

              <span>Mulai terdistraksi</span>

            </div>

            <div className="stat-line yellow-line"></div>

          </div>

          <div className="stat-card modern-card tidak-fokus">

            <div className="stat-content">

              <div className="stat-icon red">
                📱
              </div>

              <h3>Tidak Fokus</h3>

              <div className="stat-percent red-text">
                15%
              </div>

              <span>Main HP / ngobrol</span>

            </div>

            <div className="stat-line red-line"></div>

          </div>

          <div className="stat-card modern-card tidak-terdeteksi">

            <div className="stat-content">

              <div className="stat-icon purple">
                ❓
              </div>

              <h3>Tidak Terdeteksi</h3>

              <div className="stat-percent purple-text">
                5%
              </div>

              <span>Wajah tidak terlihat</span>

            </div>

            <div className="stat-line purple-line"></div>

          </div>

        </div>

        {/* SUMMARY */}
        <div className="summary-card">

          <div className="summary-top">

            <h3>
              Ringkasan AI
            </h3>

            <div className="ai-badge">
              SMART AI
            </div>

          </div>

          <p>
            Sistem mendeteksi mayoritas mahasiswa
            dalam kondisi fokus selama sesi pembelajaran berlangsung.
          </p>

          <div className="saran-box">

            💡 Disarankan menambahkan interaksi kelas
            untuk meningkatkan engagement mahasiswa.

          </div>

        </div>

      </div>

      {/* MAIN GRID */}
      <div className="aktivitas-main-grid">

        {/* LEFT */}
        <div className="aktivitas-left">

          {/* TABLE */}
          <div className="aktivitas-card">

            <h2>
              Aktivitas Realtime Mahasiswa
            </h2>

            <div className="table-scroll">

              <table className="aktivitas-table">

                <thead>

                  <tr>

                    <th>Nama</th>
                    <th>Aktivitas</th>
                    <th>Confidence</th>

                  </tr>

                </thead>

                <tbody>

                  {activities.map((item) => (

                    <tr key={item.id}>

                      <td>
                        {item.student_name}
                      </td>

                      <td>

                        <span className="status hadir">

                          ● {item.activity}

                        </span>

                      </td>

                      <td>
                        {item.confidence}%
                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          </div>

          {/* TREND */}
          <div className="aktivitas-card">

            <h2>
              Trend Aktivitas
            </h2>

            <div className="trend-chart">

              <div className="chart-grid">

                <div className="grid-line"></div>
                <div className="grid-line"></div>
                <div className="grid-line"></div>
                <div className="grid-line"></div>

              </div>

            </div>

          </div>

        </div>

        {/* RIGHT */}
        <div className="aktivitas-right">

          {/* DONUT */}
          <div className="aktivitas-card">

            <h2>
              Distribusi Aktivitas
            </h2>

            <div className="donut-wrapper">

              <div className="fake-donut">

                <div className="donut-center">

                  42%

                  <span>
                    Fokus
                  </span>

                </div>

              </div>

            </div>

            <div className="donut-legend">

              <div>
                <span className="dot blue"></span>
                Fokus
              </div>

              <div>
                <span className="dot green"></span>
                Aktif
              </div>

              <div>
                <span className="dot yellow"></span>
                Kurang Fokus
              </div>

              <div>
                <span className="dot gray"></span>
                Tidak Terdeteksi
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}