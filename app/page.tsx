"use client";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, ArrowLeft, BookOpen, Award, Phone, CheckCircle, Users, Clock, Star } from "lucide-react";

const slides = [
  {
    badge: "مدرسة النخبة للسياقة",
    text1: "في كل كيلومتر، فرصة",
    text2: "للتعلم والتطور",
    sub: "تعلم حتى الاحتراف مع أفضل المدربين المعتمدين",
    cta: "ابدأ الآن",
    ctaLink: "/required-license",
    cta2: "أسئلة التدريب",
    cta2Link: "/theory-questions",
  },
  {
    badge: "رخص متاحة",
    text1: "خصوصي · عمومي",
    text2: "شحن وشاحنات",
    sub: "نوفر جميع أنواع رخص القيادة بإجراءات سهلة وسريعة",
    cta: "الرخصة المطلوبة",
    ctaLink: "/required-license",
    cta2: "كتب التؤوريا",
    cta2Link: "/theory-books",
  },
  {
    badge: "اعرف نتيجتك",
    text1: "تحقق من نتائج",
    text2: "امتحانك فوراً",
    sub: "أدخل رقم هويتك واعرف نتيجة الامتحان النظري أو العملي",
    cta: "تحقق الآن",
    ctaLink: "/check-result",
    cta2: "تواصل معنا",
    cta2Link: "/about",
  },
];

const features = [
  { icon: <Users size={22} />, title: "مدربون معتمدون", desc: "فريق من المدربين ذوي الخبرة الواسعة في تعليم السياقة بأعلى معايير الجودة." },
  { icon: <Clock size={22} />, title: "مواعيد مرنة", desc: "جداول دروس مرنة تناسب أوقاتك، من السبت حتى الخميس." },
  { icon: <CheckCircle size={22} />, title: "نسبة نجاح عالية", desc: "نفتخر بنسبة نجاح عالية في الامتحانات النظرية والعملية لطلابنا." },
  { icon: <BookOpen size={22} />, title: "مواد تدريبية", desc: "كتب ومواد تؤوريا شاملة لكل أنواع الرخص: خصوصي، عمومي، شحن." },
  { icon: <Award size={22} />, title: "جميع الرخص", desc: "نقدم تدريباً لرخصة الخصوصي، العمومي، والشحن بإجراءات سهلة." },
  { icon: <Star size={22} />, title: "خدمة متميزة", desc: "نرافقك في كل خطوة من التسجيل حتى استلام الرخصة." },
];

