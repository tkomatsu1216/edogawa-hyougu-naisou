"use client";

const reviews = [
  {
    name: "peso pi",
    date: "2年前",
    stars: 5,
    text: "2LDKのクロス全張替えで相見積もりをとったところ、納期（準備合わせて2日）などが丁度合い、お世話になりました。お値段も施工内容で考えると安価だと思います。",
  },
  {
    name: "辻田麻理子",
    date: "10か月前",
    stars: 5,
    text: "アクセントクロスの施工のご依頼をさせていただきました。事前のお打ち合わせも丁寧で、施工当日は丁寧に養生していただき、手早く綺麗に仕上げてくださいました。今回は海外から個人輸入した壁紙というイレギュラーな依頼にも快く応じていただきました。",
  },
  {
    name: "春田S",
    date: "1年前",
    stars: 5,
    text: "前回も良かったので、場所を変えて2回目の壁紙張り替えを依頼しました。家が近く、値段も安く仕上がりも満足でした。",
  },
];

export default function Reviews() {
  return (
    <section
      style={{
        background: "#0e0c0a",
        padding: "80px 24px",
        color: "#f0e8dc",
      }}
      id="reviews"
    >
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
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
          Reviews
        </p>
        <h2
          style={{
            fontSize: "clamp(22px, 4vw, 36px)",
            fontWeight: "700",
            textAlign: "center",
            marginBottom: "8px",
            letterSpacing: "0.05em",
          }}
        >
          お客様の声
        </h2>
        <p
          style={{
            textAlign: "center",
            color: "#8a7a6a",
            fontSize: "13px",
            marginBottom: "48px",
          }}
        >
          Googleマップ ★5.0（16件の評価）
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "20px",
          }}
        >
          {reviews.map((r, i) => (
            <div
              key={i}
              style={{
                background: "#1a1510",
                border: "1px solid rgba(212,136,74,0.15)",
                borderRadius: "8px",
                padding: "28px 24px",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "12px",
                }}
              >
                <div>
                  <div style={{ fontSize: "14px", fontWeight: "700", color: "#f0e8dc" }}>{r.name}</div>
                  <div style={{ fontSize: "12px", color: "#6a5a4a", marginTop: "2px" }}>{r.date}</div>
                </div>
                <div style={{ color: "#d4884a", fontSize: "14px" }}>{"★".repeat(r.stars)}</div>
              </div>
              <p
                style={{
                  fontSize: "13px",
                  color: "#b8a89a",
                  lineHeight: "1.9",
                  flex: 1,
                }}
              >
                {r.text}
              </p>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: "40px" }}>
          <a
            href="https://www.google.com/maps/search/%E6%9C%89%E9%99%90%E4%BC%9A%E7%A4%BE+%E6%B1%9F%E6%88%B8%E5%B7%9D%E8%A1%A8%E5%85%B7%E5%86%85%E8%A3%85"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-block",
              background: "transparent",
              color: "#d4884a",
              border: "1px solid #d4884a",
              padding: "12px 32px",
              borderRadius: "4px",
              fontSize: "14px",
              letterSpacing: "0.05em",
            }}
          >
            Googleマップで全クチコミを見る →
          </a>
        </div>
      </div>
    </section>
  );
}
