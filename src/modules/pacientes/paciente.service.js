import prisma from "../../prismaClient.js";

export class PacienteService {
  async create(data) {
    return prisma.paciente.create({ data });
  }

  async findAll() {
    return prisma.paciente.findMany({ orderBy: { createdAt: "desc" } });
  }

  async findById(id) {
    return prisma.paciente.findUnique({ where: { id: Number(id) } });
  }

  async update(id, data) {
    return prisma.paciente.update({
      where: { id: Number(id) },
      data,
    });
  }

  async delete(id) {
    return prisma.paciente.delete({ where: { id: Number(id) } });
  }
}
