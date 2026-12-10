"""Preview the static export, including a GitHub Pages repository base path."""
import argparse
import os
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

parser = argparse.ArgumentParser()
parser.add_argument("--port", type=int, default=3100)
parser.add_argument("--host", default="127.0.0.1")
args = parser.parse_args()
root = Path(__file__).resolve().parents[1] / "out"
prefix = os.environ.get("NEXT_PUBLIC_BASE_PATH", "").rstrip("/")
if not (root / "index.html").exists():
    raise SystemExit("Run npm run build first.")


class Handler(SimpleHTTPRequestHandler):
    def send_head(self):
        if prefix:
            path = urlsplit(self.path).path
            if path == prefix:
                self.send_response(301)
                self.send_header("Location", prefix + "/")
                self.end_headers()
                return None
            if not path.startswith(prefix + "/"):
                self.send_error(404)
                return None
            self.path = self.path[len(prefix):]
        return super().send_head()


server = ThreadingHTTPServer((args.host, args.port), partial(Handler, directory=str(root)))
print(f"Preview: http://{args.host}:{args.port}{prefix}/", flush=True)
server.serve_forever()
