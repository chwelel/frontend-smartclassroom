import React, { useEffect, useRef, useState } from "react";
import "./AktivitasMahasiswa.css";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
} from "recharts";

export default function AktivitasMahasiswa() {

  const [activities, setActivities] = useState([]);
  const [cameraError, setCameraError] = useState(false);
  const [history, setHistory] = useState([]);

  const videoRef = useRef(null);

  // ================= FETCH API =================

  useEffect(() => {

    const fetchData = () => {

      fetch("http://127.0.0.1:8000/api/attendance/student-activities/")
        .then((res) => res.json())
        .then((data) => {

          setActivities(data);

          fetch("http://127.0.0.1:8000/api/attendance/activity-history/")
            .then((res)=>res.json())
            .then((hist)=>setHistory(hist))
            .catch((e)=>console.log(e));

        })
        .catch((err) => {
          console.log("API ERROR:", err);
        });

    };

    fetchData();

    const interval = setInterval(fetchData, 3000);

    return () => clearInterval(interval);

  }, []);

  // ================= CAMERA =================

  useEffect(() => {

    let currentStream;

    const startCamera = async () => {

      try {

        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: false,
        });

        currentStream = stream;

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }

      } catch (err) {

        console.log("Camera Error:", err);

        setCameraError(true);

      }

    };

    startCamera();

    return () => {

      if (currentStream) {

        currentStream.getTracks().forEach((track) => {
          track.stop();
        });

      }

    };

  }, []);

  // ================= STATUS ABSENSI =================

  const getAttendanceStatus = (time) => {

    if (time < "09:00") {

      return {
        label: "Hadir",
        className: "hadir",
      };

    }

    if (time >= "09:00" && time <= "09:15") {

      return {
        label: "Toleransi",
        className: "toleransi",
      };

    }

    return {
      label: "Telat",
      className: "terlambat",
    };

  };

  // ================= STATS =================

  const fokus = activities.filter(
    (item) => item.activity === "focus"
  ).length;

  const kurangFokus = activities.filter(
    (item) => item.activity === "less_focus"
  ).length;

  const tidakFokus = activities.filter(
    (item) =>
      item.activity === "phone" ||
      item.activity === "sleepy" ||
      item.activity === "talking"
  ).length;

  const total = activities.length;
  const pieData = [
  {
    name: "Fokus",
    value: fokus,
  },
  {
    name: "Kurang Fokus",
    value: kurangFokus,
  },
  {
    name: "Tidak Fokus",
    value: tidakFokus,
  },
];

const COLORS = [
  "#22C55E",
  "#EAB308",
  "#EF4444",
];

const trendData = [
  { name: "Fokus", jumlah: fokus },
  { name: "Kurang Fokus", jumlah: kurangFokus },
  { name: "Tidak Fokus", jumlah: tidakFokus },
];
const notFocusActivities = activities.filter(
  (item) => item.activity !== "focus"
);

const talkingCount = notFocusActivities.filter(
  (item) => item.activity === "talking"
).length;

const phoneCount = notFocusActivities.filter(
  (item) => item.activity === "phone"
).length;

const sleepyCount = notFocusActivities.filter(
  (item) => item.activity === "sleepy"
).length;

const totalAktivitas = activities.length;

