# STUB — Person 2 replaces the internals.
# Keep this exact signature and return shape (Contract 2).
# Agents are plain def, NOT async.

def competitive_agent(competitor_name: str, product_name: str, category: str) -> dict:
    return {
        "competitor_products": [
            {"name": "Milton 1L", "price": "Rs 349", "source": "Amazon"},
            {"name": "Milton Thermosteel", "price": "Rs 699", "source": "Flipkart"},
            {"name": "Milton Steel Bottle", "price": "Rs 899", "source": "Amazon"}
        ],
        "price_range": "Rs 349 - Rs 899",
        "giant_listings": 47,
        "msme_listings": 6
    }


# ---- Standalone test ----
if __name__ == "__main__":
    import json
    print(json.dumps(competitive_agent("Milton", "bamboo water bottle", "water bottles"), indent=2))