import express from "express";
import cors from "cors";
import router from "./router.js";
import { connectDB } from "./config/db.js";
import { corsOptions } from "./config/cors.js";
connectDB();

const app = express();
//cors
app.use(cors(corsOptions));

app.use(express.json());
app.use("/", router);

export default app;
