import React, { useState, useEffect } from "react";

const contactItems = [
  {
    label: "Zalo",
    value: "038 6699 723",
    href: "https://zalo.me/0386699723",
    bg: "#E6F1FB",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <rect width="24" height="24" rx="6" fill="#185FA5"/>
        <path d="M5 7h4l-4 5h4M10 7l3 5 3-5M19 7v5h-3" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    label: "Facebook",
    value: "fb.com/huylk.05",
    href: "https://facebook.com/huylk.05",
    bg: "#E6F1FB",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="#185FA5">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
      </svg>
    ),
  },
  {
    label: "Email",
    value: "soicaca77@gmail.com",
    href: "mailto:soicaca77@gmail.com",
    bg: "#EAF3DE",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3B6D11" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2"/>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
      </svg>
    ),
  },
];

export default function ContactPopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsOpen(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (!isOpen) return null;

  return (
    <>
      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes popIn {
          from { opacity: 0; transform: scale(0.95) translateY(16px); }
          to   { opacity: 1; transform: scale(1) translateY(0); }
        }
        .popup-backdrop { animation: fadeIn 0.3s ease forwards; }
        .popup-card     { animation: popIn 0.4s cubic-bezier(0.16,1,0.3,1) forwards; }
        .contact-row:hover { background: #f5f5f5; }
      `}</style>

      <div className="popup-backdrop" style={{
        position: "fixed", inset: 0, zIndex: 100,
        display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem",
        background: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)"
      }}>
        {/* Click ngoài để đóng */}
        <div style={{ position: "absolute", inset: 0 }} onClick={() => setIsOpen(false)} />

        <div className="popup-card" style={{
          position: "relative", background: "#fff",
          width: "100%", maxWidth: 420,
          borderRadius: 20, overflow: "hidden",
          boxShadow: "0 24px 48px rgba(0,0,0,0.15)"
        }}>
          {/* Nút đóng */}
          <button onClick={() => setIsOpen(false)} style={{
            position: "absolute", top: 12, right: 12, zIndex: 10,
            width: 28, height: 28, borderRadius: "50%",
            border: "1px solid #e5e5e5", background: "#f5f5f5",
            cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 14, color: "#666", lineHeight: 1
          }}>✕</button>

          {/* Header */}
          <div style={{ background: "#fafafa", borderBottom: "1px solid #f0f0f0", padding: "24px 24px 18px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
              <div style={{
                width: 48, height: 48, borderRadius: "50%",
                background: "#dbeafe", display: "flex", alignItems: "center",
                justifyContent: "center", fontWeight: 600, fontSize: 16, color: "#1e40af"
              }}>HL</div>
              <div>
                <p style={{ fontWeight: 600, fontSize: 15, margin: 0, color: "#111" }}>HuyLK Shop</p>
                <p style={{ fontSize: 12, color: "#888", margin: 0 }}>Tài khoản Premium · Phần mềm bản quyền</p>
              </div>
            </div>
            <span style={{
              display: "inline-flex", alignItems: "center", gap: 5,
              background: "#dcfce7", borderRadius: 20, padding: "3px 10px"
            }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#16a34a", display: "inline-block" }}/>
              <span style={{ fontSize: 11, fontWeight: 500, color: "#15803d" }}>Đang hoạt động</span>
            </span>
          </div>

          {/* Body */}
          <div style={{ padding: "20px 24px 24px" }}>
            <p style={{ fontSize: 11, fontWeight: 600, color: "#999", letterSpacing: "0.08em", textTransform: "uppercase", margin: "0 0 12px" }}>
              Thông tin liên hệ
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {contactItems.map(({ label, value, href, bg, icon }) => (
                <a key={label} href={href} className="contact-row" style={{
                  display: "flex", alignItems: "center", gap: 12,
                  padding: "11px 13px", borderRadius: 10,
                  border: "1px solid #f0f0f0", background: "#fff",
                  textDecoration: "none", transition: "background 0.15s"
                }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: 8,
                    background: bg, display: "flex",
                    alignItems: "center", justifyContent: "center", flexShrink: 0
                  }}>{icon}</div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 11, color: "#999", margin: 0 }}>{label}</p>
                    <p style={{ fontSize: 13, fontWeight: 500, color: "#111", margin: 0 }}>{value}</p>
                  </div>
                  <span style={{ fontSize: 14, color: "#bbb" }}>↗</span>
                </a>
              ))}

              {/* Giờ hỗ trợ */}
              <div style={{
                display: "flex", alignItems: "center", gap: 12,
                padding: "11px 13px", borderRadius: 10, border: "1px solid #f0f0f0"
              }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 8, background: "#fef3c7",
                  display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0
                }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#92400e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                  </svg>
                </div>
                <div>
                  <p style={{ fontSize: 11, color: "#999", margin: 0 }}>Giờ hỗ trợ</p>
                  <p style={{ fontSize: 13, fontWeight: 500, color: "#111", margin: 0 }}>8:00 – 22:00, mỗi ngày</p>
                </div>
              </div>
            </div>

            {/* Mã giảm giá */}
            <div style={{
              marginTop: 14, padding: "11px 13px", borderRadius: 10,
              background: "#fafafa", border: "1px solid #f0f0f0",
              display: "flex", alignItems: "center", gap: 10
            }}>
              <div style={{
                width: 28, height: 28, borderRadius: 8, background: "#ede9fe",
                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0
              }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m9 9 5 12 1.8-5.2L21 14Z"/><path d="M7.2 2.2 8 5.1"/><path d="m5.1 8-2.9-.8"/><path d="M14 4.1 12 6"/><path d="m6 12-1.9 2"/>
                </svg>
              </div>
              <p style={{ fontSize: 12, color: "#666", margin: 0 }}>
                Dùng mã <strong style={{ color: "#111" }}>HUYLK2026</strong> giảm <strong style={{ color: "#111" }}>15%</strong> đơn đầu tiên
              </p>
            </div>

            <button onClick={() => setIsOpen(false)} style={{
              width: "100%", marginTop: 14, padding: "11px",
              borderRadius: 10, border: "1px solid #e5e5e5",
              background: "#fff", fontSize: 13, color: "#888", cursor: "pointer"
            }}>Đóng</button>
          </div>
        </div>
      </div>
    </>
  );
}