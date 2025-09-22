import os
from flask import Flask, Response, jsonify

app = Flask(__name__)

# Path to the demo text file; can be overridden via environment variable for flexibility on Render
DEMO_TEXT_PATH = os.getenv(
    "DEMO_TEXT_PATH",
    os.path.join(os.path.dirname(__file__), "demo.txt"),
)


@app.route("/")
def root():
    """Return the contents of demo.txt as plain text at the root URL."""
    try:
        with open(DEMO_TEXT_PATH, "r", encoding="utf-8") as f:
            content = f.read()
        return Response(content, mimetype="text/plain; charset=utf-8")
    except FileNotFoundError:
        msg = f"demo.txt not found at {DEMO_TEXT_PATH}"
        return Response(msg, status=404, mimetype="text/plain; charset=utf-8")
    except Exception as e:
        return Response(
            f"Error reading demo text: {e}",
            status=500,
            mimetype="text/plain; charset=utf-8",
        )


@app.route("/healthz")
def healthz():
    """Simple health check endpoint for uptime monitoring."""
    return jsonify({"status": "ok"})


if __name__ == "__main__":
    port = int(os.getenv("PORT", "5000"))
    app.run(host="0.0.0.0", port=port)
