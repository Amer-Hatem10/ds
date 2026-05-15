import React from "react";
import Link from "next/link";

// All 19 exam types — each with correct href, stats, badge colour
// Types with href /theory-questions/private|public|truck show BOTH old (questions.json) + new questions
const ALL_TYPES = [
  // ── خصوصي ──
  { href: "/theory-questions/private",                    title: "تؤوريا خصوصي",                    subtitle: "رخصة السيارة الخاصة — أسئلة قديمة وجديدة",        icon: "🚗",  models: 56, questions: 1678, badge: "خصوصي",     color: "#2563eb" },
  { href: "/theory-questions/new/private-completion",     title: "خصوصي (استكمالي)",                 subtitle: "أسئلة استكمال رخصة السيارة الخاصة",               icon: "🚗",  models: 20, questions: 571,  badge: "خصوصي",     color: "#2563eb" },
  { href: "/theory-questions/new/private-oral",           title: "خصوصي (شفوي)",                    subtitle: "الأسئلة الشفوية لرخصة السيارة الخاصة",             icon: "🎤",  models: 2,  questions: 47,   badge: "خصوصي",     color: "#2563eb" },
  { href: "/theory-questions/new/foreign-license",        title: "تحويل رخصة أجنبية",               subtitle: "تحويل الرخصة الأجنبية — خصوصي",                    icon: "🌍",  models: 14, questions: 411,  badge: "خصوصي",     color: "#2563eb" },
  { href: "/theory-questions/new/foreign-license-completion", title: "تحويل رخصة أجنبية (استكمالي)", subtitle: "استكمال تحويل الرخصة الأجنبية",                icon: "🌍",  models: 10, questions: 292,  badge: "خصوصي",     color: "#2563eb" },
  // ── عمومي ──
  { href: "/theory-questions/public",                     title: "تؤوريا شامل عمومي",               subtitle: "رخصة سيارات الأجرة والنقل العام — أسئلة قديمة وجديدة", icon: "🚕", models: 51, questions: 1516, badge: "عمومي",      color: "#16a34a" },
  { href: "/theory-questions/new/public-completion",      title: "شامل عمومي (استكمالي)",           subtitle: "أسئلة استكمال الرخصة العمومية",                    icon: "🚕",  models: 13, questions: 366,  badge: "عمومي",      color: "#16a34a" },
  { href: "/theory-questions/new/public-acceptance",      title: "قبول عمومي",                      subtitle: "أسئلة قبول الرخصة العمومية",                       icon: "📋",  models: 14, questions: 403,  badge: "عمومي",      color: "#16a34a" },
  // ── شحن ثقيل ──
  { href: "/theory-questions/truck",                      title: "تؤوريا شامل شحن ثقيل",           subtitle: "رخصة الشاحنات الثقيلة — أسئلة قديمة وجديدة",       icon: "🚛",  models: 46, questions: 1380, badge: "شحن ثقيل",   color: "#d97706" },
  { href: "/theory-questions/new/heavy-truck-completion", title: "شحن ثقيل (استكمالي)",             subtitle: "أسئلة استكمال رخصة الشحن الثقيل",                  icon: "🚛",  models: 9,  questions: 268,  badge: "شحن ثقيل",   color: "#d97706" },
  // ── شحن خفيف ──
  { href: "/theory-questions/new/light-truck",            title: "تؤوريا شحن خفيف",                 subtitle: "أسئلة رخصة الشاحنات الخفيفة",                      icon: "🚐",  models: 22, questions: 641,  badge: "شحن خفيف",  color: "#7c3aed" },
  { href: "/theory-questions/new/light-truck-completion", title: "شحن خفيف (استكمالي)",             subtitle: "أسئلة استكمال رخصة الشحن الخفيف",                  icon: "🚐",  models: 15, questions: 428,  badge: "شحن خفيف",  color: "#7c3aed" },
  { href: "/theory-questions/new/light-truck-oral",       title: "شحن خفيف (شفوي)",                 subtitle: "الأسئلة الشفوية للشحن الخفيف",                     icon: "🎤",  models: 3,  questions: 68,   badge: "شحن خفيف",  color: "#7c3aed" },
  // ── دراجة نارية ──
  { href: "/theory-questions/new/motorcycle",             title: "تؤوريا دراجة نارية",              subtitle: "أسئلة رخصة الدراجة النارية",                       icon: "🏍️", models: 17, questions: 499,  badge: "دراجة",      color: "#dc2626" },
  { href: "/theory-questions/new/motorcycle-completion",  title: "دراجة نارية (استكمالي)",          subtitle: "أسئلة استكمال رخصة الدراجة النارية",               icon: "🏍️", models: 11, questions: 307,  badge: "دراجة",      color: "#dc2626" },
  // ── تراكتور ──
  { href: "/theory-questions/new/tractor",                title: "تؤوريا تراكتور",                  subtitle: "أسئلة رخصة التراكتور",                             icon: "🚜",  models: 17, questions: 487,  badge: "تراكتور",    color: "#0891b2" },
  { href: "/theory-questions/new/tractor-completion",     title: "تراكتور (استكمالي)",               subtitle: "أسئلة استكمال رخصة التراكتور",                     icon: "🚜",  models: 10, questions: 279,  badge: "تراكتور",    color: "#0891b2" },
  // ── أخرى ──
  { href: "/theory-questions/new/english",                title: "باللغة الإنجليزية",               subtitle: "Theory exam questions in English",                 icon: "🇬🇧", models: 27, questions: 798,  badge: "English",    color: "#0369a1" },
  { href: "/theory-questions/new/professional-driving",   title: "تدريب سياقة وإدارة مهنية",        subtitle: "أسئلة شامل تدريب السياقة والإدارة المهنية",         icon: "🏅",  models: 41, questions: 1226, badge: "مهني",       color: "#be185d" },
];

