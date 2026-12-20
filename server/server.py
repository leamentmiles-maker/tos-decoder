#!/usr/bin/env python3
"""
Local dev server + CORS proxy for the AI ToS Decoder.

Usage:
    python3 server/server.py
    python3 server/server.py --port 8000 --host 127.0.0.1

Endpoints:
    GET  /                 -> public/index.html
    GET  /<file>           -> static files from public/
    GET  /health           -> {"ok": true}
    ANY  /proxy?target=U   -> forwards to U (http/https) and returns the response

Only 127.0.0.1 by default. The proxy target host is restricted to an allowlist
unless --allow-any is passed.
"""

import argparse
import json
import os
import sys
import urllib.error
import urllib.parse
import urllib.request
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

HERE = os.path.dirname(os.path.abspath(__file__))
PUBLIC_DIR = os.path.normpath(os.path.join(HERE, "..", "public"))

ALLOWED_HEADERS = {
    "authorization",
    "x-api-key",
    "anthropic-version",
    "anthropic-dangerous-direct-browser-access",
    "content-type",
    "accept",
    "openai-organization",
    "openai-project",
    "http-referer",
    "x-title",
    "user-agent",
}

DEFAULT_ALLOWED_HOSTS = {
    "localhost",
    "127.0.0.1",
    "::1",
    "0.0.0.0",
    "api.openai.com",
    "api.groq.com",
    "openrouter.ai",
    "api.deepseek.com",
    "api.mistral.ai",
    "api.together.xyz",
    "api.perplexity.ai",
    "api.x.ai",
    "api.anthropic.com",
    "generativelanguage.googleapis.com",
}

ALLOWED_HOSTS = set(DEFAULT_ALLOWED_HOSTS)
ALLOW_ANY = False


class Handler(SimpleHTTPRequestHandler):
    server_version = "ToSDecoderLocal/1.0"

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=PUBLIC_DIR, **kwargs)

    # ---------- logging ----------
    def log_message(self, fmt, *args):
        sys.stderr.write("[%s] %s\n" % (self.log_date_time_string(), fmt % args))

    # ---------- helpers ----------
    def _cors(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Headers", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")

    def _json(self, obj, status=200):
        data = json.dumps(obj).encode("utf-8")
        self.send_response(status)
        self._cors()
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    # ---------- verbs ----------
    def do_OPTIONS(self):
        self.send_response(204)
        self._cors()
        self.end_headers()

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/health":
            self._json({"ok": True, "service": "tos-decoder-local"})
            return
        if parsed.path == "/proxy":
            self._proxy("GET")
            return
        super().do_GET()

    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/proxy":
            self._proxy("POST")
            return
        self.send_error(404, "Not found")

    # ---------- proxy ----------
    def _proxy(self, method):
        parsed = urllib.parse.urlparse(self.path)
        qs = urllib.parse.parse_qs(parsed.query)
        target = (qs.get("target") or [""])[0].strip()

        if not target:
            self._json({"error": "missing target query parameter"}, status=400)
            return

        t = urllib.parse.urlparse(target)
        if t.scheme not in ("http", "https") or not t.hostname:
            self._json({"error": "target must be an http(s) URL"}, status=400)
            return

        if not ALLOW_ANY and t.hostname not in ALLOWED_HOSTS:
            self._json(
                {
                    "error": "target host not allowed",
                    "host": t.hostname,
                    "hint": "Add the host to ALLOWED_HOSTS or run with --allow-any",
                },
                status=403,
            )
            return

        body = None
        if method == "POST":
            length = int(self.headers.get("Content-Length") or 0)
            body = self.rfile.read(length) if length else b""

        req_headers = {}
        for k, v in self.headers.items():
            if k.lower() in ALLOWED_HEADERS:
                req_headers[k] = v
        req_headers.setdefault("User-Agent", "tos-decoder-local/1.0")

        req = urllib.request.Request(
            target,
            data=body if method == "POST" else None,
            headers=req_headers,
            method=method,
        )

        try:
            with urllib.request.urlopen(req, timeout=180) as resp:
                data = resp.read()
                self.send_response(resp.status)
                self._cors()
                ct = resp.headers.get("Content-Type", "application/json")
                self.send_header("Content-Type", ct)
                self.send_header("Content-Length", str(len(data)))
                self.end_headers()
                self.wfile.write(data)
        except urllib.error.HTTPError as e:
            data = e.read()
            self.send_response(e.code)
            self._cors()
            ct = (
                e.headers.get("Content-Type", "application/json")
                if e.headers
                else "application/json"
            )
            self.send_header("Content-Type", ct)
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)
        except Exception as e:  # noqa: BLE001
            self._json(
                {"error": "proxy error", "detail": str(e), "target": target},
                status=502,
            )


def parse_args():
    p = argparse.ArgumentParser(description="AI ToS Decoder local server")
    p.add_argument("--host", default="127.0.0.1", help="bind address (default: 127.0.0.1)")
    p.add_argument("--port", type=int, default=8000, help="port (default: 8000)")
    p.add_argument(
        "--allow-any",
        action="store_true",
        help="disable the proxy target host allowlist (use with care)",
    )
    return p.parse_args()


def main():
    global ALLOW_ANY
    args = parse_args()
    ALLOW_ANY = args.allow_any

    if not os.path.isdir(PUBLIC_DIR):
        sys.stderr.write("ERROR: public/ directory not found at %s\n" % PUBLIC_DIR)
        sys.exit(1)

    httpd = ThreadingHTTPServer((args.host, args.port), Handler)
    url = "http://%s:%d" % (args.host, args.port)
    print("AI ToS Decoder running at %s" % url, flush=True)
    print("Serving: %s" % PUBLIC_DIR, flush=True)
    print("Press Ctrl+C to stop.", flush=True)
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down…", flush=True)
    finally:
        httpd.server_close()


if __name__ == "__main__":
    main()