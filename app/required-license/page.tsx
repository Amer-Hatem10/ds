"use client";

import React, { useState, useEffect, Suspense } from "react";
import { FileText, Clock, CheckCircle } from "lucide-react";
import { useSearchParams } from "next/navigation";

const licenseDetails = {
  private: {
    title: "الخصوصي",
    emoji: "🚗",
    visionTest: "من داخل محافظة رام الله والبيرة: جميع أيام الأسبوع ما عدا الجمعة والسبت",
    documents: [
      "صورتين شخصيتين",
      "صورة عن الهوية",
      "العمر 17 سنة فما فوق، ويتقدم للامتحان النظري والعملي ولكن لا يستلم الرخصة قبل سن 17.5",
    ],
  },
  transport: {
    title: "الشحن",
    emoji: "🚚",
    visionTest: "من داخل محافظة رام الله والبيرة: جميع أيام الأسبوع ما عدا الجمعة والسبت",
    documents: [
      "أربع صور شخصية",
      "صورة عن الهوية",
      "العمر 17.5 فما فوق، يتقدم للامتحان النظري والعملي ولكن لا يستلم الرخصة قبل سن 18",
    ],
  },
  public: {
    title: "العمومي",
    emoji: "🚌",
    visionTest: "من داخل محافظة رام الله والبيرة: جميع أيام الأسبوع ما عدا الجمعة والسبت",
    documents: [
      "أربع صور شخصية",
      "صورة عن الهوية",
      "صورة عن الرخصة",
      "شهادة مدرسية مصدقة على ألا تقل عن 8 سنوات دراسة",
      "حسن سلوك",
      "العمر لا يقل عن 21 سنة",
      "الرخصة لا تقل عن سنتين",
    ],
  },
};

function RequiredLicenseContent() {
  const searchParams = useSearchParams();
  const [selected, setSelected] = useState<"private" | "transport" | "public">("private");

  useEffect(() => {
    const t = searchParams.get("type");
    if (t && ["private", "transport", "public"].includes(t)) {
      setSelected(t as any);
    }
  }, [searchParams]);

  const det = licenseDetails[selected];

  return (
    <>
      <div className="page-hero">
        <div className="page-hero-inner" dir="rtl">
          <div className="page-hero-label">📋 المتطلبات</div>
          <h1 className="page-hero-title">الرخصة المطلوبة</h1>
          <p className="page-hero-desc">اختر نوع الرخصة لعرض الوثائق المطلوبة والمواعيد</p>
        </div>
      </div>

      <div className="page-content" dir="rtl">
        <div className="license-tabs">
          {(["private", "transport", "public"] as const).map((type) => (
            <button
              key={type}
              onClick={() => setSelected(type)}
              className={`license-tab${selected === type ? " active" : ""}`}
            >
              {licenseDetails[type].emoji} {licenseDetails[type].title}
            </button>
          ))}
        </div>

        <div className="info-card">
          <div className="info-card-header">
            <FileText size={22} color="#fff" />
            <h2>{det.emoji} رخصة {det.title}</h2>
          </div>
          <div className="info-card-body">
            <div className="info-section">
              <div className="info-section-title">
                <Clock size={18} /> مواعيد فحص النظر
              </div>
              <p style={{fontSize:"14.5px", color:"#333", lineHeight:"1.6"}}>{det.visionTest}</p>
            </div>

            <div className="info-section">
              <div className="info-section-title">
                <CheckCircle size={18} /> الوثائق المطلوبة
              </div>
              {det.documents.map((doc, i) => (
                <div key={i} className="info-item">
                  <CheckCircle size={16} className="info-item-icon" />
                  <span>{doc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default function RequiredLicense() {
  return (
    <Suspense>
      <RequiredLicenseContent />
    </Suspense>
  );
}
