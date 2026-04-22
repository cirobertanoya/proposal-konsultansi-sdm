import { useState } from "react";

const data = {
  brand: "HRFoundation Consulting",
  tagline: "Membangun Fondasi SDM yang Kuat untuk Industri Tambang & Konstruksi",
  positioning:
    "Kami hadir sebagai mitra strategis UMKM dan perusahaan menengah sektor tambang & konstruksi dalam membangun sistem SDM yang profesional, patuh regulasi, dan siap bertumbuh.",
  targetSegments: [
    {
      label: "UMKM Tambang",
      desc: "Kontraktor tambang 50–200 karyawan, IUP kecil-menengah, subkontraktor alat berat",
      icon: "⛏",
    },
    {
      label: "Kontraktor Konstruksi",
      desc: "EPC/kontraktor sipil, proyek infrastruktur, developer kawasan industri",
      icon: "🏗",
    },
    {
      label: "Perusahaan Jasa Penunjang",
      desc: "Penyedia jasa logistik tambang, maintenance, safety & environment",
      icon: "⚙",
    },
  ],
  pillars: [
    {
      id: "rekrutmen",
      no: "01",
      title: "Rekrutmen & Seleksi",
      subtitle: "Talent Acquisition Berbasis Kompetensi",
      color: "#E8A020",
      icon: "🎯",
      pain: "Kesulitan menemukan tenaga kerja terampil (operator alat berat, surveyor, foreman) dengan turn-over tinggi di lapangan.",
      deliverables: [
        "Penyusunan Profil Kompetensi & Job Requirement per jabatan teknis",
        "Desain alur rekrutmen end-to-end (sourcing → onboarding)",
        "Template assessment & interview berbasis kompetensi",
        "Database talenta & sistem referral internal",
        "Evaluasi vendor/headhunter untuk posisi spesialis",
      ],
      outcomes: [
        "Waktu rekrutmen lebih efisien 30–40%",
        "Kualitas kandidat terstandarisasi",
        "Biaya turnover berkurang signifikan",
      ],
      phases: ["Analisis Kebutuhan", "Desain Proses", "Implementasi & Training HR"],
    },
    {
      id: "struktur",
      no: "02",
      title: "Struktur Organisasi & Job Desc",
      subtitle: "Clarity of Roles, Authority & Accountability",
      color: "#4A9EBF",
      icon: "🏛",
      pain: "Tumpang tindih tanggung jawab, jalur komando tidak jelas, tidak ada job description tertulis yang relevan dengan operasional lapangan.",
      deliverables: [
        "Desain struktur organisasi yang skalabel (proyek & korporat)",
        "Penyusunan Job Description & Job Specification seluruh level",
        "Pemetaan RACI Matrix per fungsi/unit kerja",
        "Standar Kompetensi Jabatan (SKJ) teknis & manajerial",
        "Panduan evaluasi jabatan (Job Grading) berbasis Hay/Point Factor",
      ],
      outcomes: [
        "Peran dan wewenang karyawan menjadi jelas",
        "Basis kuat untuk sistem penilaian kinerja",
        "Siap untuk sertifikasi ISO/SMK3",
      ],
      phases: ["Diagnostic Organisasi", "Desain & Validasi", "Sosialisasi & Implementasi"],
    },
    {
      id: "penggajian",
      no: "03",
      title: "Sistem Penggajian & Benefit",
      subtitle: "Kompensasi yang Adil, Kompetitif & Patuh Regulasi",
      color: "#2DB58E",
      icon: "💰",
      pain: "Struktur gaji tidak terstandarisasi, rentan sengketa upah, belum memanfaatkan insentif produktivitas, dan berisiko terhadap audit BPJS/Disnaker.",
      deliverables: [
        "Desain Struktur & Skala Upah (sesuai PP 36/2021)",
        "Penyusunan komponen gaji: pokok, tunjangan, benefit lapangan",
        "Sistem insentif & bonus berbasis kinerja proyek",
        "Kepatuhan BPJS Ketenagakerjaan & Kesehatan",
        "Audit internal payroll & rekomendasi perbaikan",
      ],
      outcomes: [
        "Transparansi upah meningkatkan kepercayaan karyawan",
        "Zero temuan saat audit ketenagakerjaan",
        "Insentif mendorong produktivitas lapangan",
      ],
      phases: ["Audit Kompensasi Eksisting", "Perancangan Sistem", "Implementasi & Pelatihan"],
    },
    {
      id: "pelatihan",
      no: "04",
      title: "Pelatihan & Pengembangan SDM",
      subtitle: "Competency Building untuk Operasional & Kepemimpinan",
      color: "#8B5CF6",
      icon: "📈",
      pain: "Karyawan lapangan minim pelatihan terstruktur, supervisor tidak siap memimpin tim, tidak ada roadmap karir yang jelas.",
      deliverables: [
        "Training Need Analysis (TNA) berbasis gap kompetensi",
        "Desain Learning Path per jabatan (Entry → Expert)",
        "Modul pelatihan teknis: K3, SOP Operasional, Alat Berat",
        "Program pengembangan supervisor & middle manager",
        "Sistem evaluasi pelatihan (Kirkpatrick Level 1–4)",
      ],
      outcomes: [
        "Kapabilitas teknis karyawan meningkat terukur",
        "Pemimpin lapangan lebih efektif",
        "Rencana suksesi internal tersedia",
      ],
      phases: ["TNA & Prioritas", "Desain Kurikulum", "Delivery & Evaluasi"],
    },
    {
      id: "hubungan",
      no: "05",
      title: "Hubungan Industrial",
      subtitle: "Keharmonisan Kerja & Kepatuhan Regulasi Ketenagakerjaan",
      color: "#E85D5D",
      icon: "🤝",
      pain: "Rentan terhadap mogok kerja, tidak memiliki PKB/PP yang kuat, belum paham mekanisme PHK yang sesuai UU Cipta Kerja.",
      deliverables: [
        "Penyusunan/Review Peraturan Perusahaan (PP) sesuai UU 6/2023",
        "Fasilitasi penyusunan Perjanjian Kerja Bersama (PKB)",
        "SOP penanganan keluhan & mekanisme bipartit",
        "Panduan disiplin & prosedur PHK yang legal",
        "Pelatihan manajer terkait hak & kewajiban ketenagakerjaan",
      ],
      outcomes: [
        "Risiko sengketa industrial diminimalkan",
        "Dokumen ketenagakerjaan compliance",
        "Hubungan manajemen-karyawan lebih sehat",
      ],
      phases: ["Legal Audit HI", "Penyusunan Dokumen", "Implementasi & Coaching"],
    },
  ],
  approach: [
    {
      step: "1",
      title: "Diagnostic",
      desc: "Audit kondisi SDM eksisting: dokumen, proses, regulasi, dan wawancara stakeholder kunci.",
      duration: "2–3 minggu",
    },
    {
      step: "2",
      title: "Desain Solusi",
      desc: "Perancangan sistem, tools, dan dokumen disesuaikan dengan konteks industri dan skala perusahaan.",
      duration: "3–6 minggu",
    },
    {
      step: "3",
      title: "Implementasi",
      desc: "Pendampingan penerapan, pelatihan tim HR internal, dan sosialisasi ke karyawan.",
      duration: "4–8 minggu",
    },
    {
      step: "4",
      title: "Monitoring & Handover",
      desc: "Evaluasi hasil, penyesuaian sistem, dan transfer knowledge ke tim internal.",
      duration: "2–4 minggu",
    },
  ],
  differentiators: [
    { icon: "⛏", text: "Spesialis sektor tambang & konstruksi — bukan konsultan generik" },
    { icon: "📋", text: "Output berupa dokumen kerja siap pakai, bukan slide presentasi" },
    { icon: "⚖", text: "Selalu mempertimbangkan kepatuhan UU Ketenagakerjaan & K3" },
    { icon: "🤝", text: "Pendekatan kolaboratif — kami bekerja bersama tim HR Anda" },
    { icon: "📊", text: "Terukur: setiap deliverable memiliki KPI keberhasilan yang jelas" },
  ],
};

