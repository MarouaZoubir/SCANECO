# backend/main.py
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Any, Dict, List
from compute_scores import computeGlobalScore, computeProductScore

app = FastAPI()

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # ou ["*"] pour debug
    allow_methods=["*"],
    allow_headers=["*"],
)

# Définition des modèles Pydantic
class Product(BaseModel):
    name: str
    # ajoute ici d'autres champs si nécessaire
    # ex: description: str

class Provider(BaseModel):
    id: str
    data: Dict[str, Any]

@app.post("/score/provider")
async def score_provider(provider: Provider):
    # Validation simple pour s'assurer que "data" contient bien "products"
    products = provider.data.get("products", [])
    if not isinstance(products, list):
        products = []

    global_score = computeGlobalScore(provider.data)
    products_scores = [
        {**p, "score_durabilite": {"score_global": computeProductScore(p)}} 
        for p in products
    ]

    return {"score_global": global_score, "products": products_scores}
