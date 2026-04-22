from fastapi import FastAPI
from pydantic import BaseModel
from typing import List, Dict, Any
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

app = FastAPI()


# ✅ REQUEST MODEL
class RecommendRequest(BaseModel):
    target: str
    products: List[Dict[str, Any]]


@app.get("/")
def home():
    return {"message": "ML Service Running"}


# ✅ SAFE CATEGORY HANDLER
def get_category_text(cat):
    if isinstance(cat, dict):
        return cat.get("product_type", "")
    elif isinstance(cat, list):
        return " ".join([str(c) for c in cat])
    return str(cat)


# ✅ SAFE NUTRITION HANDLER
def get_calories(p):
    nutrition = p.get("nutrition_values", {})

    # if list → take first item
    if isinstance(nutrition, list) and len(nutrition) > 0:
        nutrition = nutrition[0]

    if isinstance(nutrition, dict):
        return nutrition.get("energy", {}).get("value", 9999)

    return 9999


# ✅ FEATURE BUILDER
def build_text(p):
    return (
        p.get("product_name", "") + " " +
        " ".join(p.get("tags", [])) + " " +
        get_category_text(p.get("category")) + " " +
        " ".join(p.get("ingredients", []))
    )


# ✅ HEALTH SCORE
def health_score(p):
    score = 0
    text = build_text(p).lower()

    if "organic" in text:
        score += 2
    if "low fat" in text:
        score += 2
    if "high protein" in text:
        score += 2
    if "sugar" in text:
        score -= 1
    if "artificial" in text:
        score -= 2

    return score


# ✅ MAIN RECOMMENDER
def recommend_products(products, target_name):
    texts = [build_text(p) for p in products]

    if not texts:
        return [], []

    tfidf = TfidfVectorizer()
    matrix = tfidf.fit_transform(texts)

    similarity = cosine_similarity(matrix)

    target_index = next(
        (i for i, p in enumerate(products) if p["product_name"] == target_name),
        None
    )

    if target_index is None:
        return [], []

    scored = []

    for i, p in enumerate(products):
        sim = similarity[target_index][i]
        health = health_score(p)

        final_score = sim + (0.2 * health)

        scored.append({
            "product": p,
            "score": round(float(final_score), 3)
        })

    # sort
    scored = sorted(scored, key=lambda x: x["score"], reverse=True)

    # remove target
    scored = [s for s in scored if s["product"]["product_name"] != target_name]

    # top 4
    top = scored[:4]

    recommendations = [x["product"] for x in top]

    # ✅ GRAPH DATA
    graph_data = [
        {
            "name": x["product"]["product_name"],
            "score": x["score"]
        }
        for x in top
    ]

    return recommendations, graph_data


# ✅ HEALTHIER OPTIONS (FIXED)
def healthier_alternatives(products, target_name):
    target = next((p for p in products if p["product_name"] == target_name), None)

    if not target:
        return []

    target_cal = get_calories(target)

    better = []

    for p in products:
        cal = get_calories(p)

        if cal < target_cal:
            better.append(p)

    return better[:3]


# ✅ API ROUTE
@app.post("/recommend")
def recommend(data: RecommendRequest):
    recs, graph = recommend_products(data.products, data.target)
    better = healthier_alternatives(data.products, data.target)

    return {
        "recommendations": recs,
        "healthier_options": better,
        "similarity_scores": graph
    }