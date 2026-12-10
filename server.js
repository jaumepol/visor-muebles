// Servidor sencillo para ver la demo en http://localhost:5174
// Arráncalo con:  node server.js   (o haz doble clic en abrir-demo.bat)
const http = require("http");
const fs = require("fs");
const path = require("path");

const PUERTO = process.env.PUERTO || 5174;
const TIPOS = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".glb": "model/gltf-binary",
  ".gltf": "model/gltf+json",
  ".bin": "application/octet-stream",
  ".hdr": "application/octet-stream",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
};

http
  .createServer((req, res) => {
    const ruta = decodeURIComponent(req.url.split("?")[0]);
    const archivo = path.join(__dirname, ruta === "/" ? "index.html" : ruta);
    if (!archivo.startsWith(__dirname)) {
      res.writeHead(403).end();
      return;
    }
    fs.readFile(archivo, (err, datos) => {
      if (err) {
        res.writeHead(404).end("No encontrado");
        return;
      }
      res.writeHead(200, { "Content-Type": TIPOS[path.extname(archivo).toLowerCase()] || "application/octet-stream" });
      res.end(datos);
    });
  })
  .listen(PUERTO, () => console.log(`Demo lista en http://localhost:${PUERTO}  (cierra esta ventana para apagarla)`));
