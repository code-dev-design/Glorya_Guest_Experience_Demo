from __future__ import annotations

import http.server
import os
import socketserver
import threading
import webbrowser
from pathlib import Path

PORT = 8080
ROOT = Path(__file__).resolve().parent
os.chdir(ROOT)

class ReusableTCPServer(socketserver.TCPServer):
    allow_reuse_address = True

url = f"http://127.0.0.1:{PORT}/index.html?table=7"
threading.Timer(0.8, lambda: webbrowser.open(url)).start()
print("Glorya Demo is running:")
print(url)
print("Press Ctrl+C to stop the demo server.")

with ReusableTCPServer(("127.0.0.1", PORT), http.server.SimpleHTTPRequestHandler) as server:
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
