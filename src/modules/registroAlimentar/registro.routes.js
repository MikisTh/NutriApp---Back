import { Router } from "express";
import controller from "./registro.controller.js";

const router = Router();

router.post("/", controller.create);
router.get("/", controller.listAll);
router.get("/paciente/:pacienteId", controller.listByPaciente);
router.delete("/:id", controller.delete);

export default router;
