"""Preview the static export, including a GitHub Pages repository base path."""
import argparse
import os
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from stat import S_ISREG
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
    def end_headers(self):
        if urlsplit(self.path).path.endswith(".mp4"):
            self.send_header("Accept-Ranges", "bytes")
        super().end_headers()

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

        range_header = self.headers.get("Range")
        if range_header and urlsplit(self.path).path.endswith(".mp4"):
            file_path = Path(self.translate_path(self.path))
            try:
                file_stat = file_path.stat()
            except OSError:
                return super().send_head()
            if not S_ISREG(file_stat.st_mode):
                return super().send_head()

            bounds = range_header.removeprefix("bytes=").split("-")
            if not range_header.startswith("bytes=") or len(bounds) != 2:
                return self._send_range_error(file_stat.st_size)
            try:
                if bounds[0]:
                    start = int(bounds[0])
                    end = int(bounds[1]) if bounds[1] else file_stat.st_size - 1
                elif bounds[1]:
                    suffix_length = int(bounds[1])
                    start = max(file_stat.st_size - suffix_length, 0)
                    end = file_stat.st_size - 1
                else:
                    return self._send_range_error(file_stat.st_size)
            except ValueError:
                return self._send_range_error(file_stat.st_size)

            if start < 0 or start >= file_stat.st_size or end < start:
                return self._send_range_error(file_stat.st_size)
            end = min(end, file_stat.st_size - 1)

            self.send_response(206)
            self.send_header("Content-type", self.guess_type(str(file_path)))
            self.send_header("Last-Modified", self.date_time_string(file_stat.st_mtime))
            self.send_header("Content-Length", str(end - start + 1))
            self.send_header("Content-Range", f"bytes {start}-{end}/{file_stat.st_size}")
            self.end_headers()
            source = file_path.open("rb")
            source.seek(start)
            self._range_remaining = end - start + 1
            return source

        return super().send_head()

    def _send_range_error(self, size):
        self.send_response(416)
        self.send_header("Content-Range", f"bytes */{size}")
        self.send_header("Content-Length", "0")
        self.end_headers()
        return None

    def copyfile(self, source, output):
        remaining = getattr(self, "_range_remaining", None)
        if remaining is None:
            return super().copyfile(source, output)

        with source:
            while remaining:
                chunk = source.read(min(64 * 1024, remaining))
                if not chunk:
                    break
                output.write(chunk)
                remaining -= len(chunk)
        del self._range_remaining


server = ThreadingHTTPServer((args.host, args.port), partial(Handler, directory=str(root)))
print(f"Preview: http://{args.host}:{args.port}{prefix}/", flush=True)
server.serve_forever()
