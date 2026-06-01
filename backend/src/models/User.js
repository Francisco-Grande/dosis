import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema({
  //valida que el nombre, email, password y registro médico sean obligatorios, que el email sea único y tenga formato válido, que la contraseña tenga al menos 6 caracteres, y que el registro médico sea único
  nombre: {
    type: String,
    required: [true, "El nombre es obligatorio"],
    trim: true,
  },
  email: {
    type: String,
    required: [true, "El email es obligatorio"],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, "Ingresa un email válido"],
  },
  password: {
    type: String,
    required: [true, "La contraseña es obligatoria"],
    minlength: [6, "La contraseña debe tener al menos 6 caracteres"],
    select: false,
  },
  especialidad: {
    type: String,
    trim: true,
  },
  registroMedico: {
    type: String,
    required: [true, "El registro médico es obligatorio"],
    unique: true,
    trim: true,
  },
}, { timestamps: true });

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);//compara la contraseña ingresada con la contraseña hasheada en la base de datos
};

export default mongoose.model("User", userSchema);
