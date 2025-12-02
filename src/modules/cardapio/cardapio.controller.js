import { CardapioService } from "./cardapio.service.js";
const service = new CardapioService();

export default {
  async create(req, res) {
    try {
      const cardapio = await service.create(req.body);
      res.status(201).json(cardapio);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async listByDieta(req, res) {
    const cardapios = await service.findByDieta(req.params.dietaId);
    res.json(cardapios);
  },

  async get(req, res) {
    const cardapio = await service.findById(req.params.id);
    if (!cardapio) return res.status(404).json({ error: "Cardápio não encontrado" });
    res.json(cardapio);
  },

  async update(req, res) {
    try {
      const cardapio = await service.update(req.params.id, req.body);
      res.json(cardapio);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async delete(req, res) {
    try {
      await service.delete(req.params.id);
      res.json({ mensagem: "Cardápio removido" });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
};
