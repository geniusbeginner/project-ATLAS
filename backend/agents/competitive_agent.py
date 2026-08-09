import os
import requests
from dotenv import load_dotenv

load_dotenv()

SERP_URL = "https://serpapi.com/search"
USE_MOCK = False


def _shopping_search(query: str):
    params = {"engine": "google_shopping", "q": query, "gl": "in", "hl": "en", "api_key": os.getenv("SERPAPI_KEY")}
    res = requests.get(SERP_URL, params=params, timeout=15).json()
    return res.get("shopping_results", [])


def competitive_agent(competitor_name: str, product_name: str, category: str) -> dict:
    if USE_MOCK:
        return {
            "competitor_products": [
                {"name": "Milton 1L", "price": "₹349", "source": "Amazon"},
                {"name": "Milton Thermosteel", "price": "₹699", "source": "Flipkart"},
                {"name": "Milton Steel Bottle", "price": "₹899", "source": "Amazon"},
            ],
            "price_range": "₹349 - ₹899",
            "giant_listings": 47,
            "msme_listings": 6,
        }

    competitor_products = []
    price_range = "N/A"
    giant_listings = 0
    msme_listings = 0

    try:
        giant_results = _shopping_search(f"{competitor_name} {category}")
        giant_listings = len(giant_results)
        prices_numeric = []
        for item in giant_results[:5]:
            competitor_products.append({
                "name": item.get("title", "Unknown"),
                "price": item.get("price", "N/A"),
                "source": item.get("source", "N/A"),
            })
            val = item.get("extracted_price")
            if val:
                prices_numeric.append(val)
        if prices_numeric:
            price_range = f"₹{int(min(prices_numeric))} - ₹{int(max(prices_numeric))}"
    except Exception as e:
        print("SerpAPI competitor call failed, using fallback:", e)

    try:
        msme_results = _shopping_search(f"{product_name} {category}")
        msme_listings = len(msme_results)
    except Exception as e:
        print("SerpAPI product call failed, using fallback:", e)

    if not competitor_products:
        competitor_products = [{"name": "No data", "price": "N/A", "source": "N/A"}]

    return {
        "competitor_products": competitor_products,
        "price_range": price_range,
        "giant_listings": giant_listings,
        "msme_listings": msme_listings,
    }


if __name__ == "__main__":
    result = competitive_agent("Milton", "bamboo water bottle", "water bottle")
    import json
    print(json.dumps(result, indent=2, ensure_ascii=False))