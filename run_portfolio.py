import http.server
import socketserver
import webbrowser
import threading
import time
import os

PORT = 8000
DIRECTORY = os.path.dirname(os.path.abspath(__file__))

class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def do_POST(self):
        if self.path == '/contact':
            content_length = int(self.headers['Content-Length'])
            post_data = self.rfile.read(content_length).decode('utf-8')
            
            import urllib.parse
            data = urllib.parse.parse_qs(post_data)
            name = data.get('name', [''])[0]
            email = data.get('email', [''])[0]
            message = data.get('message', [''])[0]
            
            import datetime
            timestamp = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
            
            # Save to collaborations.txt in the same directory
            with open(os.path.join(DIRECTORY, "collaborations.txt"), "a", encoding="utf-8") as f:
                f.write(f"Timestamp: {timestamp}\n")
                f.write(f"Name: {name}\n")
                f.write(f"Email: {email}\n")
                f.write(f"Message: {message}\n")
                f.write("="*40 + "\n\n")
            
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            self.wfile.write(b'{"status": "success"}')
        else:
            self.send_error(404, "Not Found")

def start_server():
    # Allow socket reuse to avoid "Address already in use" errors on restart
    socketserver.TCPServer.allow_reuse_address = True
    with socketserver.TCPServer(("", PORT), Handler) as httpd:
        print(f"\n=============================================")
        print(f" Serving Zawad Ahmad's Portfolio at:")
        print(f"    http://localhost:{PORT}")
        print(f"=============================================\n")
        print("Press Ctrl+C in this terminal to stop the server.\n")
        httpd.serve_forever()

if __name__ == "__main__":
    # Start the server in a separate thread
    server_thread = threading.Thread(target=start_server)
    server_thread.daemon = True
    server_thread.start()
    
    # Give the server a moment to bind to the port
    time.sleep(0.5)
    
    # Open the browser to the local address
    url = f"http://localhost:{PORT}"
    print(f"Opening Chrome/default browser at {url}...")
    webbrowser.open(url)
    
    # Keep main thread alive
    try:
        while True:
            time.sleep(1)
    except KeyboardInterrupt:
        print("\nStopping server. Goodbye!")
