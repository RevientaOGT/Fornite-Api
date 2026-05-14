const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let reservas = [];
let id = 1;

app.get("/api/reservas", (req, res) => {
  res.json(reservas);
});

app.post("/api/reservas", (req, res) => {
  const nueva = { id: id++, ...req.body };
  reservas.push(nueva);
  res.json(nueva);
});

app.delete("/api/reservas/:id", (req, res) => {
  reservas = reservas.filter(r => r.id != req.params.id);
  res.json({ ok: true });
});

app.put("/api/reservas/:id", (req, res) => {
  const i = reservas.findIndex(r => r.id == req.params.id);
  reservas[i] = { ...reservas[i], ...req.body };
  res.json(reservas[i]);
});

app.listen(3000, () => console.log("API corriendo en http://localhost:3000"));

const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let reservas = [];
let id = 1;

app.get("/api/reservas", (req, res) => {
  res.json(reservas);
});

app.post("/api/reservas", (req, res) => {
  const nueva = { id: id++, ...req.body };
  reservas.push(nueva);
  res.json(nueva);
});

app.delete("/api/reservas/:id", (req, res) => {
  reservas = reservas.filter(r => r.id != req.params.id);
  res.json({ ok: true });
});

app.listen(3000, () => {
  console.log("API corriendo en http://localhost:3000");
});