// server.js
const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 4500;

// Bloquear cualquier método que no sea GET/HEAD (requisito: solo GET)
app.use((req, res, next) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.set("Allow", "GET");
    return res.status(405).send("Method Not Allowed");
  }
  next();
});

// Servir estáticos desde /public
app.use(
  express.static(path.join(__dirname, "public"), {
    extensions: ["html"], // permite / -> index.html
    index: "index.html",
    setHeaders: (res) => {
      // Cache corta para desarrollo (opcional)
      res.set("Cache-Control", "no-cache");
    },
  })
);

// Ruta raíz explícita (opcional; static ya sirve index.html)
app.get("/", (_req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// 404 para cualquier otro recurso no encontrado
app.use((_req, res) => {
  res.status(404).send("404 - Recurso no encontrado");
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