const getPercent = (value) =>
  totalAktivitas > 0
    ? Math.round((value / totalAktivitas) * 100)
    : 0;

  return (

    <div className="aktivitas-page">

      {/* ================= HEADER ================= */}

      <div className="aktivitas-header">

        <div className="aktivitas-title">

          <div className="title-icon">🏃</div>

          <div>

            <h1>Fokus Mahasiswa</h1>

            <p>
              Monitoring fokus dan aktivitas mahasiswa selama proses
              pembelajaran berlangsung
            </p>

          </div>

        </div>

        <div className="aktivitas-header-right">

          <div className="header-date">
            📅 1 Juni 2026
          </div>

          <div className="header-time">
            LIVE ⏱
          </div>

        </div>

      </div>

      {/* ================= TOP ================= */}

      <div className="top-layout">
        <div className="aktivitas-card">
           <h2>Distribusi Fokus Mahasiswa</h2>
           <div className="chart-wrapper">
           <ResponsiveContainer width="100%" height={350}>
             <PieChart>
               <Pie 
                 data={pieData}
                 cx="50%"
                 cy="50%"
                 innerRadius={95}
                 outerRadius={140}
                 paddingAngle={6}
                 dataKey="value"
               >
                 {pieData.map((entry, index) => (
                   <Cell
                     key={index}
                     fill={COLORS[index]}
                   />
                 ))}
               </Pie>

               <Tooltip
                 formatter={(value) => [`${value} Mahasiswa`, "Jumlah"]}
               /> 
               <Legend />
              </PieChart>
             </ResponsiveContainer>

             <div className="chart-center">
               <h2>{total}</h2>
               <span>Mahasiswa</span>
             </div>

           </div>

</div>

        {/* SUMMARY */}

        <div className="summary-card">

          <div className="summary-top">

            <h3>Kesimpulan Kelas</h3>

            <span className="ai-badge">
              ✨ Ringkasan AI
            </span>

          </div>

          <p>
            Sebagian mahasiswa kurang fokus.
            Terdapat {tidakFokus} mahasiswa tidak fokus.
          </p>

          <h4>Saran</h4>

          <div className="saran-box">

            💡 Disarankan interaksi atau ice breaking
            untuk meningkatkan fokus kelas

          </div>

        </div>

      </div>

      {/* ================= MAIN GRID ================= */}

      <div className="aktivitas-main-grid">

        {/* ================= LEFT ================= */}

        <div className="aktivitas-left">

          {/* ================= TABEL KEHADIRAN ================= */}

          <div className="aktivitas-card">

            <h2>Data Kehadiran Mahasiswa</h2>

            <div className="table-scroll">

              <table className="aktivitas-table">

                <thead>

                  <tr>
                    <th>Waktu</th>
                    <th>Nama Mahasiswa</th>
                    <th>NIM</th>
                    <th>Status Kehadiran</th>
                    <th>Waktu Masuk</th>
                    <th>Ringkasan</th>
                  </tr>

                </thead>

                <tbody>

                  {activities.map((item) => {

                    const jam = new Date(item.detected_at).toLocaleTimeString("id-ID", {
                      hour: "2-digit",
                      minute: "2-digit",
                    });

                    let status = "Hadir";
                    let className = "hadir";
                    let ringkasan = "Mahasiswa mengikuti pembelajaran dengan baik.";

                    if (item.activity === "talking") {
                      status = "Kurang Fokus";
                      className = "toleransi";
                      ringkasan = "Mahasiswa sedang berinteraksi sosial.";
                    }

                    if (item.activity === "phone") {
                      status = "Kurang Fokus";
                      className = "telat";
                      ringkasan = "Mahasiswa menggunakan handphone.";
                    }

                    if (item.activity === "sleepy") {
                      status = "Kurang Fokus";
                      className = "telat";
                      ringkasan = "Mahasiswa terlihat mengantuk.";
                    }

                    return (
                      <tr key={item.id}>
                        <td>{jam}</td>
                        <td>{item.student_name}</td>
                        <td>{item.student}</td>
                        <td><span className={`status ${className}`}>● {status}</span></td>
                        <td>{jam}</td>
                        <td>{ringkasan}</td>
                      </tr>
                    );

                  })}

                </tbody>

              </table>

            </div>

          </div>

          {/* ================= RIWAYAT ================= */}

          <div className="aktivitas-card">

            <h2>Riwayat Aktivitas Kelas</h2>

            <div className="table-scroll riwayat-scroll">

              <table className="aktivitas-table">

                <thead>

                  <tr>
                    <th>Waktu</th>
                    <th>Aktivitas Dominan</th>
                    <th>Fokus Kelas</th>
                    <th>Ringkasan</th>
                  </tr>

                </thead>

                <tbody>
{history.map((item,index)=>(
<tr key={index}>
<td>{item.time}</td>
<td>{item.activity}</td>
<td className={item.focus>=80?"green-text":item.focus>=50?"yellow-text":"red-text"}>{item.focus}%</td>
<td>{item.summary}</td>
</tr>
))}
</tbody>

              </table>

            </div>

          </div>

          {/* ================= CCTV ================= */}

          <div className="aktivitas-card cctv-card">

            <div className="cctv-header">

              <h2>Live CCTV SmartClassroom</h2>

              <span className="live-badge">
                🟢 Live Camera Active
              </span>

            </div>

            {!cameraError ? (

              <video
                ref={videoRef}
                className="live-cctv"
                autoPlay
                muted
                playsInline
              />

            ) : (

              <div className="camera-placeholder">

                <div className="camera-icon">
                  📷
                </div>

                <h3>Camera Access Denied</h3>

                <p>
                  Browser belum mengizinkan akses kamera
                </p>

              </div>

            )}

          </div>

        </div>

        {/* ================= RIGHT ================= */}

        <div className="aktivitas-right">

          {/* ================= TREND ================= */}

          <div className="aktivitas-card">

            <h2>Trend Fokus Kelas</h2>

            <div className="trend-legend">

              <div>
                <span className="legend-dot green"></span>
                Fokus
              </div>

              <div>
                <span className="legend-dot yellow"></span>
                Kurang Fokus
              </div>

              <div>
                <span className="legend-dot red"></span>
                Tidak Fokus
              </div>

            </div>

            <div className="trend-chart-modern">

              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={trendData}>
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar
                    dataKey="jumlah"
                    fill="#3B82F6"
                    radius={[10, 10, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>

            </div>

          </div>


          {/* ================= DETAIL ================= */}

          <div className="aktivitas-card">

            <h2>Detail Aktivitas Tidak Fokus</h2>

            <div className="detail-progress-item">
              <div className="detail-header">
                <span>👥 Interaksi Sosial</span>
                <p>{getPercent(talkingCount)}%</p>
              </div>
              <div className="detail-bar">
                <div
                  className="detail-fill talking"
                  style={{ width: `${getPercent(talkingCount)}%` }}
                ></div>
              </div>
            </div>

            <div className="detail-progress-item">
              <div className="detail-header">
                <span>📱 Main HP</span>
                <p>{getPercent(phoneCount)}%</p>
              </div>
              <div className="detail-bar">
                <div
                  className="detail-fill phone"
                  style={{ width: `${getPercent(phoneCount)}%` }}
                ></div>
              </div>
            </div>

            <div className="detail-progress-item">
              <div className="detail-header">
                <span>😴 Mengantuk</span>
                <p>{getPercent(sleepyCount)}%</p>
              </div>
              <div className="detail-bar">
                <div
                  className="detail-fill sleepy"
                  style={{ width: `${getPercent(sleepyCount)}%` }}
                ></div>
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>

  );

}
