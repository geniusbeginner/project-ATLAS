# STUB — Person 2 replaces the internals.
# Keep this exact signature and return shape (Contract 2).
# Agents are plain def, NOT async.

def customer_agent(product_name: str, competitor_name: str) -> dict:
    return {
        "complaints": [
            "Lid leaks after a few months",
            "Not genuinely eco certified",
            "Too expensive for the quality"
        ],
        "gaps": [
            "Affordable eco bottle under 700",
            "Stylish design in eco segment",
            "Brand with honest certification"
        ]
    }


# ---- Standalone test ----
if __name__ == "__main__":
    import json
    print(json.dumps(customer_agent("bamboo water bottle", "Milton"), indent=2))