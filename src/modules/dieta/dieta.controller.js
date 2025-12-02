import prisma from "../../prismaClient.js";

export class DietaService {
  async create(data) {
    return prisma.dieta.create({ data });
  }

  async findByPaciente(pacienteId) {
    return prisma.dieta.findMany({
      where: { pacienteId: Number(pacienteId) },
      include: { cardapios: true },
      orderBy: { createdAt: "desc" }
    });
  }

  async findById(id) {
    return prisma.dieta.findUnique({ where: { id: Number(id) }, include: { cardapios: true } });
  }

  async update(id, data) {
    return prisma.dieta.update({ where: { id: Number(id) }, data });
  }

  async delete(id) {
    return prisma.dieta.delete({ where: { id: Number(id) } });
  }
}
