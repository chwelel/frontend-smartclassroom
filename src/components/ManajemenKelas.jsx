import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  ChevronDown,
  ChevronUp,
  Users,
  ClipboardCheck,
  Fingerprint,
  UserCheck,
  BarChart3,
  Thermometer,
  Activity,
} from "lucide-react";

import "./ManajemenKelas.css";

export default function ManajemenKelas({
  onSelect,
  selectedClass,
}) {

  const [isOpen, setIsOpen] = useState(false);

  const navigate = useNavigate();

  // ==========================================
  // MENU ITEMS
  // ==========================================

  const menuItems = [
    {
      id: "jadwal-kelas",
      label: "Jadwal Kelas",
      icon: Users,
    },

    {
      id: "kuis",
      label: "Kuis",
      icon: ClipboardCheck,
    },

    {
      id: "registrasi-biometrik",
      label: "Registrasi Biometrik",
      icon: Fingerprint,
    },

    {
      id: "absensi",
      label: "Absensi",
      icon: UserCheck,
    },

    {
      id: "polling-device",
      label: "Polling Device",
      icon: BarChart3,
    },

    {
      id: "aktivitas-mahasiswa",
      label: "Aktivitas Mahasiswa",
      icon: Activity,
    },

    {
      id: "light-temp",
      label: "Light & Temperature Analytics",
      icon: Thermometer,
    },
  ];

  // ==========================================
  // HANDLE MENU CLICK
  // ==========================================

  const handleMenuClick = (id) => {

    // ======================================
    // KUIS
    // ======================================

    if (id === "kuis") {

      navigate(
        `/classoverview/${
          selectedClass || "701"
        }/dashboard/kuis`
      );

      return;
    }

    // ======================================
    // LIGHT TEMPERATURE
    // ======================================

    if (id === "light-temp") {

      navigate(
        `/classoverview/${
          selectedClass || "701"
        }/dashboard/light-temperature`
      );

      return;
    }

    // ======================================
    // AKTIVITAS MAHASISWA
    // ======================================

    if (id === "aktivitas-mahasiswa") {

      navigate(
        `/classoverview/${
          selectedClass || "701"
        }/dashboard/aktivitas-mahasiswa`
      );

      return;
    }

    // ======================================
    // OTHER MODE
    // ======================================

    if (onSelect) {
      onSelect(id);
    }

    navigate(
      `/classoverview/${
        selectedClass || "701"
      }/dashboard`
    );
  };

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <div className="manajemen-kelas-card">

      {/* ====================================== */}
      {/* HEADER */}
      {/* ====================================== */}

      <div
        className="manajemen-kelas-header"
        onClick={() => setIsOpen(!isOpen)}
      >

        <h3 className="manajemen-kelas-title">
          Manajemen Kelas
        </h3>

        <button
          className="toggle-button"
          aria-label="Toggle menu"
        >

          {isOpen ? (
            <ChevronUp size={18} />
          ) : (
            <ChevronDown size={18} />
          )}

        </button>

      </div>

      {/* ====================================== */}
      {/* CONTENT */}
      {/* ====================================== */}

      {isOpen && (

        <div className="manajemen-kelas-content">

          {menuItems.map((item) => {

            const Icon = item.icon;

            return (
              <button
                key={item.id}
                className="menu-item"
                onClick={() =>
                  handleMenuClick(item.id)
                }
              >

                <Icon
                  size={16}
                  className="menu-icon"
                />

                <span className="menu-label">
                  {item.label}
                </span>

              </button>
            );
          })}

        </div>

      )}

    </div>
  );
}