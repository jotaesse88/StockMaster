const express = require("express");
const router = express.Router();
const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "../data/produtos.json");

function ler() {
    if (!fs.existsSync(filePath)) return [];
    try {
        const txt = fs.readFileSync(filePath, "utf8") || "[]";
        return JSON.parse(txt);
    } catch (e) {
        console.error("Erro ao ler JSON:", e);
        return [];
    }
}

function salvar(dados) {
    fs.writeFileSync(filePath, JSON.stringify(dados, null, 2));
}

// GET /produtos → lista todos
router.get("/", (req, res) => {
    res.json(ler());
});

// GET /produtos/:id → 1 produto
router.get("/:id", (req, res) => {
    const dados = ler();
    const id = Number(req.params.id);
    const produto = dados.find(p => p.id === id);

    if (!produto) return res.status(404).json({ msg: "Produto não encontrado" });
    res.json(produto);
});

// POST /produtos → adicionar
router.post("/", (req, res) => {
    const dados = ler();

    const novo = {
        id: Date.now(),
        nome: req.body.nome,
        quantidadeSistema: Number(req.body.quantidadeSistema),
        quantidadeReal: Number(req.body.quantidadeReal)
    };

    dados.push(novo);
    salvar(dados);

    res.json({ msg: "Produto adicionado", produto: novo });
});

// PUT /produtos/:id → editar
router.put("/:id", (req, res) => {
    const dados = ler();
    const id = Number(req.params.id);
    const index = dados.findIndex(p => p.id === id);

    if (index === -1) return res.status(404).json({ msg: "Produto não encontrado" });

    dados[index] = {
        ...dados[index],
        nome: req.body.nome,
        quantidadeSistema: Number(req.body.quantidadeSistema),
        quantidadeReal: Number(req.body.quantidadeReal)
    };

    salvar(dados);
    res.json({ msg: "Produto atualizado", produto: dados[index] });
});

// DELETE /produtos/:id → excluir
router.delete("/:id", (req, res) => {
    const dados = ler();
    const id = Number(req.params.id);

    const existe = dados.some(p => p.id === id);
    if (!existe) return res.status(404).json({ msg: "Produto não encontrado" });

    const novoArray = dados.filter(p => p.id !== id);
    salvar(novoArray);

    res.json({ msg: "Produto removido" });
});

module.exports = router;
