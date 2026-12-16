from __future__ import annotations

from http.server import HTTPServer
from http.server import SimpleHTTPRequestHandler

_ADDRESS = "127.0.0.1"
_PORT = 8080


def main() -> int:
    server = HTTPServer((_ADDRESS, _PORT), SimpleHTTPRequestHandler)
    print(f"Serving at: http://{_ADDRESS}:{_PORT}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
