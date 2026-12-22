"""Simple HTTP server to serve index.html on port 6000."""
from http.server import HTTPServer, SimpleHTTPRequestHandler
import os

PORT = 6000
HTML_FILE = "index.html"


class MyHandler(SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path in ("/", "/index.html"):
            self.path = "/" + HTML_FILE
        return super().do_GET()


if __name__ == "__main__":
    if not os.path.exists(HTML_FILE):
        print(f"Error: {HTML_FILE} not found!")
        exit(1)

    server = HTTPServer(("0.0.0.0", PORT), MyHandler)
    print(f"Serving {HTML_FILE} at http://0.0.0.0:{PORT}")
    print(f"Open: http://localhost:{PORT}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
        server.server_close()