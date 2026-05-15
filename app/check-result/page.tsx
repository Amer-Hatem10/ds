"use client";

import React, { useState } from "react";
import { Search, FileText, CheckCircle, XCircle, AlertCircle } from "lucide-react";

export default function CheckResult() {
  const [idNumber, setIdNumber] = useState("");
  const [result, setResult] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [examType, setExamType] = useState<"theoretical" | "practical">("theoretical");

  const handleCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!idNumber.trim()) return;
    setIsLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch("/api/exam", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ examType, examId: idNumber }),
      });
      const data = await res.json();

      if (data.success && data.data) {
        if (examType === "theoretical") {
          setResult({
            type: "theoretical",
            status: data.data.result === "Pass" ? "passed" : "failed",
            score: data.data.correctAnswers,
            examDate: data.data.examDate,
            licenseType: data.data.level,
            citizenName: data.data.citizenName,
            questionsToPass: data.data.questionsToPass,
            message: data.data.result === "Pass" ? "مبارك! لقد نجحت في الامتحان النظري" : "للأسف، لم تنجح في الامتحان النظري",
          });
        } else {
          setResult({
            type: "practical",
            status: data.data.rawResult === "ناجح" ? "passed" : "failed",
            examDate: data.data.examDate,
            examLevel: data.data.examLevel,
            siteName: data.data.siteName,
            citizenName: data.data.studentName,
            message: data.data.rawResult === "ناجح" ? "مبارك! لقد نجحت في الامتحان العملي" : "للأسف، لم تنجح في الامتحان العملي",
          });
        }
      } else {
        setError(data.error || "لم يتم العثور على نتيجة. تأكد من رقم الهوية.");
      }
    } catch {
      setError("حدث خطأ أثناء البحث. الرجاء المحاولة مرة أخرى.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="page-hero">
        <div className="page-hero-inner" dir="rtl">
          <div className="page-hero-label">🏆 النتائج</div>
          <h1 className="page-hero-title">اعرف نتيجتك</h1>
          <p className="page-hero-desc">أدخل رقم هويتك لعرض نتيجة الامتحان النظري أو العملي</p>
        </div>
      </div>

      <div className="page-content" dir="rtl" style={{maxWidth:"760px"}}>
        <div className="result-form-card">
          <form onSubmit={handleCheck}>
            <div className="form-group">
              <label className="form-label">نوع الامتحان</label>
              <div className="exam-type-tabs">
                {(["theoretical", "practical"] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setExamType(type)}
                    className={`license-tab${examType === type ? " active" : ""}`}
                    style={{justifyContent:"center"}}
                  >
                    {type === "theoretical" ? "📝 النظري" : "🚗 العملي"}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="idNumber" className="form-label">رقم الهوية</label>
              <input
                id="idNumber"
                type="text"
                value={idNumber}
                onChange={e => setIdNumber(e.target.value)}
                className="form-input"
                placeholder="أدخل رقم الهوية هنا"
                autoComplete="off"
              />
            </div>

            <button type="submit" disabled={isLoading || !idNumber.trim()} className="btn-search">
              {isLoading ? (
                <><div className="spinner" /> جاري البحث...</>
              ) : (
                <><Search size={18} /> تحقق من النتيجة</>
              )}
            </button>
          </form>

          {error && (
            <div className="error-box">
              <AlertCircle size={18} style={{flexShrink:0}} />
              <span>{error}</span>
            </div>
          )}
        </div>

        {result && (
          <div className="result-card">
            <div className={result.status === "passed" ? "result-header-pass" : "result-header-fail"}>
              <div className="result-header-title">
                {result.status === "passed" ? <CheckCircle size={22} /> : <XCircle size={22} />}
                {result.message}
              </div>
            </div>
            <div className="result-body">
              <div className="result-grid">
                <div className="result-item">
                  <div className="result-item-label">اسم المواطن</div>
                  <div className="result-item-value">{result.citizenName}</div>
                </div>

                {result.type === "theoretical" ? (
                  <>
                    <div className="result-item">
                      <div className="result-item-label">نوع الرخصة</div>
                      <div className="result-item-value">{result.licenseType}</div>
                    </div>
                    <div className="result-item">
                      <div className="result-item-label">الإجابات الصحيحة</div>
                      <div className="result-item-value">{result.score} من {result.questionsToPass}</div>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="result-item">
                      <div className="result-item-label">مستوى الامتحان</div>
                      <div className="result-item-value">{result.examLevel}</div>
                    </div>
                    <div className="result-item">
                      <div className="result-item-label">موقع الامتحان</div>
                      <div className="result-item-value">{result.siteName}</div>
                    </div>
                  </>
                )}

                <div className="result-item">
                  <div className="result-item-label">تاريخ الامتحان</div>
                  <div className="result-item-value">
                    {new Date(result.examDate).toLocaleDateString("ar-EG", { year:"numeric", month:"long", day:"numeric" })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
