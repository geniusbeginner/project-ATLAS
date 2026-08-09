import { card, cardTitle, chip, colors } from "./styles";

export default function CustomerCard({ data }) {
  if (!data) return null;
  return (
    <div style={card}>
      <div style={cardTitle}>Customer Pain & Gaps</div>

      <div style={{ fontSize: 13, color: colors.wine, marginBottom: 6 }}>
        Top Complaints
      </div>
      <div style={{ marginBottom: 14 }}>
        {data.top_complaints.map((c, i) => (
          <span key={i} style={chip}>{c}</span>
        ))}
      </div>

      <div style={{ fontSize: 13, color: colors.moss, marginBottom: 6 }}>
        Market Gaps
      </div>
      <div style={{ marginBottom: 14 }}>
        {data.market_gaps.map((g, i) => (
          <span key={i} style={chip}>{g}</span>
        ))}
      </div>

      <p style={{ lineHeight: 1.6, color: colors.mist }}>{data.opportunity}</p>
    </div>
  );
}