import { card, cardTitle, badge, verdictColor, colors } from "./styles";

export default function CompetitiveCard({ data }) {
  if (!data) return null;
  return (
    <div style={card}>
      <div style={cardTitle}>Competitive Position</div>
      <span style={badge(verdictColor(data.verdict))}>{data.verdict}</span>

      <div style={{ display: "flex", gap: 28, margin: "16px 0" }}>
        <div>
          <div style={{ fontSize: 12, color: colors.mist }}>Your Price</div>
          <div style={{ fontSize: 22, fontWeight: 700 }}>
            {data.founder_price}
          </div>
        </div>
        <div>
          <div style={{ fontSize: 12, color: colors.mist }}>Market Range</div>
          <div style={{ fontSize: 22, fontWeight: 700 }}>
            {data.market_price_range}
          </div>
        </div>
      </div>

      <p style={{ lineHeight: 1.7 }}>{data.explanation}</p>
    </div>
  );
}