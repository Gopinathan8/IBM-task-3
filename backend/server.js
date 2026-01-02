const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;
const FILE = "people.json";

// Helper functions
const readData = () => JSON.parse(fs.readFileSync(FILE));
const writeData = (data) => fs.writeFileSync(FILE, JSON.stringify(data, null, 2));

// GET all people
app.get("/people", (req, res) => {
  res.json(readData());
});

// GET by ID
app.get("/people/:id", (req, res) => {
  const data = readData();
  const person = data.find(p => p.id == req.params.id);
  res.json(person);
});

// POST (Create)
app.post("/people", (req, res) => {
  const data = readData();
  data.push(req.body);
  writeData(data);
  res.status(201).json({ message: "Person added" });
});

// PUT (Update)
app.put("/people/:id", (req, res) => {
  let data = readData();
  data = data.map(p => p.id == req.params.id ? req.body : p);
  writeData(data);
  res.json({ message: "Person updated" });
});

// DELETE
app.delete("/people/:id", (req, res) => {
  const data = readData().filter(p => p.id != req.params.id);
  writeData(data);
  res.json({ message: "Person deleted" });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
