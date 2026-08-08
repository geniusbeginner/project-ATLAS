from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import asyncio

from agents.market_agent import market_agent
from agents.customer_agent import customer_agent
from agents.competitive_agent import competitive_agent
from llm.groq_engine import call_groq

app = FastAPI(title="Project ATLAS")

# Let the React frontend (localhost:3000) call this backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


# ---- Contract 1: exactly these fields, exact names ----
class ProductInput(BaseModel):
    product_name: str
    price: str
    manufacturing_cost: str
    category: str
    target_audience: str
    competitor_name: str
    region: str


@app.get("/")
def health():
    return {"status": "ATLAS backend running"}


@app.post("/analyze")
async def analyze(data: ProductInput):

    # Run all 3 blocking agents in parallel using threads
    market, customer, competitive = await asyncio.gather(
        asyncio.to_thread(market_agent, data.product_name, data.competitor_name, data.region),
        asyncio.to_thread(customer_agent, data.product_name, data.competitor_name),
        asyncio.to_thread(competitive_agent, data.competitor_name, data.product_name, data.category),
    )

    # Inject the competitor's name so the LLM engine has it
    market["giant_name"] = data.competitor_name

    # Generate the full report
    report = call_groq(
        data.product_name,
        data.price,
        data.manufacturing_cost,
        data.category,
        data.target_audience,
        data.region,
        market,
        customer,
        competitive,
    )

    return report