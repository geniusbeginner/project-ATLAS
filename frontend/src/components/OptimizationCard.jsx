import { card, cardTitle, colors } from "./styles";

export default function OptimizationCard({ data }) {
  if (!data) return null;

  const section = (title, items) => (
    <div style={{ marginBottom: 16 }}>
      <div style={{ fontSize: 13, color: colors.mist, marginBottom: 8 }}>{title}</div>
      {items.map((x, i) => (
        <div key={i} style={{ marginBottom: 6, lineHeight: 1.6 }}>{"\u2022"} {x}</div>
      ))}
    </div>
  );

  return (
    <div style={card}>
      <div style={cardTitle}>Optimization Roadmap</div>
      {section("Immediate Actions", data.immediate_actions)}
      {section("Product Improvements", data.product_improvements)}

      <div style={{ marginBottom: 14 }}>
        <div style={{ fontSize: 13, color: colors.mist, marginBottom: 5 }}>
          Pricing Strategy
        </div>
        <p style={{ lineHeight: 1.7 }}>{data.pricing_strategy}</p>
      </div>

      <div>
        <div style={{ fontSize: 13, color: colors.mist, marginBottom: 5 }}>
          Launch Strategy
        </div>
        <p style={{ lineHeight: 1.7 }}>{data.launch_strategy}</p>
      </div>
    </div>
  );
}