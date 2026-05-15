import React from "react";
import Link from "next/link";

interface Exam {
  id: number;
  num: number;
  title: string;
  question_count: number;
}

interface ExamModelsListProps {
  typeName: string;    // e.g. "خصوصي"
  typeSlug: string;    // e.g. "private"
  exams: Exam[];
  minutesPerExam?: number;
  passScore?: number;
}

export default function ExamModelsList({
  typeName,
  typeSlug,
  exams,
  minutesPerExam = 40,
  passScore = 25,
}: ExamModelsListProps) {
  const totalQuestions = exams.reduce((s, e) => s + e.question_count, 0);

  return (
    <div dir="rtl" style={{ background: "#f4f6f9", minHeight: "100vh" }}>
      {/* Breadcrumb + title banner */}
      <div style={{ background: "#1f2937", padding: "0 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <nav style={{
            display: "flex", alignItems: "center", gap: 8,
            fontSize: 13, color: "#9ca3af", padding: "14px 0 0",
            flexWrap: "wrap",
          }}>
            <Link href="/" style={{ color: "#9ca3af", textDecoration: "none" }}>الرئيسية</Link>
            <span style={{ color: "#6b7280" }}>›</span>
            <Link href="/theory-questions" style={{ color: "#9ca3af", textDecoration: "none" }}>أسئلة التؤوريا</Link>
            <span style={{ color: "#6b7280" }}>›</span>
            <span style={{ color: "#e57368" }}>{typeName}</span>
          </nav>

          <div style={{ padding: "24px 0 32px" }}>
            <h1 style={{
              fontSize: "clamp(22px,3.5vw,32px)",
              fontWeight: 700,
              color: "#fff",
              marginBottom: 20,
            }}>
              اسئلة امتحانات التؤوريا{" "}
              <span style={{ color: "#e57368" }}>{typeName}</span>
            </h1>
            {/* Stats row */}
            <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
              {[
                { icon: "📋", val: `${exams.length} نموذج` },
                { icon: "❓", val: `${totalQuestions} سؤال` },
                { icon: "⏱️", val: `${minutesPerExam} دقيقة لكل امتحان` },
                { icon: "✅", val: `علامة النجاح ${passScore} من 30` },
              ].map((s) => (
                <div key={s.val} style={{
                  display: "flex", alignItems: "center", gap: 8,
                  background: "rgba(255,255,255,.07)",
                  border: "1px solid rgba(255,255,255,.12)",
                  borderRadius: 10, padding: "8px 16px",
                  fontSize: 14, fontWeight: 600, color: "#e2e8f0",
                }}>
                  <span>{s.icon}</span>
                  <span>{s.val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Content: grid + sidebar */}
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "36px 24px 60px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 240px", gap: 28, alignItems: "start" }}
          className="eml-layout">

          {/* Exam cards grid */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))",
            gap: 18,
          }}>
            {exams.map((exam) => (
              <Link
                key={exam.id}
                href={`/theory-questions/${typeSlug}/${exam.num}`}
                style={{ textDecoration: "none" }}
              >
                <div className="eml-card">
                  <div className="eml-num-circle">{exam.num}</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#111827", marginBottom: 4, lineHeight: 1.4 }}>
                    نموذج {exam.num}
                  </div>
                  <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 14 }}>
                    امتحان تؤوريا {typeName}
                  </div>
                  <div style={{ fontSize: 12, color: "#9ca3af", marginBottom: 14 }}>
                    {exam.question_count} سؤال — {minutesPerExam} دقيقة
                  </div>
                  {/* Progress bar */}
                  <div style={{
                    height: 4, background: "#e5e7eb", borderRadius: 2, marginBottom: 14,
                    overflow: "hidden",
                  }}>
                    <div style={{ width: "0%", height: "100%", background: "#c0392b", borderRadius: 2 }} />
                  </div>
                  <span className="eml-link">اذهب الى الامتحان ←</span>
                </div>
              </Link>
            ))}
          </div>

          {/* Sidebar */}
          <aside className="eml-sidebar">
            {/* Quick stats */}
            <div style={{
              background: "#1f2937", borderRadius: 14, padding: 20, marginBottom: 18, color: "#e2e8f0",
            }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#e57368", marginBottom: 14 }}>إحصائيات سريعة</div>
              {[
                { label: "عدد النماذج", val: exams.length },
                { label: "إجمالي الأسئلة", val: totalQuestions },
                { label: "مدة كل امتحان", val: `${minutesPerExam} د` },
                { label: "علامة النجاح", val: `${passScore}/30` },
              ].map((r) => (
                <div key={r.label} style={{
                  display: "flex", justifyContent: "space-between",
                  padding: "8px 0",
                  borderBottom: "1px solid rgba(255,255,255,.07)",
                  fontSize: 13,
                }}>
                  <span style={{ color: "#9ca3af" }}>{r.label}</span>
                  <span style={{ fontWeight: 700, color: "#e57368" }}>{r.val}</span>
                </div>
              ))}
            </div>

            {/* Tip box */}
            <div style={{
              background: "#fdf2f2",
              border: "1.5px solid #c0392b",
              borderRadius: 14,
              padding: 18,
            }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#c0392b", marginBottom: 10 }}>💡 نصيحة</div>
              <p style={{ fontSize: 13, color: "#7f1d1d", lineHeight: 1.7 }}>
                علامة النجاح هي <strong>{passScore} من 30</strong>. تدرب على جميع النماذج قبل التقدم للامتحان الرسمي.
              </p>
            </div>
          </aside>
        </div>
      </div>

      <style>{`
        .eml-card {
          background: #fff;
          border: 1.5px solid #e5e7eb;
          border-radius: 14px;
          padding: 22px 18px 18px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          cursor: pointer;
          transition: transform .22s, box-shadow .22s, border-color .22s, border-right-color .22s;
          position: relative;
          border-right: 4px solid transparent;
        }
        .eml-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 28px rgba(0,0,0,.08);
          border-right-color: #c0392b;
        }
        .eml-num-circle {
          width: 52px; height: 52px;
          background: #c0392b;
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: 20px; font-weight: 700; color: #fff;
          margin-bottom: 14px;
          flex-shrink: 0;
        }
        .eml-link {
          font-size: 13px; font-weight: 700;
          color: #9ca3af;
          transition: color .2s;
        }
        .eml-card:hover .eml-link { color: #c0392b; }
        @media (max-width: 768px) {
          .eml-layout { grid-template-columns: 1fr !important; }
          .eml-sidebar { display: none; }
        }
      `}</style>
    </div>
  );
}
