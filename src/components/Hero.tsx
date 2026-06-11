"use client";
export default function Hero() {
  return (
    <section
      style={{
        background: "linear-gradient(135deg, #141010 0%, #1a1510 50%, #0e0c0a 100%)",
        color: "#f0e8dc",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: "80px 24px 60px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* 背景装飾 */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage:
            "repeating-linear-gradient(0deg, transparent, transparent 40px, rgba(212,136,74,0.04) 40px, rgba(212,136,74,0.04) 41px), repeating-linear-gradient(90deg, transparent, transparent 40px, rgba(212,136,74,0.04) 40px, rgba(212,136,74,0.04) 41px)",
          pointerEvents: "none",
        }}
      />

      {/* 評価バッジ */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          background: "rgba(212,136,74,0.15)",
          border: "1px solid rgba(212,136,74,0.4)",
          borderRadius: "24px",
          padding: "6px 18px",
          marginBottom: "32px",
          fontSize: "14px",
          color: "#d4884a",
          letterSpacing: "0.05em",
        }}
      >
        <span>★</span>
        <span>Googleマップ 5.0（16件の評価）</span>
        <span>|</span>
        <span>江戸川区篠崎の職人集団</span>
      </div>

      {/* メインキャッチ */}
      <h1
        style={{
          fontSize: "clamp(28px, 5vw, 56px)",
          fontWeight: "700",
          lineHeight: "1.3",
          letterSpacing: "0.04em",
          marginBottom: "20px",
          color: "#f0e8dc",
        }}
      >
        壁一枚に、
        <span style={{ color: "#d4884a" }}>誠実</span>
        を貼る。
      </h1>

      <p
        style={{
          fontSize: "clamp(14px, 2vw, 20px)",
          lineHeight: "2",
          color: "#b8a89a",
          maxWidth: "600px",
          marginBottom: "40px",
          letterSpacing: "0.08em",
        }}
      >
        江戸川区で40年以上。<br />
        壁紙・ふすま・床・障子——内装のことなら<br />
        すべてを職人の手でお応えします。
      </p>

      {/* CTAボタン */}
      <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", justifyContent: "center" }}>
        <a
          href="tel:0336783703"
          style={{
            background: "#d4884a",
            color: "#fff",
            padding: "16px 40px",
            borderRadius: "4px",
            fontSize: "18px",
            fontWeight: "700",
            letterSpacing: "0.05em",
            boxShadow: "0 4px 20px rgba(212,136,74,0.4)",
            transition: "opacity 0.2s",
          }}
        >
          📞 03-3678-3703
        </a>
        <a
          href="#contact"
          style={{
            background: "transparent",
            color: "#d4884a",
            padding: "16px 40px",
            borderRadius: "4px",
            fontSize: "18px",
            fontWeight: "500",
            border: "1px solid #d4884a",
            letterSpacing: "0.05em",
          }}
        >
          無料相談はこちら
        </a>
      </div>

      {/* スクロールヒント */}
      <div
        style={{
          position: "absolute",
          bottom: "32px",
          left: "50%",
          transform: "translateX(-50%)",
          color: "rgba(212,136,74,0.5)",
          fontSize: "12px",
          letterSpacing: "0.1em",
        }}
      >
        ▼ SCROLL
      </div>
    </section>
  );
}
