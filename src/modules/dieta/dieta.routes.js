import { Router } from "express";
import controller from "./dieta.controller.js";

const router = Router();

router.post("/", controller.create);
router.get("/paciente/:pacienteId", controller.listByPaciente);
router.get("/:id", controller.get);
router.put("/:id", controller.update);
router.delete("/:id", controller.delete);

export default router;
