import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI;

    if (!mongoUri) {
      throw new Error("Falta MONGODB_URI en el archivo .env");
    }

    const conn = await mongoose.connect(mongoUri);
    console.log(`MongoDB conectado: ${conn.connection.name} en ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error al conectar MongoDB: ${error.message}`);
    process.exit(1);
  }
};
