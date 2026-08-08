import os
import json
from groq import Groq
from dotenv import load_dotenv

load_dotenv()


MODEL = "openai/gpt-oss-20b"


def call_groq(product_name, price, manufacturing_cost,
              category, target_audience, region,
              market_data, customer_data, competitive_data):
    """
    Takes all 3 agents' outputs, returns the full 8-section
    report as a dict matching Contract 3. Never crashes —
    returns a valid fallback structure if anything fails.
    """

    client = Groq(api_key=os.getenv("GROQ_API_KEY"))

    prompt = f"""
You are a senior product market analyst.
A founder submitted their product idea for validation.
Analyse it honestly using ONLY the data provided below.

FOUNDER INPUTS
Product            : {product_name}
Selling Price      : {price}
Manufacturing Cost : {manufacturing_cost}
Category           : {category}
Target Audience    : {target_audience}
Region             : {region}

MARKET DATA
Product trend score    : {market_data['trend_score']}/100
Competitor trend score : {market_data['giant_trend_score']}/100
Trend direction        : {market_data['direction']}
News buzz count        : {market_data['buzz_count']}
Headlines              : {market_data['headlines']}

CUSTOMER DATA
Complaints about existing products : {customer_data['complaints']}
Gaps people are asking for         : {customer_data['gaps']}

COMPETITIVE DATA
Competitor products : {competitive_data['competitor_products']}
Price range         : {competitive_data['price_range']}
Competitor listings : {competitive_data['giant_listings']}
Your listings       : {competitive_data['msme_listings']}

Return ONLY a JSON object with EXACTLY these keys and structure:

{{
  "demand_analysis": {{ "verdict": "High/Medium/Low", "explanation": "" }},
  "customer_pain_gaps": {{ "top_complaints": ["","",""], "market_gaps": ["","",""], "opportunity": "" }},
  "competitive_position": {{ "founder_price": "", "market_price_range": "", "verdict": "Underpriced/Overpriced/Well Positioned", "explanation": "" }},
  "market_presence": {{ "giant_name": "", "giant_search_score": 0, "msme_search_score": 0, "giant_listings": 0, "msme_listings": 0, "search_gap_interpretation": "", "listing_gap_interpretation": "", "presence_verdict": "Dominated/Competitive/Opportunity", "what_this_means_for_founder": "" }},
  "scalability": {{ "verdict": "High/Medium/Low", "explanation": "" }},
  "profit_and_loss": {{ "gross_margin_per_unit": "", "margin_percentage": "", "break_even_units": "", "risk_factors": ["","",""], "upside_potential": "" }},
  "tradeoffs": {{ "to_proceed": ["","",""], "to_reconsider": ["","",""], "key_tradeoff": "" }},
  "optimization_roadmap": {{ "immediate_actions": ["","",""], "product_improvements": ["",""], "pricing_strategy": "", "launch_strategy": "" }}
}}

RULES:
- Return ONLY the JSON. No text before or after it.
- Use the actual data given. Be specific, not generic.
- Calculate profit_and_loss using the exact selling price and
  manufacturing cost. Assume Rs 50,000 startup cost for break-even.
- For "tradeoffs" give NO final verdict — only honest pros and cons
  so the founder decides.
"""

    try:
        response = client.chat.completions.create(
            model=MODEL,
            messages=[{"role": "user", "content": prompt}],
            temperature=0.3,
            response_format={"type": "json_object"}  # forces valid JSON
        )
        raw = response.choices[0].message.content
        report = json.loads(raw)
    except Exception as e:
        print("LLM ERROR:", e)
        report = _fallback_report(product_name, price)

    # ---- FORCE real numbers (never trust the LLM with pure data) ----
    report["market_presence"]["giant_name"] = market_data.get("giant_name", "Competitor")
    report["market_presence"]["giant_search_score"] = market_data["giant_trend_score"]
    report["market_presence"]["msme_search_score"] = market_data["trend_score"]
    report["market_presence"]["giant_listings"] = competitive_data["giant_listings"]
    report["market_presence"]["msme_listings"] = competitive_data["msme_listings"]
    report["competitive_position"]["founder_price"] = str(price)
    report["competitive_position"]["market_price_range"] = competitive_data["price_range"]

    # ---- FORCE profit_and_loss fields to strings (contract requires str) ----
    pnl = report["profit_and_loss"]
    pnl["gross_margin_per_unit"] = str(pnl["gross_margin_per_unit"])
    pnl["margin_percentage"] = str(pnl["margin_percentage"])
    pnl["break_even_units"] = str(pnl["break_even_units"])

    # ---- FORCE risk_factors to exactly 3 items (contract requires 3) ----
    risks = pnl["risk_factors"]
    while len(risks) < 3:
        risks.append("N/A")
    pnl["risk_factors"] = risks[:3]

    return report


def _fallback_report(product_name, price):
    """Valid Contract-3 shape so the frontend never breaks."""
    blank3 = ["Data unavailable", "Data unavailable", "Data unavailable"]
    return {
        "demand_analysis": {"verdict": "Medium", "explanation": "Analysis unavailable - showing fallback."},
        "customer_pain_gaps": {"top_complaints": blank3, "market_gaps": blank3, "opportunity": "Data unavailable"},
        "competitive_position": {"founder_price": str(price), "market_price_range": "N/A", "verdict": "Well Positioned", "explanation": "Data unavailable"},
        "market_presence": {"giant_name": "Competitor", "giant_search_score": 0, "msme_search_score": 0, "giant_listings": 0, "msme_listings": 0, "search_gap_interpretation": "Data unavailable", "listing_gap_interpretation": "Data unavailable", "presence_verdict": "Competitive", "what_this_means_for_founder": "Data unavailable"},
        "scalability": {"verdict": "Medium", "explanation": "Data unavailable"},
        "profit_and_loss": {"gross_margin_per_unit": "N/A", "margin_percentage": "N/A", "break_even_units": "N/A", "risk_factors": blank3, "upside_potential": "Data unavailable"},
        "tradeoffs": {"to_proceed": blank3, "to_reconsider": blank3, "key_tradeoff": "Data unavailable"},
        "optimization_roadmap": {"immediate_actions": blank3, "product_improvements": ["Data unavailable", "Data unavailable"], "pricing_strategy": "Data unavailable", "launch_strategy": "Data unavailable"}
    }


# ---- Standalone test (run this file directly) ----
if __name__ == "__main__":
    mock_market = {
        "trend_score": 68, "direction": "Rising",
        "giant_trend_score": 82, "buzz_count": 340,
        "giant_name": "Milton",
        "headlines": ["Eco bottles trending", "Milton complaints rise", "D2C growing"]
    }
    mock_customer = {
        "complaints": ["Lid leaks", "Not eco certified", "Overpriced"],
        "gaps": ["Affordable eco option", "Stylish design", "Honest certification"]
    }
    mock_competitive = {
        "competitor_products": [{"name": "Milton 1L", "price": "Rs 349", "source": "Amazon"}],
        "price_range": "Rs 349 - Rs 899",
        "giant_listings": 47,
        "msme_listings": 6
    }
    result = call_groq(
        "Bamboo Water Bottle", "599", "180",
        "water bottles", "eco conscious millennials", "India",
        mock_market, mock_customer, mock_competitive
    )
    print(json.dumps(result, indent=2, ensure_ascii=False))