"use client";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import {
  Home, FileText, BookOpen, AlertTriangle, HelpCircle,
  Award, Phone, Car, ChevronDown, Menu, X
} from "lucide-react";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [signsOpen, setSignsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className={`site-header${scrolled ? " scrolled" : ""}`} dir="rtl">
        <div className="header-inner">
          <Link href="/" className="logo-block" onClick={() => setMobileOpen(false)}>
            <span className="logo-icon"><Car size={22} strokeWidth={2} /></span>
            <span className="logo-text">
              <span className="logo-title">مدرسة النخبة</span>
              <span className="logo-sub">لتعليم السياقة</span>
            </span>
          </Link>

          <nav className="main-nav" aria-label="Primary">
            <Link href="/" className="nav-link"><Home size={15} /> الرئيسية</Link>
            <Link href="/required-license" className="nav-link"><FileText size={15} /> الرخصة المطلوبة</Link>
            <Link href="/theory-books" className="nav-link"><BookOpen size={15} /> كتب التؤوريا</Link>

            <div className="dropdown">
              <Link href="/traffic-signs" className="nav-link dropdown-trigger">
                <AlertTriangle size={15} /> إشارات المرور <ChevronDown size={13} className="chevron" />
              </Link>
              <ul className="dropdown-menu">
                <li><Link href="/traffic-signs/warning"><span>⚠️</span> إشارات التحذير</Link></li>
                <li><Link href="/traffic-signs/guidance"><span>🔵</span> شاخصات الإرشاد</Link></li>
                <li><Link href="/traffic-signs/road-markings"><span>🟢</span> رسومات على الطريق</Link></li>
                <li><Link href="/traffic-signs/traffic-lights"><span>🚦</span> الآلات الضوئية</Link></li>
                <li><Link href="/traffic-signs/auxiliary"><span>🔴</span> الإشارات المساعدة</Link></li>
              </ul>
            </div>

            <div className="dropdown">
              <Link href="/theory-questions" className="nav-link dropdown-trigger">
                <HelpCircle size={15} /> أسئلة التؤوريا 
                {/* <ChevronDown size={13} className="chevron" /> */}
              </Link>
              {/* <ul className="dropdown-menu">
                <li><Link href="/theory-questions/private"><span>🚗</span> خصوصي</Link></li>
                <li><Link href="/theory-questions/public"><span>🚌</span> عمومي</Link></li>
                <li><Link href="/theory-questions/truck"><span>🚚</span> شحن</Link></li>
              </ul> */}
            </div>

            <Link href="/check-result" className="nav-link"><Award size={15} /> اعرف نتيجتك</Link>
          </nav>

          <Link href="/about" className="cta-btn"><Phone size={14} /> اتصل بنا</Link>

          <button
            className="mobile-menu-btn"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="القائمة"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile Nav */}
      <nav className={`mobile-nav${mobileOpen ? " open" : ""}`} dir="rtl">
        <Link href="/" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>
          <Home size={18} /> الرئيسية
        </Link>
        <Link href="/required-license" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>
          <FileText size={18} /> الرخصة المطلوبة
        </Link>
        <Link href="/theory-books" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>
          <BookOpen size={18} /> كتب التؤوريا
        </Link>
        <Link href="/check-result" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>
          <Award size={18} /> اعرف نتيجتك
        </Link>

        <div className="mobile-nav-divider" />
        <button
          className="mobile-nav-link mobile-nav-toggle"
          onClick={() => setSignsOpen(!signsOpen)}
          style={{ width: "100%", background: "none", border: "none", cursor: "pointer", textAlign: "right" }}
        >
          <AlertTriangle size={18} /> إشارات المرور <ChevronDown size={14} style={{ marginRight: "auto", transform: signsOpen ? "rotate(180deg)" : "none", transition: "transform 0.2s" }} />
        </button>
        {signsOpen && (
          <>
            <Link href="/traffic-signs" className="mobile-nav-link mobile-nav-sub" onClick={() => setMobileOpen(false)}>🗂️ عرض جميع الإشارات</Link>
            <Link href="/traffic-signs/warning" className="mobile-nav-link mobile-nav-sub" onClick={() => setMobileOpen(false)}>⚠️ إشارات التحذير</Link>
            <Link href="/traffic-signs/guidance" className="mobile-nav-link mobile-nav-sub" onClick={() => setMobileOpen(false)}>🔵 شاخصات الإرشاد</Link>
            <Link href="/traffic-signs/road-markings" className="mobile-nav-link mobile-nav-sub" onClick={() => setMobileOpen(false)}>🟢 رسومات على الطريق</Link>
            <Link href="/traffic-signs/traffic-lights" className="mobile-nav-link mobile-nav-sub" onClick={() => setMobileOpen(false)}>🚦 الآلات الضوئية</Link>
            <Link href="/traffic-signs/auxiliary" className="mobile-nav-link mobile-nav-sub" onClick={() => setMobileOpen(false)}>🔴 الإشارات المساعدة</Link>
          </>
        )}

        <div className="mobile-nav-divider" />
        <Link href="/theory-questions" className="mobile-nav-link" onClick={() => setMobileOpen(false)}>
          <HelpCircle size={18} /> أسئلة التؤوريا
        </Link>

        <div className="mobile-nav-divider" />
        <Link href="/about" className="mobile-nav-link" style={{color:"var(--red)"}} onClick={() => setMobileOpen(false)}>
          <Phone size={18} /> اتصل بنا
        </Link>
      </nav>
    </>
  );
}
