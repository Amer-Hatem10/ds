import Link from "next/link";
import React from "react";
import { FileText, HelpCircle, Phone, MapPin, Smartphone, Car, AlertTriangle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="site-footer" dir="rtl">
      <div className="footer-inner">
        {/* Brand */}
        <div>
          <div className="footer-brand-logo">
            <div className="footer-logo-icon"><Car size={20} strokeWidth={2} /></div>
            <span className="footer-brand-name">مدرسة النخبة</span>
          </div>
          <p className="footer-brand-desc">
            نقدم تعليم السياقة بأعلى معايير الجودة والسلامة في رام الله والبيرة.
            رخص خصوصي · عمومي · شحن.
          </p>
          <div className="footer-contact-item">
            <MapPin size={15} /> رام الله - شارع الارسال - النجمة مول الطابق السادس
          </div>
          <div className="footer-contact-item">
            <Smartphone size={15} /> 0595100808
          </div>
          <div className="footer-contact-item">
            <Phone size={15} /> واتساب: 972597100707+
          </div>
        </div>

        {/* Links */}
        <div>
          <div className="footer-col-title">روابط سريعة</div>
          <ul className="footer-links">
            <li><Link href="/required-license" className="footer-link"><FileText size={14} /> الرخصة المطلوبة</Link></li>
            <li><Link href="/theory-books" className="footer-link"><FileText size={14} /> كتب التؤوريا</Link></li>
            <li><Link href="/check-result" className="footer-link"><FileText size={14} /> اعرف نتيجتك</Link></li>
            <li><Link href="/traffic-signs/general" className="footer-link"><AlertTriangle size={14} /> إشارات المرور</Link></li>
          </ul>
          <div className="footer-col-title" style={{marginTop: "28px"}}>أسئلة التؤوريا</div>
          <ul className="footer-links">
            <li><Link href="/theory-questions/private" className="footer-link">🚗 خصوصي</Link></li>
            <li><Link href="/theory-questions/public" className="footer-link">🚌 عمومي</Link></li>
            <li><Link href="/theory-questions/truck" className="footer-link">🚚 شحن</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <div className="footer-col-title">الرخص المتاحة</div>
          <ul className="footer-links">
            <li><Link href="/required-license?type=private" className="footer-link">🚗 رخصة خصوصي</Link></li>
            <li><Link href="/required-license?type=public" className="footer-link">🚌 رخصة عمومي</Link></li>
            <li><Link href="/required-license?type=transport" className="footer-link">🚚 رخصة شحن</Link></li>
          </ul>
          <div style={{marginTop:"28px", padding:"18px 20px", background:"rgba(192,57,43,0.12)", borderRadius:"12px", border:"1px solid rgba(192,57,43,0.2)"}}>
            <div style={{fontSize:"13px", fontWeight:"700", color:"#f87171", marginBottom:"8px"}}>ساعات العمل</div>
            <div style={{fontSize:"13px", color:"rgba(255,255,255,0.5)", lineHeight:"1.6"}}>
              الأحد - الخميس: 8:00 ص - 5:00 م<br/>
              السبت: 9:00 ص - 2:00 م<br/>
              <span style={{color:"rgba(255,255,255,0.3)"}}>الجمعة: مغلق</span>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom-bar">
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} مدرسة النخبة لتعليم السياقة. جميع الحقوق محفوظة.</span>
          <span>رام الله · فلسطين</span>
        </div>
      </div>
    </footer>
  );
}
