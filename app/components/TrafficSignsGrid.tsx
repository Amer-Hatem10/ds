"use client";
import React, { useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";

interface Signal {
  id: number;
  num?: string;
  image: string;
  description: string;
  category?: string;
}

interface Category {
  slug: string;
  label: string;
  color: string;
  lightColor: string;
}

interface Props {
  categorySlug: string;
  categoryLabel: string;
  categoryColor: string;
  signals: Signal[];
  allCategories: Category[];
}

export default function TrafficSignsGrid({
  categorySlug,
  categoryLabel,
  categoryColor,
  signals,
  allCategories,
}: Props) {
  const [search, setSearch] = useState("");
  const [lightbox, setLightbox] = useState<Signal | null>(null);

  const filtered = search.trim()
    ? signals.filter((s) =>
        s.id.toString().includes(search.trim()) ||
        (s.num ?? "").includes(search.trim()) ||
        s.description.includes(search.trim())
      )
    : signals;

  const openLightbox = useCallback((s: Signal) => setLightbox(s), []);
  const closeLightbox = useCallback(() => setLightbox(null), []);

  // Renders text: parts inside ((...)) appear darker on their own line
  const renderDescription = (text: string, baseSize: number = 16) => {
    const parts = text.split(/(\(\([^)]+\)\))/g);
    return (
      <span>
        {parts.map((part, i) => {
          const match = part.match(/^\(\((.+)\)\)$/);
          if (match) {
            return (
              <span key={i} style={{
                display: "block",
                fontSize: baseSize - 1,
                fontWeight: 700,
                color: "#111827",
                marginTop: 4,
              }}>
                {match[1]}
              </span>
            );
          }
          return <span key={i}>{part}</span>;
        })}
      </span>
    );
  };

  return (
    <div dir="rtl" style={{ background: "#f4f6f9", minHeight: "100vh" }}>
      {/* ── Hero ──────────────────────────────────────── */}
      <section style={{
        background: "linear-gradient(135deg,#1f2937 0%,#111827 100%)",
        padding: "48px 24px 56px",
      }}>
        {/* Breadcrumb */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 24, fontSize: 13, color: "#9ca3af" }}>
          <Link href="/" style={{ color: "#9ca3af", textDecoration: "none" }}>الرئيسية</Link>
          <span>/</span>
          <Link href="/traffic-signs" style={{ color: "#9ca3af", textDecoration: "none" }}>إشارات المرور</Link>
          <span>/</span>
          <span style={{ color: "#e57368" }}>{categoryLabel}</span>
        </div>

        <h1 style={{
          fontSize: "clamp(22px,3.5vw,38px)", fontWeight: 700, color: "#fff", marginBottom: 8,
        }}>
          {categoryLabel}
        </h1>
        <p style={{ color: "#9ca3af", fontSize: 14, marginBottom: 32 }}>
          {signals.length} إشارة في هذا التصنيف
        </p>

        {/* Category Tabs */}
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {allCategories.map((cat) => {
            const active = cat.slug === categorySlug;
            return (
              <Link key={cat.slug} href={`/traffic-signs/${cat.slug}`} style={{ textDecoration: "none" }}>
                <span style={{
                  display: "inline-block",
                  padding: "9px 22px",
                  borderRadius: 100,
                  fontSize: 14, fontWeight: active ? 700 : 500,
                  background: active ? cat.color : "rgba(255,255,255,.08)",
                  color: active ? "#fff" : "#d1d5db",
                  border: `1.5px solid ${active ? cat.color : "rgba(255,255,255,.15)"}`,
                  transition: "all .2s",
                  cursor: "pointer",
                }}>
                  {cat.label}
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ── Controls ──────────────────────────────────── */}
      <div style={{
        maxWidth: 1200, margin: "0 auto",
        padding: "24px 24px 0",
        display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap",
      }}>
        <div style={{ position: "relative", flexGrow: 1, minWidth: 220 }}>
          <input
            type="text"
            placeholder="ابحث بالرقم أو الوصف..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              width: "100%", padding: "10px 42px 10px 16px",
              borderRadius: 10, border: "1.5px solid #e5e7eb",
              background: "#fff", fontSize: 14, color: "#111827",
              outline: "none", boxSizing: "border-box",
              fontFamily: "inherit",
            }}
          />
          <svg style={{ position: "absolute", right: 14, top: "50%", transform: "translateY(-50%)", color: "#9ca3af" }}
            width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
        </div>
        <span style={{
          background: "#fff", border: "1.5px solid #e5e7eb",
          borderRadius: 10, padding: "10px 18px", fontSize: 13, fontWeight: 600, color: "#374151",
          whiteSpace: "nowrap",
        }}>
          {filtered.length} نتيجة
        </span>
      </div>

      {/* ── Grid ──────────────────────────────────────── */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "24px 24px 72px" }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "80px 24px", color: "#6b7280" }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
            <p style={{ fontSize: 16 }}>لا توجد إشارات مطابقة للبحث</p>
          </div>
        ) : (
          <div className="tsg-grid" style={{
            display: "grid",
            gridTemplateColumns: "repeat(5, minmax(0,1fr))",
            gap: 20,
          }}>
            {filtered.map((signal) => (
              <div
                key={signal.id}
                className="tsg-card"
                onClick={() => openLightbox(signal)}
                style={{ cursor: "pointer" }}
              >
                <div style={{
                  position: "relative", width: "100%", paddingTop: "100%",
                  borderRadius: 10, overflow: "hidden",
                  background: "#f9fafb", border: "1px solid #e5e7eb",
                }}>
                  <Image
                    src={`/${signal.image}`}
                    alt={signal.description || `إشارة ${signal.id}`}
                    fill
                    sizes="180px"
                    style={{ objectFit: "contain", padding: 8 }}
                  />
                </div>
                {signal.num && (
                  <div style={{
                    marginTop: 6, textAlign: "center",
                    fontSize: 11, fontWeight: 700,
                    color: categoryColor,
                    letterSpacing: "0.3px",
                  }}>
                    {signal.num}
                  </div>
                )}
                {signal.description && (
                  <div style={{
                    marginTop: 3, textAlign: "right",
                    fontSize: 16, color: "#6b7280",
                    lineHeight: 1.4,
                  }}>
                    {renderDescription(signal.description, 16)}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ── Lightbox ──────────────────────────────────── */}
      {lightbox && (
        <div
          onClick={closeLightbox}
          style={{
            position: "fixed", inset: 0, zIndex: 9999,
            background: "rgba(0,0,0,.82)",
            display: "flex", alignItems: "center", justifyContent: "center",
            padding: 24,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#fff", borderRadius: 20,
              padding: "32px 28px", maxWidth: 420, width: "100%",
              textAlign: "center", position: "relative",
            }}
          >
            <button
              onClick={closeLightbox}
              style={{
                position: "absolute", top: 14, left: 14,
                background: "#f3f4f6", border: "none",
                width: 36, height: 36, borderRadius: "50%",
                cursor: "pointer", fontSize: 18, color: "#374151",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}
            >×</button>
            <div style={{
              position: "relative", width: "100%", height: 260,
              borderRadius: 12, overflow: "hidden",
              background: "#f9fafb", border: "1px solid #e5e7eb",
              marginBottom: 16,
            }}>
              <Image
                src={`/${lightbox.image}`}
                alt={lightbox.description || `إشارة ${lightbox.id}`}
                fill
                sizes="400px"
                style={{ objectFit: "contain", padding: 16 }}
              />
            </div>
            <div style={{
              display: "inline-block",
              background: categoryColor + "18",
              border: `1px solid ${categoryColor}44`,
              color: categoryColor,
              fontSize: 13, fontWeight: 700,
              padding: "4px 16px", borderRadius: 100, marginBottom: 10,
            }}>
              {lightbox.num ? lightbox.num : `#${lightbox.id}`}
            </div>
            {lightbox.description && (
              <p style={{ fontSize: 15, color: "#374151", lineHeight: 1.8, fontWeight: 500, marginBottom: 0 }}>
                {renderDescription(lightbox.description, 15)}
              </p>
            )}
            <div style={{ display: "flex", justifyContent: "center", gap: 10, marginTop: 16 }}>
              <button
                onClick={() => {
                  const idx = signals.findIndex((s) => s.id === lightbox.id);
                  if (idx > 0) setLightbox(signals[idx - 1]);
                }}
                disabled={signals.findIndex((s) => s.id === lightbox.id) === 0}
                style={{
                  padding: "8px 20px", borderRadius: 8, border: "1.5px solid #e5e7eb",
                  background: "#f9fafb", cursor: "pointer", fontSize: 13, fontWeight: 600,
                  color: "#374151", opacity: signals.findIndex((s) => s.id === lightbox.id) === 0 ? .4 : 1,
                }}
              >
                السابق ‹
              </button>
              <button
                onClick={() => {
                  const idx = signals.findIndex((s) => s.id === lightbox.id);
                  if (idx < signals.length - 1) setLightbox(signals[idx + 1]);
                }}
                disabled={signals.findIndex((s) => s.id === lightbox.id) === signals.length - 1}
                style={{
                  padding: "8px 20px", borderRadius: 8, border: "none",
                  background: categoryColor, color: "#fff", cursor: "pointer",
                  fontSize: 13, fontWeight: 600,
                  opacity: signals.findIndex((s) => s.id === lightbox.id) === signals.length - 1 ? .4 : 1,
                }}
              >
                › التالي
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .tsg-grid { grid-auto-rows: auto; }
        @media (max-width: 1100px) { .tsg-grid { grid-template-columns: repeat(4, minmax(0,1fr)); } }
        @media (max-width: 900px) { .tsg-grid { grid-template-columns: repeat(3, minmax(0,1fr)); } }
        @media (max-width: 600px) { .tsg-grid { grid-template-columns: repeat(2, minmax(0,1fr)); } }
        .tsg-card {
          transition: transform .22s cubic-bezier(.34,1.56,.64,1);
        }
        .tsg-card:hover {
          transform: translateY(-5px);
        }
        .tsg-card:hover > div:first-child {
          box-shadow: 0 8px 24px rgba(0,0,0,.12);
          border-color: ${categoryColor} !important;
        }
      `}</style>
    </div>
  );
}
