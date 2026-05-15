import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getNewExamList, NEW_EXAM_TYPES } from "@/app/lib/newQuestions";

type Params = { slug: string };

export default async function NewExamTypeListingPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const typeEntry = NEW_EXAM_TYPES.find((t) => t.slug === slug);
  if (!typeEntry) notFound();

  const exams = getNewExamList(slug);
  if (exams.length === 0) notFound();

  const total = exams.reduce((s, e) => s + e.question_count, 0);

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
            <span style={{ color: "#e57368" }}>{typeEntry.name}</span>
          </nav>
          <div style={{ padding: "24px 0 32px" }}>
            <h1 style={{ fontSize: "clamp(22px,3.5vw,32px)", fontWeight: 700, color: "#fff", marginBottom: 16 }}>
              اسئلة امتحانات التؤوريا <span style={{ color: "#e57368" }}>{typeEntry.name}</span>
            </h1>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              {[
                { label: `${exams.length} نموذج` },
                { label: `${total.toLocaleString()} سؤال` },
                { label: "40 دقيقة لكل امتحان" },
                { label: "علامة النجاح 25 من 30" },
              ].map((s) => (
                <div key={s.label} style={{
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

      {/* Grid */}
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 24px 60px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(190px,1fr))", gap: 16 }}>
          {exams.map((exam) => (
            <Link key={exam.id} href={`/theory-questions/new/${slug}/${exam.num}`} style={{ textDecoration: "none" }}>
              <div className="ec-card">
                <div className="ec-stripe" />
                <div style={{ padding: "16px 16px 18px" }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 10,
                    background: "rgba(192,57,43,.1)", color: "#c0392b",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 16, fontWeight: 800, marginBottom: 12,
                  }}>{exam.num}</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#111827", marginBottom: 4 }}>نموذج {exam.num}</div>
                  <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 12 }}>امتحان تؤوريا {typeEntry.name}</div>
                  <div style={{ fontSize: 11, color: "#9ca3af", marginBottom: 12 }}>{exam.question_count} سؤال — 40 دقيقة</div>
                  <span style={{ fontSize: 12, fontWeight: 700, color: "#c0392b", borderBottom: "1.5px solid #c0392b" }}>اذهب الى الامتحان ←</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <style>{`
        .ec-card { background: #fff; border: 1.5px solid #e5e7eb; border-radius: 12px; overflow: hidden; transition: transform .2s, box-shadow .2s, border-color .2s; height: 100%; }
        .ec-card:hover { transform: translateY(-4px); box-shadow: 0 10px 28px rgba(0,0,0,.08); border-color: #c0392b; }
        .ec-stripe { height: 4px; width: 100%; background: #c0392b; }
      `}</style>
    </div>
  );
}

export function generateStaticParams() {
  const seen = new Set<string>();
  return NEW_EXAM_TYPES.filter((t) => {
    if (seen.has(t.slug)) return false;
    seen.add(t.slug);
    return true;
  }).map((t) => ({ slug: t.slug }));
}

