import { card, cardTitle, colors } from "./styles";

export default function TradeoffsCard({ data }) {
  if (!data) return null;

  const col = { flex: 1, padding: 16, borderRadius: 10 };

  return (
    <div style={card}>
      <div style={cardTitle}>Tradeoffs — You Decide</div>

      <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
        <div style={{ ...col, background: "#F1F6F2", border: `1px solid ${colors.moss}44` }}>
          <div style={{ color: colors.moss, fontWeight: 700, marginBottom: 8, fontSize: 13, letterSpacing: "0.3px" }}>
            REASONS TO PROCEED
          </div>
          {data.to_proceed.map((t, i) => (
            <div key={i} style={{ marginBottom: 7, lineHeight: 1.6 }}>{"\u2022"} {t}</div>
          ))}
        </div>

        <div style={{ ...col, background: "#F8F0EE", border: `1px solid ${colors.wine}44` }}>
          <div style={{ color: colors.wine, fontWeight: 700, marginBottom: 8, fontSize: 13, letterSpacing: "0.3px" }}>
            REASONS TO RECONSIDER
          </div>
          {data.to_reconsider.map((t, i) => (
            <div key={i} style={{ marginBottom: 7, lineHeight: 1.6 }}>{"\u2022"} {t}</div>
          ))}
        </div>
      </div>

      <div style={{ marginTop: 16, padding: 14, background: "#FBFAF6", border: `1px solid ${colors.line}`, borderRadius: 10, lineHeight: 1.7 }}>
        <strong style={{ color: colors.brass }}>Key Tradeoff: </strong>
        {data.key_tradeoff}
      </div>
    </div>
  );
}