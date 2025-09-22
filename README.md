# Flask Render Demo (Serve demo.txt)

This minimal Flask app returns the contents of `demo.txt` at the root URL `/` and is pre-configured for deployment on Render.

## What it does

- `GET /` → returns the full contents of `demo.txt` with `text/plain` content type.
- `GET /healthz` → simple health check endpoint returning `{ "status": "ok" }`.

## Local development

Prereqs: Python 3.10+

```powershell
# From the project root
python -m venv .venv; .\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
$env:PORT = 5000
python app.py
```

Open http://localhost:5000

## Deploy to Render

1. Push this repo to GitHub.
2. In Render, create a new Web Service:
   - Environment: Python
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `gunicorn -w 2 -k gthread -b 0.0.0.0:$PORT app:app`
   - Add env var `DEMO_TEXT_PATH=demo.txt` (or leave as default from `render.yaml`).
3. Optionally, add `render.yaml` to your repo root and use Render Blueprint to one-click deploy.

## Configuration

- `DEMO_TEXT_PATH`: Path to the text file to serve (defaults to `./demo.txt`).
- The Flask app binds to `$PORT` when provided (Render sets this automatically).

## Notes

- Ensure `demo.txt` is committed to the repo or provided via a persistent disk if it is generated at runtime.
