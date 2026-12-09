def recommend_gadgets(gadgets, category, budget, usage, requested_features):
    """
    Rule-based recommendation:
    1. Match category.
    2. Keep products within the user's budget.
    3. Score each product for requested features and intended usage.
    4. Sort by score, then by price (lower first).
    """
    category = (category or "").strip().lower()
    usage = (usage or "general").strip().lower()
    requested = {str(item).strip().lower() for item in requested_features}

    results = []
    for gadget in gadgets:
        if gadget["category"].lower() != category:
            continue
        if gadget["price"] > budget:
            continue

        available = {feature.lower() for feature in gadget["features"]}
        feature_matches = len(requested.intersection(available))
        usage_match = usage in [item.lower() for item in gadget["best_for"]]
        score = feature_matches * 2 + (3 if usage_match else 0)

        # General-purpose products remain eligible even when no usage tag matches.
        results.append({
            **gadget,
            "match_score": score,
            "matched_features": sorted(requested.intersection(available)),
            "usage_match": usage_match
        })

    return sorted(results, key=lambda item: (-item["match_score"], item["price"]))
