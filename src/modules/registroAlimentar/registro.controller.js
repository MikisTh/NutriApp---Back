import { RegistroService } from "./registro.service.js";
const service = new RegistroService();

export default {
  async create(req, res) {
    try {
      const registro = await service.create(req.body);
      res.status(201).json(registro);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async listByPaciente(req, res) {
    const registros = await service.findByPaciente(req.params.pacienteId);
    res.json(registros);
  },

  async listAll(req, res) {
    const registros = await service.findAll();
    res.json(registros);
  },

  async delete(req, res) {
    try {
      await service.delete(req.params.id);
      res.json({ mensagem: "Registro removido" });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
};
