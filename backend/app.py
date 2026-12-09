from flask import Flask, jsonify, request
from flask_cors import CORS
from recommender import recommend_gadgets
from data import GADGETS

app = Flask(__name__)
CORS(app)

@app.get("/api/health")
def health():
    return jsonify({"status": "success", "message": "Gadget Recommender API is running"})

@app.get("/api/categories")
def categories():
    return jsonify({"status": "success", "categories": sorted({g["category"] for g in GADGETS})})

@app.get("/api/gadgets")
def gadgets():
    category = request.args.get("category")
    items = [g for g in GADGETS if not category or g["category"].lower() == category.lower()]
    return jsonify({"status": "success", "count": len(items), "gadgets": items})

@app.post("/api/recommend")
def recommend():
    payload = request.get_json(silent=True) or {}
    category = payload.get("category", "smartphone")
    budget = payload.get("budget")
    usage = payload.get("usage", "general")
    features = payload.get("features", [])

    try:
        budget = float(budget)
        if budget <= 0:
            raise ValueError()
    except (TypeError, ValueError):
        return jsonify({"status": "error", "message": "Please provide a valid budget greater than zero."}), 400

    if not isinstance(features, list):
        return jsonify({"status": "error", "message": "Features must be a list."}), 400

    results = recommend_gadgets(GADGETS, category, budget, usage, features)
    return jsonify({
        "status": "success",
        "count": len(results),
        "criteria": {"category": category, "budget": budget, "usage": usage, "features": features},
        "recommendations": results
    })

@app.errorhandler(404)
def not_found(_):
    return jsonify({"status": "error", "message": "Endpoint not found"}), 404

if __name__ == "__main__":
    app.run(debug=True, port=5000)
