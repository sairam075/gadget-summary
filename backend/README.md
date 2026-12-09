## Flask backend

```bash
python -m venv venv
# Windows: venv\Scripts\activate
# macOS/Linux: source venv/bin/activate
pip install -r requirements.txt
python app.py
```

API runs at http://localhost:5000.

- `GET /api/health`
- `GET /api/categories`
- `GET /api/gadgets`
- `POST /api/recommend`

Example request body:

```json
{
  "category": "smartphone",
  "budget": 25000,
  "usage": "photography",
  "features": ["5G", "good camera"]
}
```
