# Colorful CRUD — Flask + SQLAlchemy + Render

This is a fully working CRUD application with a bright, playful UI. The backend is Flask + SQLAlchemy, and it’s pre-configured for deployment on Render with a managed PostgreSQL database.

## Features

- Colorful, button-rich UI (static HTML/CSS/JS)
- REST API for Items
  - `GET /api/items` — list
  - `POST /api/items` — create
  - `GET /api/items/:id` — read
  - `PUT /api/items/:id` — update
  - `DELETE /api/items/:id` — delete
- Health: `GET /healthz`
- CORS enabled (configurable via `CORS_ORIGINS`)

## Quick start (local)

Prereqs: Python 3.10+

```powershell
# From the project root
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt

# Use SQLite locally by default (no env needed)
$env:PORT = 5000
python app.py
```

Open http://localhost:5000 for the UI.

## Local with Postgres (optional)

If you have a Postgres instance, set `DATABASE_URL`:

```powershell
$env:DATABASE_URL = "postgresql://USER:PASSWORD@HOST:5432/DBNAME"
python app.py
```

We auto-upgrade `postgres://` to `postgresql://` for SQLAlchemy compatibility.

## Deploy to Render

This repo includes a `render.yaml` Blueprint that provisions:

- A Web Service running the Flask app
- A managed PostgreSQL database
- Environment variables wired automatically

Steps:

1. Push this repo to GitHub.
2. In Render: New → Blueprint → point to your repo with `render.yaml` in root.
3. Deploy. Render will create the DB and connect `DATABASE_URL` to the web service.

Start command (already in `render.yaml`):

```
gunicorn -w 2 -k gthread -b 0.0.0.0:$PORT app:app
```

## Configuration

- `DATABASE_URL`: If present, uses Postgres; otherwise falls back to SQLite file `app.db`.
- `CORS_ORIGINS`: Origins allowed for `/api/*` (default `*`).

## Project structure

- `app.py` — Flask app, models, and REST routes
- `static/` — Bright UI
  - `index.html` — App shell
  - `styles.css` — Vibrant theme
  - `app.js` — API calls and interactions
- `render.yaml` — Render Blueprint (web service + database)
- `requirements.txt` — Python dependencies
- `.gitignore` — Ignore venvs, caches, logs, etc.

## Notes

- On first run, tables are created automatically.
- The UI includes buttons to seed sample data and bulk delete items.
