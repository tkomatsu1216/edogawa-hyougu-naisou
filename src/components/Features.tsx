"use client";

const features = [
  {
    icon: "🔨",
    title: "職人直営だから安心",
    desc: "外注なし。社長を含め自社職人が直接施工。中間マージンゼロで品質にこだわります。",
  },
  {
    icon: "📐",
    title: "無料現地調査・お見積り",
    desc: "現地を見ずに値段は出しません。丁寧に状態を確認し、納得できる明細をご提示。",
  },
  {
    icon: "🏠",
    title: "内装すべてをワンストップ",
    desc: "壁紙・クロス、ふすま・障子、床・フローリング、塗装まで内装工事全般に対応。",
  },
  {
    icon: "📍",
    title: "江戸川区・墨田区・葛飾区",
    desc: "地元密着40年超。近くにいるからこそ迅速対応、アフターフォローも安心です。",
  },
];

export default function Features() {
  return (
    <section
      style={{
        background: "#0e0c0a",
        padding: "80px 24px",
        color: "#f0e8dc",
      }}
    >
      <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
        <p
          style={{
            color: "#d4884a",
            fontSize: "13px",
            letterSpacing: "0.15em",
            textAlign: "center",
            marginBottom: "12px",
            textTransform: "uppercase",
          }}
        >
          Why Choose Us
        </p>
        <h2
          style={{
            fontSize: "clamp(22px, 4vw, 36px)",
            fontWeight: "700",
            textAlign: "center",
            marginBottom: "56px",
            letterSpacing: "0.05em",
          }}
        >
          選ばれる理由
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "24px",
          }}
        >
          {features.map((f, i) => (
            <div
              key={i}
              style={{
                background: "#1a1510",
                border: "1px solid rgba(212,136,74,0.2)",
                borderRadius: "8px",
                padding: "32px 24px",
              }}
            >
              <div style={{ fontSize: "36px", marginBottom: "16px" }}>{f.icon}</div>
              <h3
                style={{
                  fontSize: "17px",
                  fontWeight: "700",
                  color: "#d4884a",
                  marginBottom: "12px",
                  letterSpacing: "0.04em",
                }}
              >
                {f.title}
              </h3>
              <p style={{ fontSize: "14px", color: "#b8a89a", lineHeight: "1.8" }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
