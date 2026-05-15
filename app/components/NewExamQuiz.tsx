"use client";
import React, { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";

interface NewQuestion {
  index: number;
  type: "text" | "image";
  text: string;
  signals: string[];
  image: string | null;
  audio: string | null;
  options: string[];
  opt_images: (string | null)[];
  opt_audio: (string | null)[];
  correct: number;
}

interface NewExam {
  id: number;
  num: number;
  title: string;
  question_count: number;
  questions: NewQuestion[];
}

interface NewExamQuizProps {
  exam: NewExam;
  typeName: string;
  typeSlug: string;
  passScore?: number;
}

type AnswerState = Record<number, number>;

const MINUTES = 40;
const TOTAL_SECONDS = MINUTES * 60;

function pad(n: number) {
  return String(n).padStart(2, "0");
}

/** Renders text that may contain [إشارة:key] tokens as inline signal images */
function renderSignalText(text: string): React.ReactNode {
  const parts = text.split(/(\[إشارة:[^\]]+\])/g);
  return (
    <>
      {parts.map((part, i) => {
        const match = part.match(/^\[إشارة:([^\]]+)\]$/);
        if (match) {
          const key = match[1];
          return (
            <img
              key={i}
              src={`/images/sig_${key}.png`}
              alt={`إشارة ${key}`}
              style={{ height: 36, verticalAlign: "middle", margin: "0 4px", display: "inline" }}
            />
          );
        }
        return <React.Fragment key={i}>{part}</React.Fragment>;
      })}
    </>
  );
}

function formatDuration(seconds: number): string {
  if (!isFinite(seconds) || seconds <= 0) return "";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${pad(m)}:${pad(s)}`;
}

function AudioPlayer({ src, label }: { src: string; label?: string }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [duration, setDuration] = useState<number>(0);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [muted, setMuted] = useState(false);

  const toggle = () => {
    const el = audioRef.current;
    if (!el) return;
    if (playing) { el.pause(); setPlaying(false); }
    else { el.play(); setPlaying(true); }
  };

  const toggleMute = () => {
    const el = audioRef.current;
    if (!el) return;
    el.muted = !muted;
    setMuted(!muted);
  };

  const seek = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = audioRef.current;
    if (!el || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    el.currentTime = Math.max(0, Math.min(ratio * duration, duration));
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        background: "#f1f5f9",
        border: "1.5px solid #e2e8f0",
        borderRadius: 50,
        padding: "7px 16px 7px 10px",
        minWidth: 240,
        maxWidth: "100%",
        boxShadow: "0 1px 4px rgba(0,0,0,.06)",
        direction: "ltr",
      }}
    >
      <audio
        ref={audioRef}
        src={`/${src}`}
        onEnded={() => { setPlaying(false); setCurrentTime(0); }}
        onLoadedMetadata={(e) => setDuration((e.target as HTMLAudioElement).duration)}
        onTimeUpdate={(e) => setCurrentTime((e.target as HTMLAudioElement).currentTime)}
        preload="metadata"
      />

      {/* Play / Pause */}
      <button
        onClick={toggle}
        title={playing ? "إيقاف" : (label || "تشغيل")}
        style={{
          width: 34,
          height: 34,
          borderRadius: "50%",
          border: "none",
          background: "#1f2937",
          color: "#fff",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 14,
          flexShrink: 0,
          transition: "background .15s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.background = "#c0392b")}
        onMouseLeave={(e) => (e.currentTarget.style.background = playing ? "#c0392b" : "#1f2937")}
      >
        {playing ? (
          // Pause icon
          <svg width="12" height="14" viewBox="0 0 12 14" fill="white">
            <rect x="0" y="0" width="4" height="14" rx="1.5"/>
            <rect x="8" y="0" width="4" height="14" rx="1.5"/>
          </svg>
        ) : (
          // Play icon
          <svg width="12" height="14" viewBox="0 0 12 14" fill="white">
            <path d="M1 1 L11 7 L1 13 Z"/>
          </svg>
        )}
      </button>

      {/* Time: current */}
      <span style={{ fontSize: 12, fontWeight: 600, color: "#374151", fontVariantNumeric: "tabular-nums", flexShrink: 0, minWidth: 32 }}>
        {formatDuration(currentTime) || "0:00"}
      </span>

      {/* Progress bar */}
      <div
        onClick={seek}
        style={{
          flex: 1,
          height: 4,
          background: "#cbd5e1",
          borderRadius: 2,
          cursor: "pointer",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${progress}%`,
            height: "100%",
            background: "#1f2937",
            borderRadius: 2,
            transition: playing ? "none" : "width .1s",
          }}
        />
      </div>

      {/* Time: total */}
      <span style={{ fontSize: 12, fontWeight: 600, color: "#374151", fontVariantNumeric: "tabular-nums", flexShrink: 0, minWidth: 32 }}>
        {formatDuration(duration) || "0:00"}
      </span>

      {/* Mute */}
      <button
        onClick={toggleMute}
        title={muted ? "رفع الصوت" : "كتم الصوت"}
        style={{
          width: 28,
          height: 28,
          borderRadius: "50%",
          border: "none",
          background: "transparent",
          color: "#6b7280",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 16,
          flexShrink: 0,
          padding: 0,
        }}
      >
        {muted ? (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
            <line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>
          </svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
          </svg>
        )}
      </button>
    </div>
  );
}

