import os
import requests
from dotenv import load_dotenv

load_dotenv()

SERP_URL = "https://serpapi.com/search"

# ---- Set this to True to skip real API calls and save SerpAPI credits ----
USE_MOCK = False


def _google_search(query: str):
    """One Google Search call via SerpAPI. Returns organic_results list."""
    params = {
        "engine": "google",
        "q": query,
        "gl": "in",
        "hl": "en",
        "api_key": os.getenv("SERPAPI_KEY"),
    }
    res = requests.get(SERP_URL, params=params, timeout=15).json()
    return res.get("organic_results", [])


def customer_agent(product_name: str, competitor_name: str) -> dict:
    """
    Contract 2 — customer_agent.
    Uses SerpAPI (Google Search) to find complaints about the
    competitor and gaps people want. Always returns exactly
    3 complaints and 3 gaps. Never crashes.
    """

    # ---- MOCK MODE: skip real API calls entirely ----
    if USE_MOCK:
        return {
            "complaints": [
                "Lid leaks after a few months of use",
                "Not genuinely eco certified",
                "Too expensive for the quality offered",
            ],
            "gaps": [
                "Affordable eco bottle under 700",
                "Stylish design in eco segment",
                "Brand with honest, visible certification",
            ],
        }

    # ---- REAL MODE: actual SerpAPI calls (uses credits) ----
    complaints = []
    gaps = []

    try:
        results = _google_search(f"{competitor_name} {product_name} complaints reviews problem")
        for item in results[:5]:
            snippet = item.get("snippet")
            if snippet and snippet not in complaints:
                complaints.append(snippet)
            if len(complaints) >= 3:
                break
    except Exception as e:
        print("SerpAPI complaints search failed, using fallback:", e)

    try:
        results = _google_search(f"{product_name} best affordable alternative wish list")
        for item in results[:5]:
            snippet = item.get("snippet")
            if snippet and snippet not in gaps:
                gaps.append(snippet)
            if len(gaps) >= 3:
                break
    except Exception as e:
        print("SerpAPI gaps search failed, using fallback:", e)

    while len(complaints) < 3:
        complaints.append("No complaint data found")
    while len(gaps) < 3:
        gaps.append("No gap data found")

    return {
        "complaints": complaints[:3],
        "gaps": gaps[:3],
    }


# ---- Standalone test ----
if __name__ == "__main__":
    result = customer_agent("bamboo water bottle", "Milton")
    import json
    print(json.dumps(result, indent=2, ensure_ascii=False))