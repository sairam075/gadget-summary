const API_URL = "http://localhost:5000/api";

export async function getCategories() {
  const response = await fetch(`${API_URL}/categories`);
  if (!response.ok) throw new Error("Could not load categories.");
  return (await response.json()).categories;
}

export async function getRecommendations(criteria) {
  const response = await fetch(`${API_URL}/recommend`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(criteria)
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Recommendation request failed.");
  return data.recommendations;
}