export default function NewExamQuiz({
  exam,
  typeName,
  typeSlug,
  passScore = 25,
}: NewExamQuizProps) {
  const questions = exam.questions;
  const total = questions.length;

  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<AnswerState>({});
  const [checkedQuestions, setCheckedQuestions] = useState<Set<number>>(new Set());
  const [autoAdvance, setAutoAdvance] = useState(false);
  const [finished, setFinished] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_SECONDS);
  const autoAdvanceRef = useRef(autoAdvance);
  autoAdvanceRef.current = autoAdvance;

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
      // Reset check state when answer changes
      setCheckedQuestions((prev) => { const s = new Set(prev); s.delete(current); return s; });
      setAnswers((prev) => ({ ...prev, [current]: optIdx }));
      if (autoAdvanceRef.current && current < total - 1) {
        setTimeout(() => setCurrent((c) => c + 1), 350);
      }
    },
    [current, finished, total]
  );

  const handleCheck = useCallback(() => {
    setCheckedQuestions((prev) => new Set(prev).add(current));
  }, [current]);

  const handleFinish = useCallback(() => setFinished(true), []);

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
      <div style={{ background: "#c0392b", padding: "14px 24px", textAlign: "center" }}>
        <h1 style={{ fontSize: "clamp(16px,2.5vw,22px)", fontWeight: 700, color: "#fff" }}>
          {exam.title}
        </h1>
      </div>

      {/* Layout */}
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "24px 16px 60px",
          display: "grid",
          gridTemplateColumns: "1fr 220px",
          gap: 24,
          alignItems: "start",
        }}
        className="eq-layout"
      >
        {/* ── MAIN PANEL ── */}
        <div>
          {!finished ? (
            <div
              style={{
                background: "#fff",
                borderRadius: 14,
                border: "1.5px solid #e5e7eb",
                overflow: "hidden",
              }}
            >
              {/* Top bar */}
              <div
                style={{
                  padding: "14px 20px",
                  borderBottom: "1px solid #f3f4f6",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 16,
                }}
              >
                <span style={{ fontSize: 14, fontWeight: 700, color: "#111827" }}>
                  السؤال {current + 1} من {total}
                </span>
                <div
                  style={{
                    flex: 1,
                    height: 6,
                    background: "#f3f4f6",
                    borderRadius: 3,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${((current + 1) / total) * 100}%`,
                      height: "100%",
                      background: "#c0392b",
                      borderRadius: 3,
                      transition: "width .3s",
                    }}
                  />
                </div>
              </div>

              <div style={{ padding: "24px 24px 28px" }}>
                {/* Question image */}
                {q.image && (
                  <div style={{ textAlign: "center", marginBottom: 16 }}>
                    <img
                      src={`/${q.image}`}
                      alt="صورة السؤال"
                      style={{
                        maxHeight: 140,
                        maxWidth: "100%",
                        border: "1px solid #e5e7eb",
                        borderRadius: 8,
                        objectFit: "contain",
                      }}
                    />
                  </div>
                )}

                {/* Question audio */}
                {q.audio && (
                  <div style={{ marginBottom: 14 }}>
                    <AudioPlayer src={q.audio} label="استمع للسؤال" />
                  </div>
                )}

                {/* Question text */}
                <p
                  style={{
                    fontSize: 16,
                    fontWeight: 700,
                    color: "#111827",
                    lineHeight: 1.7,
                    marginBottom: 20,
                  }}
                >
                  {renderSignalText(q.text)}
                </p>

                {/* Options */}
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {q.options.map((optText, idx) => {
                    const chosen = answers[current] === idx;
                    const isCorrect = idx === q.correct;
                    const isChecked = checkedQuestions.has(current);
                    let bg = "#fff",
                      border = "#e5e7eb",
                      circleColor = "#6b7280",
                      circleBg = "#f3f4f6";
                    if (chosen && !finished && !isChecked) {
                      bg = "#fdf2f2";
                      border = "#c0392b";
                      circleColor = "#fff";
                      circleBg = "#c0392b";
                    }
                    if (finished || isChecked) {
                      if (isCorrect) {
                        bg = "#f0fdf4";
                        border = "#86efac";
                        circleColor = "#166534";
                        circleBg = "#dcfce7";
                      }
                      if (chosen && !isCorrect) {
                        bg = "#fff1f2";
                        border = "#fca5a5";
                        circleColor = "#991b1b";
                        circleBg = "#fee2e2";
                      }
                    }
                    const optImage = q.opt_images?.[idx];
                    const optAudio = q.opt_audio?.[idx];
                    return (
                      <div
                        key={idx}
                        onClick={() => !finished && handleAnswer(idx)}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 14,
                          padding: "13px 16px",
                          borderRadius: 10,
                          border: `1.5px solid ${border}`,
                          background: bg,
                          cursor: finished ? "default" : "pointer",
                          transition: "background .15s, border-color .15s",
                        }}
                      >
                        <div
                          style={{
                            width: 30,
                            height: 30,
                            borderRadius: "50%",
                            background: circleBg,
                            color: circleColor,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: 13,
                            fontWeight: 700,
                            flexShrink: 0,
                          }}
                        >
                          {idx + 1}
                        </div>
                        <div style={{ flex: 1 }}>
                          {optImage && (
                            <img
                              src={`/${optImage}`}
                              alt={`خيار ${idx + 1}`}
                              style={{
                                height: 50,
                                maxWidth: "100%",
                                objectFit: "contain",
                                display: "block",
                                marginBottom: optText ? 6 : 0,
                              }}
                            />
                          )}
                          {optText && (
                            <span style={{ fontSize: 14, color: "#1f2937", lineHeight: 1.5 }}>
                              {renderSignalText(optText)}
                            </span>
                          )}
                          {optAudio && (
                            <div style={{ marginTop: 6 }}>
                              <AudioPlayer
                                src={optAudio}
                                label={`استمع للخيار ${idx + 1}`}
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Nav buttons */}
              <div
                style={{
                  padding: "16px 24px",
                  borderTop: "1px solid #f3f4f6",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 12,
                  flexWrap: "wrap",
                }}
              >
                <button
                  onClick={() => setCurrent((c) => Math.max(0, c - 1))}
                  disabled={current === 0}
                  style={{
                    padding: "10px 24px",
                    borderRadius: 9,
                    border: "1.5px solid #e5e7eb",
                    background: "#fff",
                    color: current === 0 ? "#d1d5db" : "#111827",
                    fontSize: 14,
                    fontWeight: 700,
                    cursor: current === 0 ? "default" : "pointer",
                  }}
                >
                   → السابق
                </button>

                {/* Check answer button */}
                {answers[current] !== undefined && !checkedQuestions.has(current) && (
                  <button
                    onClick={handleCheck}
                    style={{
                      padding: "10px 22px",
                      borderRadius: 9,
                      border: "1.5px solid #2563eb",
                      background: "#eff6ff",
                      color: "#1d4ed8",
                      fontSize: 14,
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    تحقق من الإجابة ◎
                  </button>
                )}

                {/* Result badge after check */}
                {checkedQuestions.has(current) && answers[current] !== undefined && (
                  <div
                    style={{
                      padding: "8px 18px",
                      borderRadius: 9,
                      fontSize: 14,
                      fontWeight: 700,
                      background: answers[current] === q.correct ? "#dcfce7" : "#fee2e2",
                      color: answers[current] === q.correct ? "#166534" : "#991b1b",
                      border: `1.5px solid ${answers[current] === q.correct ? "#86efac" : "#fca5a5"}`,
                    }}
                  >
                    {answers[current] === q.correct ? "إجابة صحيحة ✓" : "إجابة خاطئة ✗"}
                  </div>
                )}

                {current < total - 1 ? (
                  <button
                    onClick={() => setCurrent((c) => c + 1)}
                    style={{
                      padding: "10px 28px",
                      borderRadius: 9,
                      border: "none",
                      background: "#c0392b",
                      color: "#fff",
                      fontSize: 14,
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                التالي  ← 
                  </button>
                ) : (
                  <button
                    onClick={handleFinish}
                    style={{
                      padding: "10px 28px",
                      borderRadius: 9,
                      border: "none",
                      background: "#111827",
                      color: "#e57368",
                      fontSize: 14,
                      fontWeight: 700,
                      cursor: "pointer",
                    }}
                  >
                    إنهاء ✓
                  </button>
                )}
              </div>
            </div>
          ) : (
            /* ── RESULT CARD ── */
            <div
              style={{
                background: "#fff",
                borderRadius: 16,
                border: "1.5px solid #e5e7eb",
                padding: "48px 32px",
                textAlign: "center",
              }}
            >
              <h2
                style={{ fontSize: 24, fontWeight: 700, color: "#111827", marginBottom: 28 }}
              >
                نتيجة الامتحان
              </h2>

              <div
                style={{
                  width: 120,
                  height: 120,
                  borderRadius: "50%",
                  border: `6px solid ${passed ? "#c0392b" : "#f87171"}`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 32px",
                }}
              >
                <span style={{ fontSize: 34, fontWeight: 700, color: passed ? "#c0392b" : "#ef4444" }}>
                  {correctCount}
                </span>
                <span style={{ fontSize: 13, color: "#6b7280" }}>من {total}</span>
              </div>

              <div
                style={{
                  display: "inline-block",
                  padding: "10px 28px",
                  borderRadius: 100,
                  background: passed ? "#dcfce7" : "#fee2e2",
                  color: passed ? "#166534" : "#991b1b",
                  fontSize: 16,
                  fontWeight: 700,
                  marginBottom: 32,
                }}
              >
                {passed ? "ناجح ✓" : "راسب ✗"}
              </div>

              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  gap: 20,
                  flexWrap: "wrap",
                  marginBottom: 36,
                }}
              >
                {[
                  { label: "إجابات صحيحة", val: correctCount, color: "#166534" },
                  { label: "إجابات خاطئة", val: wrongCount, color: "#991b1b" },
                  { label: "بدون إجابة", val: total - Object.keys(answers).length, color: "#6b7280" },
                  { label: "الوقت المستغرق", val: `${elapsedMin}:${pad(elapsedSec)}`, color: "#1f2937" },
                ].map((s) => (
                  <div
                    key={s.label}
                    style={{
                      background: "#f9fafb",
                      border: "1px solid #e5e7eb",
                      borderRadius: 12,
                      padding: "16px 24px",
                      minWidth: 120,
                    }}
                  >
                    <div
                      style={{ fontSize: 22, fontWeight: 700, color: s.color, marginBottom: 4 }}
                    >
                      {s.val}
                    </div>
                    <div style={{ fontSize: 12, color: "#6b7280" }}>{s.label}</div>
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
                <button
                  onClick={() => {
                    setAnswers({});
                    setCurrent(0);
                    setCheckedQuestions(new Set());
                    setFinished(false);
                    setSecondsLeft(TOTAL_SECONDS);
                  }}
                  style={{
                    padding: "12px 28px",
                    borderRadius: 10,
                    border: "none",
                    background: "#c0392b",
                    color: "#fff",
                    fontSize: 15,
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  إعادة الامتحان
                </button>
                <Link
                  href={`/theory-questions/new/${typeSlug}`}
                  style={{
                    padding: "12px 28px",
                    borderRadius: 10,
                    border: "1.5px solid #e5e7eb",
                    background: "#fff",
                    color: "#111827",
                    fontSize: 15,
                    fontWeight: 700,
                    textDecoration: "none",
                    display: "inline-block",
                  }}
                >
                  نماذج أخرى
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* ── SIDEBAR ── */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Timer */}
          <div
            style={{
              background: "#fff",
              borderRadius: 14,
              border: "1.5px solid #e5e7eb",
              padding: "20px 16px",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 8 }}>الوقت المتبقي</div>
            <div
              style={{
                fontSize: 32,
                fontWeight: 700,
                color: timerRed ? "#c0392b" : "#111827",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {pad(timerMin)}:{pad(timerSec)}
            </div>
            {!finished && (
              <div style={{ marginTop: 12 }}>
                <label
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                    fontSize: 13,
                    color: "#374151",
                    cursor: "pointer",
                  }}
                >
                  <input
                    type="checkbox"
                    checked={autoAdvance}
                    onChange={(e) => setAutoAdvance(e.target.checked)}
                  />
                  انتقال تلقائي
                </label>
              </div>
            )}
            {!finished && (
              <button
                onClick={handleFinish}
                style={{
                  marginTop: 14,
                  width: "100%",
                  padding: "10px",
                  borderRadius: 9,
                  border: "none",
                  background: "#111827",
                  color: "#e57368",
                  fontSize: 13,
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                إنهاء الامتحان
              </button>
            )}
          </div>

          {/* Question navigator */}
          <div
            style={{
              background: "#fff",
              borderRadius: 14,
              border: "1.5px solid #e5e7eb",
              padding: "16px",
            }}
          >
            <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 12, fontWeight: 600 }}>
              التنقل بين الأسئلة
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(5, 1fr)",
                gap: 5,
              }}
            >
              {questions.map((_, i) => {
                const s = squareState(i);
                const c = squareColors[s];
                return (
                  <button
                    key={i}
                    onClick={() => !finished && setCurrent(i)}
                    style={{
                      padding: "6px 2px",
                      borderRadius: 6,
                      border: `1.5px solid ${c.border}`,
                      background: c.bg,
                      color: c.color,
                      fontSize: 11,
                      fontWeight: 700,
                      cursor: finished ? "default" : "pointer",
                    }}
                  >
                    {i + 1}
                  </button>
                );
              })}
            </div>

            {finished && (
              <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 6 }}>
                {[
                  { label: "صحيح", color: squareColors.correct },
                  { label: "خاطئ", color: squareColors.wrong },
                  { label: "بدون إجابة", color: squareColors.unanswered },
                ].map((l) => (
                  <div
                    key={l.label}
                    style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11 }}
                  >
                    <div
                      style={{
                        width: 14,
                        height: 14,
                        borderRadius: 3,
                        background: l.color.bg,
                        border: `1px solid ${l.color.border}`,
                      }}
                    />
                    <span style={{ color: "#6b7280" }}>{l.label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 700px) {
          .eq-layout { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
