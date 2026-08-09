import { useState } from "react";
import { analyzeProduct } from "./api";
import DemandCard from "./components/DemandCard";
import CustomerCard from "./components/CustomerCard";
import CompetitiveCard from "./components/CompetitiveCard";
import MarketPresenceCard from "./components/MarketPresenceCard";
import TradeoffsCard from "./components/TradeoffsCard";
import OptimizationCard from "./components/OptimizationCard";
import { card, cardTitle, badge, verdictColor, colors, fontSerif, fontSans } from "./components/styles";

const EMPTY = {
  product_name: "",
  price: "",
  manufacturing_cost: "",
  category: "",
  target_audience: "",
  competitor_name: "",
  region: "IN",
};

const inputStyle = {
  width: "100%",
  padding: "11px 12px",
  marginBottom: "10px",
  background: colors.ink,
  border: `1px solid ${colors.line}`,
  borderRadius: "8px",
  color: colors.bone,
  fontFamily: fontSans,
  fontSize: "14px",
};

export default function App() {
  const [form, setForm] = useState(EMPTY);
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async () => {
    setLoading(true);
    setError("");
    setReport(null);
    try {
      const result = await analyzeProduct(form);
      setReport(result);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: colors.ink,
        color: colors.bone,
        fontFamily: fontSans,
        padding: "32px 24px",
      }}
    >
      <div style={{ maxWidth: 820, margin: "0 auto" }}>
        <h1
          style={{
            fontFamily: fontSerif,
            fontStyle: "italic",
            fontWeight: 500,
            fontSize: "34px",
            letterSpacing: "0.3px",
            marginBottom: 4,
          }}
        >
          Project ATLAS
        </h1>
        <p style={{ color: colors.mist, marginTop: 0, marginBottom: 24 }}>
          Validate your physical product before spending on manufacturing.
        </p>

        <div style={card}>
          <div style={cardTitle}>Product Details</div>
          <input style={inputStyle} placeholder="Product name" value={form.product_name} onChange={update("product_name")} />
          <input style={inputStyle} placeholder="Selling price (e.g. 599)" value={form.price} onChange={update("price")} />
          <input style={inputStyle} placeholder="Manufacturing cost (e.g. 180)" value={form.manufacturing_cost} onChange={update("manufacturing_cost")} />
          <input style={inputStyle} placeholder="Category (e.g. water bottles)" value={form.category} onChange={update("category")} />
          <input style={inputStyle} placeholder="Target audience" value={form.target_audience} onChange={update("target_audience")} />
          <input style={inputStyle} placeholder="Main competitor (e.g. Milton)" value={form.competitor_name} onChange={update("competitor_name")} />
          <input style={inputStyle} placeholder="Region (default IN)" value={form.region} onChange={update("region")} />

          <button
            onClick={submit}
            disabled={loading}
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "4px",
              background: loading ? colors.line : colors.brass,
              color: loading ? colors.mist : colors.ink,
              border: "none",
              borderRadius: "8px",
              fontFamily: fontSans,
              fontSize: "15px",
              fontWeight: 700,
              letterSpacing: "0.2px",
              cursor: loading ? "default" : "pointer",
            }}
          >
            {loading ? "Analyzing..." : "Analyze Product"}
          </button>
        </div>

        {error && (
          <div style={{ ...card, border: `1px solid ${colors.wine}`, color: colors.wine }}>
            {error}
          </div>
        )}

        {report && (
          <div>
            <DemandCard data={report.demand_analysis} />
            <CustomerCard data={report.customer_pain_gaps} />
            <CompetitiveCard data={report.competitive_position} />
            <MarketPresenceCard data={report.market_presence} />

            <div style={card}>
              <div style={cardTitle}>Scalability</div>
              <span style={badge(verdictColor(report.scalability.verdict))}>
                {report.scalability.verdict}
              </span>
              <p style={{ marginTop: 12, lineHeight: 1.6 }}>
                {report.scalability.explanation}
              </p>
            </div>

            <div style={card}>
              <div style={cardTitle}>Profit and Loss Estimate</div>
              <div style={{ display: "flex", gap: 24, flexWrap: "wrap", marginBottom: 12 }}>
                <Stat label="Margin / Unit" value={report.profit_and_loss.gross_margin_per_unit} />
                <Stat label="Margin %" value={report.profit_and_loss.margin_percentage} />
                <Stat label="Break-even" value={report.profit_and_loss.break_even_units} />
              </div>
              <div style={{ fontSize: 13, color: colors.wine, marginBottom: 6 }}>
                Risk Factors
              </div>
              {report.profit_and_loss.risk_factors.map((r, i) => (
                <div key={i} style={{ marginBottom: 5, lineHeight: 1.5 }}>{"\u2022"} {r}</div>
              ))}
              <p style={{ marginTop: 10, lineHeight: 1.6, color: colors.mist }}>
                {report.profit_and_loss.upside_potential}
              </p>
            </div>

            <TradeoffsCard data={report.tradeoffs} />
            <OptimizationCard data={report.optimization_roadmap} />
          </div>
        )}
      </div>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div>
      <div style={{ fontSize: 12, color: colors.mist }}>{label}</div>
      <div style={{ fontSize: 20, fontWeight: 700, fontFamily: fontSerif }}>{value}</div>
    </div>
  );
}