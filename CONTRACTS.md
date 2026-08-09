# CONTRACTS.md — Project ATLAS

**This file is the single source of truth. If anyone's AI suggests a different
key name, shape, or signature — this file wins, not the AI.**

Do not edit any contract below unless all team members agree and everyone
pulls the change. A silent edit here breaks integration for everyone.

---

## Team Split

| Person | Owns | API keys |
|--------|------|----------|
| Person 1 | `backend/main.py`, `backend/llm/groq_engine.py` + repo setup | Groq |
| Person 2 | `backend/agents/market_agent.py`, `customer_agent.py`, `competitive_agent.py` | NewsAPI, Reddit, SerpAPI |
| Person 3 | `frontend/src/App.js`, `api.js`, all `components/*.jsx` | none |

---

## Universal Standards (everyone, no exceptions)

```
Python   : 3.11 or 3.14      (check: python --version)
Node     : 18 or 20          (check: node --version)
LLM model: "openai/gpt-oss-20b"    (nobody changes this string)
Region   : "IN" for pytrends, "in" for SerpAPI
Currency : always Rs
Agents   : plain def, NOT async def (backend runs them in threads)
Secrets  : real keys go in .env ONLY — .env is NEVER committed
```

NOTE ON PYTHON: 3.11 and 3.14 both work, BUT you MUST use the pinned
groq==1.6.0 below. The older groq==0.9.0 crashes on Python 3.14 with a
"proxies" error. If in doubt, just run: pip install --upgrade groq httpx

Pinned `requirements.txt` (identical on all machines):

```
fastapi==0.111.0
uvicorn==0.29.0
pytrends==4.9.2
praw==7.7.1
requests==2.31.0
groq==1.6.0
httpx==0.28.1
python-dotenv==1.0.1
```

---

## Contract 1 — Input (form sends → main.py receives)

Field names must match EXACTLY on both sides or FastAPI returns 422.

```python
{
    "product_name"       : str,
    "price"              : str,
    "manufacturing_cost" : str,
    "category"           : str,
    "target_audience"    : str,
    "competitor_name"    : str,
    "region"             : str
}
```

---

## Contract 2 — Agent outputs (Person 2 guarantees these exactly)

All three agents are plain `def`. Each MUST return its exact shape even on
API failure (return fallback values, never crash, never return None).

```python
# market_agent(product_name, competitor_name, region) -> dict
{
    "trend_score"       : int,      # 0-100
    "direction"         : str,      # "Rising" / "Declining" / "Stable"
    "giant_trend_score" : int,      # 0-100
    "buzz_count"        : int,
    "headlines"         : [str, str, str]   # always exactly 3
}

# customer_agent(product_name, competitor_name, category) -> dict
{
    "complaints": [str, str, str],  # always exactly 3
    "gaps"      : [str, str, str]   # always exactly 3
}

# competitive_agent(competitor_name, product_name, category) -> dict
{
    "competitor_products": [ {"name": str, "price": str, "source": str}, ... ],
    "price_range"        : str,     # e.g. "Rs 349 - Rs 899" or "N/A"
    "giant_listings"     : int,
    "msme_listings"      : int
}
```

Note: `main.py` injects `market["giant_name"] = competitor_name` after the
agents run, so `groq_engine` has the competitor name available.

---

## Contract 3 — Final JSON (Person 1 produces → Person 3 consumes)

Every key below must be present. Person 3's cards read these keys directly.
All values are STRINGS except the market_presence numbers and the counts.
groq_engine forces the number fields to the correct type before returning.

