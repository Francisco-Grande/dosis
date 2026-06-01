import jwt from "jsonwebtoken";
import { User } from "../models/index.js";

export const verificarToken = async (req, res, next) => {
  let token;

  if (req.headers.authorization?.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return res.status(401).json({ msg: "Token no proporcionado" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const usuario = await User.findById(decoded.id).select("-password");

    if (!usuario) {
      return res.status(401).json({ msg: "Token inválido - usuario no existe" });
    }

    req.usuario = usuario;
    next();
  } catch (error) {
    return res.status(401).json({ msg: "Token inválido" });
  }
};
