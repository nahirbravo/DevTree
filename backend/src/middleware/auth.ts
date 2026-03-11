import { Request, Response, NextFunction } from "express";
import User from "../models/User.js";
import { verifyToken } from "../utils/jwt.js";
import jwt from "jsonwebtoken";

export const authenticated = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const bearer = req.headers.authorization;
    if (!bearer) {
      return res.status(401).json({ msg: "No autorizado" });
    }

    const [, token] = bearer.split(" ");
    const payload = verifyToken(token);

    const user = await User.findById(payload._id).select("-password");
    if (!user) {
      return res.status(404).json({ msg: "Usuario no encontrado" });
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ msg: "Token no válido" });
  }
};
