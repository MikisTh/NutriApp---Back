import { ListaService } from "./lista.service.js";
const service = new ListaService();

export default {
  async create(req, res) {
    try {
      const lista = await service.create(req.body);
      res.status(201).json(lista);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async listByCardapio(req, res) {
    const listas = await service.findByCardapio(req.params.cardapioId);
    res.json(listas);
  },

  async get(req, res) {
    const lista = await service.findById(req.params.id);
    if (!lista) return res.status(404).json({ error: "Lista não encontrada" });
    res.json(lista);
  },

  async update(req, res) {
    try {
      const lista = await service.update(req.params.id, req.body);
      res.json(lista);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async delete(req, res) {
    try {
      await service.delete(req.params.id);
      res.json({ mensagem: "Lista removida" });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
};
