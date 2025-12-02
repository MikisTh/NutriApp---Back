// src/swagger.js
import swaggerJSDoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.3",
    info: {
      title: "API Nutrição",
      version: "1.0.0",
      description: "API para pacientes, dietas, registros alimentares, cardápios e listas de compras",
      contact: {
        name: "Thiago Mikis",
        email: "thiago.mikis@tacdri.com"
      }
    },
    servers: [
      {
        url: process.env.SWAGGER_SERVER_URL || `http://localhost:${process.env.PORT || 3000}`,
        description: "Servidor local / dev"
      }
    ],
    components: {
      securitySchemes: {
        BearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT"
        }
      },
      schemas: {
        // alguns exemplos de schemas compartilhados
        Paciente: {
          type: "object",
          properties: {
            id: { type: "integer", example: 1 },
            nome: { type: "string", example: "João Silva" },
            email: { type: "string", example: "joao@exemplo.com" },
            dataNascimento: { type: "string", format: "date", example: "1990-01-01" }
          }
        },
        ErrorResponse: {
          type: "object",
          properties: {
            error: { type: "string" },
            details: { type: "array", items: { type: "object" } }
          }
        }
      }
    },
    security: [
      // padrão global (opcional). Retire se não quiser exigir auth globalmente
      // { BearerAuth: [] }
    ]
  },
  // onde procurar comentários JSDoc para gerar a spec
  apis: [
    "./src/modules/**/*.js",
    "./src/dtos/**/*.js",
    "./src/routes/**/*.js",
    "./src/*.js"
  ]
};

const swaggerSpec = swaggerJSDoc(options);

export default swaggerSpec;
