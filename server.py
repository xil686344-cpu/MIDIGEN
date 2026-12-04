#!/usr/bin/env python3
# ★ midigen — mini server locale Mac/PC. Uso: python3 server.py [porta]
import sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
port = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
print("midigen su http://localhost:%d (Ctrl-C per fermare)" % port)
ThreadingHTTPServer(("", port), partial(SimpleHTTPRequestHandler)).serve_forever()
