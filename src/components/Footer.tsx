"use client";

export default function Footer() {
  return (
    <footer
      style={{
        background: "#0a0808",
        color: "#6a5a4a",
        padding: "32px 24px",
        textAlign: "center",
        borderTop: "1px solid rgba(212,136,74,0.1)",
      }}
    >
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <div
          style={{
            fontSize: "16px",
            fontWeight: "700",
            color: "#d4884a",
            marginBottom: "8px",
            letterSpacing: "0.08em",
          }}
        >
          有限会社 江戸川表具内装
        </div>
        <p style={{ fontSize: "12px", lineHeight: "1.8", marginBottom: "16px" }}>
          〒133-0061 東京都江戸川区篠崎町３丁目１５−７<br />
          TEL: 03-3678-3703 ／ 営業時間: 8:30〜18:00（日曜定休）
        </p>
        <p style={{ fontSize: "11px", color: "#3a2a1a" }}>
          © {new Date().getFullYear()} 有限会社 江戸川表具内装 All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
