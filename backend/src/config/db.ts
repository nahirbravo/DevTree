import mongoose from "mongoose";
import colors from "colors";
import { env } from "./env.js";

export const connectDB = async () => {
  try {
    const connection = await mongoose.connect(env.MONGO_URI);
    const url = `${connection.connection.host}:${connection.connection.port}`;
    console.log(colors.blue.italic(`MongoDB conectado en ${url}`));
  } catch (error) {
    console.log(colors.red((error as Error).message));
    process.exit(1);
  }
};
