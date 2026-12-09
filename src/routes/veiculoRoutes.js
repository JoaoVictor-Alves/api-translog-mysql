const express = require("express");
const VeiculoController = require("../controllers/VeiculoController");

const router = express.Router();

router.get("/veiculos", VeiculoController.listar);
router.get("/veiculos/:id", VeiculoController.buscarPorId);
router.post('/veiculos', VeiculoController.cadastrar);
router.put('/veiculos/:id', VeiculoController.substituir);
router.patch('/veiculos/:id/quilometragem', VeiculoController.atualizarQuilometragem);
router.delete('/veiculos/:id', VeiculoController.deletarPorId);
module.exports = router;

// ana liz
