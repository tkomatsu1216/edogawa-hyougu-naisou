"use client";

export default function Access() {
  const lat = 35.7043432;
  const lng = 139.9119951;

  return (
    <section
      style={{
        background: "#141010",
        padding: "80px 24px",
        color: "#f0e8dc",
      }}
      id="contact"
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
          Access & Contact
        </p>
        <h2
          style={{
            fontSize: "clamp(22px, 4vw, 36px)",
            fontWeight: "700",
            textAlign: "center",
            marginBottom: "48px",
            letterSpacing: "0.05em",
          }}
        >
          アクセス・お問い合わせ
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "32px",
            alignItems: "start",
          }}
        >
          {/* 地図 */}
          <div style={{ borderRadius: "8px", overflow: "hidden", border: "1px solid rgba(212,136,74,0.2)" }}>
            <iframe
              src={`https://maps.google.com/maps?q=${lat},${lng}&output=embed`}
              width="100%"
              height="300"
              style={{ border: 0, display: "block" }}
              loading="lazy"
              title="有限会社 江戸川表具内装 地図"
            />
          </div>

          {/* 連絡先 */}
          <div>
            <div
              style={{
                background: "#1a1510",
                border: "1px solid rgba(212,136,74,0.2)",
                borderRadius: "8px",
                padding: "28px 24px",
                marginBottom: "16px",
              }}
            >
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <tbody>
                  {[
                    ["屋号", "有限会社 江戸川表具内装"],
                    ["住所", "〒133-0061 東京都江戸川区篠崎町３丁目１５−７"],
                    ["電話", "03-3678-3703"],
                    ["営業時間", "8:30〜18:00（日曜定休）"],
                    ["対応エリア", "江戸川区・葛飾区・墨田区・江東区 ほか"],
                  ].map(([label, value], i) => (
                    <tr
                      key={i}
                      style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
                    >
                      <td
                        style={{
                          padding: "10px 0",
                          color: "#d4884a",
                          fontSize: "12px",
                          fontWeight: "700",
                          letterSpacing: "0.05em",
                          width: "100px",
                          verticalAlign: "top",
                        }}
                      >
                        {label}
                      </td>
                      <td
                        style={{
                          padding: "10px 0",
                          color: "#b8a89a",
                          fontSize: "13px",
                          lineHeight: "1.7",
                        }}
                      >
                        {value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <a
                href="tel:0336783703"
                style={{
                  display: "block",
                  background: "#d4884a",
                  color: "#fff",
                  padding: "16px",
                  borderRadius: "4px",
                  textAlign: "center",
                  fontSize: "18px",
                  fontWeight: "700",
                  letterSpacing: "0.05em",
                }}
              >
                📞 今すぐ電話する
              </a>
              <a
                href={`https://www.google.com/maps/search/${encodeURIComponent("有限会社 江戸川表具内装")}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "block",
                  background: "transparent",
                  color: "#d4884a",
                  border: "1px solid #d4884a",
                  padding: "14px",
                  borderRadius: "4px",
                  textAlign: "center",
                  fontSize: "14px",
                  letterSpacing: "0.05em",
                }}
              >
                Googleマップで見る →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
