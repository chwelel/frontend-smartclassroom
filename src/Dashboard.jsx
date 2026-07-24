import React, { useEffect, useRef, useState } from "react";
import {
  Outlet,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import PilihanKelas from "./components/PilihanKelas";
import DateTimeCard from "./components/DateTimeCard";
import Widget from "./components/Widget";
import Suhu from "./components/Suhu";
import Cahaya from "./components/Cahaya";
import PosisiKursi from "./components/PosisiKursi";
import ManajemenKelas from "./components/ManajemenKelas";
import Footer from "./components/Footer";

import "./Dashboard.css";

export default function Dashboard() {

  // ========================================
  // ROUTER
  // ========================================

  const location = useLocation();
  const navigate = useNavigate();
  const { classId } = useParams();

  // ========================================
  // INITIAL MODE
  // ========================================

  const getInitialMode = (pathname) => {

    if (
      pathname === "/classoverview" ||
      pathname === "/classoverview/"
    ) {
      return "overview";
    }

    if (pathname.includes("/light-temperature")) {
      return "light-temperature";
    }

    if (pathname.includes("/aktivitas-mahasiswa")) {
      return "aktivitas-mahasiswa";
    }

    if (pathname.includes("/dashboard/kuis")) {
      return "kuis-page";
    }

    if (pathname.includes("/dashboard")) {
      return "default";
    }

    return "default";
  };

  // ========================================
  // STATE
  // ========================================

  const [activeMode, setActiveMode] = useState(
    getInitialMode(location.pathname)
  );

  const [selectedClass, setSelectedClass] = useState(
    classId || "701"
  );

  const [widgets, setWidgets] = useState({
    statistikPengenalan: true,
    aktivitasMahasiswa: true,
    klasifikasiGerakan: true,
    ekspresiSuara: true,
    ekspresiWajah: true,
    hasilPolling: true,
    transkripSuara: true,
    posisiKursi: true,
  });

  const previousModeRef = useRef(activeMode);

  // ========================================
  // PATH CHANGE
  // ========================================

  useEffect(() => {

    // OVERVIEW
    if (
      location.pathname === "/classoverview" ||
      location.pathname === "/classoverview/"
    ) {

      if (activeMode !== "overview") {
        previousModeRef.current = activeMode;
        setActiveMode("overview");
      }

      return;
    }

    // LIGHT TEMPERATURE
    if (location.pathname.includes("/light-temperature")) {
      setActiveMode("light-temperature");
      return;
    }

    // AKTIVITAS MAHASISWA
    if (location.pathname.includes("/aktivitas-mahasiswa")) {
      setActiveMode("aktivitas-mahasiswa");
      return;
    }

    // QUIZ
    if (location.pathname.includes("/dashboard/kuis")) {

      if (activeMode !== "kuis-page") {
        previousModeRef.current = activeMode;
        setActiveMode("kuis-page");
      }

      return;
    }

    // RESET
    if (
      activeMode === "overview" ||
      activeMode === "kuis-page"
    ) {
      setActiveMode(previousModeRef.current || "default");
    }

  }, [location.pathname, activeMode]);

  // ========================================
  // FORCED MODE
  // ========================================

  useEffect(() => {

    const forcedMode = sessionStorage.getItem(
      "preferredDashboardMode"
    );

    if (!forcedMode) return;

    if (
      !location.pathname.includes("/classoverview") ||
      !location.pathname.includes("/dashboard")
    ) {
      return;
    }

    if (location.pathname.includes("/dashboard/kuis")) {
      return;
    }

    setActiveMode(forcedMode);

    sessionStorage.removeItem(
      "preferredDashboardMode"
    );

  }, [location.pathname]);

  // ========================================
  // CLASS SYNC
  // ========================================

  useEffect(() => {

    if (classId) {
      setSelectedClass(classId);
    }

  }, [classId]);

  useEffect(() => {

    if (location.state?.selectedClass) {
      setSelectedClass(location.state.selectedClass);
    }

  }, [location.state?.selectedClass]);

  // ========================================
  // HELPERS
  // ========================================

  const getModeClass = () =>
    `mode-${activeMode}`;

  // ========================================
  // MENU SELECT
  // ========================================

  const handleMenuSelect = (id) => {

    const modeMap = {
      "jadwal-kelas": "jadwal-kelas",
      absensi: "absensi",
      "polling-device": "polling-device",
      "light-temp": "light-temperature",
      "aktivitas-mahasiswa": "aktivitas-mahasiswa",
      "registrasi-biometrik": "registrasi-biometrik",
    };

    const nextMode =
      modeMap[id] || "default";

    setActiveMode(nextMode);

    // =====================================
    // LIGHT TEMPERATURE
    // =====================================

    if (nextMode === "light-temperature") {

      navigate(
        `/classoverview/${selectedClass}/dashboard/light-temperature`
      );

      return;
    }

    // =====================================
    // AKTIVITAS MAHASISWA
    // =====================================

    if (
      nextMode === "aktivitas-mahasiswa"
    ) {

      navigate(
        `/classoverview/${selectedClass}/dashboard/aktivitas-mahasiswa`
      );

      return;
    }
  };

  // ========================================
  // HIDE WIDGET
  // ========================================

  const shouldShowWidgetToggle = ![
    "jadwal-kelas",
    "kuis",
    "kuis-page",
    "registrasi-biometrik",
    "absensi",
    "polling-device",
    "light-temperature",
    "aktivitas-mahasiswa",
  ].includes(activeMode);

  // ========================================
  // RENDER
  // ========================================

  return (
    <>
      <Navbar
        activeMode={activeMode}
        setActiveMode={setActiveMode}
        isOverview={activeMode === "overview"}
        selectedClass={selectedClass}
      />

      <div
        className={`dashboard-container ${
          activeMode === "overview"
            ? "no-navbar"
            : ""
        }`}
      >

        <div
          className={`dashboard-grid ${
            activeMode === "overview"
              ? "overview-mode"
              : ""
          }`}
        >

          {/* ========================================== */}
          {/* SIDEBAR */}
          {/* ========================================== */}

          {activeMode !== "overview" && (

            <div className="dashboard-left-column">

              <PilihanKelas
                selectedClass={selectedClass}
                setSelectedClass={setSelectedClass}
                singleClassMode={true}
                singleClassValue={selectedClass}
                onClickSingle={() =>
                  navigate("/classoverview")
                }
              />

              <DateTimeCard />

              {/* SENSOR */}
              {activeMode !== "light-temperature" && (

                <div className="sidebar-sensor-row">
                  <Suhu />
                  <Cahaya />
                </div>

              )}

              <PosisiKursi
                mode="sidebar"
                classroomId={selectedClass}
              />

              {/* MENU */}
              <ManajemenKelas
                onSelect={handleMenuSelect}
                selectedClass={selectedClass}
              />

              {/* WIDGET */}
              {shouldShowWidgetToggle && (

                <Widget
                  key={activeMode}
                  widgets={widgets}
                  setWidgets={setWidgets}
                  activeMode={activeMode}
                />

              )}

            </div>

          )}

          {/* ========================================== */}
          {/* MAIN CONTENT */}
          {/* ========================================== */}

          <div className="dashboard-right-column">

            <div
              className={`dashboard-right-content ${getModeClass()}`}
            >

              <Outlet
                context={{
                  activeMode,
                  setActiveMode,
                  selectedClass,
                  setSelectedClass,
                  widgets,
                  setWidgets,
                }}
              />

            </div>

          </div>

        </div>

      </div>

      <Footer />
    </>
  );
}