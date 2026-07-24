import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { logout, getUser } from "../utils/auth";
import {
  fetchStudentData,
  getStudentFromCache,
} from "../services/studentDataService";
import { fetchLecturerPhoto } from "../services/studentService";
import "./Navbar.css";

export default function Navbar({
  activeMode,
  setActiveMode,
  isOverview,
  selectedClass,
  activeTab,
  setActiveTab,
  userData,
}) {
  const navigate = useNavigate();
  const location = useLocation();

  const [showDropdown, setShowDropdown] = useState(false);
  const [userPhoto, setUserPhoto] = useState(null);

  const user = getUser() || userData;
  const userRole = sessionStorage.getItem("userRole");

  // ==========================================
  // DASHBOARD MODES
  // ==========================================
  const modes = [
    { id: "default", label: "Dashboard Utama" },
    { id: "light-temperature", label: "Light & Temperature Analytics" },
    { id: "kuis", label: "Kuis" },
    { id: "diskusi", label: "Diskusi" },
    { id: "kolaborasi", label: "Kolaborasi" },
    { id: "presentasi", label: "Presentasi" },
    { id: "brainstorming", label: "Brainstorming" },
    { id: "belajar", label: "Belajar" },
  ];

  // ==========================================
  // MAHASISWA TABS
  // ==========================================
  const mahasiswaTabs = [
    { id: "polling", label: "Polling & Kuis", icon: "mdi:poll" },
    { id: "history", label: "Jadwal Kelas", icon: "mdi:calendar-clock" },
  ];

  // ==========================================
  // AUTO ACTIVE MODE FROM URL
  // ==========================================
  useEffect(() => {
    if (location.pathname.includes("/dashboard/light-temperature")) {
      setActiveMode("light-temperature");
    } else if (location.pathname.includes("/dashboard/kuis")) {
      setActiveMode("kuis");
    } else if (location.pathname.includes("/dashboard")) {
      setActiveMode("default");
    }
  }, [location.pathname, setActiveMode]);

  // ==========================================
  // LOAD USER PHOTO
  // ==========================================
  useEffect(() => {
    const loadPhoto = async () => {
      if (userRole === "mahasiswa") {
        const nim = user?.nim || user?.email?.match(/^(\d{12})@/)?.[1];

        if (nim) {
          const cached = getStudentFromCache(nim);

          if (cached?.photo) {
            setUserPhoto(cached.photo);
            return;
          }

          const studentData = await fetchStudentData(nim);

          if (studentData?.photo) {
            setUserPhoto(studentData.photo);
          }
        }
      } else {
        const avatarUrl =
          user?.avatar_url || user?.avatarUrl || null;

        if (avatarUrl) {
          setUserPhoto(avatarUrl);
          return;
        }

        if (userRole === "dosen") {
          const staffId =
            user?.staff_id || user?.staffId || user?.id;

          if (staffId) {
            const photo = await fetchLecturerPhoto(staffId);

            if (photo) {
              setUserPhoto(photo);
            }
          }
        }
      }
    };

    if (user) {
      loadPhoto();
    }
  }, [userRole, user]);

  // ==========================================
  // LOGOUT
  // ==========================================
  const handleLogout = () => {
    logout();
    sessionStorage.removeItem("userRole");
    navigate("/login");
  };

  // ==========================================
  // ROLE LABEL
  // ==========================================
  const getRoleLabel = () => {
    if (userRole === "mahasiswa") return "Mahasiswa";
    if (userRole === "dosen") return "Dosen";
    return "Admin Prodi";
  };

  // ==========================================
  // NAVIGATION HANDLER
  // ==========================================
  const handleModeNavigation = (modeId) => {
    setActiveMode(modeId);

    const currentClass = selectedClass || "701";

    switch (modeId) {
      case "default":
        navigate(`/classoverview/${currentClass}/dashboard`);
        break;

      case "light-temperature":
        navigate(
          `/classoverview/${currentClass}/dashboard/light-temperature`
        );
        break;

      case "kuis":
        navigate(`/classoverview/${currentClass}/dashboard/kuis`);
        break;

      default:
        navigate(`/classoverview/${currentClass}/dashboard`);
        break;
    }
  };

  return (
    <nav className="navbar">
      {/* ========================================== */}
      {/* LEFT LOGO */}
      {/* ========================================== */}
      <div className="navbar-left">
        <h1 className="navbar-logo">Smart Classroom</h1>
      </div>

      {/* ========================================== */}
      {/* DOSEN / ADMIN NAVIGATION */}
      {/* ========================================== */}
      {!isOverview && userRole !== "mahasiswa" && (
        <div className="navbar-center">
          {modes.map((mode) => (
            <button
              key={mode.id}
              className={`navbar-link ${
                activeMode === mode.id ? "active" : ""
              }`}
              onClick={() =>
                handleModeNavigation(mode.id)
              }
            >
              {mode.label}
            </button>
          ))}
        </div>
      )}

      {/* ========================================== */}
      {/* MAHASISWA NAVIGATION */}
      {/* ========================================== */}
      {userRole === "mahasiswa" && setActiveTab && (
        <div className="navbar-center mahasiswa-nav-tabs">
          {mahasiswaTabs.map((tab) => (
            <button
              key={tab.id}
              className={`navbar-link mahasiswa-tab ${
                activeTab === tab.id ? "active" : ""
              }`}
              onClick={() => setActiveTab(tab.id)}
            >
              <iconify-icon
                icon={tab.icon}
                width="18"
                height="18"
              ></iconify-icon>
              {tab.label}
            </button>
          ))}
        </div>
      )}

      {/* ========================================== */}
      {/* USER PROFILE */}
      {/* ========================================== */}
      <div className="navbar-right">
        <div
          className="navbar-user"
          onClick={() =>
            setShowDropdown(!showDropdown)
          }
        >
          <div className="navbar-user-avatar">
            {userPhoto ? (
              <img
                src={userPhoto}
                alt="Profile"
                className="avatar-photo"
              />
            ) : (
              <span>👤</span>
            )}
          </div>

          {showDropdown && (
            <div className="navbar-dropdown">
              <div className="navbar-dropdown-header">
                <p className="navbar-dropdown-name">
                  {user?.full_name ||
                    user?.username ||
                    "User"}
                </p>

                <p className="navbar-dropdown-role">
                  {getRoleLabel()}
                </p>
              </div>

              <button
                className="navbar-dropdown-logout"
                onClick={handleLogout}
              >
                🚪 Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}