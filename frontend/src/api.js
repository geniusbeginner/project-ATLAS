const USE_MOCK = true; // ← flip to false when backend is live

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
      "Affordable eco bottle under ₹700",
      "Stylish design in the eco segment",
      "A brand with honest, visible certification",
    ],
    opportunity:
      "Competitors are failing on trust and durability. A certified bamboo bottle with a lid guarantee could own this gap.",
  },
  competitive_position: {
    founder_price: "₹599",
    market_price_range: "₹349 - ₹899",
    verdict: "Well Positioned",
    explanation:
      "At ₹599 you sit in the mid-market sweet spot — below premium brands, above cheap plastic. Defensible if quality justifies it.",
  },
  market_presence: {
    giant_name: "Milton",
    giant_search_score: 82,
    msme_search_score: 18,
    giant_listings: 47,
    msme_listings: 6,
    search_gap_interpretation:
      "Milton dominates search awareness, but your low score reflects zero marketing spend — not zero demand.",
    listing_gap_interpretation:
      "6 listings vs 47 means the eco-niche is genuinely uncrowded — an opening, not a wall.",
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
    gross_margin_per_unit: "₹419",
    margin_percentage: "70%",
    break_even_units: "120 units",
    risk_factors: [
      "Marketplaces take 25-35% commission",
      "Returns average 8-12% in this category",
      "BIS certification costs ₹40,000-80,000 upfront",
    ],
    upside_potential:
      "At 500 units/month, gross profit is roughly ₹2 lakh. Certification unlocks retail chains that could 10x volume.",
  },
  tradeoffs: {