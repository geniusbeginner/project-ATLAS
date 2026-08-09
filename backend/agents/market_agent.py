import os
import time
import requests
from pytrends.request import TrendReq
from dotenv import load_dotenv

load_dotenv()

USE_MOCK = True


def market_agent(product_name: str, competitor_name: str, region: str) -> dict:
    """
    Contract 2 — market_agent.
    Measures category popularity (product_name) and the competitor's
    own standalone popularity, as two SEPARATE Google Trends calls —
    never batched together, since batching a broad category term
    against a single brand name unfairly deflates the brand's score.
    Never crashes; returns fallback values on any failure.
    """

    if USE_MOCK:
        return {
            "trend_score": 68,
            "direction": "Rising",
            "giant_trend_score": 82,
            "buzz_count": 340,
            "headlines": [
                "Eco bottles trending in India",
                "Milton faces quality complaints",
                "D2C brands growing fast",
            ],
        }

    trend_score = 50
    giant_trend_score = 70
    direction = "Stable"

    # ---- Call 1: category/product popularity, standalone ----
    try:
        pytrends = TrendReq(hl="en-US", tz=330)
        pytrends.build_payload([product_name], geo=region, timeframe="today 12-m")
        df = pytrends.interest_over_time()
        if not df.empty:
            trend_score = int(df[product_name].mean())
            recent = df[product_name].tail(4).mean()
            older = df[product_name].head(4).mean()
            direction = (
                "Rising" if recent > older
                else "Declining" if recent < older
                else "Stable"
            )
    except Exception as e:
        print("pytrends category call failed, using fallback:", e)

    # ---- Call 2: competitor's OWN standalone popularity (separate query) ----
    try:
        pytrends2 = TrendReq(hl="en-US", tz=330)
        pytrends2.build_payload([competitor_name], geo=region, timeframe="today 12-m")
        df2 = pytrends2.interest_over_time()
        if not df2.empty:
            giant_trend_score = int(df2[competitor_name].mean())
    except Exception as e:
        print("pytrends competitor call failed, using fallback:", e)

    # ---- NewsAPI: category buzz ----
    buzz_count = 0
    headlines = ["No news found", "No news found", "No news found"]
    try:
        key = os.getenv("NEWSAPI_KEY")
        url = "https://newsapi.org/v2/everything"
        params = {
            "q": product_name,
            "language": "en",
            "sortBy": "relevancy",
            "pageSize": 5,
            "apiKey": key,
        }
        res = requests.get(url, params=params, timeout=10).json()
        if res.get("status") == "ok":
            buzz_count = res.get("totalResults", 0)
            titles = [a["title"] for a in res.get("articles", [])[:3]]
            while len(titles) < 3:
                titles.append("No news found")
            headlines = titles
    except Exception as e:
        print("NewsAPI failed, using fallback:", e)

    return {
        "trend_score": trend_score,
        "direction": direction,
        "giant_trend_score": giant_trend_score,
        "buzz_count": buzz_count,
        "headlines": headlines,
    }


# ---- Standalone test ----
if __name__ == "__main__":
    result = market_agent("bamboo water bottle", "Milton", "IN")
    import json
    print(json.dumps(result, indent=2, ensure_ascii=False))