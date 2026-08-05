import http.server
import socketserver
import urllib.request
import urllib.parse

class ProxyHandler(http.server.BaseHTTPRequestHandler):
    def do_POST(self):
        if self.path.startswith('/api/'):
            target = 'http://localhost:18080' + self.path.replace('/api', '', 1)
        else:
            target = 'http://localhost:18080' + self.path

        data = self.rfile.read(int(self.headers.get('Content-Length', '0')))
        req = urllib.request.Request(target, data=data, headers={k: v for k, v in self.headers.items() if k.lower() not in {'host', 'origin'}}, method='POST')
        try:
            with urllib.request.urlopen(req, timeout=10) as resp:
                body = resp.read()
                self.send_response(resp.status)
                for header, value in resp.headers.items():
                    if header.lower() not in {'content-length', 'transfer-encoding', 'connection'}:
                        self.send_header(header, value)
                self.send_header('Access-Control-Allow-Origin', '*')
                self.send_header('Access-Control-Allow-Methods', 'POST, OPTIONS')
                self.send_header('Access-Control-Allow-Headers', 'Content-Type')
                self.end_headers()
                self.wfile.write(body)
        except Exception as exc:
            self.send_response(502)
            self.send_header('Content-Type', 'text/plain')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            self.wfile.write(str(exc).encode())

    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()

    def log_message(self, format, *args):
        return

with socketserver.TCPServer(('127.0.0.1', 8001), ProxyHandler) as httpd:
    httpd.serve_forever()
