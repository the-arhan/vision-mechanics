#!/usr/bin/env python3
"""
server.py
Local Development & Presentation Server for The Science of Sight.
Works with zero external dependencies using Python's standard library.
Automatically resolves directory root and serves index.html with CORS and proper MIME types.
"""

import os
import sys
import socket
import webbrowser
from http.server import HTTPServer, SimpleHTTPRequestHandler

DEFAULT_PORT = 8000

def get_project_root():
    """Resolves the science-of-sight root directory regardless of invocation path."""
    current_dir = os.path.dirname(os.path.abspath(__file__))
    # If script is in science-of-sight/python, parent is science-of-sight
    parent_dir = os.path.dirname(current_dir)
    if os.path.exists(os.path.join(parent_dir, "index.html")):
        return parent_dir
    # If already in project root
    if os.path.exists(os.path.join(os.getcwd(), "index.html")):
        return os.getcwd()
    # Check if science-of-sight folder is in current directory
    if os.path.exists(os.path.join(os.getcwd(), "science-of-sight", "index.html")):
        return os.path.join(os.getcwd(), "science-of-sight")
    return parent_dir

class SciencePresentationHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        # Enable CORS and disable caching during presentations
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Cache-Control", "no-cache, no-store, must-revalidate")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()

    def guess_type(self, path):
        # Ensure proper MIME types for ES6 modules and modern assets
        if path.endswith(".js"):
            return "application/javascript"
        elif path.endswith(".css"):
            return "text/css"
        elif path.endswith(".svg"):
            return "image/svg+xml"
        elif path.endswith(".png"):
            return "image/png"
        return super().guess_type(path)

def find_available_port(start_port=DEFAULT_PORT):
    """Finds an open port starting from start_port."""
    port = start_port
    while port < start_port + 50:
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            if s.connect_ex(('localhost', port)) != 0:
                return port
        port += 1
    return start_port

def run_server():
    project_dir = get_project_root()
    os.chdir(project_dir)
    port = find_available_port(DEFAULT_PORT)

    server_address = ('', port)
    httpd = HTTPServer(server_address, SciencePresentationHandler)

    url = f"http://localhost:{port}/"

    print("=" * 70)
    print("  THE SCIENCE OF SIGHT — IMMERSIVE WEB PRESENTATION SERVER")
    print("=" * 70)
    print(f"  Project Root : {project_dir}")
    print(f"  Local URL    : {url}")
    print("=" * 70)
    print("  KEYBOARD CONTROLS DURING PRESENTATION:")
    print("    [ → ] or [ Space ] : Next Scene")
    print("    [ ← ]             : Previous Scene")
    print("    [ P ]             : Toggle Presenter Mode (Speaker Script)")
    print("    [ A ]             : Toggle Cinema / Audience Mode")
    print("    [ F ]             : Toggle Fullscreen Mode")
    print("    [ M ]             : Toggle Procedural Audio")
    print("    [ 1 - 0 ]         : Jump Directly to Scene 1 - 10")
    print("=" * 70)
    print("  Press CTRL+C to stop the presentation server.\n")

    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nStopping presentation server. Thank you!")
        httpd.server_close()
        sys.exit(0)

if __name__ == "__main__":
    run_server()

