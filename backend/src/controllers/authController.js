import jwt from "jsonwebtoken";
import { User } from "../models/index.js";

const generarToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });
};

export const register = async (req, res) => {
  try {
    const { nombre, email, password, especialidad, registroMedico } = req.body;

    const existeEmail = await User.findOne({ email }); //verifica si el email ya existe en la base de datos
    if (existeEmail) {
      return res.status(400).json({ msg: "El email ya está registrado" });
    }

    const existeRegistro = await User.findOne({ registroMedico });//verifica si el registro médico ya existe en la base de datos
    if (existeRegistro) {
      return res.status(400).json({ msg: "El registro médico ya existe" });
    }

    const usuario = await User.create({
      nombre,
      email,
      password,
      especialidad,
      registroMedico,
    });

    res.status(201).json({
      _id: usuario._id,
      nombre: usuario.nombre,
      email: usuario.email,
      especialidad: usuario.especialidad,
      registroMedico: usuario.registroMedico,
      token: generarToken(usuario._id),
    });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const usuario = await User.findOne({ email }).select("+password");
    if (!usuario) {
      return res.status(400).json({ msg: "Credenciales inválidas" });
    }

    const passwordCorrecta = await usuario.comparePassword(password);
    if (!passwordCorrecta) {
      return res.status(400).json({ msg: "Credenciales inválidas" });
    }

    res.json({
      _id: usuario._id,
      nombre: usuario.nombre,
      email: usuario.email,
      especialidad: usuario.especialidad,
      registroMedico: usuario.registroMedico,
      token: generarToken(usuario._id),
    });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

export const perfil = async (req, res) => {
  const { usuario } = req;
  res.json(usuario);
};
