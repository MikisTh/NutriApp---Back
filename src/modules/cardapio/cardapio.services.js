import prisma from "../../prismaClient.js";

export class CardapioService {
  async create(data) {
    // espera { dietaId, diaSemana, refeicoes (JSON) }
    return prisma.cardapio.create({ data });
  }

  async findByDieta(dietaId) {
    return prisma.cardapio.findMany({ where: { dietaId: Number(dietaId) } });
  }

  async findById(id) {
    return prisma.cardapio.findUnique({ where: { id: Number(id) }, include: { lista: true } });
  }

  async update(id, data) {
    return prisma.cardapio.update({ where: { id: Number(id) }, data });
  }

  async delete(id) {
    return prisma.cardapio.delete({ where: { id: Number(id) } });
  }
}
