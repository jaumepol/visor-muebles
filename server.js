// Servidor sencillo para ver el visor en http://localhost:5173
// Arráncalo con:  node server.js
const http = require("http");
const fs = require("fs");
const path = require("path");

const PUERTO = 5173;
const TIPOS = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css",
  ".js": "text/javascript",
  ".glb": "model/gltf-binary",
  ".png": "image/png",
  ".jpg": "image/jpeg",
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
      res.writeHead(200, { "Content-Type": TIPOS[path.extname(archivo)] || "application/octet-stream" });
      res.end(datos);
    });
  })
  .listen(PUERTO, () => console.log(`Visor listo en http://localhost:${PUERTO}`));
