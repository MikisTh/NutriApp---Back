import { Router } from "express";
import controller from "./lista.controller.js";

const router = Router();

router.post("/", controller.create);
router.get("/cardapio/:cardapioId", controller.listByCardapio);
router.get("/:id", controller.get);
router.put("/:id", controller.update);
router.delete("/:id", controller.delete);

export default router;
