from fastapi import FastAPI
from pydantic import BaseModel
from typing import List, Dict, Any
import requests
import re
from collections import Counter

# ML
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

app = FastAPI()

YOUTUBE_API_KEY = "AIzaSyDDvZt8MoLu63BUyjo5P8ZnnVmQB-RRysg"


# ================================
# 📦 REQUEST MODEL
# ================================
class RecommendRequest(BaseModel):
    target: str
    products: List[Dict[str, Any]]


@app.get("/")
def home():
    return {"message": "Hybrid ML + Recipe Engine Running 🚀"}


# ================================
# 🎥 YOUTUBE FETCH (FAST)
# ================================
def get_youtube_recipes(query: str, limit=6):
    url = "https://www.googleapis.com/youtube/v3/search"

    params = {
        "part": "snippet",
        "q": query,
        "key": YOUTUBE_API_KEY,
        "maxResults": limit,
        "type": "video"
    }

    try:
        res = requests.get(url, params=params, timeout=3)
        data = res.json()

        videos = []

        for item in data.get("items", []):
            videos.append({
                "title": item["snippet"]["title"],
                "videoId": item["id"]["videoId"],
                "thumbnail": item["snippet"]["thumbnails"]["medium"]["url"],
                "url": f"https://www.youtube.com/watch?v={item['id']['videoId']}"
            })

        return videos

    except Exception as e:
        print("YT ERROR:", e)
        return []


# ================================
# 🧠 CLEAN TEXT
# ================================
def simplify(text):
    text = text.lower()
    text = re.sub(r'\(.*?\)', '', text)
    text = re.sub(r'\d+%?', '', text)

    replace_map = {
        "chickpea": "besan",
        "gram": "",
        "flour": "",
        "atta": "wheat",
        "lentils": "dal",
        "split": "",
        "whole": "",
        "premium": "",
        "raw": ""
    }

    for k, v in replace_map.items():
        text = text.replace(k, v)

    return re.sub(r'\s+', ' ', text).strip()


# ================================
# 🥗 EXTRACT STAPLES (FROM SCHEMA)
# ================================
def extract_staples(products):
    staples = []

    for p in products:
        cat = p.get("category", {})

        # ✅ ONLY STAPLES FROM YOUR SCHEMA
        if isinstance(cat, dict) and cat.get("type") == "staples":
            name = simplify(p.get("product_name", ""))
            if name:
                staples.append(name)

            for ing in p.get("ingredients", []):
                cleaned = simplify(ing)
                if cleaned:
                    staples.append(cleaned)

    count = Counter(staples)
    top = [item for item, _ in count.most_common(5)]

    print("🥗 TOP STAPLES:", top)

    return top


# ================================
# 🔥 PERSONALIZED RECIPES (ML)
# ================================
def get_personalized_recipes(staples):
    if not staples:
        return []

    queries = [f"{s} indian recipe" for s in staples[:2]]

    results = []

    for q in queries:
        res = get_youtube_recipes(q, limit=3)
        results.extend(res)

    return results


# ================================
# 🔥 TRENDING RECIPES (API)
# ================================
def get_trending_recipes():
    queries = [
        "healthy indian breakfast",
        "high protein indian recipes",
        "quick indian dinner healthy"
    ]

    results = []

    for q in queries:
        res = get_youtube_recipes(q, limit=3)
        results.extend(res)

    return results


# ================================
# 🍽️ RECIPE ENGINE ROUTE
# ================================
@app.post("/recipe-recommend")
def recipe_recommend(data: RecommendRequest):

    products = data.products

    print("📦 PRODUCTS:", len(products))

    staples = extract_staples(products)

    personal = get_personalized_recipes(staples)
    trending = get_trending_recipes()

    # fallback
    if not personal and not trending:
        trending = get_youtube_recipes("easy indian recipes", limit=10)

    # remove duplicates
    seen = set()
    final = []

    for r in personal + trending:
        if r["videoId"] not in seen:
            seen.add(r["videoId"])
            final.append(r)

    return {
        "recipes": final[:20]
    }


# ================================
# 🧠 PRODUCT ML ENGINE
# ================================
def build_text(p):
    return (
        p.get("product_name", "") + " " +
        " ".join(p.get("tags", [])) + " " +
        str(p.get("category", "")) + " " +
        " ".join(p.get("ingredients", []))
    )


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

    # ✅ fallback if no target
    if target_index is None:
        return products[:20], []

    scored = []

    for i, p in enumerate(products):
        sim = similarity[target_index][i]

        scored.append({
            "product": p,
            "score": round(float(sim), 3)
        })

    scored = sorted(scored, key=lambda x: x["score"], reverse=True)
    scored = [s for s in scored if s["product"]["product_name"] != target_name]

    top = scored[:20]

    recommendations = [x["product"] for x in top]

    graph_data = [
        {"name": x["product"]["product_name"], "score": x["score"]}
        for x in top
    ]

    return recommendations, graph_data


# ================================
# 🛒 PRODUCT RECOMMEND ROUTE
# ================================
@app.post("/recommend")
def recommend(data: RecommendRequest):

    recs, graph = recommend_products(data.products, data.target)

    return {
        "recommendations": recs,
        "similarity_scores": graph
    }