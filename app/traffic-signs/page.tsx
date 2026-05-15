import React from "react";
import Link from "next/link";

const CATEGORIES = [
  {
    href: "/traffic-signs/warning",
    title: "إشارات التحذير",
    subtitle: "إشارات التنبيه من مخاطر الطريق والمنعطفات",
    count: 34,
    color: "#d97706",
    lightColor: "#fffbeb",
    borderColor: "#fde68a",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="42" height="42">
        <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/>
      </svg>
    ),
  },
  {
    href: "/traffic-signs/guidance",
    title: "شاخصات الإرشاد",
    subtitle: "الإشارات الإرشادية والتوجيهية لحركة المرور",
    count: 70,
    color: "#2563eb",
    lightColor: "#eff6ff",
    borderColor: "#bfdbfe",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="42" height="42">
        <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.42L7.83 13H20v-2z"/>
      </svg>
    ),
  },
  {
    href: "/traffic-signs/road-markings",
    title: "رسومات على الطريق",
    subtitle: "العلامات والرسومات المرسومة على سطح الطريق",
    count: 19,
    color: "#059669",
    lightColor: "#ecfdf5",
    borderColor: "#a7f3d0",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="42" height="42">
        <path d="M1 9h2V7H1v2zm0 4h2v-2H1v2zm0-8h2V3H1v2zm4 4h14V7H5v2zm0 4h14v-2H5v2zM5 3v2h14V3H5zM1 21h2v-2H1v2zm4 0h14v-2H5v2z"/>
      </svg>
    ),
  },
  {
    href: "/traffic-signs/traffic-lights",
    title: "الآلات الضوئية",
    subtitle: "إشارات الضوء والتحكم بتقاطعات الطرق",
    count: 10,
    color: "#7c3aed",
    lightColor: "#f5f3ff",
    borderColor: "#ddd6fe",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="42" height="42">
        <path d="M16 2h-8C7 2 6 3 6 4v3.17C4.84 8.16 4 9.49 4 11c0 1.51.84 2.84 2 3.83V20c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2v-5.17c1.16-.99 2-2.32 2-3.83 0-1.51-.84-2.84-2-3.83V4c0-1-1-2-2-2zm-4 13c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm0-6c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z"/>
      </svg>
    ),
  },
  {
    href: "/traffic-signs/auxiliary",
    title: "الإشارات المساعدة",
    subtitle: "الإشارات الإضافية التكميلية لباقي الأنواع",
    count: 7,
    color: "#c0392b",
    lightColor: "#fdf2f2",
    borderColor: "#fecaca",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="42" height="42">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
      </svg>
    ),
  },
];

export default function TrafficSignsPage() {
  return (
    <div dir="rtl" style={{ background: "#f4f6f9", minHeight: "100vh" }}>
      {/* Hero */}
      <section style={{
        background: "linear-gradient(135deg,#1f2937 0%,#111827 100%)",
        padding: "56px 24px 64px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(ellipse 55% 50% at 75% 40%, rgba(192,57,43,.07) 0%, transparent 70%)",
          pointerEvents: "none",
        }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{
            display: "inline-block",
            background: "rgba(192,57,43,.15)",
            border: "1px solid rgba(192,57,43,.4)",
            color: "#e57368",
            fontSize: 13, fontWeight: 600,
            padding: "6px 18px", borderRadius: 100, marginBottom: 18,
          }}>
            مكتبة إشارات المرور
          </div>
          <h1 style={{
            fontSize: "clamp(26px,4vw,44px)", fontWeight: 700,
            color: "#fff", marginBottom: 12, lineHeight: 1.25,
          }}>
            إشارات المرور <span style={{ color: "#e57368" }}>الفلسطينية</span>
          </h1>
          <p style={{ fontSize: 16, color: "#d1d5db", maxWidth: 500, margin: "0 auto 40px", lineHeight: 1.7 }}>
            مكتبة شاملة لجميع إشارات المرور مع وصف كل إشارة، مصنفة حسب نوعها
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 16, flexWrap: "wrap" }}>
            {[
              { n: "140", l: "إشارة" },
              { n: "5", l: "أنواع" },
            ].map((s) => (
              <div key={s.l} style={{
                background: "rgba(255,255,255,.06)",
                border: "1px solid rgba(255,255,255,.12)",
                borderRadius: 14, padding: "16px 32px", minWidth: 120, textAlign: "center",
              }}>
                <div style={{ fontSize: 30, fontWeight: 700, color: "#e57368", lineHeight: 1 }}>{s.n}</div>
                <div style={{ fontSize: 12, color: "#d1d5db", fontWeight: 600, marginTop: 6 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category cards */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "56px 24px 72px" }}>
        <div style={{ textAlign: "center", marginBottom: 44 }}>
          <h2 style={{ fontSize: "clamp(20px,3vw,28px)", fontWeight: 700, color: "#111827", marginBottom: 8 }}>
            اختر نوع الإشارة
          </h2>
          <p style={{ fontSize: 14, color: "#6b7280" }}>تصفح الإشارات حسب تصنيفها مع وصف كل إشارة</p>
          <div style={{ width: 56, height: 4, background: "#c0392b", borderRadius: 2, margin: "14px auto 0" }} />
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
          gap: 24,
        }}>
          {CATEGORIES.map((cat) => (
            <Link key={cat.href} href={cat.href} style={{ textDecoration: "none" }}>
              <div className="ts-card" style={{ "--accent": cat.color, "--light": cat.lightColor } as React.CSSProperties}>
                <div className="ts-icon-wrap" style={{ background: cat.lightColor, border: `2px solid ${cat.borderColor}` }}>
                  <span style={{ color: cat.color }}>{cat.icon}</span>
                </div>
                <div style={{ fontSize: 18, fontWeight: 700, color: "#111827", marginBottom: 8 }}>{cat.title}</div>
                <div style={{ fontSize: 13, color: "#6b7280", marginBottom: 18, lineHeight: 1.6 }}>{cat.subtitle}</div>
                <div style={{ display: "flex", gap: 10, justifyContent: "center", marginBottom: 22 }}>
                  <span className="ts-pill" style={{ background: cat.lightColor, borderColor: cat.borderColor, color: cat.color }}>
                    {cat.count} إشارة
                  </span>
                </div>
                <span className="ts-btn" style={{ background: cat.color }}>استعرض الإشارات</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <style>{`
        .ts-card {
          background: #fff;
          border: 1.5px solid #e5e7eb;
          border-radius: 16px;
          padding: 32px 24px 28px;
          display: flex; flex-direction: column; align-items: center; text-align: center;
          cursor: pointer;
          transition: transform .28s cubic-bezier(.34,1.56,.64,1), box-shadow .28s, border-color .28s;
          height: 100%;
        }
        .ts-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 18px 44px rgba(0,0,0,.1);
          border-color: var(--accent);
        }
        .ts-icon-wrap {
          width: 80px; height: 80px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          margin-bottom: 20px;
          transition: transform .28s;
        }
        .ts-card:hover .ts-icon-wrap { transform: scale(1.1); }
        .ts-pill {
          border: 1px solid; border-radius: 100px;
          font-size: 12px; font-weight: 600; padding: 4px 14px;
        }
        .ts-btn {
          display: inline-block;
          color: #fff; font-size: 14px; font-weight: 700;
          padding: 10px 30px; border-radius: 10px;
          transition: opacity .2s, transform .15s;
        }
        .ts-card:hover .ts-btn { opacity: .88; transform: translateY(-1px); }
      `}</style>
    </div>
  );
}

