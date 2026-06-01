import { Receta } from "../models/index.js";

export const obtenerRecetas = async (req, res) => {
  try {
    const recetas = await Receta.find({ medico: req.usuario._id })
      .sort({ createdAt: -1 });
    res.json(recetas);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

export const obtenerReceta = async (req, res) => {
  try {
    const receta = await Receta.findOne({
      _id: req.params.id,
      medico: req.usuario._id,
    });

    if (!receta) {
      return res.status(404).json({ msg: "Receta no encontrada" });
    }

    res.json(receta);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

export const crearReceta = async (req, res) => {
  try {
    const receta = await Receta.create({
      ...req.body,
      medico: req.usuario._id,
    });

    res.status(201).json(receta);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

export const actualizarReceta = async (req, res) => {
  try {
    const receta = await Receta.findOneAndUpdate(
      { _id: req.params.id, medico: req.usuario._id },
      req.body,
      { new: true, runValidators: true }
    );

    if (!receta) {
      return res.status(404).json({ msg: "Receta no encontrada" });
    }

    res.json(receta);
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};

export const eliminarReceta = async (req, res) => {
  try {
    const receta = await Receta.findOneAndDelete({
      _id: req.params.id,
      medico: req.usuario._id,
    });

    if (!receta) {
      return res.status(404).json({ msg: "Receta no encontrada" });
    }

    res.json({ msg: "Receta eliminada correctamente" });
  } catch (error) {
    res.status(500).json({ msg: error.message });
  }
};