export default function App() {
  const [active, setActive] = useState(null);

  const activePillar = data.pillars.find((p) => p.id === active);

  return (
    <div style={{ fontFamily: "'Georgia', serif", background: "#0F1117", minHeight: "100vh", color: "#E8E4DC" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Source+Serif+4:ital,wght@0,300;0,400;0,600;1,300&family=JetBrains+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .bebas { font-family: 'Bebas Neue', sans-serif; }
        .serif { font-family: 'Source Serif 4', serif; }
        .mono { font-family: 'JetBrains Mono', monospace; }
        .pillar-btn:hover { transform: translateY(-3px); box-shadow: 0 12px 40px rgba(0,0,0,0.4); }
        .pillar-btn { transition: all 0.25s ease; cursor: pointer; }
        .tag { display: inline-block; padding: 3px 10px; border-radius: 2px; font-size: 11px; font-family: 'JetBrains Mono', monospace; letter-spacing: 0.05em; margin-right: 6px; margin-bottom: 6px; }
        .diff-item:hover { background: rgba(232,160,32,0.08); }
        .diff-item { transition: background 0.2s; }
        .phase-dot { width: 8px; height: 8px; border-radius: 50%; background: currentColor; display: inline-block; margin-right: 8px; }
      `}</style>

      {/* HERO */}
      <div style={{ background: "linear-gradient(160deg, #1A1D28 0%, #0F1117 60%)", borderBottom: "1px solid #2A2D3A", padding: "60px 40px 50px" }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <div className="mono" style={{ color: "#E8A020", fontSize: 11, letterSpacing: "0.2em", marginBottom: 16, textTransform: "uppercase" }}>
            ▸ Kerangka Layanan & Strategi Konsultansi SDM
          </div>
          <h1 className="bebas" style={{ fontSize: "clamp(42px, 7vw, 78px)", lineHeight: 0.95, color: "#F0EAD8", letterSpacing: "0.02em", marginBottom: 20 }}>
            {data.brand}
          </h1>
          <p className="serif" style={{ fontSize: 18, color: "#B8B0A0", maxWidth: 620, lineHeight: 1.6, marginBottom: 32, fontStyle: "italic" }}>
            {data.tagline}
          </p>
          <p className="serif" style={{ fontSize: 15, color: "#9A9286", maxWidth: 680, lineHeight: 1.75 }}>
            {data.positioning}
          </p>

          {/* Segments */}
          <div style={{ display: "flex", gap: 16, marginTop: 40, flexWrap: "wrap" }}>
            {data.targetSegments.map((s) => (
              <div key={s.label} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid #2A2D3A", borderRadius: 4, padding: "16px 20px", flex: "1 1 200px", minWidth: 200 }}>
                <div style={{ fontSize: 24, marginBottom: 8 }}>{s.icon}</div>
                <div className="bebas" style={{ color: "#E8A020", fontSize: 18, letterSpacing: "0.05em", marginBottom: 6 }}>{s.label}</div>
                <div className="serif" style={{ color: "#7A7268", fontSize: 13, lineHeight: 1.5 }}>{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* PILLARS */}
      <div style={{ padding: "60px 40px", maxWidth: 960, margin: "0 auto" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 16, marginBottom: 8 }}>
          <h2 className="bebas" style={{ fontSize: 36, color: "#F0EAD8", letterSpacing: "0.05em" }}>5 PILAR LAYANAN</h2>
          <span className="mono" style={{ color: "#5A5650", fontSize: 12 }}>— klik pilar untuk detail</span>
        </div>
        <div style={{ width: 48, height: 3, background: "#E8A020", marginBottom: 36 }} />

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: 14 }}>
          {data.pillars.map((p) => (
            <div
              key={p.id}
              className="pillar-btn"
              onClick={() => setActive(active === p.id ? null : p.id)}
              style={{
                background: active === p.id ? p.color : "rgba(255,255,255,0.04)",
                border: `2px solid ${active === p.id ? p.color : "#2A2D3A"}`,
                borderRadius: 4,
                padding: "20px 18px",
              }}
            >
              <div className="bebas" style={{ color: active === p.id ? "rgba(0,0,0,0.4)" : "#3A3832", fontSize: 40, lineHeight: 1, marginBottom: 10 }}>{p.no}</div>
              <div style={{ fontSize: 28, marginBottom: 10 }}>{p.icon}</div>
              <div className="bebas" style={{ color: active === p.id ? "#0F1117" : "#F0EAD8", fontSize: 16, letterSpacing: "0.04em", lineHeight: 1.2 }}>{p.title}</div>
              <div className="serif" style={{ color: active === p.id ? "rgba(0,0,0,0.6)" : "#5A5650", fontSize: 12, marginTop: 6, lineHeight: 1.4, fontStyle: "italic" }}>{p.subtitle}</div>
            </div>
          ))}
        </div>

        {/* Pillar Detail */}
        {activePillar && (
          <div style={{ marginTop: 24, background: "rgba(255,255,255,0.03)", border: `1px solid ${activePillar.color}40`, borderLeft: `4px solid ${activePillar.color}`, borderRadius: 4, padding: "32px 36px", animation: "fadeIn 0.3s ease" }}>
            <style>{`@keyframes fadeIn { from { opacity:0; transform:translateY(8px) } to { opacity:1; transform:translateY(0) } }`}</style>

            <div style={{ display: "flex", gap: 32, flexWrap: "wrap" }}>
              <div style={{ flex: "1 1 280px" }}>
                <div className="mono" style={{ color: activePillar.color, fontSize: 11, letterSpacing: "0.15em", marginBottom: 12 }}>PAIN POINT KLIEN</div>
                <p className="serif" style={{ color: "#C0B8A8", fontSize: 14, lineHeight: 1.7, fontStyle: "italic", borderLeft: `2px solid ${activePillar.color}`, paddingLeft: 16 }}>
                  "{activePillar.pain}"
                </p>

                <div className="mono" style={{ color: activePillar.color, fontSize: 11, letterSpacing: "0.15em", marginTop: 28, marginBottom: 12 }}>OUTPUT TERUKUR</div>
                {activePillar.outcomes.map((o, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 8 }}>
                    <span style={{ color: activePillar.color, fontSize: 14, marginTop: 1 }}>✓</span>
                    <span className="serif" style={{ color: "#A0988A", fontSize: 13, lineHeight: 1.5 }}>{o}</span>
                  </div>
                ))}

                <div className="mono" style={{ color: activePillar.color, fontSize: 11, letterSpacing: "0.15em", marginTop: 28, marginBottom: 12 }}>TAHAPAN KERJA</div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {activePillar.phases.map((ph, i) => (
                    <span key={i} className="tag" style={{ background: `${activePillar.color}20`, color: activePillar.color, border: `1px solid ${activePillar.color}40` }}>
                      {i + 1}. {ph}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ flex: "1 1 280px" }}>
                <div className="mono" style={{ color: activePillar.color, fontSize: 11, letterSpacing: "0.15em", marginBottom: 12 }}>DELIVERABLES</div>
                {activePillar.deliverables.map((d, i) => (
                  <div key={i} style={{ display: "flex", gap: 12, marginBottom: 12, paddingBottom: 12, borderBottom: "1px solid #1E2030" }}>
                    <span className="bebas" style={{ color: activePillar.color, fontSize: 13, minWidth: 20 }}>{String(i + 1).padStart(2, "0")}</span>
                    <span className="serif" style={{ color: "#B0A898", fontSize: 13, lineHeight: 1.5 }}>{d}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* APPROACH */}
      <div style={{ background: "#0A0C12", borderTop: "1px solid #1E2030", borderBottom: "1px solid #1E2030", padding: "56px 40px" }}>
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <h2 className="bebas" style={{ fontSize: 36, color: "#F0EAD8", letterSpacing: "0.05em", marginBottom: 8 }}>PENDEKATAN KERJA</h2>
          <div style={{ width: 48, height: 3, background: "#E8A020", marginBottom: 40 }} />

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 0 }}>
            {data.approach.map((a, i) => (
              <div key={a.step} style={{ padding: "28px 28px 28px 0", borderRight: i < data.approach.length - 1 ? "1px solid #1E2030" : "none", paddingRight: 28 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                  <div className="bebas" style={{ width: 40, height: 40, background: "#E8A020", color: "#0F1117", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, borderRadius: 2, flexShrink: 0 }}>{a.step}</div>
                  <div className="bebas" style={{ fontSize: 22, color: "#F0EAD8", letterSpacing: "0.04em", lineHeight: 1 }}>{a.title}</div>
                </div>
                <p className="serif" style={{ color: "#7A7268", fontSize: 13, lineHeight: 1.7, marginBottom: 14 }}>{a.desc}</p>
                <span className="mono" style={{ color: "#E8A020", fontSize: 11, background: "rgba(232,160,32,0.1)", padding: "3px 8px", borderRadius: 2 }}>⏱ {a.duration}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* DIFFERENTIATORS */}
      <div style={{ padding: "56px 40px", maxWidth: 960, margin: "0 auto" }}>
        <h2 className="bebas" style={{ fontSize: 36, color: "#F0EAD8", letterSpacing: "0.05em", marginBottom: 8 }}>MENGAPA KAMI</h2>
        <div style={{ width: 48, height: 3, background: "#E8A020", marginBottom: 40 }} />

        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {data.differentiators.map((d, i) => (
            <div key={i} className="diff-item" style={{ display: "flex", alignItems: "center", gap: 20, padding: "18px 20px", borderRadius: 4, border: "1px solid #1E2030" }}>
              <span style={{ fontSize: 22, flexShrink: 0, width: 36, textAlign: "center" }}>{d.icon}</span>
              <span className="serif" style={{ color: "#C0B8A8", fontSize: 15, lineHeight: 1.5 }}>{d.text}</span>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <div style={{ marginTop: 56, padding: "28px 32px", background: "rgba(232,160,32,0.06)", border: "1px solid rgba(232,160,32,0.2)", borderRadius: 4, display: "flex", gap: 20, alignItems: "flex-start" }}>
          <span style={{ fontSize: 28, flexShrink: 0 }}>📌</span>
          <div>
            <div className="bebas" style={{ color: "#E8A020", fontSize: 20, letterSpacing: "0.05em", marginBottom: 8 }}>CATATAN PENTING</div>
            <p className="serif" style={{ color: "#908880", fontSize: 14, lineHeight: 1.75 }}>
              Setiap engagement dimulai dengan <strong style={{ color: "#C0B8A8" }}>free diagnostic session (60–90 menit)</strong> untuk memahami konteks spesifik perusahaan Anda. Tidak ada paket satu ukuran untuk semua — setiap proposal kami sesuaikan dengan skala, industri, dan urgensi kebutuhan Anda. Lingkup layanan di atas dapat diambil secara <strong style={{ color: "#C0B8A8" }}>modular</strong> maupun sebagai <strong style={{ color: "#C0B8A8" }}>program terintegrasi</strong>.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
