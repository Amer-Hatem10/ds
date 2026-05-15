"use client";
import React, { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";

interface Option {
  id: string;
  text: string;
}

interface Question {
  index: number;
  text: string;
  image?: string;
  options: Option[];
  correct: number; // index into options array
}

interface Exam {
  id: number;
  num: number;
  title: string;
  question_count: number;
  questions: Question[];
}

interface ExamQuizProps {
  exam: Exam;
  typeName: string;
  typeSlug: string;
  passScore?: number;
}

type AnswerState = Record<number, number>; // questionIndex -> chosenOptionIndex

const MINUTES = 40;
const TOTAL_SECONDS = MINUTES * 60;

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export default function ExamQuiz({ exam, typeName, typeSlug, passScore = 25 }: ExamQuizProps) {
  const questions = exam.questions;
  const total = questions.length;

  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<AnswerState>({});
  const [autoAdvance, setAutoAdvance] = useState(false);
  const [finished, setFinished] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_SECONDS);
  const autoAdvanceRef = useRef(autoAdvance);
  autoAdvanceRef.current = autoAdvance;

  // Timer
  useEffect(() => {
    if (finished) return;
    const id = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(id);
          setFinished(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [finished]);

  const handleAnswer = useCallback(
    (optIdx: number) => {
      if (finished) return;
      setAnswers((prev) => ({ ...prev, [current]: optIdx }));
      if (autoAdvanceRef.current && current < total - 1) {
        setTimeout(() => setCurrent((c) => c + 1), 350);
      }
    },
    [current, finished, total]
  );

  const handleFinish = useCallback(() => setFinished(true), []);

  // Scores
  const correctCount = questions.filter((q, i) => answers[i] === q.correct).length;
  const wrongCount = Object.keys(answers).length - correctCount;
  const passed = correctCount >= passScore;
  const elapsed = TOTAL_SECONDS - secondsLeft;
  const elapsedMin = Math.floor(elapsed / 60);
  const elapsedSec = elapsed % 60;

  const timerMin = Math.floor(secondsLeft / 60);
  const timerSec = secondsLeft % 60;
  const timerRed = secondsLeft < 120;

  const q = questions[current];

  // Nav square state
  function squareState(i: number) {
    if (finished) {
      if (answers[i] === undefined) return "unanswered";
      return answers[i] === questions[i].correct ? "correct" : "wrong";
    }
    if (i === current) return "current";
    if (answers[i] !== undefined) return "answered";
    return "unanswered";
  }

  const squareColors: Record<string, { bg: string; color: string; border: string }> = {
    unanswered: { bg: "#f3f4f6", color: "#6b7280", border: "#e5e7eb" },
    current: { bg: "#c0392b", color: "#fff", border: "#c0392b" },
    answered: { bg: "#dcfce7", color: "#166534", border: "#86efac" },
    correct: { bg: "#dcfce7", color: "#166534", border: "#86efac" },
    wrong: { bg: "#fee2e2", color: "#991b1b", border: "#fca5a5" },
  };

  return (
    <div dir="rtl" style={{ background: "#f4f6f9", minHeight: "100vh", fontFamily: "Cairo, sans-serif" }}>
      {/* Title bar */}
      <div style={{
        background: "#c0392b", padding: "14px 24px", textAlign: "center",
      }}>
        <h1 style={{ fontSize: "clamp(16px,2.5vw,22px)", fontWeight: 700, color: "#fff" }}>
          {exam.title}
        </h1>
      </div>

      {/* Layout */}
      <div style={{
        maxWidth: 1100, margin: "0 auto",
        padding: "24px 16px 60px",
        display: "grid",
        gridTemplateColumns: "1fr 220px",
        gap: 24,
        alignItems: "start",
      }} className="eq-layout">

        {/* ── MAIN PANEL ── */}
        <div>
          {!finished ? (
            <div style={{
              background: "#fff",
              borderRadius: 14,
              border: "1.5px solid #e5e7eb",
              overflow: "hidden",
            }}>
              {/* Top bar */}
              <div style={{
                padding: "14px 20px",
                borderBottom: "1px solid #f3f4f6",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 16,
              }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: "#111827" }}>
                  السؤال {current + 1} من {total}
                </span>
                <div style={{
                  flex: 1, height: 6, background: "#f3f4f6",
                  borderRadius: 3, overflow: "hidden",
                }}>
                  <div style={{
                    width: `${((current + 1) / total) * 100}%`,
                    height: "100%",
                    background: "#c0392b",
                    borderRadius: 3,
                    transition: "width .3s",
                  }} />
                </div>
              </div>

              <div style={{ padding: "24px 24px 28px" }}>
                {/* Image */}
                {q.image && (
                  <div style={{ textAlign: "center", marginBottom: 20 }}>
                    <img
                      src={`/${q.image}`}
                      alt="إشارة مرور"
                      style={{
                        maxHeight: 110, maxWidth: "100%",
                        border: "1px solid #e5e7eb",
                        borderRadius: 8,
                        objectFit: "contain",
                      }}
                    />
                  </div>
                )}

                {/* Question text */}
                <p style={{
                  fontSize: 16, fontWeight: 700, color: "#111827",
                  lineHeight: 1.6, marginBottom: 20,
                }}>
                  {q.text}
                </p>

                {/* Options */}
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {q.options.map((opt, idx) => {
                    const chosen = answers[current] === idx;
                    const isCorrect = idx === q.correct;
                    let bg = "#fff", border = "#e5e7eb", circleColor = "#6b7280", circleBg = "#f3f4f6";
                    if (chosen && !finished) {
                      bg = "#fdf2f2"; border = "#c0392b";
                      circleColor = "#fff"; circleBg = "#c0392b";
                    }
                    if (finished) {
                      if (isCorrect) { bg = "#f0fdf4"; border = "#86efac"; circleColor = "#166534"; circleBg = "#dcfce7"; }
                      if (chosen && !isCorrect) { bg = "#fff1f2"; border = "#fca5a5"; circleColor = "#991b1b"; circleBg = "#fee2e2"; }
                    }
                    return (
                      <div
                        key={opt.id}
                        onClick={() => !finished && handleAnswer(idx)}
                        style={{
                          display: "flex", alignItems: "center", gap: 14,
                          padding: "13px 16px",
                          borderRadius: 10,
                          border: `1.5px solid ${border}`,
                          background: bg,
                          cursor: finished ? "default" : "pointer",
                          transition: "background .15s, border-color .15s",
                        }}
                      >
                        <div style={{
                          width: 30, height: 30, borderRadius: "50%",
                          background: circleBg, color: circleColor,
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontSize: 13, fontWeight: 700, flexShrink: 0,
                        }}>
                          {idx + 1}
                        </div>
                        <span style={{ fontSize: 14, color: "#1f2937", lineHeight: 1.5 }}>{opt.text}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Nav buttons */}
              <div style={{
                padding: "16px 24px",
                borderTop: "1px solid #f3f4f6",
                display: "flex",
                justifyContent: "space-between",
                gap: 12,
              }}>
                <button
                  onClick={() => setCurrent((c) => Math.max(0, c - 1))}
                  disabled={current === 0}
                  style={{
                    padding: "10px 24px", borderRadius: 9, border: "1.5px solid #e5e7eb",
                    background: "#fff", color: current === 0 ? "#d1d5db" : "#111827",
                    fontSize: 14, fontWeight: 700, cursor: current === 0 ? "default" : "pointer",
                    transition: "all .15s",
                  }}
                >
                  ← السابق
                </button>
                {current < total - 1 ? (
                  <button
                    onClick={() => setCurrent((c) => c + 1)}
                    style={{
                      padding: "10px 28px", borderRadius: 9, border: "none",
                      background: "#c0392b", color: "#fff",
                      fontSize: 14, fontWeight: 700, cursor: "pointer",
                    }}
                  >
                    التالي →
                  </button>
                ) : (
                  <button
                    onClick={handleFinish}
                    style={{
                      padding: "10px 28px", borderRadius: 9, border: "none",
                      background: "#111827", color: "#e57368",
                      fontSize: 14, fontWeight: 700, cursor: "pointer",
                    }}
                  >
                    إنهاء ✓
                  </button>
                )}
              </div>
            </div>
          ) : (
            /* ── RESULT CARD ── */
            <div style={{
              background: "#fff", borderRadius: 16,
              border: "1.5px solid #e5e7eb",
              padding: "48px 32px",
              textAlign: "center",
            }}>
              <h2 style={{ fontSize: 24, fontWeight: 700, color: "#111827", marginBottom: 28 }}>
                نتيجة الامتحان
              </h2>

              {/* Score circle */}
              <div style={{
                width: 120, height: 120, borderRadius: "50%",
                border: `6px solid ${passed ? "#c0392b" : "#f87171"}`,
                display: "flex", flexDirection: "column",
                alignItems: "center", justifyContent: "center",
                margin: "0 auto 20px",
              }}>
                <span style={{ fontSize: 28, fontWeight: 700, color: "#111827" }}>{correctCount}</span>
                <span style={{ fontSize: 14, color: "#6b7280" }}>من {total}</span>
              </div>

              {/* Pass / Fail */}
              <div style={{
                display: "inline-block",
                background: passed ? "#f0fdf4" : "#fff1f2",
                border: `1.5px solid ${passed ? "#86efac" : "#fca5a5"}`,
                color: passed ? "#166534" : "#991b1b",
                padding: "8px 28px", borderRadius: 100,
                fontSize: 18, fontWeight: 700, marginBottom: 28,
              }}>
                {passed ? "ناجح ✓" : "راسب ✗"}
              </div>

              {/* Stats */}
              <div style={{
                display: "flex", justifyContent: "center", gap: 16,
                flexWrap: "wrap", marginBottom: 32,
              }}>
                {[
                  { label: "إجابات صحيحة", val: correctCount, color: "#166534", bg: "#f0fdf4" },
                  { label: "إجابات خاطئة", val: wrongCount, color: "#991b1b", bg: "#fff1f2" },
                  { label: "الوقت المستغرق", val: `${pad(elapsedMin)}:${pad(elapsedSec)}`, color: "#111827", bg: "#f4f6f9" },
                ].map((s) => (
                  <div key={s.label} style={{
                    background: s.bg, borderRadius: 12, padding: "14px 22px", minWidth: 120,
                  }}>
                    <div style={{ fontSize: 22, fontWeight: 700, color: s.color }}>{s.val}</div>
                    <div style={{ fontSize: 12, color: "#6b7280", marginTop: 4 }}>{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Buttons */}
              <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
                <button
                  onClick={() => {
                    setAnswers({});
                    setCurrent(0);
                    setSecondsLeft(TOTAL_SECONDS);
                    setFinished(false);
                  }}
                  style={{
                    padding: "12px 32px", borderRadius: 10, border: "none",
                    background: "#c0392b", color: "#fff",
                    fontSize: 15, fontWeight: 700, cursor: "pointer",
                  }}
                >
                  إعادة الامتحان
                </button>
                <Link href={`/theory-questions/${typeSlug}`} style={{
                  padding: "12px 32px", borderRadius: 10,
                  border: "1.5px solid #e5e7eb",
                  background: "#fff", color: "#111827",
                  fontSize: 15, fontWeight: 700,
                  textDecoration: "none",
                  display: "inline-block",
                }}>
                  نموذج آخر
                </Link>
              </div>

              {/* Review toggle */}
              <div style={{ marginTop: 32, borderTop: "1px solid #f3f4f6", paddingTop: 24 }}>
                <p style={{ fontSize: 13, color: "#6b7280", marginBottom: 12 }}>
                  انقر على أرقام الأسئلة في الشريط الجانبي لمراجعة إجاباتك
                </p>
              </div>
            </div>
          )}
        </div>

        {/* ── SIDEBAR ── */}
        <aside>
          {/* Timer */}
          <div style={{
            background: "#fff", border: "1.5px solid #e5e7eb",
            borderRadius: 14, padding: "18px 16px", marginBottom: 16, textAlign: "center",
          }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: "#6b7280", marginBottom: 10, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
              <span>🕐</span> الوقت المتبقي
            </div>
            <div style={{
              fontSize: 32, fontWeight: 700, fontVariantNumeric: "tabular-nums",
              color: timerRed ? "#dc2626" : "#111827",
              letterSpacing: 2,
            }}>
              {pad(timerMin)} : {pad(timerSec)}
            </div>
          </div>

          {/* Auto-advance */}
          <div style={{
            background: "#fff", border: "1.5px solid #e5e7eb",
            borderRadius: 14, padding: "14px 16px", marginBottom: 16,
          }}>
            <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", fontSize: 14, fontWeight: 600, color: "#111827" }}>
              <input
                type="checkbox"
                checked={autoAdvance}
                onChange={(e) => setAutoAdvance(e.target.checked)}
                style={{ width: 16, height: 16, accentColor: "#c0392b" }}
              />
              الانتقال التلقائي
            </label>
          </div>

          {/* Question grid */}
          <div style={{
            background: "#fff", border: "1.5px solid #e5e7eb",
            borderRadius: 14, padding: "16px",
          }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: "#6b7280", marginBottom: 12 }}>الأسئلة</div>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(5,1fr)",
              gap: 6,
            }}>
              {questions.map((_, i) => {
                const state = squareState(i);
                const sc = squareColors[state];
                return (
                  <button
                    key={i}
                    onClick={() => { if (finished || true) setCurrent(i); }}
                    style={{
                      width: "100%", aspectRatio: "1",
                      background: sc.bg, color: sc.color,
                      border: `1.5px solid ${sc.border}`,
                      borderRadius: 6,
                      fontSize: 12, fontWeight: 700,
                      cursor: "pointer",
                      transition: "all .15s",
                    }}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>

            {/* Legend */}
            <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 5 }}>
              {[
                { color: "#f3f4f6", border: "#e5e7eb", label: "لم يُجَب" },
                { color: "#c0392b", border: "#c0392b", label: "الحالي" },
                { color: "#dcfce7", border: "#86efac", label: "تمت الإجابة" },
              ].map((l) => (
                <div key={l.label} style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 11, color: "#6b7280" }}>
                  <div style={{ width: 12, height: 12, borderRadius: 3, background: l.color, border: `1px solid ${l.border}` }} />
                  {l.label}
                </div>
              ))}
            </div>

            {/* Finish button */}
            {!finished && (
              <button
                onClick={handleFinish}
                style={{
                  marginTop: 16, width: "100%",
                  padding: "11px", borderRadius: 9, border: "none",
                  background: "#111827", color: "#e57368",
                  fontSize: 14, fontWeight: 700, cursor: "pointer",
                  transition: "background .2s",
                }}
              >
                إنهاء الامتحان
              </button>
            )}
          </div>
        </aside>
      </div>

      <style>{`
        @media (max-width: 700px) {
          .eq-layout { grid-template-columns: 1fr !important; }
          .eq-layout aside { order: -1; }
        }
      `}</style>
    </div>
  );
}
