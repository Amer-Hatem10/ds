"use client";

import React, { useState } from "react";
import { BookOpen, Download, Eye, X } from "lucide-react";

const books = [
  {
    id: "private",
    title: "كتاب الخصوصي",
    emoji: "🚗",
    description: "دليل شامل للقواعد والأنظمة الخاصة برخصة القيادة الخاصة. يشمل إشارات المرور، قواعد الطريق، والسلامة المرورية.",
    pages: "120 صفحة",
    pdfPath: "/private-book.pdf",
  },
  {
    id: "truck",
    title: "كتاب الشحن",
    emoji: "🚚",
    description: "دليل شامل للقواعد والأنظمة الخاصة برخصة قيادة الشاحنات. يشمل قواعد النقل الثقيل والسلامة على الطريق.",
    pages: "135 صفحة",
    pdfPath: "/truck-book.pdf",
  },
];

export default function TheoryBooks() {
  const [selectedBook, setSelectedBook] = useState<string | null>(null);

  const handleDownload = (pdfPath: string, title: string) => {
    const a = document.createElement("a");
    a.href = pdfPath;
    a.download = title + ".pdf";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const currentBook = books.find(b => b.id === selectedBook);

  return (
    <>
      <div className="page-hero">
        <div className="page-hero-inner" dir="rtl">
          <div className="page-hero-label">📚 مكتبة الكتب</div>
          <h1 className="page-hero-title">كتب التؤوريا</h1>
          <p className="page-hero-desc">اختر الكتاب لعرضه أو تحميله مجاناً</p>
        </div>
      </div>

      <div className="page-content" dir="rtl">
        <div className="book-grid">
          {books.map((book) => (
            <div key={book.id} className={`book-card${selectedBook === book.id ? " selected" : ""}`}>
              <div className="book-card-header">
                <div style={{display:"flex", alignItems:"center", gap:"10px"}}>
                  <span style={{fontSize:"28px"}}>{book.emoji}</span>
                  <div>
                    <div className="book-card-title">{book.title}</div>
                    <div style={{fontSize:"12px", color:"rgba(255,255,255,0.65)", marginTop:"2px"}}>{book.pages}</div>
                  </div>
                </div>
              </div>
              <div className="book-card-body">
                <p className="book-card-desc">{book.description}</p>
                <div className="book-actions">
                  <button className="btn-primary" onClick={() => setSelectedBook(book.id === selectedBook ? null : book.id)}>
                    <Eye size={17} /> عرض الكتاب
                  </button>
                  <button className="btn-secondary" onClick={() => handleDownload(book.pdfPath, book.title)}>
                    <Download size={17} /> تحميل
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {selectedBook && currentBook && (
          <div className="pdf-viewer">
            <div className="pdf-viewer-header">
              <div className="pdf-viewer-title">
                <BookOpen size={18} /> {currentBook.title}
              </div>
              <button className="btn-close" onClick={() => setSelectedBook(null)}>
                <X size={14} style={{display:"inline", verticalAlign:"middle", marginLeft:"4px"}} />
                إغلاق
              </button>
            </div>
            <div style={{padding:"16px", background:"var(--surface)"}}>
              <object
                data={currentBook.pdfPath}
                type="application/pdf"
                style={{width:"100%", height:"820px", borderRadius:"10px", border:"1px solid var(--border)"}}
              >
                <div style={{textAlign:"center", padding:"40px"}}>
                  <p style={{marginBottom:"12px", color:"var(--text-muted)"}}>تعذّر عرض الملف مباشرة</p>
                  <a
                    href={currentBook.pdfPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{color:"var(--red)", fontWeight:"700", textDecoration:"underline"}}
                  >
                    اضغط هنا لفتح ملف PDF
                  </a>
                </div>
              </object>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
