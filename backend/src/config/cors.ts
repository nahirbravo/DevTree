import { CorsOptions } from "cors";
import { env } from "./env.js";

const allowedOrigins = [env.FRONTEND_URL];

export const corsOptions: CorsOptions = {
  origin: function (origin, callback) {
    // Permitir requests sin origin (ej: Postman, curl)
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error(`CORS: origen no permitido → ${origin}`));
    }
  },
  credentials: true,
};
