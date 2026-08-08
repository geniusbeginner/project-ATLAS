# STUB — Person 2 replaces the internals.
# Keep this exact signature and return shape (Contract 2).
# Agents are plain def, NOT async.

def market_agent(product_name: str, competitor_name: str, region: str) -> dict:
    return {
        "trend_score": 68,
        "direction": "Rising",
        "giant_trend_score": 82,
        "buzz_count": 340,
        "headlines": [
            "Eco bottles trending in India",
            "Milton faces quality complaints",
            "D2C brands growing fast"
        ]
    }


# ---- Standalone test ----
if __name__ == "__main__":
    import json
    print(json.dumps(market_agent("bamboo water bottle", "Milton", "IN"), indent=2))