import prisma from "../../prismaClient.js";

export class ListaService {
  async create(data) {
    // espera { cardapioId, itens (JSON array) }
    return prisma.listaCompras.create({ data });
  }

  async findByCardapio(cardapioId) {
    return prisma.listaCompras.findMany({ where: { cardapioId: Number(cardapioId) } });
  }

  async findById(id) {
    return prisma.listaCompras.findUnique({ where: { id: Number(id) } });
  }

  async update(id, data) {
    return prisma.listaCompras.update({ where: { id: Number(id) }, data });
  }

  async delete(id) {
    return prisma.listaCompras.delete({ where: { id: Number(id) } });
  }
}
