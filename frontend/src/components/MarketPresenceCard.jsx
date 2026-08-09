import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import { card, cardTitle, badge, verdictColor, colors } from "./styles";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function MarketPresenceCard({ data }) {
  if (!data) return null;

  const chartData = {
    labels: ["Search Score", "Product Listings"],
    datasets: [
      {
        label: data.giant_name,
        data: [data.giant_search_score, data.giant_listings],
        backgroundColor: colors.wine,
      },
      {
        label: "Your Product",
        data: [data.msme_search_score, data.msme_listings],
        backgroundColor: colors.moss,
      },
    ],
  };

  const options = {
    indexAxis: "y",
    responsive: true,
    plugins: {
      legend: { labels: { color: colors.bone } },
    },
    scales: {
      x: { ticks: { color: colors.mist }, grid: { color: colors.line } },
      y: { ticks: { color: colors.mist }, grid: { color: colors.line } },
    },
  };

  return (
    <div style={card}>
      <div style={cardTitle}>Market Presence</div>
      <span style={badge(verdictColor(data.presence_verdict))}>
        {data.presence_verdict}
      </span>

      <div style={{ margin: "16px 0", background: "#FBFAF6", padding: 14, borderRadius: 10, border: `1px solid ${colors.line}` }}>
        <Bar data={chartData} options={options} />
      </div>

      <p style={{ lineHeight: 1.7, marginBottom: 8 }}>
        {data.search_gap_interpretation}
      </p>
      <p style={{ lineHeight: 1.7, marginBottom: 8 }}>
        {data.listing_gap_interpretation}
      </p>
      <p style={{ lineHeight: 1.7, color: colors.mist }}>
        {data.what_this_means_for_founder}
      </p>

      <div style={{ marginTop: 12, fontSize: 12, color: colors.mist, fontStyle: "italic" }}>
        Based on search interest and listing counts, not sales or revenue data.
      </div>
    </div>
  );
}