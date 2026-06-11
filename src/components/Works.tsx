"use client";

const works = [
  {
    category: "壁紙・クロス張替え",
    desc: "1Rから戸建て全室まで。国内外の壁紙に対応。素材選びから施工まで丁寧にご提案。",
    examples: ["2LDKクロス全張替え（2日完工）", "アクセントクロス施工", "海外輸入壁紙対応"],
    color: "#d4884a",
  },
  {
    category: "ふすま・障子・表具",
    desc: "伝統的な表具師の技で、ふすまや障子を美しく仕立て直します。張替え・新調どちらも対応。",
    examples: ["ふすま張替え", "障子紙交換", "掛け軸・屏風の修復"],
    color: "#8b6914",
  },
  {
    category: "床・フローリング",
    desc: "フローリングの張替え・重ね張り、クッションフロア、カーペット敷き込みまで。",
    examples: ["フローリング新規張り", "重ね張り（既存撤去不要）", "クッションフロア全室"],
    color: "#a07840",
  },
  {
    category: "内装リフォーム全般",
    desc: "天井・壁の塗装、洗面所・キッチン周りの内装まで。小さな補修から大規模工事まで相談可。",
    examples: ["天井クロス張替え", "洗面所・トイレ内装", "空室リフォーム（賃貸対応）"],
    color: "#c8a060",
  },
];

export default function Works() {
  return (
    <section
      style={{
        background: "#141010",
        padding: "80px 24px",
        color: "#f0e8dc",
      }}
      id="works"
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
          Works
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
          対応工事種別
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "24px",
          }}
        >
          {works.map((w, i) => (
            <div
              key={i}
              style={{
                background: "#1a1510",
                borderTop: `3px solid ${w.color}`,
                borderRadius: "0 0 8px 8px",
                padding: "28px 24px",
              }}
            >
              <h3
                style={{
                  fontSize: "16px",
                  fontWeight: "700",
                  color: w.color,
                  marginBottom: "12px",
                  letterSpacing: "0.04em",
                }}
              >
                {w.category}
              </h3>
              <p style={{ fontSize: "13px", color: "#b8a89a", lineHeight: "1.8", marginBottom: "16px" }}>
                {w.desc}
              </p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {w.examples.map((ex, j) => (
                  <li
                    key={j}
                    style={{
                      fontSize: "12px",
                      color: "#8a7a6a",
                      padding: "4px 0",
                      borderBottom: "1px solid rgba(255,255,255,0.05)",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <span style={{ color: w.color }}>›</span>
                    {ex}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
