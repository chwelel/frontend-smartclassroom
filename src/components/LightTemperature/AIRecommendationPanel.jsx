import React from "react";
import { FaLightbulb } from "react-icons/fa";

export default function AIRecommendationPanel({ condition }) {
  const recommendations = {
    normal: {
      title: "AI Recommendation Panel",
      className: "ai-panel normal",
      items: [
        "Suhu dan pencahayaan optimal. Pertahankan pengaturan saat ini.",
        "Kondisi kelas mendukung produktivitas belajar secara maksimal.",
        "Aktivitas mahasiswa stabil dan fokus pembelajaran tinggi.",
        "Tingkat fokus optimal, lingkungan mendukung pembelajaran efektif.",
      ],
    },

    hot: {
      title: "AI Recommendation Panel - Tindakan Segera",
      className: "ai-panel hot",
      items: [
        "Suhu ruangan terlalu panas dan tidak kondusif untuk pembelajaran.",
        "Disarankan menurunkan suhu AC ke 22–24°C segera.",
        "Mahasiswa menunjukkan tanda kelelahan dan penurunan fokus signifikan.",
        "Lingkungan panas menurunkan fokus belajar hingga 55%. Kurangi suhu untuk meningkatkan produktivitas.",
      ],
    },

    dim: {
      title: "AI Recommendation Panel - Perbaikan Pencahayaan",
      className: "ai-panel dim",
      items: [
        "Pencahayaan ruangan terlalu redup (82 Lux vs optimal 250-350 Lux).",
        "Tingkatkan intensitas lampu untuk kenyamanan visual mahasiswa.",
        "Pencahayaan rendah mengurangi kenyamanan visual dan menyebabkan ketegangan mata.",
        "Mahasiswa mengalami penurunan keterlibatan dan fokus akibat pencahayaan tidak memadai.",
      ],
    },
  };

  const data = recommendations[condition] || recommendations.normal;

  return (
    <div className={data.className}>
      <div className="ai-header">
        <div className="ai-icon">
          <FaLightbulb size={24} />
        </div>
        <h3>{data.title}</h3>
      </div>

      <div className="ai-list">
        {data.items.map((item, index) => (
          <div key={index} className={`ai-item item-${index}`}>
            <span className="bullet"></span>
            <p>{item}</p>
          </div>
        ))}
      </div>
    </div>
  );
}