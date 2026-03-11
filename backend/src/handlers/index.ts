import User from "../models/User.js";
import slug from "slug";
import formidable from "formidable";
import { Request, Response } from "express";
import { hashPassword, checkPassword } from "../utils/auth.js";
import { generateToken } from "../utils/jwt.js";
import cloudinary from "../config/cludinary.js";
import { v4 as uuidv4 } from "uuid";

export const createAccount = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;

    // Comprobar si el email ya está registrado
    const userExist = await User.findOne({ email });
    if (userExist) {
      const error = new Error("El email ya está registrado");
      return res.status(409).json({ msg: error.message });
    }

    // Comprobar si el handle ya está registrado
    const handle = slug(req.body.handle, "");
    const handleExist = await User.findOne({ handle });
    if (handleExist) {
      const error = new Error("El handle ya está registrado");
      return res.status(409).json({ msg: error.message });
    }

    // Crear usuario solo con los campos necesarios
    const user = new User({ name, email, handle, password });
    user.password = await hashPassword(password);
    user.handle = handle;
    await user.save();

    res.status(201).json({ msg: "Usuario creado" });
  } catch (error) {
    res.status(500).json({ msg: "Error al crear la cuenta" });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    // Comprobar si el usuario existe
    const user = await User.findOne({ email });
    if (!user) {
      const error = new Error("El usuario no existe");
      return res.status(404).json({ msg: error.message });
    }

    // Comprobar password
    const isPasswordCorrect = await checkPassword(password, user.password);
    if (!isPasswordCorrect) {
      const error = new Error("Password incorrecto");
      return res.status(401).json({ msg: error.message });
    }

    const token = generateToken({ _id: user._id });
    res.status(200).json({ token });
  } catch (error) {
    res.status(500).json({ msg: "Error al iniciar sesión" });
  }
};

export const getUser = async (req: Request, res: Response) => {
  res.status(200).json(req.user);
};

export const updateProfile = async (req: Request, res: Response) => {
  try {
    const { description } = req.body;
    const handle = slug(req.body.handle, "");
    const handleExist = await User.findOne({
      handle,
      _id: { $ne: req.user._id },
    });
    console.log(handleExist);

    if (handleExist && handleExist.email !== req.user.email) {
      const error = new Error("El handle ya está registrado");
      return res.status(409).json({ msg: error.message });
    }

    //actualizar el user
    req.user.description = description;
    req.user.handle = handle;
    await req.user.save();
    res.status(200).json({ msg: "Perfil actualizado" });
  } catch (e) {
    const error = new Error("Error al actualizar el perfil");
    return res.status(500).json({ msg: error.message });
  }
};

//subir imagen

export const uploadImage = async (req: Request, res: Response) => {
  try {
    const form = formidable({ multiples: false });
    form.parse(req, (error, fields, files) => {
      cloudinary.uploader.upload(
        files.image![0].filepath,
        { public_id: uuidv4() },
        async (err, result) => {
          if (err) {
            const error = new Error("Error al subir la imagen");
            return res.status(500).json({ msg: error.message });
          }

          req.user!.image = result!.secure_url;
          await req.user!.save();
          res.status(200).json({ image: result!.secure_url });
        },
      );
    });
  } catch (e) {
    const error = new Error("Error al actualizar el perfil");
    return res.status(500).json({ msg: error.message });
  }
};