```json
{
  "demand_analysis":      { "verdict": "High/Medium/Low", "explanation": "string" },
  "customer_pain_gaps":   { "top_complaints": ["s","s","s"], "market_gaps": ["s","s","s"], "opportunity": "string" },
  "competitive_position": { "founder_price": "string", "market_price_range": "string", "verdict": "Underpriced/Overpriced/Well Positioned", "explanation": "string" },
  "market_presence":      { "giant_name": "string", "giant_search_score": 0, "msme_search_score": 0, "giant_listings": 0, "msme_listings": 0, "search_gap_interpretation": "string", "listing_gap_interpretation": "string", "presence_verdict": "Dominated/Competitive/Opportunity", "what_this_means_for_founder": "string" },
  "scalability":          { "verdict": "High/Medium/Low", "explanation": "string" },
  "profit_and_loss":      { "gross_margin_per_unit": "string", "margin_percentage": "string", "break_even_units": "string", "risk_factors": ["s","s","s"], "upside_potential": "string" },
  "tradeoffs":            { "to_proceed": ["s","s","s"], "to_reconsider": ["s","s","s"], "key_tradeoff": "string" },
  "optimization_roadmap": { "immediate_actions": ["s","s","s"], "product_improvements": ["s","s"], "pricing_strategy": "string", "launch_strategy": "string" }
}
```

---

## Contract 4 — Folder structure (frozen — nobody renames anything)

```
project-atlas/
├── CONTRACTS.md
├── HANDOFF.md
├── backend/
│   ├── main.py
│   ├── agents/
│   │   ├── __init__.py
│   │   ├── market_agent.py
│   │   ├── customer_agent.py
│   │   └── competitive_agent.py
│   ├── llm/
│   │   ├── __init__.py
│   │   └── groq_engine.py
│   ├── requirements.txt
│   ├── .env.example
│   └── .gitignore
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── DemandCard.jsx
    │   │   ├── CustomerCard.jsx
    │   │   ├── CompetitiveCard.jsx
    │   │   ├── MarketPresenceCard.jsx
    │   │   ├── TradeoffsCard.jsx
    │   │   ├── OptimizationCard.jsx
    │   │   └── styles.js
    │   ├── App.js
    │   └── api.js
    └── package.json
```

---

## AI Context Block — paste at the START of every AI chat, every shift

```
I'm working on a team project called Project ATLAS. We work on separate
machines with separate AI assistants, so consistency is critical.

NON-NEGOTIABLE RULES:
1. Never change any function signature I give you.
2. Never rename any dict key or JSON key.
3. Return shapes EXACTLY as specified — no extra keys, none missing.
4. Load all secrets via os.getenv() — never hardcode keys.
5. Every function must include a standalone test block
   (if __name__ == "__main__") so I can test it in isolation.
6. Every function must handle failure gracefully — on any API error,
   return the correct shape with fallback values. Never crash, never
   return None.
7. Agents are plain def, NOT async def.
8. Currency is Rs. Model is openai/gpt-oss-20b. Region is IN.

[then paste the relevant contracts from CONTRACTS.md]

Now help me with: [my file]
```

---

## Git Discipline

```
main       → always working, never push directly
person1    → Person 1's branch
person2    → Person 2's branch
person3    → Person 3's branch

Start of work:  git checkout main && git pull && git checkout personX && git merge main
End of work:    git add . && git commit -m "..." && git push
Merging:        Person 1 merges all three branches into main at integration
```

---

## Integration Steps (when all 3 are done)

```bash
# 1. Merge (Person 1)
git checkout main
git merge person1 && git merge person2 && git merge person3
git push

# 2. Backend up
cd backend
pip install -r requirements.txt
cp .env.example .env        # fill ALL keys
uvicorn main:app --reload   # -> http://127.0.0.1:8000/docs

# 3. Frontend up (new terminal)
cd frontend
npm install
# set USE_MOCK = false in src/api.js
npm start                   # -> http://localhost:3000

# 4. Smoke test — 3 products
#    Bamboo Water Bottle / 599 / cost 180 / competitor Milton
#    Handmade Candle / 450 / cost 120 / competitor Fabindia
#    Protein Bar / 80 / cost 30 / competitor RiteBite
```

---

## Fast Failure Guide

```
422 error       → form field names != Contract 1 names
500 error       → an agent crashed; run each agent standalone to find it
blank cards     → JSON keys != Contract 3 keys; console.log(report) & compare
bad JSON        → groq_engine clean step failed; print raw before parsing
pytrends 429    → rate-limited; market_agent must return fallback, not crash
CORS error      → check CORSMiddleware allow_origins=["*"] is in main.py
SerpAPI 0 left  → 100 searches/month cap hit; use stub agent for volume testing
proxies error   → old groq on Python 3.14; run: pip install --upgrade groq httpx
```
