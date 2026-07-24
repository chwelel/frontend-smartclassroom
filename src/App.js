import React from "react";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import Dashboard from "./Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./components/ProtectedRoute";

import DashboardHome from "./pages/dashboard/DashboardHome";
import DashboardOverview from "./pages/dashboard/DashboardOverview";
import QuizPackagesPage from "./pages/dashboard/QuizPackagesPage";
import PackageDetailPage from "./pages/dashboard/PackageDetailPage";
import AktivitasMahasiswa from "./pages/dashboard/AktivitasMahasiswa";

import Mahasiswa from "./pages/mahasiswa/Mahasiswa";

import LightTemperatureDashboard from "./pages/light-temperature/LightTemperatureDashboard";
import AktivitasMahasiswaRealtime from "./components/AktivitasMahasiswaRealtime";

// ==========================================
// ROOT REDIRECT
// ==========================================
function RootRedirect() {
  const token = sessionStorage.getItem("token");
  const userRole = sessionStorage.getItem("userRole");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (userRole === "mahasiswa") {
    return <Navigate to="/mahasiswa" replace />;
  }

  return <Navigate to="/classoverview" replace />;
}

// ==========================================
// APP
// ==========================================
export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ========================================== */}
        {/* PUBLIC */}
        {/* ========================================== */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ========================================== */}
        {/* MAHASISWA */}
        {/* ========================================== */}
        <Route
          path="/mahasiswa"
          element={
            <ProtectedRoute>
              <Mahasiswa />
            </ProtectedRoute>
          }
        />

        {/* ========================================== */}
        {/* DOSEN / ADMIN */}
        {/* ========================================== */}
        <Route
          path="/classoverview"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        >

          {/* OVERVIEW */}
          <Route
            index
            element={<DashboardOverview />}
          />

          {/* REDIRECT CLASS */}
          <Route
            path=":classId"
            element={<Navigate to="dashboard" replace />}
          />

          {/* ========================================== */}
          {/* DASHBOARD UTAMA */}
          {/* ========================================== */}
          <Route
            path=":classId/dashboard"
            element={<DashboardHome />}
          />

          {/* ========================================== */}
          {/* LIGHT & TEMPERATURE */}
          {/* ========================================== */}
          <Route
            path=":classId/dashboard/light-temperature"
            element={<LightTemperatureDashboard />}
          />

          {/* ========================================== */}
          {/* AKTIVITAS MAHASISWA */}
          {/* ========================================== */}
          <Route
            path=":classId/dashboard/aktivitas-mahasiswa"
            element={<AktivitasMahasiswa />}
          />

          {/* ========================================== */}
          {/* QUIZ */}
          {/* ========================================== */}
          <Route
            path=":classId/dashboard/kuis"
            element={<QuizPackagesPage />}
          />

          <Route
            path=":classId/dashboard/kuis/:packageId"
            element={<PackageDetailPage />}
          />

        </Route>

        {/* ========================================== */}
        {/* ROOT */}
        {/* ========================================== */}
        <Route
          path="/"
          element={<RootRedirect />}
        />

        {/* ========================================== */}
        {/* LEGACY */}
        {/* ========================================== */}
        <Route
          path="/dashboard"
          element={<Navigate to="/classoverview" replace />}
        />

        <Route
          path="/dashboard/:classId/*"
          element={<Navigate to="/classoverview" replace />}
        />

        {/* ========================================== */}
        {/* FALLBACK */}
        {/* ========================================== */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}