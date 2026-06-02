const express = require("express");

const app = express();

app.use(express.json());

let filmes = [
  {
    id: 1,
    titulo: "Interestelar",
    genero: "Ficção Científica"
  },
  {
    id: 2,
    titulo: "Batman",
    genero: "Ação"
  }
];

// GET
app.get("/filmes", (req, res) => {
  res.json(filmes);
});

// POST
app.post("/filmes", (req, res) => {
  const novoFilme = {
    id: Date.now(),
    titulo: req.body.titulo,
    genero: req.body.genero
  };

  filmes.push(novoFilme);

  res.status(201).json(novoFilme);
});

// DELETE
app.delete("/filmes/:id", (req, res) => {
  const id = Number(req.params.id);

  filmes = filmes.filter(f => f.id !== id);

  res.json({
    mensagem: "Filme removido"
  });
});

app.listen(3000, () => {
  console.log("API rodando em http://localhost:3000");
});