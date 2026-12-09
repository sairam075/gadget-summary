# Gadget Recommendation System

A full-stack, rule-based gadget recommender built with React.js and Python Flask.

## Features
- Chat-inspired preference collection UI
- Smartphone, laptop and headphone categories
- Budget filtering
- Intended-use matching
- Feature matching and ranked recommendations
- REST API integration
- Responsive layout

## Requirements
- Python 3.9+
- Node.js 18+
- npm

## Run the backend
Open a terminal:

```bash
cd backend
python -m venv venv
# Windows PowerShell:
venv\Scripts\Activate.ps1
# macOS/Linux:
# source venv/bin/activate
pip install -r requirements.txt
python app.py
```

Backend: http://localhost:5000

## Run the frontend
Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## How the recommendation logic works
1. The frontend sends category, maximum budget, usage and selected features to `POST /api/recommend`.
2. Flask validates the request.
3. The recommender filters gadgets by category and budget.
4. Each remaining gadget gets 2 points per selected feature match and 3 points for matching intended usage.
5. Results are sorted by score (highest first), then price (lowest first).

This is deterministic rule-based logic. It does not use machine learning, NLP or an external AI service.

## API example

`POST http://localhost:5000/api/recommend`

```json
{
  "category": "smartphone",
  "budget": 25000,
  "usage": "photography",
  "features": ["5G", "good camera"]
}
```

## Project structure

```text
gadget-recommendation-system/
├── backend/
│   ├── app.py
│   ├── data.py
│   ├── recommender.py
│   ├── requirements.txt
│   └── README.md
├── frontend/
│   ├── index.html
│   ├── package.json
│   └── src/
│       ├── App.jsx
│       ├── api.js
│       ├── main.jsx
│       └── styles.css
└── README.md
```

## Important note
The included gadget names, prices and specifications are sample/demo data for project development. Replace them with verified product information before presenting the system as a live shopping service.
