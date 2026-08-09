const USE_MOCK = false;

const MOCK_RESPONSE = {
  demand_analysis: {
    verdict: "Medium",
    explanation:
      "Google Trends shows a score of 68 with a rising direction over 12 months. News buzz of 340 articles suggests growing awareness but not yet mass-market pull. Demand exists but is still building.",
  },
  customer_pain_gaps: {
    top_complaints: [
      "Lid leaks after a few months of use",
      "Not genuinely eco certified",
      "Too expensive for the quality offered",
    ],
    market_gaps: [
      "Affordable eco bottle under 700 rupees",
      "Stylish design in the eco segment",
      "A brand with honest, visible certification",
    ],
    opportunity:
      "Competitors are failing on trust and durability. A certified bamboo bottle with a lid guarantee could own this gap.",
  },
  competitive_position: {
    founder_price: "599 rupees",
    market_price_range: "349 to 899 rupees",
    verdict: "Well Positioned",
    explanation:
      "At 599 rupees you sit in the mid-market sweet spot, below premium brands, above cheap plastic. Defensible if quality justifies it.",
  },
  market_presence: {
    giant_name: "Milton",
    giant_search_score: 82,
    msme_search_score: 18,
    giant_listings: 47,
    msme_listings: 6,
    search_gap_interpretation:
      "Milton dominates search awareness, but your low score reflects zero marketing spend, not zero demand.",
    listing_gap_interpretation:
      "6 listings vs 47 means the eco niche is genuinely uncrowded, an opening, not a wall.",
    presence_verdict: "Opportunity",
    what_this_means_for_founder:
      "Low visibility is a marketing problem, not a demand problem. It is fixable with focused positioning.",
  },
  scalability: {
    verdict: "Medium",
    explanation:
      "The product can scale, but bamboo sourcing needs a reliable supplier network before pushing for growth.",
  },
  profit_and_loss: {
    gross_margin_per_unit: "419 rupees",
    margin_percentage: "70%",
    break_even_units: "120 units",
    risk_factors: [
      "Marketplaces take 25-35% commission",
      "Returns average 8-12% in this category",
      "BIS certification costs 40,000 to 80,000 rupees upfront",
    ],
    upside_potential:
      "At 500 units per month, gross profit is roughly 2 lakh rupees. Certification unlocks retail chains that could 10x volume.",
  },
  tradeoffs: {
    to_proceed: [
      "Strong 70% margins absorb early mistakes",
      "Competitor quality gap is real and exploitable",
      "Trend is rising, early mover advantage exists now",
    ],
    to_reconsider: [
      "BIS certification needed before serious retail",
      "Giant can copy and undercut within 6 months",
      "Bamboo sourcing is regionally inconsistent",
    ],
    key_tradeoff:
      "Strong margins and a real gap exist, but certification costs and the giant's threat mean the window to build brand loyalty is narrow.",
  },
  optimization_roadmap: {
    immediate_actions: [
      "Get 50 deposit commitments on Instagram before spending anything",
      "Get a BIS certification quote this week",
      "Order 20 prototypes, not 500",
    ],
    product_improvements: [
      "Add a visible eco certification badge on the bottle",
      "Offer a free 1 year lid replacement, costs 30 rupees, builds loyalty",
    ],
    pricing_strategy:
      "Launch at 549 rupees as a founding discount for the first 100 reviews, then move to 599.",
    launch_strategy:
      "Start D2C via Instagram and WhatsApp only. Target Chennai, Bangalore, Mumbai eco communities. Get 100 real sales before touching marketplaces.",
  },
};

export async function analyzeProduct(formData) {
  if (USE_MOCK) {
    await new Promise((r) => setTimeout(r, 800));
    return MOCK_RESPONSE;
  }

  const res = await fetch("http://localhost:8000/analyze", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  });

  if (!res.ok) {
    throw new Error("Backend error: " + res.status);
  }
  return res.json();
}