const TOTAL_Q = ALL_TYPES.reduce((s, t) => s + t.questions, 0);
const TOTAL_M = ALL_TYPES.reduce((s, t) => s + t.models, 0);

export default function TheoryQuestionsPage() {
  return (
    <div dir="rtl" style={{ background: "#f4f6f9", minHeight: "100vh" }}>

      {/* ── Hero ── */}
      <section style={{
        background: "linear-gradient(135deg,#1f2937 0%,#111827 55%,#1f2937 100%)",
        padding: "60px 24px 70px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", inset: 0,
          background: "radial-gradient(ellipse 60% 50% at 20% 50%,rgba(192,57,43,.08) 0%,transparent 70%)",
          pointerEvents: "none",
        }} />
        <div style={{ position: "relative", zIndex: 1 }}>
          <div style={{
            display: "inline-block",
            background: "rgba(192,57,43,.15)",
            border: "1px solid rgba(192,57,43,.4)",
            color: "#e57368", fontSize: 13, fontWeight: 600,
            padding: "6px 18px", borderRadius: 100, marginBottom: 18,
          }}>
            اسئلة التؤوريا
          </div>
          <h1 style={{
            fontSize: "clamp(26px,4vw,44px)", fontWeight: 700,
            color: "#fff", marginBottom: 12, lineHeight: 1.25,
          }}>
            بنك أسئلة <span style={{ color: "#e57368" }}>امتحانات التؤوريا</span>
          </h1>
          <p style={{ fontSize: 16, color: "#d1d5db", maxWidth: 560, margin: "0 auto 44px", lineHeight: 1.7 }}>
            مجموعة شاملة من الأسئلة والنماذج الرسمية لجميع أنواع رخص القيادة —
            أسئلة قديمة وجديدة في مكان واحد
          </p>

          <div style={{ display: "flex", justifyContent: "center", gap: 16, flexWrap: "wrap" }}>
            {[
              { n: TOTAL_Q.toLocaleString() + "+", l: "سؤال في البنك" },
              { n: TOTAL_M + "+",                  l: "نموذج اختبار" },
              { n: "19",                            l: "نوع رخصة" },
            ].map((s) => (
              <div key={s.l} style={{
                background: "rgba(255,255,255,.06)",
                border: "1px solid rgba(255,255,255,.12)",
                borderRadius: 14, padding: "18px 32px", minWidth: 140, textAlign: "center",
              }}>
                <div style={{ fontSize: 32, fontWeight: 700, color: "#e57368", lineHeight: 1 }}>{s.n}</div>
                <div style={{ fontSize: 12, color: "#d1d5db", fontWeight: 600, marginTop: 6 }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── All 19 Types ── */}
      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "60px 24px 80px" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <h2 style={{ fontSize: "clamp(20px,3vw,28px)", fontWeight: 700, color: "#111827", marginBottom: 8 }}>
            اختر نوع الرخصة للتدريب
          </h2>
          <p style={{ fontSize: 14, color: "#6b7280" }}>
            19 نوعاً من أسئلة التؤوريا — تدرب على النماذج الرسمية واجتز الامتحان بثقة
          </p>
          <div style={{ width: 56, height: 4, background: "#c0392b", borderRadius: 2, margin: "14px auto 0" }} />
        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill,minmax(255px,1fr))",
          gap: 20,
        }}>
          {ALL_TYPES.map((cat) => (
            <Link key={cat.href + cat.title} href={cat.href} style={{ textDecoration: "none" }}>
              <div className="tq-card">
                <div className="tq-stripe" style={{ background: cat.color }} />
                <div style={{ padding: "20px 22px 22px" }}>
                  {/* badge + icon */}
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                    <span style={{
                      background: cat.color + "18",
                      color: cat.color,
                      border: `1px solid ${cat.color}40`,
                      borderRadius: 100, fontSize: 11, fontWeight: 700,
                      padding: "3px 10px",
                    }}>
                      {cat.badge}
                    </span>
                    <span style={{ fontSize: 26 }}>{cat.icon}</span>
                  </div>
                  {/* title */}
                  <h3 style={{ fontSize: 15, fontWeight: 700, color: "#111827", marginBottom: 5, lineHeight: 1.4 }}>
                    {cat.title}
                  </h3>
                  <p style={{ fontSize: 12, color: "#6b7280", marginBottom: 16, lineHeight: 1.5 }}>
                    {cat.subtitle}
                  </p>
                  {/* stats */}
                  <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
                    <span className="tq-pill">📋 {cat.models} نموذج</span>
                    <span className="tq-pill">❓ {cat.questions.toLocaleString()} سؤال</span>
                  </div>
                  <span className="tq-btn" style={{ background: cat.color }}>ابدأ التدريب ←</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <style>{`
        .tq-card {
          background: #fff;
          border: 1.5px solid #e5e7eb;
          border-radius: 14px;
          overflow: hidden;
          cursor: pointer;
          transition: transform .25s cubic-bezier(.34,1.56,.64,1), box-shadow .25s, border-color .25s;
          height: 100%;
          display: flex;
          flex-direction: column;
        }
        .tq-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 16px 40px rgba(0,0,0,.12), 0 4px 12px rgba(0,0,0,.06);
          border-color: #c0392b;
        }
        .tq-stripe { height: 5px; width: 100%; flex-shrink: 0; }
        .tq-pill {
          background: #f4f6f9; border: 1px solid #e5e7eb;
          border-radius: 100px; font-size: 11px; font-weight: 600;
          color: #374151; padding: 4px 12px; white-space: nowrap;
        }
        .tq-btn {
          display: inline-block; color: #fff;
          font-size: 13px; font-weight: 700;
          padding: 9px 20px; border-radius: 8px;
          transition: opacity .15s;
        }
        .tq-card:hover .tq-btn { opacity: .85; }
        @media (max-width: 600px) {
          .tq-card { border-radius: 10px; }
        }
      `}</style>
    </div>
  );
}

