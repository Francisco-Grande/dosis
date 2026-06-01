import mongoose from "mongoose";

const recetaSchema = new mongoose.Schema({
  medico: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: [true, "El médico es obligatorio"],
  },
  paciente: {
    type: String,
    required: [true, "El nombre del paciente es obligatorio"],
    trim: true,
  },
  diagnostico: {
    type: String,
    required: [true, "El diagnóstico es obligatorio"],
    trim: true,
  },
  medicamento: {
    type: String,
    required: [true, "El medicamento es obligatorio"],
    trim: true,
  },
  dosis: {
    type: String,
    required: [true, "La dosis es obligatoria"],
    trim: true,
  },
  frecuencia: {
    type: String,
    trim: true,
  },
  duracion: {
    type: String,
    trim: true,
  },
  activa: {
    type: Boolean,
    default: true,
  },
}, { timestamps: true });

export default mongoose.model("Receta", recetaSchema);
