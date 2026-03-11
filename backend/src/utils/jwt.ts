import jwt from "jsonwebtoken";
import { Types } from "mongoose";
import { env } from "../config/env.js";

export type JwtPayload = {
  _id: Types.ObjectId;
};

export const generateToken = (payload: JwtPayload): string => {
  return jwt.sign(payload, env.JWT_SECRET, { expiresIn: "30d" });
};

export const verifyToken = (token: string): JwtPayload => {
  return jwt.verify(token, env.JWT_SECRET) as JwtPayload;
};