export default function HomePage() {
  const [slide, setSlide] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => setSlide(s => (s + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, [auto]);

  const goTo = (i: number) => { setSlide(i); setAuto(false); };

  return (
    <>
      {/* HERO SLIDER */}
      <section className="hero">
        <div className="hero-overlay" />
        <div className="hero-content" dir="rtl" key={slide}>
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            {slides[slide].badge}
          </div>
          <h1 className="hero-h1">{slides[slide].text1}</h1>
          <h1 className="hero-h1 accent">{slides[slide].text2}</h1>
          <p className="hero-sub">{slides[slide].sub}</p>
          <div className="hero-actions">
            <Link href={slides[slide].ctaLink} className="hero-cta">
              {slides[slide].cta} <ArrowLeft size={16} />
            </Link>
            <Link href={slides[slide].cta2Link} className="hero-cta-secondary">
              {slides[slide].cta2}
            </Link>
          </div>
        </div>

        <button className="slider-arrow left" onClick={() => goTo((slide + slides.length - 1) % slides.length)}>
          <ChevronLeft size={24} />
        </button>
        <button className="slider-arrow right" onClick={() => goTo((slide + 1) % slides.length)}>
          <ChevronRight size={24} />
        </button>
        <div className="slider-dots">
          {slides.map((_, i) => (
            <button key={i} className={`dot${i === slide ? " active" : ""}`} onClick={() => goTo(i)} />
          ))}
        </div>
      </section>

      {/* STATS */}
      <div className="stats-bar">
        <div className="stats-bar-inner" dir="rtl">
          <div className="stat-item">
            <div className="stat-number">+<span>500</span></div>
            <div className="stat-label">طالب ناجح</div>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <div className="stat-number"><span>3</span></div>
            <div className="stat-label">أنواع رخص</div>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <div className="stat-number">+<span>10</span></div>
            <div className="stat-label">سنوات خبرة</div>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <div className="stat-number"><span>95</span>%</div>
            <div className="stat-label">نسبة النجاح</div>
          </div>
        </div>
      </div>

      {/* FEATURES */}
      <section className="features-section">
        <div className="section-inner" dir="rtl">
          <div className="section-label">لماذا نخبة؟</div>
          <h2 className="section-title">تعلّم السياقة بثقة مع <span>مدرسة النخبة</span></h2>
          <p className="section-desc">نقدم تجربة تعليمية متكاملة بأحدث الأساليب ومدربين ذوي خبرة عالية</p>
          <div className="features-grid">
            {features.map((f, i) => (
              <div key={i} className="feature-card">
                <div className="feature-icon">{f.icon}</div>
                <div className="feature-title">{f.title}</div>
                <div className="feature-desc">{f.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LICENSE TYPES */}
      <section className="license-section">
        <div className="section-inner" dir="rtl">
          <div className="section-label">الرخص المتاحة</div>
          <h2 className="section-title">اختر نوع <span>الرخصة</span> المناسبة</h2>
          <p className="section-desc">نوفر تدريباً شاملاً لجميع فئات رخص القيادة</p>
          <div className="license-cards">
            {[
              { icon: "🚗", title: "خصوصي", desc: "رخصة القيادة الخاصة للسيارات الشخصية، من عمر 17 سنة فما فوق.", href: "/required-license?type=private" },
              { icon: "🚌", title: "عمومي", desc: "رخصة القيادة للمركبات العامة، يشترط العمر 21 سنة فأكثر.", href: "/required-license?type=public" },
              { icon: "🚚", title: "شحن", desc: "رخصة قيادة شاحنات الشحن والنقل الثقيل.", href: "/required-license?type=transport" },
            ].map((l, i) => (
              <Link key={i} href={l.href} className="license-card">
                <div className="license-card-header">
                  <span className="license-card-icon">{l.icon}</span>
                  <span className="license-card-title">{l.title}</span>
                </div>
                <div className="license-card-body">
                  <p className="license-card-desc">{l.desc}</p>
                  <span className="license-card-cta">عرض المتطلبات <ArrowLeft size={14} /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section style={{background:"var(--foreground)", padding:"56px 0", marginBottom: "0"}} dir="rtl">
        <div className="section-inner" style={{display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:"24px"}}>
          <div>
            <h2 style={{fontSize:"clamp(22px, 3vw, 32px)", fontWeight:"900", color:"#fff", letterSpacing:"-0.02em", marginBottom:"8px"}}>
              جاهز للبدء؟
            </h2>
            <p style={{fontSize:"16px", color:"rgba(255,255,255,0.5)", fontWeight:"400"}}>سجّل الآن واحصل على استشارة مجانية</p>
          </div>
          <div style={{display:"flex", gap:"12px", flexWrap:"wrap"}}>
            <Link href="/required-license" className="hero-cta" style={{fontSize:"15px", padding:"12px 28px"}}>
              ابدأ الآن <ArrowLeft size={15} />
            </Link>
            <Link href="/about" style={{
              display:"inline-flex", alignItems:"center", gap:"7px", padding:"11px 24px",
              background:"rgba(255,255,255,0.08)", border:"1px solid rgba(255,255,255,0.15)",
              color:"rgba(255,255,255,0.8)", fontSize:"15px", fontWeight:"600",
              borderRadius:"10px", textDecoration:"none", transition:"background .15s",
              fontFamily:"'Cairo', inherit"
            }}>
              <Phone size={15} /> تواصل معنا
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
