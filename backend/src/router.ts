import { Router } from "express";
import { body } from "express-validator";
import {
  createAccount,
  getUser,
  login,
  updateProfile,
  uploadImage,
} from "./handlers/index.js";
import { handleInputErrors } from "./middleware/validations.js";
import { authenticated } from "./middleware/auth.js";

const router = Router();

router.post(
  "/auth/register",
  body("name").notEmpty().withMessage("El nombre es obligatorio"),
  body("email").notEmpty().isEmail().withMessage("El email es obligatorio"),
  body("password")
    .notEmpty()
    .isLength({ min: 8 })
    .withMessage("La contraseña debe tener al menos 8 caracteres"),
  body("handle")
    .notEmpty()
    .withMessage("El handle es obligatorio")
    .isLength({ min: 3 })
    .withMessage("El handle debe tener al menos 3 caracteres"),
  handleInputErrors,
  createAccount,
);

router.post(
  "/auth/login",
  body("email").notEmpty().isEmail().withMessage("El email es obligatorio"),
  body("password")
    .notEmpty()
    .isLength({ min: 8 })
    .withMessage("La contraseña debe tener al menos 8 caracteres"),
  handleInputErrors,
  login,
);

router.get("/user", authenticated, getUser);
router.patch(
  "/user",
  body("handle").notEmpty().withMessage("El handle es obligatorio"),
  body("description").notEmpty().withMessage("La descripción es obligatoria"),
  handleInputErrors,
  authenticated,
  updateProfile,
);

router.post("/user/image", authenticated, uploadImage);

export default router;
