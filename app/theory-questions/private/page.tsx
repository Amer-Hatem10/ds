import React from "react";
import Link from "next/link";
import questionsData from "@/questions.json";
import { getNewExamList } from "@/app/lib/newQuestions";

export default function TheoryQuestionsPrivate() {
  const oldData = (questionsData as Record<string, { name: string; exams: { id: number; num: number; title: string; question_count: number }[] }>).private;
  const newExams = getNewExamList("private");

  const totalOld = oldData.exams.reduce((s, e) => s + e.question_count, 0);
  const totalNew = newExams.reduce((s, e) => s + e.question_count, 0);

  return (
    <div dir="rtl" style={{ background: "#f4f6f9", minHeight: "100vh", fontFamily: "Cairo, sans-serif" }}>

      {/* Banner */}
      <div style={{ background: "#1f2937", padding: "0 24px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <nav style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "#9ca3af", padding: "14px 0 0", flexWrap: "wrap" }}>
            <Link href="/" style={{ color: "#9ca3af", textDecoration: "none" }}>الرئيسية</Link>
            <span>›</span>
            <Link href="/theory-questions" style={{ color: "#9ca3af", textDecoration: "none" }}>أسئلة التؤوريا</Link>
            <span>›</span>
            <span style={{ color: "#e57368" }}>خصوصي</span>
          </nav>
          <div style={{ padding: "24px 0 32px" }}>
            <h1 style={{ fontSize: "clamp(22px,3.5vw,32px)", fontWeight: 700, color: "#fff", marginBottom: 16 }}>
              اسئلة امتحانات التؤوريا <span style={{ color: "#e57368" }}>خصوصي</span>
            </h1>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              {[
                { label: `${oldData.exams.length + newExams.length} نموذج` },
                { label: `${(totalOld + totalNew).toLocaleString()} سؤال` },
                { label: "40 دقيقة لكل امتحان" },
                { label: "علامة النجاح 25 من 30" },
              ].map((s) => (
                <div key={s.label} style={{
                  display: "flex", alignItems: "center", gap: 8,
                  background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.12)",
                  borderRadius: 10, padding: "8px 16px", fontSize: 13, fontWeight: 600, color: "#e2e8f0",
                }}>
                  {s.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 24px 60px" }}>

        {/* ── Old Questions Section ── */}
        <SectionHeader
          title="الأسئلة القديمة"
          subtitle={`${oldData.exams.length} نموذج · ${totalOld} سؤال`}
          tag="بنك الأسئلة الأصلي"
          tagColor="#2563eb"
        />
        <ExamGrid
          exams={oldData.exams}
          hrefBase="/theory-questions/private"
          typeName="خصوصي"
        />

        {/* ── New Questions Section ── */}
        {newExams.length > 0 && (
          <>
            <SectionHeader
              title="الأسئلة الجديدة"
              subtitle={`${newExams.length} نموذج · ${totalNew} سؤال`}
              tag="بنك الأسئلة الجديد"
              tagColor="#c0392b"
              style={{ marginTop: 52 }}
            />
            <ExamGrid
              exams={newExams}
              hrefBase="/theory-questions/new/private"
              typeName="خصوصي"
              accentColor="#c0392b"
            />
          </>
        )}
      </div>
    </div>
  );
}

/* ── shared sub-components ── */

function SectionHeader({ title, subtitle, tag, tagColor, style }: {
  title: string; subtitle: string; tag: string; tagColor: string; style?: React.CSSProperties;
}) {
  return (
    <div style={{ marginBottom: 24, ...style }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        <span style={{
          background: tagColor + "18", color: tagColor,
          border: `1px solid ${tagColor}40`,
          borderRadius: 100, fontSize: 11, fontWeight: 700, padding: "3px 12px",
        }}>{tag}</span>
      </div>
      <h2 style={{ fontSize: 20, fontWeight: 700, color: "#111827", marginTop: 8, marginBottom: 4 }}>{title}</h2>
      <p style={{ fontSize: 13, color: "#6b7280" }}>{subtitle}</p>
    </div>
  );
}

function ExamGrid({ exams, hrefBase, typeName, accentColor = "#2563eb" }: {
  exams: { id: number; num: number; question_count: number }[];
  hrefBase: string;
  typeName: string;
  accentColor?: string;
}) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(190px,1fr))", gap: 16 }}>
      {exams.map((exam) => (
        <Link key={exam.id} href={`${hrefBase}/${exam.num}`} style={{ textDecoration: "none" }}>
          <div className="ec-card">
            <div className="ec-stripe" style={{ background: accentColor }} />
            <div style={{ padding: "16px 16px 18px" }}>
              <div style={{
                width: 40, height: 40, borderRadius: 10,
                background: accentColor + "14", color: accentColor,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 16, fontWeight: 800, marginBottom: 12,
              }}>{exam.num}</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#111827", marginBottom: 4 }}>نموذج {exam.num}</div>
              <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 12 }}>امتحان تؤوريا {typeName}</div>
              <div style={{ fontSize: 11, color: "#9ca3af", marginBottom: 12 }}>{exam.question_count} سؤال — 40 دقيقة</div>
              <span style={{
                fontSize: 12, fontWeight: 700, color: accentColor,
                borderBottom: `1.5px solid ${accentColor}`,
              }}>اذهب الى الامتحان ←</span>
            </div>
          </div>
        </Link>
      ))}

      <style>{`
        .ec-card {
          background: #fff; border: 1.5px solid #e5e7eb;
          border-radius: 12px; overflow: hidden;
          transition: transform .2s, box-shadow .2s, border-color .2s;
          height: 100%;
        }
        .ec-card:hover { transform: translateY(-4px); box-shadow: 0 10px 28px rgba(0,0,0,.08); border-color: #c0392b; }
        .ec-stripe { height: 4px; width: 100%; }
      `}</style>
    </div>
  );
}

