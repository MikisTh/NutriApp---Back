import { Router } from "express";
import controller from "./cardapio.controller.js";

const router = Router();

router.post("/", controller.create);
router.get("/dieta/:dietaId", controller.listByDieta);
router.get("/:id", controller.get);
router.put("/:id", controller.update);
router.delete("/:id", controller.delete);

export default router;
