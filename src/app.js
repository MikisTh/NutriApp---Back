import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pacienteRoutes from "./modules/paciente/paciente.routes.js";
import registroRoutes from "./modules/registroAlimentar/registro.routes.js";
import dietaRoutes from "./modules/dieta/dieta.routes.js";
import cardapioRoutes from "./modules/cardapio/cardapio.routes.js";
import listaRoutes from "./modules/listaCompras/lista.routes.js";
import swaggerUi from "swagger-ui-express";
import YAML from "yamljs";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// rotas
app.use("/pacientes", pacienteRoutes);
app.use("/registros", registroRoutes);
app.use("/dietas", dietaRoutes);
app.use("/cardapios", cardapioRoutes);
app.use("/listas", listaRoutes);

// health check
app.get("/", (req, res) => res.json({ status: "ok", env: process.env.NODE_ENV || "dev" }));

// Swagger
const swaggerDocument = YAML.load("./openapi.yaml");
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

export default app;
