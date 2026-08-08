import { card, cardTitle, badge, verdictColor } from "./styles";

export default function DemandCard({ data }) {
  if (!data) return null;
  return (
    <div style={card}>
      <div style={cardTitle}>Demand Analysis</div>
      <span style={badge(verdictColor(data.verdict))}>{data.verdict}</span>
      <p style={{ marginTop: 12, lineHeight: 1.6 }}>{data.explanation}</p>
    </div>
  );
}