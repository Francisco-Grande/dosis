import "dotenv/config";
import mongoose from "mongoose";
import { User, Receta } from "../models/index.js";

const setupDatabase = async () => {
  try {
    if (!process.env.MONGODB_URI) {
      throw new Error("Falta MONGODB_URI en el archivo .env");
    }

    const conn = await mongoose.connect(process.env.MONGODB_URI);

    await User.createCollection();
    await Receta.createCollection();
    await User.syncIndexes();
    await Receta.syncIndexes();

    console.log(`Base de datos lista: ${conn.connection.name}`);
    console.log("Colecciones creadas/verificadas: users, recetas");
    console.log("Conexion verificada con MongoDB Atlas");
  } catch (error) {
    console.error(`No se pudo preparar MongoDB: ${error.message}`);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

setupDatabase();
