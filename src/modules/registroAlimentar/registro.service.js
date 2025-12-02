import prisma from "../../prismaClient.js";

export class RegistroService {
  async create(data) {
    // espera { pacienteId, refeicao, alimento, kcal, data?, observacao? }
    return prisma.registroAlimentar.create({ data });
  }

  async findByPaciente(pacienteId) {
    return prisma.registroAlimentar.findMany({
      where: { pacienteId: Number(pacienteId) },
      orderBy: { data: "desc" }
    });
  }

  async findAll() {
    return prisma.registroAlimentar.findMany({ orderBy: { data: "desc" } });
  }

  async delete(id) {
    return prisma.registroAlimentar.delete({ where: { id: Number(id) } });
  }
}
