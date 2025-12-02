import { PacienteService } from "./paciente.service.js";
const service = new PacienteService();

export default {
  async create(req, res) {
    try {
      const paciente = await service.create(req.body);
      res.status(201).json(paciente);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async list(req, res) {
    const pacientes = await service.findAll();
    res.json(pacientes);
  },

  async get(req, res) {
    const paciente = await service.findById(req.params.id);
    if (!paciente) return res.status(404).json({ error: "Paciente não encontrado" });
    res.json(paciente);
  },

  async update(req, res) {
    try {
      const paciente = await service.update(req.params.id, req.body);
      res.json(paciente);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  async delete(req, res) {
    try {
      await service.delete(req.params.id);
      res.json({ mensagem: "Paciente removido" });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
};
